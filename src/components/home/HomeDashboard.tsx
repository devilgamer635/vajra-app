// ===== [SECTION: HOME / HomeDashboard] =====
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  FileSpreadsheet,
  Flame,
  Target,
  CheckCircle2,
  Trophy,
  Award,
  Sparkles,
  Gem,
  Info,
  Clock,
  Users,
  Hash,
  Bot,
  Share2,
  Library,
  MessageSquare,
  Settings,
  Shield,
  Building2,
} from "lucide-react";
import { emitGemCredit, type GemCreditEventDetail } from "@/components/layout/GemBurstOverlay";
import { computeRankTier } from "@/config/gems.config";
import { loadSocialState, type LocalUserPrefs } from "@/lib/vajra/socialStorage";
import type { Profile, UserStats } from "@/types/database.types";

export interface RecentMockItem {
  id: string;
  title: string;
  exam_name: string;
  status: "in_progress" | "completed";
  score: number | null;
  max_score: number | null;
  accuracy_pct: number | null;
  questionCount: number;
}

interface HomeDashboardProps {
  profile: Profile;
  stats: UserStats;
  todaySolvedCount: number;
  recentMocks: RecentMockItem[];
  initialGemAward?: GemCreditEventDetail | null;
}

const QUICK_NAV_ITEMS = [
  {
    label: "Strike AI",
    sub: "Doubts & Derivations",
    href: "/strike-ai",
    icon: Bot,
    accent: "text-cyan-400 bg-cyan-500/10 border-cyan-400/25",
  },
  {
    label: "PYQ Archive",
    sub: "Chapter & Shift PYQs",
    href: "/pyq",
    icon: BookOpenCheck,
    accent: "text-sky-400 bg-sky-500/10 border-sky-400/25",
  },
  {
    label: "Tough Questions",
    sub: "Peer Problem Network",
    href: "/practice",
    icon: Share2,
    accent: "text-amber-400 bg-amber-500/10 border-amber-400/25",
  },
  {
    label: "Connect",
    sub: "Friends & Study Rooms",
    href: "/connect",
    icon: MessageSquare,
    accent: "text-emerald-400 bg-emerald-500/10 border-emerald-400/25",
  },
  {
    label: "Mock Arena",
    sub: "Exam-Adaptive CBT",
    href: "/mock",
    icon: FileSpreadsheet,
    accent: "text-indigo-400 bg-indigo-500/10 border-indigo-400/25",
  },
  {
    label: "Study Corner",
    sub: "Flashcards, Books & Timer",
    href: "/study-corner",
    icon: Library,
    accent: "text-violet-400 bg-violet-500/10 border-violet-400/25",
  },
  {
    label: "Settings & Stats",
    sub: "Profile, ID & Friends",
    href: "/settings",
    icon: Settings,
    accent: "text-slate-300 bg-slate-800 border-slate-700",
  },
];

function formatFocusedTime(totalMins: number): string {
  if (totalMins < 60) return `${totalMins}m`;
  const hrs = Math.floor(totalMins / 60);
  const rem = totalMins % 60;
  return rem > 0 ? `${hrs}h ${rem}m` : `${hrs}h`;
}

export function HomeDashboard({
  profile,
  stats,
  todaySolvedCount,
  recentMocks,
  initialGemAward,
}: HomeDashboardProps) {
  const [prefs, setPrefs] = useState<LocalUserPrefs>(() =>
    loadSocialState(profile.full_name || profile.username, profile.id)
  );
  const [liveSocialCounts, setLiveSocialCounts] = useState<{ friends: number; groups: number } | null>(null);

  useEffect(() => {
    const sync = () =>
      setPrefs(loadSocialState(profile.full_name || profile.username, profile.id));
    sync();
    window.addEventListener("vajra-social-updated", sync);
    fetch("/api/social", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.dbReady) {
          setLiveSocialCounts({
            friends: Array.isArray(d.friends) ? d.friends.length : 0,
            groups: Math.max(1, Array.isArray(d.groups) ? d.groups.length : 1),
          });
        }
      })
      .catch(() => {});
    return () => window.removeEventListener("vajra-social-updated", sync);
  }, [profile]);

  useEffect(() => {
    if (initialGemAward && initialGemAward.awarded > 0) {
      const t = setTimeout(() => emitGemCredit(initialGemAward), 300);
      return () => clearTimeout(t);
    }
  }, [initialGemAward]);

  const completedTestsCount = Math.max(
    stats.tests_given ?? 0,
    recentMocks.filter((m) => m.status === "completed").length
  );
  const pyqsSolvedCount = stats.total_correct ?? 0;
  const chaptersMasteredCount = stats.chapters_mastered ?? 0;
  const diamondsCount = profile.vajra_gems_balance ?? 0;
  const accuracyPct =
    stats.total_attempted > 0
      ? Math.round((stats.total_correct / stats.total_attempted) * 100)
      : 0;

  const rank = computeRankTier(profile.lifetime_gems ?? diamondsCount, accuracyPct);
  const totalFocusedMinutes = (stats.time_spent_minutes ?? 0) + (prefs.extraFocusMinutes ?? 0);
  const friendsKnownCount = liveSocialCounts ? liveSocialCounts.friends : Math.max(stats.competitors_known ?? 0, prefs.friends.length);
  const groupsJoinedCount = liveSocialCounts ? liveSocialCounts.groups : Math.max(stats.groups_joined ?? 0, prefs.groups.length);

  const displayName = profile.full_name || prefs.displayName || profile.username;
  const firstName = displayName.trim().split(" ")[0] || "Student";
  const coachingLabel = profile.coaching_institute || prefs.coachingName || "Other / Self-study";
  const classLabel = profile.student_class || prefs.studentClass || "12th";

  const goalTarget = Math.max(1, profile.daily_goal_questions || 20);
  const goalPct = Math.min(100, Math.round((todaySolvedCount / goalTarget) * 100));

  const SQUARE_STATS = [
    {
      label: "Streak",
      value: `${profile.daily_streak}d`,
      sub: `Best: ${profile.longest_streak}d`,
      icon: Flame,
      iconColor: "text-amber-400",
    },
    {
      label: "Time Focused",
      value: formatFocusedTime(totalFocusedMinutes),
      sub: "Deep study",
      icon: Clock,
      iconColor: "text-sky-400",
    },
    {
      label: "Mocks Given",
      value: String(completedTestsCount),
      sub: "CBT tests",
      icon: Trophy,
      iconColor: "text-indigo-400",
    },
    {
      label: "Chapter Progress",
      value: `${chaptersMasteredCount}/87`,
      sub: "Mastered",
      icon: Award,
      iconColor: "text-emerald-400",
    },
    {
      label: "PYQs Solved",
      value: String(pyqsSolvedCount),
      sub: stats.total_attempted > 0 ? `${accuracyPct}% accuracy` : "Start solving",
      icon: CheckCircle2,
      iconColor: "text-teal-400",
    },
    {
      label: "Diamonds",
      value: String(diamondsCount),
      sub: rank.current.name,
      icon: Gem,
      iconColor: "text-cyan-400",
    },
    {
      label: "Friends Known",
      value: String(friendsKnownCount),
      sub: "Peers connected",
      icon: Users,
      iconColor: "text-pink-400",
    },
    {
      label: "Groups Joined",
      value: String(groupsJoinedCount),
      sub: "Study rooms",
      icon: Hash,
      iconColor: "text-violet-400",
    },
  ];

  // Persist snapshot for Settings stats view
  useEffect(() => {
    try {
      localStorage.setItem(
        "vajra_live_stats_snapshot",
        JSON.stringify({
          displayName,
          coachingLabel,
          classLabel,
          levelName: rank.current.name,
          streak: profile.daily_streak,
          longestStreak: profile.longest_streak,
          focusedMinutes: totalFocusedMinutes,
          mocksGiven: completedTestsCount,
          chaptersMastered: chaptersMasteredCount,
          pyqsSolved: pyqsSolvedCount,
          accuracyPct,
          diamonds: diamondsCount,
          friendsKnown: friendsKnownCount,
          groupsJoined: groupsJoinedCount,
        })
      );
    } catch {
      // ignore
    }
  }, [
    displayName,
    coachingLabel,
    classLabel,
    rank.current.name,
    profile.daily_streak,
    profile.longest_streak,
    totalFocusedMinutes,
    completedTestsCount,
    chaptersMasteredCount,
    pyqsSolvedCount,
    accuracyPct,
    diamondsCount,
    friendsKnownCount,
    groupsJoinedCount,
  ]);

  return (
    <div className="mx-auto max-w-5xl space-y-7 pb-14 pt-1">
      {/* 1. WELCOME BANNER: NAME, COACHING, CLASS, LEVEL IN VAJRA & DAILY GOAL */}
      <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Welcome back, {firstName}
            </h1>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1 text-slate-300">
                <Building2 className="h-3.5 w-3.5 text-sky-400" />
                {coachingLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1 text-slate-300">
                Class {classLabel}
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-semibold"
                style={{
                  borderColor: `${rank.current.color}55`,
                  color: rank.current.color,
                  backgroundColor: "rgba(15, 23, 42, 0.9)",
                }}
              >
                <Shield className="h-3.5 w-3.5" />
                Level: {rank.current.name}
              </span>
            </div>
          </div>

          {/* Daily Goal Progress Pill */}
          <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/90 px-4 py-3 shrink-0">
            <Target className="h-5 w-5 text-emerald-400 shrink-0" />
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-4 text-xs">
                <span className="text-slate-400">Daily Goal</span>
                <span className="font-mono font-bold text-white">
                  {todaySolvedCount}/{goalTarget} Qs
                </span>
              </div>
              <div className="h-1.5 w-28 overflow-hidden rounded-full bg-slate-800">
                <div
                  style={{ width: `${goalPct}%` }}
                  className="h-full rounded-full bg-emerald-400 transition-all duration-200"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EQUAL SQUARE-SHAPED DASHBOARD STATS (8 TILES) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Your Performance Stats
          </h2>
          <Link href="/settings" className="text-xs font-medium text-sky-400 hover:text-sky-300">
            Edit Profile &amp; ID →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {SQUARE_STATS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="aspect-square flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0D1424] p-4 sm:p-5 hover:border-slate-700 transition"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-950">
                    <Icon className={`h-4 w-4 ${item.iconColor}`} />
                  </div>
                </div>

                <div>
                  <p className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-200">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400 truncate">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. QUICK NAVIGATION BELOW ALL STATS */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <Sparkles className="h-3.5 w-3.5 text-sky-400" />
          Quick Navigation
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {QUICK_NAV_ITEMS.map((nav) => {
            const Icon = nav.icon;
            return (
              <Link
                key={nav.href}
                href={nav.href}
                prefetch={true}
                className="group flex items-center justify-between rounded-2xl border border-slate-800 bg-[#0D1424] p-4 hover:border-sky-400/40 hover:-translate-y-0.5 transition"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${nav.accent}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-white">
                      {nav.label}
                    </p>
                    <p className="truncate text-xs text-slate-400">{nav.sub}</p>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-sky-400" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. RECENT MOCK TESTS (IF ANY) */}
      {recentMocks.length > 0 && (
        <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-sm font-semibold text-white">Recent Mock Tests</h2>
            <Link href="/mock" className="text-xs font-medium text-sky-400 hover:text-sky-300">
              View all
            </Link>
          </div>

          <div className="divide-y divide-slate-800/80">
            {recentMocks.map((mock) => (
              <Link
                key={mock.id}
                href={`/mock/${mock.id}`}
                className="flex items-center justify-between gap-4 py-3 transition-colors hover:text-white"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-slate-100">{mock.title}</p>
                  <p className="text-xs text-slate-400">
                    {mock.exam_name} · {mock.questionCount} Qs
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  {mock.status === "completed" ? (
                    <span className="font-mono text-xs font-semibold text-emerald-400">
                      {mock.score ?? 0}/{mock.max_score ?? 0}
                    </span>
                  ) : (
                    <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-medium text-amber-300">
                      Resume
                    </span>
                  )}
                  <ArrowRight className="h-4 w-4 text-slate-500" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 5. ABOUT VAJRA AT THE BOTTOM */}
      <section className="pt-2">
        <Link
          href="/about"
          prefetch={true}
          className="flex items-center justify-between rounded-2xl border border-slate-800 bg-[#0D1424]/80 px-5 py-4 hover:border-sky-400/40 transition"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/10 border border-sky-400/20 text-sky-400">
              <Info className="h-4 w-4" />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white">About Vajra</p>
              <p className="text-xs text-slate-400">
                Learn how Vajra works, how to earn Diamonds, and how to connect with study peers
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-slate-400" />
        </Link>
      </section>
    </div>
  );
}
// ===== [END SECTION] =====
