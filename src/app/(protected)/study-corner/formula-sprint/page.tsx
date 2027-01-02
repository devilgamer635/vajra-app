"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flame,
  Gem,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
  Zap,
} from "lucide-react";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import {
  FORMULA_SPRINT_DECK,
  type FormulaCardItem,
  type FormulaSubject,
} from "@/config/formulaSprint.config";
import { emitGemCredit } from "@/components/layout/GemBurstOverlay";
import { playVajraChime } from "@/lib/vajra/soundEngine";

type SprintMode = "blitz_120" | "precision_10";
type SubjectFilter = "All" | FormulaSubject;

interface ShuffledCard {
  item: FormulaCardItem;
  options: Array<{ text: string; isCorrect: boolean }>;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

function buildDeck(subject: SubjectFilter): ShuffledCard[] {
  const filtered =
    subject === "All"
      ? FORMULA_SPRINT_DECK
      : FORMULA_SPRINT_DECK.filter((f) => f.subject === subject);
  return shuffle(filtered).map((item) => ({
    item,
    options: shuffle(
      item.options.map((text, idx) => ({
        text,
        isCorrect: idx === item.correctIndex,
      }))
    ),
  }));
}

export default function FormulaSprintPage() {
  const [subject, setSubject] = useState<SubjectFilter>("All");
  const [mode, setMode] = useState<SprintMode>("blitz_120");
  const [phase, setPhase] = useState<"setup" | "live" | "done">("setup");

  const [deck, setDeck] = useState<ShuffledCard[]>([]);
  const [idx, setIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120);
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);

  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [attempted, setAttempted] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [missed, setMissed] = useState<FormulaCardItem[]>([]);
  const [gemsEarned, setGemsEarned] = useState(0);

  const finishSprint = useCallback(
    async (finalCorrect: number, finalAttempted: number, finalBestCombo: number) => {
      setPhase("done");
      playVajraChime(finalCorrect >= 6 ? "badge" : "correct");
      try {
        const res = await fetch("/api/formula-sprint", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            correct: finalCorrect,
            attempted: finalAttempted,
            bestCombo: finalBestCombo,
          }),
        });
        if (res.ok) {
          const d = await res.json();
          if (typeof d.awarded === "number" && d.awarded > 0 && typeof d.newBalance === "number") {
            setGemsEarned(d.awarded);
            emitGemCredit({
              awarded: d.awarded,
              newBalance: d.newBalance,
              label: "Formula Sprint Reward",
            });
          }
        }
      } catch {}
    },
    []
  );

  const startSprint = () => {
    const newDeck = buildDeck(subject);
    setDeck(mode === "precision_10" ? newDeck.slice(0, 10) : newDeck);
    setIdx(0);
    setTimeLeft(120);
    setPickedOpt(null);
    setScore(0);
    setCorrect(0);
    setAttempted(0);
    setCombo(0);
    setBestCombo(0);
    setMissed([]);
    setGemsEarned(0);
    setPhase("live");
    playVajraChime("click");
  };

  // Countdown for 2-minute blitz
  useEffect(() => {
    if (phase !== "live" || mode !== "blitz_120") return;
    if (timeLeft <= 0) {
      void finishSprint(correct, attempted, bestCombo);
      return;
    }
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [phase, mode, timeLeft, correct, attempted, bestCombo, finishSprint]);

  const current = deck[idx];

  const handlePick = useCallback(
    (optIdx: number) => {
      if (phase !== "live" || pickedOpt !== null || !current) return;
      setPickedOpt(optIdx);
      const isRight = current.options[optIdx]?.isCorrect;
      const nextAttempted = attempted + 1;
      const nextCorrect = isRight ? correct + 1 : correct;
      const nextCombo = isRight ? combo + 1 : 0;
      const nextBestCombo = Math.max(bestCombo, nextCombo);

      setAttempted(nextAttempted);
      setCorrect(nextCorrect);
      setCombo(nextCombo);
      setBestCombo(nextBestCombo);

      if (isRight) {
        const mult = nextCombo >= 5 ? 3 : nextCombo >= 3 ? 2 : 1;
        setScore((s) => s + 10 * mult);
        playVajraChime("correct");
      } else {
        setMissed((prev) => [...prev, current.item]);
        playVajraChime("wrong");
      }

      setTimeout(() => {
        const isLast = idx + 1 >= deck.length;
        if (isLast && mode === "precision_10") {
          void finishSprint(nextCorrect, nextAttempted, nextBestCombo);
        } else if (isLast) {
          // Reshuffle seamlessly if player clears entire deck within 2 mins!
          setDeck(buildDeck(subject));
          setIdx(0);
          setPickedOpt(null);
        } else {
          setIdx((i) => i + 1);
          setPickedOpt(null);
        }
      }, isRight ? 650 : 1200);
    },
    [phase, pickedOpt, current, attempted, correct, combo, bestCombo, idx, deck.length, mode, subject, finishSprint]
  );

  // Laptop keyboard shortcuts: 1-4 to pick options instantly
  useEffect(() => {
    if (phase !== "live") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key >= "1" && e.key <= "4") {
        handlePick(Number(e.key) - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, handlePick]);

  const deckCount = useMemo(
    () =>
      subject === "All"
        ? FORMULA_SPRINT_DECK.length
        : FORMULA_SPRINT_DECK.filter((f) => f.subject === subject).length,
    [subject]
  );

  const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

  return (
    <div className="mx-auto max-w-4xl px-3 py-4 sm:px-6 sm:py-6 space-y-5 vajra-page-enter">
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href="/study-corner" className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-400 hover:text-sky-300">
          <ArrowLeft className="h-4 w-4" /> Back to Study Corner
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/15 px-3 py-1 font-mono text-[11px] font-bold text-cyan-200">
          <Gem className="h-3.5 w-3.5 text-cyan-400" /> Up to +20 Gems / Sprint
        </span>
      </div>

      {/* SETUP PHASE */}
      {phase === "setup" && (
        <div className="rounded-2xl border border-slate-800 bg-[#0b1122]/95 p-5 sm:p-7 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase text-amber-300">
              <Zap className="h-3 w-3" /> Active Recall Blitzer
            </span>
            <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-white">
              Formula Fill-in-the-Blank Sprint
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-400 max-w-2xl">
              Stop passively reading formula sheets. Spot the missing term inside {FORMULA_SPRINT_DECK.length} high-yield JEE Physics, Chemistry &amp; Maths equations under time pressure!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Subject Deck</label>
              <div className="grid grid-cols-2 gap-2">
                {(["All", "Physics", "Chemistry", "Mathematics"] as SubjectFilter[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSubject(s)}
                    className={`rounded-xl border py-2.5 text-xs font-bold transition ${
                      subject === s
                        ? "border-sky-400 bg-sky-500/20 text-sky-200"
                        : "border-slate-800 bg-[#070b17] text-slate-300 hover:border-slate-600"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Sprint Format</label>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setMode("blitz_120")}
                  className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                    mode === "blitz_120"
                      ? "border-amber-400 bg-amber-500/15 text-amber-100"
                      : "border-slate-800 bg-[#070b17] text-slate-300"
                  }`}
                >
                  <div>
                    <div className="font-bold">2-Minute Rapid Blitz</div>
                    <div className="text-[10.5px] opacity-80">Solve as many formulas as possible with combo multipliers</div>
                  </div>
                  <Clock className="h-4 w-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => setMode("precision_10")}
                  className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${
                    mode === "precision_10"
                      ? "border-emerald-400 bg-emerald-500/15 text-emerald-100"
                      : "border-slate-800 bg-[#070b17] text-slate-300"
                  }`}
                >
                  <div>
                    <div className="font-bold">10-Formula Precision Drill</div>
                    <div className="text-[10.5px] opacity-80">Untimed 10-card accuracy check</div>
                  </div>
                  <Sparkles className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
            <span className="text-xs text-slate-400">
              Ready: <strong className="text-white">{deckCount} verified formulas</strong> {"\u00b7"} Laptop keys <kbd className="rounded border border-slate-700 bg-black/50 px-1.5 py-0.5 font-mono text-[10px]">1</kbd>-<kbd className="rounded border border-slate-700 bg-black/50 px-1.5 py-0.5 font-mono text-[10px]">4</kbd> supported
            </span>
            <button
              type="button"
              onClick={startSprint}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3 text-sm font-extrabold text-slate-950 hover:brightness-110 active:scale-95 transition"
            >
              <Play className="h-4 w-4" /> Start Formula Sprint
            </button>
          </div>
        </div>
      )}

      {/* LIVE SPRINT PHASE */}
      {phase === "live" && current && (
        <div className="space-y-4">
          {/* HUD */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5 text-center">
            <div className="rounded-xl border border-slate-800 bg-[#0b1122] p-3">
              <div className="text-[10px] uppercase text-slate-400">
                {mode === "blitz_120" ? "Time Left" : "Progress"}
              </div>
              <div
                className={`mt-0.5 font-mono text-lg font-extrabold ${
                  mode === "blitz_120" && timeLeft <= 15 ? "text-rose-400" : "text-amber-300"
                }`}
              >
                {mode === "blitz_120"
                  ? `${Math.floor(timeLeft / 60)}:${String(timeLeft % 60).padStart(2, "0")}`
                  : `${idx + 1}/${deck.length}`}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0b1122] p-3">
              <div className="text-[10px] uppercase text-slate-400">Score</div>
              <div className="mt-0.5 font-mono text-lg font-extrabold text-sky-300">{score}</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0b1122] p-3">
              <div className="text-[10px] uppercase text-slate-400">Combo</div>
              <div className="mt-0.5 inline-flex items-center gap-1 font-mono text-lg font-extrabold text-orange-300">
                <Flame className="h-4 w-4" /> {combo}x
              </div>
            </div>
            <div className="hidden sm:block rounded-xl border border-slate-800 bg-[#0b1122] p-3">
              <div className="text-[10px] uppercase text-slate-400">Accuracy</div>
              <div className="mt-0.5 font-mono text-lg font-extrabold text-emerald-300">{accuracy}%</div>
            </div>
          </div>

          {/* Formula Card */}
          <div className="rounded-2xl border border-sky-500/30 bg-[#0b1122]/95 p-5 sm:p-7 space-y-5 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-0.5 font-bold text-sky-300">
                {current.item.subject} {"\u00b7"} {current.item.chapter}
              </span>
              <button
                type="button"
                onClick={() => void finishSprint(correct, attempted, bestCombo)}
                className="text-xs font-semibold text-slate-400 hover:text-rose-300"
              >
                End Sprint
              </button>
            </div>

            <div className="text-center space-y-3">
              <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                {current.item.name}
              </h2>
              <div className="rounded-2xl border border-slate-800 bg-[#070b17] px-4 py-5 text-base sm:text-xl text-cyan-200">
                <KaTeXRenderer
                  text={pickedOpt !== null ? current.item.fullLatex : current.item.promptLatex}
                />
              </div>
            </div>

            {/* 4 Choice Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {current.options.map((opt, oIdx) => {
                const isSelected = pickedOpt === oIdx;
                const reveal = pickedOpt !== null;
                let btnCls =
                  "border-slate-800 bg-[#070b17] text-slate-100 hover:border-sky-400/60 hover:bg-sky-500/10";
                if (reveal) {
                  if (opt.isCorrect) {
                    btnCls = "border-emerald-400 bg-emerald-500/20 text-emerald-100";
                  } else if (isSelected) {
                    btnCls = "border-rose-400 bg-rose-500/20 text-rose-100";
                  } else {
                    btnCls = "border-slate-800 bg-[#070b17] text-slate-500 opacity-50";
                  }
                }
                return (
                  <button
                    key={oIdx}
                    type="button"
                    disabled={reveal}
                    onClick={() => handlePick(oIdx)}
                    className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition ${btnCls}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-white/15 bg-black/40 font-mono text-[11px] font-bold">
                        {oIdx + 1}
                      </span>
                      <span className="text-sm sm:text-base min-w-0">
                        <KaTeXRenderer text={opt.text} />
                      </span>
                    </div>
                    {reveal && opt.isCorrect && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />}
                    {reveal && isSelected && !opt.isCorrect && <XCircle className="h-4 w-4 text-rose-400 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {pickedOpt !== null && (
              <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200">
                <strong>Exam Tip:</strong> {current.item.trapNote}
              </div>
            )}
          </div>
        </div>
      )}

      {/* DONE SUMMARY */}
      {phase === "done" && (
        <div className="rounded-2xl border border-slate-800 bg-[#0b1122]/95 p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white flex items-center gap-2">
                <Trophy className="h-6 w-6 text-amber-400" /> Sprint Complete!
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Active recall locks formulas into long-term memory 3x faster than re-reading notes.
              </p>
            </div>
            <div className="flex items-center gap-2">
              {gemsEarned > 0 && (
                <span className="inline-flex items-center gap-1 rounded-xl border border-cyan-400/45 bg-cyan-500/15 px-3 py-2 font-mono text-xs font-extrabold text-cyan-200">
                  <Gem className="h-4 w-4 text-cyan-400" /> +{gemsEarned} Gems
                </span>
              )}
              <button
                type="button"
                onClick={startSprint}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-extrabold text-slate-950"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Play Again
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3.5">
              <div className="text-[11px] text-slate-400">Score</div>
              <div className="mt-1 font-mono text-xl font-extrabold text-sky-300">{score}</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3.5">
              <div className="text-[11px] text-slate-400">Correct</div>
              <div className="mt-1 font-mono text-xl font-extrabold text-emerald-300">
                {correct}/{attempted}
              </div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3.5">
              <div className="text-[11px] text-slate-400">Accuracy</div>
              <div className="mt-1 font-mono text-xl font-extrabold text-cyan-300">{accuracy}%</div>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3.5">
              <div className="text-[11px] text-slate-400">Best Combo</div>
              <div className="mt-1 font-mono text-xl font-extrabold text-amber-300">{bestCombo}x</div>
            </div>
          </div>

          {missed.length > 0 && (
            <div className="space-y-2.5">
              <h3 className="text-sm font-bold text-rose-300">
                Missed Formulas to Revise ({missed.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {missed.map((m, mIdx) => (
                  <div
                    key={`${m.id}-${mIdx}`}
                    className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 space-y-1.5 text-xs"
                  >
                    <div className="font-bold text-white">
                      {m.name} <span className="text-slate-400 font-normal">({m.chapter})</span>
                    </div>
                    <div className="text-cyan-200">
                      <KaTeXRenderer text={m.fullLatex} />
                    </div>
                    <p className="text-[11px] text-amber-200/90">{m.trapNote}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
