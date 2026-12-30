"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Layers,
  List,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Star,
} from "lucide-react";
import {
  fetchAllChapters,
  fetchAllFlashcards,
  loadGlobalProgress,
  saveChapterProgress,
  triggerCelebration,
} from "@/lib/study-vault/client";
import type {
  ProgressMap,
  StudyChapter,
  VaultFlashcard,
  VaultSubject,
} from "@/lib/study-vault/types";

type CardFilterMode = "all" | "important" | "bookmarked" | "review" | "mastered";

function formatFormulaText(raw: string): string {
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

function seededShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let state = seed >>> 0;
  for (let i = arr.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  return arr;
}

export default function FlashcardsVaultPage() {
  const [chapters, setChapters] = useState<StudyChapter[]>([]);
  const [flashcards, setFlashcards] = useState<VaultFlashcard[]>([]);
  const [progressMap, setProgressMap] = useState<ProgressMap>({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [selectedClass, setSelectedClass] = useState<11 | 12 | "all">(11);
  const [selectedSubject, setSelectedSubject] = useState<VaultSubject>("physics");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedChapterSlug, setSelectedChapterSlug] = useState<string | null>(null);

  const [cardFilter, setCardFilter] = useState<CardFilterMode>("all");
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [viewMode, setViewMode] = useState<"study" | "list">("study");
  const [shuffleSeed, setShuffleSeed] = useState(0);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [chs, fcs, prog] = await Promise.all([
          fetchAllChapters(),
          fetchAllFlashcards(),
          loadGlobalProgress(),
        ]);
        if (!active) return;
        setChapters(chs);
        setFlashcards(fcs);
        setProgressMap(prog);
        if (chs.length === 0 || fcs.length === 0) {
          setLoadError(
            "Flashcards vault returned no rows from Supabase. Check RLS SELECT policies on study_chapters and flashcards."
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

  const cardsByChapterId = useMemo(() => {
    const map = new Map<string, VaultFlashcard[]>();
    for (const card of flashcards) {
      const list = map.get(card.chapter_id) ?? [];
      list.push(card);
      map.set(card.chapter_id, list);
    }
    return map;
  }, [flashcards]);

  const dashboardStats = useMemo(() => {
    let important = 0;
    for (const c of flashcards) {
      if (c.is_important) important++;
    }
    let bookmarked = 0;
    let mastered = 0;
    for (const p of Object.values(progressMap)) {
      bookmarked += p.bookmarked_card_keys.length;
      mastered += p.mastered_card_keys.length;
    }
    return {
      totalChapters: chapters.length,
      totalCards: flashcards.length,
      important,
      bookmarked,
      mastered,
    };
  }, [chapters, flashcards, progressMap]);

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

  const chapterCards = useMemo(() => {
    if (!selectedChapter) return [];
    return cardsByChapterId.get(selectedChapter.id) ?? [];
  }, [selectedChapter, cardsByChapterId]);

  const chapterProgress = useMemo(() => {
    if (!selectedChapter) return undefined;
    return progressMap[selectedChapter.slug];
  }, [selectedChapter, progressMap]);

  const cardFilterCounts = useMemo(() => {
    const bm = new Set(chapterProgress?.bookmarked_card_keys ?? []);
    const rv = new Set(chapterProgress?.review_card_keys ?? []);
    const ms = new Set(chapterProgress?.mastered_card_keys ?? []);
    return {
      all: chapterCards.length,
      important: chapterCards.filter((c) => c.is_important).length,
      bookmarked: chapterCards.filter((c) => bm.has(c.card_key)).length,
      review: chapterCards.filter((c) => rv.has(c.card_key)).length,
      mastered: chapterCards.filter((c) => ms.has(c.card_key)).length,
    };
  }, [chapterCards, chapterProgress]);

  const displayedCards = useMemo(() => {
    const bm = new Set(chapterProgress?.bookmarked_card_keys ?? []);
    const rv = new Set(chapterProgress?.review_card_keys ?? []);
    const ms = new Set(chapterProgress?.mastered_card_keys ?? []);
    const base = chapterCards.filter((card) => {
      if (cardFilter === "important") return card.is_important;
      if (cardFilter === "bookmarked") return bm.has(card.card_key);
      if (cardFilter === "review") return rv.has(card.card_key);
      if (cardFilter === "mastered") return ms.has(card.card_key);
      return true;
    });
    return shuffleSeed === 0 ? base : seededShuffle(base, shuffleSeed);
  }, [chapterCards, cardFilter, chapterProgress, shuffleSeed]);

  const safeIndex =
    displayedCards.length === 0 ? 0 : Math.min(activeCardIndex, displayedCards.length - 1);
  const currentCard = displayedCards[safeIndex] ?? null;

  useEffect(() => {
    if (!selectedChapter || viewMode !== "study") return;
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) return;
      if (e.code === "Space") {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.key === "ArrowRight") {
        setActiveCardIndex((prev) =>
          displayedCards.length > 0 ? Math.min(displayedCards.length - 1, prev + 1) : 0
        );
        setIsFlipped(false);
      } else if (e.key === "ArrowLeft") {
        setActiveCardIndex((prev) => Math.max(0, prev - 1));
        setIsFlipped(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedChapter, viewMode, displayedCards.length]);

  const openChapter = (slug: string) => {
    setSelectedChapterSlug(slug);
    setCardFilter("all");
    setActiveCardIndex(0);
    setIsFlipped(false);
    setViewMode("study");
    setShuffleSeed(0);
  };

  const toggleBookmark = async (cardKey: string) => {
    if (!selectedChapter) return;
    const next = await saveChapterProgress(selectedChapter.slug, (prev) => {
      const set = new Set(prev.bookmarked_card_keys);
      if (set.has(cardKey)) set.delete(cardKey);
      else set.add(cardKey);
      return { ...prev, bookmarked_card_keys: Array.from(set) };
    });
    setProgressMap(next);
  };

  const toggleMastered = async (cardKey: string) => {
    if (!selectedChapter) return;
    let shouldCelebrate = false;
    const next = await saveChapterProgress(selectedChapter.slug, (prev) => {
      const mastered = new Set(prev.mastered_card_keys);
      const review = new Set(prev.review_card_keys);
      if (mastered.has(cardKey)) {
        mastered.delete(cardKey);
      } else {
        mastered.add(cardKey);
        review.delete(cardKey);
      }
      const allDone =
        chapterCards.length > 0 &&
        chapterCards.every((card) => mastered.has(card.card_key));
      const nextCelebrated = prev.completed_celebrated || allDone;
      if (allDone && !prev.completed_celebrated) shouldCelebrate = true;
      return {
        ...prev,
        mastered_card_keys: Array.from(mastered),
        review_card_keys: Array.from(review),
        completed_celebrated: nextCelebrated,
        syllabus_stages: allDone
          ? { ...prev.syllabus_stages, revision: true }
          : prev.syllabus_stages,
      };
    });
    setProgressMap(next);
    if (shouldCelebrate) {
      triggerCelebration({
        title: "Chapter Mastered: " + selectedChapter.title,
        subtitle: "All " + chapterCards.length + " flashcards completed and synced!",
        type: "chapter",
        gems: 15,
      });
    }
  };

  const toggleReview = async (cardKey: string) => {
    if (!selectedChapter) return;
    const next = await saveChapterProgress(selectedChapter.slug, (prev) => {
      const review = new Set(prev.review_card_keys);
      const mastered = new Set(prev.mastered_card_keys);
      if (review.has(cardKey)) {
        review.delete(cardKey);
      } else {
        review.add(cardKey);
        mastered.delete(cardKey);
      }
      return {
        ...prev,
        review_card_keys: Array.from(review),
        mastered_card_keys: Array.from(mastered),
      };
    });
    setProgressMap(next);
  };

  const setChapterRating = async (slug: string, rating: number) => {
    const next = await saveChapterProgress(slug, (prev) => ({
      ...prev,
      chapter_star_rating: prev.chapter_star_rating === rating ? 0 : rating,
    }));
    setProgressMap(next);
  };

  const bookmarkedSet = new Set(chapterProgress?.bookmarked_card_keys ?? []);
  const masteredSet = new Set(chapterProgress?.mastered_card_keys ?? []);
  const reviewSet = new Set(chapterProgress?.review_card_keys ?? []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/study-corner"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Hub
          </Link>
          <h1 className="mt-1.5 text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Flashcards Vault
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Exact chapter decks with gold high-yield revision cards, formulas, and cross-module sync.
          </p>
        </div>
        {selectedChapter && (
          <button
            type="button"
            onClick={() => setSelectedChapterSlug(null)}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#0b1324] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400/50 hover:text-white transition"
          >
            <Layers className="h-3.5 w-3.5 text-sky-400" /> All Chapters
          </button>
        )}
      </div>

      {/* Dashboard Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-3.5">
          <p className="text-[11px] font-medium text-slate-400">Total Chapters</p>
          <p className="mt-1 text-xl sm:text-2xl font-bold text-white">
            {dashboardStats.totalChapters}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-3.5">
          <p className="text-[11px] font-medium text-slate-400">Total Cards</p>
          <p className="mt-1 text-xl sm:text-2xl font-bold text-sky-300">
            {dashboardStats.totalCards}
          </p>
        </div>
        <div className="rounded-2xl border border-amber-400/40 bg-gradient-to-br from-amber-500/15 to-[#0b1324] p-3.5">
          <p className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-200">
            <Sparkles className="h-3 w-3" /> Important Cards
          </p>
          <p className="mt-1 text-xl sm:text-2xl font-bold text-amber-300">
            {dashboardStats.important}
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-400/35 bg-[#0b1324] p-3.5">
          <p className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300">
            <CheckCircle2 className="h-3 w-3" /> Mastered
          </p>
          <p className="mt-1 text-xl sm:text-2xl font-bold text-emerald-300">
            {dashboardStats.mastered}
          </p>
        </div>
        <div className="col-span-2 sm:col-span-1 rounded-2xl border border-violet-400/35 bg-[#0b1324] p-3.5">
          <p className="inline-flex items-center gap-1 text-[11px] font-medium text-violet-300">
            <Bookmark className="h-3 w-3" /> Bookmarks
          </p>
          <p className="mt-1 text-xl sm:text-2xl font-bold text-violet-300">
            {dashboardStats.bookmarked}
          </p>
        </div>
      </div>

      {loadError && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-rose-500/40 bg-rose-500/10 p-4 text-xs sm:text-sm text-rose-200">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" />
          <span>{loadError}</span>
        </div>
      )}

      {loading ? (
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="h-36 rounded-2xl border border-slate-800 bg-[#0b1324] animate-pulse"
            />
          ))}
        </div>
      ) : !selectedChapter ? (
        /* Class -> Subject -> Chapter Selection */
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
              const chCards = cardsByChapterId.get(ch.id) ?? [];
              const goldCount = chCards.filter((c) => c.is_important).length;
              const prog = progressMap[ch.slug];
              const chCardKeys = new Set(chCards.map((c) => c.card_key));
              const masteredInCh = (prog?.mastered_card_keys ?? []).filter((k) =>
                chCardKeys.has(k)
              ).length;
              const pct =
                chCards.length > 0 ? Math.round((masteredInCh / chCards.length) * 100) : 0;
              const rating = prog?.chapter_star_rating ?? 0;

              return (
                <div
                  key={ch.slug}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0b1324] p-4 hover:border-sky-400/45 transition space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <span className="rounded-full border border-slate-700 bg-zinc-950 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-300">
                        Class {ch.class_level} {"\u00b7"} Ch. {ch.chapter_number}
                      </span>
                      <span className="rounded-full border border-amber-400/35 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                        {ch.weightage_tag}
                      </span>
                    </div>
                    <h2 className="text-sm sm:text-base font-semibold text-white leading-snug">
                      {ch.title}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-300">
                      <span className="font-medium text-sky-300">{chCards.length} Cards</span>
                      <span className="text-slate-600">{"\u2022"}</span>
                      <span className="font-medium text-amber-300">{goldCount} Gold</span>
                      <span className="text-slate-600">{"\u2022"}</span>
                      <span className="text-emerald-300">{pct}% Mastered</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all"
                        style={{ width: pct + "%" }}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5" aria-label="Chapter rating">
                        {[1, 2, 3, 4, 5].map((starVal) => (
                          <button
                            key={starVal}
                            type="button"
                            onClick={() => setChapterRating(ch.slug, starVal)}
                            aria-label={"Rate " + ch.title + " " + starVal + " stars"}
                            className="p-0.5 text-slate-600 hover:text-amber-300 transition"
                          >
                            <Star
                              className={
                                starVal <= rating
                                  ? "h-3.5 w-3.5 fill-amber-400 text-amber-400"
                                  : "h-3.5 w-3.5"
                              }
                            />
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => openChapter(ch.slug)}
                        className="rounded-xl bg-sky-500/15 border border-sky-400/40 px-3 py-1.5 text-xs font-semibold text-sky-300 hover:bg-sky-500 hover:text-slate-950 transition"
                      >
                        Open Deck
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {filteredChapters.length === 0 && (
            <p className="py-10 text-center text-sm text-slate-400">
              No chapters match your current class, subject, or search filter.
            </p>
          )}
        </div>
      ) : (
        /* Dedicated Chapter Deck View */
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-4 sm:p-5 space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-400">
                  {selectedChapter.subject} {"\u00b7"} Class {selectedChapter.class_level} {"\u00b7"} Ch.{" "}
                  {selectedChapter.chapter_number}
                </p>
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  {selectedChapter.title}
                </h2>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((starVal) => (
                      <button
                        key={starVal}
                        type="button"
                        onClick={() => setChapterRating(selectedChapter.slug, starVal)}
                        aria-label={"Rate chapter " + starVal + " stars"}
                        className="p-0.5 text-slate-600 hover:text-amber-300"
                      >
                        <Star
                          className={
                            starVal <= (chapterProgress?.chapter_star_rating ?? 0)
                              ? "h-4 w-4 fill-amber-400 text-amber-400"
                              : "h-4 w-4"
                          }
                        />
                      </button>
                    ))}
                  </div>
                  {selectedChapter.ncert_pdf_url && (
                    <a
                      href={selectedChapter.ncert_pdf_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-cyan-200"
                    >
                      NCERT PDF <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  <Link
                    href="/study-corner/notes"
                    className="text-xs font-medium text-emerald-300 hover:text-emerald-200"
                  >
                    Open Short Notes
                  </Link>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setShuffleSeed((prev) => (prev === 0 ? Date.now() : 0));
                    setActiveCardIndex(0);
                    setIsFlipped(false);
                  }}
                  className={
                    shuffleSeed !== 0
                      ? "inline-flex items-center gap-1.5 rounded-xl border border-amber-400/50 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-200"
                      : "inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white"
                  }
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  {shuffleSeed !== 0 ? "Shuffled" : "Shuffle"}
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode((m) => (m === "study" ? "list" : "study"))}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white"
                >
                  {viewMode === "study" ? (
                    <>
                      <List className="h-3.5 w-3.5" /> All Cards Grid
                    </>
                  ) : (
                    <>
                      <Layers className="h-3.5 w-3.5" /> Study Card View
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: "All", count: cardFilterCounts.all, activeCls: "bg-sky-500 text-slate-950" },
                  {
                    id: "important",
                    label: "Gold Important",
                    count: cardFilterCounts.important,
                    activeCls: "bg-amber-400 text-slate-950",
                  },
                  {
                    id: "bookmarked",
                    label: "Bookmarked",
                    count: cardFilterCounts.bookmarked,
                    activeCls: "bg-violet-400 text-slate-950",
                  },
                  {
                    id: "review",
                    label: "Need Review",
                    count: cardFilterCounts.review,
                    activeCls: "bg-orange-400 text-slate-950",
                  },
                  {
                    id: "mastered",
                    label: "Mastered",
                    count: cardFilterCounts.mastered,
                    activeCls: "bg-emerald-400 text-slate-950",
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setCardFilter(tab.id);
                    setActiveCardIndex(0);
                    setIsFlipped(false);
                  }}
                  className={
                    cardFilter === tab.id
                      ? "rounded-xl px-3 py-1.5 text-xs font-bold transition " + tab.activeCls
                      : "rounded-xl border border-slate-800 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white transition"
                  }
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
            </div>
          </div>

          {displayedCards.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-10 text-center space-y-2">
              <p className="text-sm font-semibold text-white">No cards in this filter yet.</p>
              <button
                type="button"
                onClick={() => setCardFilter("all")}
                className="text-xs font-semibold text-sky-400 hover:text-sky-300"
              >
                Show all {chapterCards.length} cards
              </button>
            </div>
          ) : viewMode === "list" ? (
            <div className="grid gap-3 sm:grid-cols-2">
              {displayedCards.map((card, idx) => (
                <button
                  key={card.card_key}
                  type="button"
                  onClick={() => {
                    setActiveCardIndex(idx);
                    setIsFlipped(false);
                    setViewMode("study");
                  }}
                  className={
                    card.is_important
                      ? "text-left rounded-2xl border border-amber-400/50 bg-gradient-to-br from-amber-500/15 to-[#0b1324] p-4 hover:border-amber-300 transition space-y-2"
                      : "text-left rounded-2xl border border-slate-800 bg-[#0b1324] p-4 hover:border-sky-400/45 transition space-y-2"
                  }
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-slate-400">
                      #{idx + 1} {"\u00b7"} {card.topic}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {card.is_important && (
                        <span className="rounded-full bg-amber-400/20 border border-amber-400/45 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                          GOLD
                        </span>
                      )}
                      {masteredSet.has(card.card_key) && (
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                      )}
                      {bookmarkedSet.has(card.card_key) && (
                        <Bookmark className="h-3.5 w-3.5 fill-violet-400 text-violet-400" />
                      )}
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-white">{card.heading}</p>
                  <p className="text-xs text-slate-300 line-clamp-2">
                    {formatFormulaText(card.front_content)}
                  </p>
                </button>
              ))}
            </div>
          ) : currentCard ? (
            <div className="space-y-4">
              {/* Interactive Flashcard Face */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => setIsFlipped((prev) => !prev)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    setIsFlipped((prev) => !prev);
                  }
                }}
                className={
                  currentCard.is_important
                    ? "cursor-pointer rounded-3xl border-2 border-amber-400/65 bg-gradient-to-br from-amber-500/20 via-[#121626] to-[#0b1324] p-5 sm:p-8 shadow-xl shadow-amber-500/10 transition hover:border-amber-300 min-h-[280px] flex flex-col justify-between"
                    : "cursor-pointer rounded-3xl border border-slate-700/90 bg-gradient-to-br from-[#101b33] to-[#0b1324] p-5 sm:p-8 shadow-xl transition hover:border-sky-400/60 min-h-[280px] flex flex-col justify-between"
                }
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-slate-700 bg-zinc-950/90 px-2.5 py-0.5 text-[11px] font-semibold text-slate-300">
                      Card {safeIndex + 1} / {displayedCards.length}
                    </span>
                    <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-300">
                      {currentCard.topic}
                    </span>
                    {currentCard.is_important && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/60 bg-amber-400/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
                        <Sparkles className="h-3 w-3" /> GOLD IMPORTANT
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    {isFlipped ? "Back \u00b7 Notes & Formulas" : "Front \u00b7 Question"}
                  </span>
                </div>

                <div className="my-6 space-y-4">
                  <h3 className="text-lg sm:text-2xl font-bold text-white leading-snug">
                    {currentCard.heading}
                  </h3>

                  {!isFlipped ? (
                    <p className="text-sm sm:text-base leading-relaxed text-slate-200">
                      {formatFormulaText(currentCard.front_content)}
                    </p>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-sm sm:text-base leading-relaxed text-slate-100">
                        {formatFormulaText(currentCard.back_content)}
                      </p>

                      {currentCard.formulas.length > 0 && (
                        <div className="grid gap-2 sm:grid-cols-2">
                          {currentCard.formulas.map((fm, fIdx) => (
                            <div
                              key={fIdx}
                              className="rounded-xl border border-amber-400/35 bg-zinc-950/90 p-3"
                            >
                              <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                                {fm.label}
                              </p>
                              <p className="mt-1 font-mono text-xs sm:text-sm text-white break-words">
                                {formatFormulaText(fm.latex)}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {currentCard.key_points.length > 0 && (
                        <div className="rounded-xl border border-slate-800 bg-zinc-950/70 p-3.5 space-y-1.5">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                            Key Points
                          </p>
                          <ul className="space-y-1 text-xs sm:text-sm text-slate-200">
                            {currentCard.key_points.map((pt, pIdx) => (
                              <li key={pIdx} className="leading-snug">
                                {"\u2022"} {formatFormulaText(pt)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {currentCard.common_trap && (
                        <div className="flex items-start gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs sm:text-sm text-rose-200">
                          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-rose-400" />
                          <div>
                            <span className="font-semibold text-rose-300">Exam Trap: </span>
                            {formatFormulaText(currentCard.common_trap)}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                  <span>Tap card or press Space to flip</span>
                  {currentCard.tags.length > 0 && (
                    <span className="truncate">
                      {currentCard.tags.slice(0, 3).join(" \u00b7 ")}
                    </span>
                  )}
                </div>
              </div>

              {/* Action Controls */}
              <div className="grid grid-cols-3 gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleBookmark(currentCard.card_key)}
                  className={
                    bookmarkedSet.has(currentCard.card_key)
                      ? "flex items-center justify-center gap-1.5 rounded-xl border border-violet-400/60 bg-violet-500/20 py-2.5 px-3 text-xs font-semibold text-violet-200 transition"
                      : "flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#0b1324] py-2.5 px-3 text-xs font-medium text-slate-300 hover:border-violet-400/40 transition"
                  }
                >
                  <Bookmark
                    className={
                      bookmarkedSet.has(currentCard.card_key) ? "h-4 w-4 fill-violet-300" : "h-4 w-4"
                    }
                  />
                  <span className="truncate">
                    {bookmarkedSet.has(currentCard.card_key) ? "Bookmarked" : "Bookmark"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleReview(currentCard.card_key)}
                  className={
                    reviewSet.has(currentCard.card_key)
                      ? "flex items-center justify-center gap-1.5 rounded-xl border border-orange-400/60 bg-orange-500/20 py-2.5 px-3 text-xs font-semibold text-orange-200 transition"
                      : "flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#0b1324] py-2.5 px-3 text-xs font-medium text-slate-300 hover:border-orange-400/40 transition"
                  }
                >
                  <Clock className="h-4 w-4" />
                  <span className="truncate">Need Review</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleMastered(currentCard.card_key)}
                  className={
                    masteredSet.has(currentCard.card_key)
                      ? "flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/60 bg-emerald-500/20 py-2.5 px-3 text-xs font-semibold text-emerald-200 transition"
                      : "flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#0b1324] py-2.5 px-3 text-xs font-medium text-slate-300 hover:border-emerald-400/40 transition"
                  }
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span className="truncate">
                    {masteredSet.has(currentCard.card_key) ? "Mastered" : "Mark Mastered"}
                  </span>
                </button>
              </div>

              {/* Navigation Bar */}
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={safeIndex === 0}
                  onClick={() => {
                    setActiveCardIndex((prev) => Math.max(0, prev - 1));
                    setIsFlipped(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0b1324] px-4 py-2.5 text-xs font-semibold text-white disabled:opacity-40 hover:border-sky-400/50 transition"
                >
                  <ChevronLeft className="h-4 w-4" /> Previous
                </button>
                <button
                  type="button"
                  onClick={() => setIsFlipped((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-sky-400 transition"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> {isFlipped ? "Show Front" : "Flip Card"}
                </button>
                <button
                  type="button"
                  disabled={safeIndex >= displayedCards.length - 1}
                  onClick={() => {
                    setActiveCardIndex((prev) => Math.min(displayedCards.length - 1, prev + 1));
                    setIsFlipped(false);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0b1324] px-4 py-2.5 text-xs font-semibold text-white disabled:opacity-40 hover:border-sky-400/50 transition"
                >
                  Next <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}