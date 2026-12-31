// ===== [SECTION: APP / protected / mock / page] =====
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { MOCK_EXAM_PATTERNS } from "@/config/mock.config";
import { finalizeIfExpired, type RawMockSessionRow } from "@/lib/mock/sessionLifecycle";
import { PastPapersAndDppPanel } from "@/components/mock/PastPapersAndDppPanel";
import MockConfigurator, {
  type ExamWithCount,
  type RecentMockSummary,
} from "@/components/mock/MockConfigurator";

export const dynamic = "force-dynamic";

interface ExamCountRow {
  exam_id: string;
  question_count: number;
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
    admin
      .from("mock_sessions")
      .select("id, title, exam_slug, exam_name, duration_minutes, positive_marks, negative_marks, status, score, max_score, accuracy_pct, percentile, questions, responses, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(15),
  ]);

  // Auto-finalize any expired in_progress mock sessions so they never sit in Resume for days
  const resolvedRows = await Promise.all(
    ((mockRows ?? []) as unknown as RawMockSessionRow[]).map((row) =>
      finalizeIfExpired(admin, user.id, row)
    )
  );

  const countMap = new Map<string, number>(
    ((countRows as ExamCountRow[] | null) ?? []).map((r) => [
      r.exam_id,
      Number(r.question_count) || 0,
    ])
  );

  const dbExamBySlug = new Map(
    (examRows ?? []).map((ex) => [ex.slug.toLowerCase(), ex])
  );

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

  const recentSessions: RecentMockSummary[] = resolvedRows.map((row) => ({
    id: row.id,
    title: row.title,
    exam_slug: row.exam_slug,
    exam_name: row.exam_name,
    duration_minutes: Number(row.duration_minutes) || 60,
    status: row.status === "completed" ? "completed" : "in_progress",
    score: row.score !== null ? Number(row.score) : null,
    max_score: row.max_score !== null ? Number(row.max_score) : null,
    accuracy_pct: row.accuracy_pct !== null ? Number(row.accuracy_pct) : null,
    percentile: row.percentile !== null ? Number(row.percentile) : null,
    questionCount: Array.isArray(row.questions) ? row.questions.length : 0,
    created_at: row.created_at,
  }));

  return (
    <div className="space-y-6">
      <PastPapersAndDppPanel />
      <MockConfigurator
      exams={examsWithCounts}
      recentSessions={recentSessions}
      />
    </div>
  );
}
// ===== [END SECTION] =====
