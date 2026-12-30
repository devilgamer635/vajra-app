"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ExternalLink,
  Layers,
  Moon,
  Search,
  Sparkles,
  Sun,
} from "lucide-react";
import {
  fetchAllChapters,
  fetchAllShortNoteTopics,
  loadGlobalProgress,
  saveChapterProgress,
  triggerCelebration,
} from "@/lib/study-vault/client";
import type {
  ProgressMap,
  StudyChapter,
  VaultShortNoteTopic,
  VaultSubject,
} from "@/lib/study-vault/types";

function formatMathText(raw: string): string {
  if (!raw) return "";
  let s = raw;
  s = s.replace(/\\text\{([^{}]*)\}/g, "$1");
  s = s.replace(/\\mathrm\{([^{}]*)\}/g, "$1");
  s = s.replace(/\\mathbf\{([^{}]*)\}/g, "$1");
  s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, "($1)/($2)");
  s = s.replace(/\\sqrt\{([^{}]*)\}/g, "\u221a($1)");
  s = s.replace(/\^\\circ/g, "\u00b0");
  const replacements: Array<[RegExp, string]> = [
    [/\\pm\b/g, "\u00b1"],
    [/\\mp\b/g, "\u2213"],
    [/\\times\b/g, "\u00d7"],
    [/\\cdot\b/g, "\u00b7"],
    [/\\div\b/g, "\u00f7"],
    [/\\leq\b/g, "\u2264"],
    [/\\le\b/g, "\u2264"],
    [/\\geq\b/g, "\u2265"],
    [/\\ge\b/g, "\u2265"],
    [/\\neq\b/g, "\u2260"],
    [/\\approx\b/g, "\u2248"],
    [/\\propto\b/g, "\u221d"],
    [/\\infty\b/g, "\u221e"],
    [/\\rightarrow\b/g, "\u2192"],
    [/\\to\b/g, "\u2192"],
    [/\\Rightarrow\b/g, "\u21d2"],
    [/\\leftrightarrow\b/g, "\u2194"],
    [/\\partial\b/g, "\u2202"],
    [/\\sum\b/g, "\u2211"],
    [/\\int\b/g, "\u222b"],
    [/\\alpha\b/g, "\u03b1"],
    [/\\beta\b/g, "\u03b2"],
    [/\\gamma\b/g, "\u03b3"],
    [/\\delta\b/g, "\u03b4"],
    [/\\Delta\b/g, "\u0394"],
    [/\\theta\b/g, "\u03b8"],
    [/\\lambda\b/g, "\u03bb"],
    [/\\mu\b/g, "\u03bc"],
    [/\\pi\b/g, "\u03c0"],
    [/\\sigma\b/g, "\u03c3"],
    [/\\rho\b/g, "\u03c1"],
    [/\\omega\b/g, "\u03c9"],
    [/\\Omega\b/g, "\u03a9"],
    [/\\phi\b/g, "\u03c6"],
    [/\\psi\b/g, "\u03c8"],
    [/\\eta\b/g, "\u03b7"],
    [/\\varepsilon\b/g, "\u03b5"],
    [/\\epsilon\b/g, "\u03b5"],
  ];
  for (const [pattern, target] of replacements) {
    s = s.replace(pattern, target);
  }
  s = s.replace(/\\left|\\right/g, "");
  s = s.replace(/\$/g, "");
  s = s.replace(/\{([^{}]{1,20})\}/g, "$1");
  return s.replace(/\s+/g, " ").trim();
}

export default function ShortNotesMiniAppPage() {
  const [chapters, setChapters] = useState<StudyChapter[]>([]);
  const [topics, setTopics] = useState<VaultShortNoteTopic[]>([]);
  const [progressMap, setProgressMap] = useState<ProgressMap>({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [selectedClass, setSelectedClass] = useState<11 | 12 | "all">(11);
  const [selectedSubject, setSelectedSubject] = useState<VaultSubject>("physics");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedChapterSlug, setSelectedChapterSlug] = useState<string | null>(null);
  const [highYieldOnly, setHighYieldOnly] = useState(false);
  const [paperTheme, setPaperTheme] = useState<"paper" | "night">("paper");

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [chs, tps, prog] = await Promise.all([
          fetchAllChapters(),
          fetchAllShortNoteTopics(),
          loadGlobalProgress(),
        ]);
        if (!active) return;
        setChapters(chs);
        setTopics(tps);
        setProgressMap(prog);
        if (chs.length === 0 || tps.length === 0) {
          setLoadError(
            "Short Notes returned no rows from Supabase. Check RLS SELECT policies on study_chapters and short_notes_topics."
          );
        }
      } catch {
        if (active) {
          setLoadError("Unable to reach Supabase study vault. Check your network and .env.local keys.");
        }
      } finally {
        if (active) setLoading(false);
      }
    })();

    const onProg = (e: Event) => {
      const detail = (e as CustomEvent<ProgressMap>).detail;
      if (detail && active) setProgressMap(detail);
    };
    window.addEventListener("virtus:progress-updated", onProg);
    return () => {
      active = false;
      window.removeEventListener("virtus:progress-updated", onProg);
    };
  }, []);

  const topicsByChapterId = useMemo(() => {
    const map = new Map<string, VaultShortNoteTopic[]>();
    for (const tp of topics) {
      const list = map.get(tp.chapter_id) ?? [];
      list.push(tp);
      map.set(tp.chapter_id, list);
    }
    return map;
  }, [topics]);

  const dashboardStats = useMemo(() => {
    const allTopicKeys = new Set(topics.map((t) => t.topic_key));
    let completedTopics = 0;
    let highYieldTopics = 0;
    for (const t of topics) {
      if (t.is_high_yield) highYieldTopics++;
    }
    for (const p of Object.values(progressMap)) {
      for (const key of p.completed_topic_keys) {
        if (allTopicKeys.has(key)) completedTopics++;
      }
    }
    const pct = topics.length > 0 ? Math.round((completedTopics / topics.length) * 100) : 0;
    return {
      totalChapters: chapters.length,
      totalTopics: topics.length,
      highYieldTopics,
      completedTopics,
      pct,
    };
  }, [chapters, topics, progressMap]);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return chapters.filter((ch) => {
      if (selectedClass !== "all" && ch.class_level !== selectedClass) return false;
      if (ch.subject !== selectedSubject) return false;
      if (q && !ch.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [chapters, selectedClass, selectedSubject, searchQuery]);

  const selectedChapter = useMemo(
    () => chapters.find((ch) => ch.slug === selectedChapterSlug) ?? null,
    [chapters, selectedChapterSlug]
  );

  const chapterTopics = useMemo(() => {
    if (!selectedChapter) return [];
    return topicsByChapterId.get(selectedChapter.id) ?? [];
  }, [selectedChapter, topicsByChapterId]);

  const displayedTopics = useMemo(
    () => (highYieldOnly ? chapterTopics.filter((t) => t.is_high_yield) : chapterTopics),
    [chapterTopics, highYieldOnly]
  );

  const chapterProgress = useMemo(() => {
    if (!selectedChapter) return undefined;
    return progressMap[selectedChapter.slug];
  }, [selectedChapter, progressMap]);

  const completedSet = new Set(chapterProgress?.completed_topic_keys ?? []);
  const chapterDoneCount = chapterTopics.filter((t) => completedSet.has(t.topic_key)).length;
  const chapterPct =
    chapterTopics.length > 0 ? Math.round((chapterDoneCount / chapterTopics.length) * 100) : 0;

  const toggleTopic = async (topicKey: string) => {
    if (!selectedChapter) return;
    let shouldCelebrate = false;
    const next = await saveChapterProgress(selectedChapter.slug, (prev) => {
      const done = new Set(prev.completed_topic_keys);
      if (done.has(topicKey)) {
        done.delete(topicKey);
      } else {
        done.add(topicKey);
      }
      const allDone =
        chapterTopics.length > 0 &&
        chapterTopics.every((t) => done.has(t.topic_key));
      if (allDone && !prev.completed_celebrated) {
        shouldCelebrate = true;
      }
      return {
        ...prev,
        completed_topic_keys: Array.from(done),
        syllabus_stages: {
          ...prev.syllabus_stages,
          theory: allDone ? true : prev.syllabus_stages.theory,
        },
        completed_celebrated: prev.completed_celebrated || allDone,
      };
    });
    setProgressMap(next);
    if (shouldCelebrate) {
      triggerCelebration({
        title: "Short Notes Complete: " + selectedChapter.title,
        subtitle: "All " + chapterTopics.length + " topics synced across Virtus!",
        type: "chapter",
        gems: 10,
      });
    }
  };

  const isPaper = paperTheme === "paper";

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/study-corner"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Hub
          </Link>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Short Notes Notebook
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Concise notebook sheets with highlighted values, formulas, and globally synced topic checkboxes.
          </p>
        </div>

        {selectedChapter && (
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPaperTheme((t) => (t === "paper" ? "night" : "paper"))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#0b1324] px-3 py-2 text-xs font-semibold text-slate-200 hover:border-amber-400/50 transition"
            >
              {isPaper ? (
                <>
                  <Moon className="h-3.5 w-3.5 text-sky-300" /> Night Sheet
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-300" /> Paper Sheet
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedChapterSlug(null);
                setHighYieldOnly(false);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#0b1324] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400/50 transition"
            >
              All Chapters
            </button>
          </div>
        )}
      </div>

      {/* Dashboard Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-3.5">
          <p className="text-[11px] font-medium text-slate-400">Total Chapters</p>
          <p className="mt-1 text-xl sm:text-2xl font-bold text-white">
            {dashboardStats.totalChapters}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-3.5">
          <p className="text-[11px] font-medium text-slate-400">Total Topics</p>
          <p className="mt-1 text-xl sm:text-2xl font-bold text-sky-300">
            {dashboardStats.totalTopics}
          </p>
        </div>
        <div className="rounded-2xl border border-amber-400/35 bg-[#0b1324] p-3.5">
          <p className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-200">
            <Sparkles className="h-3 w-3" /> High-Yield
          </p>
          <p className="mt-1 text-xl sm:text-2xl font-bold text-amber-300">
            {dashboardStats.highYieldTopics}
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-400/35 bg-[#0b1324] p-3.5">
          <p className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300">
            <CheckCircle2 className="h-3 w-3" /> Synced Done
          </p>
          <p className="mt-1 text-xl sm:text-2xl font-bold text-emerald-300">
            {dashboardStats.completedTopics} ({dashboardStats.pct}%)
          </p>
        </div>
      </div>

      {loadError && (
        <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs sm:text-sm text-rose-200">
          {loadError}
        </div>
      )}

      {loading ? (
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="h-32 rounded-2xl border border-slate-800 bg-[#0b1324] animate-pulse"
            />
          ))}
        </div>
      ) : !selectedChapter ? (
        /* Class -> Subject -> Chapter Picker */
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-800/90 bg-[#0b1324] p-4 space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-1.5">
                {([11, 12, "all"] as const).map((cls) => (
                  <button
                    key={String(cls)}
                    type="button"
                    onClick={() => setSelectedClass(cls)}
                    className={
                      selectedClass === cls
                        ? "rounded-xl bg-amber-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 transition"
                        : "rounded-xl border border-slate-800 bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white transition"
                    }
                  >
                    {cls === "all" ? "All Classes" : "Class " + cls}
                  </button>
                ))}
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search chapter..."
                  className="w-full rounded-xl border border-slate-800 bg-zinc-950 py-2 pl-9 pr-3 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(["physics", "chemistry", "mathematics"] as VaultSubject[]).map((sub) => {
                const subCount = chapters.filter(
                  (c) =>
                    c.subject === sub &&
                    (selectedClass === "all" || c.class_level === selectedClass)
                ).length;
                return (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSelectedSubject(sub)}
                    className={
                      selectedSubject === sub
                        ? "rounded-xl bg-sky-500 px-3.5 py-1.5 text-xs font-bold text-slate-950 capitalize transition"
                        : "rounded-xl border border-slate-800 bg-zinc-950 px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white capitalize transition"
                    }
                  >
                    {sub} ({subCount})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredChapters.map((ch) => {
              const chTopics = topicsByChapterId.get(ch.id) ?? [];
              const prog = progressMap[ch.slug];
              const doneKeys = new Set(prog?.completed_topic_keys ?? []);
              const doneCount = chTopics.filter((t) => doneKeys.has(t.topic_key)).length;
              const pct =
                chTopics.length > 0 ? Math.round((doneCount / chTopics.length) * 100) : 0;

              return (
                <button
                  key={ch.slug}
                  type="button"
                  onClick={() => {
                    setSelectedChapterSlug(ch.slug);
                    setHighYieldOnly(false);
                  }}
                  className="text-left flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0b1324] p-4 hover:border-emerald-400/50 hover:bg-[#101a30] transition space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span className="rounded-full border border-slate-700 bg-zinc-950 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-300">
                        Class {ch.class_level} {"\u00b7"} Ch. {ch.chapter_number}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-300">
                        {doneCount}/{chTopics.length} done
                      </span>
                    </div>
                    <h2 className="text-sm sm:text-base font-semibold text-white leading-snug">
                      {ch.title}
                    </h2>
                    <p className="text-[11px] text-slate-400">
                      {chTopics.length} topics {"\u2022"}{" "}
                      {chTopics.filter((t) => t.is_high_yield).length} high-yield
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 transition-all"
                        style={{ width: pct + "%" }}
                      />
                    </div>
                    <p className="text-[11px] font-semibold text-sky-400">
                      Open Notebook Sheet {"\u2192"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
          {filteredChapters.length === 0 && (
            <p className="py-10 text-center text-sm text-slate-400">
              No chapters match your current filter.
            </p>
          )}
        </div>
      ) : (
        /* Embedded Ruled-Paper Notebook Screen */
        <div className="space-y-4">
          {/* Chapter Progress & Links Bar */}
          <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-4 space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                  {selectedChapter.subject} {"\u00b7"} Class {selectedChapter.class_level} {"\u00b7"} Ch.{" "}
                  {selectedChapter.chapter_number}
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-white break-words">
                  {selectedChapter.title}
                </h2>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setHighYieldOnly((v) => !v)}
                  className={
                    highYieldOnly
                      ? "inline-flex items-center gap-1 rounded-xl bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-950"
                      : "inline-flex items-center gap-1 rounded-xl border border-amber-400/40 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/20"
                  }
                >
                  <Sparkles className="h-3.5 w-3.5" /> High-Yield Only
                </button>
                <Link
                  href="/study-corner/flashcards"
                  className="inline-flex items-center gap-1 rounded-xl border border-sky-400/40 bg-sky-500/10 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:bg-sky-500/20"
                >
                  <Layers className="h-3.5 w-3.5" /> Flashcards
                </Link>
                {selectedChapter.ncert_pdf_url && (
                  <a
                    href={selectedChapter.ncert_pdf_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-300 hover:bg-cyan-500/20"
                  >
                    NCERT PDF <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium">
                  Chapter Progress (Synced Globally)
                </span>
                <span className="font-bold text-emerald-300">
                  {chapterDoneCount}/{chapterTopics.length} topics ({chapterPct}%)
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-amber-300 transition-all duration-300"
                  style={{ width: chapterPct + "%" }}
                />
              </div>
            </div>
          </div>

          {/* Notebook Sheet Container */}
          <div
            className={
              isPaper
                ? "relative overflow-hidden rounded-3xl border-2 border-amber-200/80 bg-[#fcfaf2] text-slate-900 shadow-2xl"
                : "relative overflow-hidden rounded-3xl border border-slate-700/90 bg-[#0d1526] text-slate-100 shadow-2xl"
            }
            style={{
              backgroundImage: isPaper
                ? "repeating-linear-gradient(transparent, transparent 31px, rgba(148, 163, 184, 0.25) 31px, rgba(148, 163, 184, 0.25) 32px)"
                : "repeating-linear-gradient(transparent, transparent 31px, rgba(56, 189, 248, 0.08) 31px, rgba(56, 189, 248, 0.08) 32px)",
            }}
          >
            {/* Notebook Margin Rule (hidden on tiny screens to keep full width readable) */}
            <div
              className={
                isPaper
                  ? "hidden sm:block pointer-events-none absolute top-0 bottom-0 left-12 w-[2px] bg-rose-300/75"
                  : "hidden sm:block pointer-events-none absolute top-0 bottom-0 left-12 w-[2px] bg-rose-500/35"
              }
            />

            <div className="p-5 sm:pl-16 sm:pr-8 sm:py-7 space-y-7">
              <div
                className={
                  isPaper
                    ? "flex flex-wrap items-center justify-between gap-2 border-b-2 border-rose-300/75 pb-3"
                    : "flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 pb-3"
                }
              >
                <p
                  className={
                    isPaper
                      ? "font-serif text-lg sm:text-xl font-bold text-slate-900"
                      : "font-serif text-lg sm:text-xl font-bold text-white"
                  }
                >
                  {selectedChapter.title}
                </p>
                <span
                  className={
                    isPaper
                      ? "rounded-full border border-slate-300 bg-white/80 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600"
                      : "rounded-full border border-slate-700 bg-zinc-950/80 px-2.5 py-0.5 text-[11px] font-semibold text-slate-300"
                  }
                >
                  {selectedChapter.ncert_book_part}
                </span>
              </div>

              {displayedTopics.length === 0 ? (
                <p className={isPaper ? "text-sm text-slate-600" : "text-sm text-slate-400"}>
                  No topics match the High-Yield filter in this chapter.
                </p>
              ) : (
                displayedTopics.map((topic, idx) => {
                  const isDone = completedSet.has(topic.topic_key);
                  return (
                    <article
                      key={topic.topic_key}
                      className={
                        isPaper
                          ? "rounded-2xl border p-4 sm:p-5 transition " +
                            (isDone
                              ? "border-emerald-400/80 bg-emerald-50/70"
                              : "border-amber-200/90 bg-white/65")
                          : "rounded-2xl border p-4 sm:p-5 transition " +
                            (isDone
                              ? "border-emerald-500/45 bg-emerald-500/10"
                              : "border-slate-700/80 bg-slate-950/45")
                      }
                    >
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          onClick={() => toggleTopic(topic.topic_key)}
                          aria-label={
                            isDone
                              ? "Mark " + topic.topic_title + " incomplete"
                              : "Mark " + topic.topic_title + " complete"
                          }
                          className={
                            isDone
                              ? "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-emerald-500 bg-emerald-500 text-white transition"
                              : isPaper
                                ? "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 border-slate-400 bg-white text-transparent hover:border-emerald-600 transition"
                                : "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 border-slate-500 bg-slate-900 text-transparent hover:border-emerald-400 transition"
                          }
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>

                        <div className="min-w-0 flex-1 space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3
                              className={
                                "text-sm sm:text-base font-bold leading-snug " +
                                (isDone ? "line-through opacity-75 " : "") +
                                (isPaper ? "text-slate-900" : "text-white")
                              }
                            >
                              {idx + 1}. {topic.topic_title}
                            </h3>
                            {topic.is_high_yield && (
                              <span
                                className={
                                  isPaper
                                    ? "inline-flex items-center gap-1 rounded-full border border-amber-400 bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800"
                                    : "inline-flex items-center gap-1 rounded-full border border-amber-400/50 bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-200"
                                }
                              >
                                <Sparkles className="h-2.5 w-2.5" /> HIGH YIELD
                              </span>
                            )}
                          </div>

                          {/* Line-by-line concise notebook points */}
                          <ul
                            className={
                              "space-y-1.5 text-xs sm:text-sm leading-relaxed " +
                              (isPaper ? "text-slate-800" : "text-slate-200")
                            }
                          >
                            {topic.lines.map((line, lIdx) => (
                              <li key={lIdx} className="flex items-start gap-2 break-words">
                                <span
                                  className={
                                    isPaper
                                      ? "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-600"
                                      : "mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                                  }
                                />
                                <span>{formatMathText(line)}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Highlighted Key Values */}
                          {topic.important_values.length > 0 && (
                            <div className="flex flex-wrap gap-2 pt-1">
                              {topic.important_values.map((iv, vIdx) => (
                                <span
                                  key={vIdx}
                                  className={
                                    isPaper
                                      ? "inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-100/90 px-2.5 py-1 text-[11px] font-semibold text-slate-900"
                                      : "inline-flex items-center gap-1.5 rounded-lg border border-amber-400/35 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-200"
                                  }
                                >
                                  <span className="opacity-75">{iv.label}:</span>
                                  <span className="font-bold">{formatMathText(iv.value)}</span>
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Formula Strips */}
                          {topic.formulas.length > 0 && (
                            <div className="grid gap-2 sm:grid-cols-2 pt-1">
                              {topic.formulas.map((fm, fIdx) => (
                                <div
                                  key={fIdx}
                                  className={
                                    isPaper
                                      ? "rounded-xl border border-sky-300/80 bg-sky-50/90 px-3 py-2"
                                      : "rounded-xl border border-sky-400/30 bg-sky-950/50 px-3 py-2"
                                  }
                                >
                                  <p
                                    className={
                                      isPaper
                                        ? "text-[10px] font-bold uppercase tracking-wider text-sky-700"
                                        : "text-[10px] font-bold uppercase tracking-wider text-sky-300"
                                    }
                                  >
                                    {fm.label}
                                  </p>
                                  <p
                                    className={
                                      isPaper
                                        ? "mt-0.5 font-mono text-xs sm:text-sm font-semibold text-slate-900 break-words"
                                        : "mt-0.5 font-mono text-xs sm:text-sm font-semibold text-white break-words"
                                    }
                                  >
                                    {formatMathText(fm.latex)}
                                  </p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}