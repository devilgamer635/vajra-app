// ===== [SECTION: API / mock_generate] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { MOCK_EXAM_PATTERNS } from "@/config/mock.config";
import { generateProceduralQuestions } from "@/lib/mock/proceduralEngine";
import {
  isValidMockQuestion,
  normalizeCanonicalStem,
  sanitizeMockQuestionItem,
} from "@/lib/mock/questionQualityGuard";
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
  fromYear?: number;
  toYear?: number;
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
  "english-aptitude": "English & Aptitude",
  "english-lr": "English & Logical Reasoning",
};

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normChapKey(s: string | null | undefined): string {
  return String(s ?? "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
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

    const maxAllowedQuestions = Math.max(180, pattern.defaultQuestionCount);
    const questionCount = Math.min(Math.max(Number(body.questionCount) || 15, 5), maxAllowedQuestions);
    const autoDuration = Math.max(
      15,
      Math.round((questionCount / Math.max(1, pattern.defaultQuestionCount)) * pattern.defaultDurationMin)
    );
    const durationMinutes = Math.min(
      Math.max(Number(body.durationMinutes) || autoDuration, 5),
      240
    );
    const difficulty = body.difficulty || "all";
    // Strictly obey the toggle: only include DB PYQs when explicitly true
    const includePyqs = body.includePyqs === true;
    const fromYear = Number(body.fromYear) > 1990 ? Number(body.fromYear) : null;
    const toYear = Number(body.toYear) > 1990 ? Number(body.toYear) : null;

    const [{ data: dbExam }, { data: fallbackExam }] = await Promise.all([
      admin.from("exams").select("id, slug, name").eq("slug", examSlug).maybeSingle(),
      admin.from("exams").select("id, slug, name").eq("slug", "jee-main").maybeSingle(),
    ]);

    const examName = dbExam?.name ?? pattern.label;
    const storageExamId = dbExam?.id ?? fallbackExam?.id ?? null;

    const [{ data: primarySubjects }, { data: allMatchingSubjects }] = await Promise.all([
      storageExamId
        ? admin
            .from("subjects")
            .select("id, slug, name")
            .eq("exam_id", storageExamId)
            .in("slug", selectedSubjectSlugs)
        : Promise.resolve({ data: [] }),
      admin
        .from("subjects")
        .select("id, slug, name, exam_id")
        .in("slug", selectedSubjectSlugs),
    ]);

    const dbSubjectBySlug = new Map<string, { id: string; slug: string; name: string }>();
    for (const s of primarySubjects ?? []) {
      dbSubjectBySlug.set(s.slug, s);
    }

    const allSubjectIdsBySlug = new Map<string, string[]>();
    for (const s of allMatchingSubjects ?? []) {
      const list = allSubjectIdsBySlug.get(s.slug) ?? [];
      list.push(s.id);
      allSubjectIdsBySlug.set(s.slug, list);
    }

    const allMatchedSubjectIds = Array.from(
      new Set((allMatchingSubjects ?? []).map((s) => s.id))
    );

    const { data: allChapters } =
      allMatchedSubjectIds.length > 0
        ? await admin
            .from("chapters")
            .select("id, slug, name, subject_id")
            .in("subject_id", allMatchedSubjectIds)
        : { data: [] };

    const chapterList = allChapters ?? [];
    const chapterNameById = new Map<string, string>(
      chapterList.map((c) => [c.id, c.name])
    );

    const requestedChapterSlugs =
      Array.isArray(body.chapterSlugs) && body.chapterSlugs.length > 0
        ? new Set(body.chapterSlugs.map((s) => String(s).trim().toLowerCase()))
        : null;

    const requestedChapterNamesNormalized = new Set<string>();
    const selectedChapterNames: string[] = [];

    if (requestedChapterSlugs) {
      for (const slug of requestedChapterSlugs) {
        const matched = chapterList.find((c) => c.slug.toLowerCase() === slug);
        const label = matched?.name ?? slug.replace(/-/g, " ");
        if (!selectedChapterNames.includes(label)) selectedChapterNames.push(label);
        requestedChapterNamesNormalized.add(normChapKey(label));
        requestedChapterNamesNormalized.add(normChapKey(slug));
      }
    }

    // If chapters are explicitly chosen, restrict subjects ONLY to subjects that own those chapters (when identifiable)
    let effectiveSubjectSlugs = selectedSubjectSlugs;
    if (requestedChapterSlugs) {
      const subjectsWithChosenChapters = selectedSubjectSlugs.filter((slug) => {
        const subIds = new Set(allSubjectIdsBySlug.get(slug) ?? []);
        return chapterList.some(
          (c) =>
            subIds.has(c.subject_id) &&
            (requestedChapterSlugs.has(c.slug.toLowerCase()) ||
              requestedChapterNamesNormalized.has(normChapKey(c.name)))
        );
      });
      if (subjectsWithChosenChapters.length > 0) {
        effectiveSubjectSlugs = subjectsWithChosenChapters;
      }
    }

    const baseQuota = Math.floor(questionCount / effectiveSubjectSlugs.length);
    const remainderQuota = questionCount % effectiveSubjectSlugs.length;
    const subjectTargets = effectiveSubjectSlugs.map((slug, idx) => ({
      slug,
      name:
        dbSubjectBySlug.get(slug)?.name ??
        pattern.availableSubjects.find((s) => s.slug === slug)?.label ??
        SUBJECT_LABELS[slug] ??
        slug,
      dbSubjectId: dbSubjectBySlug.get(slug)?.id ?? null,
      target: baseQuota + (idx < remainderQuota ? 1 : 0),
    }));

    const formattedQuestions: MockQuestionItem[] = [];
    const seenIds = new Set<string>();
    try {
      const { data: seenRows } = await admin
        .from("user_seen_questions")
        .select("question_id")
        .eq("user_id", user.id)
        .eq("exam_slug", examSlug)
        .order("seen_at", { ascending: false })
        .limit(1500);
      for (const r of seenRows ?? []) {
        if (r?.question_id) seenIds.add(String(r.question_id));
      }
    } catch {
      // non-fatal
    }

    const usedIds = new Set<string>();
    const newlyPickedDbIds = new Set<string>();
    const usedStems = new Set<string>();
    let localGeneratedCount = 0;

    const prioritizeUnseen = <T extends { id: string }>(arr: T[]): T[] => {
      const unseen = shuffleArray(arr.filter((item) => !seenIds.has(item.id)));
      const seen = shuffleArray(arr.filter((item) => seenIds.has(item.id)));
      return [...unseen, ...seen];
    };

    const toMockItem = (q: RawDbQuestion, subSlug: string, subName: string): MockQuestionItem => ({
      id: q.id,
      subject_slug: subSlug,
      subject_name: subName,
      chapter_name: chapterNameById.get(q.chapter_id) ?? "Core Concept",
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

    const tryPushDbQuestion = (q: RawDbQuestion, subSlug: string, subName: string): boolean => {
      if (usedIds.has(q.id)) return false;
      if (!isValidMockQuestion(q)) return false;
      if (fromYear && q.year && q.year < fromYear) return false;
      if (toYear && q.year && q.year > toYear) return false;
      const stemKey = normalizeCanonicalStem(q.question_latex);
      if (stemKey.length >= 16 && usedStems.has(stemKey)) return false;

      formattedQuestions.push(sanitizeMockQuestionItem(toMockItem(q, subSlug, subName)));
      usedIds.add(q.id);
      newlyPickedDbIds.add(q.id);
      if (stemKey.length >= 16) usedStems.add(stemKey);
      return true;
    };

    const qSelect =
      "id, subject_id, chapter_id, question_type, question_latex, question_image_url, options, correct_answer, solution_latex, hint_latex, difficulty, year, shift";

    for (const sub of subjectTargets) {
      let pickedForSub = 0;

      const primarySubChapters = chapterList.filter((c) => c.subject_id === sub.dbSubjectId);
      const crossSubIds = allSubjectIdsBySlug.get(sub.slug) ?? [];
      const crossSubIdSet = new Set(crossSubIds);
      const allSubChapters = chapterList.filter((c) => crossSubIdSet.has(c.subject_id));

      const matchedPrimaryChapters = requestedChapterSlugs
        ? primarySubChapters.filter(
            (c) =>
              requestedChapterSlugs.has(c.slug.toLowerCase()) ||
              requestedChapterNamesNormalized.has(normChapKey(c.name))
          )
        : primarySubChapters;

      const matchedCrossChapters = requestedChapterSlugs
        ? allSubChapters.filter(
            (c) =>
              requestedChapterSlugs.has(c.slug.toLowerCase()) ||
              requestedChapterNamesNormalized.has(normChapKey(c.name))
          )
        : allSubChapters;

      const primaryChapterIds = matchedPrimaryChapters.map((c) => c.id);
      const crossChapterIds = matchedCrossChapters.map((c) => c.id);
      const subChapterNames = requestedChapterSlugs
        ? Array.from(
            new Set([
              ...matchedCrossChapters.map((c) => c.name),
              ...(matchedCrossChapters.length === 0 ? selectedChapterNames : []),
            ])
          )
        : [];

      if (includePyqs) {
        // Tier 1: Exact Exam + Subject + Exact Chapter(s) + Difficulty
        if (sub.dbSubjectId && (!requestedChapterSlugs || primaryChapterIds.length > 0)) {
          let tier1 = admin
            .from("questions")
            .select(qSelect)
            .eq("subject_id", sub.dbSubjectId)
            .limit(400);
          if (dbExam) tier1 = tier1.eq("exam_id", dbExam.id);
          if (requestedChapterSlugs) tier1 = tier1.in("chapter_id", primaryChapterIds);
          if (difficulty !== "all") tier1 = tier1.eq("difficulty", difficulty);

          const { data: t1Data } = await tier1;
          for (const q of prioritizeUnseen((t1Data ?? []) as RawDbQuestion[])) {
            if (pickedForSub >= sub.target) break;
            if (tryPushDbQuestion(q, sub.slug, sub.name)) pickedForSub++;
          }
        }

        // Tier 2: Widen ONLY difficulty (NEVER drop chapter filter!) within same exam + subject
        if (
          pickedForSub < sub.target &&
          difficulty !== "all" &&
          sub.dbSubjectId &&
          (!requestedChapterSlugs || primaryChapterIds.length > 0)
        ) {
          let tier2 = admin
            .from("questions")
            .select(qSelect)
            .eq("subject_id", sub.dbSubjectId)
            .limit(400);
          if (dbExam) tier2 = tier2.eq("exam_id", dbExam.id);
          if (requestedChapterSlugs) tier2 = tier2.in("chapter_id", primaryChapterIds);

          const { data: t2Data } = await tier2;
          for (const q of prioritizeUnseen((t2Data ?? []) as RawDbQuestion[])) {
            if (pickedForSub >= sub.target) break;
            if (tryPushDbQuestion(q, sub.slug, sub.name)) pickedForSub++;
          }
        }

        // Tier 3: Cross-exam PYQ pool ? STILL strictly locked to selected chapters when requested
        if (
          pickedForSub < sub.target &&
          crossSubIds.length > 0 &&
          (!requestedChapterSlugs || crossChapterIds.length > 0)
        ) {
          let tier3 = admin
            .from("questions")
            .select(qSelect)
            .in("subject_id", crossSubIds)
            .limit(400);
          if (requestedChapterSlugs) tier3 = tier3.in("chapter_id", crossChapterIds);

          const { data: t3Data } = await tier3;
          for (const q of prioritizeUnseen((t3Data ?? []) as RawDbQuestion[])) {
            if (pickedForSub >= sub.target) break;
            if (tryPushDbQuestion(q, sub.slug, sub.name)) pickedForSub++;
          }
        }
      }

      // Tier 4: Strict chapter-matched parametric engine (zero duplicates, zero wrong-chapter leakage)
      const deficit = Math.max(0, sub.target - pickedForSub);
      if (deficit > 0) {
        const localQs = generateProceduralQuestions({
          subjectSlug: sub.slug,
          subjectName: sub.name,
          chapterNames: subChapterNames,
          count: deficit,
          difficulty,
          excludeStems: usedStems,
        });
        for (const lq of localQs) {
          if (!isValidMockQuestion(lq)) continue;
          const stemKey = normalizeCanonicalStem(lq.question_latex);
          if (stemKey.length >= 16 && usedStems.has(stemKey)) continue;
          formattedQuestions.push(sanitizeMockQuestionItem(lq));
          if (stemKey.length >= 16) usedStems.add(stemKey);
          localGeneratedCount++;
          pickedForSub++;
        }
      }
    }

    if (formattedQuestions.length === 0) {
      return NextResponse.json(
        {
          error: requestedChapterSlugs
            ? `Not enough verified questions found exclusively for the selected chapter(s) (${selectedChapterNames.join(", ")}). Try enabling Official PYQs or selecting an additional chapter.`
            : `Could not assemble verified questions for ${examName}.`,
        },
        { status: 400 }
      );
    }

    const testTitle =
      body.title?.trim() ||
      (selectedChapterNames.length === 1
        ? `${examName} ? ${selectedChapterNames[0]} (${formattedQuestions.length} Qs)`
        : `${examName} ${includePyqs ? "PYQ + Smart" : "Fresh"} Mock (${formattedQuestions.length} Qs)`);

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

    if (newlyPickedDbIds.size > 0) {
      try {
        const nowIso = new Date().toISOString();
        const rows = Array.from(newlyPickedDbIds).map((qid) => ({
          user_id: user.id,
          exam_slug: examSlug,
          question_id: qid,
          seen_at: nowIso,
        }));
        await admin
          .from("user_seen_questions")
          .upsert(rows, { onConflict: "user_id,exam_slug,question_id" });
      } catch {
        // non-fatal
      }
    }

    return NextResponse.json({
      testId: session.id,
      harvestedCount: 0,
      localGeneratedCount,
      engine: "virtus-strict-v2",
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
