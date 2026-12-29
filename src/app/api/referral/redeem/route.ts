import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { creditVajraGems } from "@/lib/gems/engine";

const RedeemSchema = z.object({
  code: z.string().trim().min(3).max(32),
});

const REFERRAL_REWARD_REFEREE = 150;
const REFERRAL_REWARD_REFERRER = 150;

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json().catch(() => ({}));
    const parsed = RedeemSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Enter a valid referral code." }, { status: 400 });
    }

    const code = parsed.data.code.toUpperCase();
    const admin = createAdminClient();

    const { data: me } = await admin
      .from("profiles")
      .select("id, user_code")
      .eq("id", user.id)
      .single();

    if (!me) {
      return NextResponse.json({ error: "Profile not found." }, { status: 404 });
    }

    if ((me.user_code || "").toUpperCase() === code) {
      return NextResponse.json({ error: "You cannot redeem your own referral code." }, { status: 400 });
    }

    const { data: already } = await admin
      .from("gem_transactions")
      .select("id")
      .eq("user_id", user.id)
      .eq("reason", "referral_bonus_referee")
      .limit(1);

    if (already && already.length > 0) {
      return NextResponse.json({ error: "You have already redeemed a referral code." }, { status: 409 });
    }

    const { data: referrer } = await admin
      .from("profiles")
      .select("id, full_name, user_code")
      .eq("user_code", code)
      .maybeSingle();

    if (!referrer) {
      return NextResponse.json({ error: "Referral code not found. Double-check and try again." }, { status: 404 });
    }

    const refereeRes = await creditVajraGems({
      userId: user.id,
      amount: REFERRAL_REWARD_REFEREE,
      reason: "referral_bonus_referee",
      referenceId: `ref_by_${referrer.id}`,
      category: "general",
    });

    await creditVajraGems({
      userId: referrer.id,
      amount: REFERRAL_REWARD_REFERRER,
      reason: "referral_bonus_referrer",
      referenceId: `ref_user_${user.id}`,
      category: "general",
    }).catch(() => {});

    return NextResponse.json({
      ok: true,
      credited: REFERRAL_REWARD_REFEREE,
      referrerName: referrer.full_name || referrer.user_code,
      result: refereeRes,
    });
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Could not redeem referral code." },
      { status: 500 }
    );
  }
}