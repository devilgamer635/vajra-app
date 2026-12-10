// ===== [SECTION: API / mock_generate] =====
import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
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
  includePyqs?: boolean;
  title?: string;
}

interface RawDbQuestion {
  id: string;
  subject_id: string;
  chapter_id: string;
  question_type: MockQuestionType;
  question_latex: string;
  question_image_url?: string | null;
  options: MockOptionItem[] | null;
  correct_answer: MockQuestionItem["correct_answer"];
  solution_latex: string;
  hint_latex: string;
  difficulty: MockDifficulty;
  year: number;
  shift: string | null;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

async function generateFreshQuestionsWithAI(params: {
  examName: string;
  subjectName: string;
  chapterNames: string[];
  count: number;
  difficulty: "all" | MockDifficulty;
}): Promise<Omit<MockQuestionItem, "id" | "subject_slug" | "subject_name" | "year" | "shift">[]> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || params.count <= 0) return [];

  try {
    const ai = new GoogleGenAI({ apiKey });
    const diffLabel = params.difficulty === "all" ? "JEE-level mixed (easy, medium, hard)" : params.difficulty;
    const chapScope =
      params.chapterNames.length > 0 ? params.chapterNames.join(", ") : "Core syllabus chapters";

    const prompt = `Generate ${params.count} original ${params.examName} practice questions for ${params.subjectName} covering: ${chapScope}.
Difficulty: ${diffLabel}.
Mix single-choice MCQ ("mcq") and numerical value ("numerical") questions.
Use clean KaTeX math ($...$) and valid JSON only. Avoid broken LaTeX or ambiguity.
Return a JSON array of objects with exact fields:
- chapter_name: string
- question_type: "mcq" | "numerical"
- question_latex: string
- options: array of { "key": "A"|"B"|"C"|"D", "text": string } (empty [] if numerical)
- correct_answer: { "value": "A" } for mcq, or { "numeric": 12, "tolerance": 0.01 } for numerical
- solution_latex: string
- hint_latex: string
- difficulty: "easy" | "medium" | "hard"`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const rawText = response.text?.trim() ?? "";
    const parsed = JSON.parse(rawText);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .slice(0, params.count)
      .map((item: Record<string, unknown>) => {
        const qType: MockQuestionType =
          item.question_type === "numerical" ? "numerical" : "mcq";
        const opts: MockOptionItem[] =
          qType === "mcq" && Array.isArray(item.options)
            ? (item.options as MockOptionItem[]).slice(0, 4)
            : [];
        const rawAns = (item.correct_answer ?? {}) as Record<string, unknown>;
        const correctAnswer: MockQuestionItem["correct_answer"] =
          qType === "numerical"
            ? {
                numeric: Number(rawAns.numeric ?? 0) || 0,
                tolerance: Number(rawAns.tolerance ?? 0.01) || 0.01,
              }
            : {
                value: String(rawAns.value ?? "A").toUpperCase(),
              };

        const rawDiff = String(item.difficulty ?? "medium").toLowerCase();
        const normDiff: MockDifficulty =
          rawDiff === "easy" || rawDiff === "hard" ? rawDiff : "medium";

        return {
          chapter_name: String(item.chapter_name ?? chapScope.split(",")[0] ?? "General"),
          question_type: qType,
          question_latex: String(item.question_latex ?? ""),
          options: opts,
          correct_answer: correctAnswer,
          solution_latex: String(item.solution_latex ?? ""),
          hint_latex: String(item.hint_latex ?? ""),
          difficulty: normDiff,
        };
      })
      .filter((q) => q.question_latex.length > 5 && (q.question_type === "numerical" || q.options.length >= 2));
  } catch {
    return [];
  }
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
    const includePyqs = body.includePyqs !== false;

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
    let selectedChapterNames: string[] = [];
    if (Array.isArray(body.chapterSlugs) && body.chapterSlugs.length > 0) {
      const slugSet = new Set(body.chapterSlugs);
      const matchedChapters = chapterList.filter((c) => slugSet.has(c.slug));
      allowedChapterIds = matchedChapters.map((c) => c.id);
      selectedChapterNames = matchedChapters.map((c) => c.name);
    }

    let query = supabase
      .from("questions")
      .select(
        "id, subject_id, chapter_id, question_type, question_latex, question_image_url, options, correct_answer, solution_latex, hint_latex, difficulty, year, shift"
      )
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
    const subjectById = new Map(activeSubjects.map((s) => [s.id, s]));
    const formattedQuestions: MockQuestionItem[] = [];
    const usedIds = new Set<string>();

    if (includePyqs && pool.length > 0) {
      const perSubjectTarget = Math.ceil(questionCount / activeSubjects.length);

      for (const sub of activeSubjects) {
        const subPool = shuffleArray(pool.filter((q) => q.subject_id === sub.id));
        for (const q of subPool.slice(0, perSubjectTarget)) {
          if (formattedQuestions.length < questionCount && !usedIds.has(q.id)) {
            formattedQuestions.push({
              id: q.id,
              subject_slug: sub.slug,
              subject_name: sub.name,
              chapter_name: chapterNameById.get(q.chapter_id) ?? "General",
              question_type: q.question_type,
              question_latex: q.question_latex,
              question_image_url: q.question_image_url ?? null,
              options: Array.isArray(q.options) ? q.options : [],
              correct_answer: q.correct_answer,
              solution_latex: q.solution_latex,
              hint_latex: q.hint_latex,
              difficulty: q.difficulty,
              year: q.year,
              shift: q.shift,
            } as MockQuestionItem);
            usedIds.add(q.id);
          }
        }
      }

      if (formattedQuestions.length < questionCount) {
        const remainder = shuffleArray(pool.filter((q) => !usedIds.has(q.id)));
        for (const q of remainder) {
          if (formattedQuestions.length >= questionCount) break;
          const sub = subjectById.get(q.subject_id);
          formattedQuestions.push({
            id: q.id,
            subject_slug: sub?.slug ?? "physics",
            subject_name: sub?.name ?? "Physics",
            chapter_name: chapterNameById.get(q.chapter_id) ?? "General",
            question_type: q.question_type,
            question_latex: q.question_latex,
            question_image_url: q.question_image_url ?? null,
            options: Array.isArray(q.options) ? q.options : [],
            correct_answer: q.correct_answer,
            solution_latex: q.solution_latex,
            hint_latex: q.hint_latex,
            difficulty: q.difficulty,
            year: q.year,
            shift: q.shift,
          } as MockQuestionItem);
          usedIds.add(q.id);
        }
      }
    }

    // If AI-only requested (includePyqs = false) or PYQ pool was short, generate fresh questions
    if (formattedQuestions.length < questionCount) {
      const needed = questionCount - formattedQuestions.length;
      const perSubAi = Math.ceil(needed / activeSubjects.length);

      for (const sub of activeSubjects) {
        const remainingNeed = questionCount - formattedQuestions.length;
        if (remainingNeed <= 0) break;
        const aiItems = await generateFreshQuestionsWithAI({
          examName: exam.name,
          subjectName: sub.name,
          chapterNames: selectedChapterNames,
          count: Math.min(perSubAi, remainingNeed),
          difficulty,
        });

        aiItems.forEach((item, idx) => {
          if (formattedQuestions.length >= questionCount) return;
          formattedQuestions.push({
            id: `ai_${sub.slug}_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 7)}`,
            subject_slug: sub.slug,
            subject_name: sub.name,
            chapter_name: item.chapter_name,
            question_type: item.question_type,
            question_latex: item.question_latex,
            options: item.options,
            correct_answer: item.correct_answer,
            solution_latex: item.solution_latex,
            hint_latex: item.hint_latex,
            difficulty: item.difficulty,
            year: new Date().getFullYear(),
            shift: "AI Practice",
          });
        });
      }
    }

    // Fallback to PYQ pool if AI returned nothing and pool has items
    if (formattedQuestions.length < questionCount && pool.length > 0) {
      const remainder = shuffleArray(pool.filter((q) => !usedIds.has(q.id)));
      for (const q of remainder) {
        if (formattedQuestions.length >= questionCount) break;
        const sub = subjectById.get(q.subject_id);
        formattedQuestions.push({
          id: q.id,
          subject_slug: sub?.slug ?? "physics",
          subject_name: sub?.name ?? "Physics",
          chapter_name: chapterNameById.get(q.chapter_id) ?? "General",
          question_type: q.question_type,
          question_latex: q.question_latex,
          question_image_url: q.question_image_url ?? null,
          options: Array.isArray(q.options) ? q.options : [],
          correct_answer: q.correct_answer,
          solution_latex: q.solution_latex,
          hint_latex: q.hint_latex,
          difficulty: q.difficulty,
          year: q.year,
          shift: q.shift,
        } as MockQuestionItem);
        usedIds.add(q.id);
      }
    }

    if (formattedQuestions.length === 0) {
      return NextResponse.json(
        {
          error: `No questions available for ${exam.name} with the selected filters yet. Try enabling Include PYQs or broadening your filters.`,
        },
        { status: 400 }
      );
    }

    const testTitle =
      body.title?.trim() ||
      `${exam.name} ${includePyqs ? "PYQ" : "Practice"} Mock (${formattedQuestions.length} Qs)`;

    const admin = createAdminClient();
    const { data: session, error: insertErr } = await admin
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

    return NextResponse.json({
      testId: session.id,
      summary: {
        title: testTitle,
        examName: exam.name,
        questionCount: formattedQuestions.length,
        durationMinutes,
        positiveMarks: pattern.positiveMarks,
        negativeMarks: pattern.negativeMarks,
        subjects: activeSubjects.map((s) => s.name),
        chapters: selectedChapterNames,
        includePyqs,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Unexpected error generating mock test." },
      { status: 500 }
    );
  }
}
// ===== [END SECTION] =====