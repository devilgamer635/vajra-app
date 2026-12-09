// ===== [SECTION: CONFIG / gems.config] =====
export interface RankTierConfig {
  id: string;
  name: string;
  minLifetimeGems: number;
  minAccuracyPct: number;
  color: string;
  glow: string;
  tierUpBonusDiamonds: number;
}

export const GEMS_CONFIG = {
  currencyName: "Vajra Gems",
  currencySymbol: "💎",
  diamondName: "Diamond",
  /** 1 Diamond = 100 Vajra Gems (edit here to rebalance economy) */
  gemsPerDiamond: 100,

  /** Standard activity rewards (validated server-side) */
  rewards: {
    questionSolvedCorrect: 5,
    questionAttempted: 1,
    chapterCompleted: 40,
    mockTestCompleted: 50,
    mockTestMarksMultiplier: 0.5, // +0.5 gems per positive mark scored
    dailyLoginBase: 15,
    dailyStreakBonusPerDay: 5, // capped at +50/day
    dailyStreakBonusCap: 50,
    activeStudyPer10Min: 8,
  },

  /** Milestone rewards awarded as Diamonds (auto-converted to gems in ledger) */
  diamondMilestones: {
    perfectMockTest: 2,      // 2 Diamonds (200 Gems)
    streak7Days: 1,          // 1 Diamond (100 Gems)
    streak30Days: 5,         // 5 Diamonds (500 Gems)
    first100Pyqs: 2,         // 2 Diamonds (200 Gems)
  },

  /** Anti-abuse daily caps */
  dailyCaps: {
    maxTimeGemsPerDay: 64,       // max 80 mins/day of passive time gems
    maxQuestionGemsPerDay: 250,  // prevents bot farming
    maxTotalDailyGems: 1500,
  },
} as const;

export const RANK_TIERS: RankTierConfig[] = [
  { id: "quartz", name: "Quartz", minLifetimeGems: 0, minAccuracyPct: 0, color: "#94A3B8", glow: "rgba(148,163,184,0.4)", tierUpBonusDiamonds: 0 },
  { id: "topaz", name: "Topaz", minLifetimeGems: 500, minAccuracyPct: 35, color: "#FFB020", glow: "rgba(255,176,32,0.4)", tierUpBonusDiamonds: 1 },
  { id: "sapphire", name: "Sapphire", minLifetimeGems: 1500, minAccuracyPct: 45, color: "#3B82F6", glow: "rgba(59,130,246,0.45)", tierUpBonusDiamonds: 2 },
  { id: "emerald", name: "Emerald", minLifetimeGems: 3500, minAccuracyPct: 55, color: "#22FF88", glow: "rgba(34,255,136,0.45)", tierUpBonusDiamonds: 3 },
  { id: "ruby", name: "Ruby", minLifetimeGems: 7000, minAccuracyPct: 65, color: "#FF3DCB", glow: "rgba(255,61,203,0.45)", tierUpBonusDiamonds: 4 },
  { id: "diamond", name: "Diamond", minLifetimeGems: 14000, minAccuracyPct: 75, color: "#00E5FF", glow: "rgba(0,229,255,0.55)", tierUpBonusDiamonds: 5 },
  { id: "vajra_elite", name: "Vajra Elite", minLifetimeGems: 25000, minAccuracyPct: 82, color: "#E6F7FF", glow: "rgba(139,92,246,0.65)", tierUpBonusDiamonds: 10 },
];

export function computeRankTier(lifetimeGems: number, accuracyPct: number): {
  current: RankTierConfig;
  next: RankTierConfig | null;
  progressPct: number;
} {
  let current = RANK_TIERS[0];
  let next: RankTierConfig | null = RANK_TIERS[1] ?? null;

  for (let i = 0; i < RANK_TIERS.length; i++) {
    const tier = RANK_TIERS[i];
    if (lifetimeGems >= tier.minLifetimeGems && accuracyPct >= tier.minAccuracyPct) {
      current = tier;
      next = RANK_TIERS[i + 1] ?? null;
    }
  }

  if (!next) return { current, next: null, progressPct: 100 };

  const gemSpan = Math.max(1, next.minLifetimeGems - current.minLifetimeGems);
  const gemProgress = Math.min(100, Math.max(0, ((lifetimeGems - current.minLifetimeGems) / gemSpan) * 100));
  return { current, next, progressPct: Math.round(gemProgress) };
}
// ===== [END SECTION] =====