// ===== [SECTION: HOME / HomeDashboard] =====
"use client";

import React, { useEffect } from "react";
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
} from "lucide-react";
import { emitGemCredit, type GemCreditEventDetail } from "@/components/layout/GemBurstOverlay";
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

const QUICK_EXAMS = [
  { label: "JEE Main Physics", href: "/pyq/jee-main/physics", tag: "PYQs" },
  { label: "JEE Main Chemistry", href: "/pyq/jee-main/chemistry", tag: "PYQs" },
  { label: "JEE Main Maths", href: "/pyq/jee-main/mathematics", tag: "PYQs" },
  { label: "About VAJRA", href: "/about", tag: "Info" },
];

export function HomeDashboard({
  profile,
  stats,
  todaySolvedCount,
  recentMocks,
  initialGemAward,
}: HomeDashboardProps) {
  useEffect(() => {
    if (initialGemAward && initialGemAward.awarded > 0) {
      const t = setTimeout(() => emitGemCredit(initialGemAward), 300);
      return () => clearTimeout(t);
    }
  }, [initialGemAward]);

  const completedTestsCount = recentMocks.filter((m) => m.status === "completed").length;
  const pyqsSolvedCount = stats.total_correct ?? 0;
  const chaptersMasteredCount = stats.chapters_mastered ?? 0;
  const diamondsCount =
    (profile as unknown as { vajra_gems?: number; gems?: number; diamonds?: number }).vajra_gems ??
    (profile as unknown as { gems?: number; diamonds?: number }).gems ??
    (profile as unknown as { diamonds?: number }).diamonds ??
    0;
  const accuracyPct =
    stats.total_attempted > 0
      ? Math.round((stats.total_correct / stats.total_attempted) * 100)
      : 0;

  const goalTarget = Math.max(1, profile.daily_goal_questions || 20);
  const goalPct = Math.min(100, Math.round((todaySolvedCount / goalTarget) * 100));
  const firstName = profile.full_name.trim().split(" ")[0] || profile.username;

  return (
    <div className="mx-auto max-w-5xl space-y-8 pb-12 pt-2 vajra-fade-up">
      {/* 1. GREETING + DAILY GOAL & DIAMONDS */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-sky-400">
            {profile.student_class === "Dropper" ? "Dropper Batch" : `Class ${profile.student_class}`}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Ready to solve, {firstName}?
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-[#0D1424] px-3.5 py-2">
            <Gem className="h-4 w-4 text-cyan-400" />
            <span className="font-mono text-sm font-bold text-white">{diamondsCount}</span>
            <span className="text-xs text-cyan-300">Diamonds</span>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-2">
            <Flame className="h-4 w-4 text-amber-400" />
            <span className="font-mono text-sm font-semibold text-white">
              {profile.daily_streak}d
            </span>
            <span className="text-xs text-slate-400">streak</span>
          </div>

          <div className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-2">
            <Target className="h-4 w-4 text-emerald-400" />
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-semibold text-white">
                {todaySolvedCount}/{goalTarget}
              </span>
              <div className="h-1.5 w-14 overflow-hidden rounded-full bg-slate-800">
                <div
                  style={{ width: `${goalPct}%` }}
                  className="h-full rounded-full bg-emerald-400 transition-all duration-200"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRIMARY WORKSPACES */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Link
          href="/pyq"
          prefetch={false}
          className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0D1424] p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-sky-400/50 hover:shadow-xl hover:shadow-sky-950/30 active:scale-[0.99]"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400 ring-1 ring-sky-400/20">
              <BookOpenCheck className="h-5 w-5" />
            </div>
            <span className="rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-400">
              +1 Diamond / Solve
            </span>
          </div>

          <h2 className="mt-5 font-display text-xl font-bold text-white">PYQ Archive</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
            Practice official PYQs sorted by subject, chapter, and year with KaTeX math, tables, diagrams, and numerical keypad.
          </p>

          <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-400">
            Start Practicing
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
          </div>
        </Link>

        <Link
          href="/mock"
          prefetch={false}
          className="group relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0D1424] p-6 transition-all duration-150 hover:-translate-y-0.5 hover:border-indigo-400/50 hover:shadow-xl hover:shadow-indigo-950/30 active:scale-[0.99]"
        >
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-400 ring-1 ring-indigo-400/20">
              <FileSpreadsheet className="h-5 w-5" />
            </div>
            <span className="rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-400">
              NTA CBT
            </span>
          </div>

          <h2 className="mt-5 font-display text-xl font-bold text-white">Mock Arena</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
            Build custom or full-length timed mock tests with PYQ toggle, pre-test briefing, and NTA palette.
          </p>

          <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-400">
            Launch Mock Test
            <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
          </div>
        </Link>
      </section>

      {/* 3. QUICK JUMP SHORTCUTS */}
      <section className="space-y-3">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <Sparkles className="h-3.5 w-3.5 text-sky-400" />
          Quick Jump
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {QUICK_EXAMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
          prefetch={false}
              className="group flex items-center justify-between rounded-xl border border-slate-800/90 bg-[#0D1424]/70 px-4 py-3 text-sm font-medium text-slate-200 transition-all duration-150 hover:border-slate-700 hover:bg-slate-900 hover:text-white active:scale-[0.98]"
            >
              <span className="truncate flex items-center gap-2">
                {item.href === "/about" && <Info className="h-3.5 w-3.5 text-cyan-400 shrink-0" />}
                {item.label}
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-sky-400" />
            </Link>
          ))}
        </div>
      </section>

      {/* 4. LIVE STUDENT STATS */}
      <section className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-800/90 bg-[#0D1424]/80 p-4">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <p className="mt-3 font-mono text-2xl font-bold text-white">{pyqsSolvedCount}</p>
          <p className="mt-0.5 text-xs text-slate-400">
            PYQs Solved {stats.total_attempted > 0 ? `(${accuracyPct}% acc)` : ""}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-[#0D1424]/80 p-4">
          <Trophy className="h-4 w-4 text-indigo-400" />
          <p className="mt-3 font-mono text-2xl font-bold text-white">{completedTestsCount}</p>
          <p className="mt-0.5 text-xs text-slate-400">Tests Given</p>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-[#0D1424]/80 p-4">
          <Award className="h-4 w-4 text-amber-400" />
          <p className="mt-3 font-mono text-2xl font-bold text-white">{chaptersMasteredCount}</p>
          <p className="mt-0.5 text-xs text-slate-400">Chapters Mastered</p>
        </div>

        <div className="rounded-2xl border border-slate-800/90 bg-[#0D1424]/80 p-4">
          <Gem className="h-4 w-4 text-cyan-400" />
          <p className="mt-3 font-mono text-2xl font-bold text-white">{diamondsCount}</p>
          <p className="mt-0.5 text-xs text-slate-400">Diamonds Earned</p>
        </div>
      </section>

      {/* 5. RECENT MOCK TESTS */}
      {recentMocks.length > 0 && (
        <section className="rounded-2xl border border-slate-800/90 bg-[#0D1424]/80 p-5">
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
    </div>
  );
}
// ===== [END SECTION] =====