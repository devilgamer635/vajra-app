// ===== [SECTION: HOME / HomeDashboard] =====
"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
  GraduationCap,
  Layers,
  WifiOff,
  RefreshCw,
} from "lucide-react";
import {
  emitGemCredit,
  type GemCreditEventDetail,
} from "@/components/layout/GemBurstOverlay";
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
    label: "PYQ Arena",
    sub: "Chapter & Shift PYQs",
    href: "/pyq",
    icon: BookOpenCheck,
    badge: "PYQ",
    accent: "text-sky-300 bg-sky-500/15 border-sky-400/35",
    glowHover: "hover:border-sky-400/50 hover:shadow-[0_0_20px_-6px_rgba(56,189,248,0.28)]",
  },
  {
    label: "Mock Arena",
    sub: "17-Exam Adaptive CBT",
    href: "/mock",
    icon: FileSpreadsheet,
    badge: "CBT",
    accent: "text-indigo-300 bg-indigo-500/15 border-indigo-400/35",
    glowHover: "hover:border-indigo-400/50 hover:shadow-[0_0_20px_-6px_rgba(129,140,248,0.28)]",
  },
  {
    label: "Strike AI",
    sub: "Doubts & Derivations",
    href: "/strike-ai",
    icon: Bot,
    badge: "AI",
    accent: "text-cyan-300 bg-cyan-500/15 border-cyan-400/35",
    glowHover: "hover:border-cyan-400/50 hover:shadow-[0_0_20px_-6px_rgba(34,211,238,0.28)]",
  },
  {
    label: "NETWORK",
    sub: "Peer Problem Network",
    href: "/practice",
    icon: Share2,
    badge: "PEER",
    accent: "text-amber-300 bg-amber-500/15 border-amber-400/35",
    glowHover: "hover:border-amber-400/50 hover:shadow-[0_0_20px_-6px_rgba(251,191,36,0.28)]",
  },
  {
    label: "Connect",
    sub: "Friends & Study Rooms",
    href: "/connect",
    icon: MessageSquare,
    badge: "LIVE",
    accent: "text-emerald-300 bg-emerald-500/15 border-emerald-400/35",
    glowHover: "hover:border-emerald-400/50 hover:shadow-[0_0_20px_-6px_rgba(52,211,153,0.28)]",
  },
  {
    label: "Study Corner",
    sub: "Coaching, Mentors, Syllabus & Tools",
    href: "/study-corner",
    icon: Library,
    badge: "TOOLS",
    accent: "text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/35",
    glowHover: "hover:border-fuchsia-400/50 hover:shadow-[0_0_20px_-6px_rgba(232,121,249,0.28)]",
  },
  {
    label: "Settings & Stats",
    sub: "Profile, Exams & ID",
    href: "/settings",
    icon: Settings,
    badge: "ID",
    accent: "text-slate-200 bg-slate-800/90 border-slate-700",
    glowHover: "hover:border-sky-400/40 hover:shadow-[0_0_20px_-6px_rgba(56,189,248,0.22)]",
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
  const router = useRouter();
  const [prefs, setPrefs] = useState<LocalUserPrefs>(() =>
    loadSocialState(profile.full_name || profile.username, profile.id)
  );
  const [liveSocialCounts, setLiveSocialCounts] = useState<{
    friends: number;
    groups: number;
  } | null>(null);
  const [isOffline, setIsOffline] = useState(false);
  const [syncSlow, setSyncSlow] = useState(false);
  const [retrying, setRetrying] = useState(false);

  const syncSocialCounts = useCallback(async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);
    try {
      setSyncSlow(false);
      const r = await fetch("/api/social", {
        cache: "no-store",
        signal: controller.signal,
      });
      if (!r.ok) return;
      const d = await r.json();
      if (d?.dbReady) {
        setLiveSocialCounts({
          friends: Array.isArray(d.friends) ? d.friends.length : 0,
          groups: Math.max(1, Array.isArray(d.groups) ? d.groups.length : 1),
        });
      }
    } catch {
      if (typeof navigator !== "undefined" && !navigator.onLine) {
        setIsOffline(true);
      } else {
        setSyncSlow(true);
      }
    } finally {
      clearTimeout(timeoutId);
    }
  }, []);

  useEffect(() => {
    const syncLocal = () =>
      setPrefs(loadSocialState(profile.full_name || profile.username, profile.id));
    syncLocal();
    void syncSocialCounts();

    const handleOnline = () => {
      setIsOffline(false);
      setSyncSlow(false);
      void syncSocialCounts();
      router.refresh();
    };
    const handleOffline = () => setIsOffline(true);

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setIsOffline(true);
    }

    window.addEventListener("vajra-social-updated", syncLocal);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("vajra-social-updated", syncLocal);
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [profile, router, syncSocialCounts]);

  useEffect(() => {
    if (initialGemAward && initialGemAward.awarded > 0) {
      const t = setTimeout(() => emitGemCredit(initialGemAward), 300);
      return () => clearTimeout(t);
    }
  }, [initialGemAward]);

  const handleRetrySync = async () => {
    setRetrying(true);
    setIsOffline(typeof navigator !== "undefined" ? !navigator.onLine : false);
    await syncSocialCounts();
    router.refresh();
    setTimeout(() => setRetrying(false), 500);
  };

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
  const rankName = rank.current.name;
  const rankColor = rank.current.color;

  const totalFocusedMinutes =
    (stats.time_spent_minutes ?? 0) + (prefs.extraFocusMinutes ?? 0);
  const friendsKnownCount = liveSocialCounts
    ? liveSocialCounts.friends
    : Math.max(stats.competitors_known ?? 0, prefs.friends.length);
  const groupsJoinedCount = liveSocialCounts
    ? liveSocialCounts.groups
    : Math.max(stats.groups_joined ?? 0, prefs.groups.length);

  const displayName = profile.full_name || prefs.displayName || profile.username;
  const firstName = displayName.trim().split(" ")[0] || "Student";
  const coachingLabel =
    profile.coaching_institute || prefs.coachingName || "Other / Self-study";
  const classLabel = profile.student_class || prefs.studentClass || "12th";
  const streamLabel = profile.stream || "PCM";
  const targetExams =
    Array.isArray(profile.target_exams) && profile.target_exams.length > 0
      ? profile.target_exams
      : ["JEE Main"];

  const goalTarget = Math.max(1, profile.daily_goal_questions || 20);
  const goalPct = Math.min(100, Math.round((todaySolvedCount / goalTarget) * 100));

  const COMPACT_STATS = [
    {
      label: "Streak",
      value: `${profile.daily_streak}d`,
      sub: `Best ${profile.longest_streak}d`,
      icon: Flame,
      iconColor: "text-amber-400",
      neonBorder: "hover:border-amber-400/45",
      pillBg: "bg-amber-500/10 border-amber-400/25",
    },
    {
      label: "Focused",
      value: formatFocusedTime(totalFocusedMinutes),
      sub: "Deep study",
      icon: Clock,
      iconColor: "text-sky-400",
      neonBorder: "hover:border-sky-400/45",
      pillBg: "bg-sky-500/10 border-sky-400/25",
    },
    {
      label: "Mocks",
      value: String(completedTestsCount),
      sub: "CBT tests",
      icon: Trophy,
      iconColor: "text-indigo-400",
      neonBorder: "hover:border-indigo-400/45",
      pillBg: "bg-indigo-500/10 border-indigo-400/25",
    },
    {
      label: "Chapters",
      value: `${chaptersMasteredCount}/87`,
      sub: "Mastered",
      icon: Award,
      iconColor: "text-emerald-400",
      neonBorder: "hover:border-emerald-400/45",
      pillBg: "bg-emerald-500/10 border-emerald-400/25",
    },
    {
      label: "PYQs Solved",
      value: String(pyqsSolvedCount),
      sub: stats.total_attempted > 0 ? `${accuracyPct}% acc` : "Ready",
      icon: CheckCircle2,
      iconColor: "text-teal-300",
      neonBorder: "hover:border-teal-400/45",
      pillBg: "bg-teal-500/10 border-teal-400/25",
    },
    {
      label: "Diamonds",
      value: String(diamondsCount),
      sub: rankName,
      icon: Gem,
      iconColor: "text-cyan-300",
      neonBorder: "hover:border-cyan-400/45",
      pillBg: "bg-cyan-500/10 border-cyan-400/25",
    },
    {
      label: "Friends",
      value: String(friendsKnownCount),
      sub: "Peers",
      icon: Users,
      iconColor: "text-pink-400",
      neonBorder: "hover:border-pink-400/45",
      pillBg: "bg-pink-500/10 border-pink-400/25",
    },
    {
      label: "Groups",
      value: String(groupsJoinedCount),
      sub: "Rooms",
      icon: Hash,
      iconColor: "text-violet-400",
      neonBorder: "hover:border-violet-400/45",
      pillBg: "bg-violet-500/10 border-violet-400/25",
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
          streamLabel,
          targetExams,
          levelName: rankName,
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
    streamLabel,
    targetExams,
    rankName,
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
    <div className="mx-auto max-w-5xl space-y-5 pb-10 pt-1">
      {/* NETWORK RESILIENCE BANNER */}
      {(isOffline || syncSlow) && (
        <div className="vajra-enter flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-400/30 bg-amber-500/10 px-3.5 py-2 text-xs text-amber-200">
          <div className="flex items-center gap-2">
            <WifiOff className="h-3.5 w-3.5 shrink-0 text-amber-300" />
            <span>
              {isOffline
                ? "You are offline — showing saved dashboard stats."
                : "Network is slow — some live counts are using cached data."}
            </span>
          </div>
          <button
            type="button"
            onClick={handleRetrySync}
            disabled={retrying}
            className="inline-flex items-center gap-1 rounded-lg border border-amber-400/35 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-200 hover:bg-amber-500/25 active:scale-95 transition"
          >
            <RefreshCw className={`h-3 w-3 ${retrying ? "animate-spin" : ""}`} />
            {retrying ? "Syncing..." : "Retry"}
          </button>
        </div>
      )}

      {/* 1. HERO WELCOME + ACADEMIC IDENTITY (READ-ONLY ON HOME) */}
      <section className="vajra-enter relative overflow-hidden rounded-2xl border border-sky-400/20 bg-gradient-to-br from-[#101A33] via-[#0D1424] to-[#0B101D] p-4 sm:p-5 shadow-[0_0_32px_-12px_rgba(56,189,248,0.22)]">
        <div className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-gradient-to-tr from-fuchsia-500/15 via-cyan-400/15 to-transparent blur-2xl" />
        <div className="pointer-events-none absolute -left-12 -bottom-12 h-32 w-32 rounded-full bg-gradient-to-tr from-sky-500/15 via-indigo-500/10 to-transparent blur-2xl" />

        <div className="relative flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-2.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-cyan-300">
                <Sparkles className="h-2.5 w-2.5" /> Student Command Center
              </span>
              <span
                className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold"
                style={{
                  borderColor: `${rankColor}66`,
                  color: rankColor,
                  backgroundColor: "rgba(9, 14, 28, 0.88)",
                }}
              >
                <Shield className="h-2.5 w-2.5" />
                {rankName}
              </span>
            </div>

            <h1 className="vajra-text-enter font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
              Welcome back,{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-indigo-300 bg-clip-text text-transparent">
                {firstName}
              </span>
            </h1>

            {/* Class, Stream & Targeted Exams (Editable only in Settings) */}
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-950/85 px-2.5 py-1 text-slate-200 font-medium">
                <GraduationCap className="h-3.5 w-3.5 text-indigo-400" />
                {classLabel === "Dropper" ? "Dropper" : `Class ${classLabel}`}
              </span>

              <span className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 text-cyan-200 font-semibold">
                <Layers className="h-3.5 w-3.5 text-cyan-300" />
                {streamLabel}
              </span>

              {targetExams.map((exam) => (
                <span
                  key={exam}
                  className="inline-flex items-center gap-1 rounded-lg border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 text-sky-200 font-medium"
                >
                  <Target className="h-3 w-3 text-sky-300" />
                  {exam}
                </span>
              ))}

              <span className="inline-flex items-center gap-1 rounded-lg border border-slate-800/90 bg-slate-950/70 px-2 py-1 text-slate-400">
                <Building2 className="h-3 w-3 text-slate-400" />
                {coachingLabel}
              </span>
            </div>
          </div>

          {/* Compact Daily Goal Card */}
          <div className="flex items-center gap-3 rounded-xl border border-emerald-400/25 bg-gradient-to-r from-slate-950/95 to-[#0B1726]/95 px-3.5 py-2.5 shrink-0 transition-colors hover:border-emerald-400/45">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
              <Target className="h-4 w-4" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-3 text-[11px]">
                <span className="font-medium text-slate-400">Daily Goal</span>
                <span className="font-mono font-bold text-emerald-300">
                  {todaySolvedCount}/{goalTarget} · {goalPct}%
                </span>
              </div>
              <div className="h-1.5 w-32 overflow-hidden rounded-full bg-slate-800/90">
                <div
                  style={{ width: `${goalPct}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-300 transition-all duration-500 ease-out"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BALANCED, COMPACT STAT CARDS (2x4 ON MOBILE, 4x2 ON TABLET/DESKTOP) */}
      <section className="vajra-enter space-y-2.5" style={{ animationDelay: "60ms" }}>
        <div className="flex items-center justify-between">
          <h2 className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Performance Snapshot
          </h2>
          <Link
            href="/settings"
            className="text-[11px] font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
          >
            Edit Profile &amp; Exams →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {COMPACT_STATS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                style={{ animationDelay: `${75 + idx * 25}ms` }}
                className={`vajra-enter group flex items-center justify-between gap-2.5 rounded-xl border border-slate-800/90 bg-gradient-to-br from-[#10182C] to-[#0B101D] px-3 py-2.5 transition-all duration-200 hover:-translate-y-0.5 ${item.neonBorder}`}
              >
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400 truncate">
                    {item.label}
                  </p>
                  <p className="mt-0.5 font-mono text-base sm:text-lg font-bold leading-tight text-white truncate">
                    {item.value}
                  </p>
                  <p className="text-[10px] text-slate-400 truncate">{item.sub}</p>
                </div>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-transform duration-200 group-hover:scale-105 ${item.pillBg}`}
                >
                  <Icon className={`h-4 w-4 ${item.iconColor}`} />
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. SNAPPY QUICK NAVIGATION */}
      <section className="vajra-enter space-y-2.5" style={{ animationDelay: "120ms" }}>
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
          Quick Navigation
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {QUICK_NAV_ITEMS.map((nav, idx) => {
            const Icon = nav.icon;
            return (
              <Link
                key={nav.href}
                href={nav.href}
                prefetch={true}
                style={{ animationDelay: `${140 + idx * 25}ms` }}
                className={`vajra-enter touch-manipulation group flex items-center justify-between gap-2 rounded-xl border border-slate-800/90 bg-gradient-to-r from-[#0F172A] via-[#0D1424] to-[#0B111E] px-3 py-2.5 transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98] ${nav.glowHover}`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-transform duration-150 group-hover:scale-105 ${nav.accent}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate font-display text-xs sm:text-sm font-bold text-white group-hover:text-cyan-200 transition-colors">
                        {nav.label}
                      </p>
                      <span className="hidden sm:inline-block rounded bg-slate-900/90 px-1.5 py-0.2 text-[9px] font-mono font-semibold text-slate-400 border border-slate-800">
                        {nav.badge}
                      </span>
                    </div>
                    <p className="truncate text-[10px] sm:text-[11px] text-slate-400">
                      {nav.sub}
                    </p>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. RECENT MOCK TESTS */}
      {recentMocks.length > 0 && (
        <section className="vajra-enter rounded-xl border border-indigo-400/20 bg-gradient-to-b from-[#0F172A] to-[#0B111E] p-4">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="font-display text-xs font-semibold uppercase tracking-wider text-indigo-300">
              Recent Mock Tests
            </h2>
            <Link
              href="/mock"
              className="text-[11px] font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              View all →
            </Link>
          </div>

          <div className="divide-y divide-slate-800/80">
            {recentMocks.map((mock) => (
              <Link
                key={mock.id}
                href={`/mock/${mock.id}`}
                className="group flex items-center justify-between gap-3 py-2.5 transition-colors hover:text-white active:opacity-80"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs sm:text-sm font-medium text-slate-100 group-hover:text-cyan-200 transition-colors">
                    {mock.title}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {mock.exam_name} · {mock.questionCount} Qs
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {mock.status === "completed" ? (
                    <span className="rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                      {mock.score ?? 0}/{mock.max_score ?? 0}
                    </span>
                  ) : (
                    <span className="rounded-full border border-amber-400/30 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                      Resume
                    </span>
                  )}
                  <ArrowRight className="h-3.5 w-3.5 text-slate-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 5. ABOUT VAJRA STRIP */}
      <section className="vajra-enter pt-0.5" style={{ animationDelay: "200ms" }}>
        <Link
          href="/about"
          prefetch={true}
          className="touch-manipulation group flex items-center justify-between rounded-xl border border-slate-800/90 bg-gradient-to-r from-[#0F172A]/90 via-[#0D1424]/90 to-[#11182C]/90 px-4 py-3 transition-all duration-150 hover:border-cyan-400/40 active:scale-[0.99]"
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-500/10 text-cyan-300 transition-transform duration-150 group-hover:scale-105">
              <Info className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="font-display text-xs sm:text-sm font-bold text-white group-hover:text-cyan-200 transition-colors">
                About Vajra
              </p>
              <p className="truncate text-[11px] text-slate-400">
                How Vajra works, earning Diamonds, and connecting with study peers
              </p>
            </div>
          </div>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
        </Link>
      </section>
    </div>
  );
}
// ===== [END SECTION] =====