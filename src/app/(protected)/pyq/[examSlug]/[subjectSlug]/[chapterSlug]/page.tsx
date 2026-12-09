// ===== [SECTION: APP / pyq_chapter_workspace_page] =====
import React from "react";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ChapterWorkspace } from "@/components/pyq/ChapterWorkspace";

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

  const [{ data: topics }, { data: metaRows }] = await Promise.all([
    supabase.from("topics").select("*").eq("chapter_id", chapter.id),
    supabase.from("questions").select("year, shift").eq("chapter_id", chapter.id),
  ]);

  const availableYears = Array.from(new Set((metaRows ?? []).map((r) => r.year))).sort(
    (a, b) => b - a
  );
  const availableShifts = Array.from(
    new Set((metaRows ?? []).map((r) => r.shift).filter((s): s is string => Boolean(s)))
  );

  return (
    <ChapterWorkspace
      exam={exam}
      subject={subject}
      chapter={chapter}
      topics={topics ?? []}
      availableYears={availableYears}
      availableShifts={availableShifts}
      initialRange={range ?? "all"}
      initialFilter={filter}
      initialTopicId={topic}
    />
  );
}
// ===== [END SECTION] =====