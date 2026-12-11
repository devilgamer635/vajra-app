// ===== [SECTION: API / profile / me / route] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const admin = createAdminClient();
    const [{ data: profile, error: profileErr }, { data: stats }] =
      await Promise.all([
        admin.from("profiles").select("*").eq("id", user.id).single(),
        admin.from("user_stats").select("*").eq("user_id", user.id).single(),
      ]);

    if (profileErr || !profile) {
      return NextResponse.json(
        { error: profileErr?.message || "Profile not found" },
        { status: 404 }
      );
    }

    const avatarUrl =
      typeof user.user_metadata?.vajra_avatar === "string"
        ? user.user_metadata.vajra_avatar
        : "";

    return NextResponse.json({
      profile,
      stats: stats ?? {
        user_id: user.id,
        chapters_mastered: 0,
        topics_done: 0,
        time_spent_minutes: 0,
        tests_given: 0,
        competitors_known: 0,
        groups_joined: 0,
        total_attempted: 0,
        total_correct: 0,
      },
      avatarUrl,
      email: user.email ?? "",
    });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message },
      { status: 500 }
    );
  }
}
// ===== [END SECTION] =====