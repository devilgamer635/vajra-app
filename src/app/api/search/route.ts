// ===== [SECTION: API / global_search] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim();

  if (q.length < 2) {
    return NextResponse.json({ chapters: [], topics: [] });
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [{ data: chapters }, { data: topics }] = await Promise.all([
    supabase
      .from("chapters")
      .select("id, slug, name, class_level, subjects(slug, name, exams(slug, name))")
      .ilike("name", `%${q}%`)
      .limit(8),
    supabase
      .from("topics")
      .select("id, slug, name, chapters(slug, name, subjects(slug, name, exams(slug, name)))")
      .ilike("name", `%${q}%`)
      .limit(8),
  ]);

  return NextResponse.json({
    chapters: chapters ?? [],
    topics: topics ?? [],
  });
}
// ===== [END SECTION] =====