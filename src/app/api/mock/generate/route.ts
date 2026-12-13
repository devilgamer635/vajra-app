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

const SUBJECT_LABELS: Record<string, string> = {
  physics: "Physics",
  chemistry: "Chemistry",
  mathematics: "Mathematics",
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

function isCorruptedQuestion(text: string): boolean {
  const t = (text || "").trim();
  if (t.length < 8) return true;
  return /skipping per instructions|this question is from .* not /i.test(t);
}

function safeParseAiJson(raw: string): unknown[] {
  let cleaned = raw.trim();
  // Strip markdown code fences if present
  cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();

  try {
    const parsed = JSON.parse(cleaned);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // Repair common unescaped LaTeX backslashes inside JSON strings
    const repaired = cleaned.replace(/\\(?!["\\/bfnrtu])/g, "\\\\");
    try {
      const parsed = JSON.parse(repaired);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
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
      }. Use mostly single-choice MCQ ("mcq") and optionally numerical value ("numerical") questions.`;

  const prompt = `Generate ${params.count} original ${params.examName} practice questions strictly for ${params.subjectName}.
${topicInstruction}
Difficulty: ${diffLabel}.
IMPORTANT: Escape all LaTeX backslashes properly for JSON (e.g. "\\\\frac{1}{2}", "\\\\theta").
Return ONLY a valid JSON array of objects with exact fields:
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

  const parsed = safeParseAiJson(response.text ?? "");

  return parsed
    .slice(0, params.count)
    .map((rawItem) => {
      const item = (rawItem ?? {}) as Record<string, unknown>;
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
        !isCorruptedQuestion(q.question_latex) &&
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
    const examSlug = (body.examSlug || "jee-main").trim().toLowerCase();
    const pattern = MOCK_EXAM_PATTERNS[examSlug] ?? MOCK_EXAM_PATTERNS["jee-main"];

    const allowedPatternSlugs = new Set(pattern.availableSubjects.map((s) => s.slug));
    const rawRequested =
      Array.isArray(body.subjectSlugs) && body.subjectSlugs.length > 0
        ? body.subjectSlugs.map((s) => String(s).trim().toLowerCase())
        : pattern.availableSubjects.map((s) => s.slug);

    // Strictly honor only the user's selected subjects that exist in this exam's pattern
    const selectedSubjectSlugs = Array.from(
      new Set(rawRequested.filter((slug) => allowedPatternSlugs.has(slug)))
    );

    if (selectedSubjectSlugs.length === 0) {
      return NextResponse.json(
        { error: "Please select at least one valid subject for this exam." },
        { status: 400 }
      );
    }

    const questionCount = Math.min(Math.max(Number(body.questionCount) || 15, 5), 100);
    const durationMinutes = Math.min(
      Math.max(Number(body.durationMinutes) || 30, 5),
      240
    );
    const difficulty = body.difficulty || "all";
    const includePyqs = body.includePyqs !== false;

    // Look up exam in DB; if not seeded yet (e.g. newly added exams), fall back to pattern config
    const { data: dbExam } = await supabase
      .from("exams")
      .select("id, slug, name")
      .eq("slug", examSlug)
      .maybeSingle();

    const examName = dbExam?.name ?? pattern.label;

    // Fetch matching DB subjects if this exam exists in DB
    const dbSubjectBySlug = new Map<string, { id: string; slug: string; name: string }>();
    if (dbExam) {
      const { data: dbSubjects } = await supabase
        .from("subjects")
        .select("id, slug, name")
        .eq("exam_id", dbExam.id)
        .in("slug", selectedSubjectSlugs);

      for (const s of dbSubjects ?? []) {
        dbSubjectBySlug.set(s.slug, s);
      }
    }

    // Fetch chapters for matched DB subjects
    const matchedSubjectIds = Array.from(dbSubjectBySlug.values()).map((s) => s.id);
    const { data: chapters } =
      matchedSubjectIds.length > 0
        ? await supabase
            .from("chapters")
            .select("id, slug, name, subject_id")
            .in("subject_id", matchedSubjectIds)
        : { data: [] };

    const chapterList = chapters ?? [];
    const chapterNameById = new Map<string, string>(
      chapterList.map((c) => [c.id, c.name])
    );

    const requestedChapterSlugs =
      Array.isArray(body.chapterSlugs) && body.chapterSlugs.length > 0
        ? new Set(body.chapterSlugs)
        : null;

    const selectedChapterNames = requestedChapterSlugs
      ? chapterList.filter((c) => requestedChapterSlugs.has(c.slug)).map((c) => c.name)
      : [];

    // Compute exact per-subject target counts so subjects are balanced
    const baseQuota = Math.floor(questionCount / selectedSubjectSlugs.length);
    const remainderQuota = questionCount % selectedSubjectSlugs.length;
    const subjectTargets = selectedSubjectSlugs.map((slug, idx) => ({
      slug,
      name:
        dbSubjectBySlug.get(slug)?.name ??
        pattern.availableSubjects.find((s) => s.slug === slug)?.label ??
        SUBJECT_LABELS[slug] ??
        slug,
      dbSubjectId: dbSubjectBySlug.get(slug)?.id ?? null,
      target: baseQuota + (idx < remainderQuota ? 1 : 0),
    }));

    // Query DB PER SUBJECT in parallel so PostgREST's 1,000-row cap never starves Maths/Chemistry
    const dbPoolBySlug = new Map<string, RawDbQuestion[]>();
    if (dbExam && matchedSubjectIds.length > 0) {
      await Promise.all(
        subjectTargets.map(async (sub) => {
          if (!sub.dbSubjectId) return;

          const subChapterIds = requestedChapterSlugs
            ? chapterList
                .filter(
                  (c) =>
                    c.subject_id === sub.dbSubjectId &&
                    requestedChapterSlugs.has(c.slug)
                )
                .map((c) => c.id)
            : null;

          let query = supabase
            .from("questions")
            .select(
              "id, subject_id, chapter_id, question_type, question_latex, question_image_url, options, correct_answer, solution_latex, hint_latex, difficulty, year, shift"
            )
            .eq("exam_id", dbExam.id)
            .eq("subject_id", sub.dbSubjectId)
            .limit(400);

          if (subChapterIds && subChapterIds.length > 0) {
            query = query.in("chapter_id", subChapterIds);
          }
          if (difficulty !== "all") {
            query = query.eq("difficulty", difficulty);
          }

          const { data: rawQs } = await query;
          const cleanQs = ((rawQs ?? []) as RawDbQuestion[]).filter(
            (q) => !isCorruptedQuestion(q.question_latex)
          );
          dbPoolBySlug.set(sub.slug, shuffleArray(cleanQs));
        })
      );
    }

    const formattedQuestions: MockQuestionItem[] = [];
    const usedIds = new Set<string>();

    const toMockItem = (
      q: RawDbQuestion,
      subSlug: string,
      subName: string
    ): MockQuestionItem => ({
      id: q.id,
      subject_slug: subSlug,
      subject_name: subName,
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
    });

    // Build each selected subject's bucket strictly according to includePyqs
    for (const sub of subjectTargets) {
      let pickedForSub = 0;
      const subPool = dbPoolBySlug.get(sub.slug) ?? [];

      // 1. If includePyqs is ON, take from official DB PYQs first
      if (includePyqs && subPool.length > 0) {
        for (const q of subPool) {
          if (pickedForSub >= sub.target) break;
          if (!usedIds.has(q.id)) {
            formattedQuestions.push(toMockItem(q, sub.slug, sub.name));
            usedIds.add(q.id);
            pickedForSub++;
          }
        }
      }

      // 2. Fill remaining quota for this subject with fresh AI questions
      const stillNeeded = sub.target - pickedForSub;
      if (stillNeeded > 0) {
        const subChapterNames = requestedChapterSlugs
          ? chapterList
              .filter(
                (c) =>
                  c.subject_id === sub.dbSubjectId &&
                  requestedChapterSlugs.has(c.slug)
              )
              .map((c) => c.name)
          : [];

        const aiItems = await generateFreshQuestionsWithAI({
          examName,
          subjectSlug: sub.slug,
          subjectName: sub.name,
          chapterNames: subChapterNames,
          count: stillNeeded,
          difficulty,
        });

        aiItems.forEach((item, idx) => {
          if (pickedForSub >= sub.target) return;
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
            shift: includePyqs ? `${examName} Pattern` : "AI Practice",
          });
          pickedForSub++;
        });
      }

      // 3. Fallback: if includePyqs was OFF and AI returned fewer than needed, top up from same subject's DB pool
      if (pickedForSub < sub.target && subPool.length > 0) {
        for (const q of subPool) {
          if (pickedForSub >= sub.target) break;
          if (!usedIds.has(q.id)) {
            formattedQuestions.push(toMockItem(q, sub.slug, sub.name));
            usedIds.add(q.id);
            pickedForSub++;
          }
        }
      }
    }

    if (formattedQuestions.length === 0) {
      return NextResponse.json(
        {
          error: `Could not generate questions for ${examName} right now. Check GEMINI_API_KEY or broaden your chapter filters.`,
        },
        { status: 400 }
      );
    }

    const testTitle =
      body.title?.trim() ||
      `${examName} ${includePyqs ? "PYQ" : "Practice"} Mock (${formattedQuestions.length} Qs)`;

    const admin = createAdminClient();
    const { data: session, error: insertErr } = await admin
      .from("mock_sessions")
      .insert({
        user_id: user.id,
        exam_slug: examSlug,
        exam_name: examName,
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
        examName,
        questionCount: formattedQuestions.length,
        durationMinutes,
        positiveMarks: pattern.positiveMarks,
        negativeMarks: pattern.negativeMarks,
        subjects: subjectTargets.map((s) => s.name),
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
