// ===== [SECTION: APP / home_page] =====
import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { creditVajraGems } from "@/lib/gems/engine";
import { GEMS_CONFIG } from "@/config/gems.config";
import { HomeDashboard, type RecentMockItem } from "@/components/home/HomeDashboard";
import { SkeletonCrystal } from "@/components/ui/SkeletonCrystal";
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

function HomeSkeleton() {
  return (
    <div className="mx-auto max-w-5xl space-y-6 pt-2">
      <SkeletonCrystal className="h-16" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <SkeletonCrystal className="h-48" />
        <SkeletonCrystal className="h-48" />
      </div>
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <SkeletonCrystal key={i} className="h-24" />
        ))}
      </div>
    </div>
  );
}

async function HomeContent() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth");

  const admin = createAdminClient();
  let { data: profile } = await admin
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile) {
    redirect("/auth?onboarding=google");
  }

  const todayStr = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  let initialGemAward: GemCreditEventDetail | null = null;

  if (profile.last_active_date !== todayStr) {
    const newStreak = profile.last_active_date === yesterday ? profile.daily_streak + 1 : 1;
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
      supabase
        .from("question_attempts")
        .select("id", { count: "exact", head: true })
        .eq("user_id", user.id)
        .gte("attempted_at", todayStartIso),
      supabase.rpc("get_recent_mock_summaries", { p_limit: 4 }),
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
      profile={profile as Profile}
      stats={stats}
      todaySolvedCount={todaySolvedCount ?? 0}
      recentMocks={recentMocks}
      initialGemAward={initialGemAward}
    />
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <HomeContent />
    </Suspense>
  );
}
// ===== [END SECTION] =====