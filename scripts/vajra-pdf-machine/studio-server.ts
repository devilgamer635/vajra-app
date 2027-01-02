import http from "http";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";
import {
  parseSolvedPdfWithGemini,
  parseFilenameMetadata,
  readQuotaLedger,
} from "./gemini-extractor";
import {
  extractQuestionDiagramsDirect,
  type QuestionImagesMap,
} from "./diagrams";
import { classifyChapterSlug, type SubjectSlug } from "./classifier";

dotenv.config({ path: path.join(process.cwd(), ".env.local") });

const PORT = Number(process.env.STUDIO_PORT || "3099");
const VAULT_ROOT = path.join(process.cwd(), "pyq-vault");
const UI_HTML_PATH = path.join(__dirname, "studio-ui.html");
const DIAGRAM_BUCKET = "pyq-diagrams";

const EXAM_MAP: Record<string, string> = {
  "JEE MAIN": "jee-main",
  "JEE ADVANCED": "jee-advanced",
  BITSAT: "bitsat",
  "TG EAPCET": "tg-eapcet",
  "MHT CET": "mht-cet",
  VITEEE: "viteee",
};

interface AuditRecord {
  fileName: string;
  examFolder: string;
  mode: "auto" | "deep";
  dryRun: boolean;
  status: "SUCCESS" | "FAILED";
  uploaded: number;
  skippedDup: number;
  diagrams: number;
  katexFallbacks: number;
  durationSec: number;
  error?: string;
}

const sseClients = new Set<http.ServerResponse>();
const sessionHistory: AuditRecord[] = [];
let jobRunning = false;
let stopRequested = false;

function broadcast(payload: Record<string, unknown>) {
  const line = "data: " + JSON.stringify(payload) + "\n\n";
  for (const res of sseClients) {
    try {
      res.write(line);
    } catch {
      sseClients.delete(res);
    }
  }
}

function normStem(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 140);
}

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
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

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Missing Supabase env vars in .env.local");
  return createClient(url, key, { auth: { persistSession: false } });
}

async function buildStudioState() {
  const sb = getSupabase();
  const { data: examsRows } = await sb.from("exams").select("id, slug");
  const examIdBySlug = new Map((examsRows || []).map((e) => [e.slug.toLowerCase(), e.id]));

  const exams = [];
  for (const [folderName, slug] of Object.entries(EXAM_MAP)) {
    const pendDir = path.join(VAULT_ROOT, folderName, "pending");
    const upDir = path.join(VAULT_ROOT, folderName, "uploaded");
    fs.mkdirSync(pendDir, { recursive: true });
    fs.mkdirSync(upDir, { recursive: true });

    const pending = fs
      .readdirSync(pendDir)
      .filter((f) => f.toLowerCase().endsWith(".pdf"))
      .sort()
      .reverse()
      .map((fileName) => {
        const meta = parseFilenameMetadata(fileName, slug);
        const st = fs.statSync(path.join(pendDir, fileName));
        return {
          fileName,
          year: meta.year,
          shift: meta.shift,
          sizeMB: (st.size / (1024 * 1024)).toFixed(2),
        };
      });

    const uploaded = fs
      .readdirSync(upDir)
      .filter((f) => f.toLowerCase().endsWith(".pdf"))
      .sort()
      .reverse();

    let dbCount = 0;
    const examId = examIdBySlug.get(slug);
    if (examId) {
      const { count } = await sb
        .from("questions")
        .select("*", { count: "exact", head: true })
        .eq("exam_id", examId);
      dbCount = count || 0;
    }

    exams.push({ folderName, slug, pending, uploaded, dbCount });
  }

  return {
    running: jobRunning,
    quota: readQuotaLedger(),
    exams,
    history: sessionHistory,
  };
}

async function runBatchJob(examFolder: string, files: string[], mode: "auto" | "deep", dryRun: boolean) {
  jobRunning = true;
  stopRequested = false;

  const examSlug = EXAM_MAP[examFolder] || "jee-main";
  const pendDir = path.join(VAULT_ROOT, examFolder, "pending");
  const upDir = path.join(VAULT_ROOT, examFolder, "uploaded");
  const sb = getSupabase();

  const [{ data: exams }, { data: subjects }, { data: chapters }, { data: topics }] = await Promise.all([
    sb.from("exams").select("id, slug, name"),
    sb.from("subjects").select("id, exam_id, slug, name"),
    sb.from("chapters").select("id, subject_id, slug, name"),
    sb.from("topics").select("id, chapter_id, slug, name").limit(5000),
  ]);

  const dbExam = (exams || []).find((e) => e.slug.toLowerCase() === examSlug);
  if (!dbExam) {
    broadcast({ type: "progress", stage: "error", warningLevel: "red", message: "Exam slug not found in Supabase: " + examSlug });
    jobRunning = false;
    broadcast({ type: "job_finished" });
    return;
  }

  const subMap: Record<string, { id: string; slug: string }> = {};
  for (const s of subjects || []) {
    if (s.exam_id === dbExam.id) subMap[s.slug.toLowerCase()] = { id: s.id, slug: s.slug };
  }
  const chaptersBySub: Record<string, Record<string, { id: string; slug: string; name: string }>> = {};
  for (const c of chapters || []) {
    if (!chaptersBySub[c.subject_id]) chaptersBySub[c.subject_id] = {};
    chaptersBySub[c.subject_id][c.slug.toLowerCase()] = { id: c.id, slug: c.slug, name: c.name };
  }
  const topicsByChapter: Record<string, TopicInfo[]> = {};
  for (const t of (topics || []) as TopicInfo[]) {
    if (!topicsByChapter[t.chapter_id]) topicsByChapter[t.chapter_id] = [];
    topicsByChapter[t.chapter_id].push(t);
  }

  const batchStartMs = Date.now();
  const estPerPdfSec = mode === "deep" ? 130 : 55;

  for (let idx = 0; idx < files.length; idx++) {
    if (stopRequested) {
      broadcast({ type: "progress", stage: "stopped", warningLevel: "amber", message: "Stopped safely before " + files[idx] });
      break;
    }

    const fileName = files[idx];
    const pdfPath = path.join(pendDir, fileName);
    if (!fs.existsSync(pdfPath)) continue;

    const pdfStartMs = Date.now();
    const calcEta = (fracInPdf: number) => {
      const doneFrac = idx + fracInPdf;
      const elapsedSec = (Date.now() - batchStartMs) / 1000;
      if (doneFrac < 0.08) return (files.length - doneFrac) * estPerPdfSec;
      return Math.max(2, (elapsedSec / doneFrac) * (files.length - doneFrac));
    };

    try {
      const parsed = await parseSolvedPdfWithGemini(pdfPath, examSlug, {
        mode,
        shouldStop: () => stopRequested,
        onProgress: (ev) => {
          const batchFrac =
            ev.batchIndex && ev.totalBatches
              ? ((ev.passNumber || 1) - 1 + ev.batchIndex / ev.totalBatches) / (ev.totalPasses || 1)
              : 0.05;
          const overallPct = Math.min(99, Math.round(((idx + batchFrac * 0.85) / files.length) * 100));
          broadcast({
            type: "progress",
            ...ev,
            pdfIndex: idx + 1,
            totalPdfs: files.length,
            percent: overallPct,
            etaSec: calcEta(batchFrac * 0.85),
          });
        },
      });

      const validQs = parsed.questions.filter((q) =>
        q.question_type === "mcq"
          ? Boolean(q.correct_answer.value) && q.options.length === 4
          : typeof q.correct_answer.numeric === "number" && Number.isFinite(q.correct_answer.numeric)
      );
      const diagramQs = validQs.filter((q) => q.diagramImages.length > 0);

      const imagesByQNo: QuestionImagesMap = new Map();
      for (const q of diagramQs) imagesByQNo.set(q.qNo, q.diagramImages);

      let diagramBuffers = new Map<number, Buffer>();
      if (!dryRun && imagesByQNo.size > 0) {
        broadcast({
          type: "progress",
          stage: "cropping_diagrams",
          pdfName: fileName,
          pdfIndex: idx + 1,
          totalPdfs: files.length,
          diagramsFound: imagesByQNo.size,
          questionsFound: validQs.length,
          solutionsWritten: validQs.length,
          percent: Math.round(((idx + 0.9) / files.length) * 100),
          etaSec: calcEta(0.9),
          message: "Cropping & compositing " + imagesByQNo.size + " lossless PNG diagrams via Sharp...",
        });
        diagramBuffers = await extractQuestionDiagramsDirect(parsed.pdfDoc, imagesByQNo);
      }

      // Deduplicate against existing rows for this year (exact hash + fuzzy Jaccard for same shift)
      const fuzzyStemTokens = (s: string): Set<string> => {
        const cleaned = String(s || "")
          .toLowerCase()
          .replace(/\\[a-z]+/g, " ")
          .replace(/[^a-z0-9]+/g, " ")
          .trim();
        return new Set(cleaned.split(/\s+/).filter((w) => w.length >= 2));
      };
      const jaccardSim = (a: Set<string>, b: Set<string>): number => {
        if (a.size === 0 || b.size === 0) return 0;
        let inter = 0;
        for (const w of a) if (b.has(w)) inter++;
        return inter / (a.size + b.size - inter);
      };

      const existingStems = new Set<string>();
      const existingShiftTokens: Array<{ subId: string; tok: Set<string> }> = [];
      for (let from = 0; from < 25000; from += 1000) {
        const { data: existingChunk } = await sb
          .from("questions")
          .select("subject_id, shift, question_latex")
          .eq("exam_id", dbExam.id)
          .eq("year", parsed.year)
          .range(from, from + 999);
        if (!existingChunk || existingChunk.length === 0) break;
        for (const r of existingChunk) {
          if (r.question_latex) {
            existingStems.add(normStem(String(r.question_latex)));
            if (String(r.shift || "") === parsed.shift) {
              existingShiftTokens.push({ subId: String(r.subject_id || ""), tok: fuzzyStemTokens(String(r.question_latex)) });
            }
          }
        }
        if (existingChunk.length < 1000) break;
      }

      const rowsToInsert: Record<string, unknown>[] = [];
      let skippedDup = 0;

      for (const q of validQs) {
        const subObj = subMap[q.subject];
        if (!subObj) continue;
        const chapMap = chaptersBySub[subObj.id] || {};
        const chapKeys = Object.keys(chapMap);
        const fullBlob = q.question_latex + " " + q.solution_latex + " " + q.hint_latex;
        const cleanOptionLabel = (txt: string) => txt.replace(/^\s*(?:\([A-Da-d1-4]\)|[A-Da-d1-4][).:])\s+/, "").trim();
        q.question_latex = q.question_latex.replace(/(?:\\_){2,}/g, "______");
        q.solution_latex = q.solution_latex.replace(/(?:\\_){2,}/g, "______");
        if (Array.isArray(q.options)) {
          q.options = q.options.map((o) => ({ ...o, text: cleanOptionLabel(String(o.text || "")) }));
        }
        const aiChapSlug = (q.chapter_slug || "").trim().toLowerCase();
        const chapSlug = aiChapSlug && chapMap[aiChapSlug] ? aiChapSlug : classifyChapterSlug(q.subject as SubjectSlug, q.question_latex, new Set(chapKeys), q.solution_latex + " " + q.hint_latex);
        const chapObj = chapMap[chapSlug] || (chapKeys.length > 0 ? chapMap[chapKeys[0]] : undefined);
        if (!chapObj) continue;

        const stemHash = normStem(q.question_latex);
        const qTok = fuzzyStemTokens(q.question_latex);
        const isFuzzyDup = existingShiftTokens.some(
          (et) => et.subId === subObj.id && jaccardSim(qTok, et.tok) >= 0.55
        );
        if (existingStems.has(stemHash) || isFuzzyDup) {
          skippedDup++;
          continue;
        }
        existingStems.add(stemHash);
        existingShiftTokens.push({ subId: subObj.id, tok: qTok });

        let imageUrl: string | null = null;
        if (!dryRun && diagramBuffers.has(q.qNo)) {
          const storagePath = examSlug + "/" + parsed.year + "/" + slugify(parsed.shift) + "/q" + q.qNo + ".png";
          const { error: upErr } = await sb.storage
            .from(DIAGRAM_BUCKET)
            .upload(storagePath, diagramBuffers.get(q.qNo)!, { contentType: "image/png", upsert: true });
          if (!upErr) {
            const { data: pub } = sb.storage.from(DIAGRAM_BUCKET).getPublicUrl(storagePath);
            imageUrl = pub.publicUrl;
          }
        }

        const tags = [
          examSlug,
          String(parsed.year),
          parsed.monthName.toLowerCase(),
          parsed.shift,
          q.subject,
          chapSlug,
          q.difficulty,
          "vajra-studio-" + mode,
        ];
        if (parsed.examDate) tags.push(parsed.examDate);

        rowsToInsert.push({
          exam_id: dbExam.id,
          subject_id: subObj.id,
          chapter_id: chapObj.id,
          topic_id: pickBestTopicId(topicsByChapter[chapObj.id] || [], fullBlob),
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

      let inserted = 0;
      if (!dryRun && rowsToInsert.length > 0) {
        broadcast({
          type: "progress",
          stage: "uploading_supabase",
          pdfName: fileName,
          pdfIndex: idx + 1,
          totalPdfs: files.length,
          questionsFound: validQs.length,
          solutionsWritten: validQs.length,
          diagramsFound: diagramBuffers.size,
          percent: Math.round(((idx + 0.96) / files.length) * 100),
          etaSec: calcEta(0.96),
          message: "Uploading " + rowsToInsert.length + " verified questions to Supabase...",
        });
        for (let i = 0; i < rowsToInsert.length; i += 25) {
          const { error: insErr } = await sb.from("questions").insert(rowsToInsert.slice(i, i + 25));
          if (!insErr) inserted += Math.min(25, rowsToInsert.length - i);
        }
      } else if (dryRun) {
        inserted = rowsToInsert.length;
      }

      // Move pending -> uploaded ONLY on verified complete live upload (block partial <70Q JEE Main shifts)
      const isIncompleteJeeShift = examSlug === "jee-main" && validQs.length < 70;
      if (!dryRun && !isIncompleteJeeShift && (inserted > 0 || skippedDup >= Math.floor(validQs.length * 0.8))) {
        fs.renameSync(pdfPath, path.join(upDir, fileName));
      }

      const summary: AuditRecord = {
        fileName,
        examFolder,
        mode,
        dryRun,
        status: "SUCCESS",
        uploaded: inserted,
        skippedDup,
        diagrams: dryRun ? imagesByQNo.size : diagramBuffers.size,
        katexFallbacks: parsed.totalKatexFallbacks,
        durationSec: Math.round((Date.now() - pdfStartMs) / 1000),
        ...(isIncompleteJeeShift ? { error: "PARTIAL (" + validQs.length + "/75 Qs) - kept in pending/" } : {}),
      };
      sessionHistory.push(summary);
      broadcast({ type: "pdf_done", summary });
    } catch (err) {
      const msg = (err as Error)?.message || String(err);
      const summary: AuditRecord = {
        fileName,
        examFolder,
        mode,
        dryRun,
        status: "FAILED",
        uploaded: 0,
        skippedDup: 0,
        diagrams: 0,
        katexFallbacks: 0,
        durationSec: Math.round((Date.now() - pdfStartMs) / 1000),
        error: msg.slice(0, 180),
      };
      sessionHistory.push(summary);
      broadcast({ type: "pdf_done", summary });
      if (msg === "USER_ABORTED") break;
    }

    if (idx < files.length - 1 && !stopRequested) {
      await new Promise((r) => setTimeout(r, 2500));
    }
  }

  jobRunning = false;
  broadcast({ type: "job_finished" });
}

const server = http.createServer(async (req, res) => {
  const url = req.url || "/";

  if (req.method === "GET" && url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(fs.readFileSync(UI_HTML_PATH, "utf8"));
    return;
  }

  if (req.method === "GET" && url === "/api/state") {
    try {
      const state = await buildStudioState();
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(state));
    } catch (err) {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: (err as Error).message }));
    }
    return;
  }

  if (req.method === "GET" && url === "/api/events") {
    res.writeHead(200, {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    });
    res.write(": connected\n\n");
    sseClients.add(res);
    req.on("close", () => sseClients.delete(res));
    return;
  }

  if (req.method === "POST" && url === "/api/start") {
    if (jobRunning) {
      res.writeHead(409, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "A job is already running." }));
      return;
    }
    let body = "";
    req.on("data", (chunk) => { body += chunk; });
    req.on("end", () => {
      try {
        const parsed = JSON.parse(body) as {
          examFolder: string;
          files: string[];
          mode?: "auto" | "deep";
          dryRun?: boolean;
        };
        if (!parsed.examFolder || !Array.isArray(parsed.files) || parsed.files.length === 0) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Select at least one PDF." }));
          return;
        }
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ ok: true }));
        runBatchJob(parsed.examFolder, parsed.files, parsed.mode === "deep" ? "deep" : "auto", Boolean(parsed.dryRun));
      } catch (err) {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: (err as Error).message }));
      }
    });
    return;
  }

  if (req.method === "POST" && url === "/api/stop") {
    stopRequested = true;
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true }));
    return;
  }

  res.writeHead(404);
  res.end("Not found");
});

server.listen(PORT, "127.0.0.1", () => {
  console.log("=========================================================");
  console.log("VAJRA PYQ UPLOADER STUDIO RUNNING AT:");
  console.log("  -> http://localhost:" + PORT);
  console.log("Vault root: " + VAULT_ROOT);
  console.log("Press Ctrl+C to stop the studio server.");
  console.log("=========================================================");
});
