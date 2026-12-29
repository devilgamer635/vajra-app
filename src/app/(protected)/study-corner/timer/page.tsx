// ===== [SECTION: APP / protected / study-corner / timer / page] =====
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Play,
  Pause,
  RotateCcw,
  Maximize2,
  Minimize2,
  Timer as TimerIcon,
  Coffee,
  Watch,
  Flame,
} from "lucide-react";
import { loadSocialState, saveSocialState } from "@/lib/vajra/socialStorage";

type TimerMode = "focus" | "break" | "stopwatch";

const FOCUS_PRESETS = [
  { label: "25m Pomodoro", mins: 25 },
  { label: "50m Deep Block", mins: 50 },
  { label: "90m Subject Sprint", mins: 90 },
  { label: "180m Full Exam", mins: 180 },
];

const BREAK_PRESETS = [
  { label: "5m Short Break", mins: 5 },
  { label: "15m Recharge", mins: 15 },
];

export default function DedicatedTimerPage() {
  const [mode, setMode] = useState<TimerMode>("focus");
  const [targetSeconds, setTargetSeconds] = useState(25 * 60);
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [sessionsDone, setSessionsDone] = useState(0);
  const [zenMode, setZenMode] = useState(false);

  const logFocusedMinutes = (mins: number) => {
    if (mins <= 0) return;
    const prefs = loadSocialState("Student", "VIRTUS");
    saveSocialState({
      ...prefs,
      extraFocusMinutes: (prefs.extraFocusMinutes ?? 0) + mins,
    });
  };

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((prev) => {
        if (mode === "stopwatch") return prev + 1;
        if (prev <= 1) {
          setRunning(false);
          if (mode === "focus") {
            setSessionsDone((s) => s + 1);
            logFocusedMinutes(Math.round(targetSeconds / 60));
          }
          return targetSeconds;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, mode, targetSeconds]);

  const switchMode = (nextMode: TimerMode) => {
    setRunning(false);
    setMode(nextMode);
    if (nextMode === "focus") {
      setTargetSeconds(25 * 60);
      setSeconds(25 * 60);
    } else if (nextMode === "break") {
      setTargetSeconds(5 * 60);
      setSeconds(5 * 60);
    } else {
      setTargetSeconds(0);
      setSeconds(0);
    }
  };

  const selectPreset = (mins: number) => {
    setRunning(false);
    setTargetSeconds(mins * 60);
    setSeconds(mins * 60);
  };

  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  const formatted =
    hrs > 0
      ? String(hrs).padStart(2, "0") + ":" + String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0")
      : String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");

  const progressRatio =
    mode === "stopwatch"
      ? (seconds % 60) / 60
      : targetSeconds > 0
      ? Math.max(0, Math.min(1, seconds / targetSeconds))
      : 0;

  const radius = 112;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progressRatio);
  const ringColor = mode === "focus" ? "#38BDF8" : mode === "break" ? "#34D399" : "#A78BFA";

  return (
    <div
      className={
        zenMode
          ? "fixed inset-0 z-50 flex flex-col justify-between bg-[#050810] p-4 sm:p-8 overflow-y-auto"
          : "mx-auto max-w-4xl space-y-6 pb-14 pt-1"
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/study-corner"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-sky-400/40 hover:text-white transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Corner
        </Link>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-xs font-semibold text-amber-300">
            <Flame className="h-3.5 w-3.5" /> {sessionsDone} Sessions
          </span>
          <button
            type="button"
            onClick={() => setZenMode((z) => !z)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] px-3 py-1.5 text-xs font-medium text-slate-300 hover:text-white transition"
          >
            {zenMode ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{zenMode ? "Exit Distraction-Free" : "Distraction-Free"}</span>
          </button>
        </div>
      </div>

      <div className="my-auto rounded-3xl border border-slate-800 bg-[#0D1424] p-5 sm:p-8 flex flex-col items-center text-center space-y-6 shadow-2xl">
        <div className="flex flex-wrap justify-center gap-2 rounded-2xl border border-slate-800 bg-slate-950 p-1.5">
          <button
            type="button"
            onClick={() => switchMode("focus")}
            className={
              mode === "focus"
                ? "inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950"
                : "inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs text-slate-400 hover:text-white"
            }
          >
            <TimerIcon className="h-3.5 w-3.5" /> Focus Timer
          </button>
          <button
            type="button"
            onClick={() => switchMode("break")}
            className={
              mode === "break"
                ? "inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950"
                : "inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs text-slate-400 hover:text-white"
            }
          >
            <Coffee className="h-3.5 w-3.5" /> Break
          </button>
          <button
            type="button"
            onClick={() => switchMode("stopwatch")}
            className={
              mode === "stopwatch"
                ? "inline-flex items-center gap-1.5 rounded-xl bg-violet-500 px-4 py-2 text-xs font-semibold text-slate-950"
                : "inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs text-slate-400 hover:text-white"
            }
          >
            <Watch className="h-3.5 w-3.5" /> Stopwatch
          </button>
        </div>

        {mode !== "stopwatch" && (
          <div className="flex flex-wrap justify-center gap-2">
            {(mode === "focus" ? FOCUS_PRESETS : BREAK_PRESETS).map((p) => (
              <button
                key={p.mins}
                type="button"
                onClick={() => selectPreset(p.mins)}
                className={
                  targetSeconds === p.mins * 60
                    ? "rounded-full border border-sky-400/50 bg-sky-500/15 px-3.5 py-1 text-xs font-semibold text-sky-200"
                    : "rounded-full border border-slate-800 bg-slate-950 px-3.5 py-1 text-xs text-slate-400 hover:text-white"
                }
              >
                {p.label}
              </button>
            ))}
          </div>
        )}

        <div className="relative flex items-center justify-center w-60 h-60 sm:w-64 sm:h-64">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 256 256">
            <circle cx="128" cy="128" r={radius} stroke="#1E293B" strokeWidth="10" fill="none" />
            <circle
              cx="128"
              cy="128"
              r={radius}
              stroke={ringColor}
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-500 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[11px] uppercase tracking-widest text-slate-400">
              {mode === "focus" ? "Deep Focus" : mode === "break" ? "Recovery" : "Elapsed"}
            </span>
            <span className="mt-1 font-mono text-4xl sm:text-5xl font-bold tracking-wider text-white">
              {formatted}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-2 rounded-2xl bg-sky-500 px-7 py-3 text-sm font-bold text-slate-950 hover:bg-sky-400 transition active:scale-95"
          >
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? "Pause" : "Start"}
          </button>

          <button
            type="button"
            onClick={() => {
              if (mode === "stopwatch" && seconds >= 60) {
                logFocusedMinutes(Math.floor(seconds / 60));
              }
              setRunning(false);
              setSeconds(mode === "stopwatch" ? 0 : targetSeconds);
            }}
            className="inline-flex items-center gap-1.5 rounded-2xl border border-slate-800 bg-slate-950 px-5 py-3 text-sm font-semibold text-slate-300 hover:text-white transition"
          >
            <RotateCcw className="h-4 w-4" /> Reset
          </button>
        </div>
      </div>
    </div>
  );
}
// ===== [END SECTION] =====


