"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Clock, Flame, Sparkles, Tag, TrendingUp } from "lucide-react";
import type { MockQuestionItem, MockTestSessionData } from "@/types/mock.types";

export interface EvaluatedMockRow {
  index: number;
  question: MockQuestionItem;
  outcome: "correct" | "incorrect" | "unattempted";
  userAnswerDisplay: string;
  correctDisplay: string;
  timeSpentSec: number;
}

export type MistakeCategory = "conceptual" | "calculation" | "silly" | "overtime";

interface SavedMistakeRecord {
  questionId: string;
  chapterName: string;
  subjectName: string;
  questionPreview: string;
  tag: MistakeCategory;
  sessionId: string;
  taggedAt: string;
  nextReviewAt: string;
  boxLevel: number;
  correctStreak: number;
}

const MISTAKE_STORAGE_KEY = "vajra_srs_mistakes_v1";

const TAG_META: Array<{ id: MistakeCategory; label: string; color: string }> = [
  { id: "conceptual", label: "Conceptual Gap", color: "border-indigo-400/40 bg-indigo-500/15 text-indigo-300" },
  { id: "calculation", label: "Calculation Slip", color: "border-amber-400/40 bg-amber-500/15 text-amber-300" },
  { id: "silly", label: "Silly / Misread", color: "border-rose-400/40 bg-rose-500/15 text-rose-300" },
  { id: "overtime", label: "Over-Time Trap", color: "border-sky-400/40 bg-sky-500/15 text-sky-300" },
];

export function DeepMockAnalytics({
  session,
  evaluated,
}: {
  session: MockTestSessionData;
  evaluated: EvaluatedMockRow[];
}) {
  const [tagsByQid, setTagsByQid] = useState<Record<string, MistakeCategory>>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(MISTAKE_STORAGE_KEY);
      if (!raw) return;
      const list = JSON.parse(raw) as SavedMistakeRecord[];
      const map: Record<string, MistakeCategory> = {};
      for (const item of list) {
        if (item.sessionId === session.id || evaluated.some((e) => e.question.id === item.questionId)) {
          map[item.questionId] = item.tag;
        }
      }
      setTagsByQid(map);
    } catch {}
  }, [session.id, evaluated]);

  const saveMistakeTag = (row: EvaluatedMockRow, tag: MistakeCategory) => {
    setTagsByQid((prev) => ({ ...prev, [row.question.id]: tag }));
    try {
      const raw = localStorage.getItem(MISTAKE_STORAGE_KEY);
      const existing: SavedMistakeRecord[] = raw ? JSON.parse(raw) : [];
      const now = Date.now();
      const nextReview = new Date(now + 24 * 60 * 60 * 1000).toISOString();
      const updatedRecord: SavedMistakeRecord = {
        questionId: row.question.id,
        chapterName: row.question.chapter_name,
        subjectName: row.question.subject_name,
        questionPreview: row.question.question_latex.slice(0, 180),
        tag,
        sessionId: session.id,
        taggedAt: new Date(now).toISOString(),
        nextReviewAt: nextReview,
        boxLevel: 1,
        correctStreak: 0,
      };
      const filtered = existing.filter((x) => x.questionId !== row.question.id);
      filtered.unshift(updatedRecord);
      localStorage.setItem(MISTAKE_STORAGE_KEY, JSON.stringify(filtered.slice(0, 250)));
    } catch {}
  };

  const idealPerQ = Math.round(((session.duration_minutes || 60) * 60) / Math.max(1, session.questions.length));

  const metrics = useMemo(() => {
    let totalSec = 0;
    let correctSec = 0;
    let wastedSec = 0;
    let fastCorrect = 0;
    let overtimeTraps = 0;
    let negMarksLost = 0;
    let potentialSwing = 0;

    const subStats = new Map<string, { name: string; sec: number; correct: number; attempted: number; marks: number }>();

    for (const r of evaluated) {
      totalSec += r.timeSpentSec;
      const sub = subStats.get(r.question.subject_slug) ?? {
        name: r.question.subject_name,
        sec: 0,
        correct: 0,
        attempted: 0,
        marks: 0,
      };
      sub.sec += r.timeSpentSec;
      if (r.outcome === "correct") {
        correctSec += r.timeSpentSec;
        sub.correct++;
        sub.attempted++;
        sub.marks += session.positive_marks;
        if (r.timeSpentSec > 0 && r.timeSpentSec <= Math.min(95, idealPerQ)) fastCorrect++;
      } else if (r.outcome === "incorrect") {
        wastedSec += r.timeSpentSec;
        sub.attempted++;
        sub.marks -= session.negative_marks;
        negMarksLost += session.negative_marks;
        potentialSwing += session.positive_marks + session.negative_marks;
      } else {
        wastedSec += r.timeSpentSec;
      }
      if (r.timeSpentSec > Math.max(180, idealPerQ * 1.4)) overtimeTraps++;
      subStats.set(r.question.subject_slug, sub);
    }

    const avgSec = Math.round(totalSec / Math.max(1, evaluated.length));
    return {
      totalMin: Math.max(1, Math.round(totalSec / 60)),
      avgSec,
      correctMin: Math.round(correctSec / 60),
      wastedMin: Math.round(wastedSec / 60),
      fastCorrect,
      overtimeTraps,
      negMarksLost,
      potentialSwing,
      subjectEfficiency: Array.from(subStats.values()),
    };
  }, [evaluated, idealPerQ, session.positive_marks, session.negative_marks]);

  const incorrectRows = useMemo(() => evaluated.filter((r) => r.outcome === "incorrect"), [evaluated]);

  return (
    <section className="rounded-2xl border border-slate-800/90 bg-[#0b1122]/95 p-5 shadow-xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-sky-400" />
          <h2 className="font-display text-base font-bold text-white">Deep Post-Mock Performance Diagnostics</h2>
        </div>
        <span className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-300">
          Ideal Pace: {idealPerQ}s / Q
        </span>
      </div>

      {/* 4 High-Signal Diagnostic Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3.5">
          <div className="flex items-center gap-1.5 text-slate-400"><Clock className="h-3.5 w-3.5 text-sky-400" /> Avg Time / Q</div>
          <div className="mt-1 font-mono text-xl font-extrabold text-white">{metrics.avgSec}s</div>
          <div className="text-[10.5px] text-slate-400 mt-0.5">Benchmark: {idealPerQ}s · Fast solves: {metrics.fastCorrect}</div>
        </div>

        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5">
          <div className="flex items-center gap-1.5 text-amber-300"><AlertTriangle className="h-3.5 w-3.5" /> Over-Time Traps</div>
          <div className="mt-1 font-mono text-xl font-extrabold text-white">{metrics.overtimeTraps} Qs</div>
          <div className="text-[10.5px] text-amber-200/80 mt-0.5">{metrics.wastedMin}m spent on wrong/skipped</div>
        </div>

        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5">
          <div className="flex items-center gap-1.5 text-rose-300"><Flame className="h-3.5 w-3.5" /> Negative Marks Lost</div>
          <div className="mt-1 font-mono text-xl font-extrabold text-white">−{metrics.negMarksLost}</div>
          <div className="text-[10.5px] text-rose-200/80 mt-0.5">From {incorrectRows.length} incorrect attempts</div>
        </div>

        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5">
          <div className="flex items-center gap-1.5 text-emerald-300"><Sparkles className="h-3.5 w-3.5" /> Recoverable Swing</div>
          <div className="mt-1 font-mono text-xl font-extrabold text-white">+{metrics.potentialSwing}</div>
          <div className="text-[10.5px] text-emerald-200/80 mt-0.5">Fixing wrong attempts (+{session.positive_marks + session.negative_marks}/Q)</div>
        </div>
      </div>

      {/* Subject Efficiency Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        {metrics.subjectEfficiency.map((s) => {
          const mins = Math.max(0.5, s.sec / 60);
          const marksPerMin = (s.marks / mins).toFixed(2);
          const acc = s.attempted > 0 ? Math.round((s.correct / s.attempted) * 100) : 0;
          return (
            <div key={s.name} className="rounded-xl border border-slate-800 bg-[#070b17] p-3.5 flex items-center justify-between gap-2">
              <div>
                <div className="font-bold text-white">{s.name}</div>
                <div className="text-[11px] text-slate-400">Accuracy {acc}% · {Math.round(mins)}m spent</div>
              </div>
              <div className="text-right">
                <div className="font-mono text-sm font-bold text-sky-300">{marksPerMin}</div>
                <div className="text-[10px] text-slate-400">marks/min</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mistake-Type Tagging Queue (Auto-syncs to Spaced-Repetition Mistake Notebook) */}
      {incorrectRows.length > 0 && (
        <div className="space-y-2.5 border-t border-slate-800 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-white">
              <Tag className="h-3.5 w-3.5 text-amber-400" />
              <span>Tag Your Mistakes ({incorrectRows.length} Wrong Qs → Syncs to Spaced-Repetition Notebook)</span>
            </div>
          </div>
          <div className="max-h-60 overflow-y-auto space-y-2 pr-1 virtus-scroll">
            {incorrectRows.map((row) => {
              const currentTag = tagsByQid[row.question.id];
              return (
                <div key={row.question.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#070b17] p-3 text-xs">
                  <div className="min-w-0">
                    <div className="font-bold text-white">Q{row.index + 1} · {row.question.chapter_name} <span className="font-mono text-[10px] text-slate-400">({row.timeSpentSec}s)</span></div>
                    <div className="truncate text-[11px] text-slate-400">Your Ans: {row.userAnswerDisplay} · Correct: {row.correctDisplay}</div>
                  </div>
                  <div className="flex flex-wrap gap-1 shrink-0">
                    {TAG_META.map((tm) => (
                      <button
                        key={tm.id}
                        type="button"
                        onClick={() => saveMistakeTag(row, tm.id)}
                        className={`rounded-lg border px-2 py-1 text-[10px] font-semibold transition ${
                          currentTag === tm.id ? tm.color : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"
                        }`}
                      >
                        {tm.label}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
