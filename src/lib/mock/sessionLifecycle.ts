// ===== [SECTION: LIB / mock_session_lifecycle] =====
import { estimatePercentile } from "@/config/mock.config";
import { getQuestionMarking } from "@/lib/mock/marking";
import type { MockQuestionItem, MockResponseEntry } from "@/types/mock.types";

export interface RawMockSessionRow {
  id: string;
  user_id?: string;
  title: string;
  exam_slug: string;
  exam_name: string;
  duration_minutes: number;
  positive_marks?: number | null;
  negative_marks?: number | null;
  status: string;
  score: number | null;
  max_score: number | null;
  accuracy_pct: number | null;
  percentile: number | null;
  questions: MockQuestionItem[] | null;
  responses: Record<string, MockResponseEntry> | null;
  created_at: string;
  submitted_at?: string | null;
}

export function getSessionEndTimeMs(createdAt: string, durationMinutes: number): number {
  const startMs = new Date(createdAt).getTime();
  const safeStart = Number.isFinite(startMs) ? startMs : Date.now();
  const durMs = Math.max(1, Number(durationMinutes) || 60) * 60 * 1000;
  return safeStart + durMs;
}

export function getRemainingSeconds(createdAt: string, durationMinutes: number, nowMs = Date.now()): number {
  const endMs = getSessionEndTimeMs(createdAt, durationMinutes);
  return Math.max(0, Math.floor((endMs - nowMs) / 1000));
}

export function isMockAnswerCorrect(
  question: MockQuestionItem,
  rawAnswer: string | string[] | null | undefined
): boolean {
  if (rawAnswer === null || rawAnswer === undefined) return false;
  const correct = question.correct_answer as unknown as Record<string, unknown> | null | undefined;
  if (!correct || typeof correct !== "object") return false;

  if (question.question_type === "numerical") {
    const expectedRaw =
      "numeric" in correct && correct.numeric !== null && correct.numeric !== undefined && correct.numeric !== ""
        ? correct.numeric
        : correct.value;
    if (expectedRaw === null || expectedRaw === undefined || expectedRaw === "") return false;
    const expectedNum = Number(String(expectedRaw).trim());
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

export function gradeMockSession(
  session: {
    exam_slug: string;
    positive_marks?: number | null;
    negative_marks?: number | null;
    questions: MockQuestionItem[] | null;
  },
  responses: Record<string, MockResponseEntry>
) {
  const questions = (session.questions ?? []) as MockQuestionItem[];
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

    if (isMockAnswerCorrect(q, ans)) {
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

  return {
    score,
    maxScore,
    accuracyPct,
    percentile,
    correctCount,
    attemptedCount,
  };
}

// Automatically grade & finalize any expired in_progress mock sessions
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function finalizeIfExpired<T extends RawMockSessionRow>(admin: any, userId: string, row: T): Promise<T> {
  if (row.status === "completed") return row;
  const remSec = getRemainingSeconds(row.created_at, row.duration_minutes);
  if (remSec > 0) return row;

  const savedResponses = (row.responses ?? {}) as Record<string, MockResponseEntry>;
  const graded = gradeMockSession(row, savedResponses);
  const submittedIso = new Date(
    Math.min(Date.now(), getSessionEndTimeMs(row.created_at, row.duration_minutes))
  ).toISOString();

  await admin
    .from("mock_sessions")
    .update({
      status: "completed",
      responses: savedResponses,
      score: graded.score,
      max_score: graded.maxScore,
      accuracy_pct: graded.accuracyPct,
      percentile: graded.percentile,
      submitted_at: submittedIso,
    })
    .eq("id", row.id)
    .eq("user_id", userId);

  return {
    ...row,
    status: "completed",
    score: graded.score,
    max_score: graded.maxScore,
    accuracy_pct: graded.accuracyPct,
    percentile: graded.percentile,
    submitted_at: submittedIso,
  };
}
