// ===== [SECTION: APP / protected / study-corner / flashcards / page] =====
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCw, ChevronLeft, ChevronRight } from "lucide-react";
import { ALL_FLASHCARD_DECKS } from "@/config/flashcards.config";
import type { SubjectSlug } from "@/config/syllabus.config";

export default function DedicatedFlashcardsPage() {
  const [fcSubject, setFcSubject] = useState<SubjectSlug>("physics");
  const [fcClass, setFcClass] = useState<"11th" | "12th">("11th");

  const filteredDecks = useMemo(
    () => ALL_FLASHCARD_DECKS[fcSubject].filter((d) => d.class_level === fcClass),
    [fcSubject, fcClass]
  );

  const [selectedSlug, setSelectedSlug] = useState<string>(ALL_FLASHCARD_DECKS.physics[0].slug);
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (filteredDecks.length > 0 && !filteredDecks.some((d) => d.slug === selectedSlug)) {
      setSelectedSlug(filteredDecks[0].slug);
      setCardIndex(0);
      setFlipped(false);
    }
  }, [filteredDecks, selectedSlug]);

  const activeDeck = filteredDecks.find((d) => d.slug === selectedSlug) ?? filteredDecks[0];
  const currentCard = activeDeck?.cards[cardIndex] ?? activeDeck?.cards[0];

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-14 pt-1">
      <div className="border-b border-slate-800 pb-5 space-y-3">
        <Link
          href="/study-corner"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Corner
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              87-Chapter Interactive Flashcards
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Complete Class 11th &amp; 12th Physics, Chemistry &amp; Maths formulas, revision points &amp; exam traps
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
                }}
                className={
                  fcSubject === sub
                    ? "rounded-xl bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 capitalize"
                    : "rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-1.5 text-xs font-medium text-slate-300 capitalize"
                }
              >
                {sub} ({ALL_FLASHCARD_DECKS[sub].length})
              </button>
            ))}

            <div className="flex rounded-xl border border-slate-800 bg-[#0D1424] p-0.5">
              {(["11th", "12th"] as const).map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => {
                    setFcClass(cls);
                    setCardIndex(0);
                    setFlipped(false);
                  }}
                  className={
                    fcClass === cls
                      ? "rounded-lg bg-indigo-500 px-3 py-1 text-xs font-semibold text-white"
                      : "rounded-lg px-3 py-1 text-xs text-slate-400 hover:text-white"
                  }
                >
                  Class {cls}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {activeDeck && currentCard && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-3 max-h-[440px] overflow-y-auto space-y-1">
            <p className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Class {fcClass} {fcSubject} ({filteredDecks.length} Chapters)
            </p>
            {filteredDecks.map((deck, idx) => (
              <button
                key={deck.slug}
                type="button"
                onClick={() => {
                  setSelectedSlug(deck.slug);
                  setCardIndex(0);
                  setFlipped(false);
                }}
                className={
                  deck.slug === activeDeck.slug
                    ? "w-full text-left rounded-xl bg-sky-500/15 border border-sky-400/40 px-3 py-2.5 text-xs font-semibold text-white flex items-center justify-between gap-2"
                    : "w-full text-left rounded-xl px-3 py-2 text-xs text-slate-300 hover:bg-slate-900 flex items-center justify-between gap-2"
                }
              >
                <span className="truncate">
                  {idx + 1}. {deck.name}
                </span>
                <span className="shrink-0 font-mono text-[10px] text-slate-400">
                  {deck.weightage_pct}%
                </span>
              </button>
            ))}
          </div>

          <div className="lg:col-span-2 flex flex-col justify-between space-y-4">
            <div
              onClick={() => setFlipped((f) => !f)}
              className="cursor-pointer min-h-[320px] rounded-2xl border border-sky-400/35 bg-gradient-to-br from-[#101A30] to-[#090F1D] p-6 sm:p-8 flex flex-col justify-between shadow-2xl hover:border-sky-400/60 transition"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-sky-500/15 border border-sky-400/30 px-3 py-0.5 text-[11px] font-semibold text-sky-300">
                  {currentCard.tag}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                  <RotateCw className="h-3 w-3" /> Tap card to flip
                </span>
              </div>

              {!flipped ? (
                <div className="my-auto py-8 text-center space-y-2.5">
                  <p className="text-xs font-mono text-indigo-300">
                    Class {activeDeck.class_level} · Weightage {activeDeck.weightage_pct}%
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {currentCard.front}
                  </h2>
                  <p className="text-xs text-slate-400 pt-2">
                    Tap to reveal crisp formulas, revision points &amp; exam traps
                  </p>
                </div>
              ) : (
                <div className="my-auto py-4 space-y-3">
                  <p className="text-xs font-semibold text-sky-300">{currentCard.front}</p>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-100 list-disc pl-5">
                    {currentCard.back.map((line, i) => (
                      <li key={i} className="leading-relaxed">
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800/80 pt-3">
                <span>
                  Card {cardIndex + 1} of {activeDeck.cards.length}
                </span>
                <Link
                  href={"/pyq/jee-main/" + fcSubject + "/" + activeDeck.slug}
                  onClick={(e) => e.stopPropagation()}
                  className="font-semibold text-sky-400 hover:underline"
                >
                  Solve Chapter PYQs →
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setCardIndex((i) => (i === 0 ? activeDeck.cards.length - 1 : i - 1));
                  setFlipped(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-sky-400/40"
              >
                <ChevronLeft className="h-4 w-4" /> Previous Card
              </button>
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="rounded-xl bg-sky-500/15 border border-sky-400/30 px-4 py-2.5 text-xs font-semibold text-sky-300"
              >
                {flipped ? "Show Front" : "Flip Card"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCardIndex((i) => (i + 1) % activeDeck.cards.length);
                  setFlipped(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-sky-400/40"
              >
                Next Card <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
// ===== [END SECTION] =====