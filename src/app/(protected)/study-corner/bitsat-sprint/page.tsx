"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock, Flame, RefreshCw, Sparkles, Trophy, Zap } from "lucide-react";
import { playVajraChime } from "@/lib/vajra/soundEngine";

interface BitsatQ {
  id: number;
  section: "English Proficiency" | "Logical Reasoning";
  prompt: string;
  options: [string, string, string, string];
  answer: number;
  explanation: string;
}

const BITSAT_BANK: BitsatQ[] = [
  { id: 1, section: "English Proficiency", prompt: "Choose the word closest in meaning to EPHEMERAL:", options: ["Permanent", "Short-lived", "Resilient", "Opaque"], answer: 1, explanation: "Ephemeral means lasting for a very short time." },
  { id: 2, section: "English Proficiency", prompt: "Identify the grammatically correct sentence:", options: ["Neither the coach nor the players was ready.", "Neither the coach nor the players were ready.", "Neither the coach or the players were ready.", "Neither the coach nor the players is ready."], answer: 1, explanation: "With neither...nor, the verb agrees with the nearer subject (players -> plural were)." },
  { id: 3, section: "English Proficiency", prompt: "Choose the antonym of LOQUACIOUS:", options: ["Talkative", "Reticent", "Garrulous", "Articulate"], answer: 1, explanation: "Loquacious means very talkative; reticent means reserved or inclined to stay silent." },
  { id: 4, section: "English Proficiency", prompt: "Fill in the blank: The new policy had a profound _______ on student attendance.", options: ["affect", "effect", "infect", "defect"], answer: 1, explanation: "Effect is the noun meaning result or impact; affect is primarily a verb." },
  { id: 5, section: "English Proficiency", prompt: "Choose the meaning of the idiom: To burn the midnight oil", options: ["To waste resources", "To work or study late into the night", "To start an argument", "To abandon a task early"], answer: 1, explanation: "Burning the midnight oil means studying or working diligently late at night." },
  { id: 6, section: "English Proficiency", prompt: "Choose the word closest in meaning to PRAGMATIC:", options: ["Idealistic", "Practical and realistic", "Reckless", "Ambiguous"], answer: 1, explanation: "Pragmatic means dealing with things sensibly and realistically." },
  { id: 7, section: "English Proficiency", prompt: "Select the correctly spelled word:", options: ["Accomodation", "Acommodation", "Accommodation", "Acomodation"], answer: 2, explanation: "Accommodation has double c and double m." },
  { id: 8, section: "English Proficiency", prompt: "Choose the correct passive voice: The committee approved the proposal.", options: ["The proposal is approved by the committee.", "The proposal was approved by the committee.", "The proposal has been approved.", "The proposal had approved by the committee."], answer: 1, explanation: "Simple past active (approved) converts to was/were + past participle." },
  { id: 9, section: "Logical Reasoning", prompt: "Find the next number in the series: 2, 6, 12, 20, 30, ___", options: ["40", "42", "44", "38"], answer: 1, explanation: "Pattern is n(n+1): 1x2, 2x3, 3x4, 4x5, 5x6 -> 6x7 = 42." },
  { id: 10, section: "Logical Reasoning", prompt: "If VAJRA is coded as WBKSB, how is BITSAT coded?", options: ["CJUTBU", "CJTUBU", "CJUTBV", "BJTUBU"], answer: 0, explanation: "Each letter shifts +1 alphabetically: B->C, I->J, T->U, S->T, A->B, T->U => CJUTBU." },
  { id: 11, section: "Logical Reasoning", prompt: "Statements: All engineers are logical. Some poets are engineers. Conclusion I: Some poets are logical. Conclusion II: All logical people are poets.", options: ["Only Conclusion I follows", "Only Conclusion II follows", "Both I & II follow", "Neither follows"], answer: 0, explanation: "Since some poets lie inside engineers and all engineers lie inside logical, some poets must be logical (I follows; II does not)." },
  { id: 12, section: "Logical Reasoning", prompt: "A man walks 6 km North, turns right and walks 8 km East. What is his shortest distance from the starting point?", options: ["14 km", "12 km", "10 km", "9 km"], answer: 2, explanation: "By Pythagoras theorem: sqrt(6^2 + 8^2) = sqrt(100) = 10 km." },
  { id: 13, section: "Logical Reasoning", prompt: "Analogy - Barometer : Pressure :: Anemometer : _____", options: ["Humidity", "Wind Speed", "Temperature", "Earthquake"], answer: 1, explanation: "A barometer measures atmospheric pressure; an anemometer measures wind speed." },
  { id: 14, section: "Logical Reasoning", prompt: "Find the odd one out: 27, 64, 125, 196, 216", options: ["27", "64", "196", "216"], answer: 2, explanation: "27=3^3, 64=4^3, 125=5^3, 216=6^3 are perfect cubes; 196=14^2 is only a square." },
  { id: 15, section: "Logical Reasoning", prompt: "What is the acute angle between the hour and minute hands of a clock at 3:30?", options: ["90 deg", "75 deg", "60 deg", "82.5 deg"], answer: 1, explanation: "|30H - 5.5M| = |30(3) - 5.5(30)| = |90 - 165| = 75 degrees." },
  { id: 16, section: "Logical Reasoning", prompt: "Pointing to a photograph, Rohan says, He is the son of the only daughter of my grandfather. How is the boy related to Rohan?", options: ["Uncle", "Brother (or Rohan himself)", "Nephew", "Father"], answer: 1, explanation: "Only daughter of grandfather is Rohan's mother; her son is Rohan's brother (or Rohan himself)." },
];

const STREAK_KEY = "vajra_bitsat_sprint_streak_v1";

export default function BitsatDailySprintPage() {
  const [seedOffset, setSeedOffset] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(8 * 60);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STREAK_KEY) || "{}");
      if (typeof saved.streak === "number") setStreak(saved.streak);
    } catch {}
  }, []);

  const questions = useMemo(() => {
    const daySeed = Math.floor(Date.now() / 86_400_000) + seedOffset;
    const eng = BITSAT_BANK.filter((q) => q.section === "English Proficiency");
    const lr = BITSAT_BANK.filter((q) => q.section === "Logical Reasoning");
    const pickFive = (arr: BitsatQ[]) => {
      const out: BitsatQ[] = [];
      for (let i = 0; i < 5; i++) out.push(arr[(daySeed + i * 3) % arr.length]);
      return Array.from(new Map(out.map((x) => [x.id, x])).values()).slice(0, 5);
    };
    return [...pickFive(eng), ...pickFive(lr)];
  }, [seedOffset]);

  useEffect(() => {
    if (submitted) return;
    const t = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setSubmitted(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [submitted]);

  const handleSubmit = () => {
    setSubmitted(true);
    playVajraChime("badge");
    try {
      const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
      const prev = JSON.parse(localStorage.getItem(STREAK_KEY) || "{}");
      if (prev.lastDate !== today) {
        const nextStreak = (prev.streak || 0) + 1;
        setStreak(nextStreak);
        localStorage.setItem(STREAK_KEY, JSON.stringify({ streak: nextStreak, lastDate: today }));
      }
    } catch {}
  };

  const scoreSummary = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    for (const q of questions) {
      if (answers[q.id] === undefined) continue;
      if (answers[q.id] === q.answer) correct++;
      else wrong++;
    }
    const marks = correct * 3 - wrong;
    return { correct, wrong, marks, maxMarks: questions.length * 3 };
  }, [questions, answers]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6 space-y-5 vajra-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href="/study-corner" className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-sky-300">
          <ArrowLeft className="h-4 w-4" /> Back to Study Corner
        </Link>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-300">
            <Flame className="h-3.5 w-3.5" /> Streak: {streak}d
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-sky-400/35 bg-sky-500/15 px-3 py-1 font-mono text-xs font-bold text-sky-300">
            <Clock className="h-3.5 w-3.5" /> {mins}:{secs}
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0b1122]/95 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-emerald-300">
            <Zap className="h-3.5 w-3.5" /> BITSAT +3 / -1 Daily Micro-Sprint
          </div>
          <h1 className="text-2xl font-bold text-white mt-0.5">English Proficiency &amp; Logical Reasoning</h1>
          <p className="text-xs text-slate-400 mt-1">10 high-speed questions · 8 minutes · Build effortless accuracy in BITSAT Part III.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSeedOffset((n) => n + 1);
            setAnswers({});
            setSubmitted(false);
            setSecondsLeft(8 * 60);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#070b17] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400/50"
        >
          <RefreshCw className="h-3.5 w-3.5" /> Fresh 10-Q Set
        </button>
      </div>

      {submitted && (
        <div className="rounded-2xl border border-emerald-400/40 bg-emerald-500/10 p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Trophy className="h-8 w-8 text-amber-400" />
            <div>
              <div className="text-lg font-bold text-white">
                Sprint Score: {scoreSummary.marks} / {scoreSummary.maxMarks}
              </div>
              <div className="text-xs text-emerald-200">
                {scoreSummary.correct} Correct · {scoreSummary.wrong} Wrong · Review explanations below
              </div>
            </div>
          </div>
          <Sparkles className="h-5 w-5 text-emerald-300" />
        </div>
      )}

      <div className="space-y-4">
        {questions.map((q, idx) => {
          const picked = answers[q.id];
          return (
            <article key={q.id} className="rounded-2xl border border-slate-800 bg-[#0b1122]/90 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className={`rounded-md px-2 py-0.5 font-bold ${q.section === "English Proficiency" ? "bg-sky-500/15 text-sky-300" : "bg-indigo-500/15 text-indigo-300"}`}>
                  Q{idx + 1} · {q.section}
                </span>
                <span className="text-slate-400">+3 / -1</span>
              </div>
              <p className="text-sm font-semibold text-white">{q.prompt}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, oi) => {
                  let cls = "border-slate-800 bg-[#070b17] text-slate-200 hover:border-sky-400/50";
                  if (!submitted && picked === oi) cls = "border-sky-400 bg-sky-500/15 text-white font-semibold";
                  else if (submitted && oi === q.answer) cls = "border-emerald-400 bg-emerald-500/15 text-emerald-200 font-semibold";
                  else if (submitted && picked === oi && oi !== q.answer) cls = "border-rose-400 bg-rose-500/15 text-rose-200";
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => {
                        setAnswers((p) => ({ ...p, [q.id]: oi }));
                        playVajraChime("click");
                      }}
                      className={`flex items-center gap-2 rounded-xl border p-2.5 text-left text-xs transition ${cls}`}
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-slate-800 font-mono text-[11px] font-bold">
                        {String.fromCharCode(65 + oi)}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3 text-xs text-slate-300">
                  <strong className="text-emerald-300">Explanation: </strong>
                  {q.explanation}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {!submitted && (
        <button type="button" onClick={handleSubmit} className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 py-3.5 text-sm font-bold text-slate-950 shadow-xl hover:brightness-110">
          <CheckCircle2 className="h-4 w-4" /> Submit BITSAT Sprint ({Object.keys(answers).length}/{questions.length} Answered)
        </button>
      )}
    </div>
  );
}
