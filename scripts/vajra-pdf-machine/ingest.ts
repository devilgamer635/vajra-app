import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { parseSolvedPdf } from "./parser";
import { parseSolvedPdfWithGemini, parseFilenameMetadata } from "./gemini-extractor";
import {
  extractQuestionDiagramsDirect,
  filterSpoilerDuplicates,
  type DiagramBufferMap,
  type EmbeddedImagePlacement,
  type QuestionImagesMap,
} from "./diagrams";
import { classifyChapterSlug, type SubjectSlug } from "./classifier";

dotenv.config({ path: path.join(process.cwd(), ".env.local") });

const INBOX_DIR = path.join(process.cwd(), "pyq-inbox");
const PROCESSED_DIR = path.join(INBOX_DIR, "_processed");
const REPORT_FILE = path.join(INBOX_DIR, "_last-dry-run-report.json");
const DIAGRAM_BUCKET = "pyq-diagrams";

const rawArgs = process.argv.slice(2);
const flags = new Set(rawArgs);
const getArg = (prefix: string) => rawArgs.find((a) => a.startsWith(prefix))?.slice(prefix.length) || "";

const DRY_RUN = flags.has("--dry-run");
const KEEP_FILES = flags.has("--keep");
const FORCE_UPLOAD = flags.has("--force");
const OFFLINE_ONLY = flags.has("--offline");

const SOURCE_ARG = getArg("--source="); // e.g. data/nta-pdfs
const EXAM_ARG = (getArg("--exam=") || "jee-main").toLowerCase();
const FILE_FILTER = getArg("--file=").toLowerCase();
const LIMIT = Number(getArg("--limit=") || "0");
const FROM_YEAR = Number(getArg("--from=") || "0");
const TO_YEAR = Number(getArg("--to=") || "0");

interface PdfJob {
  examSlug: string;
  pdfPath: string;
  fileName: string;
  fromSourceDir: boolean;
}

interface SubjectInfo {
  id: string;
  slug: string;
}

interface ChapterInfo {
  id: string;
  slug: string;
  name: string;
}

interface TopicInfo {
  id: string;
  chapter_id: string;
  slug: string;
  name: string;
}

type SubjectLookup = Record<string, SubjectInfo>;
type ExamSubjectsLookup = Record<string, SubjectLookup>;
type ChapterLookup = Record<string, ChapterInfo>;
type SubjectChaptersLookup = Record<string, ChapterLookup>;
type InsertRow = Record<string, unknown>;

function normStem(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 140);
}

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function pickBestTopicId(topics: TopicInfo[], textBlob: string): string | null {
  if (!topics || topics.length === 0) return null;
  const lower = textBlob.toLowerCase();
  let bestId = topics[0].id;
  let bestScore = -1;

  for (const t of topics) {
    const words = (t.name + " " + t.slug.replace(/-/g, " "))
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length >= 3 && !["and", "the", "for", "with", "from", "into", "based"].includes(w));
    let score = 0;
    for (const w of new Set(words)) {
      if (lower.includes(w)) score += w.length >= 6 ? 3 : 2;
    }
    if (score > bestScore) {
      bestScore = score;
      bestId = t.id;
    }
  }
  return bestId;
}

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    console.error("ERROR: NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY missing in .env.local");
    process.exit(1);
  }

  const sb = createClient(url, serviceKey, { auth: { persistSession: false } });

  // Resumable manifest when ingesting directly from data/nta-pdfs/ (never moves original files!)
  const sourceDirFull = SOURCE_ARG ? path.resolve(process.cwd(), SOURCE_ARG) : "";
  const manifestPath = sourceDirFull ? path.join(sourceDirFull, "_ingested.json") : "";
  const ingestedSet = new Set<string>();
  if (manifestPath && fs.existsSync(manifestPath) && !FORCE_UPLOAD) {
    try {
      const arr = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as string[];
      for (const f of arr) ingestedSet.add(f.toLowerCase());
    } catch {
      // ignore corrupt manifest
    }
  }

  let jobs: PdfJob[] = [];
  if (sourceDirFull) {
    if (!fs.existsSync(sourceDirFull)) {
      console.error("Source folder not found:", sourceDirFull);
      process.exit(1);
    }
    const files = fs
      .readdirSync(sourceDirFull)
      .filter((f) => f.toLowerCase().endsWith(".pdf"))
      .sort()
      .reverse(); // Newest years first (2026 -> 2002)

    for (const file of files) {
      if (FILE_FILTER && file.toLowerCase() !== FILE_FILTER) continue;
      if (!DRY_RUN && !FORCE_UPLOAD && ingestedSet.has(file.toLowerCase())) continue;

      const meta = parseFilenameMetadata(file, EXAM_ARG);
      if (FROM_YEAR && meta.year < FROM_YEAR) continue;
      if (TO_YEAR && meta.year > TO_YEAR) continue;

      jobs.push({
        examSlug: EXAM_ARG,
        pdfPath: path.join(sourceDirFull, file),
        fileName: file,
        fromSourceDir: true,
      });
    }
  } else {
    if (!fs.existsSync(INBOX_DIR)) {
      console.log("No pyq-inbox/ folder found.");
      return;
    }
    for (const entry of fs.readdirSync(INBOX_DIR, { withFileTypes: true })) {
      if (!entry.isDirectory() || entry.name.startsWith("_")) continue;
      const examSlug = entry.name.toLowerCase();
      const dirPath = path.join(INBOX_DIR, entry.name);
      for (const file of fs.readdirSync(dirPath)) {
        if (!file.toLowerCase().endsWith(".pdf")) continue;
        if (FILE_FILTER && file.toLowerCase() !== FILE_FILTER) continue;
        jobs.push({ examSlug, pdfPath: path.join(dirPath, file), fileName: file, fromSourceDir: false });
      }
    }
  }

  if (LIMIT > 0 && jobs.length > LIMIT) {
    jobs = jobs.slice(0, LIMIT);
  }

  if (jobs.length === 0) {
    console.log("=========================================================");
    console.log("VAJRA PDF MACHINE: No pending PDFs matched your filter.");
    console.log("Examples:");
    console.log("  npm run ingest:nta:dry -- --file=2026-jan-21-s1.pdf");
    console.log("  npm run ingest:nta -- --from=2024 --to=2026 --limit=10");
    console.log("=========================================================");
    return;
  }

  const [{ data: exams }, { data: subjects }, { data: chapters }, { data: topics }] = await Promise.all([
    sb.from("exams").select("id, slug, name"),
    sb.from("subjects").select("id, exam_id, slug, name"),
    sb.from("chapters").select("id, subject_id, slug, name"),
    sb.from("topics").select("id, chapter_id, slug, name").limit(5000),
  ]);

  const examBySlug = new Map((exams || []).map((e) => [e.slug.toLowerCase(), e]));
  const subjectsByExam: ExamSubjectsLookup = {};
  for (const s of subjects || []) {
    if (!subjectsByExam[s.exam_id]) subjectsByExam[s.exam_id] = {};
    subjectsByExam[s.exam_id][s.slug.toLowerCase()] = { id: s.id, slug: s.slug };
  }
  const topicsByChapter: Record<string, TopicInfo[]> = {};
  for (const t of (topics || []) as TopicInfo[]) {
    if (!topicsByChapter[t.chapter_id]) topicsByChapter[t.chapter_id] = [];
    topicsByChapter[t.chapter_id].push(t);
  }
  const chaptersBySub: SubjectChaptersLookup = {};
  for (const c of chapters || []) {
    if (!chaptersBySub[c.subject_id]) chaptersBySub[c.subject_id] = {};
    chaptersBySub[c.subject_id][c.slug.toLowerCase()] = { id: c.id, slug: c.slug, name: c.name };
  }

  console.log(
    "\nVAJRA PDF MACHINE | Mode: " +
      (DRY_RUN ? "DRY RUN (preview + KaTeX pre-flight)" : "LIVE SUPABASE UPLOAD") +
      " | PDFs queued: " +
      jobs.length
  );

  const dryRunReport: InsertRow[] = [];
  const failedJobs: { file: string; reason: string }[] = [];
  let totalUploadedAll = 0;

  for (const job of jobs) {
    console.log("\n---------------------------------------------------------");
    console.log("Processing [" + job.examSlug + "] -> " + job.fileName);

    const dbExam = examBySlug.get(job.examSlug);
    if (!dbExam) {
      console.error('  SKIP: Exam slug "' + job.examSlug + '" not found in Supabase exams table.');
      continue;
    }

    let parsed;
    try {
      parsed = OFFLINE_ONLY
        ? await parseSolvedPdf(job.pdfPath, job.examSlug)
        : await parseSolvedPdfWithGemini(job.pdfPath, job.examSlug);
    } catch (pdfErr) {
      const msg = (pdfErr as Error)?.message || String(pdfErr);
      console.error("  FAILED PDF (will resume on next run):", job.fileName, "->", msg);
      failedJobs.push({ file: job.fileName, reason: msg });
      continue;
    }

    console.log(
      "  Metadata: " +
        parsed.examName +
        " | Year: " +
        parsed.year +
        " | Date: " +
        (parsed.examDate || "N/A") +
        " | Shift: " +
        parsed.shift
    );
    console.log(
      "  Parsed: " +
        parsed.questions.length +
        " Qs | Warnings: " +
        parsed.warnings.length +
        " | KaTeX repaired: " +
        parsed.totalKatexRepaired +
        " | Fallbacks: " +
        parsed.totalKatexFallbacks
    );

    const validQs = parsed.questions.filter((q) => {
      if (q.question_type === "mcq") return Boolean(q.correct_answer.value) && q.options.length === 4;
      return typeof q.correct_answer.numeric === "number" && Number.isFinite(q.correct_answer.numeric);
    });

    const diagramQs = validQs.filter((q) => q.diagramImages.length > 0);
    console.log(
      "  Ready for Upload: " +
        validQs.length +
        "/" +
        parsed.questions.length +
        " | Questions with Diagrams: " +
        diagramQs.length
    );

    if (parsed.warnings.length > 0) {
      console.log("  Warnings:");
      parsed.warnings.slice(0, 10).forEach((w) => console.log("    -", w));
    }

    const subMap = subjectsByExam[dbExam.id];
    if (!subMap) continue;

    const existingStems = new Set<string>();
    if (!FORCE_UPLOAD) {
      const { data: existingRows } = await sb
        .from("questions")
        .select("question_latex")
        .eq("exam_id", dbExam.id)
        .eq("year", parsed.year)
        .limit(5000);
      for (const r of existingRows || []) {
        if (r.question_latex) existingStems.add(normStem(String(r.question_latex)));
      }
    }

    const imagesByQNo: QuestionImagesMap = new Map();
    for (const q of diagramQs) {
      imagesByQNo.set(q.qNo, q.diagramImages);
    }

    let diagramBuffers: DiagramBufferMap = new Map();
    if (!DRY_RUN && imagesByQNo.size > 0) {
      console.log("  Extracting & compositing " + imagesByQNo.size + " crisp PNG diagrams directly via Sharp...");
      diagramBuffers = await extractQuestionDiagramsDirect(parsed.pdfDoc, imagesByQNo);
      console.log("  Diagrams built cleanly: " + diagramBuffers.size + "/" + imagesByQNo.size);
    }

    const rowsToInsert: InsertRow[] = [];
    let skippedDup = 0;

    for (const q of validQs) {
      const subObj = subMap[q.subject];
      if (!subObj) continue;
      const chapMap = chaptersBySub[subObj.id] || {};
      const chapKeys = Object.keys(chapMap);
      const availSlugs = new Set<string>(chapKeys);

      const fullBlob = q.question_latex + " " + q.solution_latex + " " + q.hint_latex;
      const chapSlug = classifyChapterSlug(q.subject as SubjectSlug, fullBlob, availSlugs);
      const chapObj = chapMap[chapSlug] || (chapKeys.length > 0 ? chapMap[chapKeys[0]] : undefined);
      if (!chapObj) continue;

      const stemHash = normStem(q.question_latex);
      if (!FORCE_UPLOAD && existingStems.has(stemHash)) {
        skippedDup++;
        continue;
      }
      existingStems.add(stemHash);

      let imageUrl: string | null = null;
      if (!DRY_RUN && diagramBuffers.has(q.qNo)) {
        const storagePath = job.examSlug + "/" + parsed.year + "/" + slugify(parsed.shift) + "/q" + q.qNo + ".png";
        const { error: upErr } = await sb.storage
          .from(DIAGRAM_BUCKET)
          .upload(storagePath, diagramBuffers.get(q.qNo)!, {
            contentType: "image/png",
            upsert: true,
          });
        if (!upErr) {
          const { data: pub } = sb.storage.from(DIAGRAM_BUCKET).getPublicUrl(storagePath);
          imageUrl = pub.publicUrl;
        } else {
          console.error("    Upload diagram error Q" + q.qNo + ":", upErr.message);
        }
      }

      const tags = [
        job.examSlug,
        String(parsed.year),
        parsed.monthName.toLowerCase(),
        parsed.shift,
        q.subject,
        chapSlug,
        q.difficulty,
        "vajra-pdf-machine",
      ];
      if (parsed.examDate) tags.push(parsed.examDate);

      const cleanImgCount = filterSpoilerDuplicates(q.diagramImages).length;
      const topicId = pickBestTopicId(topicsByChapter[chapObj.id] || [], fullBlob);

      if (DRY_RUN) {
        const ansDisplay = q.question_type === "mcq" ? String(q.correct_answer.value) : String(q.correct_answer.numeric);
        console.log(
          "    Q" +
            String(q.qNo).padStart(2, "0") +
            " [" +
            q.subject.slice(0, 4) +
            "|" +
            q.question_type.slice(0, 3) +
            "|" +
            q.difficulty.slice(0, 3) +
            "] Ans=" +
            ansDisplay.padEnd(6) +
            " Ch=" +
            chapSlug.padEnd(34) +
            " " +
            (cleanImgCount > 0 ? "[IMG:" + cleanImgCount + "]" : "       ") +
            " | " +
            q.question_latex.slice(0, 50)
        );
        dryRunReport.push({
          qNo: q.qNo,
          subject: q.subject,
          chapter: chapSlug,
          topic_id: topicId,
          difficulty: q.difficulty,
          is_important: Boolean(q.is_important),
          is_repeated: Boolean(q.is_repeated),
          year: parsed.year,
          exam_date: parsed.examDate,
          shift: parsed.shift,
          question_type: q.question_type,
          diagram_panels: cleanImgCount,
          correct_answer: q.correct_answer,
          question_latex: q.question_latex,
          options: q.options,
          hint_latex: q.hint_latex,
          solution_preview: q.solution_latex.slice(0, 260),
        });
      }

      rowsToInsert.push({
        exam_id: dbExam.id,
        subject_id: subObj.id,
        chapter_id: chapObj.id,
        topic_id: topicId,
        question_type: q.question_type,
        question_latex: q.question_latex,
        options: q.options,
        correct_answer: q.correct_answer,
        solution_latex: q.solution_latex,
        hint_latex: q.hint_latex,
        difficulty: q.difficulty,
        year: parsed.year,
        exam_date: parsed.examDate,
        shift: parsed.shift,
        tags,
        is_important: Boolean(q.is_important ?? (q.difficulty === "hard" || q.question_type === "numerical")),
        is_repeated: Boolean(q.is_repeated ?? false),
        is_beginner: q.difficulty === "easy",
        question_image_url: imageUrl,
      });
    }

    if (DRY_RUN) {
      console.log("  [DRY RUN] Would insert " + rowsToInsert.length + " new questions (skipped " + skippedDup + " duplicates).");
      continue;
    }

    let inserted = 0;
    for (let i = 0; i < rowsToInsert.length; i += 25) {
      const chunk = rowsToInsert.slice(i, i + 25);
      const { error: insErr } = await sb.from("questions").insert(chunk);
      if (insErr) {
        console.error("  Insert error on batch " + i + ":", insErr.message);
      } else {
        inserted += chunk.length;
      }
    }

    totalUploadedAll += inserted;
    console.log(
      "  UPLOADED " +
        inserted +
        " questions & " +
        diagramBuffers.size +
        " diagrams to VAJRA Supabase! (skipped " +
        skippedDup +
        " duplicates)"
    );

    // Record completion (manifest for data/nta-pdfs, move to _processed for pyq-inbox)
    if (job.fromSourceDir && manifestPath && (inserted > 0 || skippedDup >= Math.floor(validQs.length * 0.8))) {
      ingestedSet.add(job.fileName.toLowerCase());
      fs.writeFileSync(manifestPath, JSON.stringify(Array.from(ingestedSet).sort(), null, 2), "utf8");
    } else if (!job.fromSourceDir && !KEEP_FILES && inserted > 0) {
      const archiveDir = path.join(PROCESSED_DIR, job.examSlug);
      fs.mkdirSync(archiveDir, { recursive: true });
      fs.renameSync(job.pdfPath, path.join(archiveDir, job.fileName));
      console.log("  Archived PDF -> pyq-inbox/_processed/" + job.examSlug + "/" + job.fileName);
    }

    await new Promise((r) => setTimeout(r, 3000));
  }

  if (DRY_RUN && dryRunReport.length > 0) {
    fs.writeFileSync(REPORT_FILE, JSON.stringify(dryRunReport, null, 2), "utf8");
    console.log("\nDetailed dry-run inspection saved to: pyq-inbox/_last-dry-run-report.json");
  }

  if (!DRY_RUN) {
    console.log("\n=== BULK SUMMARY ===");
    console.log("Total new questions uploaded this run:", totalUploadedAll);
    if (failedJobs.length > 0) {
      console.log("Failed PDFs (re-run command to resume automatically):");
      failedJobs.forEach((f) => console.log("  -", f.file, ":", f.reason.slice(0, 140)));
    }
  }

  console.log("\nVAJRA PDF MACHINE FINISHED.");
}

main().catch((err) => {
  console.error("Fatal ingestion error:", err);
  process.exit(1);
});
