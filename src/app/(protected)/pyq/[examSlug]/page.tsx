// ===== [SECTION: APP / pyq_exam_overview_page] =====
import { fetchAllRowsInChunks } from "@/lib/supabase/paginate";
import React from "react";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ExamOverview } from "@/components/pyq/ExamOverview";

export default async function PyqExamOverviewPage({
  params,
}: {
  params: Promise<{ examSlug: string }>;
}) {
  const { examSlug } = await params;
  const supabase = await createClient();

  const { data: exam } = await supabase
    .from("exams")
    .select("*")
    .eq("slug", examSlug)
    .single();

  if (!exam) notFound();

  const [{ data: subjects }, questionStubs] = await Promise.all([
    supabase
      .from("subjects")
      .select("*")
      .eq("exam_id", exam.id)
      .order("sort_order", { ascending: true }),
    fetchAllRowsInChunks<{ subject_id: string; year: number }>((from, to) =>
      supabase
        .from("questions")
        .select("subject_id, year")
        .eq("exam_id", exam.id)
        .range(from, to)
    ),
  ]);

  return (
    <ExamOverview
      exam={exam}
      subjects={subjects ?? []}
      questionStubs={questionStubs}
    />
  );
}
// ===== [END SECTION] =====