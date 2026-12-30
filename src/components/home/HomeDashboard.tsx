
"use client";

import { VirtusTelemetryPanel } from "@/components/telemetry/VirtusTelemetryPanel";

import { ENABLE_STRIKE_AI } from "@/lib/features";
// ===== [SECTION: HOME / HomeDashboard] =====

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpenCheck,
  FileSpreadsheet,
  Flame,
  CheckCircle2,
  Trophy,
  Award,
  Clock,
  Users,
  Hash,
  Bot,
  Library,
  MessageSquare,
  Settings,
  WifiOff,
  RefreshCw,
} from "lucide-react";
import { VajraDiamondIcon } from "@/components/ui/VajraDiamondIcon";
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

const QUICK_LINKS = [
  {
    label: "PYQ Arena",
    slogan: "Master past papers",
    href: "/pyq",
    icon: BookOpenCheck,
    iconBox: "border-sky-400/30 bg-sky-500/15 text-sky-300 group-hover:bg-sky-400 group-hover:text-slate-950",
    glow: "hover:border-sky-400/40 hover:shadow-[0_18px_50px_-18px_rgba(56,189,248,0.35)]",
    orb: "bg-sky-500/20",
  },
  {
    label: "Mock Arena",
    slogan: "Simulate exam day",
    href: "/mock",
    icon: FileSpreadsheet,
    iconBox: "border-indigo-400/30 bg-indigo-500/15 text-indigo-300 group-hover:bg-indigo-400 group-hover:text-slate-950",
    glow: "hover:border-indigo-400/40 hover:shadow-[0_18px_50px_-18px_rgba(129,140,248,0.35)]",
    orb: "bg-indigo-500/20",
  },
  {
    label: "Strike AI",
    slogan: "Instant doubt clarity",
    href: "/strike-ai",
    icon: Bot,
    iconBox: "border-cyan-400/30 bg-cyan-500/15 text-cyan-300 group-hover:bg-cyan-400 group-hover:text-slate-950",
    glow: "hover:border-cyan-400/40 hover:shadow-[0_18px_50px_-18px_rgba(34,211,238,0.35)]",
    orb: "bg-cyan-500/20",
  },
  {
    label: "Study Corner",
    slogan: "Tools & resources",
    href: "/study-corner",
    icon: Library,
    iconBox: "border-violet-400/30 bg-violet-500/15 text-violet-300 group-hover:bg-violet-400 group-hover:text-slate-950",
    glow: "hover:border-violet-400/40 hover:shadow-[0_18px_50px_-18px_rgba(167,139,250,0.35)]",
    orb: "bg-violet-500/20",
  },
  {
    label: "Connect",
    slogan: "Study with peers",
    href: "/connect",
    icon: MessageSquare,
    iconBox: "border-emerald-400/30 bg-emerald-500/15 text-emerald-300 group-hover:bg-emerald-400 group-hover:text-slate-950",
    glow: "hover:border-emerald-400/40 hover:shadow-[0_18px_50px_-18px_rgba(52,211,153,0.35)]",
    orb: "bg-emerald-500/20",
  },
  {
    label: "Settings",
    slogan: "Profile & stats",
    href: "/settings",
    icon: Settings,
    iconBox: "border-amber-400/30 bg-amber-500/15 text-amber-300 group-hover:bg-amber-400 group-hover:text-slate-950",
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
}: HomeDashboardProps) {
  const [prefs, setPrefs] = useState<LocalUserPrefs>(() =>
    loadSocialState(profile.full_name || profile.username, profile.id)
  );
  const [liveSocialCounts, setLiveSocialCounts] = useState<{ friends: number; groups: number } | null>(null);
  const [isOffline, setIsOffline] = useState(false);
  // VIRTUS_AUTO_DISMISS_3S
  useEffect(() => {
    if (!isOffline) return;
    const t = setTimeout(() => setIsOffline(false), 3000);
    return () => clearTimeout(t);
  }, [isOffline]);

  const [retrying, setRetrying] = useState(false);

  const syncSocialCounts = useCallback(async () => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 6000);
    try {
      const res = await fetch("/api/social", { cache: "no-store", signal: controller.signal });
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
    setPrefs(loadSocialState(profile.full_name || profile.username, profile.id));
    syncSocialCounts();
    const handleOnline = () => { setIsOffline(false); syncSocialCounts(); };
    const handleOffline = () => setIsOffline(true);
    setIsOffline(typeof navigator !== "undefined" && !navigator.onLine);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, [profile.full_name, profile.username, profile.id, syncSocialCounts]);

  const targetExams = useMemo(
    () => (Array.isArray(profile.target_exams) && profile.target_exams.length > 0 ? profile.target_exams : ["JEE Main"]),
    [profile.target_exams]
  );

  const displayName = profile.full_name || prefs.displayName || profile.username;
  const firstName = displayName.trim().split(" ")[0] || "Student";
  const coachingLabel = profile.coaching_institute || prefs.coachingName || "Self-study";
  const classLabel = profile.student_class || prefs.studentClass || "12th";
  const streamLabel = profile.stream || "PCM";

  const totalFocusedMinutes = (stats.time_spent_minutes ?? 0) + (prefs.extraFocusMinutes ?? 0);
  const completedTestsCount = Math.max(stats.tests_given ?? 0, recentMocks.filter((m) => m.status === "completed").length);
  const chaptersMasteredCount = stats.chapters_mastered ?? 0;
  const pyqsSolvedCount = stats.total_correct ?? 0;
  const accuracyPct = stats.total_attempted > 0 ? Math.round((stats.total_correct / stats.total_attempted) * 100) : 0;
  const diamondsCount = profile.vajra_gems_balance ?? 0;
  const [isFirstVisit, setIsFirstVisit] = useState(false);
  useEffect(() => {
    const key = "virtus_welcomed_" + (profile?.id || "user");
    if (!localStorage.getItem(key)) {
      setIsFirstVisit(true);
      localStorage.setItem(key, "1");
    }
  }, [profile?.id]);
  const rankName = computeRankTier(profile.lifetime_gems ?? diamondsCount, accuracyPct).current.name;
  const friendsKnownCount = liveSocialCounts ? liveSocialCounts.friends : Math.max(stats.competitors_known ?? 0, prefs.friends.length);
  const groupsJoinedCount = liveSocialCounts ? liveSocialCounts.groups : Math.max(stats.groups_joined ?? 0, prefs.groups.length);

  const goalTarget = Math.max(1, profile.daily_goal_questions || 20);
  const goalPct = Math.min(100, Math.round((todaySolvedCount / goalTarget) * 100));

  useEffect(() => {
    try {
      localStorage.setItem("vajra_live_stats_snapshot", JSON.stringify({
        displayName, coachingLabel, classLabel, streamLabel, targetExams, levelName: rankName,
        streak: profile.daily_streak, longestStreak: profile.longest_streak, focusedMinutes: totalFocusedMinutes,
        mocksGiven: completedTestsCount, chaptersMastered: chaptersMasteredCount, pyqsSolved: pyqsSolvedCount,
        accuracyPct, diamonds: diamondsCount, friendsKnown: friendsKnownCount, groupsJoined: groupsJoinedCount,
      }));
    } catch { /* ignore */ }
  }, [
    displayName, coachingLabel, classLabel, streamLabel, targetExams, rankName,
    profile.daily_streak, profile.longest_streak, totalFocusedMinutes, completedTestsCount,
    chaptersMasteredCount, pyqsSolvedCount, accuracyPct, diamondsCount, friendsKnownCount, groupsJoinedCount,
  ]);

  const STATS_GRID = [
    { label: "Streak", value: `${profile.daily_streak}d`, sub: `Best ${profile.longest_streak}d`, icon: Flame, isDiamond: false, badge: "bg-amber-500/15 text-amber-300 border-amber-400/25", hover: "hover:border-amber-400/35" },
    { label: "Focused", value: formatFocusedTime(totalFocusedMinutes), sub: "Deep study", icon: Clock, isDiamond: false, badge: "bg-sky-500/15 text-sky-300 border-sky-400/25", hover: "hover:border-sky-400/35" },
    { label: "Mocks", value: String(completedTestsCount), sub: "Completed", icon: Trophy, isDiamond: false, badge: "bg-indigo-500/15 text-indigo-300 border-indigo-400/25", hover: "hover:border-indigo-400/35" },
    { label: "Chapters", value: `${chaptersMasteredCount}/87`, sub: "Mastered", icon: Award, isDiamond: false, badge: "bg-emerald-500/15 text-emerald-300 border-emerald-400/25", hover: "hover:border-emerald-400/35" },
    { label: "PYQs Solved", value: String(pyqsSolvedCount), sub: stats.total_attempted > 0 ? `${accuracyPct}% accuracy` : "Ready", icon: CheckCircle2, isDiamond: false, badge: "bg-teal-500/15 text-teal-300 border-teal-400/25", hover: "hover:border-teal-400/35" },
    { label: "Diamonds", value: diamondsCount.toLocaleString("en-IN"), sub: rankName, icon: Flame, isDiamond: true, badge: "bg-cyan-500/15 text-cyan-200 border-cyan-400/30", hover: "hover:border-cyan-400/40" },
    { label: "Friends", value: String(friendsKnownCount), sub: "Peers", icon: Users, isDiamond: false, badge: "bg-rose-500/15 text-rose-300 border-rose-400/25", hover: "hover:border-rose-400/35" },
    { label: "Groups", value: String(groupsJoinedCount), sub: "Study rooms", icon: Hash, isDiamond: false, badge: "bg-violet-500/15 text-violet-300 border-violet-400/25", hover: "hover:border-violet-400/35" },
  ];

  return (
    <div className="relative mx-auto max-w-6xl space-y-8 pb-12">
      <VirtusTelemetryPanel compact />
      {/* Subtle Ambient Spotlight Behind Dashboard */}
      <div className="pointer-events-none fixed inset-x-0 top-12 -z-10 mx-auto h-[420px] max-w-5xl rounded-full bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.14),rgba(99,102,241,0.06)_45%,transparent_75%)] blur-3xl" />

      {isOffline && (
        <div className="flex items-center justify-between rounded-2xl border border-amber-400/25 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          <span className="flex items-center gap-2"><WifiOff className="h-4 w-4" /> You appear to be offline.</span>
          <button
            type="button"
            onClick={async () => { setRetrying(true); await syncSocialCounts(); setRetrying(false); }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/15 px-3 py-1 text-amber-100 hover:bg-amber-500/25 transition"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${retrying ? "animate-spin" : ""}`} /> Retry
          </button>
        </div>
      )}

      {/* Flagship Luminous Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-white/[0.12] bg-gradient-to-br from-[#131A2E]/95 via-[#0E1425]/95 to-[#0B0F1C]/95 p-6 sm:p-8 shadow-[0_24px_80px_-24px_rgba(56,189,248,0.22)]">
        {/* Specular top hairline + subtle corner glow */}
        <div className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/60 to-transparent" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky-400/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 left-1/3 h-48 w-64 rounded-full bg-amber-400/10 blur-3xl" />

        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-sky-200">
              {classLabel === "Dropper" ? "Dropper" : `Class ${classLabel}`} · {streamLabel} · {targetExams.slice(0, 2).join(" / ")}
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-sky-200 bg-clip-text text-transparent">
              {isFirstVisit ? "Welcome" : "Welcome back"}, {firstName}
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">{coachingLabel}</p>
          </div>

          {/* Frosted Daily Goal Card */}
          <div className="w-full sm:w-72 space-y-2.5 rounded-2xl border border-white/[0.12] bg-white/[0.04] p-4 backdrop-blur-md shadow-inner">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300">Daily Goal</span>
              <span className="font-mono font-bold text-sky-300">{todaySolvedCount} / {goalTarget} Qs</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-950/90 ring-1 ring-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-amber-300 transition-all duration-500 shadow-[0_0_12px_rgba(56,189,248,0.65)]"
                style={{ width: `${Math.max(goalPct, 3)}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-400">
              {goalPct >= 100 ? "Daily target achieved!" : `${goalPct}% completed today`}
            </p>
          </div>
        </div>
      </section>

      {/* Balanced 8-Stat Frosted Bento Grid */}
      <section className="space-y-3.5">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400 px-1">
          Overview
        </h2>
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
          {STATS_GRID.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={`group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-4 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.07] ${item.hover}`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-300">{item.label}</span>
                  <div className={`flex h-7 w-7 items-center justify-center rounded-lg border ${item.badge}`}>
                    {item.isDiamond ? (
                      <VajraDiamondIcon className="h-3.5 w-3.5" />
                    ) : (
                      <Icon className="h-3.5 w-3.5" />
                    )}
                  </div>
                </div>
                <p className="mt-3 font-display text-2xl font-bold tracking-tight text-white">
                  {item.value}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400 truncate">{item.sub}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Mock Tests */}
      {recentMocks.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">Recent Mocks</h2>
            <Link href="/mock" className="text-xs font-medium text-sky-300 hover:text-sky-200 transition">View all</Link>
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
                  {m.status === "completed" && m.score !== null ? `${m.score}/${m.max_score}` : "Resume"}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Quick Links — Signature Jewel-Glass Cards */}
      <section className="space-y-3.5">
        <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400 px-1">
          Explore
        </h2>
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3">
          {QUICK_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-5 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 ${item.glow}`}
              >
                <div className={`pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl opacity-40 group-hover:opacity-90 transition-opacity ${item.orb}`} />
                <div className="relative flex items-center justify-between">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 ${item.iconBox}`}>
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



