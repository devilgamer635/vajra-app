// ===== [SECTION: APP / pyq_subject_analysis_page] =====
import React from "react";
import { unstable_cache } from "next/cache";
import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { fetchAllRowsInChunks } from "@/lib/supabase/paginate";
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

    const [{ data: chapters }, rawRows] = await Promise.all([
      supabase
        .from("chapters")
        .select("*")
        .eq("subject_id", subject.id)
        .order("sort_order", { ascending: true }),
      fetchAllRowsInChunks<{
        id: string;
        chapter_id: string | null;
        topic_id: string | null;
        year: number;
        difficulty: string | null;
        is_important: boolean | null;
        is_beginner: boolean | null;
        is_repeated: boolean | null;
      }>((from, to) =>
        supabase
          .from("questions")
          .select(
            "id, chapter_id, topic_id, year, difficulty, is_important, is_beginner, is_repeated"
          )
          .eq("subject_id", subject.id)
          .range(from, to)
      ),
    ]);

    const chapterList = (chapters ?? []) as Chapter[];
    const chapterIds = chapterList.map((c) => c.id);
    const topicNameById = new Map<string, string>();

    if (chapterIds.length > 0) {
      const { data: topicRows } = await supabase
        .from("topics")
        .select("id, name")
        .in("chapter_id", chapterIds);
      for (const t of topicRows ?? []) {
        topicNameById.set(t.id, t.name);
      }
    }

    const questionsMeta: SubjectQuestionMeta[] = rawRows
      .filter((r): r is typeof r & { chapter_id: string } => Boolean(r.chapter_id))
      .map((r) => ({
        id: r.id,
        chapter_id: r.chapter_id,
        topic_id: r.topic_id,
        topicName: r.topic_id ? (topicNameById.get(r.topic_id) ?? null) : null,
        year: r.year,
        difficulty:
          r.difficulty === "easy" || r.difficulty === "hard" || r.difficulty === "medium"
            ? r.difficulty
            : "medium",
        is_important: Boolean(r.is_important),
        is_beginner: Boolean(r.is_beginner),
        is_repeated: Boolean(r.is_repeated),
      }));

    return {
      exam: exam as Exam,
      subject: subject as Subject,
      chapters: chapterList,
      questionsMeta,
    };
  },
  ["pyq-subject-analysis"],
  { revalidate: 30 }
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
