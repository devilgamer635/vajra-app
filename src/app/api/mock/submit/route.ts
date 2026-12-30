// ===== [SECTION: API / mock_submit] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { gradeMockSession, type RawMockSessionRow } from "@/lib/mock/sessionLifecycle";
import type { MockResponseEntry } from "@/types/mock.types";

interface SubmitMockBody {
  testId?: string;
  responses?: Record<string, MockResponseEntry>;
}

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await request.json()) as SubmitMockBody;
    const testId = body.testId?.trim();
    if (!testId) {
      return NextResponse.json({ error: "Missing testId" }, { status: 400 });
    }

    const admin = createAdminClient();
    const { data: session, error: fetchErr } = await admin
      .from("mock_sessions")
      .select("*")
      .eq("id", testId)
      .eq("user_id", user.id)
      .single();

    if (fetchErr || !session) {
      return NextResponse.json({ error: "Mock session not found." }, { status: 404 });
    }

    const responses = body.responses ?? ((session.responses ?? {}) as Record<string, MockResponseEntry>);
    const graded = gradeMockSession(session as unknown as RawMockSessionRow, responses);

    const { error: updateErr } = await admin
      .from("mock_sessions")
      .update({
        status: "completed",
        responses,
        score: graded.score,
        max_score: graded.maxScore,
        accuracy_pct: graded.accuracyPct,
        percentile: graded.percentile,
        submitted_at: new Date().toISOString(),
      })
      .eq("id", testId)
      .eq("user_id", user.id);

    if (updateErr) {
      return NextResponse.json({ error: updateErr.message }, { status: 500 });
    }

    return NextResponse.json({
      testId,
      score: graded.score,
      maxScore: graded.maxScore,
      accuracyPct: graded.accuracyPct,
      percentile: graded.percentile,
    });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Failed to submit mock test." },
      { status: 500 }
    );
  }
}
// ===== [END SECTION] =====
