// ===== [SECTION: APP / pyq_exam_overview_page] =====
import React from "react";
import { unstable_cache } from "next/cache";
import { notFound } from "next/navigation";
import { createAdminClient } from "@/lib/supabase/admin";
import { fetchAllRowsInChunks } from "@/lib/supabase/paginate";
import { ExamOverview } from "@/components/pyq/ExamOverview";
import type { Exam, Subject } from "@/types/database.types";

type QuestionStub = { subject_id: string; year: number };

const getCachedExamOverview = unstable_cache(
  async (examSlug: string): Promise<{
    exam: Exam | null;
    subjects: Subject[];
    questionStubs: QuestionStub[];
  }> => {
    const supabase = createAdminClient();
    const { data: exam } = await supabase
      .from("exams")
      .select("*")
      .eq("slug", examSlug)
      .single();

    if (!exam) {
      return { exam: null, subjects: [], questionStubs: [] };
    }

    const [{ data: subjects }, rawStubs] = await Promise.all([
      supabase
        .from("subjects")
        .select("*")
        .eq("exam_id", exam.id)
        .order("sort_order", { ascending: true }),
      fetchAllRowsInChunks((from, to) =>
        supabase
          .from("questions")
          .select("subject_id, year")
          .eq("exam_id", exam.id)
          .range(from, to)
      ),
    ]);

    return {
      exam: exam as Exam,
      subjects: (subjects ?? []) as Subject[],
      questionStubs: rawStubs as unknown as QuestionStub[],
    };
  },
  ["pyq-exam-overview"],
  { revalidate: 300 }
);

export default async function PyqExamOverviewPage({
  params,
}: {
  params: Promise<{ examSlug: string }>;
}) {
  const { examSlug } = await params;
  const { exam, subjects, questionStubs } = await getCachedExamOverview(examSlug);

  if (!exam) notFound();

  return (
    <ExamOverview
      exam={exam}
      subjects={subjects}
      questionStubs={questionStubs}
    />
  );
}
// ===== [END SECTION] =====
