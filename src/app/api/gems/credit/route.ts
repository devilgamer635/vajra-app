
// ===== [SECTION: API / gems_credit] =====
import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { creditVajraGems } from "@/lib/gems/engine";
import { GEMS_CONFIG } from "@/config/gems.config";

const HeartbeatSchema = z.object({
  action: z.enum(["study_time_10m"]),
});

export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = HeartbeatSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    const slotBucket = Math.floor(Date.now() / (10 * 60 * 1000));
    const result = await creditVajraGems({
      userId: user.id,
      amount: GEMS_CONFIG.rewards.activeStudyPer10Min,
      reason: "active_study_time",
      referenceId: `study_slot_${slotBucket}`,
      category: "time",
    });

    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json(
      { error: (err as Error).message || "Failed to credit gems" },
      { status: 500 }
    );
  }
}
// ===== [END SECTION] =====