// ===== [SECTION: APP / pyq_chapter_workspace_page] =====
import React from "react";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  ChapterWorkspace,
  type ChapterQuestionMeta,
  type SiblingChapterSummary,
} from "@/components/pyq/ChapterWorkspace";

export default async function PyqChapterWorkspacePage({
  params,
  searchParams,
}: {
  params: Promise<{ examSlug: string; subjectSlug: string; chapterSlug: string }>;
  searchParams: Promise<{ range?: string; filter?: string; topic?: string }>;
}) {
  const { examSlug, subjectSlug, chapterSlug } = await params;
  const { range, filter, topic } = await searchParams;
  const supabase = await createClient();

  const { data: exam } = await supabase
    .from("exams")
    .select("*")
    .eq("slug", examSlug)
    .single();
  if (!exam) notFound();

  const { data: subject } = await supabase
    .from("subjects")
    .select("*")
    .eq("exam_id", exam.id)
    .eq("slug", subjectSlug)
    .single();
  if (!subject) notFound();

  const { data: chapter } = await supabase
    .from("chapters")
    .select("*")
    .eq("subject_id", subject.id)
    .eq("slug", chapterSlug)
    .single();
  if (!chapter) notFound();

  const [
    { data: topics },
    { data: metaRows },
    { data: siblingChapters },
    {
      data: { user },
    },
  ] = await Promise.all([
    supabase.from("topics").select("*").eq("chapter_id", chapter.id),
    supabase
      .from("questions")
      .select("id, year, shift, topic_id, difficulty, is_important, is_beginner, is_repeated")
      .eq("chapter_id", chapter.id)
      .limit(5000),
    supabase
      .from("chapters")
      .select("id, name, slug, weightage_pct")
      .eq("subject_id", subject.id)
      .order("weightage_pct", { ascending: false }),
    supabase.auth.getUser(),
  ]);

  const chapterQuestions: ChapterQuestionMeta[] = (metaRows ?? []).map((r) => ({
    id: r.id,
    year: r.year,
    shift: r.shift ?? null,
    topic_id: r.topic_id ?? null,
    difficulty: r.difficulty ?? "medium",
    is_important: Boolean(r.is_important),
    is_beginner: Boolean(r.is_beginner),
    is_repeated: Boolean(r.is_repeated),
  }));

  // Fetch user's solved IDs for this chapter so the dashboard progress bar stays accurate
  let solvedQuestionIds: string[] = [];
  if (user && chapterQuestions.length > 0) {
    const qIds = chapterQuestions.map((q) => q.id);
    const chunks: string[][] = [];
    for (let i = 0; i < qIds.length; i += 350) {
      chunks.push(qIds.slice(i, i + 350));
    }

    const attemptChunks = await Promise.all(
      chunks.map((chunk) =>
        supabase
          .from("question_attempts")
          .select("question_id, is_correct")
          .eq("user_id", user.id)
          .eq("is_correct", true)
          .in("question_id", chunk)
      )
    );

    solvedQuestionIds = Array.from(
      new Set(
        attemptChunks.flatMap((res) =>
          (res.data ?? []).map((row) => row.question_id as string)
        )
      )
    );
  }

  const siblings: SiblingChapterSummary[] = (siblingChapters ?? []).map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
    weightage_pct: Number(c.weightage_pct) || 0,
  }));

  return (
    <ChapterWorkspace
      exam={exam}
      subject={subject}
      chapter={chapter}
      topics={topics ?? []}
      chapterQuestions={chapterQuestions}
      solvedQuestionIds={solvedQuestionIds}
      siblingChapters={siblings}
      initialRange={range ?? "all"}
      initialFilter={filter}
      initialTopicId={topic}
    />
  );
}
// ===== [END SECTION] =====