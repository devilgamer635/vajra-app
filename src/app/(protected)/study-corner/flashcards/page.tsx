"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import katex from "katex";
import "katex/dist/katex.min.css";
import {
  ArrowLeft,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Shuffle,
  CheckCircle2,
  AlertCircle,
  Search,
  Plus,
  Trash2,
  Sparkles,
  Flame,
  Trophy,
  Keyboard,
  RotateCcw,
  Layers,
  X,
} from "lucide-react";
import { ALL_FLASHCARD_DECKS, type ChapterFlashcardDeck } from "@/config/flashcards.config";
import type { SubjectSlug } from "@/config/syllabus.config";

type CardStatus = "mastered" | "review";
type FilterMode = "all" | "review" | "bookmarked" | "unseen";

interface CustomCard {
  id: string;
  tag: "Core Formulas" | "Key Concepts & Points" | "Exam Trap & Shortcut";
  front: string;
  back: string[];
  isCustom: true;
}

interface UnifiedCard {
  id: string;
  tag: "Core Formulas" | "Key Concepts & Points" | "Exam Trap & Shortcut";
  front: string;
  back: string[];
  isCustom?: boolean;
}

const STORAGE_STATUS_KEY = "vajra_fc_status_v1";
const STORAGE_BOOKMARKS_KEY = "vajra_fc_bookmarks_v1";
const STORAGE_CUSTOM_KEY = "vajra_fc_custom_v1";

function renderFormattedText(text: string): React.ReactNode {
  if (!text.includes("$")) return text;
  const parts = text.split(/(\$\$[^$]+\$\$|\$[^$]+\$)/g);
  return parts.map((part, index) => {
    if (part.startsWith("$$") && part.endsWith("$$")) {
      const expr = part.slice(2, -2);
      try {
        const html = katex.renderToString(expr, { throwOnError: false, displayMode: true });
        return <span key={index} dangerouslySetInnerHTML={{ __html: html }} />;
      } catch {
        return <span key={index}>{part}</span>;
      }
    }
    if (part.startsWith("$") && part.endsWith("$")) {
      const expr = part.slice(1, -1);
      try {
        const html = katex.renderToString(expr, { throwOnError: false, displayMode: false });
        return <span key={index} dangerouslySetInnerHTML={{ __html: html }} />;
      } catch {
        return <span key={index}>{part}</span>;
      }
    }
    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

function tagBadgeStyle(tag: UnifiedCard["tag"]) {
  if (tag === "Core Formulas") {
    return "bg-sky-500/15 border-sky-400/35 text-sky-300";
  }
  if (tag === "Exam Trap & Shortcut") {
    return "bg-amber-500/15 border-amber-400/35 text-amber-300";
  }
  return "bg-indigo-500/15 border-indigo-400/35 text-indigo-300";
}

export default function DedicatedFlashcardsPage() {
  const [fcSubject, setFcSubject] = useState<SubjectSlug>("physics");
  const [fcClass, setFcClass] = useState<"11th" | "12th" | "all">("11th");
  const [searchQuery, setSearchQuery] = useState("");
  const [highWeightageOnly, setHighWeightageOnly] = useState(false);

  const [selectedSlug, setSelectedSlug] = useState<string>(ALL_FLASHCARD_DECKS.physics[0].slug);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const [shuffleOrder, setShuffleOrder] = useState<string[] | null>(null);

  // Persistent Mastery, Bookmarks, and Custom Cards
  const [cardStatus, setCardStatus] = useState<Record<string, CardStatus>>({});
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>({});
  const [customCardsBySlug, setCustomCardsBySlug] = useState<Record<string, CustomCard[]>>({});
  const [sessionReviewed, setSessionReviewed] = useState(0);

  // Add Custom Card Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTag, setNewTag] = useState<CustomCard["tag"]>("Core Formulas");
  const [newFront, setNewFront] = useState("");
  const [newBackLines, setNewBackLines] = useState("");

  useEffect(() => {
    try {
      const savedStatus = localStorage.getItem(STORAGE_STATUS_KEY);
      if (savedStatus) setCardStatus(JSON.parse(savedStatus));
      const savedBookmarks = localStorage.getItem(STORAGE_BOOKMARKS_KEY);
      if (savedBookmarks) setBookmarks(JSON.parse(savedBookmarks));
      const savedCustom = localStorage.getItem(STORAGE_CUSTOM_KEY);
      if (savedCustom) setCustomCardsBySlug(JSON.parse(savedCustom));
    } catch {
      // Ignore storage errors in private browsing
    }
  }, []);

  const persistStatus = useCallback((next: Record<string, CardStatus>) => {
    setCardStatus(next);
    try {
      localStorage.setItem(STORAGE_STATUS_KEY, JSON.stringify(next));
    } catch {}
  }, []);

  const persistBookmarks = useCallback((next: Record<string, boolean>) => {
    setBookmarks(next);
    try {
      localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(next));
    } catch {}
  }, []);

  const persistCustom = useCallback((next: Record<string, CustomCard[]>) => {
    setCustomCardsBySlug(next);
    try {
      localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(next));
    } catch {}
  }, []);

  const filteredDecks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_FLASHCARD_DECKS[fcSubject].filter((d) => {
      if (fcClass !== "all" && d.class_level !== fcClass) return false;
      if (highWeightageOnly && d.weightage_pct < 4) return false;
      if (q && !d.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [fcSubject, fcClass, searchQuery, highWeightageOnly]);

  useEffect(() => {
    if (filteredDecks.length > 0 && !filteredDecks.some((d) => d.slug === selectedSlug)) {
      setSelectedSlug(filteredDecks[0].slug);
      setCardIndex(0);
      setFlipped(false);
      setShuffleOrder(null);
    }
  }, [filteredDecks, selectedSlug]);

  const activeDeck: ChapterFlashcardDeck | undefined =
    filteredDecks.find((d) => d.slug === selectedSlug) ?? filteredDecks[0];

  const allCardsForActiveDeck: UnifiedCard[] = useMemo(() => {
    if (!activeDeck) return [];
    const builtIn: UnifiedCard[] = activeDeck.cards.map((c, idx) => ({
      id: `${activeDeck.slug}::${idx}`,
      tag: c.tag,
      front: c.front,
      back: c.back,
    }));
    const custom: UnifiedCard[] = (customCardsBySlug[activeDeck.slug] ?? []).map((c) => ({
      ...c,
      isCustom: true,
    }));
    return [...builtIn, ...custom];
  }, [activeDeck, customCardsBySlug]);

  const visibleCards: UnifiedCard[] = useMemo(() => {
    let list = allCardsForActiveDeck;
    if (filterMode === "review") {
      list = list.filter((c) => cardStatus[c.id] === "review");
    } else if (filterMode === "bookmarked") {
      list = list.filter((c) => Boolean(bookmarks[c.id]));
    } else if (filterMode === "unseen") {
      list = list.filter((c) => !cardStatus[c.id]);
    }

    if (shuffleOrder && shuffleOrder.length > 0) {
      const orderMap = new Map(shuffleOrder.map((id, idx) => [id, idx]));
      list = [...list].sort((a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999));
    }
    return list;
  }, [allCardsForActiveDeck, filterMode, cardStatus, bookmarks, shuffleOrder]);

  useEffect(() => {
    if (cardIndex >= visibleCards.length) {
      setCardIndex(0);
      setFlipped(false);
    }
  }, [visibleCards.length, cardIndex]);

  const currentCard = visibleCards[cardIndex] ?? visibleCards[0];

  // Global mastery stats across all 87 chapters
  const globalStats = useMemo(() => {
    let total = 0;
    let mastered = 0;
    let review = 0;
    (["physics", "chemistry", "mathematics"] as SubjectSlug[]).forEach((sub) => {
      ALL_FLASHCARD_DECKS[sub].forEach((deck) => {
        const customLen = customCardsBySlug[deck.slug]?.length ?? 0;
        const deckTotal = deck.cards.length + customLen;
        total += deckTotal;
        for (let i = 0; i < deck.cards.length; i++) {
          const st = cardStatus[`${deck.slug}::${i}`];
          if (st === "mastered") mastered++;
          else if (st === "review") review++;
        }
        (customCardsBySlug[deck.slug] ?? []).forEach((c) => {
          const st = cardStatus[c.id];
          if (st === "mastered") mastered++;
          else if (st === "review") review++;
        });
      });
    });
    return { total, mastered, review };
  }, [cardStatus, customCardsBySlug]);

  const deckProgress = useMemo(() => {
    if (!allCardsForActiveDeck.length) return { mastered: 0, review: 0, pct: 0 };
    const mastered = allCardsForActiveDeck.filter((c) => cardStatus[c.id] === "mastered").length;
    const review = allCardsForActiveDeck.filter((c) => cardStatus[c.id] === "review").length;
    const pct = Math.round((mastered / allCardsForActiveDeck.length) * 100);
    return { mastered, review, pct };
  }, [allCardsForActiveDeck, cardStatus]);

  const handleNext = useCallback(() => {
    if (visibleCards.length === 0) return;
    setFlipped(false);
    setCardIndex((i) => (i + 1) % visibleCards.length);
  }, [visibleCards.length]);

  const handlePrev = useCallback(() => {
    if (visibleCards.length === 0) return;
    setFlipped(false);
    setCardIndex((i) => (i === 0 ? visibleCards.length - 1 : i - 1));
  }, [visibleCards.length]);

  const handleRateCard = useCallback(
    (status: CardStatus) => {
      if (!currentCard) return;
      persistStatus({ ...cardStatus, [currentCard.id]: status });
      setSessionReviewed((r) => r + 1);
      if (visibleCards.length > 1) {
        setFlipped(false);
        setCardIndex((i) => (i + 1) % visibleCards.length);
      } else {
        setFlipped(false);
      }
    },
    [currentCard, cardStatus, persistStatus, visibleCards.length]
  );

  const handleToggleBookmark = useCallback(() => {
    if (!currentCard) return;
    const next = { ...bookmarks };
    if (next[currentCard.id]) delete next[currentCard.id];
    else next[currentCard.id] = true;
    persistBookmarks(next);
  }, [currentCard, bookmarks, persistBookmarks]);

  const handleShuffle = useCallback(() => {
    if (allCardsForActiveDeck.length <= 1) return;
    const ids = allCardsForActiveDeck.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setShuffleOrder(ids);
    setCardIndex(0);
    setFlipped(false);
  }, [allCardsForActiveDeck]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (showAddModal) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT")) {
        return;
      }
      if (e.code === "Space" || e.key === "Enter") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        handleNext();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        handlePrev();
      } else if (e.key === "1") {
        e.preventDefault();
        handleRateCard("review");
      } else if (e.key === "2") {
        e.preventDefault();
        handleRateCard("mastered");
      } else if (e.key.toLowerCase() === "b") {
        e.preventDefault();
        handleToggleBookmark();
      } else if (e.key.toLowerCase() === "s") {
        e.preventDefault();
        handleShuffle();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showAddModal, handleNext, handlePrev, handleRateCard, handleToggleBookmark, handleShuffle]);

  const handleCreateCustomCard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDeck || !newFront.trim() || !newBackLines.trim()) return;
    const lines = newBackLines
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    const created: CustomCard = {
      id: `${activeDeck.slug}::custom::${Date.now()}`,
      tag: newTag,
      front: newFront.trim(),
      back: lines,
      isCustom: true,
    };

    const existing = customCardsBySlug[activeDeck.slug] ?? [];
    persistCustom({
      ...customCardsBySlug,
      [activeDeck.slug]: [...existing, created],
    });
    setNewFront("");
    setNewBackLines("");
    setShowAddModal(false);
    setFilterMode("all");
    setShuffleOrder(null);
    setCardIndex(allCardsForActiveDeck.length);
    setFlipped(false);
  };

  const handleDeleteCustomCard = (cardId: string) => {
    if (!activeDeck) return;
    const existing = customCardsBySlug[activeDeck.slug] ?? [];
    persistCustom({
      ...customCardsBySlug,
      [activeDeck.slug]: existing.filter((c) => c.id !== cardId),
    });
    setCardIndex(0);
    setFlipped(false);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-16 pt-1">
      {/* Header & Global Mastery Strip */}
      <div className="border-b border-slate-800 pb-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/study-corner"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Corner
          </Link>

          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-semibold text-emerald-300">
              <Trophy className="h-3.5 w-3.5" />
              Mastered: {globalStats.mastered}/{globalStats.total}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 font-semibold text-amber-300">
              <AlertCircle className="h-3.5 w-3.5" />
              Needs Revision: {globalStats.review}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 font-semibold text-sky-300">
              <Flame className="h-3.5 w-3.5" />
              Session Reviewed: {sessionReviewed}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-sky-400" />
              87-Chapter Active-Recall Flashcards
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Formulas, exam traps, spaced-repetition mastery tracking &amp; custom revision cards across Class 11th &amp; 12th
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["physics", "chemistry", "mathematics"] as SubjectSlug[]).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => {
                  setFcSubject(sub);
                  setCardIndex(0);
                  setFlipped(false);
                  setShuffleOrder(null);
                }}
                className={
                  fcSubject === sub
                    ? "rounded-xl bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 capitalize shadow-md shadow-sky-500/20"
                    : "rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-700 capitalize"
                }
              >
                {sub} ({ALL_FLASHCARD_DECKS[sub].length})
              </button>
            ))}

            <div className="flex rounded-xl border border-slate-800 bg-[#0D1424] p-0.5">
              {(["11th", "12th", "all"] as const).map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => {
                    setFcClass(cls);
                    setCardIndex(0);
                    setFlipped(false);
                    setShuffleOrder(null);
                  }}
                  className={
                    fcClass === cls
                      ? "rounded-lg bg-indigo-500 px-3 py-1 text-xs font-semibold text-white"
                      : "rounded-lg px-3 py-1 text-xs text-slate-400 hover:text-white"
                  }
                >
                  {cls === "all" ? "All" : `Class ${cls}`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left Sidebar: Chapter Navigator */}
        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-3.5 flex flex-col space-y-3 max-h-[560px]">
          <div className="relative">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${fcSubject} chapters...`}
              className="w-full rounded-xl border border-slate-800 bg-slate-950/90 pl-8 pr-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-400/50 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between gap-2 px-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {filteredDecks.length} Chapters
            </span>
            <button
              type="button"
              onClick={() => setHighWeightageOnly((v) => !v)}
              className={
                highWeightageOnly
                  ? "rounded-lg bg-amber-500/20 border border-amber-400/40 px-2 py-0.5 text-[10px] font-semibold text-amber-300"
                  : "rounded-lg border border-slate-800 bg-slate-950 px-2 py-0.5 text-[10px] font-medium text-slate-400 hover:text-slate-200"
              }
            >
              High Weightage (≥4%)
            </button>
          </div>

          <div className="overflow-y-auto space-y-1 pr-1 flex-1">
            {filteredDecks.length === 0 ? (
              <p className="py-8 text-center text-xs text-slate-500">
                No chapters match your filter.
              </p>
            ) : (
              filteredDecks.map((deck, idx) => {
                const customCount = customCardsBySlug[deck.slug]?.length ?? 0;
                const totalDeckCards = deck.cards.length + customCount;
                let masteredCount = 0;
                for (let i = 0; i < deck.cards.length; i++) {
                  if (cardStatus[`${deck.slug}::${i}`] === "mastered") masteredCount++;
                }
                (customCardsBySlug[deck.slug] ?? []).forEach((c) => {
                  if (cardStatus[c.id] === "mastered") masteredCount++;
                });
                const isComplete = masteredCount === totalDeckCards && totalDeckCards > 0;

                return (
                  <button
                    key={deck.slug}
                    type="button"
                    onClick={() => {
                      setSelectedSlug(deck.slug);
                      setCardIndex(0);
                      setFlipped(false);
                      setShuffleOrder(null);
                    }}
                    className={
                      deck.slug === activeDeck?.slug
                        ? "w-full text-left rounded-xl bg-sky-500/15 border border-sky-400/40 px-3 py-2.5 text-xs font-semibold text-white flex items-center justify-between gap-2"
                        : "w-full text-left rounded-xl px-3 py-2 text-xs text-slate-300 hover:bg-slate-900 flex items-center justify-between gap-2"
                    }
                  >
                    <span className="truncate flex items-center gap-1.5">
                      {isComplete && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />}
                      <span className="truncate">
                        {idx + 1}. {deck.name}
                      </span>
                    </span>
                    <span className="shrink-0 flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
                      <span>
                        {masteredCount}/{totalDeckCards}
                      </span>
                      <span className="text-slate-600">·</span>
                      <span>{deck.weightage_pct}%</span>
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Panel: Interactive 3D Flashcard Stage */}
        {activeDeck ? (
          <div className="lg:col-span-2 flex flex-col justify-between space-y-4">
            {/* Deck Toolbar & Progress Bar */}
            <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-3.5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-base sm:text-lg font-bold text-white">
                      {activeDeck.name}
                    </h2>
                    <span className="rounded-md bg-indigo-500/15 border border-indigo-400/30 px-2 py-0.5 text-[10px] font-semibold text-indigo-300">
                      Class {activeDeck.class_level} · {activeDeck.weightage_pct}%
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleShuffle}
                    title="Shuffle deck (S)"
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-[11px] font-medium text-slate-300 hover:border-sky-400/40 hover:text-white"
                  >
                    <Shuffle className="h-3.5 w-3.5 text-sky-400" />
                    Shuffle
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddModal(true)}
                    className="inline-flex items-center gap-1 rounded-xl bg-sky-500/15 border border-sky-400/35 px-2.5 py-1.5 text-[11px] font-semibold text-sky-300 hover:bg-sky-500/25"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Card
                  </button>
                </div>
              </div>

              {/* Mastery Progress Bar */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>
                    Chapter Mastery: <strong className="text-emerald-400">{deckProgress.pct}%</strong> ({deckProgress.mastered} mastered, {deckProgress.review} flagged for revision)
                  </span>
                  {deckProgress.pct > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        const next = { ...cardStatus };
                        allCardsForActiveDeck.forEach((c) => delete next[c.id]);
                        persistStatus(next);
                      }}
                      className="inline-flex items-center gap-1 text-[10px] text-slate-500 hover:text-slate-300"
                    >
                      <RotateCcw className="h-2.5 w-2.5" /> Reset Chapter
                    </button>
                  )}
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-900 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 transition-all duration-300"
                    style={{ width: `${deckProgress.pct}%` }}
                  />
                </div>
              </div>

              {/* Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {(
                  [
                    { id: "all", label: `All (${allCardsForActiveDeck.length})` },
                    {
                      id: "review",
                      label: `Needs Revision (${allCardsForActiveDeck.filter((c) => cardStatus[c.id] === "review").length})`,
                    },
                    {
                      id: "bookmarked",
                      label: `Bookmarked (${allCardsForActiveDeck.filter((c) => bookmarks[c.id]).length})`,
                    },
                    {
                      id: "unseen",
                      label: `Unrated (${allCardsForActiveDeck.filter((c) => !cardStatus[c.id]).length})`,
                    },
                  ] as { id: FilterMode; label: string }[]
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setFilterMode(tab.id);
                      setCardIndex(0);
                      setFlipped(false);
                    }}
                    className={
                      filterMode === tab.id
                        ? "rounded-lg bg-slate-800 px-2.5 py-1 text-[11px] font-semibold text-white"
                        : "rounded-lg px-2.5 py-1 text-[11px] text-slate-400 hover:text-slate-200"
                    }
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Flashcard */}
            {currentCard ? (
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${currentCard.id}-${flipped ? "back" : "front"}`}
                  initial={{ opacity: 0.75, rotateY: flipped ? -12 : 12, scale: 0.99 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={{ opacity: 0.75, scale: 0.99 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  onClick={() => setFlipped((f) => !f)}
                  className="cursor-pointer min-h-[340px] rounded-2xl border border-sky-400/35 bg-gradient-to-br from-[#101A30] via-[#0C1426] to-[#080D19] p-6 sm:p-8 flex flex-col justify-between shadow-2xl hover:border-sky-400/60 transition select-none"
                >
                  {/* Top Bar of Card */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={
                          "rounded-full border px-3 py-0.5 text-[11px] font-semibold " +
                          tagBadgeStyle(currentCard.tag)
                        }
                      >
                        {currentCard.tag}
                      </span>
                      {currentCard.isCustom && (
                        <span className="rounded-full border border-purple-400/35 bg-purple-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-purple-300">
                          Custom Card
                        </span>
                      )}
                      {cardStatus[currentCard.id] === "mastered" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" /> Mastered
                        </span>
                      )}
                      {cardStatus[currentCard.id] === "review" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-400/35 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                          <AlertCircle className="h-3 w-3" /> Revision
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {currentCard.isCustom && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteCustomCard(currentCard.id);
                          }}
                          title="Delete custom card"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-500/15 hover:text-rose-400 transition"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleBookmark();
                        }}
                        title="Bookmark card (B)"
                        className={
                          bookmarks[currentCard.id]
                            ? "rounded-lg bg-amber-500/20 p-1.5 text-amber-300"
                            : "rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                        }
                      >
                        <Bookmark className="h-4 w-4" fill={bookmarks[currentCard.id] ? "currentColor" : "none"} />
                      </button>
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                        <RotateCw className="h-3 w-3" /> {flipped ? "Front" : "Flip"}
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  {!flipped ? (
                    <div className="my-auto py-8 text-center space-y-3">
                      <p className="text-xs font-mono text-indigo-300">
                        {activeDeck.name} · Class {activeDeck.class_level}
                      </p>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                        {renderFormattedText(currentCard.front)}
                      </h3>
                      <p className="text-xs text-slate-400 pt-2">
                        Tap card or press <kbd className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-200">Space</kbd> to test recall
                      </p>
                    </div>
                  ) : (
                    <div className="my-auto py-4 space-y-3.5">
                      <p className="text-xs font-semibold text-sky-300 border-b border-slate-800/80 pb-2">
                        {renderFormattedText(currentCard.front)}
                      </p>
                      <ul className="space-y-2.5 text-xs sm:text-sm text-slate-100 list-disc pl-5">
                        {currentCard.back.map((line, i) => (
                          <li key={i} className="leading-relaxed">
                            {renderFormattedText(line)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Footer inside Card */}
                  <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/80 pt-3">
                    <span>
                      Card {cardIndex + 1} of {visibleCards.length}
                    </span>
                    <Link
                      href={`/pyq/jee-main/${fcSubject}/${activeDeck.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className="font-semibold text-sky-400 hover:underline"
                    >
                      Practice Chapter PYQs →
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            ) : (
              <div className="min-h-[300px] rounded-2xl border border-slate-800 bg-[#0D1424] p-8 flex flex-col items-center justify-center text-center space-y-3">
                <Layers className="h-8 w-8 text-slate-500" />
                <p className="text-sm font-semibold text-white">No cards in this filter view</p>
                <p className="text-xs text-slate-400 max-w-sm">
                  Switch back to &ldquo;All&rdquo; cards or add your own custom formula/trap card to this chapter.
                </p>
                <button
                  type="button"
                  onClick={() => setFilterMode("all")}
                  className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950"
                >
                  Show All Cards
                </button>
              </div>
            )}

            {/* Self-Rating & Navigation Controls */}
            {currentCard && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleRateCard("review")}
                    className="flex items-center justify-center gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 py-2.5 text-xs font-semibold text-amber-300 hover:bg-amber-500/20 transition"
                  >
                    <AlertCircle className="h-4 w-4" />
                    Needs Revision (1)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRateCard("mastered")}
                    className="flex items-center justify-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 py-2.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Got It / Mastered (2)
                  </button>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-sky-400/40"
                  >
                    <ChevronLeft className="h-4 w-4" /> Previous
                  </button>

                  <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-slate-500">
                    <Keyboard className="h-3.5 w-3.5" />
                    <span>Space: Flip · ←/→: Nav · 1/2: Rate · B: Bookmark</span>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-sky-400/40"
                  >
                    Next <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : null}
      </div>

      {/* Add Custom Card Modal */}
      {showAddModal && activeDeck && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
          <form
            onSubmit={handleCreateCustomCard}
            className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#0D1424] p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  Add Custom Flashcard
                </h3>
                <p className="text-[11px] text-slate-400">
                  Saving to <span className="text-sky-400">{activeDeck.name}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">Card Category</label>
              <select
                value={newTag}
                onChange={(e) => setNewTag(e.target.value as CustomCard["tag"])}
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-sky-400 focus:outline-none"
              >
                <option value="Core Formulas">Core Formulas</option>
                <option value="Key Concepts & Points">Key Concepts &amp; Points</option>
                <option value="Exam Trap & Shortcut">Exam Trap &amp; Shortcut</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">
                Front Prompt / Question (supports $LaTeX$)
              </label>
              <input
                type="text"
                required
                value={newFront}
                onChange={(e) => setNewFront(e.target.value)}
                placeholder="e.g. Condition for pure rolling on an inclined plane ($a$ and $f_s$)"
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300">
                Back Points (one bullet per line, supports $LaTeX$)
              </label>
              <textarea
                required
                rows={4}
                value={newBackLines}
                onChange={(e) => setNewBackLines(e.target.value)}
                placeholder={"$a = \\frac{g \\sin\\theta}{1 + I_{cm}/mR^2}$\nMinimum friction required: $\\mu_{min} = \\frac{\\tan\\theta}{1 + mR^2/I_{cm}}$"}
                className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-xl border border-slate-800 px-4 py-2 text-xs font-medium text-slate-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400"
              >
                Save Flashcard
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
