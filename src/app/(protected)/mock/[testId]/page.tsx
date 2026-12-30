// ===== [SECTION: APP / protected / mock / testId / page] =====
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { finalizeIfExpired, type RawMockSessionRow } from "@/lib/mock/sessionLifecycle";
import MockTestPlayer from "@/components/mock/MockTestPlayer";
import MockResultView from "@/components/mock/MockResultView";
import type {
  MockQuestionItem,
  MockResponseEntry,
  MockTestSessionData,
} from "@/types/mock.types";

export const dynamic = "force-dynamic";

interface MockSessionPageProps {
  params: Promise<{ testId: string }>;
}

export default async function MockSessionPage({ params }: MockSessionPageProps) {
  const { testId } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth");
  }

  const admin = createAdminClient();
  const { data: rawRow, error } = await admin
    .from("mock_sessions")
    .select("*")
    .eq("id", testId)
    .eq("user_id", user.id)
    .single();

  if (error || !rawRow) {
    notFound();
  }

  // If timer expired while user was away, auto-finalize immediately before rendering
  const row = await finalizeIfExpired(admin, user.id, rawRow as unknown as RawMockSessionRow);

  const sessionData: MockTestSessionData = {
    id: row.id,
    title: row.title,
    exam_slug: row.exam_slug,
    exam_name: row.exam_name,
    duration_minutes: Number(row.duration_minutes) || 60,
    positive_marks: Number(row.positive_marks) || 4,
    negative_marks: Number(row.negative_marks) || 0,
    questions: (row.questions ?? []) as MockQuestionItem[],
    status: row.status === "completed" ? "completed" : "in_progress",
    score: row.score !== null ? Number(row.score) : undefined,
    max_score: row.max_score !== null ? Number(row.max_score) : undefined,
    accuracy_pct: row.accuracy_pct !== null ? Number(row.accuracy_pct) : undefined,
    percentile: row.percentile !== null ? Number(row.percentile) : undefined,
    responses: (row.responses ?? {}) as Record<string, MockResponseEntry>,
    created_at: row.created_at,
  };

  if (sessionData.status === "completed") {
    return <MockResultView session={sessionData} />;
  }

  return <MockTestPlayer session={sessionData} />;
}
// ===== [END SECTION] =====
