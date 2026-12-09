// ===== [SECTION: SCRIPTS / import-questions] =====
import { createRequire } from "module";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import fs from "fs";
import path from "path";
import { createClient } from "@supabase/supabase-js";

const require = createRequire(import.meta.url);
const WebSocket = require("ws");
const katex = require("katex");

(globalThis as Record<string, unknown>).WebSocket = WebSocket;

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const EXAMS_LIST = [
  {
    slug: "jee-main",
    name: "JEE Main",
    shortName: "JEE Main",
    startedYear: 2002,
    description: "NTA Joint Entrance Examination (Main) for NITs, IIITs & GFTIs.",
    sortOrder: 1,
  },
  {
    slug: "jee-advanced",
    name: "JEE Advanced",
    shortName: "JEE Adv",
    startedYear: 1978,
    description: "Joint Entrance Examination (Advanced) for admission to the IITs.",
    sortOrder: 2,
  },
  {
    slug: "bitsat",
    name: "BITSAT",
    shortName: "BITSAT",
    startedYear: 2005,
    description: "Birla Institute of Technology & Science Admission Test.",
    sortOrder: 3,
  },
  {
    slug: "tg-eapcet",
    name: "TG EAPCET",
    shortName: "TG EAPCET",
    startedYear: 1984,
    description: "Telangana Engineering, Agriculture & Pharmacy Common Entrance Test.",
    sortOrder: 4,
  },
  {
    slug: "mht-cet",
    name: "MHT CET",
    shortName: "MHT CET",
    startedYear: 1999,
    description: "Maharashtra Common Entrance Test for Engineering & Technology.",
    sortOrder: 5,
  },
  {
    slug: "viteee",
    name: "VITEEE",
    shortName: "VITEEE",
    startedYear: 2007,
    description: "VIT Engineering Entrance Examination.",
    sortOrder: 6,
  },
];

const CHAPTER_META: Record<
  string,
  { name: string; class_level: "11th" | "12th"; weightage_pct: number; order: number }
> = {
  kinematics: { name: "Kinematics", class_level: "11th", weightage_pct: 6.5, order: 1 },
  "laws-of-motion": { name: "Laws of Motion", class_level: "11th", weightage_pct: 5.0, order: 2 },
  "rotational-motion": { name: "Rotational Motion", class_level: "11th", weightage_pct: 6.0, order: 3 },
  "thermodynamics-physics": { name: "Thermodynamics & KTG", class_level: "11th", weightage_pct: 6.5, order: 4 },
  electrostatics: { name: "Electrostatics", class_level: "12th", weightage_pct: 8.5, order: 5 },
  "current-electricity": { name: "Current Electricity", class_level: "12th", weightage_pct: 7.0, order: 6 },
  optics: { name: "Ray & Wave Optics", class_level: "12th", weightage_pct: 9.5, order: 7 },
  "modern-physics": { name: "Dual Nature, Atoms & Nuclei", class_level: "12th", weightage_pct: 8.5, order: 8 },
  "atomic-structure": { name: "Atomic Structure", class_level: "11th", weightage_pct: 5.5, order: 1 },
  "chemical-bonding": { name: "Chemical Bonding & Molecular Structure", class_level: "11th", weightage_pct: 6.5, order: 2 },
  "chemical-thermodynamics": { name: "Chemical Thermodynamics", class_level: "11th", weightage_pct: 5.5, order: 3 },
  "hydrocarbons-goc": { name: "Basic Organic Chemistry & Hydrocarbons", class_level: "11th", weightage_pct: 7.5, order: 4 },
  electrochemistry: { name: "Redox & Electrochemistry", class_level: "12th", weightage_pct: 6.5, order: 5 },
  "chemical-kinetics": { name: "Chemical Kinetics", class_level: "12th", weightage_pct: 5.0, order: 6 },
  "coordination-compounds": { name: "Coordination Compounds", class_level: "12th", weightage_pct: 6.5, order: 7 },
  "aldehydes-ketones": { name: "Aldehydes, Ketones & Carboxylic Acids", class_level: "12th", weightage_pct: 7.0, order: 8 },
  "quadratic-complex": { name: "Complex Numbers & Quadratic Equations", class_level: "11th", weightage_pct: 7.0, order: 1 },
  "sequences-series": { name: "Sequences and Series", class_level: "11th", weightage_pct: 6.5, order: 2 },
  "limits-differentiability": { name: "Limits, Continuity & Differentiability", class_level: "11th", weightage_pct: 8.5, order: 3 },
  "coordinate-geometry": { name: "Straight Lines, Circles & Conics", class_level: "11th", weightage_pct: 12.0, order: 4 },
  "matrices-determinants": { name: "Matrices and Determinants", class_level: "12th", weightage_pct: 7.5, order: 5 },
  "definite-integration": { name: "Definite & Indefinite Integration", class_level: "12th", weightage_pct: 10.5, order: 6 },
  "differential-equations": { name: "Differential Equations", class_level: "12th", weightage_pct: 5.0, order: 7 },
  "vectors-3d": { name: "Vector Algebra & 3D Geometry", class_level: "12th", weightage_pct: 11.5, order: 8 },
};

interface RawQuestionRow {
  exam_slug: string;
  subject_slug: string;
  chapter_slug: string;
  topic_name?: string;
  question_type?: "mcq" | "numerical" | "multi_correct";
  question_latex: string;
  option_a?: string;
  option_b?: string;
  option_c?: string;
  option_d?: string;
  correct_answer: string;
  solution_latex?: string;
  hint_latex?: string;
  difficulty?: "easy" | "medium" | "hard";
  year: string | number;
  exam_date?: string;
  shift?: string;
  is_important?: string | boolean;
  is_repeated?: string | boolean;
  is_beginner?: string | boolean;
}

function parseSimpleCsv(content: string): RawQuestionRow[] {
  const lines = content.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];
  const splitRow = (line: string) => {
    const out: string[] = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (ch === "," && !inQuotes) {
        out.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  };
  const headers = splitRow(lines[0]);
  return lines.slice(1).map((line) => {
    const vals = splitRow(line);
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => {
      obj[h] = vals[idx] ?? "";
    });
    return obj as unknown as RawQuestionRow;
  });
}

function validateLatexBlocks(text: string): string | null {
  if (!text) return null;
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const expr = match[1] ?? match[2];
    const displayMode = Boolean(match[1]);
    try {
      katex.renderToString(expr, { displayMode, throwOnError: true, strict: "ignore" });
    } catch (err) {
      return (err as Error).message;
    }
  }
  return null;
}

function toBool(val: string | boolean | undefined): boolean {
  if (typeof val === "boolean") return val;
  return String(val ?? "").trim().toLowerCase() === "true" || val === "1";
}

function toTitle(slug: string): string {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

async function runImport() {
  const inputArg = process.argv[2];
  const isDryRun = process.argv.includes("--dry-run");

  if (!inputArg) {
    console.error("Usage: npx tsx scripts/import-questions.ts <path-to-file.json|csv> [--dry-run]");
    process.exit(1);
  }

  const fullPath = path.resolve(process.cwd(), inputArg);
  if (!fs.existsSync(fullPath)) {
    console.error(`File not found: ${fullPath}`);
    process.exit(1);
  }

  const rawContent = fs.readFileSync(fullPath, "utf-8");
  const rows: RawQuestionRow[] = fullPath.endsWith(".json")
    ? JSON.parse(rawContent)
    : parseSimpleCsv(rawContent);

  console.log(`Loaded ${rows.length} rows from ${path.basename(fullPath)}${isDryRun ? " (DRY RUN)" : ""}...`);

  for (const ex of EXAMS_LIST) {
    await supabase.from("exams").upsert(
      {
        slug: ex.slug,
        name: ex.name,
        short_name: ex.shortName,
        started_year: ex.startedYear,
        description: ex.description,
        is_active: true,
        sort_order: ex.sortOrder,
      },
      { onConflict: "slug" }
    );
  }

  const [{ data: exams }, { data: subjects }, { data: chapters }, { data: topics }, { data: existingQs }] =
    await Promise.all([
      supabase.from("exams").select("id, slug"),
      supabase.from("subjects").select("id, exam_id, slug"),
      supabase.from("chapters").select("id, subject_id, slug"),
      supabase.from("topics").select("id, chapter_id, name"),
      supabase.from("questions").select("chapter_id, question_latex").limit(25000),
    ]);

  const examMap = new Map<string, string>((exams ?? []).map((e) => [e.slug, e.id]));
  const subjectMap = new Map<string, string>((subjects ?? []).map((s) => [`${s.exam_id}:${s.slug}`, s.id]));
  const chapterMap = new Map<string, string>((chapters ?? []).map((c) => [`${c.subject_id}:${c.slug}`, c.id]));
  const topicMap = new Map<string, string>(
    (topics ?? []).map((t) => [`${t.chapter_id}:${t.name.toLowerCase()}`, t.id])
  );
  const existingFingerprints = new Set<string>(
    (existingQs ?? []).map((q) => `${q.chapter_id}::${q.question_latex.trim()}`)
  );

  const validRecords: Record<string, unknown>[] = [];
  const rejected: { rowNumber: number; reason: string; question_latex?: string }[] = [];

  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    const rowNum = i + 1;
    const examSlug = r.exam_slug?.trim();
    const subjectSlug = r.subject_slug?.trim();
    const chapterSlug = r.chapter_slug?.trim();

    const examId = examMap.get(examSlug);
    if (!examId) {
      rejected.push({ rowNumber: rowNum, reason: `Unknown exam_slug: ${examSlug}` });
      continue;
    }

    let subjectId = subjectMap.get(`${examId}:${subjectSlug}`);
    if (!subjectId && subjectSlug) {
      const order = subjectSlug === "physics" ? 1 : subjectSlug === "chemistry" ? 2 : 3;
      const { data: subRow } = await supabase
        .from("subjects")
        .upsert(
          { exam_id: examId, slug: subjectSlug, name: toTitle(subjectSlug), sort_order: order },
          { onConflict: "exam_id,slug" }
        )
        .select("id")
        .single();
      if (subRow) {
        subjectId = subRow.id;
        subjectMap.set(`${examId}:${subjectSlug}`, subRow.id);
      }
    }
    if (!subjectId) {
      rejected.push({ rowNumber: rowNum, reason: `Invalid subject_slug: ${subjectSlug}` });
      continue;
    }

    let chapterId = chapterMap.get(`${subjectId}:${chapterSlug}`);
    if (!chapterId && chapterSlug) {
      const meta = CHAPTER_META[chapterSlug] ?? {
        name: toTitle(chapterSlug),
        class_level: "11th" as const,
        weightage_pct: 5.0,
        order: 99,
      };
      const { data: chRow } = await supabase
        .from("chapters")
        .upsert(
          {
            subject_id: subjectId,
            slug: chapterSlug,
            name: meta.name,
            class_level: meta.class_level,
            weightage_pct: meta.weightage_pct,
            sort_order: meta.order,
          },
          { onConflict: "subject_id,slug" }
        )
        .select("id")
        .single();
      if (chRow) {
        chapterId = chRow.id;
        chapterMap.set(`${subjectId}:${chapterSlug}`, chRow.id);
      }
    }
    if (!chapterId) {
      rejected.push({ rowNumber: rowNum, reason: `Invalid chapter_slug: ${chapterSlug}` });
      continue;
    }

    const stem = (r.question_latex ?? "").trim();
    if (!stem) {
      rejected.push({ rowNumber: rowNum, reason: "Empty question_latex" });
      continue;
    }

    const fingerprint = `${chapterId}::${stem}`;
    if (existingFingerprints.has(fingerprint)) continue;
    existingFingerprints.add(fingerprint);

    const fieldsToCheck = [stem, r.option_a, r.option_b, r.option_c, r.option_d, r.hint_latex, r.solution_latex];
    let latexErr: string | null = null;
    for (const field of fieldsToCheck) {
      if (field) {
        latexErr = validateLatexBlocks(field);
        if (latexErr) break;
      }
    }
    if (latexErr) {
      rejected.push({ rowNumber: rowNum, reason: `KaTeX syntax error: ${latexErr}`, question_latex: stem });
      continue;
    }

    let topicId: string | null = null;
    const topicClean = r.topic_name?.trim();
    if (topicClean) {
      const tKey = `${chapterId}:${topicClean.toLowerCase()}`;
      topicId = topicMap.get(tKey) ?? null;
      if (!topicId) {
        const tpSlug = topicClean.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
        const { data: tpRow } = await supabase
          .from("topics")
          .upsert({ chapter_id: chapterId, slug: tpSlug, name: topicClean }, { onConflict: "chapter_id,slug" })
          .select("id")
          .single();
        if (tpRow) {
          topicId = tpRow.id;
          topicMap.set(tKey, tpRow.id);
        }
      }
    }

    const qType = r.question_type || "mcq";
    const options =
      qType === "numerical"
        ? []
        : [
            { key: "A", text: (r.option_a ?? "").trim() },
            { key: "B", text: (r.option_b ?? "").trim() },
            { key: "C", text: (r.option_c ?? "").trim() },
            { key: "D", text: (r.option_d ?? "").trim() },
          ].filter((o) => o.text.length > 0);

    const rawAns = String(r.correct_answer ?? "").trim();
    const correctAnswer =
      qType === "numerical"
        ? { numeric: Number(rawAns), tolerance: 0.01 }
        : qType === "multi_correct"
        ? { values: rawAns.split(",").map((s) => s.trim().toUpperCase()) }
        : { value: rawAns.toUpperCase() };

    validRecords.push({
      exam_id: examId,
      subject_id: subjectId,
      chapter_id: chapterId,
      topic_id: topicId,
      question_type: qType,
      question_latex: stem,
      options,
      correct_answer: correctAnswer,
      solution_latex: (r.solution_latex ?? "Detailed step-by-step solution coming soon.").trim(),
      hint_latex: (r.hint_latex ?? "Recall the core formula from this chapter.").trim(),
      difficulty: r.difficulty || "medium",
      year: Number(r.year) || 2024,
      exam_date: r.exam_date?.trim() || null,
      shift: r.shift?.trim() || null,
      tags: topicClean ? [topicClean] : [],
      is_important: toBool(r.is_important),
      is_repeated: toBool(r.is_repeated),
      is_beginner: toBool(r.is_beginner),
    });
  }

  if (rejected.length > 0) {
    fs.writeFileSync(path.resolve(process.cwd(), "data/rejected-questions.json"), JSON.stringify(rejected, null, 2));
    console.warn(`Quarantined ${rejected.length} invalid rows to data/rejected-questions.json`);
  }

  console.log(`Validated ${validRecords.length} clean new PYQs.`);
  if (isDryRun || validRecords.length === 0) return;

  const BATCH_SIZE = 250;
  let inserted = 0;
  for (let i = 0; i < validRecords.length; i += BATCH_SIZE) {
    const batch = validRecords.slice(i, i + BATCH_SIZE);
    const { error } = await supabase.from("questions").insert(batch);
    if (error) {
      console.error(`Batch ${Math.floor(i / BATCH_SIZE) + 1} failed:`, error.message);
    } else {
      inserted += batch.length;
      console.log(`Uploaded ${inserted} / ${validRecords.length}...`);
    }
  }

  console.log(`Import finished: ${inserted} new PYQs added to Supabase!`);
}

runImport().catch((err) => {
  console.error("Import error:", err);
  process.exit(1);
});
// ===== [END SECTION] =====