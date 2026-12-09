// ===== [SECTION: API / complete_google_profile] =====
import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { creditVajraGems } from "@/lib/gems/engine";
import { GEMS_CONFIG } from "@/config/gems.config";

const CompleteProfileSchema = z.object({
  fullName: z.string().trim().min(2).max(60),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9._]{3,20}$/, "Username must be 3–20 characters (letters, numbers, . or _)."),
  coachingInstitute: z.string().trim().min(2).max(80),
  studentClass: z.enum(["11th", "12th", "Dropper"]),
});

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Not authenticated." }, { status: 401 });
  }

  const body = await request.json();
  const parsed = CompleteProfileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid profile details." },
      { status: 400 }
    );
  }

  const { fullName, username, coachingInstitute, studentClass } = parsed.data;
  const admin = createAdminClient();

  const { data: taken } = await admin
    .from("profiles")
    .select("id")
    .ilike("username", username)
    .neq("id", user.id)
    .limit(1);

  if (taken && taken.length > 0) {
    return NextResponse.json({ error: "That username is already taken." }, { status: 409 });
  }

  const { data: profile, error } = await admin
    .from("profiles")
    .upsert({
      id: user.id,
      full_name: fullName,
      username,
      coaching_institute: coachingInstitute,
      student_class: studentClass,
    })
    .select("user_code")
    .single();

  if (error) {
    return NextResponse.json({ error: "Could not save profile." }, { status: 500 });
  }

  await admin.from("user_stats").upsert({ user_id: user.id }, { onConflict: "user_id" });

  await creditVajraGems({
    userId: user.id,
    amount: GEMS_CONFIG.rewards.dailyLoginBase,
    reason: "welcome_daily_login",
    referenceId: `welcome_${user.id}`,
  });

  return NextResponse.json({ success: true, userCode: profile.user_code });
}
// ===== [END SECTION] =====