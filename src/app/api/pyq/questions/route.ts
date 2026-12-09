// ===== [SECTION: API / pyq_questions] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const chapterId = searchParams.get("chapterId");
  if (!chapterId) {
    return NextResponse.json({ error: "chapterId is required" }, { status: 400 });
  }

  const minYear = Number(searchParams.get("minYear") || "1970");
  const important = searchParams.get("important") === "true";
  const selected = searchParams.get("selected") === "true";
  const repeated = searchParams.get("repeated") === "true";
  const beginner = searchParams.get("beginner") === "true";
  const topicId = searchParams.get("topicId") || "";
  const difficulty = searchParams.get("difficulty") || "";
  const year = searchParams.get("year") || "";
  const shift = searchParams.get("shift") || "";
  const status = searchParams.get("status") || ""; // "unattempted" | "incorrect"

  // Fetch user's bookmarks and attempts for DB-side ID filtering when requested
  const [{ data: bookmarkRows }, { data: attemptRows }] = await Promise.all([
    supabase
      .from("bookmarks")
      .select("question_id, list_type")
      .eq("user_id", user.id),
    supabase
      .from("question_attempts")
      .select("question_id, is_correct, selected_answer, attempted_at")
      .eq("user_id", user.id)
      .order("attempted_at", { ascending: false }),
  ]);

  const selectedIds = new Set(
    (bookmarkRows ?? []).filter((b) => b.list_type === "selected").map((b) => b.question_id)
  );
  const importantUserIds = new Set(
    (bookmarkRows ?? []).filter((b) => b.list_type === "important").map((b) => b.question_id)
  );

  // Keep latest attempt per question
  const latestAttemptMap = new Map<string, { is_correct: boolean; selected_answer: unknown }>();
  for (const att of attemptRows ?? []) {
    if (!latestAttemptMap.has(att.question_id)) {
      latestAttemptMap.set(att.question_id, {
        is_correct: att.is_correct,
        selected_answer: att.selected_answer,
      });
    }
  }

  // Build combinable PostgreSQL query
  let query = supabase
    .from("questions")
    .select("*, topics(name)")
    .eq("chapter_id", chapterId)
    .gte("year", minYear)
    .order("year", { ascending: false })
    .order("created_at", { ascending: true });

  if (important) query = query.eq("is_important", true);
  if (repeated) query = query.eq("is_repeated", true);
  if (beginner) query = query.eq("is_beginner", true);
  if (topicId) query = query.eq("topic_id", topicId);
  if (difficulty) query = query.eq("difficulty", difficulty);
  if (year) query = query.eq("year", Number(year));
  if (shift) query = query.eq("shift", shift);

  if (selected) {
    const ids = Array.from(selectedIds);
    if (ids.length === 0) return NextResponse.json({ questions: [] });
    query = query.in("id", ids);
  }

  if (status === "incorrect") {
    const wrongIds = Array.from(latestAttemptMap.entries())
      .filter(([, v]) => !v.is_correct)
      .map(([id]) => id);
    if (wrongIds.length === 0) return NextResponse.json({ questions: [] });
    query = query.in("id", wrongIds);
  } else if (status === "unattempted") {
    const attemptedIds = Array.from(latestAttemptMap.keys());
    if (attemptedIds.length > 0) {
      query = query.not("id", "in", `(${attemptedIds.join(",")})`);
    }
  }

  const { data: rows, error } = await query.limit(150);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const enriched = (rows ?? []).map((q) => {
    const rawTopic = q.topics as { name?: string } | null;
    return {
      ...q,
      topicName: rawTopic?.name ?? null,
      userAttempt: latestAttemptMap.get(q.id) ?? null,
      isBookmarkedSelected: selectedIds.has(q.id),
      isMarkedImportant: q.is_important || importantUserIds.has(q.id),
    };
  });

  return NextResponse.json({ questions: enriched });
}
// ===== [END SECTION] =====