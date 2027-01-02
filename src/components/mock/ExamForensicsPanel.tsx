"use client";

import React, { useMemo, useState } from "react";
import {
  Activity,
  AlertOctagon,
  Clock,
  Flame,
  Gauge,
  SlidersHorizontal,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { getQuestionMarking } from "@/lib/mock/marking";
import type { MockQuestionItem, MockTestSessionData } from "@/types/mock.types";

interface EvaluatedItem {
  index: number;
  question: MockQuestionItem;
  outcome: "correct" | "incorrect" | "unattempted";
  timeSec: number;
  pos: number;
  neg: number;
}

function evalOutcome(
  q: MockQuestionItem,
  rawAnswer: string | string[] | null | undefined
): "correct" | "incorrect" | "unattempted" {
  const hasAttempt = Array.isArray(rawAnswer)
    ? rawAnswer.length > 0
    : typeof rawAnswer === "string" && rawAnswer.trim().length > 0;
  if (!hasAttempt || rawAnswer === null || rawAnswer === undefined) return "unattempted";

  const c = q.correct_answer;
  if (q.question_type === "numerical" && "numeric" in c) {
    const str = Array.isArray(rawAnswer) ? rawAnswer[0] : rawAnswer;
    const num = Number(str.trim());
    if (Number.isNaN(num)) return "incorrect";
    const tol = c.tolerance ?? 0.01;
    return Math.abs(num - c.numeric) <= tol ? "correct" : "incorrect";
  }
  if (q.question_type === "multi_correct" && "values" in c) {
    const userArr = (Array.isArray(rawAnswer) ? rawAnswer : rawAnswer.split(","))
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean)
      .sort();
    const expected = [...c.values].map((s) => s.trim().toUpperCase()).sort();
    return userArr.length === expected.length && userArr.every((v, i) => v === expected[i])
      ? "correct"
      : "incorrect";
  }
  if ("value" in c) {
    const picked = (Array.isArray(rawAnswer) ? rawAnswer[0] : rawAnswer).trim().toUpperCase();
    return picked === c.value.trim().toUpperCase() ? "correct" : "incorrect";
  }
  return "incorrect";
}

function estimatePercentileFromPct(scorePct: number): number {
  const pct = Math.max(0, Math.min(100, scorePct));
  const knots: Array<[number, number]> = [
    [0, 10.5],
    [15, 62.0],
    [30, 88.8],
    [40, 94.8],
    [50, 97.55],
    [60, 98.8],
    [70, 99.48],
    [80, 99.85],
    [90, 99.965],
    [100, 100.0],
  ];
  for (let i = 0; i < knots.length - 1; i++) {
    const [x0, y0] = knots[i];
    const [x1, y1] = knots[i + 1];
    if (pct >= x0 && pct <= x1) {
      const t = (pct - x0) / Math.max(0.0001, x1 - x0);
      return Number((y0 + t * (y1 - y0)).toFixed(2));
    }
  }
  return 99.99;
}

function fmtSec(sec: number): string {
  if (sec < 60) return `${Math.round(sec)}s`;
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `${m}m ${s}s`;
}

export function ExamForensicsPanel({ session }: { session: MockTestSessionData }) {
  const items = useMemo<EvaluatedItem[]>(() => {
    const responses = session.responses ?? {};
    return session.questions.map((q, idx) => {
      const resp = responses[q.id];
      const mark = getQuestionMarking(
        session.exam_slug,
        q.question_type,
        session.positive_marks,
        session.negative_marks
      );
      return {
        index: idx + 1,
        question: q,
        outcome: evalOutcome(q, resp?.answer),
        timeSec: Number(resp?.timeSpentSec ?? 0),
        pos: mark.pos,
        neg: mark.neg,
      };
    });
  }, [session]);

  const wrongItemsSorted = useMemo(
    () =>
      items
        .filter((it) => it.outcome === "incorrect")
        .sort((a, b) => b.timeSec - a.timeSec || b.neg - a.neg),
    [items]
  );

  const [skipCount, setSkipCount] = useState<number>(() =>
    Math.min(5, wrongItemsSorted.length)
  );

  const safeSkipCount = Math.min(skipCount, wrongItemsSorted.length);

  const stats = useMemo(() => {
    const maxScore = items.reduce((sum, it) => sum + it.pos, 0) || 1;
    const rawScore = items.reduce((sum, it) => {
      if (it.outcome === "correct") return sum + it.pos;
      if (it.outcome === "incorrect") return sum - it.neg;
      return sum;
    }, 0);

    const attempted = items.filter((it) => it.outcome !== "unattempted");
    const correctCount = items.filter((it) => it.outcome === "correct").length;
    const wrongCount = wrongItemsSorted.length;

    const skippedSlice = wrongItemsSorted.slice(0, safeSkipCount);
    const marksRecovered = skippedSlice.reduce((sum, it) => sum + it.neg, 0);
    const timeSavedSec = skippedSlice.reduce((sum, it) => sum + it.timeSec, 0);
    const simulatedScore = rawScore + marksRecovered;
    const simulatedAttempts = Math.max(0, attempted.length - safeSkipCount);
    const simulatedAccuracy =
      simulatedAttempts > 0 ? Math.round((correctCount / simulatedAttempts) * 100) : 0;
    const currentAccuracy =
      attempted.length > 0 ? Math.round((correctCount / attempted.length) * 100) : 0;

    const basePctile =
      typeof session.percentile === "number" && session.percentile > 0
        ? session.percentile
        : estimatePercentileFromPct((Math.max(0, rawScore) / maxScore) * 100);
    const rawEst = estimatePercentileFromPct((Math.max(0, rawScore) / maxScore) * 100);
    const simEst = estimatePercentileFromPct((Math.max(0, simulatedScore) / maxScore) * 100);
    const pctileGain = Math.max(0, Number((simEst - rawEst).toFixed(2)));
    const simulatedPctile = Math.min(100, Number((basePctile + pctileGain).toFixed(2)));

    // Time-vs-Accuracy 4-Quadrant threshold (ideal pace per question, clamped 45s-150s)
    const idealPaceSec = Math.max(
      45,
      Math.min(150, Math.round((session.duration_minutes * 60) / Math.max(1, items.length)))
    );

    const quadrants = {
      sniper: [] as EvaluatedItem[], // Fast & Right
      grinder: [] as EvaluatedItem[], // Slow & Right
      rushed: [] as EvaluatedItem[], // Fast & Wrong
      timeSink: [] as EvaluatedItem[], // Slow & Wrong
    };

    for (const it of attempted) {
      const isSlow = it.timeSec > idealPaceSec;
      if (it.outcome === "correct") {
        if (isSlow) quadrants.grinder.push(it);
        else quadrants.sniper.push(it);
      } else {
        if (isSlow) quadrants.timeSink.push(it);
        else quadrants.rushed.push(it);
      }
    }

    // Subject Efficiency & Recommended Attempt Order
    const subMap = new Map<
      string,
      {
        subject: string;
        score: number;
        correct: number;
        wrong: number;
        negLost: number;
        timeSec: number;
      }
    >();

    for (const it of items) {
      const name = it.question.subject_name || "General";
      const cur = subMap.get(name) ?? {
        subject: name,
        score: 0,
        correct: 0,
        wrong: 0,
        negLost: 0,
        timeSec: 0,
      };
      cur.timeSec += it.timeSec;
      if (it.outcome === "correct") {
        cur.score += it.pos;
        cur.correct += 1;
      } else if (it.outcome === "incorrect") {
        cur.score -= it.neg;
        cur.wrong += 1;
        cur.negLost += it.neg;
      }
      subMap.set(name, cur);
    }

    const subjectRows = Array.from(subMap.values())
      .map((s) => {
        const att = s.correct + s.wrong;
        const acc = att > 0 ? Math.round((s.correct / att) * 100) : 0;
        const mins = Math.max(0.5, s.timeSec / 60);
        const marksPerMin = Number((s.score / mins).toFixed(2));
        return { ...s, attempted: att, accuracy: acc, marksPerMin };
      })
      .sort((a, b) => b.marksPerMin - a.marksPerMin || b.accuracy - a.accuracy);

    return {
      maxScore,
      rawScore,
      wrongCount,
      skippedSlice,
      marksRecovered,
      timeSavedSec,
      simulatedScore,
      currentAccuracy,
      simulatedAccuracy,
      basePctile,
      simulatedPctile,
      pctileGain,
      idealPaceSec,
      quadrants,
      subjectRows,
    };
  }, [items, wrongItemsSorted, safeSkipCount, session.duration_minutes, session.percentile]);

  const recommendedOrder = stats.subjectRows.map((s) => s.subject).join(" \u2192 ");

  return (
    <section className="space-y-5 rounded-2xl border border-cyan-500/25 bg-[#0b1122]/95 p-4 sm:p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3.5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
            <Activity className="h-3 w-3" /> Post-Mock Exam Forensics
          </span>
          <h2 className="mt-1 font-display text-lg sm:text-xl font-extrabold text-white">
            Negative-Marking Simulator &amp; Time-vs-Accuracy Quadrants
          </h2>
        </div>
        <span className="rounded-xl border border-slate-800 bg-[#070b17] px-3 py-1.5 font-mono text-[11px] text-slate-300">
          Ideal Pace: {fmtSec(stats.idealPaceSec)} / Q
        </span>
      </div>

      {/* 1. Negative-Marking What-If Simulator */}
      <div className="rounded-2xl border border-slate-800 bg-[#070b17] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-amber-400" />
            <h3 className="text-sm font-bold text-white">
              What-If Negative-Marking Simulator
            </h3>
          </div>
          {stats.wrongCount > 0 ? (
            <span className="font-mono text-xs font-bold text-amber-300">
              Skip {safeSkipCount} of {stats.wrongCount} slowest wrong Qs
            </span>
          ) : (
            <span className="font-mono text-xs font-bold text-emerald-300">
              Zero wrong answers! Flawless accuracy.
            </span>
          )}
        </div>

        {stats.wrongCount > 0 && (
          <>
            <input
              type="range"
              min={0}
              max={stats.wrongCount}
              value={safeSkipCount}
              onChange={(e) => setSkipCount(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="rounded-xl border border-slate-800 bg-[#0b1122] p-3">
                <div className="text-[11px] text-slate-400">Simulated Score</div>
                <div className="mt-1 font-mono text-lg font-extrabold text-emerald-300">
                  {stats.simulatedScore}{" "}
                  <span className="text-xs font-semibold text-emerald-400">
                    (+{stats.marksRecovered})
                  </span>
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#0b1122] p-3">
                <div className="text-[11px] text-slate-400">Accuracy Jump</div>
                <div className="mt-1 font-mono text-lg font-extrabold text-sky-300">
                  {stats.simulatedAccuracy}%{" "}
                  <span className="text-xs font-normal text-slate-400">
                    (was {stats.currentAccuracy}%)
                  </span>
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#0b1122] p-3">
                <div className="text-[11px] text-slate-400">Est. Percentile</div>
                <div className="mt-1 font-mono text-lg font-extrabold text-amber-300">
                  ~{stats.simulatedPctile}%ile
                  {stats.pctileGain > 0 && (
                    <span className="ml-1 text-xs text-emerald-400">
                      (+{stats.pctileGain})
                    </span>
                  )}
                </div>
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#0b1122] p-3">
                <div className="text-[11px] text-slate-400">Time Freed Up</div>
                <div className="mt-1 font-mono text-lg font-extrabold text-cyan-300">
                  {fmtSec(stats.timeSavedSec)}
                </div>
              </div>
            </div>

            {stats.skippedSlice.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-slate-400">
                  Top Time-Sink / Negative-Mark Traps to Skip First Next Time:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {stats.skippedSlice.slice(0, 8).map((it) => (
                    <span
                      key={it.question.id}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/35 bg-rose-500/10 px-2.5 py-1 text-[11px] text-rose-200"
                    >
                      <span className="font-mono font-bold">Q{it.index}</span>
                      <span>{it.question.chapter_name}</span>
                      <span className="font-mono text-rose-300">
                        (-{it.neg} {"\u00b7"} {fmtSec(it.timeSec)})
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* 2. Time-vs-Accuracy 4-Quadrant Forensics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          {
            title: "Fast & Right (Sniper)",
            items: stats.quadrants.sniper,
            icon: Zap,
            accent: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
            desc: "High-confidence scoring zone. Repeat this rhythm.",
          },
          {
            title: "Slow & Right (Grinder)",
            items: stats.quadrants.grinder,
            icon: Clock,
            accent: "border-sky-500/40 bg-sky-500/10 text-sky-300",
            desc: "Concept clear, speed slow. Drill 30s shortcuts.",
          },
          {
            title: "Fast & Wrong (Rushed)",
            items: stats.quadrants.rushed,
            icon: Flame,
            accent: "border-amber-500/40 bg-amber-500/10 text-amber-300",
            desc: "Silly errors / sign traps. Slow down 10s to verify.",
          },
          {
            title: "Slow & Wrong (Time Sink)",
            items: stats.quadrants.timeSink,
            icon: AlertOctagon,
            accent: "border-rose-500/40 bg-rose-500/10 text-rose-300",
            desc: "Ego-battle questions. Skip after 90s next mock!",
          },
        ].map((q) => {
          const Icon = q.icon;
          const avgT =
            q.items.length > 0
              ? q.items.reduce((s, it) => s + it.timeSec, 0) / q.items.length
              : 0;
          return (
            <div
              key={q.title}
              className={`rounded-xl border p-3.5 space-y-1.5 ${q.accent}`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5" /> {q.title}
                </span>
                <span className="font-mono text-base font-extrabold">{q.items.length}</span>
              </div>
              <div className="text-[11px] opacity-85">
                Avg time: <span className="font-mono font-bold">{fmtSec(avgT)}</span>
              </div>
              <p className="text-[10.5px] opacity-80 leading-snug">{q.desc}</p>
            </div>
          );
        })}
      </div>

      {/* 3. Subject ROI & Optimal Attempt Order */}
      {stats.subjectRows.length > 0 && (
        <div className="rounded-2xl border border-slate-800 bg-[#070b17] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Gauge className="h-4 w-4 text-sky-400" /> Subject ROI &amp; Optimal Attempt Order
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-0.5 text-[11px] font-bold text-emerald-300">
              <TrendingUp className="h-3 w-3" /> Best Order: {recommendedOrder}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {stats.subjectRows.map((sub, idx) => (
              <div
                key={sub.subject}
                className="rounded-xl border border-slate-800 bg-[#0b1122] p-3 text-xs space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white">
                    #{idx + 1} {sub.subject}
                  </span>
                  <span className="font-mono font-bold text-cyan-300">
                    {sub.marksPerMin} marks/min
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Score: <strong className="text-white">{sub.score}</strong></span>
                  <span>Acc: <strong className="text-emerald-300">{sub.accuracy}%</strong></span>
                  <span>Neg: <strong className="text-rose-300">-{sub.negLost}</strong></span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-amber-300 shrink-0" />
            Starting with your highest marks-per-minute subject locks in early confidence and frees time for lengthy calculations later.
          </p>
        </div>
      )}
    </section>
  );
}
