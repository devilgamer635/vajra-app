// ===== [SECTION: APP / pyq_exams_page] =====
import React from "react";
import { unstable_cache } from "next/cache";
import { createAdminClient } from "@/lib/supabase/admin";
import { ExamSelector, type ExamWithCount } from "@/components/pyq/ExamSelector";
import type { Exam } from "@/types/database.types";

const getCachedExamsWithCounts = unstable_cache(
  async (): Promise<ExamWithCount[]> => {
    const supabase = createAdminClient();
    const { data: exams } = await supabase
      .from("exams")
      .select("*")
      .eq("is_active", true)
      .order("sort_order", { ascending: true });

    const examList: Exam[] = exams ?? [];
    const counts = await Promise.all(
      examList.map(async (exam) => {
        const { count } = await supabase
          .from("questions")
          .select("*", { count: "exact", head: true })
          .eq("exam_id", exam.id);
        return count ?? 0;
      })
    );

    return examList.map((exam, idx) => ({
      ...exam,
      questionCount: counts[idx],
    }));
  },
  ["pyq-exams-with-counts"],
  { revalidate: 300 }
);

export default async function PyqExamsPage() {
  const enriched = await getCachedExamsWithCounts();
  return <ExamSelector exams={enriched} />;
}
// ===== [END SECTION] =====
