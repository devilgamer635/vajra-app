// ===== [SECTION: APP / home_page] =====
import React from "react";
import { redirect } from "next/navigation";
import { getCachedUserAndProfile } from "@/lib/auth/session";
import { createAdminClient } from "@/lib/supabase/admin";
import { creditVajraGems } from "@/lib/gems/engine";
import { GEMS_CONFIG } from "@/config/gems.config";
import { packStoreMetadata, parseStoreMetadata } from "@/config/store.config";
import { HomeDashboard, type RecentMockItem } from "@/components/home/HomeDashboard";
import type { GemCreditEventDetail } from "@/components/layout/GemBurstOverlay";
import type { Profile, UserStats } from "@/types/database.types";

interface MockSummaryRow {
  id: string;
  title: string;
  exam_name: string;
  status: string;
  score: number | null;
  max_score: number | null;
  accuracy_pct: number | null;
  question_count: number;
}

export default async function HomePage() {
  const { user, profile: cachedProfile } = await getCachedUserAndProfile();
  if (!user) redirect("/auth");

  let profile = cachedProfile;
  const admin = createAdminClient();

  if (!profile) {
    const { data } = await admin.from("profiles").select("*").eq("id", user.id).single();
    if (!data) redirect("/auth?onboarding=google");
    profile = data as Profile;
  }

  const todayStr = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  let initialGemAward: GemCreditEventDetail | null = null;

  if (profile.last_active_date !== todayStr) {
    const twoDaysAgo = new Date(Date.now() - 2 * 86_400_000).toISOString().slice(0, 10);
    let newStreak = profile.last_active_date === yesterday ? profile.daily_streak + 1 : 1;
    // Auto-activate Streak Freeze if user missed exactly 1 day and holds freezes
    if (profile.last_active_date === twoDaysAgo && profile.daily_streak > 0) {
      const currentMeta = (user.user_metadata || {}) as Record<string, unknown>;
      const storeState = parseStoreMetadata(currentMeta.vajra_store);
      if (storeState.streakFreezes > 0) {
        newStreak = profile.daily_streak + 1;
        storeState.streakFreezes -= 1;
        await admin.auth.admin.updateUserById(user.id, {
          user_metadata: { ...currentMeta, vajra_store: packStoreMetadata(storeState) },
        });
      }
    }
    const newLongest = Math.max(profile.longest_streak, newStreak);

    await admin
      .from("profiles")
      .update({
        daily_streak: newStreak,
        longest_streak: newLongest,
        last_active_date: todayStr,
      })
      .eq("id", user.id);

    profile = {
      ...profile,
      daily_streak: newStreak,
      longest_streak: newLongest,
      last_active_date: todayStr,
    };

    const streakBonus = Math.min(
      GEMS_CONFIG.rewards.dailyStreakBonusCap,
      newStreak * GEMS_CONFIG.rewards.dailyStreakBonusPerDay
    );
    const creditRes = await creditVajraGems({
      userId: user.id,
      amount: GEMS_CONFIG.rewards.dailyLoginBase + streakBonus,
      reason: "daily_login_streak",
      referenceId: `daily_${todayStr}`,
    });

    if (creditRes.awarded > 0) {
      initialGemAward = {
        awarded: creditRes.awarded,
        newBalance: creditRes.newBalance,
        isDiamond: creditRes.isDiamond,
        diamondsCount: creditRes.diamondsCount,
        tierUp: creditRes.tierUp,
      };
      profile.vajra_gems_balance = creditRes.newBalance;
      profile.lifetime_gems = creditRes.lifetimeGems;
    }
  }

  const todayStartIso = `${todayStr}T00:00:00.000Z`;

  const [{ data: statsRow }, { count: todaySolvedCount }, { data: mockRows }] =
    await Promise.all([
      admin.from("user_stats").select("*").eq("user_id", user.id).single(),
      admin
        .from("question_attempts")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id)
        .gte("attempted_at", todayStartIso),
      admin
        .from("mock_sessions")
        .select("id, title, exam_name, status, score, max_score, accuracy_pct, question_count")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false })
        .limit(4),
    ]);

  const stats: UserStats = statsRow ?? {
    user_id: user.id,
    chapters_mastered: 0,
    topics_done: 0,
    time_spent_minutes: 0,
    tests_given: 0,
    competitors_known: 0,
    groups_joined: 0,
    total_attempted: 0,
    total_correct: 0,
  };

  const recentMocks: RecentMockItem[] = (
    (mockRows as MockSummaryRow[] | null) ?? []
  ).map((m) => ({
    id: m.id,
    title: m.title,
    exam_name: m.exam_name,
    status: m.status === "completed" ? "completed" : "in_progress",
    score: m.score,
    max_score: m.max_score,
    accuracy_pct: m.accuracy_pct,
    questionCount: Number(m.question_count) || 0,
  }));

  return (
    <HomeDashboard
      profile={profile}
      stats={stats}
      todaySolvedCount={todaySolvedCount ?? 0}
      recentMocks={recentMocks}
      initialGemAward={initialGemAward}
    />
  );
}
// ===== [END SECTION] =====
