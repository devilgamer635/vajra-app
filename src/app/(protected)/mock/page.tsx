// ===== [SECTION: APP / protected / mock / page] =====
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { MOCK_EXAM_PATTERNS } from "@/config/mock.config";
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

  const admin = createAdminClient();
  const [{ data: examRows }, { data: countRows }, { data: mockRows }] = await Promise.all([
    admin.from("exams").select("id, slug, name, short_name, sort_order").eq("is_active", true).order("sort_order", { ascending: true }),
    admin.rpc("get_exam_question_counts"),
    admin.from("mock_sessions").select("id, title, exam_slug, exam_name, duration_minutes, status, score, max_score, accuracy_pct, percentile, questions, created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(8),
  ]);

  const summaryRows = (mockRows ?? []).map((r: Record<string, unknown>) => ({
    ...r,
    question_count: Array.isArray(r.questions) ? r.questions.length : 0,
  }));

  const countMap = new Map<string, number>(
    ((countRows as ExamCountRow[] | null) ?? []).map((r) => [
      r.exam_id,
      Number(r.question_count) || 0,
    ])
  );

  const dbExamBySlug = new Map(
    (examRows ?? []).map((ex) => [ex.slug.toLowerCase(), ex])
  );

  // Merge all 17 exams from MOCK_EXAM_PATTERNS with live DB counts
  const examsWithCounts: ExamWithCount[] = Object.values(MOCK_EXAM_PATTERNS).map(
    (pattern) => {
      const dbEx = dbExamBySlug.get(pattern.examSlug.toLowerCase());
      return {
        id: dbEx?.id ?? `pattern_${pattern.examSlug}`,
        slug: pattern.examSlug,
        name: dbEx?.name ?? pattern.label.split(" (")[0],
        short_name: dbEx?.short_name ?? pattern.examSlug.toUpperCase().replace(/-/g, " "),
        questionCount: dbEx ? countMap.get(dbEx.id) ?? 0 : 0,
      };
    }
  );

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
