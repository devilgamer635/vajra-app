// ===== [SECTION: APP / home_page] =====
import React, { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { creditVajraGems } from "@/lib/gems/engine";
import { GEMS_CONFIG } from "@/config/gems.config";
import { HomeDashboard, type RecentActivityItem } from "@/components/home/HomeDashboard";
import {
  ExtraWidgets,
  type LeaderboardEntry,
  type NotebookQuestionItem,
} from "@/components/home/ExtraWidgets";
import { SkeletonCrystal } from "@/components/ui/SkeletonCrystal";
import type { GemCreditEventDetail } from "@/components/layout/GemBurstOverlay";
import type { Profile, UserStats } from "@/types/database.types";

function HomeSkeleton() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <SkeletonCrystal className="lg:col-span-8 h-52" />
        <SkeletonCrystal className="lg:col-span-4 h-52" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <SkeletonCrystal className="h-44" />
        <SkeletonCrystal className="h-44" />
        <SkeletonCrystal className="h-44" />
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3.5">
        {Array.from({ length: 6 }).map((_, i) => (
          <SkeletonCrystal key={i} className="h-28" />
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

  // Fetch or auto-create profile if missing
  let { data: profile } = await admin
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (!profile) {
    redirect("/auth?onboarding=google");
  }

  // Check & update Daily Streak + award Daily Login Gems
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

    // Check 7-day or 30-day Diamond streak milestones
    if (newStreak === 7) {
      await creditVajraGems({
        userId: user.id,
        amount: 0,
        isDiamond: true,
        diamondsCount: GEMS_CONFIG.diamondMilestones.streak7Days,
        reason: "streak_7_days_diamond",
        referenceId: "milestone_streak_7",
      });
    } else if (newStreak === 30) {
      await creditVajraGems({
        userId: user.id,
        amount: 0,
        isDiamond: true,
        diamondsCount: GEMS_CONFIG.diamondMilestones.streak30Days,
        reason: "streak_30_days_diamond",
        referenceId: "milestone_streak_30",
      });
    }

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

  // Parallel database queries for stats, today's goal, activity, leaderboard, bookmarks & errors
  const todayStartIso = `${todayStr}T00:00:00.000Z`;

  const [
    { data: statsRow },
    { count: todaySolvedCount },
    { data: activityRows },
    { data: leaderboardRows },
    { data: bookmarkRows },
    { data: wrongRows },
  ] = await Promise.all([
    admin.from("user_stats").select("*").eq("user_id", user.id).single(),
    supabase
      .from("question_attempts")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)
      .gte("attempted_at", todayStartIso),
    supabase
      .from("gem_ledger")
      .select("id, amount, is_diamond, diamonds_count, reason, created_at")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(5),
    supabase.rpc("get_leaderboard_preview", { limit_count: 5 }),
    supabase
      .from("bookmarks")
      .select(
        "question_id, questions(id, question_latex, year, chapters(slug, name, subjects(slug, exams(slug))))"
      )
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(4),
    supabase
      .from("question_attempts")
      .select(
        "question_id, questions(id, question_latex, year, chapters(slug, name, subjects(slug, exams(slug))))"
      )
      .eq("user_id", user.id)
      .eq("is_correct", false)
      .order("attempted_at", { ascending: false })
      .limit(8),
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

  // Normalize nested question rows safely without `any`
  const mapQuestionRows = (rows: unknown[] | null): NotebookQuestionItem[] => {
    const seen = new Set<string>();
    const items: NotebookQuestionItem[] = [];
    for (const raw of rows ?? []) {
      const r = raw as {
        questions?: {
          id: string;
          question_latex: string;
          year: number;
          chapters?: {
            slug: string;
            name: string;
            subjects?: { slug: string; exams?: { slug: string } };
          };
        };
      };
      const q = r.questions;
      if (!q || seen.has(q.id)) continue;
      seen.add(q.id);
      items.push({
        id: q.id,
        question_latex: q.question_latex,
        year: q.year,
        chapter_name: q.chapters?.name ?? "Chapter",
        chapter_slug: q.chapters?.slug ?? "kinematics",
        subject_slug: q.chapters?.subjects?.slug ?? "physics",
        exam_slug: q.chapters?.subjects?.exams?.slug ?? "jee-main",
      });
      if (items.length >= 4) break;
    }
    return items;
  };

  const revisionItems = mapQuestionRows(bookmarkRows);
  const errorNotebookItems = mapQuestionRows(wrongRows);

  return (
    <HomeDashboard
      profile={profile as Profile}
      stats={stats}
      todaySolvedCount={todaySolvedCount ?? 0}
      recentActivity={(activityRows as RecentActivityItem[]) ?? []}
      initialGemAward={initialGemAward}
    >
      <ExtraWidgets
        currentUsername={profile.username}
        streak={profile.daily_streak}
        testsGiven={stats.tests_given}
        totalCorrect={stats.total_correct}
        leaderboard={(leaderboardRows as LeaderboardEntry[]) ?? []}
        revisionItems={revisionItems}
        errorNotebookItems={errorNotebookItems}
      />
    </HomeDashboard>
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