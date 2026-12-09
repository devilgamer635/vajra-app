// ===== [SECTION: HOME / HomeDashboard] =====
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Flame,
  Target,
  BookOpenCheck,
  FileSpreadsheet,
  Compass,
  ArrowRight,
  Clock,
  CheckCircle2,
  Layers,
  Award,
  Users,
  UserCheck,
  Copy,
  Check,
  GraduationCap,
} from "lucide-react";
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

function formatActivityReason(reason: string): string {
  const map: Record<string, string> = {
    welcome_daily_login: "Account Created · Welcome Study Credit",
    daily_login_streak: "Daily Attendance & Consistency Credit",
    pyq_correct: "Solved Previous Year Question",
    pyq_attempted: "Practiced Previous Year Question",
    chapter_completed: "Completed Chapter Practice Set",
    mock_test_completed: "Submitted Mock Test",
    active_study_time: "Focused Study Session (10 mins)",
  };
  if (reason.startsWith("tier_up_")) {
    return `Reached ${reason.replace("tier_up_", "").replace("_", " ").toUpperCase()} Standing`;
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

  useEffect(() => {
    if (initialGemAward && initialGemAward.awarded > 0) {
      const t = setTimeout(() => emitGemCredit(initialGemAward), 350);
      return () => clearTimeout(t);
    }
  }, [initialGemAward]);

  const accuracyPct =
    stats.total_attempted > 0 ? Math.round((stats.total_correct / stats.total_attempted) * 100) : 100;

  const tierInfo = computeRankTier(profile.lifetime_gems, accuracyPct);

  const goalTarget = Math.max(1, profile.daily_goal_questions || 20);
  const goalPct = Math.min(100, Math.round((todaySolvedCount / goalTarget) * 100));

  const handleCopyUserId = async () => {
    try {
      await navigator.clipboard.writeText(profile.user_code);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  const statCards = [
    {
      label: "Chapters Completed",
      value: String(stats.chapters_mastered),
      icon: CheckCircle2,
      color: "text-sky-400",
    },
    {
      label: "Topics Covered",
      value: String(stats.topics_done),
      icon: Layers,
      color: "text-indigo-400",
    },
    {
      label: "Total Study Time",
      value: formatStudyDuration(stats.time_spent_minutes),
      icon: Clock,
      color: "text-blue-400",
    },
    {
      label: "Mock Tests Taken",
      value: String(stats.tests_given),
      icon: Award,
      color: "text-violet-400",
    },
    {
      label: "Study Peers",
      value: String(stats.competitors_known),
      icon: UserCheck,
      color: "text-emerald-400",
    },
    {
      label: "Study Groups",
      value: String(stats.groups_joined),
      icon: Users,
      color: "text-amber-400",
    },
  ];

  const recommendedAction =
    stats.total_attempted === 0
      ? {
          title: "Start with 5 Core JEE Main PYQs",
          subtitle: "Practice Kinematics or Definite Integration to establish your baseline accuracy.",
          href: "/pyq",
          cta: "Open PYQ Archive",
        }
      : stats.tests_given === 0
      ? {
          title: "Take a 30-Question Timed Mock Test",
          subtitle: "Simulate NTA exam conditions with subject-wise timing and accuracy diagnostics.",
          href: "/mock",
          cta: "Open Mock Tests",
        }
      : {
          title: "Continue Daily PYQ Practice",
          subtitle: `${
            tierInfo.next
              ? `${Math.max(0, tierInfo.next.minLifetimeGems - profile.lifetime_gems)} 💎 remaining for ${tierInfo.next.name} standing.`
              : "Maintain your daily solving consistency."
          }`,
          href: "/pyq",
          cta: "Resume Practice",
        };

  return (
    <div className="space-y-6 pb-8">
      {/* 1. STUDENT OVERVIEW & DAILY STUDY TARGET */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 rounded-2xl border border-slate-800 bg-[#0F172A]/85 p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
                  Welcome back, {profile.full_name}
                </h1>
                <span className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-slate-300">
                  {tierInfo.current.name}
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                <GraduationCap className="h-4 w-4 text-sky-400" />
                @{profile.username}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5">
                <p className="text-[11px] text-slate-400">Target Batch</p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {profile.student_class === "Dropper" ? "Dropper Batch" : `Class ${profile.student_class}`}
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5">
                <p className="text-[11px] text-slate-400">Coaching Institute</p>
                <p className="mt-0.5 truncate text-sm font-semibold text-white" title={profile.coaching_institute}>
                  {profile.coaching_institute}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyUserId}
                title="Copy Student ID"
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-left hover:border-slate-700 transition"
              >
                <div>
                  <p className="text-[11px] text-slate-400">Student ID</p>
                  <p className="mt-0.5 font-mono text-sm font-semibold tracking-wider text-sky-400">
                    {profile.user_code}
                  </p>
                </div>
                {copiedId ? (
                  <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                ) : (
                  <Copy className="h-4 w-4 text-slate-400 shrink-0" />
                )}
              </button>
            </div>
          </div>

          {/* Academic Standing Progress */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-slate-300">
                Academic Standing: <strong className="text-white">{tierInfo.current.name}</strong>
                {tierInfo.next && (
                  <span className="text-slate-400"> · Next: {tierInfo.next.name}</span>
                )}
              </span>
              <span className="font-mono text-slate-300">
                {profile.lifetime_gems.toLocaleString("en-IN")}
                {tierInfo.next ? ` / ${tierInfo.next.minLifetimeGems.toLocaleString("en-IN")} 💎` : " 💎"}
              </span>
            </div>

            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                style={{ width: `${tierInfo.progressPct}%` }}
                className="h-full rounded-full bg-sky-400 transition-all duration-500"
              />
            </div>
          </div>
        </div>

        {/* Daily Attendance Streak & Question Target */}
        <div className="lg:col-span-4 rounded-2xl border border-slate-800 bg-[#0F172A]/85 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-950">
                <Flame className="h-5 w-5 text-amber-400" />
              </div>
              <div>
                <p className="text-xs text-slate-400">Study Streak</p>
                <p className="font-mono text-xl font-bold text-white">
                  {profile.daily_streak} {profile.daily_streak === 1 ? "Day" : "Days"}
                </p>
              </div>
            </div>
            <span className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1 font-mono text-[11px] text-slate-400">
              Best: {profile.longest_streak}d
            </span>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/65 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="flex items-center gap-1.5 font-medium text-slate-200">
                <Target className="h-3.5 w-3.5 text-sky-400" /> Today&apos;s Practice Goal
              </span>
              <span className="font-mono font-semibold text-white">
                {todaySolvedCount} / {goalTarget} ({goalPct}%)
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                style={{ width: `${goalPct}%` }}
                className="h-full rounded-full bg-emerald-400 transition-all duration-500"
              />
            </div>
            <p className="text-[11px] text-slate-400">
              {todaySolvedCount >= goalTarget
                ? "Daily question target completed."
                : "Solve PYQs to reach your daily target."}
            </p>
          </div>
        </div>
      </div>

      {/* 2. PRIMARY STUDY WORKSPACES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          href="/pyq"
          className="group rounded-2xl border border-slate-800 bg-[#0F172A]/85 p-5 hover:border-sky-400/50 transition flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-950">
                <BookOpenCheck className="h-5 w-5 text-sky-400" />
              </div>
              <span className="text-[11px] font-medium text-slate-400">Question Bank</span>
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-white">PYQ Archive</h2>
            <p className="mt-1 text-xs text-slate-400 leading-relaxed">
              Chapter-wise, topic-wise, and shift-wise previous year questions with weightage analysis and solutions.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400">
            Browse PYQs <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </Link>

        <Link
          href="/mock"
          className="group rounded-2xl border border-slate-800 bg-[#0F172A]/85 p-5 hover:border-indigo-400/50 transition flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-950">
                <FileSpreadsheet className="h-5 w-5 text-indigo-400" />
              </div>
              <span className="text-[11px] font-medium text-slate-400">NTA Pattern</span>
            </div>
            <h2 className="mt-4 font-display text-lg font-bold text-white">Mock Test Series</h2>
            <p className="mt-1 text-xs text-slate-400 leading-relaxed">
              Generate custom chapter or full-syllabus timed mock tests with official marking schemes and review.
            </p>
          </div>
          <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400">
            Configure Mock Test <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </Link>

        <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
              <Compass className="h-4 w-4" /> Suggested Next Step
            </div>
            <h2 className="mt-3 font-display text-base sm:text-lg font-bold text-white">
              {recommendedAction.title}
            </h2>
            <p className="mt-1 text-xs text-slate-400 leading-relaxed">
              {recommendedAction.subtitle}
            </p>
          </div>
          <div className="mt-4">
            <Link
              href={recommendedAction.href}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:border-sky-400/50 transition"
            >
              {recommendedAction.cta} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* 3. ACADEMIC PROGRESS SUMMARY */}
      <section aria-label="Academic Progress Summary">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-sm sm:text-base font-semibold text-white">
            Academic Progress Summary
          </h2>
          <span className="font-mono text-xs text-slate-400">
            Accuracy: <strong className="text-white">{accuracyPct}%</strong>
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {statCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.label}
                className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 p-4 flex flex-col justify-between gap-3"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-950">
                  <Icon className={`h-4 w-4 ${card.color}`} />
                </div>
                <div>
                  <p className="font-mono text-xl sm:text-2xl font-bold text-white">{card.value}</p>
                  <p className="mt-0.5 text-xs text-slate-400">{card.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. NOTEBOOKS & COHORT STANDING */}
      {children}

      {/* 5. RECENT STUDY LOG */}
      <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 p-5">
        <h2 className="font-display text-sm sm:text-base font-semibold text-white mb-3">
          Recent Study Log
        </h2>

        {recentActivity.length === 0 ? (
          <p className="text-xs sm:text-sm text-slate-400 py-3">
            No study sessions recorded yet. Solve a PYQ or attempt a mock test to log your progress.
          </p>
        ) : (
          <div className="divide-y divide-slate-800/80">
            {recentActivity.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 py-2.5 text-xs sm:text-sm"
              >
                <div>
                  <p className="font-medium text-slate-100">{formatActivityReason(item.reason)}</p>
                  <p className="text-[11px] text-slate-400">
                    {new Date(item.created_at).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
                <span className="font-mono font-semibold text-sky-400 shrink-0">
                  +{item.amount} 💎
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
// ===== [END SECTION] =====