// ===== [SECTION: API / mock_save] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  getRemainingSeconds,
  gradeMockSession,
  type RawMockSessionRow,
} from "@/lib/mock/sessionLifecycle";
import type { MockResponseEntry } from "@/types/mock.types";

interface SaveMockBody {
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

    const body = (await request.json()) as SaveMockBody;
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

    if (session.status === "completed") {
      return NextResponse.json({ saved: false, expired: true, status: "completed" });
    }

    const nextResponses = body.responses ?? {};
    const remainingSec = getRemainingSeconds(
      String(session.created_at),
      Number(session.duration_minutes) || 60
    );

    // If timer already elapsed while saving, finalize cleanly with latest answers
    if (remainingSec <= 0) {
      const graded = gradeMockSession(session as unknown as RawMockSessionRow, nextResponses);
      await admin
        .from("mock_sessions")
        .update({
          status: "completed",
          responses: nextResponses,
          score: graded.score,
          max_score: graded.maxScore,
          accuracy_pct: graded.accuracyPct,
          percentile: graded.percentile,
          submitted_at: new Date().toISOString(),
        })
        .eq("id", testId)
        .eq("user_id", user.id);

      return NextResponse.json({ saved: true, expired: true, status: "completed", ...graded });
    }

    const { error: updateErr } = await admin
      .from("mock_sessions")
      .update({ responses: nextResponses })
      .eq("id", testId)
      .eq("user_id", user.id);

    if (updateErr) {
      return NextResponse.json({ error: updateErr.message }, { status: 500 });
    }

    return NextResponse.json({
      saved: true,
      expired: false,
      remainingSec,
    });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Failed to save progress." },
      { status: 500 }
    );
  }
}
