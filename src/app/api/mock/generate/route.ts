// ===== [SECTION: API / mock_generate] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { MOCK_EXAM_PATTERNS } from "@/config/mock.config";
import type {
  MockDifficulty,
  MockOptionItem,
  MockQuestionItem,
  MockQuestionType,
} from "@/types/mock.types";

interface GenerateMockBody {
  examSlug?: string;
  subjectSlugs?: string[];
  chapterSlugs?: string[];
  questionCount?: number;
  durationMinutes?: number;
  difficulty?: "all" | MockDifficulty;
  title?: string;
}

interface RawDbQuestion {
  id: string;
  subject_id: string;
  chapter_id: string;
  question_type: MockQuestionType;
  question_latex: string;
  options: MockOptionItem[] | null;
  correct_answer: MockQuestionItem["correct_answer"];
  solution_latex: string;
  hint_latex: string;
  difficulty: MockDifficulty;
  year: number;
  shift: string | null;
  question_image_url?: string | null;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as GenerateMockBody;
    const examSlug = (body.examSlug || "jee-main").trim();
    const pattern = MOCK_EXAM_PATTERNS[examSlug] ?? MOCK_EXAM_PATTERNS["jee-main"];

    const requestedSubjects =
      Array.isArray(body.subjectSlugs) && body.subjectSlugs.length > 0
        ? body.subjectSlugs
        : ["physics", "chemistry", "mathematics"];

    const questionCount = Math.min(Math.max(Number(body.questionCount) || 15, 5), 100);
    const durationMinutes = Math.min(Math.max(Number(body.durationMinutes) || 30, 5), 240);
    const difficulty = body.difficulty || "all";

    const { data: exam } = await supabase
      .from("exams")
      .select("id, slug, name")
      .eq("slug", examSlug)
      .single();

    if (!exam) {
      return NextResponse.json({ error: "Selected exam not found." }, { status: 404 });
    }

    const { data: subjects } = await supabase
      .from("subjects")
      .select("id, slug, name, sort_order")
      .eq("exam_id", exam.id)
      .in("slug", requestedSubjects)
      .order("sort_order", { ascending: true });

    const activeSubjects = subjects ?? [];
    if (activeSubjects.length === 0) {
      return NextResponse.json({ error: "No matching subjects found." }, { status: 400 });
    }

    const subjectIds = activeSubjects.map((s) => s.id);
    const { data: chapters } = await supabase
      .from("chapters")
      .select("id, slug, name, subject_id")
      .in("subject_id", subjectIds);

    const chapterList = chapters ?? [];
    const chapterNameById = new Map<string, string>(chapterList.map((c) => [c.id, c.name]));

    let allowedChapterIds: string[] | null = null;
    if (Array.isArray(body.chapterSlugs) && body.chapterSlugs.length > 0) {
      const slugSet = new Set(body.chapterSlugs);
      allowedChapterIds = chapterList.filter((c) => slugSet.has(c.slug)).map((c) => c.id);
    }

    let query = supabase
      .from("questions")
      .select(
"id, subject_id, chapter_id, question_type, question_latex, question_image_url, options, correct_answer, solution_latex, hint_latex, difficulty, year, shift"      )
      .eq("exam_id", exam.id)
      .in("subject_id", subjectIds)
      .limit(3000);

    if (allowedChapterIds && allowedChapterIds.length > 0) {
      query = query.in("chapter_id", allowedChapterIds);
    }
    if (difficulty !== "all") {
      query = query.eq("difficulty", difficulty);
    }

    const { data: rawQuestions, error: qErr } = await query;
    if (qErr) {
      return NextResponse.json({ error: qErr.message }, { status: 500 });
    }

    const pool = (rawQuestions ?? []) as RawDbQuestion[];
    if (pool.length === 0) {
      return NextResponse.json(
        {
          error: `No PYQs found for ${exam.name} with the selected filters yet. Try selecting JEE Main or JEE Advanced, or broaden your filters.`,
        },
        { status: 400 }
      );
    }

    // Distribute questions evenly across selected subjects in subject order
    const perSubjectTarget = Math.ceil(questionCount / activeSubjects.length);
    const selectedRaw: RawDbQuestion[] = [];
    const usedIds = new Set<string>();

    for (const sub of activeSubjects) {
      const subPool = shuffleArray(pool.filter((q) => q.subject_id === sub.id));
      for (const q of subPool.slice(0, perSubjectTarget)) {
        if (selectedRaw.length < questionCount && !usedIds.has(q.id)) {
          selectedRaw.push(q);
          usedIds.add(q.id);
        }
      }
    }

    // Top up from remaining pool if any subject had fewer questions
    if (selectedRaw.length < questionCount) {
      const remainder = shuffleArray(pool.filter((q) => !usedIds.has(q.id)));
      for (const q of remainder) {
        if (selectedRaw.length >= questionCount) break;
        selectedRaw.push(q);
        usedIds.add(q.id);
      }
    }

    const subjectById = new Map(activeSubjects.map((s) => [s.id, s]));
    const formattedQuestions: MockQuestionItem[] = selectedRaw.map((q) => {
      const sub = subjectById.get(q.subject_id);
      return {
        id: q.id,
        subject_slug: sub?.slug ?? "physics",
        subject_name: sub?.name ?? "Physics",
        chapter_name: chapterNameById.get(q.chapter_id) ?? "General",
        question_type: q.question_type,
        question_latex: q.question_latex,
        options: Array.isArray(q.options) ? q.options : [],
        correct_answer: q.correct_answer,
        solution_latex: q.solution_latex,
        hint_latex: q.hint_latex,
        difficulty: q.difficulty,
        year: q.year,
        shift: q.shift,
      };
    });

    const testTitle =
      body.title?.trim() ||
      `${exam.name} Custom Mock (${formattedQuestions.length} Qs)`;

    const { data: session, error: insertErr } = await supabase
      .from("mock_sessions")
      .insert({
        user_id: user.id,
        exam_slug: exam.slug,
        exam_name: exam.name,
        title: testTitle,
        duration_minutes: durationMinutes,
        positive_marks: pattern.positiveMarks,
        negative_marks: pattern.negativeMarks,
        questions: formattedQuestions,
        responses: {},
        status: "in_progress",
      })
      .select("id")
      .single();

    if (insertErr || !session) {
      return NextResponse.json(
        { error: insertErr?.message || "Failed to create mock session." },
        { status: 500 }
      );
    }

    return NextResponse.json({ testId: session.id });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Unexpected error generating mock test." },
      { status: 500 }
    );
  }
}
// ===== [END SECTION] =====