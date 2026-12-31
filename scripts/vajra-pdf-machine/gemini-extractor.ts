import fs from "fs";
import path from "path";
import { analyzePdfDiagrams, type EmbeddedImagePlacement } from "./diagrams";
import { formatAndValidateLatex } from "./math-cleaner";
import type { SubjectSlug } from "./classifier";
import type { ParsedOption, ParsedPaperResult, ParsedQuestion } from "./parser";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const nativeImport = new Function("m", "return import(m)") as (m: string) => Promise<any>;

interface RawGeminiQuestion {
  qNo: number;
  subject: string;
  question_type: string;
  question_latex: string;
  options?: { key: string; text: string }[];
  solution_latex: string;
  correct_option?: string | null;
  correct_numeric?: number | null;
  hint_latex: string;
  difficulty: string;
  is_important?: boolean;
  is_repeated?: boolean;
  has_diagram?: boolean;
  pdf_page_number: number;
}

interface BatchSpec {
  start: number;
  end: number;
  subject: SubjectSlug;
}

const BATCH_SIZE = 10; // Small anti-cutoff batches: plenty of output room for full step-by-step solutions

const MONTH_INFO: Record<string, { num: string; short: string; full: string }> = {
  jan: { num: "01", short: "Jan", full: "January" },
  january: { num: "01", short: "Jan", full: "January" },
  feb: { num: "02", short: "Feb", full: "February" },
  february: { num: "02", short: "Feb", full: "February" },
  mar: { num: "03", short: "Mar", full: "March" },
  march: { num: "03", short: "Mar", full: "March" },
  apr: { num: "04", short: "Apr", full: "April" },
  april: { num: "04", short: "Apr", full: "April" },
  may: { num: "05", short: "May", full: "May" },
  jun: { num: "06", short: "Jun", full: "June" },
  june: { num: "06", short: "Jun", full: "June" },
  jul: { num: "07", short: "Jul", full: "July" },
  july: { num: "07", short: "Jul", full: "July" },
  aug: { num: "08", short: "Aug", full: "August" },
  august: { num: "08", short: "Aug", full: "August" },
  sep: { num: "09", short: "Sep", full: "September" },
  sept: { num: "09", short: "Sep", full: "September" },
  september: { num: "09", short: "Sep", full: "September" },
  oct: { num: "10", short: "Oct", full: "October" },
  october: { num: "10", short: "Oct", full: "October" },
  nov: { num: "11", short: "Nov", full: "November" },
  november: { num: "11", short: "Nov", full: "November" },
  dec: { num: "12", short: "Dec", full: "December" },
  december: { num: "12", short: "Dec", full: "December" },
};

// Supports BOTH <yyyy>-<mon>-<dd>[-s1].pdf (data/nta-pdfs) AND <yyyy>-<dd>-<mon>[-s1].pdf (pyq-inbox)
export function parseFilenameMetadata(filename: string, examFolderSlug: string): {
  examName: string;
  year: number;
  monthName: string;
  examDate: string | null;
  shift: string;
} {
  const base = filename.replace(/\.pdf$/i, "").trim();
  const examNameMap: Record<string, string> = {
    "jee-main": "JEE Main",
    "jee-advanced": "JEE Advanced",
    bitsat: "BITSAT",
    "tg-eapcet": "TG EAPCET",
    "mht-cet": "MHT CET",
    viteee: "VITEEE",
  };
  const examName = examNameMap[examFolderSlug] || "Engineering Entrance";

  // Pattern A: 2026-jan-21-s1 or 2002-may-19 or 2014-apr-06-s1
  const monFirst = base.match(/^(\d{4})[-_]([A-Za-z]{3,9})[-_](\d{1,2})(?:[-_](?:s|shift|p|paper)?(\d+))?$/i);
  if (monFirst) {
    const year = Number(monFirst[1]);
    const mInfo = MONTH_INFO[monFirst[2].toLowerCase()];
    const dayNum = Number(monFirst[3]);
    const shiftNum = monFirst[4] || "";
    if (mInfo && dayNum >= 1 && dayNum <= 31) {
      return {
        examName,
        year,
        monthName: mInfo.full,
        examDate: year + "-" + mInfo.num + "-" + String(dayNum).padStart(2, "0"),
        shift: dayNum + " " + mInfo.short + " " + year + (shiftNum ? " Shift " + shiftNum : ""),
      };
    }
  }

  // Pattern B: 2026-21-jan-s1
  const dayFirst = base.match(/^(\d{4})[-_](\d{1,2})[-_]([A-Za-z]{3,9})(?:[-_](?:s|shift|p|paper)?(\d+))?$/i);
  if (dayFirst) {
    const year = Number(dayFirst[1]);
    const dayNum = Number(dayFirst[2]);
    const mInfo = MONTH_INFO[dayFirst[3].toLowerCase()];
    const shiftNum = dayFirst[4] || "";
    if (mInfo && dayNum >= 1 && dayNum <= 31) {
      return {
        examName,
        year,
        monthName: mInfo.full,
        examDate: year + "-" + mInfo.num + "-" + String(dayNum).padStart(2, "0"),
        shift: dayNum + " " + mInfo.short + " " + year + (shiftNum ? " Shift " + shiftNum : ""),
      };
    }
  }

  const yearMatch = base.match(/\b(20\d{2})\b/);
  const year = yearMatch ? Number(yearMatch[1]) : new Date().getFullYear();
  return { examName, year, monthName: "Unknown", examDate: null, shift: String(year) };
}

function getApiKeys(): string[] {
  const list: string[] = [];
  const multi = process.env.GEMINI_API_KEYS || "";
  for (const k of multi.split(/[\s,;]+/)) {
    if (k.trim() && !list.includes(k.trim())) list.push(k.trim());
  }
  const single = (process.env.GEMINI_API_KEY || "").trim();
  if (single && !list.includes(single)) list.unshift(single);
  return list;
}

let keyStartCursor = 0;

async function sleep(ms: number): Promise<void> {
  await new Promise((r) => setTimeout(r, ms));
}

function isQuotaOrOverloadError(err: unknown): boolean {
  const msg = String((err as Error)?.message || err || "");
  return /\b(429|503|500|504|RESOURCE_EXHAUSTED|UNAVAILABLE|quota|rate limit|high demand|overloaded)\b/i.test(msg);
}

async function uploadPdfToGemini(pdfPath: string, apiKey: string): Promise<{ uri: string; name: string }> {
  const bytes = fs.readFileSync(pdfPath);
  const displayName = path.basename(pdfPath);

  const initRes = await fetch(
    "https://generativelanguage.googleapis.com/upload/v1beta/files?key=" + encodeURIComponent(apiKey),
    {
      method: "POST",
      headers: {
        "X-Goog-Upload-Protocol": "resumable",
        "X-Goog-Upload-Command": "start",
        "X-Goog-Upload-Header-Content-Length": String(bytes.length),
        "X-Goog-Upload-Header-Content-Type": "application/pdf",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ file: { display_name: displayName } }),
    }
  );
  if (!initRes.ok) {
    throw new Error("Gemini File API init failed (" + initRes.status + "): " + (await initRes.text()).slice(0, 240));
  }
  const uploadUrl = initRes.headers.get("x-goog-upload-url");
  if (!uploadUrl) throw new Error("Gemini File API did not return x-goog-upload-url");

  const upRes = await fetch(uploadUrl, {
    method: "POST",
    headers: {
      "Content-Length": String(bytes.length),
      "X-Goog-Upload-Offset": "0",
      "X-Goog-Upload-Command": "upload, finalize",
    },
    body: bytes,
  });
  if (!upRes.ok) {
    throw new Error("Gemini File API upload failed (" + upRes.status + "): " + (await upRes.text()).slice(0, 240));
  }
  const upJson = (await upRes.json()) as { file?: { uri?: string; name?: string } };
  const fileUri = upJson.file?.uri;
  const fileName = upJson.file?.name;
  if (!fileUri || !fileName) throw new Error("Gemini File API missing file.uri or file.name");

  for (let i = 0; i < 30; i++) {
    const stRes = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/" + fileName + "?key=" + encodeURIComponent(apiKey)
    );
    if (stRes.ok) {
      const stJson = (await stRes.json()) as { state?: string };
      if (stJson.state === "ACTIVE") return { uri: fileUri, name: fileName };
      if (stJson.state === "FAILED") throw new Error("Gemini File processing FAILED");
    }
    await sleep(1500);
  }
  return { uri: fileUri, name: fileName };
}

async function deleteGeminiFile(fileName: string, apiKey: string): Promise<void> {
  try {
    await fetch(
      "https://generativelanguage.googleapis.com/v1beta/" + fileName + "?key=" + encodeURIComponent(apiKey),
      { method: "DELETE" }
    );
  } catch {
    // non-fatal cleanup
  }
}

function normalizeSubject(s: string, fallback: SubjectSlug): SubjectSlug {
  const low = (s || "").toLowerCase();
  if (low.startsWith("math")) return "mathematics";
  if (low.startsWith("phys")) return "physics";
  if (low.startsWith("chem")) return "chemistry";
  return fallback;
}

function normalizeOptionKey(raw: unknown): "A" | "B" | "C" | "D" | "" {
  const s = String(raw || "").trim().toUpperCase();
  if (!s) return "";
  const lm = s.match(/\(\s*([ABCD])\s*\)/) || s.match(/\b([ABCD])\b/) || s.match(/^([ABCD])/);
  if (lm) return lm[1] as "A" | "B" | "C" | "D";
  const dm = s.match(/\(\s*([1-4])\s*\)/) || s.match(/\b([1-4])\b/) || s.match(/^([1-4])/);
  if (dm) return (["A", "B", "C", "D"][Number(dm[1]) - 1] || "") as "A" | "B" | "C" | "D";
  return "";
}

function extractOptionFromSolution(sol: string): "A" | "B" | "C" | "D" | "" {
  const patterns = [
    /(?:correct\s+(?:option|answer|choice)|final\s+answer|therefore,?\s*option|hence,?\s*option)\s*(?:is|:)?\s*\(?\s*([ABCD1-4])\s*\)?/i,
    /option\s*\(?\s*([ABCD1-4])\s*\)?\s*(?:is\s+correct|\.?\s*$)/i,
    /\(\s*([ABCD])\s*\)\s*(?:is\s+the\s+correct|is\s+correct)/i,
  ];
  for (const rx of patterns) {
    const m = sol.match(rx);
    if (m) {
      const k = normalizeOptionKey(m[1]);
      if (k) return k;
    }
  }
  return "";
}

function normalizeDifficulty(d: string): "easy" | "medium" | "hard" {
  const low = (d || "").toLowerCase();
  if (low === "easy" || low === "hard") return low;
  return "medium";
}

// Auto-detects total question count (75, 90, 105, 225, etc.) & exact subject ranges for any 2002-2026 paper
async function detectPaperStructure(
  fileUri: string,
  apiKey: string,
  model: string
): Promise<BatchSpec[]> {
  const prompt =
    "Inspect this JEE Main / AIEEE exam PDF (including Page 1 instructions and all section headers) and return a JSON array of the subject sections in order, " +
    "with each subject's exact starting question number (start) and ending question number (end). " +
    'Use subject values strictly from: "mathematics", "physics", "chemistry". ' +
    'Example 75-Q paper: [{"subject":"mathematics","start":1,"end":25},{"subject":"physics","start":26,"end":50},{"subject":"chemistry","start":51,"end":75}]. ' +
    'Example 90-Q paper: [{"subject":"physics","start":1,"end":30},{"subject":"chemistry","start":31,"end":60},{"subject":"mathematics","start":61,"end":90}]. ' +
    'Example 225-Q AIEEE 2002 paper: [{"subject":"physics","start":1,"end":75},{"subject":"chemistry","start":76,"end":150},{"subject":"mathematics","start":151,"end":225}].';

  const body = {
    contents: [
      {
        role: "user",
        parts: [
          { file_data: { mime_type: "application/pdf", file_uri: fileUri } },
          { text: prompt },
        ],
      },
    ],
    generationConfig: {
      temperature: 0,
      maxOutputTokens: 1024,
      responseMimeType: "application/json",
      responseSchema: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            subject: { type: "STRING" },
            start: { type: "INTEGER" },
            end: { type: "INTEGER" },
          },
          required: ["subject", "start", "end"],
        },
      },
    },
  };

  try {
    const url =
      "https://generativelanguage.googleapis.com/v1beta/models/" +
      encodeURIComponent(model) +
      ":generateContent?key=" +
      encodeURIComponent(apiKey);
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error("status " + res.status);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const json: any = await res.json();
    const sections = JSON.parse(json?.candidates?.[0]?.content?.parts?.[0]?.text || "[]") as {
      subject: string;
      start: number;
      end: number;
    }[];

    const batches: BatchSpec[] = [];
    for (const sec of sections) {
      const sub = normalizeSubject(sec.subject, "mathematics");
      const s = Number(sec.start);
      const e = Number(sec.end);
      if (!Number.isFinite(s) || !Number.isFinite(e) || e < s) continue;
      for (let cur = s; cur <= e; cur += BATCH_SIZE) {
        batches.push({ start: cur, end: Math.min(e, cur + BATCH_SIZE - 1), subject: sub });
      }
    }
    if (batches.length > 0) return batches;
  } catch {
    // fallback below
  }

  const fallback: BatchSpec[] = [];
  const defaults: [number, number, SubjectSlug][] = [
    [1, 25, "mathematics"],
    [26, 50, "physics"],
    [51, 75, "chemistry"],
  ];
  for (const [s, e, sub] of defaults) {
    for (let cur = s; cur <= e; cur += BATCH_SIZE) {
      fallback.push({ start: cur, end: Math.min(e, cur + BATCH_SIZE - 1), subject: sub });
    }
  }
  return fallback;
}

async function extractBatchWithGemini(
  fileUri: string,
  apiKey: string,
  model: string,
  startQ: number,
  endQ: number,
  subjectHint: SubjectSlug
): Promise<RawGeminiQuestion[]> {
  const prompt =
    "You are an expert IIT-JEE / AIEEE faculty member and precision exam digitizer. Extract AND accurately solve ONLY questions " +
    startQ +
    " through " +
    endQ +
    " (Subject: " +
    subjectHint +
    ") from the attached exam PDF.\n\n" +
    "CRITICAL RULES:\n" +
    "1. Return ONLY a valid JSON array. ALWAYS double-escape LaTeX backslashes inside JSON strings (e.g. \\\\text{mL}, \\\\rightleftharpoons, \\\\frac{a}{b}, \\\\begin{pmatrix}) so JSON never corrupts \\t, \\r, \\f, or \\b.\n" +
    "2. Wrap EVERY math expression, variable with exponent/subscript, fraction, integral, vector, matrix, Greek letter, and chemical formula inside inline KaTeX $ ... $ delimiters (NEVER use $$ or \\[ \\] or raw unicode superscripts). NEVER put newlines inside $ ... $.\n" +
    "3. TABLES & MATCH-THE-LIST: Format any data table or Match List-I / List-II grid as a clean Markdown pipe table with header and separator row, e.g. | Substance | Value | followed by | --- | --- | on the next line.\n" +
    "4. SOLVE-FIRST ACCURACY: If the PDF has printed answers/solutions, copy the exact printed answer key. If the PDF is a question-only paper (no answer key), carefully work out the full derivation inside solution_latex FIRST, double-check all arithmetic, units, signs, and edge cases, and ONLY THEN set correct_option (for MCQ) or correct_numeric (for numerical) to match your verified calculation.\n" +
    "5. MCQ FORMAT: ANY question with 4 printed choices ? even if the stem has a blank like 'is ____ cm' or choices are numbered (1),(2),(3),(4) ? MUST use question_type='mcq'. ALWAYS map option keys (1)->'A', (2)->'B', (3)->'C', (4)->'D' in BOTH options[] and correct_option. NEVER leave correct_option null for an MCQ. If options are diagrams/structures, set text to 'Refer to diagram (A)' etc.\n" +
    "6. NUMERICAL FORMAT: Use question_type='numerical' ONLY for Section B / Integer-type questions that have NO printed options. Set options=[], correct_option=null, correct_numeric=<exact final number>.\n" +
    "7. hint_latex: crisp 1-line exam strategy or key formula hint (without giving away the final option letter).\n" +
    "8. has_diagram: true ONLY if the question stem or its options visually include a figure, circuit, graph, geometry sketch, or drawn organic chemical structure in the PDF. Set false for pure text/equation questions.\n" +
    "9. pdf_page_number: exact 1-based PDF page number where that question starts.\n" +
    "10. difficulty: 'easy', 'medium', or 'hard'. is_important: true for high-yield/must-solve JEE concepts (~40%). is_repeated: true for classic recurring JEE patterns (~30%).\n" +
    "11. Do NOT skip any question between " +
    startQ +
    " and " +
    endQ +
    ".";

  const body = {
    contents: [
      {
        role: "user",
        parts: [
          { file_data: { mime_type: "application/pdf", file_uri: fileUri } },
          { text: prompt },
        ],
      },
    ],
    generationConfig: {
      temperature: 0.1,
      maxOutputTokens: 65536,
      responseMimeType: "application/json",
      responseSchema: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            qNo: { type: "INTEGER" },
            subject: { type: "STRING" },
            question_type: { type: "STRING" },
            question_latex: { type: "STRING" },
            options: {
              type: "ARRAY",
              items: {
                type: "OBJECT",
                properties: {
                  key: { type: "STRING" },
                  text: { type: "STRING" },
                },
                required: ["key", "text"],
              },
            },
            // solution_latex placed BEFORE correct_option/correct_numeric for Solve-First accuracy!
            solution_latex: { type: "STRING" },
            correct_option: { type: "STRING", nullable: true },
            correct_numeric: { type: "NUMBER", nullable: true },
            hint_latex: { type: "STRING" },
            difficulty: { type: "STRING" },
            is_important: { type: "BOOLEAN" },
            is_repeated: { type: "BOOLEAN" },
            has_diagram: { type: "BOOLEAN" },
            pdf_page_number: { type: "INTEGER" },
          },
          required: [
            "qNo",
            "subject",
            "question_type",
            "question_latex",
            "solution_latex",
            "hint_latex",
            "difficulty",
            "has_diagram",
            "pdf_page_number",
          ],
        },
      },
    },
  };

  const url =
    "https://generativelanguage.googleapis.com/v1beta/models/" +
    encodeURIComponent(model) +
    ":generateContent?key=" +
    encodeURIComponent(apiKey);

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error("Gemini generateContent failed (" + res.status + "): " + (await res.text()).slice(0, 280));
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const json: any = await res.json();
  const rawText: string = json?.candidates?.[0]?.content?.parts?.[0]?.text || "[]";
  const parsed = JSON.parse(rawText);
  return Array.isArray(parsed) ? (parsed as RawGeminiQuestion[]) : [];
}

export async function parseSolvedPdfWithGemini(
  pdfPath: string,
  examFolderSlug: string
): Promise<ParsedPaperResult> {
  const keys = getApiKeys();
  if (keys.length === 0) {
    throw new Error("No GEMINI_API_KEY or GEMINI_API_KEYS found in .env.local");
  }
  const primaryModel = (process.env.GEMINI_SOLVER_MODEL || process.env.GEMINI_PRIMARY_MODEL || "gemini-2.5-flash").trim();
  const fallbackModel = (process.env.GEMINI_FALLBACK_MODEL || "gemini-2.5-flash").trim();

  // 1. Local 2-column diagram analysis (detects Era A image-card PDFs vs Era B digital 2-col PDFs)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pdfjsLib: any = await nativeImport("pdfjs-dist/legacy/build/pdf.mjs");
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const pdfDoc = await pdfjsLib.getDocument({ data, verbosity: 0, isEvalSupported: false }).promise;
  const diagAnalysis = await analyzePdfDiagrams(pdfDoc, pdfjsLib);

  console.log(
    "  PDF Type: " +
      (diagAnalysis.isImageCardPdf ? "ERA-A IMAGE-CARD (2002-2014)" : "ERA-B DIGITAL TEXT") +
      " | Avg chars/pg: " +
      diagAnalysis.avgCharsPerPage +
      " | Column-mapped diagram Qs: " +
      diagAnalysis.imagesByQuestionNo.size
  );

  // 2. Manage per-key File API sessions for seamless mid-paper failover across all 3 keys
  let activeKeyIdx = keyStartCursor % keys.length;
  keyStartCursor++;

  const uploadedByKey = new Map<number, { uri: string; name: string }>();

  async function ensureUploadedForKey(kIdx: number): Promise<{ apiKey: string; uri: string }> {
    const apiKey = keys[kIdx];
    let up = uploadedByKey.get(kIdx);
    if (!up) {
      console.log("  Uploading PDF to Gemini File API (key #" + (kIdx + 1) + "/" + keys.length + ")...");
      up = await uploadPdfToGemini(pdfPath, apiKey);
      uploadedByKey.set(kIdx, up);
    }
    return { apiKey, uri: up.uri };
  }

  const rawAll: RawGeminiQuestion[] = [];
  const warnings: string[] = [];

  try {
    let session = await ensureUploadedForKey(activeKeyIdx);
    const batches = await detectPaperStructure(session.uri, session.apiKey, primaryModel);
    console.log(
      "  Auto-detected layout (" +
        batches.length +
        " micro-batches): " +
        batches.map((b) => "Q" + b.start + "-" + b.end + "(" + b.subject.slice(0, 4) + ")").join(", ")
    );

    for (const b of batches) {
      console.log("  Extracting & solving Q" + b.start + "-Q" + b.end + " (" + b.subject + ")...");
      let batchResult: RawGeminiQuestion[] | null = null;
      let lastErr: unknown = null;

      const maxAttempts = Math.max(4, keys.length * 2);
      for (let attempt = 0; attempt < maxAttempts; attempt++) {
        const useModel = attempt % 2 === 0 ? primaryModel : fallbackModel;
        try {
          session = await ensureUploadedForKey(activeKeyIdx);
          batchResult = await extractBatchWithGemini(
            session.uri,
            session.apiKey,
            useModel,
            b.start,
            b.end,
            b.subject
          );
          lastErr = null;
          break;
        } catch (err) {
          lastErr = err;
          if (isQuotaOrOverloadError(err) && keys.length > 1) {
            activeKeyIdx = (activeKeyIdx + 1) % keys.length;
            const waitMs = attempt >= keys.length ? 30000 : 4000;
            console.warn(
              "    [Rate/Demand] Switching to key #" +
                (activeKeyIdx + 1) +
                "/" +
                keys.length +
                " after " +
                Math.round(waitMs / 1000) +
                "s: " +
                (err as Error).message.slice(0, 110)
            );
            await sleep(waitMs);
          } else {
            const waitMs = Math.min(45000, 5000 * (attempt + 1));
            console.warn(
              "    Retry " +
                (attempt + 1) +
                "/" +
                maxAttempts +
                " (" +
                useModel +
                ") after " +
                Math.round(waitMs / 1000) +
                "s: " +
                (err as Error).message.slice(0, 110)
            );
            await sleep(waitMs);
          }
        }
      }

      if (lastErr || !batchResult) throw lastErr || new Error("Batch Q" + b.start + "-" + b.end + " failed");
      console.log("    -> Extracted " + batchResult.length + " questions");
      rawAll.push(...batchResult);
      await sleep(1200);
    }
  } finally {
    for (const [kIdx, up] of uploadedByKey.entries()) {
      await deleteGeminiFile(up.name, keys[kIdx]);
    }
  }

  const byQNo = new Map<number, RawGeminiQuestion>();
  for (const rq of rawAll) {
    if (!byQNo.has(rq.qNo)) byQNo.set(rq.qNo, rq);
  }
  const deduped = Array.from(byQNo.values()).sort((a, b) => a.qNo - b.qNo);

  const questions: ParsedQuestion[] = [];
  let totalKatexRepaired = 0;
  let totalKatexFallbacks = 0;

  for (const rq of deduped) {
    const fallbackSub: SubjectSlug =
      rq.qNo <= 25 ? "mathematics" : rq.qNo <= 50 ? "physics" : "chemistry";
    const subject = normalizeSubject(rq.subject, fallbackSub);
    const rawOpts = Array.isArray(rq.options) ? rq.options : [];
    const nonEmptyOpts = rawOpts.filter((o) => String(o?.text || "").trim().length > 0);
    const isNumFlag = (rq.question_type || "").toLowerCase().includes("num");
    // If 4 real options exist, it is ALWAYS an MCQ (fixes fill-in-the-blank MCQs like Q29/Q31/Q34)
    const questionType: "mcq" | "numerical" = nonEmptyOpts.length >= 4 ? "mcq" : isNumFlag ? "numerical" : "mcq";

    const stemVal = formatAndValidateLatex(rq.question_latex || "", false);
    const solVal = formatAndValidateLatex(rq.solution_latex || "See step-by-step solution.", true);
    const hintVal = formatAndValidateLatex(rq.hint_latex || "Apply the core concept step by step.", false);

    let qRepaired = stemVal.repairedCount + solVal.repairedCount + hintVal.repairedCount;
    let qFallbacks =
      stemVal.failedExpressions.length +
      solVal.failedExpressions.length +
      hintVal.failedExpressions.length;

    const options: ParsedOption[] = [];
    let correctAnswer: { value?: string; numeric?: number; tolerance?: number } = {};

    if (questionType === "mcq") {
      const keyOrder: ("A" | "B" | "C" | "D")[] = ["A", "B", "C", "D"];
      const byKey = new Map<string, string>();
      for (let oi = 0; oi < rawOpts.length; oi++) {
        const opt = rawOpts[oi];
        const k = normalizeOptionKey(opt.key) || (oi < 4 ? keyOrder[oi] : "");
        if (k && !byKey.has(k)) byKey.set(k, opt.text || "");
      }
      for (const k of keyOrder) {
        const oVal = formatAndValidateLatex(byKey.get(k) || "Refer to diagram (" + k + ")", false);
        qRepaired += oVal.repairedCount;
        qFallbacks += oVal.failedExpressions.length;
        options.push({ key: k, text: oVal.text });
      }
      let letter = normalizeOptionKey(rq.correct_option);
      if (!letter) {
        letter = extractOptionFromSolution(solVal.text);
      }
      if (!letter && typeof rq.correct_numeric === "number" && Number.isFinite(rq.correct_numeric)) {
        // Match numeric result against printed MCQ option text if model populated correct_numeric by mistake
        const numStr = String(rq.correct_numeric);
        const matchedOpt = options.find((o) => o.text.replace(/[$,\s]/g, "") === numStr);
        if (matchedOpt) letter = matchedOpt.key;
      }
      if (letter) {
        correctAnswer = { value: letter };
      } else {
        warnings.push("Q" + rq.qNo + ": Missing MCQ correct_option");
      }
    } else {
      if (typeof rq.correct_numeric === "number" && Number.isFinite(rq.correct_numeric)) {
        correctAnswer = { numeric: rq.correct_numeric, tolerance: 0.01 };
      } else {
        warnings.push("Q" + rq.qNo + ": Missing correct_numeric");
      }
    }
    totalKatexRepaired += qRepaired;
    totalKatexFallbacks += qFallbacks;

    // Exact 2-column question-number diagram match!
    // Era A guard: in 2002-2014 image-card PDFs, ONLY attach image when Gemini confirms has_diagram === true
    let matchedImages: EmbeddedImagePlacement[] = [];
    const colMapped = diagAnalysis.imagesByQuestionNo.get(rq.qNo) || [];
    if (diagAnalysis.isImageCardPdf) {
      if (rq.has_diagram && colMapped.length > 0) {
        matchedImages = colMapped;
      }
    } else if (colMapped.length > 0) {
      matchedImages = colMapped;
    }

    const diff = normalizeDifficulty(rq.difficulty);
    questions.push({
      qNo: rq.qNo,
      subject,
      question_type: questionType,
      question_latex: stemVal.text,
      options,
      correct_answer: correctAnswer,
      solution_latex: solVal.text,
      hint_latex: hintVal.text,
      difficulty: diff,
      is_important: typeof rq.is_important === "boolean" ? rq.is_important : diff === "hard" || questionType === "numerical",
      is_repeated: typeof rq.is_repeated === "boolean" ? rq.is_repeated : false,
      pageNum: Number(rq.pdf_page_number || 2),
      diagramImages: matchedImages,
      katexRepaired: qRepaired,
      katexFallbacks: qFallbacks,
    });
  }

  const meta = parseFilenameMetadata(path.basename(pdfPath), examFolderSlug);

  return {
    examName: meta.examName,
    year: meta.year,
    monthName: meta.monthName,
    examDate: meta.examDate,
    shift: meta.shift,
    questions,
    warnings,
    totalKatexRepaired,
    totalKatexFallbacks,
    pdfDoc,
  };
}
