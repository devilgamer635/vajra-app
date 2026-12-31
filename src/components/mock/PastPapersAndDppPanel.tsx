"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Calendar, Clock, FileCheck2, Flame, Loader2, Play, Sliders, Sparkles, Zap } from "lucide-react";
import { playVajraChime } from "@/lib/vajra/soundEngine";

interface PastPaperItem {
  examSlug: string;
  examName: string;
  year: number;
  shift: string;
  totalQuestions: number;
  physicsCount: number;
  chemistryCount: number;
  mathsCount: number;
  mcqCount: number;
  numericalCount: number;
}

const DPP_PRESETS = [
  { id: "dpp-15", label: "15-Q Speed DPP", count: 15, mins: 30, diff: "all" as const, tag: "Daily Habit" },
  { id: "dpp-25", label: "25-Q Subject Sprint", count: 25, mins: 50, diff: "medium" as const, tag: "Exam Pace" },
  { id: "dpp-hard", label: "10-Q Rank Booster (Hard)", count: 10, mins: 30, diff: "hard" as const, tag: "99+ %ile" },
];

export function PastPapersAndDppPanel() {
  const router = useRouter();
  const [papers, setPapers] = useState<PastPaperItem[]>([]);
  const [loadingPapers, setLoadingPapers] = useState(true);
  const [launchingKey, setLaunchingKey] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Custom DPP quick builder state
  const [dppSubject, setDppSubject] = useState<string>("all");
  const [fromYear, setFromYear] = useState<number>(2021);
  const [toYear, setToYear] = useState<number>(2026);
  const [dppCount, setDppCount] = useState<number>(15);
  const [dppDiff, setDppDiff] = useState<"all" | "easy" | "medium" | "hard">("all");
  const [buildingDpp, setBuildingDpp] = useState(false);

  useEffect(() => {
    fetch("/api/mock/past-papers?examSlug=jee-main", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setPapers(Array.isArray(d.papers) ? d.papers : []))
      .catch(() => setPapers([]))
      .finally(() => setLoadingPapers(false));
  }, []);

  const launchPastPaper = async (paper: PastPaperItem) => {
    const key = `${paper.year}_${paper.shift}`;
    setErrorMsg(null);
    setLaunchingKey(key);
    try {
      const res = await fetch("/api/mock/past-papers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ examSlug: paper.examSlug, year: paper.year, shift: paper.shift }),
      });
      const data = await res.json();
      if (!res.ok || !data.testId) {
        setErrorMsg(data.error || "Could not launch paper.");
        return;
      }
      playVajraChime("correct");
      router.push(`/mock/${data.testId}`);
    } catch {
      setErrorMsg("Network error launching past paper mock.");
    } finally {
      setLaunchingKey(null);
    }
  };

  const launchCustomDpp = async (overrides?: { count?: number; mins?: number; diff?: "all" | "easy" | "medium" | "hard"; label?: string }) => {
    setErrorMsg(null);
    setBuildingDpp(true);
    const count = overrides?.count ?? dppCount;
    const diff = overrides?.diff ?? dppDiff;
    const mins = overrides?.mins ?? Math.max(15, count * 2);
    const subjectSlugs = dppSubject === "all" ? ["physics", "chemistry", "mathematics"] : [dppSubject];
    const title = overrides?.label
      ? `VAJRA ${overrides.label} (${fromYear}–${toYear})`
      : `Custom DPP · ${dppSubject === "all" ? "PCM" : dppSubject.toUpperCase()} (${count} Qs · ${fromYear}–${toYear})`;
    try {
      const res = await fetch("/api/mock/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          examSlug: "jee-main",
          subjectSlugs,
          questionCount: count,
          durationMinutes: mins,
          difficulty: diff,
          includePyqs: true,
          fromYear,
          toYear,
          title,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.testId) {
        setErrorMsg(data.error || "Could not generate Custom DPP.");
        return;
      }
      playVajraChime("correct");
      router.push(`/mock/${data.testId}`);
    } catch {
      setErrorMsg("Network error generating DPP.");
    } finally {
      setBuildingDpp(false);
    }
  };

  return (
    <div className="mb-6 grid grid-cols-1 lg:grid-cols-2 gap-5 vajra-page-enter">
      {/* FEATURE #1: REAL PAST NTA PAPERS AS FULL 3-HOUR CBT MOCKS */}
      <div className="rounded-2xl border border-slate-800/90 bg-[#0b1122]/90 p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileCheck2 className="h-5 w-5 text-sky-400" />
            <div>
              <h2 className="font-display text-base font-bold text-white">Past NTA Papers as 3-Hr Mocks</h2>
              <p className="text-[11px] text-slate-400">Real JEE Main shifts · Exact 75-Q NTA CBT (+4 / −1)</p>
            </div>
          </div>
          <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-bold text-sky-300">
            {papers.length} Live Shifts
          </span>
        </div>

        {loadingPapers ? (
          <div className="space-y-2.5">
            <div className="h-16 animate-pulse rounded-xl bg-slate-800/50" />
            <div className="h-16 animate-pulse rounded-xl bg-slate-800/50" />
          </div>
        ) : papers.length === 0 ? (
          <div className="rounded-xl border border-slate-800 bg-[#070b17] p-4 text-xs text-slate-400">
            No complete NTA shifts detected yet. Upload papers from VAJRA Studio to see them appear here automatically.
          </div>
        ) : (
          <div className="max-h-60 overflow-y-auto space-y-2.5 pr-1 virtus-scroll">
            {papers.map((p) => {
              const key = `${p.year}_${p.shift}`;
              const busy = launchingKey === key;
              return (
                <div
                  key={key}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#070b17] p-3.5 transition hover:border-sky-400/40"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white truncate">{p.shift}</span>
                      <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300">
                        {p.totalQuestions} Qs
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                      <span>P: {p.physicsCount} · C: {p.chemistryCount} · M: {p.mathsCount}</span>
                      <span>·</span>
                      <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {p.totalQuestions >= 60 ? "180m" : `${Math.round(p.totalQuestions * 2.4)}m`}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={Boolean(launchingKey)}
                    onClick={() => launchPastPaper(p)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:brightness-110 disabled:opacity-50"
                  >
                    {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{busy ? "Launching..." : "Attempt CBT"}</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* FEATURE #2: CUSTOM DPP & YEAR-RANGE SPRINT BUILDER */}
      <div className="rounded-2xl border border-slate-800/90 bg-[#0b1122]/90 p-5 shadow-xl space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sliders className="h-5 w-5 text-indigo-400" />
            <div>
              <h2 className="font-display text-base font-bold text-white">Custom DPP &amp; Year-Range Builder</h2>
              <p className="text-[11px] text-slate-400">Generate timed Daily Practice Problems filtered by year &amp; level</p>
            </div>
          </div>
          <Sparkles className="h-4 w-4 text-amber-400" />
        </div>

        {/* One-Click Presets */}
        <div className="grid grid-cols-3 gap-2">
          {DPP_PRESETS.map((pr) => (
            <button
              key={pr.id}
              type="button"
              disabled={buildingDpp}
              onClick={() => launchCustomDpp({ count: pr.count, mins: pr.mins, diff: pr.diff, label: pr.label })}
              className="rounded-xl border border-slate-800 bg-[#070b17] p-2.5 text-left transition hover:border-indigo-400/50 disabled:opacity-50"
            >
              <div className="text-[10px] font-bold uppercase text-indigo-300">{pr.tag}</div>
              <div className="mt-0.5 text-xs font-bold text-white leading-tight">{pr.label}</div>
              <div className="mt-1 text-[10px] text-slate-400">{pr.mins} mins</div>
            </button>
          ))}
        </div>

        {/* Custom Parameters */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <div>
            <label className="block text-[10px] text-slate-400 mb-1">Subject</label>
            <select value={dppSubject} onChange={(e) => setDppSubject(e.target.value)} className="w-full rounded-xl border border-slate-800 bg-[#070b17] px-2.5 py-2 text-xs text-slate-100">
              <option value="all">All PCM</option>
              <option value="physics">Physics</option>
              <option value="chemistry">Chemistry</option>
              <option value="mathematics">Maths</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1">Difficulty</label>
            <select value={dppDiff} onChange={(e) => setDppDiff(e.target.value as "all" | "easy" | "medium" | "hard")} className="w-full rounded-xl border border-slate-800 bg-[#070b17] px-2.5 py-2 text-xs text-slate-100">
              <option value="all">Mixed</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1">From Year</label>
            <input type="number" min={2002} max={2026} value={fromYear} onChange={(e) => setFromYear(Number(e.target.value))} className="w-full rounded-xl border border-slate-800 bg-[#070b17] px-2.5 py-2 text-xs text-slate-100" />
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1">To Year</label>
            <input type="number" min={2002} max={2026} value={toYear} onChange={(e) => setToYear(Number(e.target.value))} className="w-full rounded-xl border border-slate-800 bg-[#070b17] px-2.5 py-2 text-xs text-slate-100" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <Calendar className="h-3.5 w-3.5 text-sky-400" />
            <span>Questions:</span>
            {[10, 15, 25, 30].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setDppCount(n)}
                className={`rounded-lg px-2 py-1 font-mono text-xs font-bold ${dppCount === n ? "bg-sky-500 text-slate-950" : "bg-slate-800 text-slate-300"}`}
              >
                {n}
              </button>
            ))}
          </div>
          <button
            type="button"
            disabled={buildingDpp}
            onClick={() => launchCustomDpp()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 px-4 py-2 text-xs font-bold text-white shadow-md hover:brightness-110 disabled:opacity-50"
          >
            {buildingDpp ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Zap className="h-3.5 w-3.5" />}
            <span>{buildingDpp ? "Building DPP..." : "Launch Custom DPP"}</span>
          </button>
        </div>

        {errorMsg && (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-medium text-rose-300 flex items-center gap-2">
            <Flame className="h-3.5 w-3.5 shrink-0" /> {errorMsg}
          </div>
        )}
      </div>
    </div>
  );
}
