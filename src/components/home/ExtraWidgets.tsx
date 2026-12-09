// ===== [SECTION: HOME / ExtraWidgets] =====
"use client";

import React from "react";
import Link from "next/link";
import { Award, Crown, AlertCircle, Bookmark, ArrowUpRight } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { DiamondBadge } from "@/components/ui/DiamondBadge";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";

export interface LeaderboardEntry {
  username: string;
  student_class: string;
  current_tier_id: string;
  lifetime_gems: number;
}

export interface NotebookQuestionItem {
  id: string;
  question_latex: string;
  year: number;
  chapter_name: string;
  chapter_slug: string;
  subject_slug: string;
  exam_slug: string;
}

interface ExtraWidgetsProps {
  currentUsername: string;
  streak: number;
  testsGiven: number;
  totalCorrect: number;
  leaderboard: LeaderboardEntry[];
  revisionItems: NotebookQuestionItem[];
  errorNotebookItems: NotebookQuestionItem[];
}

export function ExtraWidgets({
  currentUsername,
  streak,
  testsGiven,
  totalCorrect,
  leaderboard,
  revisionItems,
  errorNotebookItems,
}: ExtraWidgetsProps) {
  const badges = [
    { name: "First Strike", desc: "Solve 1st PYQ", unlocked: totalCorrect >= 1 },
    { name: "7-Day Forge", desc: "7-day streak", unlocked: streak >= 7 },
    { name: "Arena Gladiator", desc: "Complete 1 Mock", unlocked: testsGiven >= 1 },
    { name: "Century Cutter", desc: "100 PYQs solved", unlocked: totalCorrect >= 100 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* 1. Leaderboard Preview + Milestone Badges */}
      <GlassCard className="p-5 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-vajra-ice">
              <Crown className="h-4 w-4 text-vajra-amber" /> Top Aspirants
            </h3>
            <span className="text-[11px] text-slate-400">Lifetime 💎</span>
          </div>

          <div className="space-y-2">
            {leaderboard.map((row, idx) => {
              const isMe = row.username === currentUsername;
              return (
                <div
                  key={row.username}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs ${
                    isMe
                      ? "border border-vajra-cyan/50 bg-vajra-cyan/15"
                      : "bg-slate-950/55 border border-white/5"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono font-bold text-vajra-cyan w-4">#{idx + 1}</span>
                    <span className="truncate font-semibold text-white">@{row.username}</span>
                    <DiamondBadge tierId={row.current_tier_id} size="sm" />
                  </div>
                  <span className="font-mono font-bold text-vajra-ice shrink-0 ml-2">
                    {row.lifetime_gems.toLocaleString("en-IN")} 💎
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Unlocked Badges Strip */}
        <div className="border-t border-white/10 pt-3">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
            <Award className="h-3.5 w-3.5 text-vajra-violet" /> Diamond Badges
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {badges.map((b) => (
              <div
                key={b.name}
                className={`rounded-xl border px-2.5 py-1.5 text-[11px] ${
                  b.unlocked
                    ? "border-vajra-green/40 bg-vajra-green/10 text-vajra-ice"
                    : "border-white/10 bg-white/[0.02] text-slate-500"
                }`}
              >
                <p className="font-semibold truncate">{b.unlocked ? `✦ ${b.name}` : b.name}</p>
                <p className="text-[10px] opacity-80">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* 2. Error Notebook (Auto-collected wrong answers) */}
      <GlassCard className="p-5" glowColor="pink">
        <div className="flex items-center justify-between mb-3">
          <h3 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-vajra-ice">
            <AlertCircle className="h-4 w-4 text-vajra-pink" /> Error Notebook
          </h3>
          <span className="rounded-full bg-vajra-pink/15 px-2 py-0.5 font-mono text-[11px] text-vajra-pink">
            {errorNotebookItems.length}
          </span>
        </div>

        {errorNotebookItems.length === 0 ? (
          <p className="text-xs text-slate-400 py-6 text-center">
            Incorrectly answered PYQs automatically appear here so you never repeat a mistake.
          </p>
        ) : (
          <div className="space-y-2.5">
            {errorNotebookItems.map((q) => (
              <Link
                key={q.id}
                href={`/pyq/${q.exam_slug}/${q.subject_slug}/${q.chapter_slug}?filter=incorrect`}
                className="block rounded-xl border border-white/10 bg-slate-950/60 p-3 hover:border-vajra-pink/50 transition"
              >
                <div className="flex items-center justify-between text-[11px] text-vajra-pink mb-1">
                  <span>{q.chapter_name} · {q.year}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
                <div className="line-clamp-2 text-xs text-slate-200">
                  <KaTeXRenderer text={q.question_latex} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </GlassCard>

      {/* 3. Revision List (Bookmarked / Selected PYQs) */}
      <GlassCard className="p-5" glowColor="cyan">
        <div className="flex items-center justify-between mb-3">
          <h3 className="flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-vajra-ice">
            <Bookmark className="h-4 w-4 text-vajra-cyan" /> Revision List
          </h3>
          <span className="rounded-full bg-vajra-cyan/15 px-2 py-0.5 font-mono text-[11px] text-vajra-cyan">
            {revisionItems.length}
          </span>
        </div>

        {revisionItems.length === 0 ? (
          <p className="text-xs text-slate-400 py-6 text-center">
            Bookmark tricky PYQs while practicing to build your personal last-week revision deck.
          </p>
        ) : (
          <div className="space-y-2.5">
            {revisionItems.map((q) => (
              <Link
                key={q.id}
                href={`/pyq/${q.exam_slug}/${q.subject_slug}/${q.chapter_slug}?filter=selected`}
                className="block rounded-xl border border-white/10 bg-slate-950/60 p-3 hover:border-vajra-cyan/50 transition"
              >
                <div className="flex items-center justify-between text-[11px] text-vajra-cyan mb-1">
                  <span>{q.chapter_name} · {q.year}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
                <div className="line-clamp-2 text-xs text-slate-200">
                  <KaTeXRenderer text={q.question_latex} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
}
// ===== [END SECTION] =====