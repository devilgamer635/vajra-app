// ===== [SECTION: APP / pyq_subject_analysis_page] =====
import React from "react";
import { unstable_cache } from "next/cache";
import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import {
  SubjectAnalysis,
  type SubjectQuestionMeta,
} from "@/components/pyq/SubjectAnalysis";
import type { Chapter, Exam, Subject } from "@/types/database.types";

const getCachedSubjectAnalysis = unstable_cache(
  async (
    examSlug: string,
    subjectSlug: string
  ): Promise<{
    exam: Exam | null;
    subject: Subject | null;
    chapters: Chapter[];
    questionsMeta: SubjectQuestionMeta[];
  }> => {
    const supabase = createAdminClient();
    const { data: exam } = await supabase
      .from("exams")
      .select("*")
      .eq("slug", examSlug)
      .single();

    if (!exam) {
      return { exam: null, subject: null, chapters: [], questionsMeta: [] };
    }

    const { data: subject } = await supabase
      .from("subjects")
      .select("*")
      .eq("exam_id", exam.id)
      .eq("slug", subjectSlug)
      .single();

    if (!subject) {
      return { exam: exam as Exam, subject: null, chapters: [], questionsMeta: [] };
    }

    const [{ data: chapters }, { data: metaJson }] = await Promise.all([
      supabase
        .from("chapters")
        .select("*")
        .eq("subject_id", subject.id)
        .order("sort_order", { ascending: true }),
      supabase.rpc("get_subject_pyq_meta", { p_subject_id: subject.id }),
    ]);

    return {
      exam: exam as Exam,
      subject: subject as Subject,
      chapters: (chapters ?? []) as Chapter[],
      questionsMeta: Array.isArray(metaJson) ? (metaJson as SubjectQuestionMeta[]) : [],
    };
  },
  ["pyq-subject-analysis"],
  { revalidate: 300 }
);

export default async function PyqSubjectAnalysisPage({
  params,
  searchParams,
}: {
  params: Promise<{ examSlug: string; subjectSlug: string }>;
  searchParams: Promise<{ range?: string }>;
}) {
  const { examSlug, subjectSlug } = await params;
  const { range } = await searchParams;
  const { exam, subject, chapters, questionsMeta } = await getCachedSubjectAnalysis(
    examSlug,
    subjectSlug
  );

  if (!exam || !subject) notFound();

  return (
    <SubjectAnalysis
      exam={exam}
      subject={subject}
      chapters={chapters}
      questionsMeta={questionsMeta}
      initialRange={range ?? "all"}
    />
  );
}
// ===== [END SECTION] =====
