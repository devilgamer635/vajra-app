import { auditSubjectClassification, resolveVerifiedChapterSlug, sanitizeLatexNewlines, verifyAnswerAgainstSolution } from "./lib/pyq-verifier";
// ===== [SECTION: SCRIPTS / extract-nta-pdf] =====
import { createRequire } from "module";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import fs from "fs";
import path from "path";
import { GoogleGenAI, createPartFromUri } from "@google/genai";
import { createClient } from "@supabase/supabase-js";
import { FULL_SYLLABUS, type SubjectSlug } from "../src/config/syllabus.config";

const require = createRequire(import.meta.url);
const WebSocket = require("ws");
const sharp = require("sharp");
(globalThis as Record<string, unknown>).WebSocket = WebSocket;

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

type BBox = [number, number, number, number];

interface ExtractedOption {
  key: string;
  text: string;
  has_image?: boolean;
  page_number?: number | null;
  image_box?: BBox | null;
}

interface ExtractedQuestion {
  subject_slug?: string;
  question_number: number;
  chapter_slug: string;
  topic_name: string;
  question_type: "mcq" | "numerical";
  question_latex: string;
  options: ExtractedOption[];
  correct_answer_raw: string;
  solution_latex: string;
  hint_latex: string;
  difficulty: "easy" | "medium" | "hard";
  has_diagram?: boolean;
  page_number?: number | null;
  diagram_box?: BBox | null;
}

interface StoredOption {
  key: string;
  text: string;
  image_url?: string;
}

interface GuardResult {
  ok: boolean;
  reason?: string;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getAllGeminiKeys(): string[] {
  const combined = [
    process.env.GEMINI_API_KEYS || "",
    process.env.GEMINI_API_KEY || "",
    process.env.GEMINI_API_KEY_1 || "",
    process.env.GEMINI_API_KEY_2 || "",
    process.env.GEMINI_API_KEY_3 || "",
  ]
    .join(",")
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);

  return Array.from(new Set(combined));
}

function parseMetaFromFilename(filePath: string): { year: number; shift: string; slug: string } {
  const base = path.basename(filePath, path.extname(filePath)).toLowerCase();
  const withShift = base.match(/^(\d{4})-([a-z]+)-(\d{1,2})-s(\d)$/i);
  if (withShift) {
    const year = Number(withShift[1]);
    const mon = withShift[2].charAt(0).toUpperCase() + withShift[2].slice(1, 3);
    const day = withShift[3].padStart(2, "0");
    return { year, shift: `${mon} ${day} Shift ${withShift[4]}`, slug: base };
  }
  const noShift = base.match(/^(\d{4})-([a-z]+)-(\d{1,2})$/i);
  if (noShift) {
    const year = Number(noShift[1]);
    const mon = noShift[2].charAt(0).toUpperCase() + noShift[2].slice(1, 3);
    const day = noShift[3].padStart(2, "0");
    return { year, shift: `${mon} ${day}`, slug: base };
  }
  const yearMatch = base.match(/(\d{4})/);
  return {
    year: yearMatch ? Number(yearMatch[1]) : new Date().getFullYear(),
    shift: base,
    slug: base,
  };
}

function normalizeFingerprint(text: string): string {
  return String(text ?? "")
    .toLowerCase()
    .replace(/\\[a-z]+/g, "")
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 110);
}

function buildSubjectRangePrompt(
  subjectSlug: SubjectSlug,
  year: number,
  shift: string,
  qNumbers: number[]
): string {
  const label =
    subjectSlug === "physics"
      ? "Physics"
      : subjectSlug === "chemistry"
      ? "Chemistry"
      : "Mathematics";
  const otherSubjects =
    subjectSlug === "physics"
      ? "Chemistry or Mathematics"
      : subjectSlug === "chemistry"
      ? "Physics or Mathematics"
      : "Physics or Chemistry";

  const chapters = FULL_SYLLABUS[subjectSlug].map((c) => `"${c.slug}"`).join(", ");

  return `Digitize JEE Main / AIEEE (${year}, ${shift}) ${label.toUpperCase()} questions ONLY.
CRITICAL SECTION & NUMBERING RULE:
- First locate the "${label}" section in this PDF. NEVER read questions from ${otherSubjects}.
- Some PDFs number each subject 1-30; older PDFs number the whole paper continuously 1-90 (e.g., 31-60 or 61-90).
- Regardless of the printed number in the PDF, count the questions INSIDE the ${label} section starting from 1, and extract ONLY the ${label} questions at 1-based positions [${qNumbers.join(", ")}] within the ${label} section.
- Set "question_number" in your JSON to that 1-based position within ${label} (${qNumbers[0]}..${qNumbers[qNumbers.length - 1]}).
Extract ALL ${qNumbers.length} of those ${label} questions in order.

RULES:
1. Ignore cover pages, instructions, watermarks, headers, footers.
2. Format math/chemistry cleanly in KaTeX ($...$ inline, $...$ display). Write temperatures as $140^\circ\text{C}$. Preserve tables as Markdown | col1 | col2 |.
3. Pick "chapter_slug" strictly from this ${label} list: [${chapters}] and set concise "topic_name".
4. If question has a figure/graph/circuit/scheme, set "has_diagram": true, "page_number" (1-indexed PDF page), "diagram_box": [ymin, xmin, ymax, xmax] (0-1000 scale). Else set "has_diagram": false.
5. For MCQs, return 4 options ("A","B","C","D"). If an option is a diagram/graph/structure, set "has_image": true, "page_number", "image_box": [ymin, xmin, ymax, xmax].
6. For Numericals, set "question_type": "numerical", "options": [], and exact numeric string in "correct_answer_raw".
7. Keep "solution_latex" concise (1-2 steps) and "hint_latex" (1 short line).
8. Double-escape all LaTeX backslashes in JSON strings (\\frac, \\right, \\rho, \\rightarrow) and quote all JSON keys.

Return ONLY a valid JSON array:
[{"question_number":${qNumbers[0]},"chapter_slug":"slug","topic_name":"Topic","question_type":"mcq","question_latex":"...","options":[{"key":"A","text":"..."},{"key":"B","text":"..."},{"key":"C","text":"..."},{"key":"D","text":"..."}],"correct_answer_raw":"A","solution_latex":"...","hint_latex":"...","difficulty":"medium","has_diagram":false}]`;
}

function repairLatexJson(raw: string): string {
  return raw
    .replace(/\\(\\|["/bfnrt]|u[0-9a-fA-F]{4})|\\/g, (match, valid) => {
      if (valid) return match;
      return "\\\\";
    })
    .replace(/([{,]\s*)([a-zA-Z_][a-zA-Z0-9_]*)(\s*:)/g, '$1"$2"$3')
    .replace(/,\s*([\]}])/g, "$1");
}

function parseJsonArray(text: string): ExtractedQuestion[] {
  const cleaned = text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  if (cleaned.startsWith("{")) {
    try {
      const obj = JSON.parse(repairLatexJson(cleaned)) as Record<string, unknown>;
      const arr = obj.questions ?? obj.data ?? obj.items;
      if (Array.isArray(arr)) {
        return arr as ExtractedQuestion[];
      }
    } catch {
      // Fall through to array slice extraction
    }
  }

  const start = cleaned.indexOf("[");
  const end = cleaned.lastIndexOf("]");
  const slice =
    start !== -1 && end !== -1 && end >= start ? cleaned.slice(start, end + 1) : cleaned;

  try {
    const parsed = JSON.parse(slice);
    return Array.isArray(parsed) ? (parsed as ExtractedQuestion[]) : [];
  } catch {
    try {
      const parsed = JSON.parse(repairLatexJson(slice));
      return Array.isArray(parsed) ? (parsed as ExtractedQuestion[]) : [];
    } catch {
      return [];
    }
  }
}

function cleanLatexText(text: string): string {
  return text
    .replace(/\uFFFD/g, "")
    .replace(/\r(?=ight|ho|ightarrow|angle)/g, "\\r")
    .replace(/\x08(?=eta|inom|ar|egin|matrix)/g, "\\b")
    .replace(/\t(?=heta|imes|au|an|ext|o|riangle)/g, "\\t")
    .replace(/\f(?=rac|orall)/g, "\\f")
    .replace(/\\text\{\s*\^\\circ\s*([CFK]?)\s*\}/g, "^\\circ\\text{$1}")
    .replace(/([a-zA-Z])-\s*\n\s*([a-zA-Z])/g, "$1$2")
    .trim();
}

function fixUnbalancedDollars(str: string): string {
  const withoutDisplay = str.replace(/\$\$[\s\S]*?\$\$/g, "");
  const singleDollars = withoutDisplay.match(/(?<!\\)\$/g);
  if (singleDollars && singleDollars.length % 2 !== 0) {
    return `${str}$`;
  }
  return str;
}

function parseCorrectAnswer(q: ExtractedQuestion):
  | { value: string }
  | { numeric: number; tolerance: number } {
  const raw = String(q.correct_answer_raw ?? "").trim();
  if (q.question_type === "numerical") {
    const clean = raw.replace(/\$/g, "").trim();

    // 1. LaTeX / plain scientific notation: e.g. "4 \times 10^{-4}", "7.5 * 10^-3", "4e-4"
    const sciMatch = clean.match(
      /(-?\d+(?:\.\d+)?)\s*(?:\\times|x|\*)\s*10\s*\^\s*\{?\s*(-?\d+)\s*\}?/i
    );
    if (sciMatch) {
      const val = Number(sciMatch[1]) * Math.pow(10, Number(sciMatch[2]));
      const tol = Math.abs(val) < 0.01 ? Math.max(Math.abs(val) * 0.05, 1e-6) : 0.01;
      return { numeric: val, tolerance: tol };
    }

    // 2. LaTeX or plain fraction: e.g. "\frac{3}{2}" or "3/2"
    const fracMatch =
      clean.match(/\\(?:d|t)?frac\{\s*(-?\d+(?:\.\d+)?)\s*\}\{\s*(-?\d+(?:\.\d+)?)\s*\}/) ??
      clean.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/);
    if (fracMatch && Number(fracMatch[2]) !== 0) {
      const val = Number(fracMatch[1]) / Number(fracMatch[2]);
      return { numeric: Number(val.toFixed(4)), tolerance: 0.01 };
    }

    // 3. Standard number or e-notation (ignores trailing units like "m/s")
    const numMatch = clean.match(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/i);
    const num = numMatch ? Number(numMatch[0]) : NaN;
    const tol = !Number.isNaN(num) && Math.abs(num) < 0.01 ? Math.max(Math.abs(num) * 0.05, 1e-6) : 0.01;
    return { numeric: Number.isNaN(num) ? NaN : num, tolerance: tol };
  }
  const letterMatch = raw.toUpperCase().match(/[ABCD]/);
  if (letterMatch) return { value: letterMatch[0] };
  const numMap: Record<string, string> = { "1": "A", "2": "B", "3": "C", "4": "D" };
  return { value: numMap[raw] ?? "" };
}

function runQualityGuard(
  q: ExtractedQuestion,
  stem: string,
  storedOptions: StoredOption[],
  questionImageUrl: string | null,
  parsedAnswer: { value: string } | { numeric: number; tolerance: number }
): GuardResult {
  if (stem.length < 8 && !questionImageUrl) {
    return { ok: false, reason: "short/empty stem" };
  }

  if (q.question_type === "numerical") {
    if (!("numeric" in parsedAnswer) || Number.isNaN(parsedAnswer.numeric)) {
      return { ok: false, reason: `bad numerical answer "${q.correct_answer_raw}"` };
    }
    return { ok: true };
  }

  if (storedOptions.length !== 4) {
    return { ok: false, reason: `MCQ options count=${storedOptions.length}` };
  }
  for (const opt of storedOptions) {
    if (!opt.text && !opt.image_url) {
      return { ok: false, reason: `empty option ${opt.key}` };
    }
  }
  if (!("value" in parsedAnswer) || !["A", "B", "C", "D"].includes(parsedAnswer.value)) {
    return { ok: false, reason: `bad MCQ answer "${q.correct_answer_raw}"` };
  }
  return { ok: true };
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error(`${label} timed out after ${ms / 1000}s`)), ms)
    ),
  ]);
}

async function queryOpenRouterFallback(
  pdfPath: string,
  prompt: string
): Promise<ExtractedQuestion[]> {
  const orKey = process.env.OPENROUTER_API_KEY?.trim();
  if (!orKey) return [];

  try {
    const { pdf } = await import("pdf-to-img");
    const doc = await pdf(pdfPath, { scale: 1.4 });
    const contentParts: Record<string, unknown>[] = [{ type: "text", text: prompt }];

    let pageCount = 0;
    for await (const buf of doc) {
      pageCount++;
      if (pageCount > 24) break;
      contentParts.push({
        type: "image_url",
        image_url: { url: `data:image/jpeg;base64,${Buffer.from(buf).toString("base64")}` },
      });
    }

    const freeModels = [
      "nvidia/nemotron-3.5-super-vl:free",
      "google/gemma-4-31b-it:free",
      "openrouter/free",
    ];

    for (const model of freeModels) {
      try {
        const res = await withTimeout(
          fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${orKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model,
              messages: [{ role: "user", content: contentParts }],
              max_tokens: 24576,
            }),
          }),
          45000,
          `openrouter/${model}`
        );
        if (!res.ok) continue;
        const data = (await res.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const list = parseJsonArray(data.choices?.[0]?.message?.content ?? "[]");
        if (list.length > 0) return list;
      } catch {
        // Try next free model
      }
    }
  } catch {
    // Ignore render error
  }
  return [];
}

async function extractRangeBatch(
  pdfPath: string,
  pdfPart: ReturnType<typeof createPartFromUri> | { inlineData: { data: string; mimeType: string } },
  subjectSlug: SubjectSlug,
  year: number,
  shift: string,
  keys: string[],
  qNumbers: number[],
  keyOffset: number
): Promise<ExtractedQuestion[]> {
  const models = ["gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];
  const orderedKeys = keys.map((_, idx) => keys[(idx + keyOffset) % keys.length]);
  const prompt = buildSubjectRangePrompt(subjectSlug, year, shift, qNumbers);

  let bestList: ExtractedQuestion[] = [];

  for (const activeModel of models) {
    for (let kIdx = 0; kIdx < orderedKeys.length; kIdx++) {
      const actualKeyNum = ((kIdx + keyOffset) % keys.length) + 1;
      const client = new GoogleGenAI({ apiKey: orderedKeys[kIdx] });

      for (let attempt = 1; attempt <= 2; attempt++) {
        try {
          const response = await withTimeout(
            client.models.generateContent({
              model: activeModel,
              contents: [pdfPart, prompt],
              config: {
                responseMimeType: "application/json",
                maxOutputTokens: 24576,
              },
            }),
            35000,
            `${subjectSlug}/${activeModel}`
          );

          const list = parseJsonArray(response.text ?? "[]");
          if (list.length > bestList.length) bestList = list;

          if (list.length >= Math.max(1, qNumbers.length - 1)) {
            return list;
          }
          break;
        } catch (err) {
          const msg = String((err as Error)?.message || err).replace(/\s+/g, " ").slice(0, 75);
          const is503 = msg.includes("503") || msg.toLowerCase().includes("high demand");
          if (attempt === 1 && is503) {
            await sleep(4500 * attempt);
            continue;
          }
          console.log(
            `   [${subjectSlug.toUpperCase()} | Q${qNumbers[0]}..${qNumbers[qNumbers.length - 1]} | key#${actualKeyNum} | ${activeModel}] ${msg}`
          );
          break;
        }
      }
    }
  }

  if (bestList.length < Math.ceil(qNumbers.length / 2)) {
    const backup = await queryOpenRouterFallback(pdfPath, prompt);
    if (backup.length > bestList.length) {
      console.log(
        `   [${subjectSlug.toUpperCase()} | Q${qNumbers[0]}..${qNumbers[qNumbers.length - 1]} | OpenRouter] recovered ${backup.length} Qs`
      );
      bestList = backup;
    }
  }

  return bestList;
}

async function extractSubjectInHalves(
  pdfPath: string,
  pdfPart: ReturnType<typeof createPartFromUri> | { inlineData: { data: string; mimeType: string } },
  subjectSlug: SubjectSlug,
  year: number,
  shift: string,
  keys: string[]
): Promise<ExtractedQuestion[]> {
  const totalPerSub = year >= 2025 || year === 2020 ? 25 : 30;
  const mid = Math.ceil(totalPerSub / 2);
  const firstHalf = Array.from({ length: mid }, (_, i) => i + 1);
  const secondHalf = Array.from({ length: totalPerSub - mid }, (_, i) => mid + i + 1);

  const baseOffset = subjectSlug === "physics" ? 0 : subjectSlug === "chemistry" ? 1 : 2;
  const [part1, part2] = await Promise.all([
    extractRangeBatch(pdfPath, pdfPart, subjectSlug, year, shift, keys, firstHalf, baseOffset),
    extractRangeBatch(
      pdfPath,
      pdfPart,
      subjectSlug,
      year,
      shift,
      keys,
      secondHalf,
      baseOffset + 1
    ),
  ]);

  const byNum = new Map<number, ExtractedQuestion>();
  const acceptValid = (items: ExtractedQuestion[]) => {
    for (const q of items) {
      let n = Number(q.question_number);
      // Normalize continuous 1-90 PDF numbering back to 1..30 if model still output 31..90
      if (n > totalPerSub && n <= totalPerSub * 3) {
        n = ((n - 1) % totalPerSub) + 1;
        q.question_number = n;
      }
      if (n < 1 || n > totalPerSub || byNum.has(n)) continue;
      const check = resolveVerifiedChapterSlug(
        q.chapter_slug,
        q.topic_name,
        String(q.question_latex ?? ""),
        String(q.solution_latex ?? ""),
        FULL_SYLLABUS[subjectSlug]
      );
      if (!check.slug) continue;
      q.chapter_slug = check.slug;
      byNum.set(n, q);
    }
  };

  acceptValid([...part1, ...part2]);

  for (let retry = 1; retry <= 3; retry++) {
    const missing = Array.from({ length: totalPerSub }, (_, i) => i + 1).filter(
      (n) => !byNum.has(n)
    );
    if (missing.length === 0) break;

    console.log(
      `   [${subjectSlug.toUpperCase()}] Re-scanning ${missing.length} missing Q(s) in small batches (retry ${retry}/3)...`
    );

    // Chunk missing questions into batches of 5 so the model never truncates
    for (let i = 0; i < missing.length; i += 5) {
      const slice = missing.slice(i, i + 5);
      const extra = await extractRangeBatch(
        pdfPath,
        pdfPart,
        subjectSlug,
        year,
        shift,
        keys,
        slice,
        baseOffset + retry + i
      );
      acceptValid(extra);
    }
  }

  const merged = Array.from(byNum.values()).sort(
    (a, b) => Number(a.question_number) - Number(b.question_number)
  );
  console.log(`   [${subjectSlug.toUpperCase()}] collected ${merged.length}/${totalPerSub} Qs`);
  return await auditSubjectClassification(subjectSlug, merged, FULL_SYLLABUS[subjectSlug], keys);
}

async function renderNeededPages(pdfPath: string, neededPages: Set<number>) {
  const pageMap = new Map<number, Buffer>();
  if (neededPages.size === 0) return pageMap;

  const { pdf } = await import("pdf-to-img");
  const document = await pdf(pdfPath, { scale: 2.5 });

  let pageNum = 1;
  for await (const pageBuffer of document) {
    if (neededPages.has(pageNum)) {
      pageMap.set(pageNum, Buffer.from(pageBuffer));
    }
    pageNum++;
  }
  return pageMap;
}

async function cropAndUploadDiagram(
  pageBuffer: Buffer,
  box: BBox,
  storagePath: string
): Promise<string | null> {
  const [rawYmin, rawXmin, rawYmax, rawXmax] = box.map(Number);
  if ([rawYmin, rawXmin, rawYmax, rawXmax].some((n) => Number.isNaN(n))) return null;

  const ymin = Math.max(0, Math.min(1000, rawYmin));
  const xmin = Math.max(0, Math.min(1000, rawXmin));
  const ymax = Math.max(0, Math.min(1000, rawYmax));
  const xmax = Math.max(0, Math.min(1000, rawXmax));

  if (ymax <= ymin + 5 || xmax <= xmin + 5) return null;

  const meta = await sharp(pageBuffer).metadata();
  const imgW = meta.width ?? 0;
  const imgH = meta.height ?? 0;
  if (imgW < 50 || imgH < 50) return null;

  const pad = 12;
  const left = Math.max(0, Math.floor((xmin / 1000) * imgW) - pad);
  const top = Math.max(0, Math.floor((ymin / 1000) * imgH) - pad);
  const width = Math.min(imgW - left, Math.ceil(((xmax - xmin) / 1000) * imgW) + pad * 2);
  const height = Math.min(imgH - top, Math.ceil(((ymax - ymin) / 1000) * imgH) + pad * 2);

  if (width < 20 || height < 20) return null;

  const croppedPng = await sharp(pageBuffer)
    .extract({ left, top, width, height })
    .png({ compressionLevel: 9 })
    .toBuffer();

  const { error: uploadErr } = await supabase.storage
    .from("question-images")
    .upload(storagePath, croppedPng, {
      contentType: "image/png",
      upsert: true,
    });

  if (uploadErr) return null;

  const { data } = supabase.storage.from("question-images").getPublicUrl(storagePath);
  return data.publicUrl;
}

async function main() {
  const args = process.argv.slice(2);
  const pdfArg = args.find((a) => !a.startsWith("--"));
  const examFlagIdx = args.indexOf("--exam");
  const examSlug = examFlagIdx !== -1 && args[examFlagIdx + 1] ? args[examFlagIdx + 1] : "jee-main";
  const replaceShift = args.includes("--replace");

  const apiKeys = getAllGeminiKeys();
  if (apiKeys.length === 0) {
    console.error("Missing GEMINI_API_KEY or GEMINI_API_KEYS in .env.local");
    process.exit(1);
  }

  if (!pdfArg) {
    console.error(
      "Usage: npx tsx scripts/extract-nta-pdf.ts data/nta-pdfs/2026-jan-21-s1.pdf [--replace]"
    );
    process.exit(1);
  }

  const pdfPath = path.resolve(pdfArg);
  if (!fs.existsSync(pdfPath)) {
    console.error(`File not found: ${pdfPath}`);
    process.exit(1);
  }

  const { year, shift, slug: fileSlug } = parseMetaFromFilename(pdfPath);
  const fileSizeMB = fs.statSync(pdfPath).size / (1024 * 1024);
  console.log(
    `\nReading ${path.basename(pdfPath)} (${fileSizeMB.toFixed(2)} MB) -> ${examSlug} | ${year} | ${shift}`
  );

  const primaryAi = new GoogleGenAI({ apiKey: apiKeys[0] });
  let pdfPart: ReturnType<typeof createPartFromUri> | { inlineData: { data: string; mimeType: string } };
  let uploadedFileName: string | null = null;

  if (fileSizeMB < 18) {
    const base64 = fs.readFileSync(pdfPath).toString("base64");
    pdfPart = { inlineData: { data: base64, mimeType: "application/pdf" } };
  } else {
    const uploaded = await primaryAi.files.upload({
      file: pdfPath,
      config: { mimeType: "application/pdf" },
    });
    if (!uploaded.uri || !uploaded.mimeType) {
      throw new Error("Failed to obtain URI from Gemini Files API.");
    }
    uploadedFileName = uploaded.name ?? null;
    pdfPart = createPartFromUri(uploaded.uri, uploaded.mimeType);
  }

  const { data: exam } = await supabase
    .from("exams")
    .select("id, slug, name")
    .eq("slug", examSlug)
    .single();
  if (!exam) throw new Error(`Exam "${examSlug}" not found in Supabase.`);

  const { data: subjects } = await supabase
    .from("subjects")
    .select("id, slug")
    .eq("exam_id", exam.id);
  const subjectIdBySlug = new Map<string, string>((subjects ?? []).map((s) => [s.slug, s.id]));

  const { data: chapters } = await supabase
    .from("chapters")
    .select("id, subject_id, slug, name")
    .in("subject_id", Array.from(subjectIdBySlug.values()));
  const chapterIdBySubAndSlug = new Map<string, string>(
    (chapters ?? []).map((c) => [`${c.subject_id}:${c.slug}`, c.id])
  );

  const { data: topics } = await supabase
    .from("topics")
    .select("id, chapter_id, name")
    .in("chapter_id", (chapters ?? []).map((c) => c.id));

  const topicsByChapterId = new Map<string, { id: string; name: string }[]>();
  for (const t of topics ?? []) {
    const arr = topicsByChapterId.get(t.chapter_id) ?? [];
    arr.push({ id: t.id, name: t.name });
    topicsByChapterId.set(t.chapter_id, arr);
  }

  const subjectSlugs: SubjectSlug[] = ["physics", "chemistry", "mathematics"];
  const subjectResults = await Promise.all(
    subjectSlugs.map(async (subjectSlug) => {
      const questions = await extractSubjectInHalves(pdfPath, pdfPart, subjectSlug, year, shift, apiKeys);
      return { subjectSlug, questions };
    })
  );

  const totalExtractedRaw = subjectResults.reduce((acc, r) => acc + r.questions.length, 0);
  if (totalExtractedRaw === 0) {
    throw new Error("0 questions extracted across all 3 subjects. Keeping existing rows intact.");
  }

  if (replaceShift) {
    const { error: delErr } = await supabase
      .from("questions")
      .delete()
      .eq("exam_id", exam.id)
      .eq("year", year)
      .eq("shift", shift);
    if (delErr) {
      throw new Error(`Failed to clear old shift rows: ${delErr.message}`);
    }
  }

  // Load only pre-existing DB fingerprints before inserting this run's rows
  const preExistingFingerprints = new Set<string>();
  const otherShiftQuestionIdsByFp = new Map<string, string[]>();

  let offset = 0;
  while (true) {
    const { data: batchRows } = await supabase
      .from("questions")
      .select("id, year, shift, question_latex")
      .eq("exam_id", exam.id)
      .range(offset, offset + 999);
    if (!batchRows || batchRows.length === 0) break;

    for (const r of batchRows) {
      const fp = normalizeFingerprint(String(r.question_latex ?? ""));
      if (!fp) continue;
      if (Number(r.year) === year && String(r.shift ?? "") === shift) {
        preExistingFingerprints.add(fp);
      } else {
        const list = otherShiftQuestionIdsByFp.get(fp) ?? [];
        list.push(String(r.id));
        otherShiftQuestionIdsByFp.set(fp, list);
      }
    }
    offset += 1000;
  }

  // Deduplicate within this run strictly by question_number per subject
  const uniqueBySubject: { subject: SubjectSlug; question: ExtractedQuestion }[] = [];
  for (const { subjectSlug, questions } of subjectResults) {
    const seenNums = new Set<number>();
    const fallbackList: ExtractedQuestion[] = [];

    for (const q of questions) {
      const qNum = Number(q.question_number);
      if (Number.isInteger(qNum) && qNum >= 1 && qNum <= 35) {
        if (!seenNums.has(qNum)) {
          seenNums.add(qNum);
          uniqueBySubject.push({ subject: subjectSlug, question: q });
        }
      } else {
        fallbackList.push(q);
      }
    }

    for (const q of fallbackList) {
      uniqueBySubject.push({ subject: subjectSlug, question: q });
    }
  }

  const neededPages = new Set<number>();
  for (const { question: q } of uniqueBySubject) {
    if (q.has_diagram && q.page_number && Array.isArray(q.diagram_box) && q.diagram_box.length === 4) {
      neededPages.add(Number(q.page_number));
    }
    if (Array.isArray(q.options)) {
      for (const opt of q.options) {
        if (opt.has_image && opt.page_number && Array.isArray(opt.image_box) && opt.image_box.length === 4) {
          neededPages.add(Number(opt.page_number));
        }
      }
    }
  }

  let pageBuffers = new Map<number, Buffer>();
  if (neededPages.size > 0) {
    pageBuffers = await renderNeededPages(pdfPath, neededPages);
  }

  const rowsToInsert: Record<string, unknown>[] = [];
  const existingIdsToFlagRepeated = new Set<string>();
  let skippedSameShift = 0;
  let repeatedCount = 0;
  let uploadedQuestionImgs = 0;
  let uploadedOptionImgs = 0;
  let blockedByGuard = 0;
  const insertedPerSubject: Record<string, number> = {
    physics: 0,
    chemistry: 0,
    mathematics: 0,
  };

  for (let idx = 0; idx < uniqueBySubject.length; idx++) {
    const { subject: subjectSlug, question: q } = uniqueBySubject[idx];
    const subjectId = subjectIdBySlug.get(subjectSlug);
    if (!subjectId) continue;

    const stem = fixUnbalancedDollars(cleanLatexText(String(q.question_latex ?? "")));
    const fp = normalizeFingerprint(stem);

    if (fp && preExistingFingerprints.has(fp)) {
      skippedSameShift++;
      continue;
    }

    const priorMatches = fp ? otherShiftQuestionIdsByFp.get(fp) ?? [] : [];
    const isRepeatedAcrossShifts = priorMatches.length > 0;
    if (isRepeatedAcrossShifts) {
      repeatedCount++;
      for (const priorId of priorMatches) {
        existingIdsToFlagRepeated.add(priorId);
      }
    }

        const resolvedCh = resolveVerifiedChapterSlug(
      q.chapter_slug,
      q.topic_name,
      stem,
      String(q.solution_latex ?? ""),
      FULL_SYLLABUS[subjectSlug]
    );
    if (!resolvedCh.slug) {
      blockedByGuard++;
      console.log(`   [Chapter Guard | ${subjectSlug} Q${q.question_number}] Rejected unmatched chapter_slug="${q.chapter_slug}"`);
      continue;
    }
    const chapterId = chapterIdBySubAndSlug.get(`${subjectId}:${resolvedCh.slug}`);
    if (!chapterId) continue;

    const chTopics = topicsByChapterId.get(chapterId) ?? [];
    const matchedTopic =
      chTopics.find((t) => t.name.toLowerCase() === String(q.topic_name ?? "").toLowerCase()) ??
      chTopics.find((t) =>
        t.name.toLowerCase().includes(String(q.topic_name ?? "").toLowerCase().slice(0, 10))
      ) ??
      chTopics[0] ??
      null;

    let questionImageUrl: string | null = null;
    if (
      q.has_diagram &&
      q.page_number &&
      Array.isArray(q.diagram_box) &&
      q.diagram_box.length === 4
    ) {
      const pageBuf = pageBuffers.get(Number(q.page_number));
      if (pageBuf) {
        const storagePath = `${examSlug}/${fileSlug}/${subjectSlug}-q${q.question_number || idx + 1}.png`;
        questionImageUrl = await cropAndUploadDiagram(pageBuf, q.diagram_box, storagePath);
        if (questionImageUrl) uploadedQuestionImgs++;
      }
    }

    if (
      (!Array.isArray(q.options) || q.options.length === 0) &&
      /^-?\d+(\.\d+)?$/.test(String(q.correct_answer_raw ?? "").trim())
    ) {
      q.question_type = "numerical";
    }

    const storedOptions: StoredOption[] = [];
    if (q.question_type !== "numerical" && Array.isArray(q.options)) {
      const rawOpts = q.options.slice(0, 4);
      for (let oIdx = 0; oIdx < rawOpts.length; oIdx++) {
        const o = rawOpts[oIdx];
        const optKey = o.key || ["A", "B", "C", "D"][oIdx];
        let optImageUrl: string | undefined;

        if (
          o.has_image &&
          o.page_number &&
          Array.isArray(o.image_box) &&
          o.image_box.length === 4
        ) {
          const optPageBuf = pageBuffers.get(Number(o.page_number));
          if (optPageBuf) {
            const optStoragePath = `${examSlug}/${fileSlug}/${subjectSlug}-q${q.question_number || idx + 1}-opt-${optKey.toLowerCase()}.png`;
            const url = await cropAndUploadDiagram(optPageBuf, o.image_box, optStoragePath);
            if (url) {
              optImageUrl = url;
              uploadedOptionImgs++;
            }
          }
        }

        storedOptions.push({
          key: optKey,
          text: fixUnbalancedDollars(cleanLatexText(String(o.text ?? ""))),
          ...(optImageUrl ? { image_url: optImageUrl } : {}),
        });
      }
    }

    const cleanSolution = sanitizeLatexNewlines(fixUnbalancedDollars(cleanLatexText(String(q.solution_latex ?? ""))));
    const cleanHint = sanitizeLatexNewlines(fixUnbalancedDollars(cleanLatexText(String(q.hint_latex ?? ""))));
    const rawParsedAnswer = parseCorrectAnswer(q);
    let parsedAnswer = rawParsedAnswer;
    if ("value" in rawParsedAnswer) {
      const verifiedAns = verifyAnswerAgainstSolution(
        q.question_type === "numerical" ? "numerical" : "mcq",
        rawParsedAnswer.value,
        storedOptions,
        cleanSolution
      );
      if (verifiedAns.corrected && verifiedAns.note) {
        console.log(`   [Verifier | ${subjectSlug} Q${q.question_number}] ${verifiedAns.note}`);
        parsedAnswer = { value: verifiedAns.answer };
      }
    }
    const guard = runQualityGuard(q, stem, storedOptions, questionImageUrl, parsedAnswer);
    if (!guard.ok) {
      blockedByGuard++;
      console.log(`   [Guard skip | ${subjectSlug} Q${q.question_number}] ${guard.reason}`);
      continue;
    }

    insertedPerSubject[subjectSlug]++;

    rowsToInsert.push({
      exam_id: exam.id,
      subject_id: subjectId,
      chapter_id: chapterId,
      topic_id: matchedTopic?.id ?? null,
      question_type: q.question_type === "numerical" ? "numerical" : "mcq",
      question_latex: stem,
      question_image_url: questionImageUrl,
      options: storedOptions,
      correct_answer: parsedAnswer,
      solution_latex: cleanSolution,
      hint_latex: cleanHint,
      difficulty: ["easy", "medium", "hard"].includes(q.difficulty) ? q.difficulty : "medium",
      year,
      shift,
      is_repeated: isRepeatedAcrossShifts,
      is_important: Boolean(isRepeatedAcrossShifts),
    });
  }

  const outDir = path.resolve("data/extracted");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(
    path.join(outDir, `${fileSlug}.json`),
    JSON.stringify(uniqueBySubject, null, 2),
    "utf-8"
  );

  if (rowsToInsert.length > 0) {
    const { error: insertErr } = await supabase.from("questions").insert(rowsToInsert);
    if (insertErr) {
      throw new Error(`Supabase insert failed: ${insertErr.message}`);
    }
  }

  if (existingIdsToFlagRepeated.size > 0) {
    const idsArr = Array.from(existingIdsToFlagRepeated);
    for (let i = 0; i < idsArr.length; i += 200) {
      await supabase
        .from("questions")
        .update({ is_repeated: true, is_important: true })
        .in("id", idsArr.slice(i, i + 200));
    }
  }

  if (uploadedFileName) {
    await primaryAi.files.delete({ name: uploadedFileName }).catch(() => {});
  }

  console.log(
    `DONE! Uploaded ${rowsToInsert.length} PYQs for ${year} (${shift}) [P:${insertedPerSubject.physics} C:${insertedPerSubject.chemistry} M:${insertedPerSubject.mathematics}] | Repeated: ${repeatedCount} | Diagrams: ${uploadedQuestionImgs}Q + ${uploadedOptionImgs}Opt`
  );
  if (skippedSameShift > 0) console.log(`Skipped ${skippedSameShift} already-present Qs.`);
  if (blockedByGuard > 0) console.log(`Quality Guard blocked ${blockedByGuard} incomplete rows.`);
}

main().catch((err) => {
  console.error("Extraction failed:", err);
  process.exit(1);
});
// ===== [END SECTION] =====








