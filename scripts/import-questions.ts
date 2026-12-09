// ===== [SECTION: SCRIPTS / import-questions] =====
import { createRequire } from "module";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import fs from "fs";
import path from "path";
import { createClient } from "@supabase/supabase-js";
import {
  FULL_SYLLABUS,
  ALL_CHAPTERS_BY_SLUG,
  type SubjectSlug,
} from "../src/config/syllabus.config";

const require = createRequire(import.meta.url);
const WebSocket = require("ws");
const katex = require("katex");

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

/** Maps common dataset chapter labels onto the 87 official syllabus slugs */
const CHAPTER_ALIASES: Record<string, string> = {
  kinematics: "motion-in-a-straight-line",
  "projectile-motion": "motion-in-a-plane",
  "newton-laws": "laws-of-motion",
  "newtons-laws-of-motion": "laws-of-motion",
  friction: "laws-of-motion",
  "circular-motion": "laws-of-motion",
  "work-power-energy": "work-energy-and-power",
  "center-of-mass": "center-of-mass-and-collisions",
  collisions: "center-of-mass-and-collisions",
  "rigid-body-dynamics": "rotational-motion",
  solids: "mechanical-properties-of-solids",
  fluids: "mechanical-properties-of-fluids",
  "fluid-mechanics": "mechanical-properties-of-fluids",
  calorimetry: "thermal-properties-of-matter",
  "heat-transfer": "thermal-properties-of-matter",
  thermodynamics: "thermodynamics-physics",
  ktg: "kinetic-theory-of-gases",
  shm: "oscillations",
  "simple-harmonic-motion": "oscillations",
  "waves-and-sound": "waves",
  electrostatics: "electric-charges-and-fields",
  capacitance: "electrostatic-potential-and-capacitance",
  capacitors: "electrostatic-potential-and-capacitance",
  magnetism: "moving-charges-and-magnetism",
  "magnetic-effects-of-current": "moving-charges-and-magnetism",
  emi: "electromagnetic-induction",
  ac: "alternating-current",
  "em-waves": "electromagnetic-waves",
  "ray-optics": "ray-optics-and-optical-instruments",
  optics: "ray-optics-and-optical-instruments",
  "dual-nature": "dual-nature-of-radiation-and-matter",
  "modern-physics": "dual-nature-of-radiation-and-matter",
  "atomic-physics": "atoms",
  "nuclear-physics": "nuclei",
  semiconductors: "semiconductor-electronics",
  "mole-concept": "some-basic-concepts-of-chemistry",
  "atomic-structure": "structure-of-atom",
  periodicity: "classification-of-elements-and-periodicity",
  "periodic-table": "classification-of-elements-and-periodicity",
  "chemical-bonding": "chemical-bonding-and-molecular-structure",
  "ionic-equilibrium": "equilibrium",
  "chemical-equilibrium": "equilibrium",
  "p-block": "p-block-elements-12",
  goc: "organic-chemistry-basic-principles",
  "general-organic-chemistry": "organic-chemistry-basic-principles",
  isomerism: "organic-chemistry-basic-principles",
  "gaseous-state": "states-of-matter",
  "s-block": "s-block-elements",
  "d-and-f-block": "d-and-f-block-elements",
  haloalkanes: "haloalkanes-and-haloarenes",
  alcohols: "alcohols-phenols-and-ethers",
  "aldehydes-and-ketones": "aldehydes-ketones-and-carboxylic-acids",
  "carboxylic-acids": "aldehydes-ketones-and-carboxylic-acids",
  polymers: "polymers-and-everyday-life",
  "chemistry-in-everyday-life": "polymers-and-everyday-life",
  "sets-and-relations": "sets-relations-and-functions",
  functions: "sets-relations-and-functions",
  "complex-numbers": "complex-numbers-and-quadratic-equations",
  "quadratic-equations": "complex-numbers-and-quadratic-equations",
  pnc: "permutations-and-combinations",
  trigonometry: "trigonometric-functions",
  "trigonometric-equations": "trigonometric-functions",
  parabola: "conic-sections",
  ellipse: "conic-sections",
  hyperbola: "conic-sections",
  limits: "limits-and-derivatives",
  probability: "probability-12",
  "inverse-trigonometry": "inverse-trigonometric-functions",
  "matrices-and-determinants": "matrices",
  aod: "application-of-derivatives",
  integration: "definite-integrals",
  "area-under-curves": "application-of-integrals",
  vectors: "vector-algebra",
  "3d-geometry": "three-dimensional-geometry",
  "vectors-and-3d": "three-dimensional-geometry",
};

interface RawQuestionRow {
  exam_slug: string;
  subject_slug: string;
  chapter_slug?: string;
  chapter_name?: string;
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

function slugify(val: string): string {
  return val
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function resolveOfficialChapterSlug(
  subjectSlug: SubjectSlug,
  rawSlug?: string,
  rawName?: string
): string | null {
  const candidates = [rawSlug, rawName].filter(Boolean).map((v) => slugify(String(v)));
  const subjectChapters = FULL_SYLLABUS[subjectSlug] ?? [];

  for (const cand of candidates) {
    if (ALL_CHAPTERS_BY_SLUG.has(cand)) return cand;
    if (CHAPTER_ALIASES[cand]) return CHAPTER_ALIASES[cand];

    // Partial word match against official chapter names/slugs in the same subject
    const fuzzy = subjectChapters.find(
      (ch) => ch.slug.includes(cand) || cand.includes(ch.slug)
    );
    if (fuzzy) return fuzzy.slug;
  }

  return null;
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

  const [{ data: exams }, { data: subjects }, { data: chapters }, { data: topics }, { data: existingQs }] =
    await Promise.all([
      supabase.from("exams").select("id, slug"),
      supabase.from("subjects").select("id, exam_id, slug"),
      supabase.from("chapters").select("id, subject_id, slug"),
      supabase.from("topics").select("id, chapter_id, name"),
      supabase.from("questions").select("chapter_id, question_latex").limit(50000),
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
    const examSlug = slugify(r.exam_slug ?? "");
    const subjectSlug = slugify(r.subject_slug ?? "") as SubjectSlug;

    const examId = examMap.get(examSlug);
    if (!examId) {
      rejected.push({ rowNumber: rowNum, reason: `Unknown exam_slug: ${r.exam_slug}` });
      continue;
    }

    const subjectId = subjectMap.get(`${examId}:${subjectSlug}`);
    if (!subjectId) {
      rejected.push({ rowNumber: rowNum, reason: `Unknown subject_slug: ${r.subject_slug}` });
      continue;
    }

    const officialSlug = resolveOfficialChapterSlug(subjectSlug, r.chapter_slug, r.chapter_name);
    const chapterId = officialSlug ? chapterMap.get(`${subjectId}:${officialSlug}`) : undefined;
    if (!chapterId) {
      rejected.push({
        rowNumber: rowNum,
        reason: `Unmapped chapter: ${r.chapter_slug || r.chapter_name || "missing"}`,
      });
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

    const fieldsToCheck = [
      stem,
      r.option_a,
      r.option_b,
      r.option_c,
      r.option_d,
      r.hint_latex,
      r.solution_latex,
    ];
    let latexErr: string | null = null;
    for (const field of fieldsToCheck) {
      if (field) {
        latexErr = validateLatexBlocks(field);
        if (latexErr) break;
      }
    }
    if (latexErr) {
      rejected.push({
        rowNumber: rowNum,
        reason: `KaTeX syntax error: ${latexErr}`,
        question_latex: stem,
      });
      continue;
    }

    let topicId: string | null = null;
    const topicClean = r.topic_name?.trim();
    if (topicClean) {
      const tKey = `${chapterId}:${topicClean.toLowerCase()}`;
      topicId = topicMap.get(tKey) ?? null;
      if (!topicId) {
        const tpSlug = slugify(topicClean);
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
      solution_latex: (r.solution_latex ?? "Refer to the official answer key and concept hint above.").trim(),
      hint_latex: (r.hint_latex ?? "Identify the core theorem or formula governing this problem.").trim(),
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
    fs.mkdirSync(path.resolve(process.cwd(), "data"), { recursive: true });
    fs.writeFileSync(
      path.resolve(process.cwd(), "data/rejected-questions.json"),
      JSON.stringify(rejected, null, 2)
    );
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