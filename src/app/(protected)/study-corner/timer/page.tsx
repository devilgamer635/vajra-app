"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flame,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Target,
  Volume2,
  VolumeX,
} from "lucide-react";
import { PlanConquerNav } from "@/components/plan-conquer/PlanNav";
import {
  loadFocusSessions,
  loadPlanTasks,
  logFocusSession,
  togglePlanTaskCompleted,
} from "@/lib/plan-conquer/client";
import type { FocusSessionRecord, PlanStudyTask } from "@/lib/plan-conquer/types";
import { fetchAllChapters, triggerCelebration } from "@/lib/study-vault/client";
import type { StudyChapter } from "@/lib/study-vault/types";

type ThemeKey = "minimal_zen" | "aurora_flow" | "sunrise_focus" | "deep_focus";
type TimerPhase = "focus" | "break";

interface StudioTheme {
  key: ThemeKey;
  name: string;
  tagline: string;
  stageBg: string;
  orbA: string;
  orbB: string;
  ringStroke: string;
  ringTrack: string;
  accentBtn: string;
  textPrimary: string;
  textSecondary: string;
  chipClass: string;
  swatch: string;
}

const STUDIO_THEMES: Record<ThemeKey, StudioTheme> = {
  minimal_zen: {
    key: "minimal_zen",
    name: "Minimal Zen",
    tagline: "Crisp obsidian calm",
    stageBg: "from-[#090f1d] via-[#0b1324] to-[#111c36] border-slate-800",
    orbA: "bg-sky-500/20",
    orbB: "bg-indigo-500/20",
    ringStroke: "#38bdf8",
    ringTrack: "#1e293b",
    accentBtn: "bg-cyan-500 hover:bg-cyan-400 text-white",
    textPrimary: "text-white",
    textSecondary: "text-slate-300",
    chipClass: "border-white/10 bg-[#070b14]/80 text-slate-200",
    swatch: "from-slate-800 to-sky-500",
  },
  aurora_flow: {
    key: "aurora_flow",
    name: "Aurora Flow",
    tagline: "Teal & violet night",
    stageBg: "from-[#07161b] via-[#0b1628] to-[#16102d] border-cyan-500/30",
    orbA: "bg-teal-500/20",
    orbB: "bg-violet-500/25",
    ringStroke: "#2dd4bf",
    ringTrack: "#164e63",
    accentBtn: "bg-teal-400 hover:bg-teal-300 text-white",
    textPrimary: "text-white",
    textSecondary: "text-teal-200/80",
    chipClass: "border-teal-400/25 bg-[#070b14]/80 text-teal-200",
    swatch: "from-emerald-600 via-cyan-500 to-violet-600",
  },
  sunrise_focus: {
    key: "sunrise_focus",
    name: "Amber Dusk",
    tagline: "Warm ember energy",
    stageBg: "from-[#1a1008] via-[#1b1116] to-[#1f0f1c] border-amber-500/30",
    orbA: "bg-amber-500/20",
    orbB: "bg-rose-500/20",
    ringStroke: "#fb923c",
    ringTrack: "#431407",
    accentBtn: "bg-amber-500 hover:bg-amber-400 text-white",
    textPrimary: "text-white",
    textSecondary: "text-amber-200/80",
    chipClass: "border-amber-400/25 bg-[#070b14]/80 text-amber-200",
    swatch: "from-amber-500 via-orange-500 to-rose-600",
  },
  deep_focus: {
    key: "deep_focus",
    name: "Deep Cobalt",
    tagline: "Midnight concentration",
    stageBg: "from-[#080d24] via-[#0c1638] to-[#081b33] border-indigo-500/35",
    orbA: "bg-indigo-500/25",
    orbB: "bg-blue-500/25",
    ringStroke: "#60a5fa",
    ringTrack: "#1e1b4b",
    accentBtn: "bg-indigo-500 hover:bg-indigo-400 text-white",
    textPrimary: "text-white",
    textSecondary: "text-indigo-200/80",
    chipClass: "border-indigo-400/30 bg-[#070b14]/80 text-indigo-200",
    swatch: "from-indigo-600 via-blue-600 to-sky-500",
  },
};

const PRESETS = [
  { id: "25-5", label: "25 / 5", desc: "Classic Pomodoro", focus: 25, brk: 5 },
  { id: "50-10", label: "50 / 10", desc: "Deep JEE Sprint", focus: 50, brk: 10 },
  { id: "90-20", label: "90 / 20", desc: "Ultradian Flow", focus: 90, brk: 20 },
  { id: "custom", label: "Custom", desc: "Your exact split", focus: 40, brk: 8 },
] as const;

function playGentleChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const start = ctx.currentTime + i * 0.14;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.6);
    });
  } catch {
    // ignore audio block
  }
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function FocusStudioContent() {
  const searchParams = useSearchParams();
  const initialChapter = searchParams.get("chapter") ?? "";
  const initialTaskId = searchParams.get("taskId") ?? "";

  const [themeKey, setThemeKey] = useState<ThemeKey>("minimal_zen");
  const [presetId, setPresetId] = useState<string>("25-5");
  const [focusMins, setFocusMins] = useState<number>(25);
  const [breakMins, setBreakMins] = useState<number>(5);
  const [phase, setPhase] = useState<TimerPhase>("focus");
  const [secondsLeft, setSecondsLeft] = useState<number>(25 * 60);
  const [running, setRunning] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [zenFullscreen, setZenFullscreen] = useState<boolean>(false);

  const [chapters, setChapters] = useState<StudyChapter[]>([]);
  const [tasks, setTasks] = useState<PlanStudyTask[]>([]);
  const [sessions, setSessions] = useState<FocusSessionRecord[]>([]);
  const [selectedChapterSlug, setSelectedChapterSlug] = useState<string>(initialChapter);
  const [selectedTaskId, setSelectedTaskId] = useState<string>(initialTaskId);
  const [statusNote, setStatusNote] = useState<string | null>(null);

  const completingRef = useRef(false);

  useEffect(() => {
    let active = true;
    (async () => {
      const [chs, tks, sess] = await Promise.all([
        fetchAllChapters(),
        loadPlanTasks(),
        loadFocusSessions(),
      ]);
      if (!active) return;
      setChapters(chs);
      setTasks(tks.filter((t) => !t.completed));
      setSessions(sess);
      if (initialTaskId) {
        const matched = tks.find((t) => t.id === initialTaskId);
        if (matched?.chapter_slug && !initialChapter) {
          setSelectedChapterSlug(matched.chapter_slug);
        }
      }
    })();
    return () => {
      active = false;
    };
  }, [initialChapter, initialTaskId]);

  const chapterMap = useMemo(() => {
    const m = new Map<string, StudyChapter>();
    for (const c of chapters) m.set(c.slug, c);
    return m;
  }, [chapters]);

  const selectedTask = useMemo(
    () => tasks.find((t) => t.id === selectedTaskId) ?? null,
    [tasks, selectedTaskId]
  );

  const activeChapterSlug = selectedChapterSlug || selectedTask?.chapter_slug || "";
  const activeChapter = activeChapterSlug ? chapterMap.get(activeChapterSlug) ?? null : null;

  const creditSession = useCallback(
    async (minutesCompleted: number) => {
      if (minutesCompleted < 1) return;
      const saved = await logFocusSession({
        chapterSlug: activeChapterSlug || null,
        taskId: selectedTaskId || null,
        durationMinutes: minutesCompleted,
        theme: themeKey,
      });
      setSessions((prev) => [saved, ...prev]);
      const targetLabel = activeChapter?.title || selectedTask?.title || "Deep Focus";
      setStatusNote(
        `Credited +${minutesCompleted} focused min${minutesCompleted > 1 ? "s" : ""} to ${targetLabel} in Plan & Conquer.`
      );
      triggerCelebration({
        title: `Focus Block Complete (+${minutesCompleted}m)`,
        subtitle: `Logged to ${targetLabel}`,
        type: "milestone",
        gems: Math.max(5, Math.min(25, Math.round(minutesCompleted / 5) * 3)),
      });
    },
    [activeChapterSlug, selectedTaskId, themeKey, activeChapter?.title, selectedTask?.title]
  );

  const handlePhaseComplete = useCallback(async () => {
    if (completingRef.current) return;
    completingRef.current = true;
    setRunning(false);
    if (soundEnabled) playGentleChime();

    if (phase === "focus") {
      await creditSession(focusMins);
      setPhase("break");
      setSecondsLeft(breakMins * 60);
    } else {
      setStatusNote("Break finished! Ready for your next focused block.");
      setPhase("focus");
      setSecondsLeft(focusMins * 60);
    }
    setTimeout(() => {
      completingRef.current = false;
    }, 500);
  }, [phase, focusMins, breakMins, soundEnabled, creditSession]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          void handlePhaseComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, handlePhaseComplete]);

  const applyPreset = (id: string, f: number, b: number) => {
    setRunning(false);
    setPresetId(id);
    setFocusMins(f);
    setBreakMins(b);
    setPhase("focus");
    setSecondsLeft(f * 60);
  };

  const resetTimer = () => {
    setRunning(false);
    setSecondsLeft((phase === "focus" ? focusMins : breakMins) * 60);
  };

  const handleLogElapsedNow = async () => {
    if (phase !== "focus") return;
    const totalSec = focusMins * 60;
    const elapsedMins = Math.floor((totalSec - secondsLeft) / 60);
    if (elapsedMins < 1) {
      setStatusNote("Focus at least 1 full minute before logging a partial session.");
      return;
    }
    setRunning(false);
    await creditSession(elapsedMins);
    setSecondsLeft(focusMins * 60);
  };

  const handleCompleteLinkedTask = async () => {
    if (!selectedTask) return;
    await togglePlanTaskCompleted(selectedTask, true);
    setTasks((prev) => prev.filter((t) => t.id !== selectedTask.id));
    setSelectedTaskId("");
    setStatusNote(`Marked "${selectedTask.title}" complete & synced to Syllabus Tracker!`);
  };

  const theme = STUDIO_THEMES[themeKey];
  const totalPhaseSeconds = Math.max(1, (phase === "focus" ? focusMins : breakMins) * 60);
  const progressRatio = Math.min(1, Math.max(0, (totalPhaseSeconds - secondsLeft) / totalPhaseSeconds));
  const ringRadius = 112;
  const circumference = 2 * Math.PI * ringRadius;
  const dashOffset = circumference * (1 - progressRatio);

  const todayTotalMins = useMemo(() => {
    const todayPrefix = new Date().toISOString().slice(0, 10);
    return sessions
      .filter((s) => s.completed_at.startsWith(todayPrefix))
      .reduce((acc, s) => acc + s.duration_minutes, 0);
  }, [sessions]);

  const allTimeMins = useMemo(
    () => sessions.reduce((acc, s) => acc + s.duration_minutes, 0),
    [sessions]
  );

  return (
    <div className={zenFullscreen ? "mx-auto max-w-4xl px-4 py-6 space-y-5" : "mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6"}>
      {!zenFullscreen && (
        <>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <Link
                href="/study-corner/plan-and-conquer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
              >
                <ArrowLeft className="h-3.5 w-3.5" /> Back to Plan & Conquer</Link>
              <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Focus &amp; Pomodoro Studio
              </h1>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-300">
                Immersive focus environment directly linked to your Plan &amp; Conquer chapters and scheduled tasks.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="rounded-xl border border-indigo-400/30 bg-indigo-500/15 px-3 py-1.5 text-xs font-bold text-indigo-300">
                Today: {todayTotalMins}m
              </div>
              <div className="rounded-xl border border-slate-800 bg-[#0b1324] px-3 py-1.5 text-xs font-semibold text-slate-200">
                Total: {Math.round((allTimeMins / 60) * 10) / 10}h
              </div>
            </div>
          </div>

          <PlanConquerNav />
        </>
      )}

      {statusNote && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-3 text-xs font-semibold text-emerald-200">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            {statusNote}
          </span>
          <button
            type="button"
            onClick={() => setStatusNote(null)}
            className="text-emerald-300 hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className={zenFullscreen ? "space-y-5" : "grid gap-6 lg:grid-cols-12"}>
        {/* Ambient Studio Stage */}
        <div
          className={`${
            zenFullscreen ? "" : "lg:col-span-7"
          } relative overflow-hidden rounded-3xl border bg-gradient-to-br p-6 sm:p-8 shadow-sm transition-all duration-700 ${
            theme.stageBg
          }`}
        >
          {/* Animated Ambient Gradient Orbs */}
          <div
            className={`pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full blur-3xl transition-all duration-1000 ${
              theme.orbA
            } ${running ? "animate-pulse scale-110" : "opacity-70"}`}
          />
          <div
            className={`pointer-events-none absolute -bottom-20 -right-16 h-72 w-72 rounded-full blur-3xl transition-all duration-1000 ${
              theme.orbB
            } ${running ? "animate-pulse scale-110" : "opacity-70"}`}
          />

          <div className="relative z-10 flex flex-col items-center space-y-6">
            {/* Top Controls */}
            <div className="flex w-full items-center justify-between gap-2">
              <div className="inline-flex rounded-xl border border-white/10 bg-[#070b14]/80 p-1 backdrop-blur">
                {(["focus", "break"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setRunning(false);
                      setPhase(p);
                      setSecondsLeft((p === "focus" ? focusMins : breakMins) * 60);
                    }}
                    className={
                      phase === p
                        ? "rounded-lg bg-cyan-500/20 border border-cyan-400/40 px-3 py-1 text-xs font-bold text-cyan-200 capitalize"
                        : "rounded-lg px-3 py-1 text-xs font-semibold text-slate-300 hover:text-white capitalize"
                    }
                  >
                    {p === "focus" ? "Focus Block" : "Recovery Break"}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSoundEnabled((v) => !v)}
                  aria-label="Toggle chime sound"
                  className={`rounded-xl border p-2 backdrop-blur ${theme.chipClass}`}
                >
                  {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => setZenFullscreen((v) => !v)}
                  aria-label="Toggle Zen mode"
                  className={`rounded-xl border p-2 backdrop-blur ${theme.chipClass}`}
                >
                  {zenFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Active Linked Chapter / Task Pill */}
            <div className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold backdrop-blur ${theme.chipClass}`}>
              <Target className="h-3.5 w-3.5 text-indigo-400" />
              <span className="max-w-[260px] truncate">
                {selectedTask
                  ? selectedTask.title
                  : activeChapter
                    ? `${activeChapter.subject.toUpperCase()} · ${activeChapter.title}`
                    : "General Deep Focus Session"}
              </span>
            </div>

            {/* Fluid SVG Progress Ring + Clock */}
            <div className="relative flex items-center justify-center">
              <svg className="h-64 w-64 -rotate-90 sm:h-72 sm:w-72" viewBox="0 0 260 260">
                <circle
                  cx="130"
                  cy="130"
                  r={ringRadius}
                  fill="none"
                  stroke={theme.ringTrack}
                  strokeWidth="12"
                />
                <circle
                  cx="130"
                  cy="130"
                  r={ringRadius}
                  fill="none"
                  stroke={theme.ringStroke}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  style={{ transition: "stroke-dashoffset 0.7s cubic-bezier(0.22, 1, 0.36, 1)" }}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className={`text-[11px] font-bold uppercase tracking-widest ${theme.textSecondary}`}>
                  {phase === "focus" ? (running ? "In Flow" : "Focus Ready") : "Rest & Recharge"}
                </span>
                <span className={`mt-1 font-mono text-5xl sm:text-6xl font-extrabold tracking-tight ${theme.textPrimary}`}>
                  {formatClock(secondsLeft)}
                </span>
                <span className={`mt-1.5 text-xs font-medium ${theme.textSecondary}`}>
                  {Math.round(progressRatio * 100)}% complete
                </span>
              </div>
            </div>

            {/* Primary Controls */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setRunning((r) => !r)}
                className={`inline-flex items-center gap-2 rounded-2xl px-7 py-3.5 text-sm font-bold shadow-md transition ${theme.accentBtn}`}
              >
                {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {running ? "Pause Session" : secondsLeft < totalPhaseSeconds ? "Resume Focus" : "Start Focus"}
              </button>
              <button
                type="button"
                onClick={resetTimer}
                className={`inline-flex items-center gap-1.5 rounded-2xl border px-4 py-3.5 text-xs font-bold backdrop-blur ${theme.chipClass}`}
              >
                <RotateCcw className="h-4 w-4" /> Reset
              </button>
              {phase === "focus" && secondsLeft < totalPhaseSeconds && (
                <button
                  type="button"
                  onClick={handleLogElapsedNow}
                  className="inline-flex items-center gap-1.5 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-3.5 text-xs font-bold text-emerald-200 hover:bg-emerald-500/25"
                >
                  <CheckCircle2 className="h-4 w-4" /> Log Elapsed
                </button>
              )}
            </div>

            {/* Ambient Theme Selector */}
            <div className="w-full pt-2">
              <p className={`mb-2 text-center text-[10px] font-bold uppercase tracking-wider ${theme.textSecondary}`}>
                Ambient Studio Theme
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {(Object.values(STUDIO_THEMES) as StudioTheme[]).map((t) => {
                  const active = t.key === themeKey;
                  return (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => setThemeKey(t.key)}
                      className={
                        active
                          ? "flex items-center gap-2 rounded-xl border-2 border-cyan-400 bg-[#070b14] px-2.5 py-2 text-left shadow-sm"
                          : "flex items-center gap-2 rounded-xl border border-white/10 bg-[#070b14]/70 px-2.5 py-2 text-left hover:bg-[#070b14]"
                      }
                    >
                      <span className={`h-5 w-5 shrink-0 rounded-full bg-gradient-to-br border border-slate-800 ${t.swatch}`} />
                      <span className="min-w-0">
                        <span className="block truncate text-[11px] font-bold text-white">{t.name}</span>
                        <span className="block truncate text-[9px] text-slate-500">{t.tagline}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Interval Presets, Chapter/Task Linking & Session History */}
        {!zenFullscreen && (
          <div className="lg:col-span-5 space-y-4">
            {/* Interval Presets */}
            <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-5 shadow-sm space-y-3">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-bold text-white">
                <Clock className="h-4 w-4 text-indigo-400" /> Focus Intervals
              </h2>
              <div className="grid grid-cols-2 gap-2">
                {PRESETS.map((p) => {
                  const active = presetId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => applyPreset(p.id, p.focus, p.brk)}
                      className={
                        active
                          ? "rounded-xl border-2 border-indigo-600 bg-indigo-500/15 p-3 text-left"
                          : "rounded-xl border border-slate-800 bg-[#070b14]/80 p-3 text-left hover:border-indigo-400/50"
                      }
                    >
                      <p className="text-sm font-bold text-white">{p.label}</p>
                      <p className="text-[11px] text-slate-500">{p.desc}</p>
                    </button>
                  );
                })}
              </div>

              {presetId === "custom" && (
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-500">Focus (mins)</label>
                    <input
                      type="number"
                      min={5}
                      max={180}
                      value={focusMins}
                      onChange={(e) => {
                        const v = Math.min(180, Math.max(5, Number(e.target.value) || 25));
                        setFocusMins(v);
                        if (phase === "focus" && !running) setSecondsLeft(v * 60);
                      }}
                      className="w-full rounded-xl border border-slate-800 bg-[#070b14]/80 px-3 py-2 text-xs font-bold text-white"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-semibold text-slate-500">Break (mins)</label>
                    <input
                      type="number"
                      min={1}
                      max={60}
                      value={breakMins}
                      onChange={(e) => {
                        const v = Math.min(60, Math.max(1, Number(e.target.value) || 5));
                        setBreakMins(v);
                        if (phase === "break" && !running) setSecondsLeft(v * 60);
                      }}
                      className="w-full rounded-xl border border-slate-800 bg-[#070b14]/80 px-3 py-2 text-xs font-bold text-white"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Link Session to Plan & Conquer */}
            <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-5 shadow-sm space-y-3">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-bold text-white">
                <Sparkles className="h-4 w-4 text-indigo-400" /> Credit Minutes to Plan &amp; Conquer
              </h2>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-500">Scheduled Task (Optional)</label>
                <select
                  value={selectedTaskId}
                  onChange={(e) => {
                    const tid = e.target.value;
                    setSelectedTaskId(tid);
                    const found = tasks.find((t) => t.id === tid);
                    if (found?.chapter_slug) setSelectedChapterSlug(found.chapter_slug);
                  }}
                  className="w-full rounded-xl border border-slate-800 bg-[#070b14]/80 px-3 py-2 text-xs font-medium text-white"
                >
                  <option value="">No specific task selected</option>
                  {tasks.map((t) => (
                    <option key={t.id} value={t.id}>
                      [{t.task_date}] {t.title} ({t.estimated_minutes}m)
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-500">Target Syllabus Chapter</label>
                <select
                  value={selectedChapterSlug}
                  onChange={(e) => setSelectedChapterSlug(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-[#070b14]/80 px-3 py-2 text-xs font-medium text-white"
                >
                  <option value="">General Study (All Subjects)</option>
                  {chapters.map((ch) => (
                    <option key={ch.slug} value={ch.slug}>
                      {ch.subject.toUpperCase()} · Cl {ch.class_level} · {ch.title}
                    </option>
                  ))}
                </select>
              </div>

              {selectedTask && (
                <button
                  type="button"
                  onClick={handleCompleteLinkedTask}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" /> Mark Linked Task Complete
                </button>
              )}
            </div>

            {/* Recent Logged Focus Sessions */}
            <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="inline-flex items-center gap-1.5 text-sm font-bold text-white">
                  <Flame className="h-4 w-4 text-amber-500" /> Recent Focus Logs
                </h2>
                <span className="text-[11px] font-semibold text-slate-500">{sessions.length} logged</span>
              </div>
              {sessions.length === 0 ? (
                <p className="text-xs text-slate-500">
                  Complete your first focus block to see credited hours here.
                </p>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {sessions.slice(0, 8).map((s) => {
                    const ch = s.chapter_slug ? chapterMap.get(s.chapter_slug) : null;
                    return (
                      <div
                        key={s.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-[#070b14]/80 px-3 py-2 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-100 truncate">
                            {ch ? ch.title : "Deep Focus Block"}
                          </p>
                          <p className="text-[10px] text-slate-500">
                            {new Date(s.completed_at).toLocaleString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-full bg-indigo-500/20 px-2.5 py-0.5 text-[11px] font-bold text-indigo-300">
                          +{s.duration_minutes}m
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function FocusTimerPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="h-64 rounded-3xl border border-slate-800 bg-[#0b1324] animate-pulse" />
        </div>
      }
    >
      <FocusStudioContent />
    </Suspense>
  );
}