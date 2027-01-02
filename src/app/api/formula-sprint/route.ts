import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { creditVajraGems } from "@/lib/gems/engine";

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = (await req.json()) as {
      correct?: number;
      attempted?: number;
      bestCombo?: number;
    };
    const correct = Math.max(0, Math.min(60, Math.round(Number(body.correct || 0))));
    const attempted = Math.max(0, Math.min(60, Math.round(Number(body.attempted || 0))));

    if (correct < 3 || attempted < 3) {
      return NextResponse.json({ awarded: 0, newBalance: null });
    }

    const reward = correct >= 10 ? 20 : correct >= 5 ? 12 : 6;
    const hourBucket = Math.floor(Date.now() / (60 * 60 * 1000));
    const res = await creditVajraGems({
      userId: user.id,
      amount: reward,
      reason: "formula_sprint_blitz",
      referenceId: `formula_sprint_${hourBucket}`,
    });

    return NextResponse.json({
      awarded: res.awarded,
      newBalance: res.newBalance,
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
