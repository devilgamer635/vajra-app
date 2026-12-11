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

const EXTRA_SUBJECT_LABELS: Record<string, string> = {
  "english-lr": "English & Logical Reasoning",
  "english-aptitude": "English & Aptitude",
};

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

async function generateSingleAiBatch(params: {
  ai: GoogleGenAI;
  examName: string;
  subjectSlug: string;
  subjectName: string;
  chapterNames: string[];
  count: number;
  difficulty: "all" | MockDifficulty;
}): Promise<
  Omit<MockQuestionItem, "id" | "subject_slug" | "subject_name" | "year" | "shift">[]
> {
  const isNonPcm =
    params.subjectSlug === "english-lr" ||
    params.subjectSlug === "english-aptitude";

  const diffLabel =
    params.difficulty === "all"
      ? "authentic entrance exam mixed difficulty (easy, medium, hard)"
      : params.difficulty;

  const topicInstruction = isNonPcm
    ? `Cover realistic ${params.examName} ${params.subjectName} topics (grammar, vocabulary, reading comprehension, syllogisms, series, quantitative aptitude). Use single-choice MCQ ("mcq") with 4 options.`
    : `Covering: ${
        params.chapterNames.length > 0
          ? params.chapterNames.join(", ")
          : "Core syllabus chapters"
      }. Mix single-choice MCQ ("mcq") and numerical value ("numerical") questions.`;

  const prompt = `Generate ${params.count} original ${params.examName} practice questions for ${params.subjectName}.
${topicInstruction}
Difficulty: ${diffLabel}.
Escape all LaTeX backslashes properly for JSON (e.g. "\\\\frac{1}{2}", "\\\\right)").
Return a valid JSON array of objects with exact fields:
- chapter_name: string
- question_type: "mcq" | "numerical"
- question_latex: string
- options: array of { "key": "A"|"B"|"C"|"D", "text": string } (empty [] if numerical)
- correct_answer: { "value": "A" } for mcq, or { "numeric": 12, "tolerance": 0.01 } for numerical
- solution_latex: string
- hint_latex: string
- difficulty: "easy" | "medium" | "hard"`;

  const response = await params.ai.models.generateContent({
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
        !isNonPcm && item.question_type === "numerical" ? "numerical" : "mcq";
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
        chapter_name: String(
          item.chapter_name ?? (isNonPcm ? params.subjectName : "General")
        ),
        question_type: qType,
        question_latex: String(item.question_latex ?? ""),
        options: opts,
        correct_answer: correctAnswer,
        solution_latex: String(item.solution_latex ?? ""),
        hint_latex: String(item.hint_latex ?? ""),
        difficulty: normDiff,
      };
    })
    .filter(
      (q) =>
        q.question_latex.length > 5 &&
        (q.question_type === "numerical" || q.options.length >= 2)
    );
}

async function generateFreshQuestionsWithAI(params: {
  examName: string;
  subjectSlug: string;
  subjectName: string;
  chapterNames: string[];
  count: number;
  difficulty: "all" | MockDifficulty;
}): Promise<
  Omit<MockQuestionItem, "id" | "subject_slug" | "subject_name" | "year" | "shift">[]
> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || params.count <= 0) return [];

  try {
    const ai = new GoogleGenAI({ apiKey });
    const BATCH_SIZE = 10;
    const batches: number[] = [];
    let remaining = params.count;
    while (remaining > 0) {
      const chunk = Math.min(BATCH_SIZE, remaining);
      batches.push(chunk);
      remaining -= chunk;
    }

    const results = await Promise.allSettled(
      batches.map((batchCount) =>
        generateSingleAiBatch({
          ai,
          examName: params.examName,
          subjectSlug: params.subjectSlug,
          subjectName: params.subjectName,
          chapterNames: params.chapterNames,
          count: batchCount,
          difficulty: params.difficulty,
        })
      )
    );

    return results
      .flatMap((r) => (r.status === "fulfilled" ? r.value : []))
      .slice(0, params.count);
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
    const durationMinutes = Math.min(
      Math.max(Number(body.durationMinutes) || 30, 5),
      240
    );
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

    const { data: dbSubjects } = await supabase
      .from("subjects")
      .select("id, slug, name, sort_order")
      .eq("exam_id", exam.id)
      .in("slug", requestedSubjects)
      .order("sort_order", { ascending: true });

    const activeDbSubjects = dbSubjects ?? [];
    const dbSlugSet = new Set(activeDbSubjects.map((s) => s.slug));

    const extraSubjects = requestedSubjects
      .filter((slug) => !dbSlugSet.has(slug) && EXTRA_SUBJECT_LABELS[slug])
      .map((slug) => ({
        slug,
        name: EXTRA_SUBJECT_LABELS[slug],
      }));

    const totalSubjectBuckets = activeDbSubjects.length + extraSubjects.length;
    if (totalSubjectBuckets === 0) {
      return NextResponse.json(
        { error: "No matching subjects selected." },
        { status: 400 }
      );
    }

    const subjectIds = activeDbSubjects.map((s) => s.id);
    const { data: chapters } =
      subjectIds.length > 0
        ? await supabase
            .from("chapters")
            .select("id, slug, name, subject_id")
            .in("subject_id", subjectIds)
        : { data: [] };

    const chapterList = chapters ?? [];
    const chapterNameById = new Map<string, string>(
      chapterList.map((c) => [c.id, c.name])
    );

    let allowedChapterIds: string[] | null = null;
    let selectedChapterNames: string[] = [];
    if (Array.isArray(body.chapterSlugs) && body.chapterSlugs.length > 0) {
      const slugSet = new Set(body.chapterSlugs);
      const matchedChapters = chapterList.filter((c) => slugSet.has(c.slug));
      allowedChapterIds = matchedChapters.map((c) => c.id);
      selectedChapterNames = matchedChapters.map((c) => c.name);
    }

    let pool: RawDbQuestion[] = [];
    if (subjectIds.length > 0) {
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
      pool = (rawQuestions ?? []) as RawDbQuestion[];
    }

    const subjectById = new Map(activeDbSubjects.map((s) => [s.id, s]));
    const formattedQuestions: MockQuestionItem[] = [];
    const usedIds = new Set<string>();

    const perSubjectTarget = Math.max(
      1,
      Math.floor(questionCount / totalSubjectBuckets)
    );

    if (includePyqs && pool.length > 0) {
      for (const sub of activeDbSubjects) {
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
    }

    for (const extra of extraSubjects) {
      const remainingNeed = questionCount - formattedQuestions.length;
      if (remainingNeed <= 0) break;
      const aiItems = await generateFreshQuestionsWithAI({
        examName: exam.name,
        subjectSlug: extra.slug,
        subjectName: extra.name,
        chapterNames: [],
        count: Math.min(perSubjectTarget, remainingNeed),
        difficulty,
      });

      aiItems.forEach((item, idx) => {
        if (formattedQuestions.length >= questionCount) return;
        formattedQuestions.push({
          id: `ai_${extra.slug}_${Date.now()}_${idx}_${Math.random()
            .toString(36)
            .slice(2, 7)}`,
          subject_slug: extra.slug,
          subject_name: extra.name,
          chapter_name: item.chapter_name,
          question_type: item.question_type,
          question_latex: item.question_latex,
          options: item.options,
          correct_answer: item.correct_answer,
          solution_latex: item.solution_latex,
          hint_latex: item.hint_latex,
          difficulty: item.difficulty,
          year: new Date().getFullYear(),
          shift: `${exam.name} Pattern`,
        });
      });
    }

    if (formattedQuestions.length < questionCount && includePyqs && pool.length > 0) {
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

    if (formattedQuestions.length < questionCount) {
      const needed = questionCount - formattedQuestions.length;
      const perSubAi = Math.ceil(needed / Math.max(1, activeDbSubjects.length));

      for (const sub of activeDbSubjects) {
        const remainingNeed = questionCount - formattedQuestions.length;
        if (remainingNeed <= 0) break;
        const aiItems = await generateFreshQuestionsWithAI({
          examName: exam.name,
          subjectSlug: sub.slug,
          subjectName: sub.name,
          chapterNames: selectedChapterNames,
          count: Math.min(perSubAi, remainingNeed),
          difficulty,
        });

        aiItems.forEach((item, idx) => {
          if (formattedQuestions.length >= questionCount) return;
          formattedQuestions.push({
            id: `ai_${sub.slug}_${Date.now()}_${idx}_${Math.random()
              .toString(36)
              .slice(2, 7)}`,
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

    if (formattedQuestions.length === 0) {
      return NextResponse.json(
        {
          error: `No questions available for ${exam.name} with the selected filters yet. Try enabling Include PYQs or broadening your filters.`,
        },
        { status: 400 }
      );
    }

    const allSubjectNames = [
      ...activeDbSubjects.map((s) => s.name),
      ...extraSubjects.map((s) => s.name),
    ];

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
        subjects: allSubjectNames,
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