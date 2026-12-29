// ===== [SECTION: AUTH / oauth_callback] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { creditVajraGems } from "@/lib/gems/engine";
import { GEMS_CONFIG } from "@/config/gems.config";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data.user) {
      const admin = createAdminClient();
      const { data: existingProfile } = await admin
        .from("profiles")
        .select("id")
        .eq("id", data.user.id)
        .single();

      if (!existingProfile) {
        const rawName =
          (data.user.user_metadata?.full_name as string) ||
          (data.user.user_metadata?.name as string) ||
          data.user.email?.split("@")[0] ||
          "VIRTUS Student";
        const cleanFullName = rawName.trim().slice(0, 60) || "VIRTUS Student";
        const baseHandle = (data.user.email?.split("@")[0] || "student")
          .toLowerCase()
          .replace(/[^a-z0-9._]/g, "")
          .slice(0, 14) || "student";
        const uniqueHandle = `${baseHandle}_${Math.floor(1000 + Math.random() * 9000)}`;

        await admin.from("profiles").upsert({
          id: data.user.id,
          full_name: cleanFullName,
          username: uniqueHandle,
          coaching_institute: "Other / Self-study",
          student_class: "12th",
        });

        await admin
          .from("user_stats")
          .upsert({ user_id: data.user.id }, { onConflict: "user_id" });

        await creditVajraGems({
          userId: data.user.id,
          amount: GEMS_CONFIG.rewards.dailyLoginBase,
          reason: "welcome_daily_login",
          referenceId: `welcome_${data.user.id}`,
        });
      }

      return NextResponse.redirect(`${origin}/home`);
    }
  }

  return NextResponse.redirect(`${origin}/auth?error=oauth_failed`);
}
// ===== [END SECTION] =====
