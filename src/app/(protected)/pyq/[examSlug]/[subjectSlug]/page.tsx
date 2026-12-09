// ===== [SECTION: APP / pyq_subject_analysis_page] =====
import React from "react";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SubjectAnalysis, type SubjectQuestionMeta } from "@/components/pyq/SubjectAnalysis";

export default async function PyqSubjectAnalysisPage({
  params,
  searchParams,
}: {
  params: Promise<{ examSlug: string; subjectSlug: string }>;
  searchParams: Promise<{ range?: string }>;
}) {
  const { examSlug, subjectSlug } = await params;
  const { range } = await searchParams;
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

  const [{ data: chapters }, { data: rawQuestions }] = await Promise.all([
    supabase
      .from("chapters")
      .select("*")
      .eq("subject_id", subject.id)
      .order("sort_order", { ascending: true }),
    supabase
      .from("questions")
      .select("id, chapter_id, topic_id, year, difficulty, is_repeated, topics(name)")
      .eq("subject_id", subject.id),
  ]);

  const questionsMeta: SubjectQuestionMeta[] = (rawQuestions ?? []).map((q) => {
    const topicObj = q.topics as { name?: string } | null;
    return {
      id: q.id,
      chapter_id: q.chapter_id,
      topic_id: q.topic_id,
      topicName: topicObj?.name ?? null,
      year: q.year,
      difficulty: q.difficulty,
      is_repeated: q.is_repeated,
    };
  });

  return (
    <SubjectAnalysis
      exam={exam}
      subject={subject}
      chapters={chapters ?? []}
      questionsMeta={questionsMeta}
      initialRange={range ?? "all"}
    />
  );
}
// ===== [END SECTION] =====