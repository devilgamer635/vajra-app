// ===== [SECTION: APP / pyq_exams_page] =====
import React from "react";
import { createClient } from "@/lib/supabase/server";
import { ExamSelector, type ExamWithCount } from "@/components/pyq/ExamSelector";

export default async function PyqExamsPage() {
  const supabase = await createClient();

  const [{ data: exams }, { data: questionRows }] = await Promise.all([
    supabase.from("exams").select("*").eq("is_active", true).order("sort_order", { ascending: true }),
    supabase.from("questions").select("exam_id"),
  ]);

  const countMap = new Map<string, number>();
  for (const row of questionRows ?? []) {
    countMap.set(row.exam_id, (countMap.get(row.exam_id) ?? 0) + 1);
  }

  const enriched: ExamWithCount[] = (exams ?? []).map((exam) => ({
    ...exam,
    questionCount: countMap.get(exam.id) ?? 0,
  }));

  return <ExamSelector exams={enriched} />;
}
// ===== [END SECTION] =====