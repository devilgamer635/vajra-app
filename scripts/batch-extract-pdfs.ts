// ===== [SECTION: SCRIPTS / batch-extract-pdfs] =====
import fs from "fs";
import path from "path";
import { spawnSync } from "child_process";
import { createRequire } from "module";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const require = createRequire(import.meta.url);
const WebSocket = require("ws");
(globalThis as Record<string, unknown>).WebSocket = WebSocket;

import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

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

function formatDuration(ms: number): string {
  const totalSec = Math.max(0, Math.round(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  if (hrs > 0) return `${hrs}h ${mins}m ${secs}s`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

async function getShiftQuestionCounts(examId: string): Promise<Record<string, number>> {
  const counts: Record<string, number> = {};
  let from = 0;
  while (true) {
    const { data, error } = await supabase
      .from("questions")
      .select("year, shift")
      .eq("exam_id", examId)
      .range(from, from + 999);
    if (error) throw error;
    if (!data || data.length === 0) break;
    for (const row of data) {
      const key = `${row.year}::${row.shift ?? ""}`;
      counts[key] = (counts[key] ?? 0) + 1;
    }
    from += 1000;
  }
  return counts;
}

async function main() {
  const args = process.argv.slice(2);
  const examFlagIdx = args.indexOf("--exam");
  const examSlug =
    examFlagIdx !== -1 && args[examFlagIdx + 1] ? args[examFlagIdx + 1] : "jee-main";
  const forceReplace = args.includes("--replace");
  const limitFlagIdx = args.indexOf("--limit");
  const batchLimit = limitFlagIdx !== -1 && Number(args[limitFlagIdx + 1]) > 0 ? Number(args[limitFlagIdx + 1]) : Infinity;

  const pdfDir = path.resolve("data/nta-pdfs");
  if (!fs.existsSync(pdfDir)) {
    console.error(`Folder not found: ${pdfDir}`);
    process.exit(1);
  }

  // Sort newest -> oldest (2026 -> 2025 -> 2024 -> 2023 ... -> 2002)
  const files = fs
    .readdirSync(pdfDir)
    .filter((f) => f.toLowerCase().endsWith(".pdf"))
    .sort((a, b) => b.localeCompare(a));

  if (files.length === 0) {
    console.log("No PDF files found in data/nta-pdfs/");
    return;
  }

  const { data: exam } = await supabase
    .from("exams")
    .select("id")
    .eq("slug", examSlug)
    .single();
  if (!exam) throw new Error(`Exam "${examSlug}" not found in Supabase.`);

  const shiftCounts = await getShiftQuestionCounts(exam.id);
  const pendingFiles: string[] = [];
  let alreadyDone = 0;

  for (const file of files) {
    const { year, shift } = parseMetaFromFilename(file);
    const existingCount = shiftCounts[`${year}::${shift}`] ?? 0;
    const minComplete = (year >= 2025 || year === 2020) ? 75 : 90;

    if (!forceReplace && existingCount >= minComplete) {
      alreadyDone++;
    } else {
      pendingFiles.push(file);
    }
  }

  console.log(`\n=============================================================`);
  if (Number.isFinite(batchLimit) && pendingFiles.length > batchLimit) {
    pendingFiles.splice(batchLimit);
  }

  console.log(`VAJRA SELF-HEALING PYQ PIPELINE | Exam: ${examSlug.toUpperCase()}`);
  console.log(`Total PDFs in folder : ${files.length}`);
  console.log(`Already complete     : ${alreadyDone} (skipped automatically)`);
  console.log(`Queued to process    : ${pendingFiles.length}`);
  console.log(`=============================================================\n`);

  if (pendingFiles.length === 0) {
    console.log(
      "All PDFs in data/nta-pdfs/ are already uploaded! Drop more PDFs (down to 2002) anytime and re-run."
    );
    return;
  }

  let queue = [...pendingFiles];
  let totalSucceeded = 0;
  const durationsMs: number[] = [];
  const maxPasses = 4;

  for (let pass = 1; pass <= maxPasses && queue.length > 0; pass++) {
    if (pass > 1) {
      console.log(
        `\n--- AUTO-RETRY PASS ${pass}/${maxPasses} (${queue.length} remaining PDF(s)) ---`
      );
      await new Promise((r) => setTimeout(r, 8000));
    }

    const nextRoundFailed: string[] = [];

    for (let i = 0; i < queue.length; i++) {
      const file = queue[i];
      const fullPath = path.join(pdfDir, file);
      const startTime = Date.now();

      console.log(`\n[${i + 1}/${queue.length} | Pass ${pass}] Processing ${file}...`);

      const childArgs = ["tsx", "scripts/extract-nta-pdf.ts", fullPath, "--exam", examSlug];
      if (forceReplace && pass === 1) childArgs.push("--replace");

      const result = spawnSync("npx", childArgs, {
        stdio: "inherit",
        shell: true,
      });

      const elapsed = Date.now() - startTime;
      durationsMs.push(elapsed);
      const avgMs = durationsMs.reduce((a, b) => a + b, 0) / durationsMs.length;

      if (result.status === 0) {
        totalSucceeded++;
        const remainingCount = queue.length - (i + 1) + nextRoundFailed.length;
        const eta = formatDuration(avgMs * remainingCount);
        console.log(
          `   [OK] Completed in ${formatDuration(elapsed)} | Done: ${totalSucceeded}/${pendingFiles.length} | Remaining: ${remainingCount} | ETA: ~${eta}`
        );
      } else {
        console.warn(`   [QUEUED FOR RETRY] ${file} will be retried automatically.`);
        nextRoundFailed.push(file);
      }

      if (i < queue.length - 1) {
        await new Promise((r) => setTimeout(r, 3000));
      }
    }

    queue = nextRoundFailed;
  }

  console.log(`\n=============================================================`);
  console.log(
    `PIPELINE FINISHED -> Uploaded: ${totalSucceeded}/${pendingFiles.length} | Unresolved: ${queue.length}`
  );
  if (queue.length > 0) {
    fs.mkdirSync(path.resolve("data/extracted"), { recursive: true });
    fs.writeFileSync(
      path.resolve("data/extracted/batch-failed.log"),
      queue.join("\n") + "\n",
      "utf-8"
    );
    console.log(`Remaining files saved to data/extracted/batch-failed.log`);
  }
  console.log(`=============================================================\n`);
}

main().catch((err) => {
  console.error("Batch runner error:", err);
  process.exit(1);
});
// ===== [END SECTION] =====


