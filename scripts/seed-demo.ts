// ===== [SECTION: SCRIPTS / seed-demo] =====

import WebSocket from "ws";
(globalThis as unknown as { WebSocket: typeof WebSocket }).WebSocket = WebSocket;
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { createClient } from "@supabase/supabase-js";
import { EXAM_PATTERNS } from "../src/config/exams.config";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceRoleKey);

async function seed() {
  console.log("💎 Seeding VAJRA exams, subjects, chapters, and demo PYQs...");

  // 1. Seed Exams & Exam Patterns
  const examRows = Object.values(EXAM_PATTERNS).map((e, idx) => ({
    slug: e.slug,
    name: e.name,
    short_name: e.shortName,
    started_year: e.startedYear,
    description: e.description,
    sort_order: idx + 1,
  }));

  const { data: exams, error: examErr } = await supabase
    .from("exams")
    .upsert(examRows, { onConflict: "slug" })
    .select();

  if (examErr || !exams) throw examErr;

  const examMap = new Map(exams.map((e) => [e.slug, e.id]));

  for (const pattern of Object.values(EXAM_PATTERNS)) {
    const examId = examMap.get(pattern.slug);
    if (!examId) continue;
    await supabase.from("exam_patterns").upsert(
      {
        exam_id: examId,
        allowed_question_counts: pattern.allowedQuestionCounts,
        default_duration_minutes: pattern.defaultDurationMinutes,
        sections: pattern.sections,
      },
      { onConflict: "exam_id" }
    );
  }

  // 2. Seed Subjects for every exam
  for (const pattern of Object.values(EXAM_PATTERNS)) {
    const examId = examMap.get(pattern.slug)!;
    const subjectRows = pattern.subjects.map((name, idx) => ({
      exam_id: examId,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name,
      sort_order: idx + 1,
    }));
    await supabase.from("subjects").upsert(subjectRows, { onConflict: "exam_id,slug" });
  }

  // 3. Seed Chapters, Topics & Original Demo PYQs for JEE Main
  const jeeMainId = examMap.get("jee-main")!;
  const { data: jeeSubjects } = await supabase
    .from("subjects")
    .select("*")
    .eq("exam_id", jeeMainId);

  const subMap = new Map((jeeSubjects ?? []).map((s) => [s.slug, s.id]));
  const physId = subMap.get("physics")!;
  const chemId = subMap.get("chemistry")!;
  const mathId = subMap.get("mathematics")!;

  const chapterDefs = [
    { subject_id: physId, slug: "kinematics", name: "Kinematics", class_level: "11th", weightage_pct: 6.5, sort_order: 1 },
    { subject_id: physId, slug: "rotational-motion", name: "Rotational Motion", class_level: "11th", weightage_pct: 7.2, sort_order: 2 },
    { subject_id: physId, slug: "electrostatics", name: "Electrostatics", class_level: "12th", weightage_pct: 8.4, sort_order: 3 },
    { subject_id: chemId, slug: "atomic-structure", name: "Atomic Structure", class_level: "11th", weightage_pct: 5.5, sort_order: 1 },
    { subject_id: chemId, slug: "chemical-kinetics", name: "Chemical Kinetics", class_level: "12th", weightage_pct: 6.8, sort_order: 2 },
    { subject_id: mathId, slug: "quadratic-equations", name: "Quadratic Equations", class_level: "11th", weightage_pct: 5.0, sort_order: 1 },
    { subject_id: mathId, slug: "definite-integration", name: "Definite Integration", class_level: "12th", weightage_pct: 8.1, sort_order: 2 },
  ];

  const { data: chapters, error: chapErr } = await supabase
    .from("chapters")
    .upsert(chapterDefs, { onConflict: "subject_id,slug" })
    .select();

  if (chapErr || !chapters) throw chapErr;
  const chapMap = new Map(chapters.map((c) => [c.slug, c.id]));

  const topicDefs = [
    { chapter_id: chapMap.get("kinematics")!, slug: "projectile-motion", name: "Projectile Motion" },
    { chapter_id: chapMap.get("rotational-motion")!, slug: "moment-of-inertia", name: "Moment of Inertia" },
    { chapter_id: chapMap.get("electrostatics")!, slug: "gauss-law", name: "Gauss's Law" },
    { chapter_id: chapMap.get("atomic-structure")!, slug: "bohr-model", name: "Bohr's Atomic Model" },
    { chapter_id: chapMap.get("chemical-kinetics")!, slug: "first-order-reactions", name: "First-Order Reactions" },
    { chapter_id: chapMap.get("quadratic-equations")!, slug: "roots-and-discriminant", name: "Nature of Roots" },
    { chapter_id: chapMap.get("definite-integration")!, slug: "kings-property", name: "King's Property" },
  ];

  const { data: topics } = await supabase
    .from("topics")
    .upsert(topicDefs, { onConflict: "chapter_id,slug" })
    .select();
  const topicMap = new Map((topics ?? []).map((t) => [t.slug, t.id]));

  const demoQuestions = [
    {
      exam_id: jeeMainId,
      subject_id: physId,
      chapter_id: chapMap.get("kinematics")!,
      topic_id: topicMap.get("projectile-motion"),
      question_type: "mcq",
      question_latex:
        "A particle is projected from level ground with initial speed $u = 20\\,\\text{m/s}$ at an angle $\\theta = 60^\\circ$ above the horizontal. Taking $g = 10\\,\\text{m/s}^2$, what is the radius of curvature of its trajectory at the highest point?",
      options: [
        { key: "A", text: "$10\\,\\text{m}$" },
        { key: "B", text: "$20\\,\\text{m}$" },
        { key: "C", text: "$30\\,\\text{m}$" },
        { key: "D", text: "$40\\,\\text{m}$" },
      ],
      correct_answer: { value: "A" },
      solution_latex:
        "At the highest point, the velocity is purely horizontal: $v = u\\cos\\theta = 20\\cos 60^\\circ = 10\\,\\text{m/s}$. The normal acceleration is $a_n = g = 10\\,\\text{m/s}^2$. Hence, $R = \\frac{v^2}{a_n} = \\frac{10^2}{10} = 10\\,\\text{m}$.",
      hint_latex: "At the highest point of a projectile, $v = u\\cos\\theta$ and $R = \\frac{v^2}{g}$.",
      difficulty: "easy",
      year: 2024,
      exam_date: "2024-01-29",
      shift: "Shift 1 (Morning)",
      tags: ["kinematics", "projectile", "radius-of-curvature"],
      is_important: true,
      is_repeated: true,
      is_beginner: true,
    },
    {
      exam_id: jeeMainId,
      subject_id: physId,
      chapter_id: chapMap.get("rotational-motion")!,
      topic_id: topicMap.get("moment-of-inertia"),
      question_type: "numerical",
      question_latex:
        "A uniform solid sphere of mass $M = 5\\,\\text{kg}$ and radius $R = 0.5\\,\\text{m}$ rolls without slipping with centre-of-mass speed $v = 2\\,\\text{m/s}$. Find its total kinetic energy in Joules (J).",
      options: [],
      correct_answer: { numeric: 14, tolerance: 0.01 },
      solution_latex:
        "For a solid sphere, $I = \\frac{2}{5}MR^2$. Total kinetic energy is $K = \\frac{1}{2}Mv^2\\left(1 + \\frac{I}{MR^2}\\right) = \\frac{1}{2}(5)(2^2)\\left(1 + \\frac{2}{5}\\right) = 10 \\times \\frac{7}{5} = 14\\,\\text{J}$.",
      hint_latex: "Use $K_{\\text{total}} = \\frac{1}{2}Mv^2 + \\frac{1}{2}I\\omega^2$ with $\\omega = v/R$ and $I = \\frac{2}{5}MR^2$.",
      difficulty: "medium",
      year: 2025,
      exam_date: "2025-01-24",
      shift: "Shift 2 (Evening)",
      tags: ["rolling", "kinetic-energy"],
      is_important: true,
      is_repeated: false,
      is_beginner: false,
    },
    {
      exam_id: jeeMainId,
      subject_id: chemId,
      chapter_id: chapMap.get("chemical-kinetics")!,
      topic_id: topicMap.get("first-order-reactions"),
      question_type: "mcq",
      question_latex:
        "For a first-order reaction $A \\rightarrow \\text{Products}$, the half-life $t_{1/2}$ is $20\\,\\text{min}$. How long will it take for $75\\%$ of the reactant to be consumed?",
      options: [
        { key: "A", text: "$30\\,\\text{min}$" },
        { key: "B", text: "$40\\,\\text{min}$" },
        { key: "C", text: "$60\\,\\text{min}$" },
        { key: "D", text: "$80\\,\\text{min}$" },
      ],
      correct_answer: { value: "B" },
      solution_latex:
        "After $75\\%$ completion, $25\\% = \\frac{1}{4} = \\left(\\frac{1}{2}\\right)^2$ of the reactant remains. This equals $2$ half-lives: $t = 2 \\times t_{1/2} = 2 \\times 20 = 40\\,\\text{min}$.",
      hint_latex: "Remember that $t_{75\\%} = 2 \\times t_{50\\%}$ for any first-order reaction.",
      difficulty: "easy",
      year: 2023,
      exam_date: "2023-04-10",
      shift: "Shift 1 (Morning)",
      tags: ["first-order", "half-life"],
      is_important: true,
      is_repeated: true,
      is_beginner: true,
    },
    {
      exam_id: jeeMainId,
      subject_id: mathId,
      chapter_id: chapMap.get("definite-integration")!,
      topic_id: topicMap.get("kings-property"),
      question_type: "mcq",
      question_latex:
        "Evaluate the definite integral: $$I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\sin x}}{\\sqrt{\\sin x} + \\sqrt{\\cos x}}\\,dx$$",
      options: [
        { key: "A", text: "$\\frac{\\pi}{2}$" },
        { key: "B", text: "$\\frac{\\pi}{4}$" },
        { key: "C", text: "$\\frac{\\pi}{3}$" },
        { key: "D", text: "$\\pi$" },
      ],
      correct_answer: { value: "B" },
      solution_latex:
        "Applying King's property $x \\to \\frac{\\pi}{2} - x$: $$I = \\int_0^{\\pi/2} \\frac{\\sqrt{\\cos x}}{\\sqrt{\\cos x} + \\sqrt{\\sin x}}\\,dx$$ Adding both expressions gives $2I = \\int_0^{\\pi/2} 1\\,dx = \\frac{\\pi}{2} \\implies I = \\frac{\\pi}{4}$.",
      hint_latex: "Use King's Property: $\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx$.",
      difficulty: "medium",
      year: 2024,
      exam_date: "2024-04-06",
      shift: "Shift 2 (Evening)",
      tags: ["definite-integration", "kings-property"],
      is_important: true,
      is_repeated: true,
      is_beginner: true,
    },
    {
      exam_id: jeeMainId,
      subject_id: physId,
      chapter_id: chapMap.get("electrostatics")!,
      topic_id: topicMap.get("gauss-law"),
      question_type: "mcq",
      question_latex:
        "A point charge $q$ is placed at the exact centre of one face of a cube of side $a$. The total electric flux passing through the entire cube is:",
      options: [
        { key: "A", text: "$\\frac{q}{\\varepsilon_0}$" },
        { key: "B", text: "$\\frac{q}{2\\varepsilon_0}$" },
        { key: "C", text: "$\\frac{q}{6\\varepsilon_0}$" },
        { key: "D", text: "$\\frac{q}{8\\varepsilon_0}$" },
      ],
      correct_answer: { value: "B" },
      solution_latex:
        "Place an identical cube touching that face so the charge $q$ lies symmetrically at the centre of the two-cube system. By Gauss's Law, total flux through both cubes is $\\frac{q}{\\varepsilon_0}$, so flux through one cube is $\\frac{q}{2\\varepsilon_0}$.",
      hint_latex: "Use symmetry by imagining a second identical cube enclosing the charge completely.",
      difficulty: "hard",
      year: 2022,
      exam_date: "2022-06-27",
      shift: "Shift 1 (Morning)",
      tags: ["gauss-law", "flux", "symmetry"],
      is_important: true,
      is_repeated: true,
      is_beginner: false,
    },
  ];

  // Avoid duplicating demo questions if seed is run twice
  const { count } = await supabase.from("questions").select("*", { count: "exact", head: true });
  if ((count ?? 0) === 0) {
    const { error: qErr } = await supabase.from("questions").insert(demoQuestions);
    if (qErr) throw qErr;
    console.log(`✅ Inserted ${demoQuestions.length} demo PYQs.`);
  } else {
    console.log(`ℹ️ Questions table already has ${count} rows; skipped duplicate demo insert.`);
  }

  console.log("🚀 Seed complete!");
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
// ===== [END SECTION] =====