// ===== [SECTION: API / pyq_report] =====
import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const ReportSchema = z.object({
  questionId: z.string().uuid(),
  reason: z.string().min(3).max(80),
  details: z.string().max(500).optional(),
});

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = ReportSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Please select a valid reason." }, { status: 400 });
  }

  const { error } = await supabase.from("question_reports").insert({
    user_id: user.id,
    question_id: parsed.data.questionId,
    reason: parsed.data.reason,
    details: parsed.data.details ?? null,
  });

  if (error) {
    return NextResponse.json({ error: "Could not submit report." }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
// ===== [END SECTION] =====