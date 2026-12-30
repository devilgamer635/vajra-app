import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(req: NextRequest) {
  try {
    const admin = createAdminClient();
    const sp = req.nextUrl.searchParams;
    const exam = sp.get("exam") || "jee-main";
    const subject = sp.get("subject") || "all";
    const year = sp.get("year") || "all";
    const shift = sp.get("shift") || "all";
    const chapter = sp.get("chapter") || "all";
    const topic = sp.get("topic") || "all";
    const difficulty = sp.get("difficulty") || "all";
    const qType = sp.get("type") || "all";
    const search = (sp.get("q") || "").trim();
    const limit = Math.min(100, Math.max(10, Number(sp.get("limit")) || 40));

    let query = admin
      .from("pyq_questions")
      .select("*")
      .eq("exam_slug", exam)
      .order("year", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(limit);

    if (subject !== "all") query = query.eq("subject", subject);
    if (year !== "all" && /^\d{4}$/.test(year)) query = query.eq("year", Number(year));
    if (shift !== "all") query = query.eq("shift", shift);
    if (chapter !== "all") query = query.eq("chapter_slug", chapter);
    if (topic !== "all") query = query.eq("topic", topic);
    if (difficulty !== "all") query = query.eq("difficulty", difficulty);
    if (qType !== "all") query = query.eq("question_type", qType);
    if (search) {
      query = query.or(
        `question_latex.ilike.%${search}%,chapter_title.ilike.%${search}%,topic.ilike.%${search}%`
      );
    }

    const [{ data: questions, error }, { data: metaRows }] = await Promise.all([
      query,
      admin
        .from("pyq_questions")
        .select("year, shift, subject, chapter_slug, chapter_title, topic")
        .eq("exam_slug", exam)
        .limit(2000),
    ]);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const years = Array.from(new Set((metaRows ?? []).map((r) => Number(r.year)))).sort((a, b) => b - a);
    const shifts = Array.from(new Set((metaRows ?? []).map((r) => String(r.shift)))).sort();
    const topics = Array.from(new Set((metaRows ?? []).map((r) => String(r.topic)))).sort();
    const chapterMap = new Map<string, { slug: string; title: string; subject: string }>();
    for (const r of metaRows ?? []) {
      if (!chapterMap.has(r.chapter_slug)) {
        chapterMap.set(r.chapter_slug, {
          slug: String(r.chapter_slug),
          title: String(r.chapter_title),
          subject: String(r.subject),
        });
      }
    }

    // Load user attempts if signed in
    const attempts: Record<string, { selected_answer: string; is_correct: boolean }> = {};
    try {
      const supabase = await createClient();
      const { data: auth } = await supabase.auth.getUser();
      if (auth.user && (questions ?? []).length > 0) {
        const ids = (questions ?? []).map((q) => q.id);
        const { data: attRows } = await admin
          .from("user_pyq_attempts")
          .select("question_id, selected_answer, is_correct")
          .eq("user_id", auth.user.id)
          .in("question_id", ids);
        for (const a of attRows ?? []) {
          attempts[String(a.question_id)] = {
            selected_answer: String(a.selected_answer),
            is_correct: Boolean(a.is_correct),
          };
        }
      }
    } catch {
      // non-fatal
    }

    return NextResponse.json({
      questions: questions ?? [],
      totalCount: (metaRows ?? []).length,
      facets: {
        years,
        shifts,
        topics,
        chapters: Array.from(chapterMap.values()),
      },
      attempts,
    });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Failed to fetch PYQs" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const questionId = String(body?.questionId || "").trim();
    const selectedAnswer = String(body?.selectedAnswer || "").trim().toUpperCase();
    const timeSpentSec = Math.max(0, Math.round(Number(body?.timeSpentSec) || 0));

    if (!questionId || !selectedAnswer) {
      return NextResponse.json({ error: "Missing questionId or selectedAnswer" }, { status: 400 });
    }

    const admin = createAdminClient();
    const { data: q, error: qErr } = await admin
      .from("pyq_questions")
      .select("id, chapter_slug, subject, correct_answer, question_type")
      .eq("id", questionId)
      .single();

    if (qErr || !q) {
      return NextResponse.json({ error: "Question not found" }, { status: 404 });
    }

    const expected = String(q.correct_answer).trim().toUpperCase();
    let isCorrect = selectedAnswer === expected;
    if (!isCorrect && q.question_type === "numerical") {
      const aNum = Number(selectedAnswer);
      const eNum = Number(expected);
      if (!Number.isNaN(aNum) && !Number.isNaN(eNum) && Math.abs(aNum - eNum) <= 0.01) {
        isCorrect = true;
      }
    }

    await admin.from("user_pyq_attempts").upsert(
      {
        user_id: user.id,
        question_id: q.id,
        chapter_slug: q.chapter_slug,
        subject: q.subject,
        selected_answer: selectedAnswer,
        is_correct: isCorrect,
        time_spent_sec: timeSpentSec,
        attempted_at: new Date().toISOString(),
      },
      { onConflict: "user_id,question_id" }
    );

    // Sync chapter PYQ telemetry into user_study_progress
    const { data: chAtt } = await admin
      .from("user_pyq_attempts")
      .select("is_correct")
      .eq("user_id", user.id)
      .eq("chapter_slug", q.chapter_slug);

    const solvedCount = (chAtt ?? []).length;
    const correctCount = (chAtt ?? []).filter((r) => r.is_correct).length;

    await admin.from("user_study_progress").upsert(
      {
        user_id: user.id,
        chapter_slug: q.chapter_slug,
        pyq_solved_count: solvedCount,
        pyq_correct_count: correctCount,
        last_revised_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,chapter_slug" }
    );

    return NextResponse.json({
      isCorrect,
      correctAnswer: expected,
      chapterSolved: solvedCount,
      chapterCorrect: correctCount,
    });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Failed to record attempt" },
      { status: 500 }
    );
  }
}