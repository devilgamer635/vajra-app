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
  const status = searchParams.get("status") || "";
  const page = Math.max(1, Number(searchParams.get("page") || "1"));
  const pageSize = Math.min(50, Math.max(5, Number(searchParams.get("pageSize") || "20")));
  const indexOnly = searchParams.get("indexOnly") === "true";

  // Fetch user's bookmarks and latest attempts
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

  const latestAttemptMap = new Map<string, { is_correct: boolean; selected_answer: unknown }>();
  for (const att of attemptRows ?? []) {
    if (!latestAttemptMap.has(att.question_id)) {
      latestAttemptMap.set(att.question_id, {
        is_correct: att.is_correct,
        selected_answer: att.selected_answer,
      });
    }
  }

  // Pre-compute ID lists for user-specific filters
  let allowedIds: string[] | null = null;
  let excludedIds: string[] = [];

  if (selected) {
    allowedIds = Array.from(selectedIds);
    if (allowedIds.length === 0) {
      return NextResponse.json({ totalCount: 0, indexList: [], questions: [] });
    }
  }

  if (status === "incorrect") {
    const wrongIds = Array.from(latestAttemptMap.entries())
      .filter(([, v]) => !v.is_correct)
      .map(([id]) => id);
    if (wrongIds.length === 0) {
      return NextResponse.json({ totalCount: 0, indexList: [], questions: [] });
    }
    allowedIds = allowedIds ? allowedIds.filter((id) => wrongIds.includes(id)) : wrongIds;
    if (allowedIds.length === 0) {
      return NextResponse.json({ totalCount: 0, indexList: [], questions: [] });
    }
  } else if (status === "unattempted") {
    excludedIds = Array.from(latestAttemptMap.keys());
  }

  // Shared filter builder so count/index and paginated rows always match
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const applyFilters = (q: any) => {
    let query = q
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
    if (allowedIds) query = query.in("id", allowedIds);
    if (excludedIds.length > 0) {
      query = query.not("id", "in", `(${excludedIds.join(",")})`);
    }
    return query;
  };

  // 1. Fetch lightweight ID list on page 1 (or when requested) for the top question strip
  let indexList: { id: string; status: "correct" | "incorrect" | "unattempted" }[] = [];
  if (page === 1 || indexOnly) {
    const { data: idRows, error: idErr } = await applyFilters(
      supabase.from("questions").select("id")
    ).limit(5000);

    if (idErr) {
      return NextResponse.json({ error: idErr.message }, { status: 500 });
    }

    indexList = (idRows ?? []).map((row: { id: string }) => {
      const att = latestAttemptMap.get(row.id);
      return {
        id: row.id,
        status: !att ? "unattempted" : att.is_correct ? "correct" : "incorrect",
      };
    });
  }

  // 2. Fetch full KaTeX payload only for the active 20-question page
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  const { data: rows, error } = await applyFilters(
    supabase.from("questions").select("*, topics(name)")
  ).range(from, to);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const enriched = (rows ?? []).map((q: Record<string, unknown>) => {
    const id = q.id as string;
    const rawTopic = q.topics as { name?: string } | null;
    return {
      ...q,
      topicName: rawTopic?.name ?? null,
      userAttempt: latestAttemptMap.get(id) ?? null,
      isBookmarkedSelected: selectedIds.has(id),
      isMarkedImportant: Boolean(q.is_important) || importantUserIds.has(id),
    };
  });

  return NextResponse.json({
    totalCount: indexList.length > 0 ? indexList.length : undefined,
    indexList: indexList.length > 0 ? indexList : undefined,
    page,
    pageSize,
    questions: enriched,
  });
}
// ===== [END SECTION] =====