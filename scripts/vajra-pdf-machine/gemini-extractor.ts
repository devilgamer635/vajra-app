import fs from "fs";
import path from "path";
import { analyzePdfDiagrams, type EmbeddedImagePlacement } from "./diagrams";
import { formatAndValidateLatex } from "./math-cleaner";
import { getChapterSlugsForSubject, type SubjectSlug } from "./classifier";
import type { ParsedOption, ParsedPaperResult, ParsedQuestion } from "./parser";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const nativeImport = new Function("m", "return import(m)") as (m: string) => Promise<any>;

export interface QuotaLedger {
  dateIST: string;
  totalCalls: number;
  perKeyCalls: Record<string, number>;
  rateLimitHits: number;
  highDemandHits: number;
  dailySoftLimitPerKey: number;
  totalKeys: number;
  estimatedRemaining: number;
  usagePercent: number;
  warningLevel: "none" | "amber" | "red";
  warningText: string;
}

export interface ExtractProgressEvent {
  stage: string;
  message: string;
  pdfName?: string;
  currentQ?: string;
  batchIndex?: number;
  totalBatches?: number;
  passNumber?: number;
  totalPasses?: number;
  questionsFound?: number;
  solutionsWritten?: number;
  diagramsFound?: number;
  activeKeyIndex?: number;
  totalKeys?: number;
  warningLevel?: "none" | "amber" | "red";
  warningText?: string;
  quota?: QuotaLedger;
}

export interface ExtractOptions {
  mode?: "auto" | "deep";
  onProgress?: (ev: ExtractProgressEvent) => void;
  shouldStop?: () => boolean;
  quotaFilePath?: string;
}

interface RawGeminiQuestion {
  qNo: number;
  subject: string;
  chapter_slug?: string;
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

interface DeepAuditIssue {
  qNo: number;
  reason: string;
}

interface BatchSpec {
  start: number;
  end: number;
  subject: SubjectSlug;
}

const BATCH_SIZE = 10;
const DEFAULT_QUOTA_PATH = path.join(process.cwd(), "pyq-vault", "_quota-ledger.json");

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

function getTodayIST(): string {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

export function getApiKeys(): string[] {
  const list: string[] = [];
  const multi = process.env.GEMINI_API_KEYS || "";
  for (const k of multi.split(/[\s,;]+/)) {
    if (k.trim() && !list.includes(k.trim())) list.push(k.trim());
  }
  const single = (process.env.GEMINI_API_KEY || "").trim();
  if (single && !list.includes(single)) list.unshift(single);
  return list;
}

export function readQuotaLedger(quotaFilePath = DEFAULT_QUOTA_PATH): QuotaLedger {
  const keys = getApiKeys();
  const totalKeys = Math.max(1, keys.length);
  const dailySoftLimitPerKey = Number(process.env.GEMINI_DAILY_LIMIT_PER_KEY || "240");
  const todayIST = getTodayIST();

  let raw: Partial<QuotaLedger> = {};
  if (fs.existsSync(quotaFilePath)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(quotaFilePath, "utf8")) as Partial<QuotaLedger>;
      if (parsed.dateIST === todayIST) raw = parsed;
    } catch {
      // reset corrupt ledger
    }
  }

  const totalCalls = Number(raw.totalCalls || 0);
  const perKeyCalls = raw.perKeyCalls || {};
  const rateLimitHits = Number(raw.rateLimitHits || 0);
  const highDemandHits = Number(raw.highDemandHits || 0);
  const totalBudget = dailySoftLimitPerKey * totalKeys;
  const estimatedRemaining = Math.max(0, totalBudget - totalCalls);
  const usagePercent = Math.min(100, Math.round((totalCalls / Math.max(1, totalBudget)) * 100));

  let warningLevel: "none" | "amber" | "red" = "none";
  let warningText = "";
  if (usagePercent >= 95) {
    warningLevel = "red";
    warningText = "Daily API quota nearly exhausted (" + usagePercent + "%). Pause uploads until quota resets.";
  } else if (usagePercent >= 75) {
    warningLevel = "amber";
    warningText = "Approaching daily API quota (" + usagePercent + "% used across " + totalKeys + " keys). Prefer Auto mode or smaller batches.";
  } else if (rateLimitHits >= 4 || highDemandHits >= 4) {
    warningLevel = "amber";
    warningText = "API experiencing elevated demand (" + highDemandHits + " high-demand / " + rateLimitHits + " rate-limit events today). Auto-rotation & cooldown active.";
  }

  return {
    dateIST: todayIST,
    totalCalls,
    perKeyCalls,
    rateLimitHits,
    highDemandHits,
    dailySoftLimitPerKey,
    totalKeys,
    estimatedRemaining,
    usagePercent,
    warningLevel,
    warningText,
  };
}

function recordQuotaEvent(
  quotaFilePath: string,
  keyIdx: number,
  kind: "call" | "rate_limit" | "high_demand"
): QuotaLedger {
  const ledger = readQuotaLedger(quotaFilePath);
  const keyLabel = "key_" + (keyIdx + 1);
  if (kind === "call") {
    ledger.totalCalls += 1;
    ledger.perKeyCalls[keyLabel] = (ledger.perKeyCalls[keyLabel] || 0) + 1;
  } else if (kind === "rate_limit") {
    ledger.rateLimitHits += 1;
  } else if (kind === "high_demand") {
    ledger.highDemandHits += 1;
  }

  const totalBudget = ledger.dailySoftLimitPerKey * ledger.totalKeys;
  ledger.estimatedRemaining = Math.max(0, totalBudget - ledger.totalCalls);
  ledger.usagePercent = Math.min(100, Math.round((ledger.totalCalls / Math.max(1, totalBudget)) * 100));

  if (ledger.usagePercent >= 95) {
    ledger.warningLevel = "red";
    ledger.warningText = "Daily API quota nearly exhausted (" + ledger.usagePercent + "%). Pause uploads until quota resets.";
  } else if (ledger.usagePercent >= 75) {
    ledger.warningLevel = "amber";
    ledger.warningText = "Approaching daily API quota (" + ledger.usagePercent + "% used across " + ledger.totalKeys + " keys).";
  } else if (kind === "rate_limit") {
    ledger.warningLevel = "amber";
    ledger.warningText = "429 Rate limit hit on Key #" + (keyIdx + 1) + " ? auto-rotating key & cooling down.";
  } else if (kind === "high_demand") {
    ledger.warningLevel = "amber";
    ledger.warningText = "503 High demand on Gemini servers ? auto-switching key & retrying safely.";
  }

  try {
    fs.mkdirSync(path.dirname(quotaFilePath), { recursive: true });
    fs.writeFileSync(quotaFilePath, JSON.stringify(ledger, null, 2), "utf8");
  } catch {
    // non-fatal
  }
  return ledger;
}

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

let keyStartCursor = 0;

async function sleep(ms: number): Promise<void> {
  await new Promise((r) => setTimeout(r, ms));
}

function classifyApiError(err: unknown): "rate_limit" | "high_demand" | "other" {
  const msg = String((err as Error)?.message || err || "");
  if (/\b(429|RESOURCE_EXHAUSTED|quota|rate limit)\b/i.test(msg)) return "rate_limit";
  if (/\b(503|500|504|UNAVAILABLE|high demand|overloaded)\b/i.test(msg)) return "high_demand";
  return "other";
}

async function uploadPdfToGemini(pdfPath: string, apiKey: string): Promise<{ uri: string; name: string }> {
  let lastErr: unknown = null;
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      return await uploadPdfToGeminiOnce(pdfPath, apiKey);
    } catch (err) {
      lastErr = err;
      const waitMs = 3000 * attempt;
      console.warn("    Upload retry " + attempt + "/4 after " + Math.round(waitMs / 1000) + "s:", (err as Error)?.message || err);
      await sleep(waitMs);
    }
  }
  throw lastErr || new Error("PDF upload failed after 4 attempts");
}

async function uploadPdfToGeminiOnce(pdfPath: string, apiKey: string): Promise<{ uri: string; name: string }> {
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
    /option\s*\(?\s*([ABCD1-4])\s*\)?\s*(?:is\s+correct|\.?$)/i,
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

async function detectPaperStructure(
  fileUri: string,
  apiKey: string,
  model: string
): Promise<BatchSpec[]> {
  const prompt =
    "Inspect this JEE / Engineering entrance exam PDF (Page 1 instructions and section headers) and return a JSON array of subject sections in order with exact starting question number (start) and ending question number (end). " +
    'Use subject strictly from: "mathematics", "physics", "chemistry". ' +
    'Example 75-Q: [{"subject":"mathematics","start":1,"end":25},{"subject":"physics","start":26,"end":50},{"subject":"chemistry","start":51,"end":75}]. ' +
    'Example 90-Q: [{"subject":"physics","start":1,"end":30},{"subject":"chemistry","start":31,"end":60},{"subject":"mathematics","start":61,"end":90}].';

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

const QUESTION_SCHEMA = {
  type: "ARRAY",
  items: {
    type: "OBJECT",
    properties: {
      qNo: { type: "INTEGER" },
      subject: { type: "STRING" },
      chapter_slug: { type: "STRING" },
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
      "chapter_slug",
      "question_type",
      "question_latex",
      "solution_latex",
      "hint_latex",
      "difficulty",
      "has_diagram",
      "pdf_page_number",
    ],
  },
};

async function extractBatchWithGemini(
  fileUri: string,
  apiKey: string,
  model: string,
  qFilterText: string,
  subjectHint: SubjectSlug,
  extraInstruction = ""
): Promise<RawGeminiQuestion[]> {
  const prompt =
    "You are an expert IIT-JEE / AIEEE faculty member and precision exam digitizer. Extract AND accurately solve ONLY " +
    qFilterText +
    " (Subject: " +
    subjectHint +
    ") from the attached exam PDF.\n\n" +
    "CRITICAL RULES:\n" +
    "1. Return ONLY a valid JSON array. ALWAYS double-escape LaTeX backslashes inside JSON strings (e.g. \\\\text{mL}, \\\\rightleftharpoons, \\\\frac{a}{b}, \\\\begin{pmatrix}) so JSON never corrupts \\t, \\r, \\f, or \\b.\n" +
    "2. Wrap EVERY math expression, exponent/subscript, fraction, integral, vector, matrix, Greek letter, and chemical formula inside inline KaTeX $ ... $ delimiters (NEVER use $$ or \\[ \\] or raw unicode superscripts). NEVER put newlines inside $ ... $.\n" +
    "3. TABLES & MATCH-THE-LIST: Format any data table or Match List-I / List-II grid as a clean Markdown pipe table with header and separator row.\n" +
    "4. SOLVE-FIRST ACCURACY: If the PDF has printed answers/solutions, copy the exact printed answer key. If question-only, work out the full derivation inside solution_latex FIRST, verify arithmetic, signs, and units, and ONLY THEN set correct_option or correct_numeric.\n" +
    "5. MCQ FORMAT: ANY question with 4 printed choices ? even if the stem has a blank or choices are numbered (1),(2),(3),(4) ? MUST use question_type='mcq'. ALWAYS map option keys (1)->'A', (2)->'B', (3)->'C', (4)->'D' in BOTH options[] and correct_option. NEVER leave correct_option null for an MCQ. If options are diagrams/structures, set text to 'Refer to diagram (A)' etc.\n" +
    "6. NUMERICAL FORMAT: Use question_type='numerical' ONLY for Section B / Integer-type questions that have NO printed options. Set options=[], correct_option=null, correct_numeric=<exact final number>.\n" +
    "7. hint_latex: crisp 1-line exam strategy or key formula hint (without revealing the final option letter).\n" +
    "8. has_diagram: true ONLY if the stem or options visually contain a figure, circuit, graph, or drawn chemical structure in the PDF.\n" +
    "9. pdf_page_number: exact 1-based PDF page number where that question starts.\n" +
    "10. difficulty: 'easy', 'medium', or 'hard'. is_important: true for high-yield JEE concepts (~40%). is_repeated: true for recurring JEE patterns (~30%).\n" +
    "11. chapter_slug: MUST be ONE exact slug from this " + subjectHint + " list: [" + getChapterSlugsForSubject(subjectHint).join(", ") + "]. Pick the single most accurate chapter based on the core concept tested (NEVER default to units-and-measurements, some-basic-concepts-of-chemistry, or sets-relations-and-functions unless the question genuinely tests dimensions/errors, mole concept/stoichiometry, or sets/functions).\n" +
    extraInstruction;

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
      responseSchema: QUESTION_SCHEMA,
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

// Pass 2 of Deep Mode: Independent audit comparing extracted answers/stems against the attached PDF
async function auditBatchDeepPass2(
  fileUri: string,
  apiKey: string,
  model: string,
  items: RawGeminiQuestion[]
): Promise<DeepAuditIssue[]> {
  const digest = items.map((q) => ({
    qNo: q.qNo,
    type: q.question_type,
    ans: q.question_type === "numerical" ? q.correct_numeric : q.correct_option,
    stemPreview: (q.question_latex || "").slice(0, 180),
    has_diagram: Boolean(q.has_diagram),
  }));

  const prompt =
    "You are an independent JEE exam verifier performing Pass 2 of a 3-pass quality audit.\n" +
    "Compare the extracted answers & stems below against the attached PDF. Independently check each calculation, sign, unit, MCQ option letter, numerical value, and has_diagram flag.\n" +
    "Return a JSON array listing ONLY questions that have a suspected wrong answer, missing data, wrong type, or diagram flag mismatch. If all are accurate, return [].\n\n" +
    "EXTRACTED SUMMARY:\n" +
    JSON.stringify(digest);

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
      maxOutputTokens: 8192,
      responseMimeType: "application/json",
      responseSchema: {
        type: "ARRAY",
        items: {
          type: "OBJECT",
          properties: {
            qNo: { type: "INTEGER" },
            reason: { type: "STRING" },
          },
          required: ["qNo", "reason"],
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
    throw new Error("Deep Pass 2 audit failed (" + res.status + "): " + (await res.text()).slice(0, 220));
  }
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const json: any = await res.json();
  const parsed = JSON.parse(json?.candidates?.[0]?.content?.parts?.[0]?.text || "[]");
  return Array.isArray(parsed) ? (parsed as DeepAuditIssue[]) : [];
}

export async function parseSolvedPdfWithGemini(
  pdfPath: string,
  examFolderSlug: string,
  options: ExtractOptions = {}
): Promise<ParsedPaperResult> {
  const keys = getApiKeys();
  if (keys.length === 0) {
    throw new Error("No GEMINI_API_KEY or GEMINI_API_KEYS found in .env.local");
  }

  const mode = options.mode === "deep" ? "deep" : "auto";
  const totalPasses = mode === "deep" ? 3 : 1;
  const quotaFilePath = options.quotaFilePath || DEFAULT_QUOTA_PATH;
  const pdfName = path.basename(pdfPath);
  const emit = (ev: ExtractProgressEvent) => {
    if (options.onProgress) options.onProgress({ pdfName, totalPasses, totalKeys: keys.length, ...ev });
  };
  const checkStop = () => {
    if (options.shouldStop && options.shouldStop()) {
      throw new Error("USER_ABORTED");
    }
  };

  const primaryModel = (process.env.GEMINI_SOLVER_MODEL || process.env.GEMINI_PRIMARY_MODEL || "gemini-3.5-flash").trim();
  const fallbackModel = (process.env.GEMINI_FALLBACK_MODEL || "gemini-3.1-flash-lite").trim();

  // 1. Local PDF + 2-column diagram scan
  emit({ stage: "scanning_pdf", message: "Scanning PDF geometry & mapping 2-column diagrams locally..." });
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

  emit({
    stage: "diagrams_mapped",
    diagramsFound: diagAnalysis.isImageCardPdf ? 0 : diagAnalysis.imagesByQuestionNo.size,
    message:
      (diagAnalysis.isImageCardPdf ? "Era-A Image-Card PDF detected" : "Era-B Digital 2-Col PDF detected") +
      " (" +
      diagAnalysis.imagesByQuestionNo.size +
      " raw image anchors).",
  });

  let activeKeyIdx = keyStartCursor % keys.length;
  keyStartCursor++;
  const uploadedByKey = new Map<number, { uri: string; name: string }>();

  async function ensureUploadedForKey(kIdx: number): Promise<{ apiKey: string; uri: string }> {
    const apiKey = keys[kIdx];
    let up = uploadedByKey.get(kIdx);
    if (!up) {
      emit({
        stage: "uploading_pdf",
        activeKeyIndex: kIdx + 1,
        message: "Uploading PDF to Gemini File API (Key #" + (kIdx + 1) + "/" + keys.length + ")...",
      });
      console.log("  Uploading PDF to Gemini File API (key #" + (kIdx + 1) + "/" + keys.length + ")...");
      up = await uploadPdfToGemini(pdfPath, apiKey);
      uploadedByKey.set(kIdx, up);
    }
    return { apiKey, uri: up.uri };
  }

  async function callWithSelfHealing<T>(
    label: string,
    passNumber: number,
    fn: (uri: string, apiKey: string, model: string) => Promise<T>
  ): Promise<T> {
    let lastErr: unknown = null;
    const maxAttempts = Math.max(4, keys.length * 2);

    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      checkStop();
      const useModel = attempt % 2 === 0 ? primaryModel : fallbackModel;
      try {
        const session = await ensureUploadedForKey(activeKeyIdx);
        const quota = recordQuotaEvent(quotaFilePath, activeKeyIdx, "call");
        if (quota.warningLevel !== "none") {
          emit({
            stage: "quota_alert",
            passNumber,
            activeKeyIndex: activeKeyIdx + 1,
            warningLevel: quota.warningLevel,
            warningText: quota.warningText,
            quota,
            message: quota.warningText,
          });
        }
        return await fn(session.uri, session.apiKey, useModel);
      } catch (err) {
        if ((err as Error)?.message === "USER_ABORTED") throw err;
        lastErr = err;
        const kind = classifyApiError(err);
        if (kind === "rate_limit" || kind === "high_demand") {
          const quota = recordQuotaEvent(quotaFilePath, activeKeyIdx, kind);
          if (keys.length > 1) activeKeyIdx = (activeKeyIdx + 1) % keys.length;
          const waitMs = attempt >= keys.length ? 30000 : 4500;
          const warnMsg =
            (kind === "rate_limit" ? "429 Rate Limit" : "503 High Demand") +
            " on " +
            label +
            " ? rotating to Key #" +
            (activeKeyIdx + 1) +
            "/" +
            keys.length +
            " after " +
            Math.round(waitMs / 1000) +
            "s cooldown.";
          console.warn("    " + warnMsg);
          emit({
            stage: "cooldown_rotate",
            passNumber,
            activeKeyIndex: activeKeyIdx + 1,
            warningLevel: quota.warningLevel === "red" ? "red" : "amber",
            warningText: warnMsg,
            quota,
            message: warnMsg,
          });
          await sleep(waitMs);
        } else {
          const waitMs = Math.min(35000, 5000 * (attempt + 1));
          console.warn("    Retry " + (attempt + 1) + "/" + maxAttempts + " on " + label + ":", (err as Error)?.message?.slice(0, 110));
          emit({
            stage: "retrying",
            passNumber,
            activeKeyIndex: activeKeyIdx + 1,
            message: "Retrying " + label + " (" + (attempt + 1) + "/" + maxAttempts + ") after " + Math.round(waitMs / 1000) + "s...",
          });
          await sleep(waitMs);
        }
      }
    }
    throw lastErr || new Error(label + " failed after retries");
  }

  const byQNo = new Map<number, RawGeminiQuestion>();
  const warnings: string[] = [];

  try {
    checkStop();
    emit({ stage: "detecting_structure", passNumber: 1, message: "Analyzing subject sections & question count..." });
    const batches = await callWithSelfHealing("structure detection", 1, (uri, key, model) =>
      detectPaperStructure(uri, key, model)
    );

    console.log(
      "  Auto-detected layout (" +
        batches.length +
        " micro-batches, mode=" +
        mode.toUpperCase() +
        "): " +
        batches.map((b) => "Q" + b.start + "-" + b.end + "(" + b.subject.slice(0, 4) + ")").join(", ")
    );

    // ================= PASS 1: Extract & Solve-First =================
    for (let bi = 0; bi < batches.length; bi++) {
      checkStop();
      const b = batches[bi];
      const qSpan = "Q" + b.start + "-Q" + b.end + " (" + b.subject + ")";
      console.log("  [Pass 1/" + totalPasses + "] Extracting & solving " + qSpan + "...");
      emit({
        stage: "extracting_batch",
        passNumber: 1,
        batchIndex: bi + 1,
        totalBatches: batches.length,
        currentQ: qSpan,
        activeKeyIndex: activeKeyIdx + 1,
        questionsFound: byQNo.size,
        solutionsWritten: byQNo.size,
        quota: readQuotaLedger(quotaFilePath),
        message: "Pass 1/" + totalPasses + ": Extracting & writing solutions for " + qSpan + "...",
      });

      const batchResult = await callWithSelfHealing("Pass 1 " + qSpan, 1, (uri, key, model) =>
        extractBatchWithGemini(uri, key, model, "questions " + b.start + " through " + b.end, b.subject)
      );
      for (const rq of batchResult) {
        if (!byQNo.has(rq.qNo)) byQNo.set(rq.qNo, rq);
      }
      console.log("    -> Extracted " + batchResult.length + " questions");
      emit({
        stage: "batch_done",
        passNumber: 1,
        batchIndex: bi + 1,
        totalBatches: batches.length,
        currentQ: qSpan,
        questionsFound: byQNo.size,
        solutionsWritten: byQNo.size,
        quota: readQuotaLedger(quotaFilePath),
        message: "Completed " + qSpan + " (" + byQNo.size + " total questions solved).",
      });
      await sleep(1200);
    }

    // ================= PASS 1 SELF-HEALING: AUTO-RETRY MISSING / MALFORMED Qs =================
    const expectedByQNo = new Map<number, SubjectSlug>();
    for (const b of batches) {
      for (let qn = b.start; qn <= b.end; qn++) expectedByQNo.set(qn, b.subject);
    }

    for (let healRound = 1; healRound <= 2; healRound++) {
      checkStop();
      const missingBySub = new Map<SubjectSlug, number[]>();
      for (const [qn, sub] of expectedByQNo.entries()) {
        const existing = byQNo.get(qn);
        const rawOpts = Array.isArray(existing?.options) ? existing!.options! : [];
        const validOpts = rawOpts.filter((o) => String(o?.text || "").trim().length > 0);
        const isNum = String(existing?.question_type || "").toLowerCase().includes("num");
        const isMalformed =
          !existing ||
          String(existing.question_latex || "").trim().length < 8 ||
          (!isNum && validOpts.length < 4);
        if (isMalformed) {
          if (!missingBySub.has(sub)) missingBySub.set(sub, []);
          missingBySub.get(sub)!.push(qn);
        }
      }

      const totalMissing = Array.from(missingBySub.values()).reduce((s, a) => s + a.length, 0);
      if (totalMissing === 0 || totalMissing > 35) break;

      console.log("  [Self-Heal Round " + healRound + "/2] Recovering " + totalMissing + " missing/malformed question(s)...");
      emit({
        stage: "self_healing_missing",
        passNumber: 1,
        questionsFound: byQNo.size,
        solutionsWritten: byQNo.size,
        quota: readQuotaLedger(quotaFilePath),
        message: "Self-Healing Round " + healRound + ": Recovering " + totalMissing + " missing question(s) to ensure 75/75...",
      });

      for (const [sub, qList] of missingBySub.entries()) {
        for (let ci = 0; ci < qList.length; ci += 10) {
          checkStop();
          const slice = qList.slice(ci, ci + 10);
          const qSpan = "Q" + slice.join(",Q") + " (" + sub + ")";
          try {
            const recovered = await callWithSelfHealing("Self-Heal " + qSpan, 1, (uri, key, model) =>
              extractBatchWithGemini(
                uri,
                key,
                model,
                "ONLY these exact missing question numbers: " + slice.join(", "),
                sub,
                "CRITICAL: Previous pass skipped these question numbers. Extract every single one with full solution, 4 options (for MCQs), exact answer, and exact chapter_slug."
              )
            );
            for (const rq of recovered) {
              if (slice.includes(rq.qNo)) byQNo.set(rq.qNo, rq);
            }
          } catch (err) {
            console.warn("    Self-Heal warning on " + qSpan + ":", (err as Error)?.message?.slice(0, 100));
          }
          await sleep(1200);
        }
      }
    }

    // ================= PASS 2 & 3 (DEEP MODE ONLY) =================
    if (mode === "deep" && byQNo.size > 0) {
      const sortedPass1 = Array.from(byQNo.values()).sort((a, b) => a.qNo - b.qNo);
      const flaggedMap = new Map<number, string>();

      // Pass 2: Independent verification audit across the entire PDF in 15-Q chunks
      const auditChunkSize = 15;
      const totalAuditChunks = Math.ceil(sortedPass1.length / auditChunkSize);
      for (let ci = 0; ci < totalAuditChunks; ci++) {
        checkStop();
        const chunk = sortedPass1.slice(ci * auditChunkSize, (ci + 1) * auditChunkSize);
        const span = "Q" + chunk[0].qNo + "-Q" + chunk[chunk.length - 1].qNo;
        console.log("  [Pass 2/3 Deep Audit] Re-verifying " + span + "...");
        emit({
          stage: "deep_audit_pass2",
          passNumber: 2,
          batchIndex: ci + 1,
          totalBatches: totalAuditChunks,
          currentQ: span,
          questionsFound: byQNo.size,
          solutionsWritten: byQNo.size,
          quota: readQuotaLedger(quotaFilePath),
          message: "Pass 2/3 (Deep Verify): Cross-checking answers & equations for " + span + "...",
        });

        try {
          const issues = await callWithSelfHealing("Pass 2 audit " + span, 2, (uri, key, model) =>
            auditBatchDeepPass2(uri, key, model, chunk)
          );
          for (const iss of issues) {
            if (byQNo.has(iss.qNo)) flaggedMap.set(iss.qNo, iss.reason);
          }
        } catch (err) {
          console.warn("    Pass 2 audit warning on " + span + ":", (err as Error)?.message?.slice(0, 100));
        }
        await sleep(1200);
      }

      // Pass 3: Re-solve & reconcile every flagged question (or run a final verification check)
      const flaggedList = Array.from(flaggedMap.entries()).sort((a, b) => a[0] - b[0]);
      if (flaggedList.length > 0) {
        const resolveChunkSize = 8;
        const totalFixChunks = Math.ceil(flaggedList.length / resolveChunkSize);
        for (let fi = 0; fi < totalFixChunks; fi++) {
          checkStop();
          const slice = flaggedList.slice(fi * resolveChunkSize, (fi + 1) * resolveChunkSize);
          const qNos = slice.map(([n]) => n);
          const notes = slice.map(([n, r]) => "Q" + n + ": " + r).join("; ");
          const firstSub = normalizeSubject(byQNo.get(qNos[0])?.subject || "mathematics", "mathematics");

          console.log("  [Pass 3/3 Deep Fix] Re-solving flagged questions: " + qNos.map((n) => "Q" + n).join(", "));
          emit({
            stage: "deep_resolve_pass3",
            passNumber: 3,
            batchIndex: fi + 1,
            totalBatches: totalFixChunks,
            currentQ: qNos.map((n) => "Q" + n).join(", "),
            questionsFound: byQNo.size,
            solutionsWritten: byQNo.size,
            quota: readQuotaLedger(quotaFilePath),
            message: "Pass 3/3 (Deep Reconcile): Re-solving " + qNos.length + " flagged question(s)...",
          });

          const fixed = await callWithSelfHealing("Pass 3 fix Q" + qNos.join(","), 3, (uri, key, model) =>
            extractBatchWithGemini(
              uri,
              key,
              model,
              "ONLY these specific question numbers: " + qNos.join(", "),
              firstSub,
              "DEEP PASS 3 AUDIT NOTES (verify & correct these carefully): " + notes
            )
          );
          for (const fq of fixed) {
            if (qNos.includes(fq.qNo)) byQNo.set(fq.qNo, fq);
          }
          await sleep(1200);
        }
      } else {
        emit({
          stage: "deep_resolve_pass3",
          passNumber: 3,
          batchIndex: 1,
          totalBatches: 1,
          questionsFound: byQNo.size,
          solutionsWritten: byQNo.size,
          quota: readQuotaLedger(quotaFilePath),
          message: "Pass 3/3 (Deep Reconcile): 0 discrepancies flagged ? all answers verified!",
        });
      }
    }
  } finally {
    for (const [kIdx, up] of uploadedByKey.entries()) {
      await deleteGeminiFile(up.name, keys[kIdx]);
    }
  }

  const deduped = Array.from(byQNo.values()).sort((a, b) => a.qNo - b.qNo);
  const questions: ParsedQuestion[] = [];
  let totalKatexRepaired = 0;
  let totalKatexFallbacks = 0;

  emit({
    stage: "validating_katex",
    questionsFound: deduped.length,
    solutionsWritten: deduped.length,
    message: "Running local KaTeX validation & diagram matching on " + deduped.length + " questions...",
  });

  for (const rq of deduped) {
    const fallbackSub: SubjectSlug =
      rq.qNo <= 25 ? "mathematics" : rq.qNo <= 50 ? "physics" : "chemistry";
    const subject = normalizeSubject(rq.subject, fallbackSub);

    const rawOpts = Array.isArray(rq.options) ? rq.options : [];
    const nonEmptyOpts = rawOpts.filter((o) => String(o?.text || "").trim().length > 0);
    const isNumFlag = (rq.question_type || "").toLowerCase().includes("num");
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
      if (!letter) letter = extractOptionFromSolution(solVal.text);
      if (!letter && typeof rq.correct_numeric === "number" && Number.isFinite(rq.correct_numeric)) {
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

    let matchedImages: EmbeddedImagePlacement[] = [];
    const colMapped = diagAnalysis.imagesByQuestionNo.get(rq.qNo) || [];
    if (diagAnalysis.isImageCardPdf) {
      if (rq.has_diagram && colMapped.length > 0) matchedImages = colMapped;
    } else if (colMapped.length > 0) {
      matchedImages = colMapped;
    }

    const diff = normalizeDifficulty(rq.difficulty);
    questions.push({
      qNo: rq.qNo,
      subject,
      chapter_slug: typeof rq.chapter_slug === "string" ? rq.chapter_slug.trim().toLowerCase() : undefined,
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

  const meta = parseFilenameMetadata(pdfName, examFolderSlug);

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
