// ===== [SECTION: PYQ / ExamOverview] =====
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Atom, FlaskConical, Sigma, BookMarked, CalendarRange } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { buildYearRangeOptions } from "@/types/pyq.types";
import { cn } from "@/lib/utils";
import type { Exam, Subject } from "@/types/database.types";

interface QuestionYearStub {
  subject_id: string;
  year: number;
}

interface ExamOverviewProps {
  exam: Exam;
  subjects: Subject[];
  questionStubs: QuestionYearStub[];
}

function getSubjectIcon(name: string) {
  const lower = name.toLowerCase();
  if (lower.includes("phys")) return Atom;
  if (lower.includes("chem")) return FlaskConical;
  if (lower.includes("math")) return Sigma;
  return BookMarked;
}

export function ExamOverview({ exam, subjects, questionStubs }: ExamOverviewProps) {
  const storageKey = `vajra_pyq_range_${exam.slug}`;
  const rangeOptions = useMemo(() => buildYearRangeOptions(exam.started_year), [exam.started_year]);
  const [selectedRange, setSelectedRange] = useState<string>("all");

  // Restore remembered year range for this exam
  useEffect(() => {
    const saved = sessionStorage.getItem(storageKey);
    if (saved && rangeOptions.some((o) => o.value === saved)) {
      setSelectedRange(saved);
    }
  }, [storageKey, rangeOptions]);

  const handleSelectRange = (val: string) => {
    setSelectedRange(val);
    sessionStorage.setItem(storageKey, val);
  };

  const activeRangeObj = rangeOptions.find((o) => o.value === selectedRange) ?? rangeOptions[rangeOptions.length - 1];

  const filteredCount = useMemo(
    () => questionStubs.filter((q) => q.year >= activeRangeObj.minYear).length,
    [questionStubs, activeRangeObj]
  );

  const subjectCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const q of questionStubs) {
      if (q.year >= activeRangeObj.minYear) {
        map.set(q.subject_id, (map.get(q.subject_id) ?? 0) + 1);
      }
    }
    return map;
  }, [questionStubs, activeRangeObj]);

  return (
    <div className="space-y-6 pb-8">
      <div>
        <Link
          href="/pyq"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-VIRTUS-cyan transition mb-2"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Exams
        </Link>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">{exam.name} PYQ Archive</h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-400">
              Total questions indexed since {exam.started_year}:{" "}
              <strong className="font-mono text-white">{questionStubs.length.toLocaleString("en-IN")}</strong>
            </p>
          </div>

          <div className="rounded-xl border border-sky-400/25 bg-sky-500/10 px-4 py-2 text-right">
            <p className="text-[11px] text-sky-300">Questions in Selected Window</p>
            <p className="font-mono text-xl font-bold text-white">{filteredCount.toLocaleString("en-IN")}</p>
          </div>
        </div>
      </div>

      {/* Step 2: Year-Range Selector (Remembered across the flow) */}
      <GlassCard prismBorder={false} shimmer={false} glowColor="none" className="p-5 border border-white/10">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">
          <CalendarRange className="h-4 w-4 text-VIRTUS-cyan" /> Select Year Range (Remembered for Subject & Chapters)
        </p>

        <div className="flex flex-wrap gap-2">
          {rangeOptions.map((opt) => {
            const active = opt.value === selectedRange;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => handleSelectRange(opt.value)}
                className={cn(
                  "rounded-xl px-3.5 py-2 text-xs sm:text-sm font-medium transition-all border",
                  active
                    ? "border-VIRTUS-cyan bg-VIRTUS-cyan/15 text-white shadow-neon-cyan"
                    : "border-white/10 bg-slate-950/60 text-slate-400 hover:text-white hover:border-white/25"
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </GlassCard>

      {/* Step 3: Subject Selection */}
      <div>
        <h2 className="font-display text-base sm:text-lg font-semibold text-white mb-3">
          Select Subject
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((sub) => {
            const Icon = getSubjectIcon(sub.name);
            const count = subjectCounts.get(sub.id) ?? 0;

            return (
              <Link
                key={sub.id}
                href={`/pyq/${exam.slug}/${sub.slug}?range=${selectedRange}`}
                prefetch={false}
                className="block focus-visible:outline-none"
              >
                <GlassCard
                  prismBorder={false}
                  shimmer={false}
                  className="p-5 border border-white/10 hover:border-VIRTUS-cyan/50 transition flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10">
                      <Icon className="h-5 w-5 text-sky-400" />
                    </div>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-white">{sub.name}</h3>
                      <p className="font-mono text-xs text-slate-400">
                        {count.toLocaleString("en-IN")} PYQs ({activeRangeObj.label})
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-VIRTUS-cyan shrink-0 group-hover:translate-x-1 transition-transform" />
                </GlassCard>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
// ===== [END SECTION] =====
