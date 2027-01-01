"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Flame, Swords, Trophy, Users } from "lucide-react";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { playVajraChime } from "@/lib/vajra/soundEngine";

interface BattleQ {
  id: string;
  subject: "Physics" | "Chemistry" | "Mathematics";
  question: string;
  options: [string, string, string, string];
  answer: number;
  trick: string;
}

const BATTLE_BANK: BattleQ[] = [
  { id: "b1", subject: "Mathematics", question: "If $\\vec{a}$ and $\\vec{b}$ are unit vectors with $|\\vec{a}+\\vec{b}| = 1$, find $|\\vec{a}-\\vec{b}|$.", options: ["$1$", "$\\sqrt{2}$", "$\\sqrt{3}$", "$2$"], answer: 2, trick: "$|\\vec{a}+\\vec{b}|^2 + |\\vec{a}-\\vec{b}|^2 = 2(|\\vec{a}|^2+|\\vec{b}|^2) = 4 \\implies |\\vec{a}-\\vec{b}| = \\sqrt{3}$." },
  { id: "b2", subject: "Physics", question: "A particle is projected at $45^\\circ$ with speed $u$. Ratio of maximum height $H$ to horizontal range $R$ is:", options: ["$1:2$", "$1:4$", "$1:1$", "$2:1$"], answer: 1, trick: "At $\\theta = 45^\\circ$, $R = 4H$, so $H/R = 1/4$." },
  { id: "b3", subject: "Chemistry", question: "Which species has bond order $2.5$ according to Molecular Orbital Theory?", options: ["$\\text{O}_2$", "$\\text{O}_2^+$", "$\\text{O}_2^{2-}$", "$\\text{N}_2$"], answer: 1, trick: "$\\text{O}_2^+$ has 15 electrons: $(10 - 5)/2 = 2.5$." },
  { id: "b4", subject: "Mathematics", question: "Value of $\\int_{-1}^{1} |x|\\,dx$ is:", options: ["$0$", "$1/2$", "$1$", "$2$"], answer: 2, trick: "Even function: $2\\int_0^1 x\\,dx = 2(1/2) = 1$." },
  { id: "b5", subject: "Physics", question: "Time period of a simple pendulum of length $L$ inside a lift accelerating upward with acceleration $a$ is:", options: ["$2\\pi\\sqrt{L/g}$", "$2\\pi\\sqrt{L/(g+a)}$", "$2\\pi\\sqrt{L/(g-a)}$", "$2\\pi\\sqrt{(g+a)/L}$"], answer: 1, trick: "Effective gravity is $g_{\\text{eff}} = g + a$." },
  { id: "b6", subject: "Chemistry", question: "pH of $0.001\\text{ M}$ $\\text{HCl}$ solution at $298\\text{ K}$ is:", options: ["$1$", "$2$", "$3$", "$4$"], answer: 2, trick: "$[\\text{H}^+] = 10^{-3}\\text{ M} \\implies \\text{pH} = -\\log_{10}(10^{-3}) = 3$." },
];

export default function PyqBattlesPage() {
  const [mode, setMode] = useState<"1v1" | "group">("1v1");
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [qIdx, setQIdx] = useState(0);
  const [userScore, setUserScore] = useState(0);
  const [rivalScore, setRivalScore] = useState(0);
  const [pickedOpt, setPickedOpt] = useState<number | null>(null);
  const [secLeft, setSecLeft] = useState(150);

  const deck = useMemo(() => BATTLE_BANK.slice(0, 5), []);
  const current = deck[qIdx];

  useEffect(() => {
    if (!started || finished) return;
    const t = setInterval(() => {
      setSecLeft((s) => {
        if (s <= 1) {
          setFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [started, finished]);

  const answerBattleQ = (optIdx: number) => {
    if (pickedOpt !== null || !current) return;
    setPickedOpt(optIdx);
    const right = optIdx === current.answer;
    if (right) {
      setUserScore((sc) => sc + 4);
      playVajraChime("correct");
    } else {
      setUserScore((sc) => sc - 1);
      playVajraChime("wrong");
    }
    // Simulated pace benchmark rival (+4 on ~70% of questions)
    if ((qIdx + (mode === "group" ? 1 : 0)) % 3 !== 0) {
      setRivalScore((rs) => rs + 4);
    }
  };

  const nextBattleQ = () => {
    setPickedOpt(null);
    if (qIdx + 1 >= deck.length) {
      setFinished(true);
      playVajraChime("badge");
    } else {
      setQIdx((i) => i + 1);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 space-y-5 vajra-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href="/connect" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-sky-300">
          <ArrowLeft className="h-4 w-4" /> Back to Connect
        </Link>
        <span className="rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 font-mono text-xs font-bold text-amber-300">
          {Math.floor(secLeft / 60)}:{String(secLeft % 60).padStart(2, "0")}
        </span>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0b1122]/95 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300">
            <Swords className="h-4 w-4" /> Live Timed PYQ Arena
          </div>
          <h1 className="text-2xl font-bold text-white mt-0.5">1v1 &amp; Group PYQ Battles</h1>
          <p className="text-xs text-slate-400 mt-1">5 rapid PCM questions · +4 / -1 scoring · Beat the target rank pace.</p>
        </div>
        {!started && (
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => setMode("1v1")} className={`rounded-xl px-3 py-2 text-xs font-bold ${mode === "1v1" ? "bg-sky-500 text-slate-950" : "bg-slate-800 text-slate-300"}`}>1v1 Duel</button>
            <button type="button" onClick={() => setMode("group")} className={`rounded-xl px-3 py-2 text-xs font-bold ${mode === "group" ? "bg-indigo-500 text-white" : "bg-slate-800 text-slate-300"}`}><Users className="inline h-3.5 w-3.5 mr-1" />Group Squad</button>
            <button type="button" onClick={() => { setStarted(true); setFinished(false); setQIdx(0); setUserScore(0); setRivalScore(0); setPickedOpt(null); setSecLeft(150); }} className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950">Start Battle</button>
          </div>
        )}
      </div>

      {/* Live Scoreboard */}
      <div className="grid grid-cols-2 gap-3 text-center">
        <div className="rounded-xl border border-sky-400/35 bg-sky-500/10 p-3.5">
          <div className="text-xs font-bold text-sky-300">Your Score</div>
          <div className="font-mono text-2xl font-extrabold text-white mt-0.5">{userScore} / 20</div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-[#0b1122] p-3.5">
          <div className="text-xs font-bold text-slate-400">{mode === "1v1" ? "Peer Benchmark" : "Squad Avg Pace"}</div>
          <div className="font-mono text-2xl font-extrabold text-amber-300 mt-0.5">{rivalScore} / 20</div>
        </div>
      </div>

      {started && !finished && current && (
        <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-5 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="rounded-md bg-sky-500/15 px-2.5 py-0.5 font-bold text-sky-300">Q{qIdx + 1} / {deck.length} · {current.subject}</span>
            <span className="text-slate-400">+4 / -1</span>
          </div>
          <div className="text-base font-semibold text-white"><KaTeXRenderer text={current.question} /></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {current.options.map((opt, oi) => {
              let cls = "border-slate-800 bg-[#070b17] text-slate-200 hover:border-sky-400/50";
              if (pickedOpt !== null) {
                if (oi === current.answer) cls = "border-emerald-400 bg-emerald-500/15 text-emerald-200 font-bold";
                else if (oi === pickedOpt) cls = "border-rose-400 bg-rose-500/15 text-rose-200";
              }
              return (
                <button key={opt} type="button" onClick={() => answerBattleQ(oi)} className={`flex items-center gap-2.5 rounded-xl border p-3 text-left text-xs sm:text-sm ${cls}`}>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-slate-800 font-mono text-xs font-bold">{String.fromCharCode(65 + oi)}</span>
                  <KaTeXRenderer text={opt} />
                </button>
              );
            })}
          </div>
          {pickedOpt !== null && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#070b17] p-3 text-xs">
              <div className="text-slate-300"><strong className="text-amber-300">30s Trick: </strong><KaTeXRenderer text={current.trick} /></div>
              <button type="button" onClick={nextBattleQ} className="rounded-xl bg-sky-500 px-4 py-2 font-bold text-slate-950">
                {qIdx + 1 >= deck.length ? "Finish Battle" : "Next Q →"}
              </button>
            </div>
          )}
        </div>
      )}

      {finished && (
        <div className="rounded-2xl border border-emerald-400/40 bg-[#0b1122] p-6 text-center space-y-3">
          <Trophy className="mx-auto h-9 w-9 text-amber-400" />
          <h2 className="text-xl font-bold text-white">{userScore >= rivalScore ? "Battle Won!" : "Strong Push — Keep Grinding!"}</h2>
          <p className="text-xs text-slate-400">Final Score: <strong className="text-white">{userScore}</strong> vs Benchmark <strong className="text-amber-300">{rivalScore}</strong></p>
          <button type="button" onClick={() => { setStarted(false); setFinished(false); }} className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-bold text-slate-950">
            <CheckCircle2 className="h-4 w-4" /> Play Another Battle
          </button>
        </div>
      )}
    </div>
  );
}
