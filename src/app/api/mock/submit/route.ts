// ===== [SECTION: API / mock_submit] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { estimatePercentile } from "@/config/mock.config";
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
  const correct = question.correct_answer;

  if (question.question_type === "numerical" && "numeric" in correct) {
    const str = Array.isArray(rawAnswer) ? rawAnswer[0] : rawAnswer;
    if (!str || str.trim() === "") return false;
    const userNum = Number(str.trim());
    if (Number.isNaN(userNum)) return false;
    const tol = correct.tolerance ?? 0.01;
    return Math.abs(userNum - correct.numeric) <= tol;
  }

  if (question.question_type === "multi_correct" && "values" in correct) {
    const userArr = Array.isArray(rawAnswer)
      ? rawAnswer.map((s) => s.trim().toUpperCase()).filter(Boolean)
      : rawAnswer
          .split(",")
          .map((s) => s.trim().toUpperCase())
          .filter(Boolean);
    if (userArr.length === 0) return false;
    const expected = [...correct.values].map((s) => s.trim().toUpperCase()).sort();
    const actual = Array.from(new Set(userArr)).sort();
    return (
      expected.length === actual.length &&
      expected.every((val, idx) => val === actual[idx])
    );
  }

  if ("value" in correct) {
    const str = Array.isArray(rawAnswer) ? rawAnswer[0] : rawAnswer;
    if (!str || str.trim() === "") return false;
    return str.trim().toUpperCase() === correct.value.trim().toUpperCase();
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
    const posMarks = Number(session.positive_marks) || 4;
    const negMarks = Number(session.negative_marks) || 0;

    let score = 0;
    let correctCount = 0;
    let attemptedCount = 0;

    for (const q of questions) {
      const entry = responses[q.id];
      const ans = entry?.answer;
      const hasAttempt = Array.isArray(ans)
        ? ans.length > 0
        : typeof ans === "string" && ans.trim().length > 0;

      if (!hasAttempt) continue;
      attemptedCount++;

      if (isAnswerCorrect(q, ans)) {
        correctCount++;
        score += posMarks;
      } else {
        score -= negMarks;
      }
    }

    const maxScore = questions.length * posMarks;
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