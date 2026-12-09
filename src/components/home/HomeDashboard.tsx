// ===== [SECTION: HOME / HomeDashboard] =====
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Flame,
  Target,
  BookOpenCheck,
  Swords,
  Sparkles,
  ArrowRight,
  Clock,
  CheckCircle2,
  Layers,
  Trophy,
  Users,
  Shield,
  Copy,
  Check,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { DiamondBadge } from "@/components/ui/DiamondBadge";
import { emitGemCredit, type GemCreditEventDetail } from "@/components/layout/GemBurstOverlay";
import { computeRankTier } from "@/config/gems.config";
import { formatStudyDuration } from "@/lib/utils";
import type { Profile, UserStats } from "@/types/database.types";

export interface RecentActivityItem {
  id: string;
  amount: number;
  is_diamond: boolean;
  diamonds_count: number;
  reason: string;
  created_at: string;
}

interface HomeDashboardProps {
  profile: Profile;
  stats: UserStats;
  todaySolvedCount: number;
  recentActivity: RecentActivityItem[];
  initialGemAward?: GemCreditEventDetail | null;
  children?: React.ReactNode;
}

/** Smoothly counts up numbers from 0 to target on load */
function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (value <= 0) {
      setDisplay(0);
      return;
    }
    const steps = 22;
    let current = 0;
    const timer = setInterval(() => {
      current++;
      setDisplay(Math.round((value * current) / steps));
      if (current >= steps) clearInterval(timer);
    }, 24);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/** Lightweight SVG sparkline for each diamond stat card */
function MiniSparkline({ points, stroke }: { points: number[]; stroke: string }) {
  const max = Math.max(...points, 1);
  const min = Math.min(...points, 0);
  const span = Math.max(1, max - min);
  const svgPoints = points
    .map((val, idx) => {
      const x = (idx / Math.max(1, points.length - 1)) * 76 + 2;
      const y = 22 - ((val - min) / span) * 18;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg width="80" height="26" viewBox="0 0 80 26" fill="none" aria-hidden="true" className="opacity-85">
      <polyline
        fill="none"
        stroke={stroke}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={svgPoints}
      />
    </svg>
  );
}

function formatActivityReason(reason: string): string {
  const map: Record<string, string> = {
    welcome_daily_login: "Joined VAJRA · Day 1 Welcome Bonus",
    daily_login_streak: "Daily Login & Streak Reward",
    pyq_correct: "Solved PYQ Correctly",
    pyq_attempted: "Attempted PYQ",
    chapter_completed: "Mastered Chapter Milestone",
    mock_test_completed: "Completed Mock Arena Test",
    active_study_time: "Focused Study Session (10 min)",
  };
  if (reason.startsWith("tier_up_")) {
    return `Promoted to ${reason.replace("tier_up_", "").replace("_", " ").toUpperCase()} Tier`;
  }
  return map[reason] ?? reason.replace(/_/g, " ");
}

export function HomeDashboard({
  profile,
  stats,
  todaySolvedCount,
  recentActivity,
  initialGemAward,
  children,
}: HomeDashboardProps) {
  const [copiedId, setCopiedId] = useState(false);

  // Fire gem burst animation if daily login / streak gems were credited on load
  useEffect(() => {
    if (initialGemAward && initialGemAward.awarded > 0) {
      const t = setTimeout(() => emitGemCredit(initialGemAward), 450);
      return () => clearTimeout(t);
    }
  }, [initialGemAward]);

  const accuracyPct =
    stats.total_attempted > 0 ? Math.round((stats.total_correct / stats.total_attempted) * 100) : 100;

  const tierInfo = computeRankTier(profile.lifetime_gems, accuracyPct);

  // Today's goal circular progress ring math
  const goalTarget = Math.max(1, profile.daily_goal_questions || 20);
  const goalPct = Math.min(100, Math.round((todaySolvedCount / goalTarget) * 100));
  const ringRadius = 30;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (goalPct / 100) * ringCircumference;

  const handleCopyUserId = async () => {
    try {
      await navigator.clipboard.writeText(profile.user_code);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 1800);
    } catch {
      // Clipboard blocked in non-HTTPS contexts
    }
  };

  const statCards = [
    {
      label: "Chapters Mastered",
      value: stats.chapters_mastered,
      displayText: null,
      icon: CheckCircle2,
      accent: "#00E5FF",
      spark: [1, 2, 2, 3, 4, Math.max(1, stats.chapters_mastered)],
    },
    {
      label: "Topics Done",
      value: stats.topics_done,
      displayText: null,
      icon: Layers,
      accent: "#8B5CF6",
      spark: [2, 3, 5, 6, 8, Math.max(2, stats.topics_done)],
    },
    {
      label: "Time Spent",
      value: stats.time_spent_minutes,
      displayText: formatStudyDuration(stats.time_spent_minutes),
      icon: Clock,
      accent: "#3B82F6",
      spark: [15, 30, 25, 45, 50, Math.max(15, stats.time_spent_minutes)],
    },
    {
      label: "Tests Given",
      value: stats.tests_given,
      displayText: null,
      icon: Trophy,
      accent: "#FF3DCB",
      spark: [0, 1, 1, 2, 2, Math.max(1, stats.tests_given)],
    },
    {
      label: "Competitors Known",
      value: stats.competitors_known,
      displayText: null,
      icon: Shield,
      accent: "#22FF88",
      spark: [1, 1, 2, 3, 3, Math.max(1, stats.competitors_known)],
    },
    {
      label: "Groups Joined",
      value: stats.groups_joined,
      displayText: null,
      icon: Users,
      accent: "#FFB020",
      spark: [0, 1, 1, 1, 2, Math.max(1, stats.groups_joined)],
    },
  ];

  // Recommended next action tailored to progress
  const recommendedAction =
    stats.total_attempted === 0
      ? {
          title: "Solve Your First 5 JEE Main PYQs",
          subtitle: "Start with Kinematics or Definite Integration to unlock your first chapter milestone.",
          href: "/pyq",
          cta: "Open PYQ Hub",
        }
      : stats.tests_given === 0
      ? {
          title: "Attempt a 30-Question Custom Mock Test",
          subtitle: "Test your exam temperament in NTA-style conditions with instant percentile analysis.",
          href: "/mock",
          cta: "Enter Mock Arena",
        }
      : {
          title: "Keep Your Streak Alive — Practice Weak Chapters",
          subtitle: `You're ${
            tierInfo.next
              ? `${Math.max(0, tierInfo.next.minLifetimeGems - profile.lifetime_gems)} 💎 away from ${tierInfo.next.name}`
              : "at Vajra Elite rank"
          }.`,
          href: "/pyq",
          cta: "Continue PYQs",
        };

  return (
    <div className="relative space-y-6 pb-8">
      {/* Lightweight Ambient Neon Particles & Crystal Facets */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden -z-10">
        <span className="absolute left-[10%] top-[18%] h-2 w-2 rounded-full bg-vajra-cyan/40 blur-[1px] animate-float-slow" />
        <span className="absolute right-[14%] top-[28%] h-2.5 w-2.5 rounded-full bg-vajra-violet/40 blur-[1px] animate-pulse-glow" />
        <span className="absolute left-[22%] bottom-[22%] h-2 w-2 rounded-full bg-vajra-pink/35 blur-[1px] animate-float-slow" />
        <svg
          viewBox="0 0 400 400"
          className="absolute -right-24 top-12 h-80 w-80 opacity-15"
        >
          <polygon points="200,10 380,150 200,390 20,150" fill="none" stroke="#00E5FF" strokeWidth="1" />
          <polygon points="200,60 330,150 200,340 70,150" fill="none" stroke="#8B5CF6" strokeWidth="1" />
        </svg>
      </div>

      {/* 1. HERO WELCOME + OVERLAY CARDS (Class, Institute, User ID) + STREAK & GOAL RING */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Welcome & Identity Card */}
        <GlassCard className="lg:col-span-8 p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-white">
                Welcome back,{" "}
                <span className="bg-gradient-to-r from-vajra-ice via-vajra-cyan to-vajra-violet bg-clip-text text-transparent">
                  {profile.full_name}
                </span>
              </h1>
              <DiamondBadge tierId={tierInfo.current.id} />
            </div>
            <p className="mt-1 text-xs sm:text-sm text-slate-400">
              @{profile.username} · Strike like lightning, stay unbreakable like a diamond.
            </p>

            {/* Class, Coaching Institute & Permanent User ID Overlay Cards */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="rounded-xl border border-vajra-cyan/25 bg-slate-950/65 px-3.5 py-2.5 backdrop-blur-md">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-vajra-cyan">
                  Target Batch
                </p>
                <p className="mt-0.5 font-display text-sm font-bold text-white">
                  {profile.student_class === "Dropper" ? "Dropper Batch" : `Class ${profile.student_class}`}
                </p>
              </div>

              <div className="rounded-xl border border-vajra-violet/25 bg-slate-950/65 px-3.5 py-2.5 backdrop-blur-md">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-vajra-violet">
                  Institute
                </p>
                <p className="mt-0.5 truncate font-display text-sm font-bold text-white" title={profile.coaching_institute}>
                  {profile.coaching_institute}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyUserId}
                title="Click to copy your permanent User ID"
                className="flex items-center justify-between rounded-xl border border-vajra-pink/30 bg-slate-950/65 px-3.5 py-2.5 text-left backdrop-blur-md hover:border-vajra-cyan/60 transition"
              >
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-vajra-pink">
                    Vajra ID
                  </p>
                  <p className="mt-0.5 font-mono text-sm font-bold tracking-wider text-vajra-ice">
                    {profile.user_code}
                  </p>
                </div>
                {copiedId ? (
                  <Check className="h-4 w-4 text-vajra-green shrink-0" />
                ) : (
                  <Copy className="h-4 w-4 text-slate-400 shrink-0" />
                )}
              </button>
            </div>
          </div>

          {/* Rank Tier Progress Bar */}
          <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-vajra-ice">
                Rank Progress:{" "}
                <span style={{ color: tierInfo.current.color }}>{tierInfo.current.name}</span>
                {tierInfo.next && (
                  <>
                    {" "}
                    → <span style={{ color: tierInfo.next.color }}>{tierInfo.next.name}</span>
                  </>
                )}
              </span>
              <span className="font-mono text-slate-300">
                {profile.lifetime_gems.toLocaleString("en-IN")}
                {tierInfo.next ? ` / ${tierInfo.next.minLifetimeGems.toLocaleString("en-IN")} 💎` : " 💎 (MAX)"}
              </span>
            </div>

            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${tierInfo.progressPct}%` }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-vajra-cyan via-vajra-violet to-vajra-pink"
              />
            </div>
          </div>
        </GlassCard>

        {/* Daily Streak + Today's Goal Ring Card */}
        <GlassCard className="lg:col-span-4 p-5 sm:p-6 flex flex-col justify-between gap-4" glowColor="violet">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-vajra-amber/40 bg-vajra-amber/15">
                <Flame className="h-6 w-6 text-vajra-amber" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-400">Daily Streak</p>
                <p className="font-mono text-2xl font-bold text-white">
                  {profile.daily_streak} {profile.daily_streak === 1 ? "Day" : "Days"}
                </p>
              </div>
            </div>
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300">
              Best: {profile.longest_streak}d
            </span>
          </div>

          {/* Today's Goal Progress Ring */}
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-950/60 p-3.5">
            <div className="flex items-center gap-3.5">
              <div className="relative h-[72px] w-[72px] shrink-0">
                <svg className="h-full w-full -rotate-90" viewBox="0 0 72 72">
                  <circle
                    cx="36"
                    cy="36"
                    r={ringRadius}
                    fill="none"
                    stroke="rgba(255,255,255,0.1)"
                    strokeWidth="6"
                  />
                  <circle
                    cx="36"
                    cy="36"
                    r={ringRadius}
                    fill="none"
                    stroke="url(#goalGradient)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringOffset}
                  />
                  <defs>
                    <linearGradient id="goalGradient" x1="0" y1="0" x2="72" y2="72">
                      <stop offset="0%" stopColor="#00E5FF" />
                      <stop offset="100%" stopColor="#22FF88" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-bold text-white">
                  {goalPct}%
                </span>
              </div>

              <div>
                <p className="flex items-center gap-1.5 text-xs font-semibold text-vajra-cyan">
                  <Target className="h-3.5 w-3.5" /> Today&apos;s Goal
                </p>
                <p className="mt-0.5 font-mono text-base font-bold text-white">
                  {todaySolvedCount} / {goalTarget} PYQs
                </p>
                <p className="text-[11px] text-slate-400">
                  {todaySolvedCount >= goalTarget ? "Daily target crushed!" : "Keep pushing forward"}
                </p>
              </div>
            </div>
          </div>
        </GlassCard>
      </div>

      {/* 2. QUICK-LAUNCH CARDS (PYQ Hub + Mock Arena) & RECOMMENDED NEXT ACTION */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/pyq" className="block focus-visible:outline-none">
          <GlassCard className="h-full p-5 hover:border-vajra-cyan/60 transition" glowColor="cyan">
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-vajra-cyan/15 border border-vajra-cyan/40">
                <BookOpenCheck className="h-5 w-5 text-vajra-cyan" />
              </div>
              <span className="rounded-full bg-vajra-cyan/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-vajra-cyan">
                Flagship
              </span>
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-white">PYQ Hub</h2>
            <p className="mt-1 text-xs text-slate-400 leading-relaxed">
              Chapter-wise & shift-wise PYQs for JEE Main, Advanced, BITSAT & EAPCET with KaTeX & analytics.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-vajra-cyan">
              Practice PYQs <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </GlassCard>
        </Link>

        <Link href="/mock" className="block focus-visible:outline-none">
          <GlassCard className="h-full p-5 hover:border-vajra-pink/60 transition" glowColor="pink">
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-vajra-pink/15 border border-vajra-pink/40">
                <Swords className="h-5 w-5 text-vajra-pink" />
              </div>
              <span className="rounded-full bg-vajra-pink/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-vajra-pink">
                NTA Pattern
              </span>
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-white">Mock Arena</h2>
            <p className="mt-1 text-xs text-slate-400 leading-relaxed">
              Custom full or chapter mock tests with live countdown, gem palette & percentile analysis.
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-vajra-pink">
              Start Custom Mock <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </GlassCard>
        </Link>

        {/* Recommended Next Action */}
        <GlassCard className="h-full p-5 flex flex-col justify-between" glowColor="green">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-vajra-green">
              <Sparkles className="h-4 w-4" /> Recommended Next
            </div>
            <h2 className="mt-3 font-display text-base sm:text-lg font-bold text-white">
              {recommendedAction.title}
            </h2>
            <p className="mt-1 text-xs text-slate-400 leading-relaxed">
              {recommendedAction.subtitle}
            </p>
          </div>
          <div className="mt-4">
            <Link href={recommendedAction.href}>
              <NeonButton size="sm" variant="success" className="w-full">
                {recommendedAction.cta} <ArrowRight className="h-3.5 w-3.5" />
              </NeonButton>
            </Link>
          </div>
        </GlassCard>
      </div>

      {/* 3. DIAMOND STATS DASHBOARD (6 Faceted Cards with Animated Counters & Sparklines) */}
      <section aria-label="Performance Statistics">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-sm sm:text-base font-bold uppercase tracking-wider text-vajra-ice">
            ✦ Crystal Performance Matrix
          </h2>
          <span className="font-mono text-xs text-vajra-cyan">Accuracy: {accuracyPct}%</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <GlassCard
                key={card.label}
                cutCorner
                prismBorder={false}
                className="p-4 border border-vajra-ice/15 bg-[#0b122b]/80 flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between">
                  {/* Diamond-shaped icon container */}
                  <div
                    style={{
                      borderColor: `${card.accent}66`,
                      backgroundColor: `${card.accent}1A`,
                    }}
                    className="flex h-8 w-8 rotate-45 items-center justify-center rounded-lg border"
                  >
                    <Icon style={{ color: card.accent }} className="h-4 w-4 -rotate-45" />
                  </div>
                  <MiniSparkline points={card.spark} stroke={card.accent} />
                </div>

                <div>
                  <p className="font-mono text-xl sm:text-2xl font-bold text-white">
                    {card.displayText ?? <AnimatedCounter value={card.value} />}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-slate-400">{card.label}</p>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* 4. EXTRA WIDGETS (Leaderboard Preview, Error Notebook, Revision List, Badges) */}
      {children}

      {/* 5. RECENT GEM & STUDY ACTIVITY */}
      <GlassCard className="p-5">
        <h2 className="font-display text-sm sm:text-base font-bold uppercase tracking-wider text-vajra-ice mb-3">
          Recent Activity & Gem Ledger
        </h2>

        {recentActivity.length === 0 ? (
          <p className="text-xs sm:text-sm text-slate-400 py-4">
            No activity yet. Solve a PYQ or take a mock test to start earning Vajra Gems!
          </p>
        ) : (
          <div className="divide-y divide-white/10">
            {recentActivity.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 py-2.5 text-xs sm:text-sm"
              >
                <div>
                  <p className="font-medium text-white">{formatActivityReason(item.reason)}</p>
                  <p className="text-[11px] text-slate-400">
                    {new Date(item.created_at).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <span className="font-mono font-bold text-vajra-cyan shrink-0">
                  +{item.amount} 💎
                </span>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
// ===== [END SECTION] =====