import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET(req: NextRequest) {
  try {
    const admin = createAdminClient();
    const chapterSlug = (req.nextUrl.searchParams.get("chapterSlug") || "").trim().toLowerCase();
    const chapterIdParam = (req.nextUrl.searchParams.get("chapterId") || "").trim();

    // Load JEE Main exam + subjects + all chapters for universal switcher
    const { data: jeeExam } = await admin
      .from("exams")
      .select("id, slug, name")
      .eq("slug", "jee-main")
      .maybeSingle();

    if (!jeeExam) {
      return NextResponse.json({ error: "JEE Main exam not found" }, { status: 404 });
    }

    const { data: subjects } = await admin
      .from("subjects")
      .select("id, slug, name")
      .eq("exam_id", jeeExam.id)
      .order("name", { ascending: true });

    const subjectList = subjects || [];
    const subjectIds = subjectList.map((s) => s.id);
    const subjectById = new Map(subjectList.map((s) => [s.id, s]));

    const { data: chapters } = await admin
      .from("chapters")
      .select("id, subject_id, slug, name, class_level, weightage_percent")
      .in("subject_id", subjectIds)
      .order("name", { ascending: true });

    const chapterList = (chapters || []).map((c) => {
      const sub = subjectById.get(c.subject_id);
      return {
        id: c.id,
        slug: c.slug,
        name: c.name,
        subject_id: c.subject_id,
        subject_slug: sub?.slug || "physics",
        subject_name: sub?.name || "Physics",
        class_level: c.class_level || "12th",
        weightage_percent: Number(c.weightage_percent || 3.5),
      };
    });

    if (chapterList.length === 0) {
      return NextResponse.json({ error: "No chapters available" }, { status: 404 });
    }

    // Select requested chapter (default to Vector Algebra if present, otherwise first chapter)
    const activeChapter =
      (chapterIdParam && chapterList.find((c) => c.id === chapterIdParam)) ||
      (chapterSlug && chapterList.find((c) => c.slug.toLowerCase() === chapterSlug)) ||
      chapterList.find((c) => c.slug === "vector-algebra") ||
      chapterList[0];

    const [topicsRes, flashcardsRes, mindMapRes, questionsRes] = await Promise.all([
      admin
        .from("topics")
        .select("id, slug, name")
        .eq("chapter_id", activeChapter.id)
        .order("name", { ascending: true }),
      admin
        .from("flashcards")
        .select("id, card_order, heading, topic, front_content, back_content, formulas, key_points, common_trap, is_important, is_repeated, star_rating")
        .eq("chapter_id", activeChapter.id)
        .order("card_order", { ascending: true }),
      admin
        .from("mind_maps")
        .select("id, title, nodes, edges")
        .eq("chapter_id", activeChapter.id)
        .maybeSingle(),
      admin
        .from("questions")
        .select("id, topic_id, year, difficulty, question_type, is_important, is_repeated")
        .eq("chapter_id", activeChapter.id)
        .limit(500),
    ]);

    const topics = topicsRes.data || [];
    const flashcards = flashcardsRes.data || [];
    const mindMap = mindMapRes.data || null;
    const questions = questionsRes.data || [];

    // Compute live chapter analytics from real uploaded PYQs
    const byYearMap: Record<string, number> = {};
    const byTopicMap: Record<string, number> = {};
    let easy = 0;
    let medium = 0;
    let hard = 0;
    let mcq = 0;
    let numerical = 0;

    for (const q of questions) {
      const yr = String(q.year || "2026");
      byYearMap[yr] = (byYearMap[yr] || 0) + 1;
      if (q.topic_id) byTopicMap[q.topic_id] = (byTopicMap[q.topic_id] || 0) + 1;
      const d = String(q.difficulty || "medium").toLowerCase();
      if (d === "easy") easy++;
      else if (d === "hard") hard++;
      else medium++;
      if (q.question_type === "numerical") numerical++;
      else mcq++;
    }

    const yearlyTrend = Object.entries(byYearMap)
      .map(([year, count]) => ({ year, count }))
      .sort((a, b) => Number(a.year) - Number(b.year));

    const topicBreakdown = topics.map((t) => ({
      id: t.id,
      slug: t.slug,
      name: t.name,
      pyqCount: byTopicMap[t.id] || 0,
    }));

    return NextResponse.json({
      chapters: chapterList,
      activeChapter,
      topics: topicBreakdown,
      flashcards,
      mindMap,
      analytics: {
        totalPyqs: questions.length,
        easy,
        medium,
        hard,
        mcq,
        numerical,
        yearlyTrend,
      },
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message || "Failed to load mastery hub" }, { status: 500 });
  }
}
