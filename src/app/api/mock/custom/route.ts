import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sanitizeMockQuestionItem } from "@/lib/mock/questionQualityGuard";
import type {
  MockDifficulty,
  MockOptionItem,
  MockQuestionItem,
  MockQuestionType,
} from "@/types/mock.types";

async function fetchAllQuestionMeta(admin: ReturnType<typeof createAdminClient>, examId: string) {
  const all: Array<{ id: string; chapter_id: string; subject_id: string; difficulty: string | null }> = [];
  const PAGE = 1000;
  for (let from = 0; from < 25000; from += PAGE) {
    const { data, error } = await admin
      .from("questions")
      .select("id, chapter_id, subject_id, difficulty")
      .eq("exam_id", examId)
      .range(from, from + PAGE - 1);
    if (error || !data || data.length === 0) break;
    all.push(...data);
    if (data.length < PAGE) break;
  }
  return all;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export async function GET(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const examSlug = (req.nextUrl.searchParams.get("examSlug") || "jee-main").trim().toLowerCase();
    const admin = createAdminClient();

    const { data: exam } = await admin
      .from("exams")
      .select("id, slug, name")
      .eq("slug", examSlug)
      .maybeSingle();

    if (!exam) {
      return NextResponse.json({ exam: null, chapters: [], totalQuestions: 0 });
    }

    const [{ data: subjects }, { data: chapters }, qMeta] = await Promise.all([
      admin.from("subjects").select("id, slug, name").eq("exam_id", exam.id),
      admin.from("chapters").select("id, subject_id, name, class_level").order("name", { ascending: true }),
      fetchAllQuestionMeta(admin, exam.id),
    ]);

    const subById = new Map((subjects ?? []).map((s) => [s.id, s]));
    const countByChap = new Map<string, { total: number; easy: number; medium: number; hard: number }>();

    for (const q of qMeta) {
      if (!q.chapter_id) continue;
      const cur = countByChap.get(q.chapter_id) ?? { total: 0, easy: 0, medium: 0, hard: 0 };
      cur.total++;
      const d = (q.difficulty || "medium").toLowerCase();
      if (d === "easy") cur.easy++;
      else if (d === "hard") cur.hard++;
      else cur.medium++;
      countByChap.set(q.chapter_id, cur);
    }

    const chapterList = (chapters ?? [])
      .filter((c) => subById.has(c.subject_id))
      .map((c) => {
        const sub = subById.get(c.subject_id)!;
        const cnt = countByChap.get(c.id) ?? { total: 0, easy: 0, medium: 0, hard: 0 };
        return {
          id: c.id,
          name: c.name,
          classLevel: c.class_level || "12th",
          subjectSlug: (sub.slug || "physics").toLowerCase(),
          subjectName: sub.name || "Physics",
          questionCount: cnt.total,
          easyCount: cnt.easy,
          mediumCount: cnt.medium,
          hardCount: cnt.hard,
        };
      })
      .sort((a, b) => b.questionCount - a.questionCount || a.name.localeCompare(b.name));

    return NextResponse.json({
      exam,
      totalQuestions: qMeta.length,
      chapters: chapterList,
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = (await req.json()) as {
      examSlug?: string;
      chapterIds?: string[];
      difficulty?: "all" | "easy" | "medium" | "hard";
      count?: number;
      positiveMarks?: number;
      negativeMarks?: number;
      durationMinutes?: number;
      mode?: "cbt" | "worksheet";
      title?: string;
    };

    const examSlug = String(body.examSlug || "jee-main").trim().toLowerCase();
    const chapterIds = Array.isArray(body.chapterIds)
      ? body.chapterIds.filter((id) => typeof id === "string" && id.length > 0).slice(0, 20)
      : [];
    if (chapterIds.length === 0) {
      return NextResponse.json({ error: "Select at least one chapter." }, { status: 400 });
    }

    const count = Math.max(5, Math.min(45, Math.round(Number(body.count || 20))));
    const positiveMarks = Math.max(1, Math.min(10, Number(body.positiveMarks ?? 4)));
    const negativeMarks = Math.max(0, Math.min(4, Number(body.negativeMarks ?? 1)));
    const durationMinutes = Math.max(10, Math.min(180, Math.round(Number(body.durationMinutes || count * 2.2))));
    const mode = body.mode === "worksheet" ? "worksheet" : "cbt";
    const diff = body.difficulty && body.difficulty !== "all" ? body.difficulty : null;

    const admin = createAdminClient();
    const { data: exam } = await admin
      .from("exams")
      .select("id, slug, name")
      .eq("slug", examSlug)
      .maybeSingle();

    if (!exam) {
      return NextResponse.json({ error: "Exam not found." }, { status: 404 });
    }

    const [{ data: subjects }, { data: chapters }] = await Promise.all([
      admin.from("subjects").select("id, slug, name").eq("exam_id", exam.id),
      admin.from("chapters").select("id, name").in("id", chapterIds),
    ]);

    let qQuery = admin
      .from("questions")
      .select(
        "id, subject_id, chapter_id, question_type, question_latex, question_image_url, options, correct_answer, solution_latex, hint_latex, difficulty, year, shift"
      )
      .eq("exam_id", exam.id)
      .in("chapter_id", chapterIds)
      .limit(500);

    if (diff) {
      qQuery = qQuery.eq("difficulty", diff);
    }

    const { data: qRows, error: qErr } = await qQuery;
    if (qErr) {
      return NextResponse.json({ error: qErr.message }, { status: 500 });
    }

    const subById = new Map((subjects ?? []).map((s) => [s.id, s]));
    const chapById = new Map((chapters ?? []).map((c) => [c.id, c.name]));

    const formatted: MockQuestionItem[] = shuffleArray(qRows ?? [])
      .slice(0, count)
      .map((q) => {
        const sub = subById.get(q.subject_id);
        const item: MockQuestionItem = {
          id: q.id,
          subject_slug: sub?.slug || "physics",
          subject_name: sub?.name || "Physics",
          chapter_name: chapById.get(q.chapter_id) || "Chapter",
          question_type: (q.question_type as MockQuestionType) || "mcq",
          question_latex: q.question_latex || "",
          question_image_url: q.question_image_url || null,
          options: Array.isArray(q.options) ? (q.options as MockOptionItem[]) : [],
          correct_answer: (q.correct_answer as MockQuestionItem["correct_answer"]) || { value: "A" },
          solution_latex: q.solution_latex || "Review derivation steps.",
          hint_latex: q.hint_latex || "Identify the governing concept first.",
          difficulty: (q.difficulty as MockDifficulty) || "medium",
          year: Number(q.year || 2026),
          shift: q.shift || null,
        };
        return sanitizeMockQuestionItem(item);
      });

    if (formatted.length === 0) {
      return NextResponse.json(
        { error: "No PYQs matched your selected chapters and difficulty. Try selecting 'All Difficulties' or more chapters." },
        { status: 404 }
      );
    }

    const chapNames = (chapters ?? []).map((c) => c.name);
    const defaultTitle =
      chapNames.length <= 2
        ? `Custom Test: ${chapNames.join(" + ")}`
        : `Custom Test: ${chapNames.slice(0, 2).join(", ")} +${chapNames.length - 2} more`;
    const finalTitle = (body.title || "").trim() || defaultTitle;

    if (mode === "worksheet") {
      return NextResponse.json({
        mode: "worksheet",
        title: finalTitle,
        examName: exam.name,
        positiveMarks,
        negativeMarks,
        durationMinutes,
        chapters: chapNames,
        questions: formatted,
      });
    }

    const { data: session, error: insErr } = await admin
      .from("mock_sessions")
      .insert({
        user_id: user.id,
        exam_slug: exam.slug,
        exam_name: exam.name,
        title: `${finalTitle} (${formatted.length} Qs)`,
        duration_minutes: durationMinutes,
        positive_marks: positiveMarks,
        negative_marks: negativeMarks,
        questions: formatted,
        responses: {},
        status: "in_progress",
      })
      .select("id")
      .single();

    if (insErr || !session) {
      return NextResponse.json(
        { error: insErr?.message || "Failed to create custom CBT session." },
        { status: 500 }
      );
    }

    return NextResponse.json({
      mode: "cbt",
      testId: session.id,
      title: finalTitle,
      questionCount: formatted.length,
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
