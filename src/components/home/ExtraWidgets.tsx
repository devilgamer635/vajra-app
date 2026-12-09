// ===== [SECTION: HOME / ExtraWidgets] =====
"use client";

import React from "react";
import Link from "next/link";
import { Award, BarChart3, AlertCircle, Bookmark, ArrowUpRight } from "lucide-react";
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
  const milestones = [
    { name: "First PYQ Solved", desc: "1 correct solution", unlocked: totalCorrect >= 1 },
    { name: "7-Day Consistency", desc: "7-day study streak", unlocked: streak >= 7 },
    { name: "First Mock Test", desc: "1 mock test submitted", unlocked: testsGiven >= 1 },
    { name: "100 PYQs Mastered", desc: "100 correct PYQs", unlocked: totalCorrect >= 100 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* 1. Cohort Standing & Study Milestones */}
      <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 p-5 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
              <BarChart3 className="h-4 w-4 text-sky-400" /> Cohort Standing
            </h3>
            <span className="text-[11px] text-slate-400">Credits</span>
          </div>

          <div className="space-y-2">
            {leaderboard.map((row, idx) => {
              const isMe = row.username === currentUsername;
              return (
                <div
                  key={row.username}
                  className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs ${
                    isMe
                      ? "border border-sky-400/40 bg-sky-500/10"
                      : "bg-slate-950/70 border border-slate-800/80"
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="font-mono font-semibold text-slate-400 w-4">#{idx + 1}</span>
                    <span className="truncate font-medium text-white">@{row.username}</span>
                    <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] uppercase text-slate-300">
                      {row.current_tier_id}
                    </span>
                  </div>
                  <span className="font-mono font-semibold text-slate-200 shrink-0 ml-2">
                    {row.lifetime_gems.toLocaleString("en-IN")} 💎
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-t border-slate-800 pt-3">
          <p className="flex items-center gap-1.5 text-xs font-medium text-slate-400 mb-2">
            <Award className="h-3.5 w-3.5 text-indigo-400" /> Study Milestones
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {milestones.map((m) => (
              <div
                key={m.name}
                className={`rounded-lg border px-2.5 py-1.5 text-[11px] ${
                  m.unlocked
                    ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-100"
                    : "border-slate-800 bg-slate-950/50 text-slate-500"
                }`}
              >
                <p className="font-medium truncate">{m.unlocked ? `✓ ${m.name}` : m.name}</p>
                <p className="text-[10px] opacity-80">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Error Notebook */}
      <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
            <AlertCircle className="h-4 w-4 text-amber-400" /> Error Notebook
          </h3>
          <span className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-slate-300">
            {errorNotebookItems.length}
          </span>
        </div>

        {errorNotebookItems.length === 0 ? (
          <p className="text-xs text-slate-400 py-6 text-center leading-relaxed">
            Incorrectly answered questions are logged here automatically for targeted revision.
          </p>
        ) : (
          <div className="space-y-2.5">
            {errorNotebookItems.map((q) => (
              <Link
                key={q.id}
                href={`/pyq/${q.exam_slug}/${q.subject_slug}/${q.chapter_slug}?filter=incorrect`}
                className="block rounded-xl border border-slate-800 bg-slate-950/70 p-3 hover:border-amber-400/40 transition"
              >
                <div className="flex items-center justify-between text-[11px] text-amber-300 mb-1">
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
      </div>

      {/* 3. Saved Revision List */}
      <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/85 p-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
            <Bookmark className="h-4 w-4 text-sky-400" /> Revision List
          </h3>
          <span className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-slate-300">
            {revisionItems.length}
          </span>
        </div>

        {revisionItems.length === 0 ? (
          <p className="text-xs text-slate-400 py-6 text-center leading-relaxed">
            Bookmark high-yield PYQs during practice to build your personal revision deck.
          </p>
        ) : (
          <div className="space-y-2.5">
            {revisionItems.map((q) => (
              <Link
                key={q.id}
                href={`/pyq/${q.exam_slug}/${q.subject_slug}/${q.chapter_slug}?filter=selected`}
                className="block rounded-xl border border-slate-800 bg-slate-950/70 p-3 hover:border-sky-400/40 transition"
              >
                <div className="flex items-center justify-between text-[11px] text-sky-300 mb-1">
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
      </div>
    </div>
  );
}
// ===== [END SECTION] =====