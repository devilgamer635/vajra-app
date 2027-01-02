/* eslint-disable @next/next/no-img-element */
"use client";

// ===== [SECTION: HOME / HomeDashboard] =====

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpenCheck,
  Bot,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  FileText,
  Flame,
  Gem,
  Headphones,
  Library,
  MessageSquare,
  RefreshCw,
  Send,
  Settings,
  Share2,
  Shield,
  Sparkles,
  Trophy,
  Users,
  WifiOff,
  Zap,
} from "lucide-react";
import { VajraDiamondIcon } from "@/components/ui/VajraDiamondIcon";
import { ExamCountdown2027Card } from "@/components/home/ExamCountdown2027Card";
import { AdaptiveFixThreeCard } from "@/components/home/AdaptiveFixThreeCard";
import {
  emitGemCredit,
  type GemCreditEventDetail,
} from "@/components/layout/GemBurstOverlay";
import { computeRankTier } from "@/config/gems.config";
import { getStoreItem } from "@/config/store.config";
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

export interface HomeLiveMeta {
  avatarUrl: string;
  equippedFrame: string;
  equippedTitle: string;
  streakFreezes: number;
  globalRank: number;
  totalScholars: number;
  daily5Done: boolean;
  daily5Score: number | null;
}

interface HomeDashboardProps {
  profile: Profile;
  stats: UserStats;
  todaySolvedCount: number;
  recentMocks: RecentMockItem[];
  initialGemAward?: GemCreditEventDetail | null;
  liveMeta?: HomeLiveMeta;
}

const QUICK_LINKS = [
  {
    label: "PYQ Arena",
    slogan: "1,790+ Official Shift PYQs",
    href: "/pyq",
    icon: BookOpenCheck,
    iconBox:
      "border-sky-400/30 bg-sky-500/15 text-sky-300 group-hover:bg-sky-400 group-hover:text-slate-950",
    glow: "hover:border-sky-400/40 hover:shadow-[0_18px_50px_-18px_rgba(56,189,248,0.35)]",
    orb: "bg-sky-500/20",
  },
  {
    label: "Mock Arena",
    slogan: "CBT Papers & Forensics",
    href: "/mock",
    icon: FileSpreadsheet,
    iconBox:
      "border-indigo-400/30 bg-indigo-500/15 text-indigo-300 group-hover:bg-indigo-400 group-hover:text-slate-950",
    glow: "hover:border-indigo-400/40 hover:shadow-[0_18px_50px_-18px_rgba(129,140,248,0.35)]",
    orb: "bg-indigo-500/20",
  },
  {
    label: "Strike AI",
    slogan: "Instant PCM Doubt Studio",
    href: "/strike-ai",
    icon: Bot,
    iconBox:
      "border-cyan-400/30 bg-cyan-500/15 text-cyan-300 group-hover:bg-cyan-400 group-hover:text-slate-950",
    glow: "hover:border-cyan-400/40 hover:shadow-[0_18px_50px_-18px_rgba(34,211,238,0.35)]",
    orb: "bg-cyan-500/20",
  },
  {
    label: "Study Corner",
    slogan: "Mastery, Notes & Sprints",
    href: "/study-corner",
    icon: Library,
    iconBox:
      "border-violet-400/30 bg-violet-500/15 text-violet-300 group-hover:bg-violet-400 group-hover:text-slate-950",
    glow: "hover:border-violet-400/40 hover:shadow-[0_18px_50px_-18px_rgba(167,139,250,0.35)]",
    orb: "bg-violet-500/20",
  },
  {
    label: "Connect 2.0",
    slogan: "PYQ Cards, Polls & Rooms",
    href: "/connect",
    icon: MessageSquare,
    iconBox:
      "border-emerald-400/30 bg-emerald-500/15 text-emerald-300 group-hover:bg-emerald-400 group-hover:text-slate-950",
    glow: "hover:border-emerald-400/40 hover:shadow-[0_18px_50px_-18px_rgba(52,211,153,0.35)]",
    orb: "bg-emerald-500/20",
  },
  {
    label: "Settings",
    slogan: "Profile, Cosmetics & Sync",
    href: "/settings",
    icon: Settings,
    iconBox:
      "border-amber-400/30 bg-amber-500/15 text-amber-300 group-hover:bg-amber-400 group-hover:text-slate-950",
    glow: "hover:border-amber-400/40 hover:shadow-[0_18px_50px_-18px_rgba(251,191,36,0.3)]",
    orb: "bg-amber-500/20",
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
  liveMeta,
}: HomeDashboardProps) {
  const router = useRouter();
  const [prefs, setPrefs] = useState<LocalUserPrefs>(() =>
    loadSocialState(profile.full_name || profile.username, profile.id)
  );
  const [liveSocialCounts, setLiveSocialCounts] = useState<{
    friends: number;
    groups: number;
  } | null>(null);
  const [liveGems, setLiveGems] = useState<number>(profile.vajra_gems_balance ?? 0);
  const [quickDoubt, setQuickDoubt] = useState("");
  const [isOffline, setIsOffline] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [isFirstVisit, setIsFirstVisit] = useState(false);

  const syncSocialCounts = useCallback(async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);
    try {
      const res = await fetch("/api/social", {
        cache: "no-store",
        signal: controller.signal,
      });
      if (!res.ok) return;
      const data = await res.json();
      setLiveSocialCounts({
        friends: Array.isArray(data.friends) ? data.friends.length : 0,
        groups: Array.isArray(data.groups) ? data.groups.length : 0,
      });
    } catch {
      // silent fallback
    } finally {
      clearTimeout(timeoutId);
    }
  }, []);

  useEffect(() => {
    if (initialGemAward && initialGemAward.awarded > 0) {
      const t = setTimeout(() => emitGemCredit(initialGemAward), 400);
      return () => clearTimeout(t);
    }
  }, [initialGemAward]);

  useEffect(() => {
    setLiveGems(profile.vajra_gems_balance ?? 0);
  }, [profile.vajra_gems_balance]);

  useEffect(() => {
    const onGemBalance = (e: Event) => {
      const nb = (e as CustomEvent<{ newBalance?: number }>).detail?.newBalance;
      if (typeof nb === "number") setLiveGems(nb);
    };
    window.addEventListener("VIRTUS:gem-balance", onGemBalance);
    return () => window.removeEventListener("VIRTUS:gem-balance", onGemBalance);
  }, []);

  useEffect(() => {
    setPrefs(loadSocialState(profile.full_name || profile.username, profile.id));
    void syncSocialCounts();
    const handleOnline = () => {
      setIsOffline(false);
      void syncSocialCounts();
    };
    const handleOffline = () => setIsOffline(true);
    setIsOffline(typeof navigator !== "undefined" && !navigator.onLine);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [profile.full_name, profile.username, profile.id, syncSocialCounts]);

  useEffect(() => {
    const key = "virtus_welcomed_" + (profile?.id || "user");
    if (!localStorage.getItem(key)) {
      setIsFirstVisit(true);
      localStorage.setItem(key, "1");
    }
  }, [profile?.id]);

  const targetExams = useMemo(
    () =>
      Array.isArray(profile.target_exams) && profile.target_exams.length > 0
        ? profile.target_exams
        : ["JEE Main"],
    [profile.target_exams]
  );

  const displayName = profile.full_name || prefs.displayName || profile.username;
  const firstName = displayName.trim().split(" ")[0] || "Scholar";
  const initials = displayName
    .split(/\s+/)
    .map((w) => w[0] || "")
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const coachingLabel = profile.coaching_institute || prefs.coachingName || "Self-study";
  const classLabel = profile.student_class || prefs.studentClass || "12th";
  const streamLabel = profile.stream || "PCM";

  const frameItem = getStoreItem(liveMeta?.equippedFrame || "frame_default");
  const titleItem = getStoreItem(liveMeta?.equippedTitle || "title_none");

  const totalFocusedMinutes =
    (stats.time_spent_minutes ?? 0) + (prefs.extraFocusMinutes ?? 0);
  const completedTestsCount = Math.max(
    stats.tests_given ?? 0,
    recentMocks.filter((m) => m.status === "completed").length
  );
  const chaptersMasteredCount = stats.chapters_mastered ?? 0;
  const pyqsSolvedCount = stats.total_correct ?? 0;
  const accuracyPct =
    stats.total_attempted > 0
      ? Math.round((stats.total_correct / stats.total_attempted) * 100)
      : 0;
  const rankName = computeRankTier(
    Math.max(profile.lifetime_gems ?? 0, liveGems),
    accuracyPct
  ).current.name;
  const friendsKnownCount = liveSocialCounts
    ? liveSocialCounts.friends
    : Math.max(stats.competitors_known ?? 0, prefs.friends.length);
  const groupsJoinedCount = liveSocialCounts
    ? liveSocialCounts.groups
    : Math.max(stats.groups_joined ?? 0, prefs.groups.length);

  const goalTarget = Math.max(1, profile.daily_goal_questions || 20);
  const goalPct = Math.min(100, Math.round((todaySolvedCount / goalTarget) * 100));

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
          diamonds: liveGems,
          friendsKnown: friendsKnownCount,
          groupsJoined: groupsJoinedCount,
          globalRank: liveMeta?.globalRank ?? null,
        })
      );
    } catch {
      /* ignore */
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
    liveGems,
    friendsKnownCount,
    groupsJoinedCount,
    liveMeta?.globalRank,
  ]);

  const COMMAND_STRIP = [
    {
      href: "/daily-5",
      title: "VAJRA Daily 5",
      sub: liveMeta?.daily5Done
        ? `Done (${liveMeta.daily5Score ?? 0}/20)`
        : "+25 Gems Ready Today",
      icon: Flame,
      accent: liveMeta?.daily5Done
        ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-300"
        : "border-amber-400/45 bg-amber-500/15 text-amber-200",
    },
    {
      href: "/study-corner/formula-sprint",
      title: "Formula Sprint",
      sub: "2-Min PCM Blitzer",
      icon: Zap,
      accent: "border-sky-400/40 bg-sky-500/10 text-sky-200",
    },
    {
      href: "/study-corner/study-rooms",
      title: "Pomodoro Rooms",
      sub: "Live Squads +20 Gems",
      icon: Headphones,
      accent: "border-emerald-400/40 bg-emerald-500/10 text-emerald-200",
    },
    {
      href: "/mock/custom",
      title: "Custom PDF Test",
      sub: "Chapter CBT & Print",
      icon: FileText,
      accent: "border-indigo-400/40 bg-indigo-500/10 text-indigo-200",
    },
    {
      href: "/store",
      title: "Gem Store",
      sub: `${liveMeta?.streakFreezes ?? 0}/5 Freezes \u00b7 Themes`,
      icon: Gem,
      accent: "border-cyan-400/40 bg-cyan-500/10 text-cyan-200",
    },
    {
      href: "/share-card",
      title: "Share Progress",
      sub: "1080p Story Card",
      icon: Share2,
      accent: "border-fuchsia-400/40 bg-fuchsia-500/10 text-fuchsia-200",
    },
  ];

  const STATS_GRID = [
    {
      label: "Streak",
      href: "/daily-5",
      value: `${profile.daily_streak}d`,
      sub: `Best ${profile.longest_streak}d \u00b7 ${liveMeta?.streakFreezes ?? 0} Freeze`,
      icon: Flame,
      isDiamond: false,
      badge: "bg-amber-500/15 text-amber-300 border-amber-400/25",
      hover: "hover:border-amber-400/45",
    },
    {
      label: "Focused",
      href: "/study-corner/study-rooms",
      value: formatFocusedTime(totalFocusedMinutes),
      sub: "Pomodoro & Study",
      icon: Clock,
      isDiamond: false,
      badge: "bg-sky-500/15 text-sky-300 border-sky-400/25",
      hover: "hover:border-sky-400/45",
    },
    {
      label: "Global Rank",
      href: "/leaderboard",
      value: liveMeta?.globalRank ? `#${liveMeta.globalRank}` : "--",
      sub: liveMeta?.totalScholars ? `of ${liveMeta.totalScholars} Scholars` : "Live Board",
      icon: Trophy,
      isDiamond: false,
      badge: "bg-yellow-500/15 text-yellow-300 border-yellow-400/25",
      hover: "hover:border-yellow-400/45",
    },
    {
      label: "Chapters",
      href: "/study-corner/mastery",
      value: `${chaptersMasteredCount}/87`,
      sub: `${completedTestsCount} Mocks done`,
      icon: Award,
      isDiamond: false,
      badge: "bg-emerald-500/15 text-emerald-300 border-emerald-400/25",
      hover: "hover:border-emerald-400/45",
    },
    {
      label: "PYQs Solved",
      href: "/pyq",
      value: String(pyqsSolvedCount),
      sub: stats.total_attempted > 0 ? `${accuracyPct}% accuracy` : "Start Arena",
      icon: CheckCircle2,
      isDiamond: false,
      badge: "bg-teal-500/15 text-teal-300 border-teal-400/25",
      hover: "hover:border-teal-400/45",
    },
    {
      label: "VAJRA Gems",
      href: "/store",
      value: liveGems.toLocaleString("en-IN"),
      sub: `${rankName} \u00b7 Spend`,
      icon: Flame,
      isDiamond: true,
      badge: "bg-cyan-500/15 text-cyan-200 border-cyan-400/30",
      hover: "hover:border-cyan-400/45",
    },
    {
      label: "Friends",
      href: "/connect",
      value: String(friendsKnownCount),
      sub: `${groupsJoinedCount} Rooms & Groups`,
      icon: Users,
      isDiamond: false,
      badge: "bg-rose-500/15 text-rose-300 border-rose-400/25",
      hover: "hover:border-rose-400/45",
    },
    {
      label: "Mocks",
      href: "/mock",
      value: String(completedTestsCount),
      sub: "Forensics Ready",
      icon: FileSpreadsheet,
      isDiamond: false,
      badge: "bg-indigo-500/15 text-indigo-300 border-indigo-400/25",
      hover: "hover:border-indigo-400/45",
    },
  ];

  const handleQuickStrike = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickDoubt.trim();
    if (!q) {
      router.push("/strike-ai");
      return;
    }
    router.push(`/strike-ai?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="relative mx-auto max-w-6xl space-y-6 pb-12 vajra-page-enter">
      {/* Subtle Ambient Spotlight Behind Dashboard */}
      <div className="pointer-events-none fixed inset-x-0 top-12 -z-10 mx-auto h-[420px] max-w-5xl rounded-full bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.14),rgba(99,102,241,0.06)_45%,transparent_75%)] blur-3xl" />

      {isOffline && (
        <div className="flex items-center justify-between rounded-2xl border border-amber-400/25 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          <span className="flex items-center gap-2">
            <WifiOff className="h-4 w-4" /> You appear to be offline.
          </span>
          <button
            type="button"
            onClick={async () => {
              setRetrying(true);
              await syncSocialCounts();
              setRetrying(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/15 px-3 py-1 text-amber-100 hover:bg-amber-500/25 transition"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${retrying ? "animate-spin" : ""}`} /> Retry
          </button>
        </div>
      )}

      {/* 1. Flagship Luminous Hero Banner with Equipped Frame, Rank Title & Live Badges */}
      <section className="relative overflow-hidden rounded-3xl border border-white/[0.12] bg-gradient-to-br from-[#131A2E]/95 via-[#0E1425]/95 to-[#0B0F1C]/95 p-5 sm:p-7 shadow-[0_24px_80px_-24px_rgba(56,189,248,0.22)] space-y-5">
        <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/60 to-transparent" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-64 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4 min-w-0">
            <Link href="/settings" className="shrink-0" title="Customize avatar & frame">
              {liveMeta?.avatarUrl ? (
                <img
                  src={liveMeta.avatarUrl}
                  alt={displayName}
                  className={`h-14 w-14 sm:h-16 sm:w-16 rounded-full object-cover ${
                    frameItem?.ringClass || "ring-1 ring-sky-400/35"
                  }`}
                />
              ) : (
                <div
                  className={`flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-sky-500/20 font-display text-lg font-extrabold text-sky-200 ${
                    frameItem?.ringClass || "ring-1 ring-sky-400/35"
                  }`}
                >
                  {initials || "VJ"}
                </div>
              )}
            </Link>

            <div className="min-w-0 space-y-1.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/25 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-sky-200">
                  {classLabel === "Dropper" ? "Dropper" : `Class ${classLabel}`} {"\u00b7"}{" "}
                  {streamLabel} {"\u00b7"} {targetExams.slice(0, 2).join(" / ")}
                </span>
                {titleItem?.badgeText && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold ${
                      titleItem.titleClass || ""
                    }`}
                  >
                    <Sparkles className="h-2.5 w-2.5" /> {titleItem.badgeText}
                  </span>
                )}
                {liveMeta?.globalRank ? (
                  <Link
                    href="/leaderboard"
                    className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-200 hover:bg-amber-500/25 transition"
                  >
                    <Trophy className="h-2.5 w-2.5" /> Rank #{liveMeta.globalRank}
                  </Link>
                ) : null}
                {(liveMeta?.streakFreezes ?? 0) > 0 && (
                  <Link
                    href="/store"
                    className="inline-flex items-center gap-1 rounded-full border border-cyan-400/35 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-cyan-200"
                  >
                    <Shield className="h-2.5 w-2.5" /> {liveMeta?.streakFreezes} Freeze
                  </Link>
                )}
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-sky-200 bg-clip-text text-transparent truncate">
                {isFirstVisit ? "Welcome" : "Welcome back"}, {firstName}
              </h1>
              <p className="text-xs text-slate-400 truncate">
                {coachingLabel} {"\u00b7"} Tier: <strong className="text-cyan-300">{rankName}</strong>
              </p>
            </div>
          </div>

          {/* Frosted Daily Goal Card */}
          <div className="w-full lg:w-72 space-y-2 rounded-2xl border border-white/[0.12] bg-white/[0.04] p-4 backdrop-blur-md shadow-inner shrink-0">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300">Daily Goal</span>
              <span className="font-mono font-bold text-sky-300">
                {todaySolvedCount} / {goalTarget} Qs
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-950/90 ring-1 ring-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-amber-300 transition-all duration-500 shadow-[0_0_12px_rgba(56,189,248,0.65)]"
                style={{ width: `${Math.max(goalPct, 3)}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span>{goalPct >= 100 ? "Daily target achieved!" : `${goalPct}% completed today`}</span>
              <Link href="/share-card" className="text-sky-300 hover:underline font-semibold">
                Share Card {"\u2192"}
              </Link>
            </div>
          </div>
        </div>

        {/* Inline Quick-Ask Strike AI Bar */}
        <form
          onSubmit={handleQuickStrike}
          className="relative flex items-center gap-2 rounded-2xl border border-cyan-400/25 bg-[#070d1e]/90 p-1.5 pl-3.5 shadow-inner focus-within:border-cyan-400/60 transition"
        >
          <Bot className="h-4 w-4 text-cyan-400 shrink-0" />
          <input
            type="text"
            value={quickDoubt}
            onChange={(e) => setQuickDoubt(e.target.value)}
            placeholder="Quick-Ask Strike AI: e.g. 'Solve 2x^2 - 7x + 3 = 0', 'pH of 0.001 M HCl', or 'Rotational Motion plan'..."
            className="flex-1 min-w-0 bg-transparent py-2 text-xs sm:text-sm text-white placeholder-slate-400 outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 px-3.5 py-2 text-xs font-extrabold text-slate-950 hover:brightness-110 transition shrink-0"
          >
            <Send className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Ask Strike AI</span>
          </button>
        </form>
      </section>

      {/* 2. Live Feature Command Strip (All New Features Front-and-Center) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
            Daily Arena &amp; Quick Launch
          </h2>
          <Link
            href="/study-corner"
            className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:text-sky-200"
          >
            All 17 Study Tools <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {COMMAND_STRIP.map((c) => {
            const Icon = c.icon;
            return (
              <Link
                key={c.href}
                href={c.href}
                className={`group rounded-2xl border p-3.5 transition-all hover:-translate-y-0.5 hover:brightness-110 ${c.accent}`}
              >
                <div className="flex items-center justify-between">
                  <Icon className="h-4 w-4 shrink-0" />
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                </div>
                <div className="mt-2.5 font-display text-xs sm:text-sm font-bold text-white truncate">
                  {c.title}
                </div>
                <div className="mt-0.5 text-[10.5px] opacity-90 truncate">{c.sub}</div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Clickable 8-Stat Synced Overview Grid */}
      <section className="space-y-3">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400 px-1">
          Live Stats Overview
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STATS_GRID.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-4 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.08] ${item.hover}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-300">{item.label}</span>
                  <div
                    className={`flex h-7 w-7 items-center justify-center rounded-lg border ${item.badge}`}
                  >
                    {item.isDiamond ? (
                      <VajraDiamondIcon className="h-3.5 w-3.5" />
                    ) : (
                      <Icon className="h-3.5 w-3.5" />
                    )}
                  </div>
                </div>
                <p className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white">
                  {item.value}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400 truncate">{item.sub}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 4. Recent Mock Tests */}
      {recentMocks.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              Recent Mocks &amp; Forensics
            </h2>
            <Link
              href="/mock"
              className="text-xs font-medium text-sky-300 hover:text-sky-200 transition"
            >
              View all
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {recentMocks.slice(0, 3).map((m) => (
              <Link
                key={m.id}
                href={`/mock/${m.id}`}
                className="flex items-center justify-between rounded-2xl border border-white/[0.09] bg-gradient-to-b from-white/[0.05] to-white/[0.02] px-4 py-3.5 hover:border-sky-400/35 hover:bg-white/[0.07] transition"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-white">{m.title}</p>
                  <p className="text-[11px] text-slate-400">{m.exam_name}</p>
                </div>
                <span className="ml-3 shrink-0 rounded-lg border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 font-mono text-xs font-bold text-sky-200">
                  {m.status === "completed" && m.score !== null
                    ? `${m.score}/${m.max_score}`
                    : "Resume"}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 5. Countdown, Adaptive Weak Topics & Core Pillars */}
      <section className="space-y-3.5">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400 px-1">
          Explore VAJRA
        </h2>
        <ExamCountdown2027Card compact />
        <AdaptiveFixThreeCard />

        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
          {QUICK_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-5 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 ${item.glow}`}
              >
                <div
                  className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl opacity-40 group-hover:opacity-90 transition-opacity ${item.orb}`}
                />
                <div className="relative flex items-center justify-between">
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 ${item.iconBox}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <div className="relative mt-5">
                  <p className="font-display text-sm sm:text-base font-bold text-white">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400 group-hover:text-slate-300 transition-colors">
                    {item.slogan}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
// ===== [END SECTION] =====
