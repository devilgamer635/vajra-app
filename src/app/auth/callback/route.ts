// ===== [SECTION: AUTH / oauth_callback] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && data.user) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("id")
        .eq("id", data.user.id)
        .single();

      if (profile) {
        return NextResponse.redirect(`${origin}/home`);
      }

      // First-time Google user: complete username, class & institute
      return NextResponse.redirect(`${origin}/auth?onboarding=google`);
    }
  }

  return NextResponse.redirect(`${origin}/auth?error=oauth_failed`);
}
// ===== [END SECTION] =====