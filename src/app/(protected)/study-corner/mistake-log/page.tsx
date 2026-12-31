"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Brain,
  CalendarClock,
  CheckCircle2,
  Clock,
  Plus,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trash2,
} from "lucide-react";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { playVajraChime } from "@/lib/vajra/soundEngine";

type MistakeTag = "conceptual" | "calculation" | "silly" | "overtime";

interface SrsMistakeCard {
  questionId: string;
  subjectName: string;
  subjectSlug?: string;
  chapterName: string;
  chapterSlug?: string;
  questionPreview: string;
  correctAnswer?: string;
  solutionPreview?: string;
  tag: MistakeTag;
  source: "pyq" | "mock" | "manual";
  taggedAt: string;
  nextReviewAt: string;
  boxLevel: number;
  correctStreak: number;
}

const SRS_KEY = "vajra_srs_mistakes_v1";
const BOX_DAYS = [0, 1, 3, 7, 21];
const TAG_LABELS: Record<MistakeTag, { label: string; cls: string }> = {
  conceptual: { label: "Conceptual Gap", cls: "border-indigo-400/35 bg-indigo-500/15 text-indigo-300" },
  calculation: { label: "Calculation Slip", cls: "border-amber-400/35 bg-amber-500/15 text-amber-300" },
  silly: { label: "Silly / Misread", cls: "border-rose-400/35 bg-rose-500/15 text-rose-300" },
  overtime: { label: "Over-Time Trap", cls: "border-sky-400/35 bg-sky-500/15 text-sky-300" },
};

function daysUntilLabel(iso: string, boxLevel: number): { label: string; isDue: boolean } {
  if (boxLevel >= 5) return { label: "Mastered", isDue: false };
  const diffMs = new Date(iso).getTime() - Date.now();
  if (diffMs <= 0) return { label: "Due Now", isDue: true };
  const days = Math.ceil(diffMs / 86_400_000);
  return { label: `In ${days}d`, isDue: false };
}

export default function MistakeLogPage() {
  const [cards, setCards] = useState<SrsMistakeCard[]>([]);
  const [syncing, setSyncing] = useState(true);
  const [filterMode, setFilterMode] = useState<"due" | "all" | "mastered">("due");
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const [mSub, setMSub] = useState("Physics");
  const [mChap, setMChap] = useState("");
  const [mTag, setMTag] = useState<MistakeTag>("conceptual");
  const [mNote, setMNote] = useState("");
  const [mFix, setMFix] = useState("");

  const persistCards = (next: SrsMistakeCard[]) => {
    setCards(next);
    try {
      localStorage.setItem(SRS_KEY, JSON.stringify(next));
    } catch {}
  };

  useEffect(() => {
    let localList: SrsMistakeCard[] = [];
    try {
      const raw = localStorage.getItem(SRS_KEY);
      if (raw) localList = JSON.parse(raw);
      const legacyRaw = localStorage.getItem("vajra_mistake_log_v1");
      if (legacyRaw && localList.length === 0) {
        const legacy = JSON.parse(legacyRaw) as Array<{
          id: string;
          subject: string;
          chapter: string;
          errorType: string;
          note: string;
          resolved: boolean;
        }>;
        localList = legacy.map((l) => ({
          questionId: "manual_" + l.id,
          subjectName: l.subject,
          chapterName: l.chapter,
          questionPreview: l.note,
          tag: l.errorType.toLowerCase().includes("silly")
            ? "silly"
            : l.errorType.toLowerCase().includes("time")
            ? "overtime"
            : "conceptual",
          source: "manual",
          taggedAt: new Date().toISOString(),
          nextReviewAt: new Date().toISOString(),
          boxLevel: l.resolved ? 5 : 1,
          correctStreak: l.resolved ? 2 : 0,
        }));
      }
    } catch {}
    setCards(localList);

    fetch("/api/mistake-srs", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { items: [] }))
      .then((data) => {
        const remote = Array.isArray(data.items) ? data.items : [];
        if (remote.length === 0) return;
        setCards((prev) => {
          const byId = new Map(prev.map((c) => [c.questionId, c]));
          let changed = false;
          for (const r of remote) {
            if (!byId.has(r.questionId)) {
              changed = true;
              byId.set(r.questionId, {
                questionId: r.questionId,
                subjectName: r.subjectName,
                subjectSlug: r.subjectSlug,
                chapterName: r.chapterName,
                chapterSlug: r.chapterSlug,
                questionPreview: r.questionPreview,
                correctAnswer: r.correctAnswer,
                solutionPreview: r.solutionPreview,
                tag: r.reasonTag === "overtime" ? "overtime" : "conceptual",
                source: "pyq",
                taggedAt: r.attemptedAt || new Date().toISOString(),
                nextReviewAt: new Date().toISOString(),
                boxLevel: 1,
                correctStreak: 0,
              });
            }
          }
          if (!changed) return prev;
          const merged = Array.from(byId.values());
          try {
            localStorage.setItem(SRS_KEY, JSON.stringify(merged));
          } catch {}
          return merged;
        });
      })
      .finally(() => setSyncing(false));
  }, []);

  const handleReviewOutcome = (qid: string, solvedCorrectly: boolean) => {
    const next = cards.map((c) => {
      if (c.questionId !== qid) return c;
      if (solvedCorrectly) {
        const newStreak = (c.correctStreak || 0) + 1;
        const promotedBox = newStreak >= 2 && c.boxLevel >= 4 ? 5 : Math.min(5, (c.boxLevel || 1) + 1);
        const waitDays = promotedBox >= 5 ? 365 : BOX_DAYS[promotedBox] || 3;
        playVajraChime(promotedBox >= 5 ? "badge" : "correct");
        return {
          ...c,
          boxLevel: promotedBox,
          correctStreak: newStreak,
          nextReviewAt: new Date(Date.now() + waitDays * 86_400_000).toISOString(),
        };
      }
      playVajraChime("wrong");
      return {
        ...c,
        boxLevel: 1,
        correctStreak: 0,
        nextReviewAt: new Date(Date.now() + 86_400_000).toISOString(),
      };
    });
    persistCards(next);
  };

  const addManualCard = () => {
    if (!mChap.trim() || !mNote.trim()) return;
    const newCard: SrsMistakeCard = {
      questionId: "manual_" + Date.now(),
      subjectName: mSub,
      chapterName: mChap.trim(),
      questionPreview: mNote.trim(),
      solutionPreview: mFix.trim() || undefined,
      tag: mTag,
      source: "manual",
      taggedAt: new Date().toISOString(),
      nextReviewAt: new Date().toISOString(),
      boxLevel: 1,
      correctStreak: 0,
    };
    playVajraChime("click");
    persistCards([newCard, ...cards]);
    setMChap("");
    setMNote("");
    setMFix("");
  };

  const stats = useMemo(() => {
    let due = 0;
    let mastered = 0;
    for (const c of cards) {
      if (c.boxLevel >= 5) mastered++;
      else if (daysUntilLabel(c.nextReviewAt, c.boxLevel).isDue) due++;
    }
    return { total: cards.length, due, mastered };
  }, [cards]);

  const visibleCards = useMemo(() => {
    return cards.filter((c) => {
      if (filterMode === "mastered") return c.boxLevel >= 5;
      if (filterMode === "due") return c.boxLevel < 5 && daysUntilLabel(c.nextReviewAt, c.boxLevel).isDue;
      return true;
    });
  }, [cards, filterMode]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 space-y-6 vajra-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href="/study-corner" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-sky-300 transition">
          <ArrowLeft className="h-4 w-4" /> Back to Study Corner
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
          <CalendarClock className="h-3.5 w-3.5" /> Leitner Schedule: 1d &rarr; 3d &rarr; 7d &rarr; 21d
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-400/35 bg-amber-500/15 text-amber-300">
            <Brain className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Spaced-Repetition Mistake Notebook</h1>
            <p className="text-xs sm:text-sm text-slate-400">Auto-collects wrong PYQs &amp; tagged Mock mistakes so you never repeat the same error twice.</p>
          </div>
        </div>
        {syncing && (
          <span className="inline-flex items-center gap-1 text-xs text-slate-400">
            <RefreshCw className="h-3.5 w-3.5 animate-spin" /> Syncing PYQs...
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 p-3.5">
          <div className="text-[11px] font-semibold text-amber-300">Due Today</div>
          <div className="mt-0.5 font-mono text-2xl font-extrabold text-white">{stats.due}</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0b1122] p-3.5">
          <div className="text-[11px] font-semibold text-slate-400">Total Logged</div>
          <div className="mt-0.5 font-mono text-2xl font-extrabold text-sky-300">{stats.total}</div>
        </div>
        <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5">
          <div className="text-[11px] font-semibold text-emerald-300">Mastered (2x Right)</div>
          <div className="mt-0.5 font-mono text-2xl font-extrabold text-white">{stats.mastered}</div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0b1122]/90 p-4 grid gap-3 sm:grid-cols-4">
        <select value={mSub} onChange={(e) => setMSub(e.target.value)} className="rounded-xl border border-slate-700 bg-[#070b17] px-3 py-2 text-xs text-white">
          <option>Physics</option>
          <option>Chemistry</option>
          <option>Mathematics</option>
        </select>
        <input value={mChap} onChange={(e) => setMChap(e.target.value)} placeholder="Chapter (e.g. Electrostatics)" className="rounded-xl border border-slate-700 bg-[#070b17] px-3 py-2 text-xs text-white" />
        <select value={mTag} onChange={(e) => setMTag(e.target.value as MistakeTag)} className="rounded-xl border border-slate-700 bg-[#070b17] px-3 py-2 text-xs text-white">
          <option value="conceptual">Conceptual Gap</option>
          <option value="calculation">Calculation Slip</option>
          <option value="silly">Silly / Misread</option>
          <option value="overtime">Over-Time Trap</option>
        </select>
        <button type="button" onClick={addManualCard} className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-400">
          <Plus className="h-4 w-4" /> Add to SRS Queue
        </button>
        <input value={mNote} onChange={(e) => setMNote(e.target.value)} placeholder="Question / Mistake description (supports $LaTeX$)..." className="sm:col-span-2 rounded-xl border border-slate-700 bg-[#070b17] px-3 py-2 text-xs text-white" />
        <input value={mFix} onChange={(e) => setMFix(e.target.value)} placeholder="Correct approach / formula fix to remember..." className="sm:col-span-2 rounded-xl border border-slate-700 bg-[#070b17] px-3 py-2 text-xs text-white" />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {(["due", "all", "mastered"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setFilterMode(m)}
            className={`rounded-xl px-3.5 py-1.5 text-xs font-bold capitalize transition ${filterMode === m ? "bg-sky-500 text-slate-950" : "border border-slate-800 bg-[#0b1122] text-slate-300"}`}
          >
            {m === "due" ? `Due for Review (${stats.due})` : m === "mastered" ? `Mastered (${stats.mastered})` : `All Mistakes (${stats.total})`}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {visibleCards.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-10 text-center space-y-2">
            <Sparkles className="mx-auto h-7 w-7 text-emerald-400" />
            <p className="text-sm font-bold text-white">
              {filterMode === "due" ? "All caught up! Zero mistakes due right now." : "No mistakes in this filter yet."}
            </p>
            <p className="text-xs text-slate-400">Wrong PYQ attempts and tagged mock errors appear here automatically.</p>
          </div>
        ) : (
          visibleCards.map((card) => {
            const dueInfo = daysUntilLabel(card.nextReviewAt, card.boxLevel);
            const tagInfo = TAG_LABELS[card.tag] ?? TAG_LABELS.conceptual;
            const isRevealed = Boolean(revealedIds[card.questionId]);
            return (
              <article key={card.questionId} className="rounded-2xl border border-slate-800 bg-[#0b1122]/95 p-4 sm:p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="rounded-md bg-sky-500/15 px-2 py-0.5 font-bold text-sky-300">{card.subjectName}</span>
                    <span className="font-bold text-white">{card.chapterName}</span>
                    <span className={`rounded-md border px-2 py-0.5 font-semibold ${tagInfo.cls}`}>{tagInfo.label}</span>
                    <span className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-slate-300">Box {card.boxLevel}/5</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${dueInfo.isDue ? "bg-amber-500/20 text-amber-300" : "bg-emerald-500/15 text-emerald-300"}`}>
                      <Clock className="h-3 w-3" /> {dueInfo.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => persistCards(cards.filter((x) => x.questionId !== card.questionId))}
                      className="rounded-lg p-1 text-slate-500 hover:text-rose-400"
                      title="Remove from notebook"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3.5 text-sm text-slate-200">
                  <KaTeXRenderer text={card.questionPreview} />
                </div>

                {(card.solutionPreview || card.correctAnswer) &&
                  (isRevealed ? (
                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-100 space-y-1">
                      {card.correctAnswer && <div className="font-bold text-emerald-300">Verified Answer: {card.correctAnswer}</div>}
                      {card.solutionPreview && <KaTeXRenderer text={card.solutionPreview} />}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setRevealedIds((p) => ({ ...p, [card.questionId]: true }))}
                      className="text-xs font-semibold text-sky-400 hover:underline"
                    >
                      Reveal Answer &amp; Fix Note &rarr;
                    </button>
                  ))}

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3">
                  <span className="text-[11px] text-slate-400">
                    Streak: <strong className="text-white">{card.correctStreak}</strong> consecutive right recalls
                  </span>
                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => handleReviewOutcome(card.questionId, false)} className="inline-flex items-center gap-1 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3 py-1.5 text-xs font-bold text-rose-300 hover:bg-rose-500/20">
                      <RotateCcw className="h-3.5 w-3.5" /> Still Shaky (1d)
                    </button>
                    <button type="button" onClick={() => handleReviewOutcome(card.questionId, true)} className="inline-flex items-center gap-1 rounded-xl bg-emerald-500 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Solved Cleanly ({BOX_DAYS[Math.min(4, card.boxLevel + 1)]}d)
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
