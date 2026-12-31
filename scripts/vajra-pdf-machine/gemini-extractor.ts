import fs from "fs";
import path from "path";
import { detectPageImagePlacements, type EmbeddedImagePlacement } from "./diagrams";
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
  options?: Array<{ key: string; text: string }>;
  correct_option?: string | null;
  correct_numeric?: number | null;
  solution_latex: string;
  hint_latex: string;
  difficulty: string;
  pdf_page_number: number;
}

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

function parseFilenameMetadata(filename: string, examFolderSlug: string): {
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

  const strict = base.match(/^(\d{4})[-_](\d{1,2})[-_]([A-Za-z]{3,9})(?:[-_](?:s|shift|p|paper)?(\d+))?$/i);
  if (strict) {
    const year = Number(strict[1]);
    const dayNum = Number(strict[2]);
    const mInfo = MONTH_INFO[strict[3].toLowerCase()];
    const shiftNum = strict[4] ? strict[4] : "1";
    if (mInfo && dayNum >= 1 && dayNum <= 31) {
      return {
        examName,
        year,
        monthName: mInfo.full,
        examDate: year + "-" + mInfo.num + "-" + String(dayNum).padStart(2, "0"),
        shift: mInfo.short + " " + dayNum + " Shift " + shiftNum,
      };
    }
  }

  const yearMatch = base.match(/\b(20\d{2})\b/);
  const year = yearMatch ? Number(yearMatch[1]) : new Date().getFullYear();
  return { examName, year, monthName: "Unknown", examDate: null, shift: "Paper " + year + " Shift 1" };
}

function getApiKeys(): string[] {
  const list: string[] = [];
  const multi = process.env.GEMINI_API_KEYS || "";
  for (const k of multi.split(/[\s,;]+/)) {
    if (k.trim()) list.push(k.trim());
  }
  const single = (process.env.GEMINI_API_KEY || "").trim();
  if (single && !list.includes(single)) list.unshift(single);
  return list;
}

async function uploadPdfToGemini(pdfPath: string, apiKey: string): Promise<{ uri: string; name: string }> {
  const bytes = fs.readFileSync(pdfPath);
  const displayName = path.basename(pdfPath);

  // 1. Start resumable upload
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
    throw new Error("Gemini File API init failed (" + initRes.status + "): " + (await initRes.text()));
  }
  const uploadUrl = initRes.headers.get("x-goog-upload-url");
  if (!uploadUrl) throw new Error("Gemini File API did not return x-goog-upload-url");

  // 2. Upload PDF bytes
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
    throw new Error("Gemini File API upload failed (" + upRes.status + "): " + (await upRes.text()));
  }
  const upJson = (await upRes.json()) as { file?: { uri?: string; name?: string; state?: string } };
  const fileUri = upJson.file?.uri;
  const fileName = upJson.file?.name;
  if (!fileUri || !fileName) throw new Error("Gemini File API missing file.uri or file.name");

  // 3. Poll until ACTIVE
  for (let i = 0; i < 30; i++) {
    const stRes = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/" + fileName + "?key=" + encodeURIComponent(apiKey)
    );
    if (stRes.ok) {
      const stJson = (await stRes.json()) as { state?: string };
      if (stJson.state === "ACTIVE") return { uri: fileUri, name: fileName };
      if (stJson.state === "FAILED") throw new Error("Gemini File processing FAILED");
    }
    await new Promise((r) => setTimeout(r, 1500));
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

async function extractBatchWithGemini(
  fileUri: string,
  apiKey: string,
  model: string,
  startQ: number,
  endQ: number,
  subjectHint: SubjectSlug
): Promise<RawGeminiQuestion[]> {
  const prompt =
    "You are a strict JEE/Engineering exam digitizer. Extract ONLY questions " +
    startQ +
    " through " +
    endQ +
    " (Subject: " +
    subjectHint +
    ") from the attached solved exam PDF.\n\n" +
    "CRITICAL FORMATTING RULES:\n" +
    "1. Return ONLY a valid JSON array of objects. ALWAYS double-escape LaTeX backslashes in JSON strings (e.g. \\\\text{mL}, \\\\rightleftharpoons, \\\\frac{a}{b}, \\\\begin{pmatrix}) so JSON never turns \\t or \\r into control characters.\n" +
    "2. Wrap EVERY mathematical expression, variable with exponent/subscript, fraction, integral, vector, matrix, Greek symbol, and chemical formula inside inline KaTeX $ ... $ delimiters (NEVER use $$ or \\[ \\] or raw unicode like ?).\n" +
    "   - Example: $x^{2} + x + 1 = 0$, $\\int_{-\\pi/6}^{\\pi/6} \\frac{\\pi + 4x^{11}}{1 - \\sin(|x| + \\pi/6)} dx$, $\\begin{pmatrix} \\alpha & 2 \\\\ 1 & 2 \\end{pmatrix}$, $10^{-8}\\text{ C}$, $[\\text{Cu}(\\text{NH}_{3})_{4}]^{2+}$.\n" +
    "   - NEVER put newlines inside $ ... $.\n" +
    "3. For MCQ questions: ALWAYS copy the exact printed `Correct Answer: (X)` letter from the PDF ? never re-solve or guess. set question_type=\"mcq\", provide all 4 options [{key:\"A\",text:...},{key:\"B\",...},{key:\"C\",...},{key:\"D\",...}], and set correct_option to \"A\", \"B\", \"C\", or \"D\". If options are purely diagrams/structures, set each option text to \"Refer to diagram (A)\" etc.\n" +
    "4. For Numerical Value questions: set question_type=\"numerical\", options=[], correct_option=null, and set correct_numeric to the exact final numeric answer from the Conclusion (e.g. 17, 13, 2, 1333).\n" +
    "5. solution_latex: include Concept + Step-by-step Solution cleanly formatted with KaTeX.\n" +
    "6. hint_latex: extract the 'Quick Tip to Solve' text (or write a crisp 1-line hint).\n" +
    "7. pdf_page_number: the exact 1-based PDF page number where that question's stem starts (e.g. Page 32 of 81 -> 32).\n" +
    "8. difficulty: \"easy\", \"medium\", or \"hard\".\n" +
    "9. Do NOT skip any question between " +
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
            correct_option: { type: "STRING", nullable: true },
            correct_numeric: { type: "NUMBER", nullable: true },
            solution_latex: { type: "STRING" },
            hint_latex: { type: "STRING" },
            difficulty: { type: "STRING" },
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
    throw new Error("Gemini generateContent failed (" + res.status + "): " + (await res.text()).slice(0, 400));
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const json: any = await res.json();
  const rawText: string = json?.candidates?.[0]?.content?.parts?.[0]?.text || "[]";
  const parsed = JSON.parse(rawText);
  return Array.isArray(parsed) ? (parsed as RawGeminiQuestion[]) : [];
}

function normalizeSubject(s: string, fallback: SubjectSlug): SubjectSlug {
  const low = (s || "").toLowerCase();
  if (low.startsWith("math")) return "mathematics";
  if (low.startsWith("phys")) return "physics";
  if (low.startsWith("chem")) return "chemistry";
  return fallback;
}

function normalizeDifficulty(d: string): "easy" | "medium" | "hard" {
  const low = (d || "").toLowerCase();
  if (low === "easy" || low === "hard") return low;
  return "medium";
}

export async function parseSolvedPdfWithGemini(
  pdfPath: string,
  examFolderSlug: string
): Promise<ParsedPaperResult> {
  const keys = getApiKeys();
  if (keys.length === 0) {
    throw new Error("No GEMINI_API_KEY or GEMINI_API_KEYS found in .env.local");
  }
  const apiKey = keys[0];
  const primaryModel = (process.env.GEMINI_PRIMARY_MODEL || "gemini-2.5-flash").trim();
  const fallbackModel = (process.env.GEMINI_FALLBACK_MODEL || "gemini-2.5-flash").trim();

  // 1. Load PDF locally with pdfjs-dist ONLY for exact embedded diagram XObjects
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pdfjsLib: any = await nativeImport("pdfjs-dist/legacy/build/pdf.mjs");
  const data = new Uint8Array(fs.readFileSync(pdfPath));
  const pdfDoc = await pdfjsLib.getDocument({ data, verbosity: 0, isEvalSupported: false }).promise;
  const placementsByPage = await detectPageImagePlacements(pdfDoc, pdfjsLib);

  // 2. Upload PDF once to Gemini File API
  console.log("  Uploading PDF to Gemini File API for zero-error KaTeX extraction...");
  const uploaded = await uploadPdfToGemini(pdfPath, apiKey);

  const batches: Array<{ start: number; end: number; subject: SubjectSlug }> = [
    { start: 1, end: 25, subject: "mathematics" },
    { start: 26, end: 50, subject: "physics" },
    { start: 51, end: 75, subject: "chemistry" },
  ];

  const rawAll: RawGeminiQuestion[] = [];
  const warnings: string[] = [];

  try {
    for (const b of batches) {
      console.log("  Extracting Q" + b.start + "-Q" + b.end + " (" + b.subject + ") via " + primaryModel + "...");
      let batchResult: RawGeminiQuestion[] = [];
      try {
        batchResult = await extractBatchWithGemini(uploaded.uri, apiKey, primaryModel, b.start, b.end, b.subject);
      } catch (err) {
        console.warn("  Primary model error, retrying with " + fallbackModel + ":", (err as Error).message);
        batchResult = await extractBatchWithGemini(uploaded.uri, apiKey, fallbackModel, b.start, b.end, b.subject);
      }
      console.log("    -> Extracted " + batchResult.length + " questions");
      rawAll.push(...batchResult);
    }
  } finally {
    await deleteGeminiFile(uploaded.name, apiKey);
  }

  rawAll.sort((a, b) => a.qNo - b.qNo);

  // 3. Validate every formula locally with KaTeX + attach exact page diagrams
  const questions: ParsedQuestion[] = [];
  let totalKatexRepaired = 0;
  let totalKatexFallbacks = 0;
  const claimedDiagramPages = new Set<number>();

  for (const rq of rawAll) {
    const fallbackSub: SubjectSlug =
      rq.qNo <= 25 ? "mathematics" : rq.qNo <= 50 ? "physics" : "chemistry";
    const subject = normalizeSubject(rq.subject, fallbackSub);
    const isNum = (rq.question_type || "").toLowerCase().includes("num");
    const questionType: "mcq" | "numerical" = isNum ? "numerical" : "mcq";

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
      const keyOrder: Array<"A" | "B" | "C" | "D"> = ["A", "B", "C", "D"];
      const byKey = new Map<string, string>();
      for (const opt of rq.options || []) {
        const k = String(opt.key || "").replace(/[^ABCD]/gi, "").toUpperCase();
        if (k) byKey.set(k, opt.text || "");
      }
      for (const k of keyOrder) {
        const oVal = formatAndValidateLatex(byKey.get(k) || "Refer to diagram (" + k + ")", false);
        qRepaired += oVal.repairedCount;
        qFallbacks += oVal.failedExpressions.length;
        options.push({ key: k, text: oVal.text });
      }
      const letter = String(rq.correct_option || "").replace(/[^ABCD]/gi, "").toUpperCase();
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

    // Match embedded PDF diagrams on this question's page (or page+1 if page number is off by 1)
    let matchedImages: EmbeddedImagePlacement[] = [];
    const pNum = Number(rq.pdf_page_number || 0);
    if (pNum > 1 && placementsByPage.has(pNum) && !claimedDiagramPages.has(pNum)) {
      matchedImages = placementsByPage.get(pNum)!;
      claimedDiagramPages.add(pNum);
    }

    questions.push({
      qNo: rq.qNo,
      subject,
      question_type: questionType,
      question_latex: stemVal.text,
      options,
      correct_answer: correctAnswer,
      solution_latex: solVal.text,
      hint_latex: hintVal.text,
      difficulty: normalizeDifficulty(rq.difficulty),
      pageNum: pNum || 2,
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
