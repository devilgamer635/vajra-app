// ===== [SECTION: API / mock_generate] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { MOCK_EXAM_PATTERNS } from "@/config/mock.config";
import { generateWithFailover } from "@/lib/ai/providerPool";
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

interface GeneratedCandidate {
  chapter_name: string;
  question_type: MockQuestionType;
  question_latex: string;
  options: MockOptionItem[];
  correct_answer: MockQuestionItem["correct_answer"];
  solution_latex: string;
  hint_latex: string;
  difficulty: MockDifficulty;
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
  cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();

  // Extract first JSON array if wrapped in prose or object
  const firstBracket = cleaned.indexOf("[");
  const lastBracket = cleaned.lastIndexOf("]");
  if (firstBracket !== -1 && lastBracket > firstBracket) {
    cleaned = cleaned.slice(firstBracket, lastBracket + 1);
  }

  try {
    const parsed = JSON.parse(cleaned);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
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
  examName: string;
  subjectSlug: string;
  subjectName: string;
  chapterNames: string[];
  count: number;
  difficulty: "all" | MockDifficulty;
}): Promise<GeneratedCandidate[]> {
  const isNonPcm =
    params.subjectSlug === "english-lr" ||
    params.subjectSlug === "english-aptitude";

  const diffLabel =
    params.difficulty === "all"
      ? "authentic entrance exam mixed difficulty (easy, medium, hard)"
      : params.difficulty;

  const topicInstruction = isNonPcm
    ? `Cover realistic ${params.examName} ${params.subjectName} topics (grammar, vocabulary, reading comprehension, syllogisms, series, quantitative aptitude). Use single-choice MCQ ("mcq") with 4 options.`
    : `Strictly cover these chapters: ${
        params.chapterNames.length > 0
          ? params.chapterNames.join(", ")
          : "Core syllabus chapters"
      }. Use mostly single-choice MCQ ("mcq") with 4 distinct options and optionally numerical value ("numerical") questions.`;

  const prompt = `Generate ${params.count} original, exam-grade ${params.examName} practice questions strictly for ${params.subjectName}.
${topicInstruction}
Difficulty: ${diffLabel}.
Rules:
1. Escape all LaTeX backslashes properly for JSON (e.g. "\\\\frac{1}{2}", "\\\\theta", "\\\\vec{F}").
2. Every MCQ must have 4 options with keys "A", "B", "C", "D" and unambiguous step-by-step solution_latex.
3. Return ONLY a raw JSON array of objects with exact fields:
- chapter_name: string
- question_type: "mcq" | "numerical"
- question_latex: string
- options: array of { "key": "A"|"B"|"C"|"D", "text": string } (empty [] if numerical)
- correct_answer: { "value": "A" } for mcq, or { "numeric": 12, "tolerance": 0.01 } for numerical
- solution_latex: string
- hint_latex: string
- difficulty: "easy" | "medium" | "hard"`;

  const rawText = await generateWithFailover({
    prompt,
    jsonMode: true,
    maxTokens: 4096,
  });

  const parsed = safeParseAiJson(rawText);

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
          item.chapter_name ??
            (params.chapterNames[0] || (isNonPcm ? params.subjectName : "General"))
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
}): Promise<GeneratedCandidate[]> {
  if (params.count <= 0) return [];

  try {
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

    const admin = createAdminClient();
    const body = (await request.json()) as GenerateMockBody;
    const examSlug = (body.examSlug || "jee-main").trim().toLowerCase();
    const pattern = MOCK_EXAM_PATTERNS[examSlug] ?? MOCK_EXAM_PATTERNS["jee-main"];

    const allowedPatternSlugs = new Set(pattern.availableSubjects.map((s) => s.slug));
    const rawRequested =
      Array.isArray(body.subjectSlugs) && body.subjectSlugs.length > 0
        ? body.subjectSlugs.map((s) => String(s).trim().toLowerCase())
        : pattern.availableSubjects.map((s) => s.slug);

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

    // Look up exam in DB (fallback to jee-main exam_id for harvesting if new exam slug isn't seeded in exams table yet)
    const [{ data: dbExam }, { data: fallbackExam }] = await Promise.all([
      admin.from("exams").select("id, slug, name").eq("slug", examSlug).maybeSingle(),
      admin.from("exams").select("id, slug, name").eq("slug", "jee-main").maybeSingle(),
    ]);

    const examName = dbExam?.name ?? pattern.label;
    const storageExamId = dbExam?.id ?? fallbackExam?.id ?? null;

    // Fetch matching subjects for storageExamId
    const dbSubjectBySlug = new Map<string, { id: string; slug: string; name: string }>();
    if (storageExamId) {
      const { data: dbSubjects } = await admin
        .from("subjects")
        .select("id, slug, name")
        .eq("exam_id", storageExamId)
        .in("slug", selectedSubjectSlugs);

      for (const s of dbSubjects ?? []) {
        dbSubjectBySlug.set(s.slug, s);
      }
    }

    const matchedSubjectIds = Array.from(dbSubjectBySlug.values()).map((s) => s.id);
    const { data: chapters } =
      matchedSubjectIds.length > 0
        ? await admin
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

    // 1. Query DB PER SUBJECT first (official PYQs + previously harvested AI bank questions)
    const dbPoolBySlug = new Map<string, RawDbQuestion[]>();
    if (storageExamId && matchedSubjectIds.length > 0) {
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

          let query = admin
            .from("questions")
            .select(
              "id, subject_id, chapter_id, question_type, question_latex, question_image_url, options, correct_answer, solution_latex, hint_latex, difficulty, year, shift"
            )
            .eq("subject_id", sub.dbSubjectId)
            .limit(500);

          if (dbExam) {
            query = query.eq("exam_id", dbExam.id);
          }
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
    const rowsToPersist: Record<string, unknown>[] = [];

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

    // Continuous Harvest Bonus: every mock generation harvests at least 6 fresh questions across the request
    const harvestBonusPerSub = Math.max(2, Math.ceil(6 / subjectTargets.length));

    for (const sub of subjectTargets) {
      let pickedForSub = 0;
      const subPool = dbPoolBySlug.get(sub.slug) ?? [];

      // Prioritize official PYQs when includePyqs is ON; otherwise prefer AI-harvested bank first
      const orderedPool = includePyqs
        ? [
            ...subPool.filter((q) => q.shift !== "AI Harvested"),
            ...subPool.filter((q) => q.shift === "AI Harvested"),
          ]
        : [
            ...subPool.filter((q) => q.shift === "AI Harvested"),
            ...subPool.filter((q) => q.shift !== "AI Harvested"),
          ];

      for (const q of orderedPool) {
        if (pickedForSub >= sub.target) break;
        if (!usedIds.has(q.id)) {
          formattedQuestions.push(toMockItem(q, sub.slug, sub.name));
          usedIds.add(q.id);
          pickedForSub++;
        }
      }

      // Compute exact shortfall + continuous harvest bonus (+2 to +6 fresh questions per subject)
      const deficit = Math.max(0, sub.target - pickedForSub);
      const generateCount = deficit + harvestBonusPerSub;

      const subChapters = chapterList.filter((c) => c.subject_id === sub.dbSubjectId);
      const matchedSubChapters = requestedChapterSlugs
        ? subChapters.filter((c) => requestedChapterSlugs.has(c.slug))
        : subChapters;
      const subChapterNames = matchedSubChapters.map((c) => c.name);

      const aiItems = await generateFreshQuestionsWithAI({
        examName,
        subjectSlug: sub.slug,
        subjectName: sub.name,
        chapterNames: subChapterNames,
        count: generateCount,
        difficulty,
      });

      const currentYear = new Date().getFullYear();

      aiItems.forEach((item, idx) => {
        // Prepare permanent DB row so future mocks reuse it immediately
        if (storageExamId && sub.dbSubjectId && matchedSubChapters.length > 0) {
          const matchedChap =
            matchedSubChapters.find(
              (c) => c.name.toLowerCase() === item.chapter_name.toLowerCase()
            ) ?? matchedSubChapters[idx % matchedSubChapters.length];

          if (matchedChap) {
            rowsToPersist.push({
              exam_id: storageExamId,
              subject_id: sub.dbSubjectId,
              chapter_id: matchedChap.id,
              question_type: item.question_type,
              question_latex: item.question_latex,
              options: item.options,
              correct_answer: item.correct_answer,
              solution_latex: item.solution_latex || "Refer to standard derivation.",
              hint_latex: item.hint_latex || "Apply core chapter formula.",
              difficulty: item.difficulty,
              year: currentYear,
              shift: "AI Harvested",
              tags: [examSlug, "ai-harvested"],
              is_important: false,
              is_repeated: false,
              is_beginner: item.difficulty === "easy",
            });
          }
        }

        // Fill remaining user mock quota from freshly generated items
        if (pickedForSub < sub.target) {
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
            year: currentYear,
            shift: "AI Harvested",
          });
          pickedForSub++;
        }
      });
    }

    // Permanently save newly harvested questions into Supabase `questions` table
    if (rowsToPersist.length > 0) {
      await admin.from("questions").insert(rowsToPersist);
    }

    if (formattedQuestions.length === 0) {
      return NextResponse.json(
        {
          error: `Could not generate questions for ${examName} right now. Ensure GEMINI_API_KEYS, GROQ_API_KEY, or OPENROUTER_API_KEY is configured.`,
        },
        { status: 400 }
      );
    }

    const testTitle =
      body.title?.trim() ||
      `${examName} ${includePyqs ? "PYQ + Bank" : "Practice"} Mock (${formattedQuestions.length} Qs)`;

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
      harvestedCount: rowsToPersist.length,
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