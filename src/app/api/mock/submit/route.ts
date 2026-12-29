// ===== [SECTION: API / mock_submit] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { estimatePercentile } from "@/config/mock.config";
import { getQuestionMarking } from "@/lib/mock/marking";
import type { MockQuestionItem, MockResponseEntry } from "@/types/mock.types";

interface SubmitMockBody {
  testId?: string;
  responses?: Record<string, MockResponseEntry>;
}


function isAnswerCorrect(
  question: MockQuestionItem,
  rawAnswer: string | string[] | null | undefined
): boolean {
  if (rawAnswer === null || rawAnswer === undefined) return false;
  const correct = question.correct_answer as unknown as Record<string, unknown> | null | undefined;
  if (!correct || typeof correct !== "object") return false;

  if (question.question_type === "numerical" && "numeric" in correct) {
    const expectedRaw = correct.numeric;
    if (expectedRaw === null || expectedRaw === undefined || expectedRaw === "") return false;
    const expectedNum = Number(expectedRaw);
    if (!Number.isFinite(expectedNum)) return false;

    const str = String(Array.isArray(rawAnswer) ? (rawAnswer[0] ?? "") : rawAnswer).trim();
    if (!str) return false;
    const userNum = Number(str);
    if (!Number.isFinite(userNum)) return false;

    const rawTol = Number(correct.tolerance);
    const tol = Number.isFinite(rawTol) && rawTol >= 0 ? rawTol : 0.01;
    return Math.abs(userNum - expectedNum) <= tol;
  }

  if (question.question_type === "multi_correct" && Array.isArray(correct.values)) {
    const userArr = (Array.isArray(rawAnswer) ? rawAnswer : String(rawAnswer).split(","))
      .map((s) => String(s ?? "").trim().toUpperCase())
      .filter(Boolean);
    if (userArr.length === 0) return false;
    const expected = Array.from(
      new Set(correct.values.map((s) => String(s ?? "").trim().toUpperCase()).filter(Boolean))
    ).sort();
    if (expected.length === 0) return false;
    const actual = Array.from(new Set(userArr)).sort();
    return expected.length === actual.length && expected.every((val, idx) => val === actual[idx]);
  }

  if (typeof correct.value === "string" && correct.value.trim().length > 0) {
    const str = String(Array.isArray(rawAnswer) ? (rawAnswer[0] ?? "") : rawAnswer).trim();
    if (!str) return false;
    return str.toUpperCase() === correct.value.trim().toUpperCase();
  }

  return false;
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

    const questions = (session.questions ?? []) as MockQuestionItem[];
    const responses = body.responses ?? {};
    const examSlug = String(session.exam_slug ?? "").trim().toLowerCase();
    const rawPos = session.positive_marks;
    const rawNeg = session.negative_marks;
    const defaultPos =
      rawPos !== null && rawPos !== undefined && Number.isFinite(Number(rawPos))
        ? Math.abs(Number(rawPos))
        : 4;
    const defaultNeg =
      rawNeg !== null && rawNeg !== undefined && Number.isFinite(Number(rawNeg))
        ? Math.abs(Number(rawNeg))
        : 0;

    let score = 0;
    let maxScore = 0;
    let correctCount = 0;
    let attemptedCount = 0;

    for (const q of questions) {
      const { pos, neg } = getQuestionMarking(examSlug, q.question_type, defaultPos, defaultNeg);
      maxScore += pos;

      const entry = responses[q.id];
      const ans = entry?.answer;
      const hasAttempt = Array.isArray(ans)
        ? ans.some((s) => String(s ?? "").trim().length > 0)
        : ans !== null && ans !== undefined && String(ans).trim().length > 0;

      if (!hasAttempt) continue;
      attemptedCount++;

      if (isAnswerCorrect(q, ans)) {
        correctCount++;
        score += pos;
      } else {
        score -= neg;
      }
    }
    const accuracyPct =
      attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 1000) / 10 : 0;
    const scorePct = maxScore > 0 ? Math.max(0, (score / maxScore) * 100) : 0;
    const percentile = estimatePercentile(scorePct);

    const { error: updateErr } = await admin
      .from("mock_sessions")
      .update({
        status: "completed",
        responses,
        score,
        max_score: maxScore,
        accuracy_pct: accuracyPct,
        percentile,
        submitted_at: new Date().toISOString(),
      })
      .eq("id", testId)
      .eq("user_id", user.id);

    if (updateErr) {
      return NextResponse.json({ error: updateErr.message }, { status: 500 });
    }

    return NextResponse.json({
      testId,
      score,
      maxScore,
      accuracyPct,
      percentile,
    });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Failed to submit mock test." },
      { status: 500 }
    );
  }
}
// ===== [END SECTION] =====