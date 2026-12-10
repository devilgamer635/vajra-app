// ===== [SECTION: SCRIPTS / extract-nta-pdf-v2] =====
import fs from "fs";
import path from "path";
import { createRequire } from "module";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

// Node 20 compatibility polyfills for Supabase Realtime & pdfjs-dist
const require = createRequire(import.meta.url);
const WebSocket = require("ws");
(globalThis as Record<string, unknown>).WebSocket = WebSocket;

if (typeof (Promise as unknown as { withResolvers?: unknown }).withResolvers !== "function") {
  (Promise as unknown as { withResolvers: unknown }).withResolvers = function <T>() {
    let resolve!: (value: T | PromiseLike<T>) => void;
    let reject!: (reason?: unknown) => void;
    const promise = new Promise<T>((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  };
}

if (typeof (process as unknown as { getBuiltinModule?: unknown }).getBuiltinModule !== "function") {
  (process as unknown as { getBuiltinModule: (id: string) => unknown }).getBuiltinModule = (
    id: string
  ) => {
    try {
      return require(id);
    } catch {
      return undefined;
    }
  };
}

import { GoogleGenAI, createPartFromUri } from "@google/genai";
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";
import { FULL_SYLLABUS, type SubjectSlug } from "../src/config/syllabus.config";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const geminiKey = process.env.GEMINI_API_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}
if (!geminiKey) {
  console.error("Missing GEMINI_API_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const ai = new GoogleGenAI({ apiKey: geminiKey });

type BBox = [number, number, number, number]; // [ymin, xmin, ymax, xmax] normalized 0-1000

interface ExtractedOption {
  key: string;
  text: string;
  has_image?: boolean;
  page_number?: number | null;
  image_box?: BBox | null;
}

interface ExtractedQuestion {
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
  has_diagram: boolean;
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
  warnings: string[];
  errors: string[];
}

function parseMetaFromFilename(filePath: string): { year: number; shift: string; slug: string } {
  const base = path.basename(filePath, path.extname(filePath)).toLowerCase();
  const match = base.match(/^(\d{4})-([a-z]+)-(\d{1,2})-s(\d)$/i);
  if (match) {
    const year = Number(match[1]);
    const mon = match[2].charAt(0).toUpperCase() + match[2].slice(1, 3);
    const day = match[3].padStart(2, "0");
    const shiftNum = match[4];
    return { year, shift: `${mon} ${day} Shift ${shiftNum}`, slug: base };
  }
  const yearMatch = base.match(/(\d{4})/);
  return {
    year: yearMatch ? Number(yearMatch[1]) : new Date().getFullYear(),
    shift: base,
    slug: base,
  };
}

function buildSubjectPrompt(subjectSlug: SubjectSlug, year: number, shift: string): string {
  const subjectLabel =
    subjectSlug === "physics"
      ? "Physics"
      : subjectSlug === "chemistry"
      ? "Chemistry"
      : "Mathematics";

  const chapterCatalog = FULL_SYLLABUS[subjectSlug]
    .map((c) => `- "${c.slug}" (${c.name}) | Topics: ${c.topics.join(", ")}`)
    .join("\n");

  return `You are an expert JEE Main ${subjectLabel} paper digitizer with zero tolerance for typos or missing data.
Extract ONLY the ${subjectLabel} questions from this official JEE Main PDF (${year}, ${shift}).

STRICT EXTRACTION RULES:
1. IGNORE cover pages, general instructions, headers, footers, page numbers, watermarks, and ending pages.
2. Extract ALL ${subjectLabel} questions in order (typically 25: 20 MCQs + 5 Numericals). Do NOT include other subjects.
3. TEXT & MATH PRECISION:
   - Fix any hyphenated line breaks from the PDF (e.g. "respective-ly" -> "respectively").
   - Never drop variables, minus signs, subscripts, superscripts, limits, or units.
   - Format all math/chemistry expressions in clean KaTeX using $...$ (inline) and $$...$$ (display).
   - If a question contains a DATA TABLE (e.g. thermodynamic values, match-the-following columns), preserve it cleanly inside "question_latex" as a Markdown table using | col1 | col2 | syntax.
4. CHAPTER & TOPIC MAPPING:
   - Assign "chapter_slug" STRICTLY from the allowed list below and pick the closest "topic_name".
5. QUESTION DIAGRAMS (figures, graphs, circuits, ray diagrams, reaction schemes):
   - If the question stem itself has a diagram/figure/reaction scheme, set "has_diagram": true, "page_number" (1-indexed PDF page), and "diagram_box": [ymin, xmin, ymax, xmax] (0-1000 scale) tightly bounding ONLY that figure.
   - Otherwise set "has_diagram": false, "page_number": null, "diagram_box": null.
6. INDIVIDUAL OPTION DIAGRAMS (graphs or chemical structures in options A, B, C, D):
   - For MCQs, return 4 options with keys "A", "B", "C", "D".
   - If an option is a diagram, graph, or chemical structure (even if it continues on the NEXT page!), set "has_image": true, "page_number": <exact 1-indexed page of that option>, and "image_box": [ymin, xmin, ymax, xmax] (0-1000 scale) bounding ONLY that individual option's diagram (not the other options). Put a short text description or "" in "text".
   - If an option is text/LaTeX only, set "has_image": false, "page_number": null, "image_box": null.
7. NUMERICALS:
   - "options": [] and "correct_answer_raw": exact integer/decimal as string (e.g. "12").
8. ANSWERS & SOLUTIONS:
   - Solve every question carefully and double-check arithmetic before setting "correct_answer_raw", concise step-by-step "solution_latex", and 1-line "hint_latex".
9. CRITICAL JSON RULE: Always double-escape every LaTeX backslash inside JSON strings (e.g. \\\\frac, \\\\alpha, \\\\rightarrow, \\\\text).

ALLOWED ${subjectLabel.toUpperCase()} CHAPTER SLUGS:
${chapterCatalog}

Return ONLY a valid JSON array matching this exact schema:
[
  {
    "question_number": 1,
    "chapter_slug": "exact-slug-from-list",
    "topic_name": "Topic name",
    "question_type": "mcq",
    "question_latex": "Clean text with $LaTeX$ and optional Markdown table",
    "options": [
      {"key": "A", "text": "...", "has_image": false, "page_number": null, "image_box": null},
      {"key": "B", "text": "...", "has_image": false, "page_number": null, "image_box": null},
      {"key": "C", "text": "...", "has_image": false, "page_number": null, "image_box": null},
      {"key": "D", "text": "...", "has_image": false, "page_number": null, "image_box": null}
    ],
    "correct_answer_raw": "A",
    "solution_latex": "Concise step-by-step solution with $LaTeX$",
    "hint_latex": "Short 1-line hint",
    "difficulty": "medium",
    "has_diagram": false,
    "page_number": null,
    "diagram_box": null
  }
]`;
}

function repairLatexJson(raw: string): string {
  return raw.replace(/\\(\\|["/bfnrt]|u[0-9a-fA-F]{4})|\\/g, (match, valid) => {
    if (valid) return match;
    return "\\\\";
  });
}

function cleanLatexText(text: string): string {
  return text
    .replace(/\uFFFD/g, "")
    .replace(/([a-zA-Z])-\s*\n\s*([a-zA-Z])/g, "$1$2")
    .trim();
}

function hasUnbalancedDollars(str: string): boolean {
  const withoutDisplay = str.replace(/\$\$[\s\S]*?\$\$/g, "");
  const singleDollars = withoutDisplay.match(/(?<!\\)\$/g);
  return Boolean(singleDollars && singleDollars.length % 2 !== 0);
}

function parseCorrectAnswer(q: ExtractedQuestion):
  | { value: string }
  | { numeric: number; tolerance: number } {
  const raw = String(q.correct_answer_raw ?? "").trim();
  if (q.question_type === "numerical") {
    const cleaned = raw.replace(/[^0-9.\-]/g, "");
    const num = Number(cleaned);
    return { numeric: Number.isNaN(num) ? NaN : num, tolerance: 0.01 };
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
  const warnings: string[] = [];
  const errors: string[] = [];

  if (stem.length < 12 && !questionImageUrl) {
    errors.push("Question stem is empty or too short.");
  }
  if (hasUnbalancedDollars(stem)) {
    warnings.push("Unbalanced $ delimiter in question_latex.");
  }
  if (q.has_diagram && !questionImageUrl) {
    warnings.push("Question flagged has_diagram=true but diagram image failed to crop/upload.");
  }

  if (q.question_type === "mcq") {
    if (storedOptions.length !== 4) {
      errors.push(`MCQ has ${storedOptions.length} options instead of 4.`);
    } else {
      for (const opt of storedOptions) {
        if (!opt.text && !opt.image_url) {
          errors.push(`Option ${opt.key} has neither text nor image_url.`);
        }
        if (opt.text && hasUnbalancedDollars(opt.text)) {
          warnings.push(`Unbalanced $ delimiter in Option ${opt.key}.`);
        }
      }
    }
    if (!("value" in parsedAnswer) || !["A", "B", "C", "D"].includes(parsedAnswer.value)) {
      errors.push(`Invalid MCQ answer "${q.correct_answer_raw}".`);
    }
  } else {
    if (!("numeric" in parsedAnswer) || Number.isNaN(parsedAnswer.numeric)) {
      errors.push(`Invalid numerical answer "${q.correct_answer_raw}".`);
    }
  }

  return { ok: errors.length === 0, warnings, errors };
}

async function extractSubject(
  pdfPart: ReturnType<typeof createPartFromUri> | { inlineData: { data: string; mimeType: string } },
  subjectSlug: SubjectSlug,
  year: number,
  shift: string,
  _modelName: string
): Promise<ExtractedQuestion[]> {
  const prompt =
    buildSubjectPrompt(subjectSlug, year, shift) +
    "\n\nCOMPACTNESS RULE: Omit has_image, page_number, and image_box on text-only options. Omit page_number and diagram_box when has_diagram is false. Keep solution_latex concise (2-3 steps). Return ALL questions for this subject.";

  const rawKeys = (process.env.GEMINI_API_KEYS || process.env.GEMINI_API_KEY || "")
    .split(",")
    .map((k) => k.trim())
    .filter(Boolean);

  // Spread Physics -> Key 0, Chemistry -> Key 1, Mathematics -> Key 2 simultaneously
  const subjectOffset = subjectSlug === "physics" ? 0 : subjectSlug === "chemistry" ? 1 : 2;
  const orderedKeys = rawKeys.map((_, idx) => rawKeys[(idx + subjectOffset) % rawKeys.length]);

  const models = ["gemini-3.6-flash", "gemini-3.8-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];

  let bestResult: ExtractedQuestion[] = [];
  let lastErr: unknown;

  for (let kIdx = 0; kIdx < orderedKeys.length; kIdx++) {
    const client = new GoogleGenAI({ apiKey: orderedKeys[kIdx] });

    for (const activeModel of models) {
      try {
        const isG36Plus = activeModel.startsWith("gemini-3.6") || activeModel.startsWith("gemini-3.8");
        const response = await client.models.generateContent({
          model: activeModel,
          contents: [pdfPart, prompt],
          config: {
            responseMimeType: "application/json",
            ...(isG36Plus ? {} : { temperature: 0.1 }),
            thinkingConfig: { thinkingBudget: 0 },
            maxOutputTokens: 24576,
          },
        });

        const text = response.text?.trim() ?? "[]";
        const cleaned = text.replace(/^```json\s*/i, "").replace(/```$/i, "").trim();

        let parsed: unknown;
        try {
          parsed = JSON.parse(cleaned);
        } catch {
          parsed = JSON.parse(repairLatexJson(cleaned));
        }

        const list = Array.isArray(parsed) ? (parsed as ExtractedQuestion[]) : [];
        if (list.length > bestResult.length) bestResult = list;

        if (list.length >= 22) {
          console.log(`   [${subjectSlug.toUpperCase()} | ${activeModel}] Extracted ${list.length} Qs.`);
          return list;
        }
      } catch (err) {
        lastErr = err;
        console.log(`   [${subjectSlug.toUpperCase()} | ${activeModel}] Switching endpoint...`);
      }
    }
  }

  if (bestResult.length > 0) return bestResult;
  throw lastErr;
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

  if (uploadErr) {
    console.warn(`   Warning: image upload failed for ${storagePath}: ${uploadErr.message}`);
    return null;
  }

  const { data } = supabase.storage.from("question-images").getPublicUrl(storagePath);
  return data.publicUrl;
}

async function main() {
  const args = process.argv.slice(2);
  const pdfArg = args.find((a) => !a.startsWith("--"));
  const examFlagIdx = args.indexOf("--exam");
  const examSlug = examFlagIdx !== -1 && args[examFlagIdx + 1] ? args[examFlagIdx + 1] : "jee-main";
  const modelFlagIdx = args.indexOf("--model");
  const modelName =
    modelFlagIdx !== -1 && args[modelFlagIdx + 1]
      ? args[modelFlagIdx + 1]
      : "gemini-3.5-flash-lite";
  const replaceShift = args.includes("--replace");

  if (!pdfArg) {
    console.error("Usage: npx tsx scripts/extract-nta-pdf.ts data/nta-pdfs/2026-jan-21-s1.pdf [--replace]");
    process.exit(1);
  }

  const pdfPath = path.resolve(pdfArg);
  if (!fs.existsSync(pdfPath)) {
    console.error(`File not found: ${pdfPath}`);
    process.exit(1);
  }

  const { year, shift, slug: fileSlug } = parseMetaFromFilename(pdfPath);
  const fileSizeMB = fs.statSync(pdfPath).size / (1024 * 1024);
  console.log(`\nReading ${path.basename(pdfPath)} (${fileSizeMB.toFixed(2)} MB) -> ${examSlug} | ${year} | ${shift}`);
  console.log(`Using model: ${modelName}${replaceShift ? " (REPLACE MODE)" : ""}`);

  let pdfPart: ReturnType<typeof createPartFromUri> | { inlineData: { data: string; mimeType: string } };
  let uploadedFileName: string | null = null;

  if (fileSizeMB < 18) {
    const base64 = fs.readFileSync(pdfPath).toString("base64");
    pdfPart = { inlineData: { data: base64, mimeType: "application/pdf" } };
  } else {
    console.log("Uploading PDF to Gemini Files API...");
    const uploaded = await ai.files.upload({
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

  if (replaceShift) {
    const { error: delErr } = await supabase
      .from("questions")
      .delete()
      .eq("exam_id", exam.id)
      .eq("year", year)
      .eq("shift", shift);
    if (delErr) throw new Error(`Failed clearing old shift rows: ${delErr.message}`);
    console.log(`Cleared existing DB rows for ${year} (${shift}).`);
  }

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

  const { data: existingRows } = await supabase
    .from("questions")
    .select("question_latex")
    .eq("exam_id", exam.id)
    .eq("year", year)
    .eq("shift", shift);

  const existingFingerprints = new Set<string>(
    (existingRows ?? []).map((r) =>
      String(r.question_latex ?? "")
        .toLowerCase()
        .replace(/\s+/g, "")
        .slice(0, 80)
    )
  );

  // Pass 1: Extract all 3 subjects via Vision
  const extractedBySubject: { subject: SubjectSlug; question: ExtractedQuestion }[] = [];
  const neededPages = new Set<number>();

  for (const subjectSlug of ["physics", "chemistry", "mathematics"] as SubjectSlug[]) {
    console.log(`\nExtracting ${subjectSlug.toUpperCase()}...`);
    const questions = await extractSubject(pdfPart, subjectSlug, year, shift, modelName);
    console.log(`   Extracted ${questions.length} ${subjectSlug} questions.`);

    for (const q of questions) {
      extractedBySubject.push({ subject: subjectSlug, question: q });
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
  }

  // Pass 2: Render ONLY pages that contain question or option diagrams
  let pageBuffers = new Map<number, Buffer>();
  if (neededPages.size > 0) {
    console.log(`\nRendering ${neededPages.size} PDF pages for question & option diagram cropping...`);
    pageBuffers = await renderNeededPages(pdfPath, neededPages);
  }

  // Pass 3: Crop diagrams, run Quality Guard, and build clean DB rows
  const rowsToInsert: Record<string, unknown>[] = [];
  const auditIssues: { qNum: number; subject: string; errors: string[]; warnings: string[] }[] = [];
  let skippedDuplicates = 0;
  let uploadedQuestionImgs = 0;
  let uploadedOptionImgs = 0;
  let blockedByGuard = 0;

  for (let idx = 0; idx < extractedBySubject.length; idx++) {
    const { subject: subjectSlug, question: q } = extractedBySubject[idx];
    const subjectId = subjectIdBySlug.get(subjectSlug);
    if (!subjectId) continue;

    const stem = cleanLatexText(String(q.question_latex ?? ""));
    const fp = stem.toLowerCase().replace(/\s+/g, "").slice(0, 80);
    if (fp && existingFingerprints.has(fp)) {
      skippedDuplicates++;
      continue;
    }

    const validChapterSlugs = new Set(FULL_SYLLABUS[subjectSlug].map((c) => c.slug));
    const fallbackSlug = FULL_SYLLABUS[subjectSlug][0].slug;
    const safeChapterSlug = validChapterSlugs.has(q.chapter_slug) ? q.chapter_slug : fallbackSlug;
    const chapterId = chapterIdBySubAndSlug.get(`${subjectId}:${safeChapterSlug}`);
    if (!chapterId) continue;

    const chTopics = topicsByChapterId.get(chapterId) ?? [];
    const matchedTopic =
      chTopics.find((t) => t.name.toLowerCase() === String(q.topic_name ?? "").toLowerCase()) ??
      chTopics.find((t) =>
        t.name.toLowerCase().includes(String(q.topic_name ?? "").toLowerCase().slice(0, 10))
      ) ??
      chTopics[0] ??
      null;

    // Crop question diagram if present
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

    // Auto-normalize numericals if options are empty and answer is numeric
    if (
      (!Array.isArray(q.options) || q.options.length === 0) &&
      /^-?\d+(\.\d+)?$/.test(String(q.correct_answer_raw ?? "").trim())
    ) {
      q.question_type = "numerical";
    }

    // Crop individual option diagrams if present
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
          text: cleanLatexText(String(o.text ?? "")),
          ...(optImageUrl ? { image_url: optImageUrl } : {}),
        });
      }
    }

    const parsedAnswer = parseCorrectAnswer(q);
    const guard = runQualityGuard(q, stem, storedOptions, questionImageUrl, parsedAnswer);

    if (guard.errors.length > 0 || guard.warnings.length > 0) {
      auditIssues.push({
        qNum: q.question_number || idx + 1,
        subject: subjectSlug,
        errors: guard.errors,
        warnings: guard.warnings,
      });
    }

    if (!guard.ok) {
      blockedByGuard++;
      continue;
    }

    existingFingerprints.add(fp);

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
      solution_latex: cleanLatexText(String(q.solution_latex ?? "")),
      hint_latex: cleanLatexText(String(q.hint_latex ?? "")),
      difficulty: ["easy", "medium", "hard"].includes(q.difficulty) ? q.difficulty : "medium",
      year,
      shift,
      is_repeated: false,
    });
  }

  // Save local JSON backup + Quality Guard Audit Report
  const outDir = path.resolve("data/extracted");
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(
    path.join(outDir, `${fileSlug}.json`),
    JSON.stringify(extractedBySubject, null, 2),
    "utf-8"
  );
  if (auditIssues.length > 0) {
    fs.writeFileSync(
      path.join(outDir, `${fileSlug}-audit.json`),
      JSON.stringify(auditIssues, null, 2),
      "utf-8"
    );
  }

  if (rowsToInsert.length > 0) {
    const { error: insertErr } = await supabase.from("questions").insert(rowsToInsert);
    if (insertErr) {
      throw new Error(`Supabase insert failed: ${insertErr.message}`);
    }
  }

  if (uploadedFileName) {
    await ai.files.delete({ name: uploadedFileName }).catch(() => {});
  }

  console.log(`\nDONE! Uploaded ${rowsToInsert.length} verified PYQs for ${year} (${shift}) to Supabase.`);
  console.log(`Images uploaded: ${uploadedQuestionImgs} question diagrams + ${uploadedOptionImgs} individual option diagrams.`);
  if (skippedDuplicates > 0) console.log(`Skipped ${skippedDuplicates} duplicates.`);
  if (blockedByGuard > 0 || auditIssues.length > 0) {
    console.log(
      `Quality Guard: ${blockedByGuard} blocked, ${auditIssues.length} items logged to data/extracted/${fileSlug}-audit.json`
    );
  } else {
    console.log(`Quality Guard: 100% PASSED with zero issues.`);
  }
}

main().catch((err) => {
  console.error("Extraction failed:", err);
  process.exit(1);
});
// ===== [END SECTION] =====