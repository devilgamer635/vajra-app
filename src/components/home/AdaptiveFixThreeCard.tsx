"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, BrainCircuit, Sparkles, Target } from "lucide-react";

interface DailyTarget {
  chapterId: string;
  chapterSlug: string;
  chapterName: string;
  subjectSlug: string;
  subjectName: string;
  weightage: number;
  accuracyPct: number | null;
  avgSec: number;
  reason: string;
}

export function AdaptiveFixThreeCard() {
  const [targets, setTargets] = useState<DailyTarget[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/adaptive-plan", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { targets: [] }))
      .then((d) => setTargets(Array.isArray(d.targets) ? d.targets : []))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="rounded-2xl border border-slate-800/90 bg-[#0b1122]/90 p-4 sm:p-5 shadow-xl space-y-3.5 vajra-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BrainCircuit className="h-4 w-4 text-emerald-400" />
          <h2 className="font-display text-sm sm:text-base font-bold text-white">
            Today&apos;s Adaptive &ldquo;Fix These 3 Topics&rdquo;
          </h2>
        </div>
        <Link href="/study-corner/mistake-log" className="text-xs font-semibold text-sky-400 hover:underline">
          Open SRS Mistake Notebook &rarr;
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-28 animate-pulse rounded-xl bg-slate-800/40" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {targets.map((t, idx) => (
            <div key={t.chapterId} className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#070b17] p-3.5 space-y-3">
              <div>
                <div className="flex items-center justify-between gap-2 text-[10.5px]">
                  <span className="rounded-md bg-sky-500/15 px-2 py-0.5 font-bold text-sky-300">
                    #{idx + 1} · {t.subjectName}
                  </span>
                  <span className="font-mono text-slate-400">~{t.weightage}% Wt</span>
                </div>
                <div className="mt-1.5 text-sm font-bold text-white line-clamp-1">{t.chapterName}</div>
                <div className="mt-0.5 text-[11px] text-amber-300/90">{t.reason}</div>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <Link href={`/pyq/jee-main/${t.subjectSlug}/${t.chapterSlug}`} className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-sky-500 py-1.5 text-[11px] font-bold text-slate-950 hover:brightness-110">
                  <Target className="h-3 w-3" /> PYQs
                </Link>
                <Link href={`/study-corner/mastery?chapter=${t.chapterSlug}`} className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg border border-indigo-400/35 bg-indigo-500/15 py-1.5 text-[11px] font-bold text-indigo-300 hover:bg-indigo-500/25">
                  <Sparkles className="h-3 w-3" /> Mastery <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
