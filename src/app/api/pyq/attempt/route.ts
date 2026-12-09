// ===== [SECTION: API / pyq_attempt] =====
import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { creditVajraGems } from "@/lib/gems/engine";
import { GEMS_CONFIG } from "@/config/gems.config";

const AttemptSchema = z.object({
  questionId: z.string().uuid(),
  answer: z.union([z.string(), z.array(z.string()), z.number()]),
  timeSpentSec: z.number().int().min(0).max(7200),
});

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = AttemptSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid submission payload" }, { status: 400 });
  }

  const { questionId, answer, timeSpentSec } = parsed.data;
  const admin = createAdminClient();

  const { data: question, error: qErr } = await admin
    .from("questions")
    .select("id, chapter_id, topic_id, question_type, correct_answer")
    .eq("id", questionId)
    .single();

  if (qErr || !question) {
    return NextResponse.json({ error: "Question not found" }, { status: 404 });
  }

  // Evaluate correctness on the server
  let isCorrect = false;
  const expected = question.correct_answer as {
    value?: string;
    values?: string[];
    numeric?: number;
    tolerance?: number;
  };

  if (question.question_type === "mcq" && typeof answer === "string") {
    isCorrect = answer.trim().toUpperCase() === (expected.value ?? "").toUpperCase();
  } else if (question.question_type === "multi_correct" && Array.isArray(answer)) {
    const expSet = new Set((expected.values ?? []).map((v) => v.toUpperCase()));
    const gotSet = new Set(answer.map((v) => v.toUpperCase()));
    isCorrect = expSet.size === gotSet.size && [...expSet].every((v) => gotSet.has(v));
  } else if (question.question_type === "numerical") {
    const numVal = Number(answer);
    const target = Number(expected.numeric ?? 0);
    const tol = Number(expected.tolerance ?? 0.01);
    isCorrect = !Number.isNaN(numVal) && Math.abs(numVal - target) <= tol;
  }

  // Record attempt
  await admin.from("question_attempts").insert({
    user_id: user.id,
    question_id: questionId,
    selected_answer: { value: answer },
    is_correct: isCorrect,
    time_spent_sec: timeSpentSec,
  });

  // Update user_stats counters
  const { data: stats } = await admin
    .from("user_stats")
    .select("*")
    .eq("user_id", user.id)
    .single();

  if (stats) {
    const addedMinutes = Math.max(0, Math.round(timeSpentSec / 60));
    await admin
      .from("user_stats")
      .update({
        total_attempted: stats.total_attempted + 1,
        total_correct: stats.total_correct + (isCorrect ? 1 : 0),
        time_spent_minutes: stats.time_spent_minutes + addedMinutes,
      })
      .eq("user_id", user.id);
  }

  // Credit Vajra Gems (deduplicated per question via referenceId)
  const gemResult = await creditVajraGems({
    userId: user.id,
    amount: isCorrect
      ? GEMS_CONFIG.rewards.questionSolvedCorrect
      : GEMS_CONFIG.rewards.questionAttempted,
    reason: isCorrect ? "pyq_correct" : "pyq_attempted",
    referenceId: isCorrect ? `pyq_solve_${questionId}` : `pyq_try_${questionId}`,
    category: "question",
  });

  // Check if entire chapter is now completed for chapter milestone reward
  if (isCorrect) {
    const [{ count: totalChapQ }, { data: solvedChapRows }] = await Promise.all([
      admin
        .from("questions")
        .select("*", { count: "exact", head: true })
        .eq("chapter_id", question.chapter_id),
      admin
        .from("question_attempts")
        .select("question_id, questions!inner(chapter_id)")
        .eq("user_id", user.id)
        .eq("is_correct", true)
        .eq("questions.chapter_id", question.chapter_id),
    ]);

    const uniqueSolved = new Set((solvedChapRows ?? []).map((r) => r.question_id)).size;
    if ((totalChapQ ?? 0) > 0 && uniqueSolved >= (totalChapQ ?? 0)) {
      const chapBonus = await creditVajraGems({
        userId: user.id,
        amount: GEMS_CONFIG.rewards.chapterCompleted,
        reason: "chapter_completed",
        referenceId: `chapter_done_${question.chapter_id}`,
      });
      if (chapBonus.awarded > 0 && stats) {
        await admin
          .from("user_stats")
          .update({
            chapters_mastered: stats.chapters_mastered + 1,
            topics_done: stats.topics_done + 1,
          })
          .eq("user_id", user.id);
        gemResult.awarded += chapBonus.awarded;
        gemResult.newBalance = chapBonus.newBalance;
      }
    }
  }

  return NextResponse.json({
    isCorrect,
    correctAnswer: question.correct_answer,
    gemResult,
  });
}
// ===== [END SECTION] =====