// ===== [SECTION: APP / protected / mock / page] =====
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import MockConfigurator, {
  type ExamWithCount,
  type RecentMockSummary,
} from "@/components/mock/MockConfigurator";

export const dynamic = "force-dynamic";

interface ExamCountRow {
  exam_id: string;
  question_count: number;
}

interface MockSummaryRow {
  id: string;
  title: string;
  exam_slug: string;
  exam_name: string;
  duration_minutes: number;
  status: string;
  score: number | null;
  max_score: number | null;
  accuracy_pct: number | null;
  percentile: number | null;
  question_count: number;
  created_at: string;
}

export default async function MockArenaPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const [{ data: examRows }, { data: countRows }, { data: summaryRows }] =
    await Promise.all([
      supabase
        .from("exams")
        .select("id, slug, name, short_name, sort_order")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabase.rpc("get_exam_question_counts"),
      supabase.rpc("get_recent_mock_summaries", { p_limit: 8 }),
    ]);

  const countMap = new Map<string, number>(
    ((countRows as ExamCountRow[] | null) ?? []).map((r) => [
      r.exam_id,
      Number(r.question_count) || 0,
    ])
  );

  const examsWithCounts: ExamWithCount[] = (examRows ?? []).map((ex) => ({
    id: ex.id,
    slug: ex.slug,
    name: ex.name,
    short_name: ex.short_name,
    questionCount: countMap.get(ex.id) ?? 0,
  }));

  const recentSessions: RecentMockSummary[] = (
    (summaryRows as MockSummaryRow[] | null) ?? []
  ).map((row) => ({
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
    questionCount: Number(row.question_count) || 0,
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