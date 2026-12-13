"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpenCheck,
  CheckSquare,
  Square,
  Search,
  RotateCcw,
} from "lucide-react";
import { FULL_SYLLABUS, type SubjectSlug } from "@/config/syllabus.config";

type StageKey = "theory" | "practice" | "pyqs" | "test" | "revision";

const STAGES: { key: StageKey; label: string; short: string; color: string }[] = [
  { key: "theory", label: "Theory", short: "Theory", color: "text-sky-400" },
  { key: "practice", label: "Practice", short: "Practice", color: "text-indigo-400" },
  { key: "pyqs", label: "PYQs", short: "PYQs", color: "text-amber-400" },
  { key: "test", label: "Test", short: "Test", color: "text-emerald-400" },
  { key: "revision", label: "Revision", short: "Rev", color: "text-purple-400" },
];

type ProgressMap = Record<string, Partial<Record<StageKey, boolean>>>;

export default function SyllabusTrackerPage() {
  const [subject, setSubject] = useState<SubjectSlug>("physics");
  const [classFilter, setClassFilter] = useState<"all" | "11" | "12">("all");
  const [query, setQuery] = useState("");
  const [progress, setProgress] = useState<ProgressMap>({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem("vajra_syllabus_matrix_v1");
      if (raw) setProgress(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  const toggleStage = (chapterKey: string, stage: StageKey) => {
    setProgress((prev) => {
      const current = prev[chapterKey] ?? {};
      const next: ProgressMap = {
        ...prev,
        [chapterKey]: { ...current, [stage]: !current[stage] },
      };
      try {
        localStorage.setItem("vajra_syllabus_matrix_v1", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const allChapters = useMemo(() => {
    const out: { key: string; subject: SubjectSlug; slug: string; name: string; classLevel: "11" | "12" }[] = [];
    (["physics", "chemistry", "mathematics"] as SubjectSlug[]).forEach((sub) => {
      FULL_SYLLABUS[sub].forEach((ch) => {
        out.push({
          key: `${sub}:${ch.slug}`,
          subject: sub,
          slug: ch.slug,
          name: ch.name,
          classLevel: String(ch.class_level).includes("12") ? "12" : "11",
        });
      });
    });
    return out;
  }, []);

  const overallStats = useMemo(() => {
    const totalBoxes = allChapters.length * 5;
    let ticked = 0;
    let fullChapters = 0;
    for (const ch of allChapters) {
      const p = progress[ch.key] ?? {};
      const count = STAGES.filter((s) => Boolean(p[s.key])).length;
      ticked += count;
      if (count === 5) fullChapters++;
    }
    return {
      totalChapters: allChapters.length,
      fullChapters,
      pct: totalBoxes > 0 ? Math.round((ticked / totalBoxes) * 100) : 0,
    };
  }, [allChapters, progress]);

  const visibleChapters = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allChapters.filter((ch) => {
      if (ch.subject !== subject) return false;
      if (classFilter !== "all" && ch.classLevel !== classFilter) return false;
      if (q && !ch.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [allChapters, subject, classFilter, query]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/study-corner" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition">
          <ArrowLeft className="h-4 w-4" /> Back to Study Corner
        </Link>
        <div className="flex items-center gap-2">
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            {overallStats.fullChapters}/{overallStats.totalChapters} Chapters 100% Complete ({overallStats.pct}% Overall)
          </span>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <BookOpenCheck className="h-7 w-7 text-emerald-400" />
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Complete PCM Syllabus Tracker</h1>
        </div>
        <p className="text-sm text-slate-400">
          Every Class 11th &amp; 12th chapter across Physics, Chemistry &amp; Mathematics with 5-stage mastery checkboxes: Theory, Practice, PYQs, Test &amp; Revision.
        </p>
      </div>

      {/* Subject Tabs + Class Filter + Search */}
      <div className="flex flex-col lg:flex-row gap-3 justify-between">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { slug: "physics", label: "Physics" },
              { slug: "chemistry", label: "Chemistry" },
              { slug: "mathematics", label: "Mathematics" },
            ] as const
          ).map((tab) => {
            const subTotal = allChapters.filter((c) => c.subject === tab.slug).length;
            return (
              <button
                key={tab.slug}
                type="button"
                onClick={() => setSubject(tab.slug)}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition border ${
                  subject === tab.slug
                    ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                    : "border-slate-800 bg-[#0D1424] text-slate-400 hover:text-white"
                }`}
              >
                {tab.label} ({subTotal})
              </button>
            );
          })}

          <div className="h-8 w-px bg-slate-800 mx-1 hidden sm:block" />

          {(["all", "11", "12"] as const).map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => setClassFilter(cls)}
              className={`rounded-xl px-3 py-2 text-xs font-semibold transition border ${
                classFilter === cls
                  ? "border-sky-400/50 bg-sky-500/20 text-sky-200"
                  : "border-slate-800 bg-[#0D1424] text-slate-400 hover:text-white"
              }`}
            >
              {cls === "all" ? "All Classes" : `Class ${cls}th`}
            </button>
          ))}
        </div>

        <div className="relative min-w-[260px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter chapter..."
            className="w-full rounded-xl border border-slate-800 bg-[#0D1424] pl-9 pr-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none"
          />
        </div>
      </div>

      {/* Clean List View with 5 Tick Boxes */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0D1424]">
        <div className="hidden md:grid md:grid-cols-12 items-center border-b border-slate-800 bg-slate-900/70 px-4 py-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
          <div className="col-span-6">Chapter &amp; Class</div>
          <div className="col-span-5 grid grid-cols-5 text-center">
            {STAGES.map((st) => (
              <span key={st.key} className={st.color}>{st.label}</span>
            ))}
          </div>
          <div className="col-span-1 text-right">Done</div>
        </div>

        <div className="divide-y divide-slate-800/80">
          {visibleChapters.map((ch, idx) => {
            const p = progress[ch.key] ?? {};
            const completedStages = STAGES.filter((s) => Boolean(p[s.key])).length;
            return (
              <div
                key={ch.key}
                className={`grid grid-cols-1 md:grid-cols-12 items-center gap-3 px-4 py-3.5 transition ${
                  completedStages === 5 ? "bg-emerald-500/[0.06]" : "hover:bg-slate-900/40"
                }`}
              >
                <div className="md:col-span-6 flex items-center gap-2.5 min-w-0">
                  <span className="w-6 text-xs font-mono text-slate-500 shrink-0">{idx + 1}.</span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-bold text-slate-300 shrink-0">
                    {ch.classLevel}th
                  </span>
                  <span className="text-sm font-medium text-white truncate">{ch.name}</span>
                </div>

                <div className="md:col-span-5 grid grid-cols-5 gap-1">
                  {STAGES.map((st) => {
                    const checked = Boolean(p[st.key]);
                    return (
                      <button
                        key={st.key}
                        type="button"
                        onClick={() => toggleStage(ch.key, st.key)}
                        className={`flex flex-col md:flex-row items-center justify-center gap-1 rounded-lg py-1.5 px-1 text-[11px] font-medium transition ${
                          checked
                            ? "bg-slate-800/90 text-white"
                            : "text-slate-500 hover:bg-slate-900 hover:text-slate-300"
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className={`h-4 w-4 ${st.color}`} />
                        ) : (
                          <Square className="h-4 w-4 text-slate-600" />
                        )}
                        <span className="md:hidden text-[10px]">{st.short}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="md:col-span-1 flex items-center justify-between md:justify-end text-xs font-bold">
                  <span className="md:hidden text-slate-400">Progress:</span>
                  <span className={completedStages === 5 ? "text-emerald-400" : "text-slate-400"}>
                    {completedStages}/5
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            setProgress({});
            try { localStorage.removeItem("vajra_syllabus_matrix_v1"); } catch {}
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] px-3 py-1.5 text-xs text-slate-400 hover:text-rose-300 transition"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset All Progress
        </button>
      </div>
    </div>
  );
}