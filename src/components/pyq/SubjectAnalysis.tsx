// ===== [SECTION: PYQ / SubjectAnalysis] =====
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { ArrowLeft, ArrowRight, BarChart2, CalendarRange, Flame, Layers } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { buildYearRangeOptions } from "@/types/pyq.types";
import { cn } from "@/lib/utils";
import type { Chapter, Exam, Subject } from "@/types/database.types";

export interface SubjectQuestionMeta {
  id: string;
  chapter_id: string;
  topic_id: string | null;
  topicName: string | null;
  year: number;
  difficulty: "easy" | "medium" | "hard";
  is_repeated: boolean;
}

interface SubjectAnalysisProps {
  exam: Exam;
  subject: Subject;
  chapters: Chapter[];
  questionsMeta: SubjectQuestionMeta[];
  initialRange: string;
}

type ClassFilter = "11th" | "12th" | "Both";

const DIFF_COLORS = {
  easy: "#22FF88",
  medium: "#38BDF8",
  hard: "#FF3DCB",
};

export function SubjectAnalysis({
  exam,
  subject,
  chapters,
  questionsMeta,
  initialRange,
}: SubjectAnalysisProps) {
  const storageKey = `vajra_pyq_range_${exam.slug}`;
  const rangeOptions = useMemo(() => buildYearRangeOptions(exam.started_year), [exam.started_year]);
  const [selectedRange, setSelectedRange] = useState(initialRange || "all");
  const [classFilter, setClassFilter] = useState<ClassFilter>("Both");

  useEffect(() => {
    const saved = sessionStorage.getItem(storageKey);
    if (!initialRange && saved && rangeOptions.some((o) => o.value === saved)) {
      setSelectedRange(saved);
    } else if (initialRange) {
      sessionStorage.setItem(storageKey, initialRange);
    }
  }, [initialRange, storageKey, rangeOptions]);

  const activeRangeObj =
    rangeOptions.find((o) => o.value === selectedRange) ?? rangeOptions[rangeOptions.length - 1];

  const rangeQuestions = useMemo(
    () => questionsMeta.filter((q) => q.year >= activeRangeObj.minYear),
    [questionsMeta, activeRangeObj]
  );

  const visibleChapters = useMemo(() => {
    if (classFilter === "Both") return chapters;
    return chapters.filter((c) => c.class_level === classFilter);
  }, [chapters, classFilter]);

  const visibleChapterIds = useMemo(
    () => new Set(visibleChapters.map((c) => c.id)),
    [visibleChapters]
  );

  const scopedQuestions = useMemo(
    () => rangeQuestions.filter((q) => visibleChapterIds.has(q.chapter_id)),
    [rangeQuestions, visibleChapterIds]
  );

  // Year-wise breakdown for scoped questions
  const yearBreakdown = useMemo(() => {
    const map = new Map<number, number>();
    for (const q of scopedQuestions) {
      map.set(q.year, (map.get(q.year) ?? 0) + 1);
    }
    return Array.from(map.entries())
      .sort((a, b) => b[0] - a[0])
      .map(([year, count]) => ({ year, count }));
  }, [scopedQuestions]);

  // Horizontal bar data for chapters (clean labels, zero overlap)
  const chapterChartData = useMemo(() => {
    const countMap = new Map<string, number>();
    for (const q of rangeQuestions) {
      countMap.set(q.chapter_id, (countMap.get(q.chapter_id) ?? 0) + 1);
    }
    return visibleChapters
      .map((ch) => ({
        id: ch.id,
        name: ch.name,
        shortLabel: ch.name.length > 22 ? `${ch.name.slice(0, 21)}â€¦` : ch.name,
        pyqCount: countMap.get(ch.id) ?? 0,
        class_level: ch.class_level,
        weightage_pct: ch.weightage_pct,
        slug: ch.slug,
      }))
      .sort((a, b) => b.pyqCount - a.pyqCount || a.name.localeCompare(b.name));
  }, [visibleChapters, rangeQuestions]);

  const difficultyData = useMemo(() => {
    const counts = { easy: 0, medium: 0, hard: 0 };
    for (const q of scopedQuestions) {
      counts[q.difficulty] = (counts[q.difficulty] ?? 0) + 1;
    }
    return [
      { name: "Easy", value: counts.easy, color: DIFF_COLORS.easy },
      { name: "Medium", value: counts.medium, color: DIFF_COLORS.medium },
      { name: "Hard", value: counts.hard, color: DIFF_COLORS.hard },
    ].filter((d) => d.value > 0);
  }, [scopedQuestions]);

  const repeatedTopics = useMemo(() => {
    const map = new Map<string, { name: string; count: number }>();
    for (const q of scopedQuestions) {
      if (!q.topicName) continue;
      const prev = map.get(q.topicName) ?? { name: q.topicName, count: 0 };
      prev.count += q.is_repeated ? 2 : 1;
      map.set(q.topicName, prev);
    }
    return Array.from(map.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [scopedQuestions]);

  return (
    <div className="space-y-6 pb-8">
      {/* Header + Back Button + Class Toggle */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <Link
            href={`/pyq/${exam.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-VIRTUS-cyan transition mb-2"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to {exam.name} Overview
          </Link>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            {subject.name} â€” PYQ Analysis
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            Window: <strong className="text-VIRTUS-cyan">{activeRangeObj.label}</strong> Â·{" "}
            <strong className="font-mono text-white">{scopedQuestions.length}</strong> PYQs in{" "}
            {subject.name} ({classFilter})
          </p>
        </div>

        <div className="flex items-center gap-1.5 rounded-2xl border border-white/10 bg-slate-950/75 p-1.5">
          {(["11th", "12th", "Both"] as ClassFilter[]).map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => setClassFilter(cls)}
              className={cn(
                "rounded-xl px-4 py-2 text-xs sm:text-sm font-display font-semibold transition-all",
                classFilter === cls
                  ? "bg-gradient-to-r from-VIRTUS-cyan/25 to-VIRTUS-blue/25 text-white shadow-neon-cyan"
                  : "text-slate-400 hover:text-white"
              )}
            >
              {cls === "Both" ? "Both (11th + 12th)" : `Class ${cls}`}
            </button>
          ))}
        </div>
      </div>

      {/* Analysis Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Clean Horizontal Chapter Bar Chart (No Overlapping Labels) */}
        <GlassCard
          prismBorder={false}
          shimmer={false}
          glowColor="none"
          className="lg:col-span-6 p-5 border border-white/10"
        >
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
              <BarChart2 className="h-4 w-4 text-sky-400" /> Chapter-Wise PYQ Count ({classFilter})
            </h2>
            <span className="text-[11px] text-slate-400">Top {Math.min(12, chapterChartData.length)}</span>
          </div>

          {chapterChartData.length === 0 ? (
            <p className="py-12 text-center text-xs text-slate-400">
              No chapters found for this class filter.
            </p>
          ) : (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chapterChartData.slice(0, 12)}
                  layout="vertical"
                  margin={{ top: 4, right: 16, left: 8, bottom: 4 }}
                >
                  <XAxis type="number" tick={{ fill: "#94A3B8", fontSize: 11 }} allowDecimals={false} />
                  <YAxis
                    type="category"
                    dataKey="shortLabel"
                    width={148}
                    tick={{ fill: "#CBD5E1", fontSize: 11 }}
                  />
                  <Tooltip
                    cursor={{ fill: "rgba(255,255,255,0.03)" }}
                    contentStyle={{
                      backgroundColor: "#070B19",
                      borderColor: "rgba(0,229,255,0.3)",
                      borderRadius: "12px",
                      color: "#fff",
                      fontSize: "12px",
                    }}
                    formatter={(val: unknown, _name: unknown, item: { payload?: { name?: string } }) => [
                      `${val} PYQs`,
                      item?.payload?.name ?? "Chapter",
                    ]}
                  />
                  <Bar dataKey="pyqCount" fill="#00E5FF" radius={[0, 6, 6, 0]} barSize={14} isAnimationActive={false} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </GlassCard>

        {/* Year & Coverage Breakdown */}
        <GlassCard
          prismBorder={false}
          shimmer={false}
          glowColor="none"
          className="lg:col-span-3 p-5 border border-white/10 flex flex-col justify-between"
        >
          <div>
            <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white mb-3">
              <CalendarRange className="h-4 w-4 text-violet-400" /> Year Coverage
            </h2>

            {yearBreakdown.length === 0 ? (
              <p className="py-10 text-center text-xs text-slate-400">
                No PYQs in selected range.
              </p>
            ) : (
              <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
                {yearBreakdown.map((item) => {
                  const pct =
                    scopedQuestions.length > 0
                      ? Math.round((item.count / scopedQuestions.length) * 100)
                      : 0;
                  return (
                    <div
                      key={item.year}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-bold text-white">{item.year}</span>
                        <span className="font-mono text-violet-300">
                          {item.count} Qs ({pct}%)
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full rounded-full bg-violet-400 transition-all duration-300"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="mt-4 border-t border-white/10 pt-3 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Active Chapters</span>
            <span className="font-mono font-semibold text-white">
              {chapterChartData.filter((c) => c.pyqCount > 0).length} / {chapterChartData.length}
            </span>
          </div>
        </GlassCard>

        {/* Difficulty Split + Most-Repeated Topics */}
        <GlassCard
          prismBorder={false}
          shimmer={false}
          glowColor="none"
          className="lg:col-span-3 p-5 border border-white/10 flex flex-col justify-between gap-3"
        >
          <div>
            <h2 className="font-display text-sm font-semibold text-white mb-2">Difficulty Split</h2>
            {difficultyData.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-400">No questions yet.</p>
            ) : (
              <div className="h-32 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={difficultyData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={28}
                      outerRadius={48}
                      paddingAngle={3}
                    >
                      {difficultyData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#070B19",
                        borderColor: "rgba(255,255,255,0.15)",
                        borderRadius: "10px",
                        color: "#fff",
                        fontSize: "12px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}
            <div className="flex flex-wrap justify-center gap-3 text-[11px] text-slate-300">
              {difficultyData.map((d) => (
                <span key={d.name} className="inline-flex items-center gap-1">
                  <span style={{ backgroundColor: d.color }} className="h-2 w-2 rounded-full" />
                  {d.name} ({d.value})
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-2.5">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-300 mb-1.5">
              <Flame className="h-3.5 w-3.5" /> Most-Repeated Topics
            </p>
            {repeatedTopics.length === 0 ? (
              <p className="text-[11px] text-slate-400">No tagged topics yet.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {repeatedTopics.map((t) => (
                  <span
                    key={t.name}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] text-slate-200"
                  >
                    {t.name}
                  </span>
                ))}
              </div>
            )}
          </div>
        </GlassCard>
      </div>

      {/* Chapter List */}
      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-display text-base sm:text-lg font-semibold text-white">
            <Layers className="h-4 w-4 text-VIRTUS-cyan" /> Chapters ({visibleChapters.length})
          </h2>
          <span className="text-xs text-slate-400">Click any chapter to launch PYQ practice</span>
        </div>

        {chapterChartData.length === 0 ? (
          <GlassCard prismBorder={false} shimmer={false} className="p-6 text-center border border-white/10">
            <p className="text-sm text-slate-300">
              No chapters listed for Class {classFilter}. Try switching to &ldquo;Both&rdquo;.
            </p>
          </GlassCard>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {chapterChartData.map((ch, idx) => (
              <Link
                key={ch.id}
                href={`/pyq/${exam.slug}/${subject.slug}/${ch.slug}?range=${selectedRange}`}
                prefetch={false}
                className="block focus-visible:outline-none group"
              >
                <GlassCard
                  prismBorder={false}
                  shimmer={false}
                  className="p-4 border border-white/10 hover:border-VIRTUS-cyan/50 transition flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-slate-400">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="truncate font-display text-sm sm:text-base font-bold text-white">
                        {ch.name}
                      </h3>
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2.5 text-[11px] text-slate-400">
                      <span className="rounded bg-white/[0.06] px-2 py-0.5 text-slate-300">
                        Class {ch.class_level}
                      </span>
                      <span>Exam Weightage: ~{ch.weightage_pct}%</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <p className="font-mono text-base font-bold text-VIRTUS-cyan">{ch.pyqCount}</p>
                      <p className="text-[10px] uppercase tracking-wider text-slate-400">PYQs</p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-VIRTUS-cyan group-hover:translate-x-0.5 transition-all" />
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
// ===== [END SECTION] =====
