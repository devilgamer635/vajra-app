"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  BarChart2,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Headphones,
  Sparkles,
  Users,
  XCircle,
} from "lucide-react";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { playVajraChime } from "@/lib/vajra/soundEngine";

export const CARD_PREFIX = "VAJRA_CARD::";

export interface PyqCardPayload {
  type: "pyq";
  cardId: string;
  questionId: string;
  subject: string;
  chapter: string;
  shift: string;
  questionLatex: string;
  options: Array<{ key: string; text: string }>;
  correctKey: string;
  solutionLatex: string;
}

export interface PollCardPayload {
  type: "poll";
  cardId: string;
  question: string;
  options: string[];
}

export interface RoomInviteCardPayload {
  type: "room";
  cardId: string;
  roomCode: string;
  topic: string;
  durationMin: number;
}

export type VajraCardPayload = PyqCardPayload | PollCardPayload | RoomInviteCardPayload;

export interface CardVoteSummary {
  pollCounts?: Record<number, number>;
  totalVotes?: number;
  myPollOption?: number | null;
  pyqTotal?: number;
  pyqCorrect?: number;
  myPyqKey?: string | null;
}

export function encodeVajraCard(payload: VajraCardPayload): string {
  return CARD_PREFIX + JSON.stringify(payload);
}

export function parseVajraCard(text: string): VajraCardPayload | null {
  if (!text || !text.startsWith(CARD_PREFIX)) return null;
  try {
    const parsed = JSON.parse(text.slice(CARD_PREFIX.length)) as VajraCardPayload;
    if (parsed && typeof parsed === "object" && (parsed.type === "pyq" || parsed.type === "poll" || parsed.type === "room")) {
      return parsed;
    }
  } catch {}
  return null;
}

interface ConnectCardBubbleProps {
  card: VajraCardPayload;
  channelId: string;
  voteData?: CardVoteSummary;
  onVoted: () => void;
}

export function ConnectCardBubble({
  card,
  channelId,
  voteData,
  onVoted,
}: ConnectCardBubbleProps) {
  const [localPyqPick, setLocalPyqPick] = useState<string | null>(null);
  const [localPollPick, setLocalPollPick] = useState<number | null>(null);
  const [showSol, setShowSol] = useState(false);

  if (card.type === "room") {
    return (
      <div className="w-full min-w-[240px] max-w-[340px] rounded-xl border border-emerald-400/40 bg-[#071411] p-3.5 space-y-2.5 text-slate-100">
        <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
          <span className="inline-flex items-center gap-1">
            <Headphones className="h-3.5 w-3.5" /> Co-Study Squad Invite
          </span>
          <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono">
            {card.durationMin}m
          </span>
        </div>
        <div className="text-xs font-bold text-white">{card.topic}</div>
        <div className="text-[11px] font-mono text-emerald-200/90">
          Squad Code: <strong>{card.roomCode}</strong>
        </div>
        <Link
          href="/study-corner/study-rooms"
          className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-emerald-500 py-2 text-xs font-extrabold text-slate-950 hover:brightness-110 transition"
        >
          <Sparkles className="h-3.5 w-3.5" /> Join Live Focus Room (+5 Bonus)
        </Link>
      </div>
    );
  }

  if (card.type === "poll") {
    const myPick = localPollPick ?? voteData?.myPollOption ?? null;
    const total = Math.max(
      voteData?.totalVotes || 0,
      localPollPick !== null && voteData?.myPollOption === null ? (voteData?.totalVotes || 0) + 1 : 0
    );

    const handleVote = async (idx: number) => {
      setLocalPollPick(idx);
      playVajraChime("click");
      try {
        await fetch("/api/social/card", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            channelId,
            cardId: card.cardId,
            kind: "poll",
            optionIdx: idx,
          }),
        });
        onVoted();
      } catch {}
    };

    return (
      <div className="w-full min-w-[250px] max-w-[360px] rounded-xl border border-indigo-400/35 bg-[#090f22] p-3.5 space-y-2.5 text-slate-100">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-indigo-300">
          <span className="inline-flex items-center gap-1">
            <BarChart2 className="h-3.5 w-3.5" /> Live Study Poll
          </span>
          <span className="font-mono text-slate-400">{total} vote{total === 1 ? "" : "s"}</span>
        </div>
        <div className="text-xs sm:text-sm font-bold text-white leading-snug">{card.question}</div>
        <div className="space-y-1.5">
          {card.options.map((opt, idx) => {
            const baseCount = voteData?.pollCounts?.[idx] || 0;
            const adjCount =
              localPollPick === idx && voteData?.myPollOption !== idx
                ? baseCount + 1
                : baseCount;
            const pct = total > 0 ? Math.round((adjCount / total) * 100) : 0;
            const selected = myPick === idx;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => void handleVote(idx)}
                className={`relative w-full overflow-hidden rounded-lg border px-3 py-2 text-left text-xs transition ${
                  selected
                    ? "border-sky-400 bg-sky-500/15 text-white font-semibold"
                    : "border-slate-700/80 bg-[#0b132b] text-slate-200 hover:border-sky-400/50"
                }`}
              >
                {myPick !== null && (
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 bg-sky-500/20 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                )}
                <div className="relative flex items-center justify-between gap-2">
                  <span className="truncate">{opt}</span>
                  {myPick !== null && (
                    <span className="font-mono text-[10px] font-bold text-sky-300 shrink-0">
                      {pct}%
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Interactive A/B/C/D PYQ Card
  const pickedKey = localPyqPick ?? voteData?.myPyqKey ?? null;
  const revealed = pickedKey !== null;

  const handleSolvePyq = async (key: string) => {
    if (revealed) return;
    const isRight = key.toUpperCase() === card.correctKey.toUpperCase();
    setLocalPyqPick(key.toUpperCase());
    playVajraChime(isRight ? "correct" : "wrong");
    try {
      await fetch("/api/social/card", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          channelId,
          cardId: card.cardId,
          kind: "pyq",
          pickedKey: key.toUpperCase(),
          isCorrect: isRight,
        }),
      });
      onVoted();
    } catch {}
  };

  return (
    <div className="w-full min-w-[260px] max-w-[420px] rounded-xl border border-cyan-400/35 bg-[#081024] p-3.5 space-y-2.5 text-slate-100">
      <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-bold">
        <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/15 px-2 py-0.5 text-cyan-300">
          <BookOpen className="h-3 w-3" /> {card.subject} {"\u00b7"} {card.chapter}
        </span>
        <span className="font-mono text-slate-400">{card.shift}</span>
      </div>

      <div className="text-xs sm:text-sm text-slate-100 leading-relaxed">
        <KaTeXRenderer text={card.questionLatex} />
      </div>

      <div className="grid grid-cols-1 gap-1.5">
        {card.options.map((opt) => {
          const isCorrectOpt = opt.key.toUpperCase() === card.correctKey.toUpperCase();
          const isPicked = pickedKey === opt.key.toUpperCase();
          let cls = "border-slate-700/80 bg-[#0d1630] text-slate-200 hover:border-cyan-400/60";
          if (revealed) {
            if (isCorrectOpt) cls = "border-emerald-400 bg-emerald-500/20 text-emerald-100";
            else if (isPicked) cls = "border-rose-400 bg-rose-500/20 text-rose-100";
            else cls = "border-slate-800 bg-[#0b1226] text-slate-500 opacity-60";
          }
          return (
            <button
              key={opt.key}
              type="button"
              disabled={revealed}
              onClick={() => void handleSolvePyq(opt.key)}
              className={`flex items-start gap-2 rounded-lg border px-2.5 py-2 text-left text-xs transition ${cls}`}
            >
              <span className="font-mono font-bold shrink-0">({opt.key})</span>
              <span className="min-w-0 flex-1">
                <KaTeXRenderer text={opt.text} />
              </span>
              {revealed && isCorrectOpt && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />}
              {revealed && isPicked && !isCorrectOpt && <XCircle className="h-3.5 w-3.5 text-rose-400 shrink-0 mt-0.5" />}
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-2 pt-1 text-[10.5px] text-slate-400">
        <span className="inline-flex items-center gap-1">
          <Users className="h-3 w-3 text-cyan-400" />
          {voteData?.pyqTotal
            ? `${voteData.pyqCorrect}/${voteData.pyqTotal} friends solved right`
            : "Tap an option to solve inline"}
        </span>
        {revealed && (
          <button
            type="button"
            onClick={() => setShowSol((v) => !v)}
            className="inline-flex items-center gap-0.5 font-semibold text-sky-300 hover:underline"
          >
            {showSol ? "Hide Solution" : "Solution"}
            {showSol ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
          </button>
        )}
      </div>

      {revealed && showSol && (
        <div className="rounded-lg border border-sky-400/25 bg-sky-950/30 p-2.5 text-xs text-slate-200">
          <div className="font-bold text-sky-300 mb-1">Answer: ({card.correctKey})</div>
          <KaTeXRenderer text={card.solutionLatex} />
        </div>
      )}
    </div>
  );
}
