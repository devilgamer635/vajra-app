import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { MOCK_EXAM_PATTERNS } from "@/config/mock.config";
import { sanitizeMockQuestionItem } from "@/lib/mock/questionQualityGuard";
import type { MockDifficulty, MockOptionItem, MockQuestionItem, MockQuestionType } from "@/types/mock.types";

interface ShiftSummary {
  examSlug: string;
  examName: string;
  year: number;
  shift: string;
  totalQuestions: number;
  physicsCount: number;
  chemistryCount: number;
  mathsCount: number;
  mcqCount: number;
  numericalCount: number;
}

export async function GET(req: Request) {
  try {
    const admin = createAdminClient();
    const url = new URL(req.url);
    const examSlug = (url.searchParams.get("examSlug") || "jee-main").trim().toLowerCase();

    const { data: exam } = await admin
      .from("exams")
      .select("id, slug, name")
      .eq("slug", examSlug)
      .maybeSingle();

    if (!exam) {
      return NextResponse.json({ papers: [] });
    }

    const { data: subjects } = await admin
      .from("subjects")
      .select("id, slug, name")
      .eq("exam_id", exam.id);

    // Paginate in 1,000-row chunks so Supabase PostgREST never truncates past papers at 1,000 rows
    const rows: Array<{ id: string; subject_id: string; year: number | null; shift: string | null; question_type: string | null }> = [];
    const PAGE = 1000;
    for (let from = 0; from < 25000; from += PAGE) {
      const { data: chunk, error: chunkErr } = await admin
        .from("questions")
        .select("id, subject_id, year, shift, question_type")
        .eq("exam_id", exam.id)
        .not("shift", "is", null)
        .range(from, from + PAGE - 1);
      if (chunkErr || !chunk || chunk.length === 0) break;
      rows.push(...chunk);
      if (chunk.length < PAGE) break;
    }

    const subSlugById = new Map<string, string>();
    for (const s of subjects ?? []) subSlugById.set(s.id, String(s.slug || "").toLowerCase());

    const grouped = new Map<string, ShiftSummary>();
    for (const q of rows ?? []) {
      const yr = Number(q.year || 0);
      const sh = String(q.shift || "").trim();
      if (!yr || !sh) continue;
      const key = `${yr}__${sh}`;
      const cur = grouped.get(key) ?? {
        examSlug: exam.slug,
        examName: exam.name,
        year: yr,
        shift: sh,
        totalQuestions: 0,
        physicsCount: 0,
        chemistryCount: 0,
        mathsCount: 0,
        mcqCount: 0,
        numericalCount: 0,
      };
      cur.totalQuestions++;
      const sub = subSlugById.get(q.subject_id) || "";
      if (sub.includes("phys")) cur.physicsCount++;
      else if (sub.includes("chem")) cur.chemistryCount++;
      else if (sub.includes("math")) cur.mathsCount++;
      if (q.question_type === "numerical") cur.numericalCount++;
      else cur.mcqCount++;
      grouped.set(key, cur);
    }

    const papers = Array.from(grouped.values())
      .filter((p) => p.totalQuestions >= 10)
      .sort((a, b) => (b.year !== a.year ? b.year - a.year : b.shift.localeCompare(a.shift)));

    return NextResponse.json({ papers });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = (await req.json()) as { examSlug?: string; year?: number; shift?: string };
    const examSlug = String(body.examSlug || "jee-main").trim().toLowerCase();
    const year = Number(body.year || 0);
    const shift = String(body.shift || "").trim();
    if (!year || !shift) {
      return NextResponse.json({ error: "Year and shift are required." }, { status: 400 });
    }

    const admin = createAdminClient();
    const { data: exam } = await admin.from("exams").select("id, slug, name").eq("slug", examSlug).maybeSingle();
    if (!exam) return NextResponse.json({ error: "Exam not found." }, { status: 404 });

    const [{ data: subjects }, { data: chapters }, { data: qRows }] = await Promise.all([
      admin.from("subjects").select("id, slug, name").eq("exam_id", exam.id),
      admin.from("chapters").select("id, name, subject_id"),
      admin
        .from("questions")
        .select("id, subject_id, chapter_id, question_type, question_latex, question_image_url, options, correct_answer, solution_latex, hint_latex, difficulty, year, shift")
        .eq("exam_id", exam.id)
        .eq("year", year)
        .eq("shift", shift)
        .limit(120),
    ]);

    const subById = new Map((subjects ?? []).map((s) => [s.id, s]));
    const chapById = new Map((chapters ?? []).map((c) => [c.id, c.name]));

    const subRank = (slug: string) => (slug === "physics" ? 1 : slug === "chemistry" ? 2 : slug === "mathematics" ? 3 : 4);

    const formatted: MockQuestionItem[] = (qRows ?? [])
      .map((q) => {
        const sub = subById.get(q.subject_id);
        const item: MockQuestionItem = {
          id: q.id,
          subject_slug: sub?.slug || "physics",
          subject_name: sub?.name || "Physics",
          chapter_name: chapById.get(q.chapter_id) || "General",
          question_type: (q.question_type as MockQuestionType) || "mcq",
          question_latex: q.question_latex || "",
          question_image_url: q.question_image_url || null,
          options: Array.isArray(q.options) ? (q.options as MockOptionItem[]) : [],
          correct_answer: (q.correct_answer as MockQuestionItem["correct_answer"]) || { value: "A" },
          solution_latex: q.solution_latex || "Review derivation steps.",
          hint_latex: q.hint_latex || "Identify the governing concept first.",
          difficulty: (q.difficulty as MockDifficulty) || "medium",
          year: Number(q.year || year),
          shift: q.shift || shift,
        };
        return sanitizeMockQuestionItem(item);
      })
      .sort((a, b) => {
        const sr = subRank(a.subject_slug) - subRank(b.subject_slug);
        if (sr !== 0) return sr;
        const tr = (a.question_type === "numerical" ? 2 : 1) - (b.question_type === "numerical" ? 2 : 1);
        return tr;
      });

    if (formatted.length === 0) {
      return NextResponse.json({ error: "No questions found for this shift." }, { status: 404 });
    }

    const pattern = MOCK_EXAM_PATTERNS[examSlug] ?? MOCK_EXAM_PATTERNS["jee-main"];
    const durationMinutes = formatted.length >= 60 ? pattern.defaultDurationMin : Math.max(30, Math.round(formatted.length * 2.4));
    const title = `${exam.name} Official Paper · ${shift} (${formatted.length} Qs)`;

    const { data: session, error: insErr } = await admin
      .from("mock_sessions")
      .insert({
        user_id: user.id,
        exam_slug: exam.slug,
        exam_name: exam.name,
        title,
        duration_minutes: durationMinutes,
        positive_marks: pattern.positiveMarks,
        negative_marks: pattern.negativeMarks,
        questions: formatted,
        responses: {},
        status: "in_progress",
      })
      .select("id")
      .single();

    if (insErr || !session) {
      return NextResponse.json({ error: insErr?.message || "Failed to launch past paper mock." }, { status: 500 });
    }

    return NextResponse.json({ testId: session.id, title, questionCount: formatted.length, durationMinutes });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
