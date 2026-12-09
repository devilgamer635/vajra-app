// ===== [SECTION: API / check_username] =====
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

const USERNAME_REGEX = /^[a-zA-Z0-9._]{3,20}$/;

// Simple in-memory rate limiter per IP (30 checks / minute)
const rateMap = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + 60_000 });
    return false;
  }
  entry.count += 1;
  return entry.count > 30;
}

export async function GET(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { available: false, reason: "Too many checks. Wait a few seconds." },
      { status: 429 }
    );
  }

  const { searchParams } = new URL(request.url);
  const raw = (searchParams.get("username") ?? "").trim().toLowerCase();

  if (!USERNAME_REGEX.test(raw)) {
    return NextResponse.json({
      available: false,
      reason: "Use 3–20 letters, numbers, dots, or underscores.",
    });
  }

  const admin = createAdminClient();
  const { data } = await admin
    .from("profiles")
    .select("id")
    .ilike("username", raw)
    .limit(1);

  const taken = Boolean(data && data.length > 0);
  return NextResponse.json({
    available: !taken,
    reason: taken ? "This username is already taken." : "Username is available!",
  });
}
// ===== [END SECTION] =====