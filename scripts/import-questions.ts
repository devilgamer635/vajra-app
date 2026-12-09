// ===== [SECTION: SCRIPTS / import-questions] =====

import WebSocket from "ws";
(globalThis as unknown as { WebSocket: typeof WebSocket }).WebSocket = WebSocket;
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";
import katex from "katex";
import { createClient } from "@supabase/supabase-js";

interface RawImportRow {
  exam_slug: string;       // e.g. "jee-main"
  subject_slug: string;    // e.g. "physics"
  chapter_slug: string;    // e.g. "kinematics"
  topic_slug?: string;     // optional, e.g. "projectile-motion"
  question_type: "mcq" | "numerical" | "multi_correct";
  question_latex: string;
  option_a?: string;
  option_b?: string;
  option_c?: string;
  option_d?: string;
  correct_answer: string;  // "A" | "A,C" | "14.5"
  solution_latex: string;
  hint_latex: string;
  difficulty: "easy" | "medium" | "hard";
  year: string | number;
  exam_date?: string;      // YYYY-MM-DD
  shift?: string;          // e.g. "Shift 1 (Morning)"
  tags?: string;           // pipe-separated in CSV: "projectile|2d-motion"
  is_important?: string | boolean;
  is_repeated?: string | boolean;
  is_beginner?: string | boolean;
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

/** Validates inline ($...$) and display ($$...$$) LaTeX blocks using KaTeX */
function validateLatexText(text: string): string | null {
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const expr = match[1] ?? match[2];
    const displayMode = Boolean(match[1]);
    try {
      katex.renderToString(expr, { displayMode, throwOnError: true });
    } catch (err) {
      return `Invalid LaTeX "${expr}": ${(err as Error).message}`;
    }
  }
  return null;
}

function toBool(v: string | boolean | undefined): boolean {
  if (typeof v === "boolean") return v;
  return String(v ?? "").toLowerCase() === "true" || v === "1";
}

async function runImport() {
  const filePath = process.argv[2];
  if (!filePath) {
    console.error("Usage: npx tsx scripts/import-questions.ts path/to/questions.csv (or .json)");
    process.exit(1);
  }

  const ext = path.extname(filePath).toLowerCase();
  const rawContent = fs.readFileSync(filePath, "utf-8");
  const rows: RawImportRow[] =
    ext === ".json"
      ? JSON.parse(rawContent)
      : parse(rawContent, { columns: true, skip_empty_lines: true, trim: true });

  console.log(`📦 Loaded ${rows.length} rows from ${filePath}`);

  // Pre-fetch lookup maps
  const [{ data: exams }, { data: subjects }, { data: chapters }, { data: topics }] = await Promise.all([
    supabase.from("exams").select("id, slug"),
    supabase.from("subjects").select("id, exam_id, slug"),
    supabase.from("chapters").select("id, subject_id, slug"),
    supabase.from("topics").select("id, chapter_id, slug"),
  ]);

  const toInsert = [];
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    const rowNum = i + 1;

    // 1. Validate LaTeX
    for (const field of [r.question_latex, r.solution_latex, r.hint_latex]) {
      const err = validateLatexText(field);
      if (err) {
        console.warn(`⚠️ Skipping row ${rowNum}: ${err}`);
        continue;
      }
    }

    // 2. Resolve IDs
    const exam = exams?.find((e) => e.slug === r.exam_slug);
    const subject = subjects?.find((s) => s.exam_id === exam?.id && s.slug === r.subject_slug);
    const chapter = chapters?.find((c) => c.subject_id === subject?.id && c.slug === r.chapter_slug);
    const topic = r.topic_slug
      ? topics?.find((t) => t.chapter_id === chapter?.id && t.slug === r.topic_slug)
      : null;

    if (!exam || !subject || !chapter) {
      console.warn(`⚠️ Skipping row ${rowNum}: Unknown exam/subject/chapter (${r.exam_slug}/${r.subject_slug}/${r.chapter_slug})`);
      continue;
    }

    // 3. Build options & answer JSON
    const options =
      r.question_type === "numerical"
        ? []
        : [
            { key: "A", text: r.option_a ?? "" },
            { key: "B", text: r.option_b ?? "" },
            { key: "C", text: r.option_c ?? "" },
            { key: "D", text: r.option_d ?? "" },
          ].filter((o) => o.text.length > 0);

    const correct_answer =
      r.question_type === "numerical"
        ? { numeric: Number(r.correct_answer), tolerance: 0.01 }
        : r.question_type === "multi_correct"
        ? { values: r.correct_answer.split(",").map((v) => v.trim().toUpperCase()) }
        : { value: r.correct_answer.trim().toUpperCase() };

    toInsert.push({
      exam_id: exam.id,
      subject_id: subject.id,
      chapter_id: chapter.id,
      topic_id: topic?.id ?? null,
      question_type: r.question_type,
      question_latex: r.question_latex,
      options,
      correct_answer,
      solution_latex: r.solution_latex,
      hint_latex: r.hint_latex,
      difficulty: r.difficulty,
      year: Number(r.year),
      exam_date: r.exam_date || null,
      shift: r.shift || null,
      tags: r.tags ? r.tags.split("|").map((t) => t.trim()) : [],
      is_important: toBool(r.is_important),
      is_repeated: toBool(r.is_repeated),
      is_beginner: toBool(r.is_beginner),
    });
  }

  // Insert in batches of 100
  for (let i = 0; i < toInsert.length; i += 100) {
    const batch = toInsert.slice(i, i + 100);
    const { error } = await supabase.from("questions").insert(batch);
    if (error) throw error;
  }

  console.log(`✅ Successfully imported ${toInsert.length} questions!`);
}

runImport().catch((err) => {
  console.error("Import failed:", err);
  process.exit(1);
});
// ===== [END SECTION] =====