// ===== [SECTION: API / pyq_bookmark] =====
import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const BookmarkSchema = z.object({
  questionId: z.string().uuid(),
  listType: z.enum(["selected", "important", "revision"]),
});

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const parsed = BookmarkSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { questionId, listType } = parsed.data;

  const { data: existing } = await supabase
    .from("bookmarks")
    .select("id")
    .eq("user_id", user.id)
    .eq("question_id", questionId)
    .eq("list_type", listType)
    .limit(1);

  if (existing && existing.length > 0) {
    await supabase.from("bookmarks").delete().eq("id", existing[0].id);
    return NextResponse.json({ active: false });
  }

  await supabase.from("bookmarks").insert({
    user_id: user.id,
    question_id: questionId,
    list_type: listType,
  });

  return NextResponse.json({ active: true });
}
// ===== [END SECTION] =====