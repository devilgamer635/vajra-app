// ===== [SECTION: LIB / gems_engine] =====
import { createAdminClient } from "@/lib/supabase/admin";
import { GEMS_CONFIG, computeRankTier } from "@/config/gems.config";

export interface GemAwardInput {
  userId: string;
  amount: number;
  reason: string;
  referenceId?: string;
  isDiamond?: boolean;
  diamondsCount?: number;
  category?: "time" | "question" | "general";
}

export interface GemAwardResult {
  awarded: number;
  newBalance: number;
  lifetimeGems: number;
  isDiamond: boolean;
  diamondsCount: number;
  tierUp: {
    upgraded: boolean;
    newTierName: string;
    newTierColor: string;
    bonusGems: number;
  };
}

/**
 * Validates daily caps, writes an immutable row to `gem_ledger`,
 * updates `profiles`, and checks for Rank Tier upgrades.
 */
export async function creditVajraGems(input: GemAwardInput): Promise<GemAwardResult> {
  const admin = createAdminClient();
  const { userId, reason, referenceId, category = "general" } = input;

  const isDiamond = Boolean(input.isDiamond);
  const diamondsCount = isDiamond ? Math.max(1, input.diamondsCount ?? 1) : 0;
  let requestedGems = isDiamond
    ? diamondsCount * GEMS_CONFIG.gemsPerDiamond
    : Math.max(0, Math.round(input.amount));

  // Fetch current profile & stats
  const [{ data: profile }, { data: stats }] = await Promise.all([
    admin.from("profiles").select("*").eq("id", userId).single(),
    admin.from("user_stats").select("*").eq("user_id", userId).single(),
  ]);

  if (!profile) {
    throw new Error("Profile not found for gem credit");
  }

  // Prevent duplicate reward for same referenceId (e.g. same question or test)
  if (referenceId) {
    const { data: existing } = await admin
      .from("gem_ledger")
      .select("id")
      .eq("user_id", userId)
      .eq("reference_id", referenceId)
      .limit(1);

    if (existing && existing.length > 0) {
      return {
        awarded: 0,
        newBalance: profile.vajra_gems_balance,
        lifetimeGems: profile.lifetime_gems,
        isDiamond: false,
        diamondsCount: 0,
        tierUp: { upgraded: false, newTierName: profile.current_tier_id, newTierColor: "#00E5FF", bonusGems: 0 },
      };
    }
  }

  // Enforce daily caps (UTC/IST day start)
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);

  const { data: todayRows } = await admin
    .from("gem_ledger")
    .select("amount, reason")
    .eq("user_id", userId)
    .gte("created_at", todayStart.toISOString());

  const totalToday = (todayRows ?? []).reduce((sum, r) => sum + Math.max(0, r.amount), 0);
  const remainingTotalCap = Math.max(0, GEMS_CONFIG.dailyCaps.maxTotalDailyGems - totalToday);
  requestedGems = Math.min(requestedGems, remainingTotalCap);

  if (category === "time") {
    const timeToday = (todayRows ?? [])
      .filter((r) => r.reason.includes("study_time"))
      .reduce((sum, r) => sum + Math.max(0, r.amount), 0);
    const remTime = Math.max(0, GEMS_CONFIG.dailyCaps.maxTimeGemsPerDay - timeToday);
    requestedGems = Math.min(requestedGems, remTime);
  }

  if (category === "question") {
    const qToday = (todayRows ?? [])
      .filter((r) => r.reason.includes("pyq_"))
      .reduce((sum, r) => sum + Math.max(0, r.amount), 0);
    const remQ = Math.max(0, GEMS_CONFIG.dailyCaps.maxQuestionGemsPerDay - qToday);
    requestedGems = Math.min(requestedGems, remQ);
  }

  if (requestedGems <= 0) {
    return {
      awarded: 0,
      newBalance: profile.vajra_gems_balance,
      lifetimeGems: profile.lifetime_gems,
      isDiamond: false,
      diamondsCount: 0,
      tierUp: { upgraded: false, newTierName: profile.current_tier_id, newTierColor: "#00E5FF", bonusGems: 0 },
    };
  }

  // Insert primary ledger row
  await admin.from("gem_ledger").insert({
    user_id: userId,
    amount: requestedGems,
    is_diamond: isDiamond,
    diamonds_count: diamondsCount,
    reason,
    reference_id: referenceId ?? null,
  });

  let updatedBalance = profile.vajra_gems_balance + requestedGems;
  let updatedLifetime = profile.lifetime_gems + requestedGems;

  // Evaluate Rank Tier upgrade
  const attempted = stats?.total_attempted ?? 0;
  const correct = stats?.total_correct ?? 0;
  const accuracyPct = attempted > 0 ? (correct / attempted) * 100 : 100;
  const tierEval = computeRankTier(updatedLifetime, accuracyPct);

  let tierUp = {
    upgraded: false,
    newTierName: tierEval.current.name,
    newTierColor: tierEval.current.color,
    bonusGems: 0,
  };

  if (tierEval.current.id !== profile.current_tier_id && tierEval.current.tierUpBonusDiamonds > 0) {
    const bonusGems = tierEval.current.tierUpBonusDiamonds * GEMS_CONFIG.gemsPerDiamond;
    await admin.from("gem_ledger").insert({
      user_id: userId,
      amount: bonusGems,
      is_diamond: true,
      diamonds_count: tierEval.current.tierUpBonusDiamonds,
      reason: `tier_up_${tierEval.current.id}`,
      reference_id: `tier_${tierEval.current.id}`,
    });
    updatedBalance += bonusGems;
    updatedLifetime += bonusGems;
    tierUp = {
      upgraded: true,
      newTierName: tierEval.current.name,
      newTierColor: tierEval.current.color,
      bonusGems,
    };
  }

  await admin
    .from("profiles")
    .update({
      vajra_gems_balance: updatedBalance,
      lifetime_gems: updatedLifetime,
      current_tier_id: tierEval.current.id,
    })
    .eq("id", userId);

  return {
    awarded: requestedGems + tierUp.bonusGems,
    newBalance: updatedBalance,
    lifetimeGems: updatedLifetime,
    isDiamond: isDiamond || tierUp.upgraded,
    diamondsCount: diamondsCount + (tierUp.upgraded ? tierEval.current.tierUpBonusDiamonds : 0),
    tierUp,
  };
}
// ===== [END SECTION] =====