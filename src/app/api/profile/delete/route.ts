// ===== [SECTION: API / profile / delete / route] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json().catch(() => ({}));
    if (body?.confirmText !== "DELETE") {
      return NextResponse.json(
        { error: 'Please type "DELETE" to confirm permanent account deletion.' },
        { status: 400 }
      );
    }

    const admin = createAdminClient();

    // Clean up user-owned records first (Promise.allSettled safely skips tables
    // that already cascade or aren't present in this environment)
    await Promise.allSettled([
      admin.from("question_attempts").delete().eq("user_id", user.id),
      admin.from("question_bookmarks").delete().eq("user_id", user.id),
      admin.from("mock_sessions").delete().eq("user_id", user.id),
      admin.from("user_stats").delete().eq("user_id", user.id),
      admin.from("gem_transactions").delete().eq("user_id", user.id),
      admin.from("profiles").delete().eq("id", user.id),
    ]);

    // Permanently remove the Supabase Auth user
    const { error: deleteAuthErr } = await admin.auth.admin.deleteUser(user.id);
    if (deleteAuthErr) {
      return NextResponse.json(
        { error: deleteAuthErr.message },
        { status: 500 }
      );
    }

    // Clear current session cookies
    await supabase.auth.signOut().catch(() => {});

    return NextResponse.json({ deleted: true });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message },
      { status: 500 }
    );
  }
}
// ===== [END SECTION] =====