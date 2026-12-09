// ===== [SECTION: APP / protected / mock / page] =====
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import MockConfigurator, {
  type ExamWithCount,
  type RecentMockSummary,
} from "@/components/mock/MockConfigurator";

export const dynamic = "force-dynamic";

export default async function MockArenaPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: examRows } = await supabase
    .from("exams")
    .select("id, slug, name, short_name, sort_order")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  const examsWithCounts: ExamWithCount[] = await Promise.all(
    (examRows ?? []).map(async (ex) => {
      const { count } = await supabase
        .from("questions")
        .select("id", { count: "exact", head: true })
        .eq("exam_id", ex.id);

      return {
        id: ex.id,
        slug: ex.slug,
        name: ex.name,
        short_name: ex.short_name,
        questionCount: count ?? 0,
      };
    })
  );

  const { data: sessionRows } = await supabase
    .from("mock_sessions")
    .select(
      "id, title, exam_slug, exam_name, duration_minutes, status, score, max_score, accuracy_pct, percentile, questions, created_at"
    )
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(10);

  const recentSessions: RecentMockSummary[] = (sessionRows ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    exam_slug: row.exam_slug,
    exam_name: row.exam_name,
    duration_minutes: row.duration_minutes,
    status: row.status === "completed" ? "completed" : "in_progress",
    score: row.score,
    max_score: row.max_score,
    accuracy_pct: row.accuracy_pct,
    percentile: row.percentile,
    questionCount: Array.isArray(row.questions) ? row.questions.length : 0,
    created_at: row.created_at,
  }));

  return (
    <MockConfigurator
      exams={examsWithCounts}
      recentSessions={recentSessions}
    />
  );
}
// ===== [END SECTION] =====