// ===== [SECTION: APP / pyq_exams_page] =====
import { fetchAllRowsInChunks } from "@/lib/supabase/paginate";
import React from "react";
import { createClient } from "@/lib/supabase/server";
import { ExamSelector, type ExamWithCount } from "@/components/pyq/ExamSelector";

export default async function PyqExamsPage() {
  const supabase = await createClient();

  const { data: exams } = await supabase
    .from("exams")
    .select("*")
    .eq("is_active", true)
    .order("sort_order", { ascending: true });

  const examList = exams ?? [];

  const counts = await Promise.all(
    examList.map(async (exam) => {
      const { count } = await supabase
        .from("questions")
        .select("*", { count: "exact", head: true })
        .eq("exam_id", exam.id);
      return count ?? 0;
    })
  );

  const enriched: ExamWithCount[] = examList.map((exam, idx) => ({
    ...exam,
    questionCount: counts[idx],
  }));

  return <ExamSelector exams={enriched} />;
}
// ===== [END SECTION] =====