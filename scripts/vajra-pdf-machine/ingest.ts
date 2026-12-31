import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import { parseSolvedPdf } from "./parser";
import { parseSolvedPdfWithGemini } from "./gemini-extractor";
import {
  extractQuestionDiagramsDirect,
  filterSpoilerDuplicates,
  type DiagramBufferMap,
  type EmbeddedImagePlacement,
} from "./diagrams";
import { classifyChapterSlug, type SubjectSlug } from "./classifier";

dotenv.config({ path: path.join(process.cwd(), ".env.local") });

const INBOX_DIR = path.join(process.cwd(), "pyq-inbox");
const PROCESSED_DIR = path.join(INBOX_DIR, "_processed");
const REPORT_FILE = path.join(INBOX_DIR, "_last-dry-run-report.json");
const DIAGRAM_BUCKET = "pyq-diagrams";

const args = new Set(process.argv.slice(2));
const DRY_RUN = args.has("--dry-run");
const KEEP_FILES = args.has("--keep");
const FORCE_UPLOAD = args.has("--force");
const OFFLINE_ONLY = args.has("--offline");

interface PdfJob {
  examSlug: string;
  pdfPath: string;
  fileName: string;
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

type SubjectLookup = Record<string, SubjectInfo>;
type ExamSubjectsLookup = Record<string, SubjectLookup>;
type ChapterLookup = Record<string, ChapterInfo>;
type SubjectChaptersLookup = Record<string, ChapterLookup>;
type InsertRow = Record<string, unknown>;

function normStem(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 140);
}

interface TopicInfo {
  id: string;
  chapter_id: string;
  slug: string;
  name: string;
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

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    console.error("ERROR: NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY missing in .env.local");
    process.exit(1);
  }

  const sb = createClient(url, serviceKey, { auth: { persistSession: false } });

  const jobs: PdfJob[] = [];
  if (!fs.existsSync(INBOX_DIR)) {
    console.log("No pyq-inbox/ folder found.");
    return;
  }

  for (const entry of fs.readdirSync(INBOX_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory() || entry.name.startsWith("_")) continue;
    const examSlug = entry.name.toLowerCase();
    const dirPath = path.join(INBOX_DIR, entry.name);
    for (const file of fs.readdirSync(dirPath)) {
      if (file.toLowerCase().endsWith(".pdf")) {
        jobs.push({ examSlug, pdfPath: path.join(dirPath, file), fileName: file });
      }
    }
  }

  if (jobs.length === 0) {
    console.log("=========================================================");
    console.log("VAJRA PDF MACHINE: Inbox is empty.");
    console.log("Drop PDFs named <yyyy>-<dd>-<mon>-<shift>.pdf (e.g. 2026-21-jan-s1.pdf)");
    console.log("into pyq-inbox/jee-main/ and run: npm run ingest:pyq:dry");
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

  for (const job of jobs) {
    console.log("\n---------------------------------------------------------");
    console.log("Processing [" + job.examSlug + "] -> " + job.fileName);

    const dbExam = examBySlug.get(job.examSlug);
    if (!dbExam) {
      console.error('  SKIP: Exam slug "' + job.examSlug + '" not found in Supabase exams table.');
      continue;
    }

    const parsed = OFFLINE_ONLY
      ? await parseSolvedPdf(job.pdfPath, job.examSlug)
      : await parseSolvedPdfWithGemini(job.pdfPath, job.examSlug);
    console.log(
      "  Metadata: " +
        parsed.examName +
        " | Year: " +
        parsed.year +
        " | Month: " +
        parsed.monthName +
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
        " | KaTeX auto-repaired: " +
        parsed.totalKatexRepaired +
        " | KaTeX fallbacks: " +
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
    if (!subMap) {
      console.error("  SKIP: No subjects mapped for " + job.examSlug);
      continue;
    }

    const existingStems = new Set<string>();
    if (!FORCE_UPLOAD) {
      const { data: existingRows } = await sb
        .from("questions")
        .select("question_latex")
        .eq("exam_id", dbExam.id)
        .eq("year", parsed.year)
        .limit(3000);
      for (const r of existingRows || []) {
        if (r.question_latex) existingStems.add(normStem(String(r.question_latex)));
      }
    }

    const imagesByQNo = new Map<number, EmbeddedImagePlacement[]>();
    for (const q of diagramQs) {
      imagesByQNo.set(q.qNo, q.diagramImages);
    }

    let diagramBuffers: DiagramBufferMap = new Map();
    if (!DRY_RUN && imagesByQNo.size > 0) {
      console.log("  Extracting & compositing " + imagesByQNo.size + " crisp PNG diagrams directly via Sharp (no canvas)...");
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

      const chapSlug = classifyChapterSlug(
        q.subject as SubjectSlug,
        q.question_latex + " " + q.solution_latex + " " + q.hint_latex,
        availSlugs
      );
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
        "offline-pdf-machine",
      ];
      if (parsed.examDate) tags.push(parsed.examDate);

      const cleanImgCount = filterSpoilerDuplicates(q.diagramImages).length;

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
            chapSlug.padEnd(36) +
            " " +
            (cleanImgCount > 0 ? "[IMG:" + cleanImgCount + "]" : "       ") +
            " | " +
            q.question_latex.slice(0, 52)
        );
        dryRunReport.push({
          qNo: q.qNo,
          subject: q.subject,
          chapter: chapSlug,
          difficulty: q.difficulty,
          year: parsed.year,
          month: parsed.monthName,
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
        topic_id: pickBestTopicId(topicsByChapter[chapObj.id] || [], q.question_latex + " " + q.solution_latex + " " + q.hint_latex),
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

    console.log("  UPLOADED " + inserted + " questions & " + diagramBuffers.size + " diagrams to VAJRA Supabase! (skipped " + skippedDup + " duplicates)");

    if (!KEEP_FILES && inserted > 0) {
      const archiveDir = path.join(PROCESSED_DIR, job.examSlug);
      fs.mkdirSync(archiveDir, { recursive: true });
      fs.renameSync(job.pdfPath, path.join(archiveDir, job.fileName));
      console.log("  Archived PDF -> pyq-inbox/_processed/" + job.examSlug + "/" + job.fileName);
    }
  }

  if (DRY_RUN && dryRunReport.length > 0) {
    fs.writeFileSync(REPORT_FILE, JSON.stringify(dryRunReport, null, 2), "utf8");
    console.log("\nDetailed dry-run inspection saved to: pyq-inbox/_last-dry-run-report.json");
  }

  console.log("\nVAJRA PDF MACHINE FINISHED.");
}

main().catch((err) => {
  console.error("Fatal ingestion error:", err);
  process.exit(1);
});
