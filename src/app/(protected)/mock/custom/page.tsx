/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckSquare,
  FileText,
  Layers,
  Loader2,
  Play,
  Printer,
  Search,
  Sparkles,
  Square,
} from "lucide-react";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import type { MockQuestionItem } from "@/types/mock.types";
import { playVajraChime } from "@/lib/vajra/soundEngine";

interface ChapterChoice {
  id: string;
  name: string;
  classLevel: string;
  subjectSlug: string;
  subjectName: string;
  questionCount: number;
  easyCount: number;
  mediumCount: number;
  hardCount: number;
}

interface WorksheetData {
  title: string;
  examName: string;
  positiveMarks: number;
  negativeMarks: number;
  durationMinutes: number;
  chapters: string[];
  questions: MockQuestionItem[];
}

function getAnswerDisplay(q: MockQuestionItem): string {
  const c = q.correct_answer;
  if ("numeric" in c) return String(c.numeric);
  if ("values" in c) return c.values.join(", ");
  if ("value" in c) return `(${c.value})`;
  return "--";
}

export default function CustomChapterTestPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [chapters, setChapters] = useState<ChapterChoice[]>([]);
  const [totalAvailable, setTotalAvailable] = useState(0);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [subjectTab, setSubjectTab] = useState<"all" | "physics" | "chemistry" | "mathematics">("all");
  const [searchQ, setSearchQ] = useState("");
  const [difficulty, setDifficulty] = useState<"all" | "easy" | "medium" | "hard">("all");
  const [count, setCount] = useState(20);
  const [durationMin, setDurationMin] = useState(45);
  const [marking, setMarking] = useState<"4_1" | "3_1" | "4_0">("4_1");
  const [customTitle, setCustomTitle] = useState("");
  const [busyMode, setBusyMode] = useState<"cbt" | "worksheet" | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Printable PDF Worksheet State
  const [worksheet, setWorksheet] = useState<WorksheetData | null>(null);
  const [includeAnswerKey, setIncludeAnswerKey] = useState(true);
  const [includeSolutions, setIncludeSolutions] = useState(false);

  const loadChapters = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/mock/custom?examSlug=jee-main", { cache: "no-store" });
      if (!res.ok) return;
      const d = await res.json();
      setChapters(Array.isArray(d.chapters) ? d.chapters : []);
      setTotalAvailable(Number(d.totalQuestions || 0));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadChapters();
  }, [loadChapters]);

  const filteredChapters = useMemo(() => {
    const q = searchQ.trim().toLowerCase();
    return chapters.filter((c) => {
      if (subjectTab !== "all" && !c.subjectSlug.includes(subjectTab.slice(0, 4))) return false;
      if (!q) return true;
      return c.name.toLowerCase().includes(q) || c.subjectName.toLowerCase().includes(q);
    });
  }, [chapters, subjectTab, searchQ]);

  const selectedPoolCount = useMemo(() => {
    const set = new Set(selectedIds);
    return chapters
      .filter((c) => set.has(c.id))
      .reduce((sum, c) => {
        if (difficulty === "easy") return sum + c.easyCount;
        if (difficulty === "medium") return sum + c.mediumCount;
        if (difficulty === "hard") return sum + c.hardCount;
        return sum + c.questionCount;
      }, 0);
  }, [chapters, selectedIds, difficulty]);

  const toggleChapter = (id: string) => {
    playVajraChime("click");
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : prev.length < 20 ? [...prev, id] : prev
    );
  };

  const handleGenerate = async (mode: "cbt" | "worksheet") => {
    if (selectedIds.length === 0) {
      setError("Pick at least 1 chapter with PYQs to build your test.");
      return;
    }
    setBusyMode(mode);
    setError(null);
    const [pos, neg] = marking === "4_1" ? [4, 1] : marking === "3_1" ? [3, 1] : [4, 0];
    try {
      const res = await fetch("/api/mock/custom", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          examSlug: "jee-main",
          chapterIds: selectedIds,
          difficulty,
          count,
          positiveMarks: pos,
          negativeMarks: neg,
          durationMinutes: durationMin,
          mode,
          title: customTitle.trim() || undefined,
        }),
      });
      const d = await res.json();
      if (!res.ok) {
        setError(d.error || "Could not generate custom test.");
        return;
      }
      if (mode === "cbt" && d.testId) {
        playVajraChime("correct");
        router.push(`/mock/${d.testId}`);
      } else if (mode === "worksheet") {
        playVajraChime("badge");
        setWorksheet(d as WorksheetData);
      }
    } finally {
      setBusyMode(null);
    }
  };

  // --- PRINTABLE PDF WORKSHEET VIEW ---
  if (worksheet) {
    return (
      <div className="mx-auto max-w-4xl px-3 py-4 sm:px-6 space-y-4 vajra-page-enter">
        {/* Controls (hidden when printing to PDF) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#0b1122] p-4">
          <button
            type="button"
            onClick={() => setWorksheet(null)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Builder
          </button>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-1.5 text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={includeAnswerKey}
                onChange={(e) => setIncludeAnswerKey(e.target.checked)}
                className="accent-sky-400"
              />
              Answer Key
            </label>
            <label className="inline-flex items-center gap-1.5 text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={includeSolutions}
                onChange={(e) => setIncludeSolutions(e.target.checked)}
                className="accent-sky-400"
              />
              Full Solutions
            </label>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-extrabold text-slate-950 hover:brightness-110"
            >
              <Printer className="h-4 w-4" /> Print / Save PDF
            </button>
          </div>
        </div>

        {/* Crisp Publication-Grade Printable Worksheet */}
        <article className="vajra-print-sheet rounded-2xl border border-slate-300 bg-white p-6 sm:p-10 text-slate-900 shadow-2xl space-y-6">
          <header className="border-b-2 border-slate-900 pb-4 flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-[0.2em] text-sky-700">
                VAJRA JEE {"\u00b7"} CUSTOM PRACTICE WORKSHEET
              </div>
              <h1 className="mt-1 text-xl sm:text-2xl font-extrabold text-slate-950">
                {worksheet.title}
              </h1>
              <p className="mt-1 text-xs text-slate-600">
                Chapters: {worksheet.chapters.join(", ")}
              </p>
            </div>
            <div className="text-right text-xs font-mono text-slate-700 space-y-0.5">
              <div>Questions: <strong>{worksheet.questions.length}</strong></div>
              <div>Max Marks: <strong>{worksheet.questions.length * worksheet.positiveMarks}</strong> (+{worksheet.positiveMarks} / -{worksheet.negativeMarks})</div>
              <div>Time: <strong>{worksheet.durationMinutes} mins</strong></div>
            </div>
          </header>

          <div className="space-y-6">
            {worksheet.questions.map((q, idx) => (
              <div key={q.id} className="break-inside-avoid border-b border-slate-200 pb-5 last:border-0">
                <div className="mb-1.5 flex items-center justify-between text-[11px] font-mono text-slate-500">
                  <span className="font-bold text-slate-900">
                    Q{idx + 1}. [{q.subject_name} {"\u00b7"} {q.chapter_name}]
                  </span>
                  <span>{q.shift || q.year}</span>
                </div>
                <div className="text-sm text-slate-900 leading-relaxed">
                  <KaTeXRenderer text={q.question_latex} className="text-slate-900" />
                </div>
                {q.question_image_url && (
                  <img
                    src={q.question_image_url}
                    alt={`Question ${idx + 1} diagram`}
                    className="my-3 max-h-56 rounded-lg border border-slate-200 object-contain"
                  />
                )}
                {q.options.length > 0 ? (
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    {q.options.map((opt) => (
                      <div key={opt.key} className="flex items-start gap-2 rounded-lg border border-slate-200 px-3 py-1.5">
                        <span className="font-mono font-bold text-slate-800">({opt.key})</span>
                        <span className="min-w-0 flex-1">
                          <KaTeXRenderer text={opt.text} className="text-slate-900" />
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="mt-2 text-xs font-mono text-slate-600">
                    Numerical Answer: ______________________
                  </div>
                )}
              </div>
            ))}
          </div>

          {includeAnswerKey && (
            <section className="pt-6 border-t-2 border-slate-900 break-before-page space-y-3">
              <h2 className="text-base font-extrabold text-slate-950 uppercase tracking-wider">
                Answer Key
              </h2>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 text-xs font-mono">
                {worksheet.questions.map((q, idx) => (
                  <div key={q.id} className="rounded border border-slate-300 px-2.5 py-1.5 text-center">
                    <strong>Q{idx + 1}:</strong> {getAnswerDisplay(q)}
                  </div>
                ))}
              </div>
            </section>
          )}

          {includeSolutions && (
            <section className="pt-6 border-t border-slate-300 space-y-4">
              <h2 className="text-base font-extrabold text-slate-950 uppercase tracking-wider">
                Step-by-Step Solutions
              </h2>
              {worksheet.questions.map((q, idx) => (
                <div key={q.id} className="break-inside-avoid border-b border-slate-200 pb-3 text-xs sm:text-sm">
                  <div className="font-bold text-slate-900 mb-1">
                    Q{idx + 1} (Answer: {getAnswerDisplay(q)})
                  </div>
                  <KaTeXRenderer text={q.solution_latex} className="text-slate-800" />
                </div>
              ))}
            </section>
          )}
        </article>
      </div>
    );
  }

  // --- BUILDER VIEW ---
  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-6 sm:py-6 space-y-5 vajra-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href="/mock" className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-400 hover:text-sky-300">
          <ArrowLeft className="h-4 w-4" /> Back to Mock Arena
        </Link>
        <span className="rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-1 font-mono text-[11px] font-bold text-sky-300">
          {totalAvailable.toLocaleString("en-IN")} Live PYQs Indexed
        </span>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0b1122]/95 p-4 sm:p-6">
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
          <Layers className="h-6 w-6 text-sky-400" /> Custom Chapter Test &amp; PDF Worksheet Builder
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
          Pick any weak chapters from Physics, Chemistry, or Maths and either launch a live timed CBT mini-mock or export a clean printable PDF worksheet with answer key.
        </p>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 py-2.5 text-xs font-semibold text-rose-200">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Multi-Chapter Picker */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(["all", "physics", "chemistry", "mathematics"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSubjectTab(s)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold capitalize transition ${
                    subjectTab === s
                      ? "bg-sky-500 text-slate-950"
                      : "border border-slate-800 bg-[#070b17] text-slate-300 hover:text-white"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            {selectedIds.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectedIds([])}
                className="text-xs font-semibold text-rose-300 hover:underline"
              >
                Clear ({selectedIds.length})
              </button>
            )}
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQ}
              onChange={(e) => setSearchQ(e.target.value)}
              placeholder="Search chapter (e.g. Electrostatics, Vectors, Hydrocarbons)..."
              className="w-full rounded-xl border border-slate-800 bg-[#070b17] pl-9 pr-3 py-2 text-xs text-white outline-none focus:border-sky-400"
            />
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-xs text-sky-300">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading chapters &amp; live PYQ counts...
            </div>
          ) : (
            <div className="max-h-[450px] overflow-y-auto space-y-1.5 pr-1 virtus-scroll">
              {filteredChapters.map((c) => {
                const checked = selectedIds.includes(c.id);
                const disabled = c.questionCount === 0;
                return (
                  <button
                    key={c.id}
                    type="button"
                    disabled={disabled}
                    onClick={() => toggleChapter(c.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs transition ${
                      checked
                        ? "border-sky-400 bg-sky-500/15 text-white"
                        : "border-slate-800 bg-[#070b17] text-slate-300 hover:border-slate-600"
                    } disabled:opacity-40 disabled:cursor-not-allowed`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {checked ? (
                        <CheckSquare className="h-4 w-4 text-sky-400 shrink-0" />
                      ) : (
                        <Square className="h-4 w-4 text-slate-500 shrink-0" />
                      )}
                      <div className="min-w-0">
                        <div className="font-semibold truncate">{c.name}</div>
                        <div className="text-[10px] text-slate-400">
                          {c.subjectName} {"\u00b7"} {c.classLevel}
                        </div>
                      </div>
                    </div>
                    <span className="rounded-md bg-slate-800/90 px-2 py-0.5 font-mono text-[11px] font-bold text-cyan-300 shrink-0">
                      {c.questionCount} Qs
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Configuration & Dual Launch */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#0b1122] p-5 space-y-4 h-fit">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-amber-400" /> Test Settings
            </h2>
            <span className="font-mono text-xs text-sky-300">
              {selectedIds.length} ch {"\u00b7"} {selectedPoolCount} Qs available
            </span>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] text-slate-400 font-semibold">Custom Title (optional)</label>
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              placeholder="e.g. Sunday Weak-Chapter Drill"
              className="w-full rounded-xl border border-slate-800 bg-[#070b17] px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] text-slate-400 font-semibold">Difficulty</label>
            <div className="grid grid-cols-4 gap-1.5">
              {(["all", "easy", "medium", "hard"] as const).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDifficulty(d)}
                  className={`rounded-xl border py-1.5 text-xs font-bold capitalize transition ${
                    difficulty === d
                      ? "border-sky-400 bg-sky-500/20 text-sky-200"
                      : "border-slate-800 bg-[#070b17] text-slate-400"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-[11px] text-slate-400 font-semibold">Questions: {count}</label>
              <div className="flex flex-wrap gap-1.5">
                {[10, 15, 20, 25, 30].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => {
                      setCount(n);
                      setDurationMin(Math.round(n * 2.2));
                    }}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-bold ${
                      count === n
                        ? "border-sky-400 bg-sky-500 text-slate-950"
                        : "border-slate-800 bg-[#070b17] text-slate-300"
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] text-slate-400 font-semibold">Duration (mins)</label>
              <input
                type="number"
                min={10}
                max={180}
                value={durationMin}
                onChange={(e) => setDurationMin(Math.max(10, Math.min(180, Number(e.target.value) || 30)))}
                className="w-full rounded-xl border border-slate-800 bg-[#070b17] px-3 py-2 font-mono text-xs text-white outline-none focus:border-sky-400"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] text-slate-400 font-semibold">Marking Scheme</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "4_1", label: "+4 / -1 (JEE)" },
                { id: "3_1", label: "+3 / -1 (BITSAT)" },
                { id: "4_0", label: "+4 / 0 (Drill)" },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMarking(m.id as "4_1" | "3_1" | "4_0")}
                  className={`rounded-xl border py-2 text-[11px] font-bold transition ${
                    marking === m.id
                      ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                      : "border-slate-800 bg-[#070b17] text-slate-400"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-slate-800">
            <button
              type="button"
              disabled={busyMode !== null || selectedIds.length === 0}
              onClick={() => void handleGenerate("cbt")}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 py-3 text-xs sm:text-sm font-extrabold text-slate-950 hover:brightness-110 disabled:opacity-45"
            >
              {busyMode === "cbt" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
              Launch Timed CBT Mini-Mock
            </button>

            <button
              type="button"
              disabled={busyMode !== null || selectedIds.length === 0}
              onClick={() => void handleGenerate("worksheet")}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/45 bg-emerald-500/15 py-2.5 text-xs sm:text-sm font-bold text-emerald-200 hover:bg-emerald-500/25 disabled:opacity-45"
            >
              {busyMode === "worksheet" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <FileText className="h-4 w-4" />
              )}
              Generate Printable PDF Worksheet
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
