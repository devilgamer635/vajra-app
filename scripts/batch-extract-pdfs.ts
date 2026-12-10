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

function parseMetaFromFilename(filePath: string): { year: number; shift: string } {
  const base = path.basename(filePath, path.extname(filePath)).toLowerCase();
  const match = base.match(/^(\d{4})-([a-z]+)-(\d{1,2})-s(\d)$/i);
  if (match) {
    const year = Number(match[1]);
    const mon = match[2].charAt(0).toUpperCase() + match[2].slice(1, 3);
    const day = match[3].padStart(2, "0");
    return { year, shift: `${mon} ${day} Shift ${match[4]}` };
  }
  const yearMatch = base.match(/(\d{4})/);
  return { year: yearMatch ? Number(yearMatch[1]) : new Date().getFullYear(), shift: base };
}

async function main() {
  const args = process.argv.slice(2);
  const examFlagIdx = args.indexOf("--exam");
  const examSlug = examFlagIdx !== -1 && args[examFlagIdx + 1] ? args[examFlagIdx + 1] : "jee-main";
  const modelFlagIdx = args.indexOf("--model");
  const modelName =
    modelFlagIdx !== -1 && args[modelFlagIdx + 1]
      ? args[modelFlagIdx + 1]
      : "gemini-3.5-flash-lite";
  const forceReplace = args.includes("--replace");

  const pdfDir = path.resolve("data/nta-pdfs");
  if (!fs.existsSync(pdfDir)) {
    console.error(`Folder not found: ${pdfDir}`);
    process.exit(1);
  }

  // Sort descending so newest years (2026 -> 2025 -> 2024...) ingest first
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

  console.log(`\nVAJRA Batch Ingestor | Found ${files.length} PDF(s) | Exam: ${examSlug} | Model: ${modelName}\n`);

  const failed: string[] = [];
  let processed = 0;
  let skipped = 0;

  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const fullPath = path.join(pdfDir, file);
    const { year, shift } = parseMetaFromFilename(fullPath);

    if (!forceReplace) {
      const { count } = await supabase
        .from("questions")
        .select("id", { count: "exact", head: true })
        .eq("exam_id", exam.id)
        .eq("year", year)
        .eq("shift", shift);

      if ((count ?? 0) >= 70) {
        console.log(`[${i + 1}/${files.length}] SKIP ${file} (already has ${count} questions in DB)`);
        skipped++;
        continue;
      }
    }

    console.log(`\n============================================================`);
    console.log(`[${i + 1}/${files.length}] PROCESSING ${file} (${year} | ${shift})`);
    console.log(`============================================================`);

    const cmdArgs = [
      "tsx",
      "scripts/extract-nta-pdf.ts",
      fullPath,
      "--exam",
      examSlug,
      "--model",
      modelName,
      ...(forceReplace ? ["--replace"] : []),
    ];

    const result = spawnSync("npx", cmdArgs, {
      stdio: "inherit",
      shell: true,
    });

    if (result.status !== 0) {
      console.error(`[${i + 1}/${files.length}] FAILED: ${file}`);
      failed.push(file);
    } else {
      processed++;
    }

    // Cooldown between PDFs to avoid API bursts
    if (i < files.length - 1) {
      await new Promise((r) => setTimeout(r, 5000));
    }
  }

  if (failed.length > 0) {
    fs.mkdirSync(path.resolve("data/extracted"), { recursive: true });
    fs.writeFileSync(
      path.resolve("data/extracted/batch-failed.log"),
      failed.join("\n") + "\n",
      "utf-8"
    );
  }

  console.log(`\nBATCH COMPLETE -> Processed: ${processed} | Skipped: ${skipped} | Failed: ${failed.length}`);
  if (failed.length > 0) {
    console.log(`Failed files logged to data/extracted/batch-failed.log`);
  }
}

main().catch((err) => {
  console.error("Batch runner error:", err);
  process.exit(1);
});
// ===== [END SECTION] =====