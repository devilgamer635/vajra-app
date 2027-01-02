"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flame,
  Gem,
  Loader2,
  Send,
  Sparkles,
  Trophy,
  XCircle,
} from "lucide-react";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { DiagramImage } from "@/components/DiagramImage";
import { emitGemCredit } from "@/components/layout/GemBurstOverlay";
import { playVajraChime } from "@/lib/vajra/soundEngine";

interface DailyQuestion {
  id: string;
  subject: string;
  chapter: string;
  difficulty: string;
  year: number | null;
  shift: string | null;
  question_type: string;
  question_latex: string;
  question_image_url: string | null;
  options: Array<{ key: string; text: string }>;
  correct_answer?: { value?: string; numeric?: number; values?: string[] } | null;
  solution_latex?: string | null;
}

interface DailyBoardEntry {
  userId: string;
  name: string;
  vajraId: string;
  studentClass: string;
  score: number;
  maxScore: number;
  correct: number;
  total: number;
  timeSec: number;
  isMe: boolean;
  answers?: Record<string, string>;
}

function fmtTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function DailyFivePage() {
  const [loading, setLoading] = useState(true);
  const [dateIst, setDateIst] = useState("");
  const [questions, setQuestions] = useState<DailyQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [activeIdx, setActiveIdx] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [mySub, setMySub] = useState<DailyBoardEntry | null>(null);
  const [leaderboard, setLeaderboard] = useState<DailyBoardEntry[]>([]);
  const [error, setError] = useState<string | null>(null);

  const loadDaily = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/daily-5", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not load today's Daily 5.");
        return;
      }
      setDateIst(data.dateIst || "");
      setQuestions(Array.isArray(data.questions) ? data.questions : []);
      setCompleted(Boolean(data.completed));
      setMySub(data.mySubmission || null);
      if (data.mySubmission?.answers) {
        setAnswers(data.mySubmission.answers);
      }
      setLeaderboard(Array.isArray(data.leaderboard) ? data.leaderboard : []);
    } catch {
      setError("Network error while loading Daily 5.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadDaily();
  }, [loadDaily]);

  useEffect(() => {
    if (loading || completed || questions.length === 0) return;
    const t = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [loading, completed, questions.length]);

  const handleSubmit = async () => {
    if (submitting || completed) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/daily-5", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers, timeSec: elapsedSec }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Submission failed.");
        return;
      }
      setQuestions(Array.isArray(data.questions) ? data.questions : questions);
      setCompleted(true);
      setMySub(data.mySubmission || null);
      setLeaderboard(Array.isArray(data.leaderboard) ? data.leaderboard : []);
      playVajraChime(data.mySubmission?.correct >= 4 ? "badge" : "correct");
      if (typeof data.gemsAwarded === "number" && data.gemsAwarded > 0 && typeof data.newBalance === "number") {
        emitGemCredit({
          awarded: data.gemsAwarded,
          newBalance: data.newBalance,
          label: "Daily 5 Gauntlet Reward",
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const currentQ = questions[activeIdx];
  const answeredCount = Object.values(answers).filter((v) => v.trim().length > 0).length;

  return (
    <div className="mx-auto max-w-5xl px-3 py-4 sm:px-6 sm:py-6 space-y-5 vajra-page-enter">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href="/home" className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-400 hover:text-sky-300">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </Link>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/15 px-3 py-1 font-mono text-[11px] font-bold text-cyan-200">
            <Gem className="h-3.5 w-3.5 text-cyan-400" /> +25 Gems (+10 Perfect)
          </span>
          {!completed && !loading && (
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-[#0b1122] px-3 py-1 font-mono text-xs font-bold text-amber-300">
              <Clock className="h-3.5 w-3.5" /> {fmtTime(elapsedSec)}
            </span>
          )}
        </div>
      </div>

      {/* Hero Banner */}
      <div className="rounded-2xl border border-slate-800 bg-[#0b1122]/95 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300 mb-1.5">
            <Flame className="h-3 w-3" /> Global Daily Gauntlet {"\u00b7"} {dateIst || "Today IST"}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
            VAJRA Daily 5
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Every student across India gets the exact same 5 curated PCM PYQs today (+4 / -1). Beat your friends on score and speed!
          </p>
        </div>
        {mySub && (
          <div className="rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-2.5 text-right">
            <div className="text-[10px] font-bold uppercase text-emerald-300">Today&apos;s Score</div>
            <div className="font-mono text-2xl font-extrabold text-white">
              {mySub.score}/{mySub.maxScore}
            </div>
            <div className="text-[11px] text-slate-300">
              {mySub.correct}/{mySub.total} correct {"\u00b7"} {fmtTime(mySub.timeSec)}
            </div>
          </div>
        )}
      </div>

      {loading ? (
        <div className="flex items-center justify-center gap-2 rounded-2xl border border-slate-800 bg-[#0b1122] py-16 text-xs text-sky-300">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading today&apos;s shared 5 PYQs...
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-rose-500/35 bg-rose-500/10 p-6 text-center text-sm text-rose-200">
          {error}
        </div>
      ) : questions.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-8 text-center text-sm text-slate-400">
          Upload PYQs in Studio to unlock the Daily 5 Gauntlet!
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Question Workspace */}
          <div className="lg:col-span-8 space-y-4">
            {/* Question Number Pills */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-800 bg-[#0b1122] p-3">
              <div className="flex items-center gap-2">
                {questions.map((q, idx) => {
                  const ans = answers[q.id];
                  const correctVal = q.correct_answer?.value?.toUpperCase();
                  const isRight = completed && ans && correctVal && ans.toUpperCase() === correctVal;
                  const isWrong = completed && ans && correctVal && ans.toUpperCase() !== correctVal;
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        playVajraChime("click");
                        setActiveIdx(idx);
                      }}
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border font-mono text-xs font-extrabold transition ${
                        activeIdx === idx
                          ? "border-sky-400 bg-sky-500 text-slate-950 scale-105"
                          : isRight
                          ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                          : isWrong
                          ? "border-rose-400/50 bg-rose-500/20 text-rose-200"
                          : ans
                          ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-200"
                          : "border-slate-700 bg-[#070b17] text-slate-400 hover:text-white"
                      }`}
                    >
                      Q{idx + 1}
                    </button>
                  );
                })}
              </div>
              {!completed && (
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => void handleSubmit()}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-extrabold text-slate-950 hover:brightness-110 disabled:opacity-50"
                >
                  {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                  Submit ({answeredCount}/{questions.length})
                </button>
              )}
            </div>

            {/* Active Question Card */}
            {currentQ && (
              <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-4 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full border border-sky-400/35 bg-sky-500/15 px-2.5 py-0.5 font-bold text-sky-300">
                      {currentQ.subject}
                    </span>
                    <span className="rounded-full border border-slate-700 bg-[#070b17] px-2.5 py-0.5 text-slate-300">
                      {currentQ.chapter}
                    </span>
                    {currentQ.shift && (
                      <span className="text-[11px] text-slate-400 font-mono">{currentQ.shift}</span>
                    )}
                  </div>
                  <span className="uppercase font-mono text-[10px] font-bold text-amber-300">
                    {currentQ.difficulty}
                  </span>
                </div>

                <div className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  <KaTeXRenderer text={currentQ.question_latex} />
                </div>

                {currentQ.question_image_url && (
                  <DiagramImage src={currentQ.question_image_url} alt="Question diagram" />
                )}

                {currentQ.options.length > 0 ? (
                  <div className="grid grid-cols-1 gap-2.5">
                    {currentQ.options.map((opt) => {
                      const picked = (answers[currentQ.id] || "").toUpperCase() === opt.key.toUpperCase();
                      const correctKey = currentQ.correct_answer?.value?.toUpperCase();
                      const isCorrectOpt = completed && correctKey === opt.key.toUpperCase();
                      const isWrongPicked = completed && picked && correctKey && correctKey !== opt.key.toUpperCase();
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={completed}
                          onClick={() => {
                            playVajraChime("click");
                            setAnswers((prev) => ({ ...prev, [currentQ.id]: opt.key }));
                          }}
                          className={`flex items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${
                            isCorrectOpt
                              ? "border-emerald-400 bg-emerald-500/15 text-emerald-100"
                              : isWrongPicked
                              ? "border-rose-400 bg-rose-500/15 text-rose-100"
                              : picked
                              ? "border-sky-400 bg-sky-500/15 text-white"
                              : "border-slate-800 bg-[#070b17] text-slate-200 hover:border-slate-600"
                          }`}
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-black/40 font-mono text-xs font-bold">
                            {opt.key}
                          </span>
                          <span className="min-w-0 flex-1">
                            <KaTeXRenderer text={opt.text} />
                          </span>
                          {isCorrectOpt && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />}
                          {isWrongPicked && <XCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-400 font-semibold">Numerical Answer</label>
                    <input
                      type="text"
                      disabled={completed}
                      value={answers[currentQ.id] || ""}
                      onChange={(e) => setAnswers((prev) => ({ ...prev, [currentQ.id]: e.target.value }))}
                      placeholder="Enter numeric value..."
                      className="w-full rounded-xl border border-slate-700 bg-[#070b17] px-3.5 py-2.5 font-mono text-sm text-white outline-none focus:border-sky-400"
                    />
                  </div>
                )}

                {completed && currentQ.solution_latex && (
                  <div className="rounded-xl border border-sky-400/35 bg-sky-950/25 p-4 space-y-1.5 text-xs sm:text-sm text-slate-100">
                    <div className="font-bold text-sky-300 flex items-center gap-1.5">
                      <Sparkles className="h-4 w-4" />
                      Verified Solution (Answer:{" "}
                      {currentQ.correct_answer?.value ?? currentQ.correct_answer?.numeric ?? "--"})
                    </div>
                    <KaTeXRenderer text={currentQ.solution_latex} />
                  </div>
                )}

                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                  <button
                    type="button"
                    disabled={activeIdx === 0}
                    onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                    className="rounded-xl border border-slate-800 bg-[#070b17] px-3.5 py-2 text-xs font-semibold text-slate-300 hover:text-white disabled:opacity-40"
                  >
                    Previous
                  </button>
                  {activeIdx < questions.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setActiveIdx((i) => Math.min(questions.length - 1, i + 1))}
                      className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-bold text-slate-950"
                    >
                      Next Question
                    </button>
                  ) : !completed ? (
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => void handleSubmit()}
                      className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-extrabold text-slate-950"
                    >
                      Finish &amp; Claim +25 Gems
                    </button>
                  ) : (
                    <Link
                      href="/store"
                      className="rounded-xl bg-cyan-500 px-4 py-2 text-xs font-extrabold text-slate-950"
                    >
                      Spend Gems in Store
                    </Link>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Today's Live Daily 5 Leaderboard */}
          <div className="lg:col-span-4 rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-3 h-fit">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white flex items-center gap-1.5">
                <Trophy className="h-4 w-4 text-amber-400" /> Today&apos;s Gauntlet Board
              </h2>
              <span className="text-[11px] font-mono text-slate-400">{leaderboard.length} finished</span>
            </div>
            {leaderboard.length === 0 ? (
              <p className="rounded-xl border border-slate-800 bg-[#070b17] p-4 text-center text-xs text-slate-400">
                Be the first scholar on today&apos;s Daily 5 podium!
              </p>
            ) : (
              <div className="space-y-2 max-h-[460px] overflow-y-auto pr-1 virtus-scroll">
                {leaderboard.map((row, idx) => (
                  <div
                    key={row.userId}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${
                      row.isMe
                        ? "border-sky-400/50 bg-sky-500/15"
                        : "border-slate-800 bg-[#070b17]"
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-6 font-mono font-extrabold text-amber-300">#{idx + 1}</span>
                      <div className="min-w-0">
                        <div className="truncate font-bold text-white">
                          {row.name}
                          {row.isMe && (
                            <span className="ml-1 rounded bg-sky-500 px-1 py-0.5 text-[9px] font-extrabold text-slate-950">
                              YOU
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          {row.correct}/{row.total} right {"\u00b7"} {fmtTime(row.timeSec)}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-sm font-extrabold text-emerald-300 shrink-0">
                      {row.score}/{row.maxScore}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
