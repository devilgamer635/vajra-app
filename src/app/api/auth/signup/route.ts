// ===== [SECTION: API / auth_signup] =====
import { NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { usernameToInternalEmail } from "@/lib/utils";
import { creditVajraGems } from "@/lib/gems/engine";
import { GEMS_CONFIG } from "@/config/gems.config";

const SignupSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name (at least 2 characters).").max(60),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9._]{3,20}$/, "Username must be 3–20 characters (letters, numbers, . or _)."),
  password: z.string().min(6, "Password must be at least 6 characters.").max(72),
  coachingInstitute: z.string().trim().min(2).max(80),
  studentClass: z.enum(["11th", "12th", "Dropper"]),
});

const signupAttempts = new Map<string, { count: number; resetAt: number }>();

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  const now = Date.now();
  const bucket = signupAttempts.get(ip);
  if (bucket && now < bucket.resetAt && bucket.count >= 8) {
    return NextResponse.json(
      { error: "Too many sign-up attempts. Please wait a minute and try again." },
      { status: 429 }
    );
  }
  signupAttempts.set(ip, {
    count: bucket && now < bucket.resetAt ? bucket.count + 1 : 1,
    resetAt: bucket && now < bucket.resetAt ? bucket.resetAt : now + 60_000,
  });

  try {
    const body = await request.json();
    const parsed = SignupSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid sign-up details." },
        { status: 400 }
      );
    }

    const { fullName, username, password, coachingInstitute, studentClass } = parsed.data;
    const admin = createAdminClient();

    // Verify username uniqueness
    const { data: existing } = await admin
      .from("profiles")
      .select("id")
      .ilike("username", username)
      .limit(1);

    if (existing && existing.length > 0) {
      return NextResponse.json({ error: "That username is already taken." }, { status: 409 });
    }

    // Create Supabase Auth user with internal username email
    const internalEmail = usernameToInternalEmail(username);
    const { data: created, error: createErr } = await admin.auth.admin.createUser({
      email: internalEmail,
      password,
      email_confirm: true,
      user_metadata: { full_name: fullName, username },
    });

    if (createErr || !created.user) {
      return NextResponse.json(
        { error: createErr?.message ?? "Could not create account." },
        { status: 400 }
      );
    }

    const userId = created.user.id;

    // Insert profile (user_code auto-generates as "VJR-XXXXXX" via DB default)
    const { data: profile, error: profileErr } = await admin
      .from("profiles")
      .insert({
        id: userId,
        full_name: fullName,
        username,
        coaching_institute: coachingInstitute,
        student_class: studentClass,
      })
      .select("user_code")
      .single();

    if (profileErr) {
      await admin.auth.admin.deleteUser(userId);
      return NextResponse.json({ error: "Failed to initialize student profile." }, { status: 500 });
    }

    // Initialize user_stats row
    await admin.from("user_stats").insert({ user_id: userId });

    // Award Day-1 Welcome Login Gems
    await creditVajraGems({
      userId,
      amount: GEMS_CONFIG.rewards.dailyLoginBase,
      reason: "welcome_daily_login",
      referenceId: `welcome_${userId}`,
    });

    return NextResponse.json({
      success: true,
      userCode: profile.user_code,
      internalEmail,
    });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Unexpected sign-up error." },
      { status: 500 }
    );
  }
}
// ===== [END SECTION] =====