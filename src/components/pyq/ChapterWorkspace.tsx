// ===== [SECTION: PYQ / ChapterWorkspace] =====
"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Bookmark,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Eye,
  Loader2,
  X,
  Gem,
  Layers,
  Sparkles,
  Target,
  Flame,
  BookOpen,
  Star,
  TrendingUp,
  LayoutGrid,
  Award,
  Calendar,
  Repeat,
  Flag,
} from "lucide-react";
import { QuestionReportModal } from "@/components/pyq/QuestionReportModal";
import { StrikeAIDrawer } from "@/components/pyq/StrikeAIDrawer";
import { ENABLE_STRIKE_AI } from "@/lib/features";
import { DiagramImage } from "@/components/DiagramImage";
import { NumericalKeypad } from "@/components/NumericalKeypad";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { SkeletonCrystal } from "@/components/ui/SkeletonCrystal";
import { emitGemCredit } from "@/components/layout/GemBurstOverlay";
import type { PyqQuestionWithUserState } from "@/types/pyq.types";
import { formatStopwatch, cn } from "@/lib/utils";
import type { Chapter, Exam, Subject, Topic } from "@/types/database.types";

export interface ChapterQuestionMeta {
  id: string;
  year: number;
  shift: string | null;
  topic_id: string | null;
  difficulty: string;
  is_important: boolean;
  is_beginner: boolean;
  is_repeated: boolean;
}

export interface SiblingChapterSummary {
  id: string;
  name: string;
  slug: string;
  weightage_pct: number;
}

interface QuestionIndexItem {
  id: string;
  year?: number;
  status: "correct" | "incorrect" | "unattempted";
}

interface ChapterWorkspaceProps {
  exam: Exam;
  subject: Subject;
  chapter: Chapter;
  topics: Topic[];
  chapterQuestions: ChapterQuestionMeta[];
  solvedQuestionIds: string[];
  siblingChapters: SiblingChapterSummary[];
  initialRange: string;
  initialFilter?: string;
  initialTopicId?: string;
}

type YearWindowKey = "1y" | "3y" | "5y" | "7y" | "10y" | "all";
type LaunchMode = "all" | "important" | "repeated" | "beginner" | "hard" | "mistakes" | "topic";

const YEAR_WINDOWS: { key: YearWindowKey; label: string; years: number | null }[] = [
  { key: "1y", label: "1 Year", years: 1 },
  { key: "3y", label: "3 Years", years: 3 },
  { key: "5y", label: "5 Years", years: 5 },
  { key: "7y", label: "7 Years", years: 7 },
  { key: "10y", label: "10 Years", years: 10 },
  { key: "all", label: "All Years", years: null },
];

function normalizeYearWindow(raw?: string): YearWindowKey {
  const val = (raw || "all").toLowerCase().trim();
  if (val === "1" || val === "1y") return "1y";
  if (val === "3" || val === "3y") return "3y";
  if (val === "5" || val === "5y") return "5y";
  if (val === "7" || val === "7y") return "7y";
  if (val === "10" || val === "10y") return "10y";
  return "all";
}

const PAGE_SIZE = 20;


function formatCleanPaperBadge(year: number, examDate?: string | null, shift?: string | null): string {
  const shiftMatch = (shift || "").match(/Shift\s*([12]|I{1,2})/i);
  const shiftLabel = shiftMatch
    ? "Shift " + (shiftMatch[1].toUpperCase() === "II" ? "2" : shiftMatch[1].toUpperCase() === "I" ? "1" : shiftMatch[1])
    : "";
  if (examDate && /^\d{4}-\d{2}-\d{2}$/.test(examDate)) {
    const [y, m, d] = examDate.split("-");
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const mon = months[Number(m) - 1] || "";
    if (mon) return [Number(d) + " " + mon + " " + y, shiftLabel].filter(Boolean).join(" ");
  }
  if (shift) return shift.includes(String(year)) ? shift : shift + " " + year;
  return String(year);
}

export function ChapterWorkspace({
  exam,
  subject,
  chapter,
  topics,
  chapterQuestions,
  solvedQuestionIds,
  siblingChapters,
  initialRange,
  initialFilter,
  initialTopicId,
}: ChapterWorkspaceProps) {
  const latestDataYear = useMemo(() => {
    if (chapterQuestions.length === 0) return new Date().getFullYear();
    return Math.max(...chapterQuestions.map((q) => q.year));
  }, [chapterQuestions]);

  const [yearWindow, setYearWindow] = useState<YearWindowKey>(() =>
    normalizeYearWindow(initialRange)
  );

  const minYear = useMemo(() => {
    const opt = YEAR_WINDOWS.find((w) => w.key === yearWindow);
    if (!opt || opt.years === null) return 1970;
    return latestDataYear - (opt.years - 1);
  }, [yearWindow, latestDataYear]);

  const hasInitialTrigger = Boolean(initialFilter || initialTopicId);
  const [viewMode, setViewMode] = useState<"dashboard" | "practice">(
    hasInitialTrigger ? "practice" : "dashboard"
  );

  const [trickDraft, setTrickDraft] = useState("");
  const [tricksByQ, setTricksByQ] = useState<Record<string, Array<{ id: string; text: string; votes: number }>>>(() => {
    try { return JSON.parse(localStorage.getItem("vajra_30s_tricks_v1") || "{}"); } catch { return {}; }
  });
  const [langMode, setLangMode] = useState<"en" | "hi">("en");
  const [hiCache, setHiCache] = useState<Record<string, { q: string; h: string }>>({});
  const [translatingHi, setTranslatingHi] = useState(false);
  const [launchMode, setLaunchMode] = useState<LaunchMode>(() => {
    if (initialTopicId) return "topic";
    if (initialFilter === "important") return "important";
    if (initialFilter === "repeated") return "repeated";
    if (initialFilter === "mistakes" || initialFilter === "incorrect") return "mistakes";
    if (initialFilter === "beginner") return "beginner";
    if (initialFilter === "hardest" || initialFilter === "hard") return "hard";
    return "all";
  });
  const [selectedTopicId, setSelectedTopicId] = useState<string>(initialTopicId || "");

  // Local solved set updated live when the student solves questions
  const [solvedSet, setSolvedSet] = useState<Set<string>>(
    () => new Set(solvedQuestionIds)
  );

  // Dashboard metrics — update instantaneously when yearWindow changes
  const windowQuestions = useMemo(
    () => chapterQuestions.filter((q) => q.year >= minYear),
    [chapterQuestions, minYear]
  );

  const dashboardCounts = useMemo(() => {
    let important = 0;
    let repeated = 0;
    let beginnerEasy = 0;
    let hard = 0;
    let solved = 0;
    const byTopic = new Map<string, number>();

    for (const q of windowQuestions) {
      if (q.is_important) important++;
      if (q.is_repeated) repeated++;
      if (q.is_beginner || q.difficulty === "easy") beginnerEasy++;
      if (q.difficulty === "hard") hard++;
      if (solvedSet.has(q.id)) solved++;
      if (q.topic_id) {
        byTopic.set(q.topic_id, (byTopic.get(q.topic_id) ?? 0) + 1);
      }
    }

    return {
      all: windowQuestions.length,
      important,
      repeated,
      beginnerEasy,
      hard,
      solved,
      byTopic,
    };
  }, [windowQuestions, solvedSet]);

  // Year-by-year trend bars for this chapter (latest 8 active years)
  const yearTrend = useMemo(() => {
    const map = new Map<number, number>();
    for (const q of chapterQuestions) {
      map.set(q.year, (map.get(q.year) ?? 0) + 1);
    }
    const sortedYears = Array.from(map.keys())
      .sort((a, b) => a - b)
      .slice(-8);
    const maxCount = Math.max(1, ...sortedYears.map((y) => map.get(y) ?? 0));

    // Simple trend signal: compare recent 2 years avg vs older years avg
    const recent = sortedYears.slice(-2).map((y) => map.get(y) ?? 0);
    const older = sortedYears.slice(0, -2).map((y) => map.get(y) ?? 0);
    const recentAvg =
      recent.length > 0 ? recent.reduce((a, b) => a + b, 0) / recent.length : 0;
    const olderAvg =
      older.length > 0 ? older.reduce((a, b) => a + b, 0) / older.length : recentAvg;

    const trendLabel =
      recentAvg > olderAvg * 1.15
        ? "Rising Trend"
        : recentAvg < olderAvg * 0.85
        ? "Selective"
        : "Consistent High-Yield";

    return {
      bars: sortedYears.map((year) => ({
        year,
        count: map.get(year) ?? 0,
        pct: Math.max(10, Math.round(((map.get(year) ?? 0) / maxCount) * 100)),
        inWindow: year >= minYear,
      })),
      trendLabel,
    };
  }, [chapterQuestions, minYear]);

  // Chapter importance rank within this subject
  const subjectRank = useMemo(() => {
    const idx = siblingChapters.findIndex((c) => c.id === chapter.id);
    return {
      rank: idx >= 0 ? idx + 1 : null,
      total: siblingChapters.length,
      topChapters: siblingChapters.slice(0, 5),
    };
  }, [siblingChapters, chapter.id]);

  // ============================================================================
  // PRACTICE SCREEN STATE (ONLY FETCHES WHEN IN PRACTICE MODE)
  // ============================================================================
  const [indexList, setIndexList] = useState<QuestionIndexItem[]>([]);
  const [questionCache, setQuestionCache] = useState<
    Record<string, PyqQuestionWithUserState>
  >({});
  const loadedPagesRef = useRef<Set<number>>(new Set());
  const inFlightPagesRef = useRef<Set<number>>(new Set());

  const [loadingInitial, setLoadingInitial] = useState(false);
  const [loadingPage, setLoadingPage] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [navigatorOpen, setNavigatorOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [strikeOpen, setStrikeOpen] = useState(false);
  const [jumpInput, setJumpInput] = useState("");

  const [selectedMcq, setSelectedMcq] = useState<string>("");
  const [selectedMulti, setSelectedMulti] = useState<string[]>([]);
  const [numericalInput, setNumericalInput] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    isCorrect: boolean;
    correctAnswer: unknown;
    gemsAwarded: number;
  } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  // Per-question Stopwatch (click to start/pause, reset button, auto-resets on next/prev)
  const [elapsedSec, setElapsedSec] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  const buildQueryParams = useCallback(
    (page: number) => {
      const params = new URLSearchParams({
        chapterId: chapter.id,
        minYear: String(minYear),
        page: String(page),
        pageSize: String(PAGE_SIZE),
      });
      if (launchMode === "important") params.set("important", "true");
      if (launchMode === "repeated") params.set("repeated", "true");
      if (launchMode === "mistakes") params.set("status", "incorrect");
      if (launchMode === "beginner") params.set("beginnerEasy", "true");
      if (launchMode === "hard") params.set("difficulty", "hard");
      if (launchMode === "topic" && selectedTopicId) {
        params.set("topicId", selectedTopicId);
      }
      return params;
    },
    [chapter.id, minYear, launchMode, selectedTopicId]
  );

  const fetchPage = useCallback(
    async (page: number, isInitialReset = false) => {
      if (
        !isInitialReset &&
        (loadedPagesRef.current.has(page) || inFlightPagesRef.current.has(page))
      ) {
        return;
      }
      inFlightPagesRef.current.add(page);
      if (isInitialReset) {
        setLoadingInitial(true);
        setFetchError(null);
      } else {
        setLoadingPage(true);
      }

      try {
        const params = buildQueryParams(page);
        const res = await fetch(`/api/pyq/questions?${params.toString()}`, {
          cache: "no-store",
        });
        if (!res.ok) throw new Error("Failed to load questions. Please retry.");
        const data = await res.json();

        const incoming: PyqQuestionWithUserState[] = data.questions ?? [];
        loadedPagesRef.current.add(page);

        if (isInitialReset) {
          const freshCache: Record<string, PyqQuestionWithUserState> = {};
          for (const q of incoming) freshCache[q.id] = q;
          setQuestionCache(freshCache);
          setIndexList(data.indexList ?? []);
          setCurrentIndex(0);
        } else {
          setQuestionCache((prev) => {
            const next = { ...prev };
            for (const q of incoming) next[q.id] = q;
            return next;
          });
        }
      } catch (err) {
        if (isInitialReset) setFetchError((err as Error).message);
      } finally {
        inFlightPagesRef.current.delete(page);
        if (isInitialReset) setLoadingInitial(false);
        else setLoadingPage(false);
      }
    },
    [buildQueryParams]
  );

  // Only fetch questions when Practice Mode is active
  useEffect(() => {
    if (viewMode !== "practice") return;
    loadedPagesRef.current = new Set();
    inFlightPagesRef.current = new Set();
    void fetchPage(1, true);
  }, [viewMode, fetchPage]);

  // Background batch prefetching so navigating through thousands of PYQs has zero lag
  useEffect(() => {
    if (viewMode !== "practice" || indexList.length === 0) return;
    const neededPage = Math.floor(currentIndex / PAGE_SIZE) + 1;
    if (!loadedPagesRef.current.has(neededPage)) {
      void fetchPage(neededPage, false);
    }

    const posInBatch = currentIndex % PAGE_SIZE;
    const nextPage = neededPage + 1;
    const hasNextPage = neededPage * PAGE_SIZE < indexList.length;
    if (posInBatch >= 12 && hasNextPage && !loadedPagesRef.current.has(nextPage)) {
      void fetchPage(nextPage, false);
    }
  }, [viewMode, currentIndex, indexList.length, fetchPage]);

  const currentMeta = indexList[currentIndex] ?? null;
  const currentQ = currentMeta ? questionCache[currentMeta.id] ?? null : null;

  // Reset answer state, hint, solution, and stopwatch to 00:00 on every question change
  useEffect(() => {
    setSelectedMcq("");
    setSelectedMulti([]);
    setNumericalInput("");
    setFeedback(null);
    setShowHint(false);
    setShowSolution(false);
    setElapsedSec(0);
    setTimerRunning(false);
  }, [currentIndex, currentMeta?.id]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const goPrev = useCallback(() => {
    setCurrentIndex((i) => Math.max(0, i - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((i) => Math.min(indexList.length - 1, i + 1));
  }, [indexList.length]);

  useEffect(() => {
    if (viewMode !== "practice") return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || navigatorOpen) {
        return;
      }
      if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [viewMode, goPrev, goNext, navigatorOpen]);

  const openPractice = (mode: LaunchMode, topicId = "") => {
    setLaunchMode(mode);
    setSelectedTopicId(topicId);
    setCurrentIndex(0);
    setNavigatorOpen(false);
    setViewMode("practice");
  };

  const handleSubmitAnswer = async () => {
    if (!currentQ) return;
    const q = currentQ;
    const qId = q.id;

    const answerPayload =
      q.question_type === "mcq"
        ? selectedMcq
        : q.question_type === "multi_correct"
        ? selectedMulti
        : numericalInput.trim();

    if (
      (typeof answerPayload === "string" && !answerPayload) ||
      (Array.isArray(answerPayload) && answerPayload.length === 0)
    ) {
      return;
    }

    const expected = (q.correct_answer ?? {}) as Record<string, unknown>;
    let instantCorrect = false;
    if (q.question_type === "mcq" && typeof answerPayload === "string") {
      const targetVal = typeof expected.value === "string" ? expected.value : "";
      instantCorrect =
        answerPayload.trim().toUpperCase() === targetVal.trim().toUpperCase();
    } else if (q.question_type === "multi_correct" && Array.isArray(answerPayload)) {
      const rawVals = Array.isArray(expected.values)
        ? expected.values.map((v) => String(v).toUpperCase())
        : [];
      const expSet = new Set(rawVals);
      const gotSet = new Set(answerPayload.map((v) => v.toUpperCase()));
      instantCorrect =
        expSet.size === gotSet.size && [...expSet].every((v) => gotSet.has(v));
    } else if (q.question_type === "numerical") {
      const numVal = Number(answerPayload);
      const target = Number(expected.numeric ?? expected.value ?? 0);
      const tol = Number(expected.tolerance ?? 0.01);
      instantCorrect =
        !Number.isNaN(numVal) && !Number.isNaN(target) && Math.abs(numVal - target) <= tol;
    }

    setTimerRunning(false);
    setFeedback({
      isCorrect: instantCorrect,
      correctAnswer: q.correct_answer,
      gemsAwarded: instantCorrect ? 1 : 0,
    });
    setShowSolution(true);

    if (instantCorrect) {
      setSolvedSet((prev) => new Set(prev).add(qId));
    }

    setIndexList((prev) =>
      prev.map((item, i) =>
        i === currentIndex
          ? { ...item, status: instantCorrect ? "correct" : "incorrect" }
          : item
      )
    );

    setSubmitting(true);
    try {
      const res = await fetch("/api/pyq/attempt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: qId,
          answer: answerPayload,
          timeSpentSec: elapsedSec,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        const awarded = Number(data.gemResult?.awarded ?? 0);
        const serverCorrect = Boolean(data.isCorrect);
        setFeedback({
          isCorrect: serverCorrect,
          correctAnswer: data.correctAnswer ?? q.correct_answer,
          gemsAwarded: awarded,
        });
        if (awarded > 0 && data.gemResult) {
          emitGemCredit(data.gemResult);
        }
        if (serverCorrect) {
          setSolvedSet((prev) => new Set(prev).add(qId));
        }
        setIndexList((prev) =>
          prev.map((item, i) =>
            i === currentIndex
              ? { ...item, status: serverCorrect ? "correct" : "incorrect" }
              : item
          )
        );
      }
    } catch {
      // keep instant local feedback if offline
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleBookmark = async () => {
    if (!currentQ) return;
    const q = currentQ;
    const qId = q.id;
    const nextVal = !q.isBookmarkedSelected;

    // Optimistic UI update
    setQuestionCache((prev) => ({
      ...prev,
      [qId]: { ...q, isBookmarkedSelected: nextVal },
    }));

    try {
      const res = await fetch("/api/pyq/bookmark", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId: qId, listType: "selected" }),
      });
      if (res.ok) {
        const { active } = await res.json();
        setQuestionCache((prev) => {
          const cached = prev[qId] ?? q;
          return {
            ...prev,
            [qId]: { ...cached, isBookmarkedSelected: active },
          };
        });
      }
    } catch {
      // revert on error
      setQuestionCache((prev) => ({
        ...prev,
        [qId]: { ...q, isBookmarkedSelected: !nextVal },
      }));
    }
  };

  const handleJumpToNumber = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(jumpInput);
    if (!Number.isNaN(num) && num >= 1 && num <= indexList.length) {
      setCurrentIndex(num - 1);
      setJumpInput("");
      setNavigatorOpen(false);
    }
  };

  const activeWindowLabel =
    YEAR_WINDOWS.find((w) => w.key === yearWindow)?.label ?? "All Years";

  const activeModeLabel =
    launchMode === "repeated"
      ? "Repeated in JEE"
      : launchMode === "mistakes"
      ? "Retry Mistakes"
      : launchMode === "important"
      ? "Important PYQs"
      : launchMode === "beginner"
      ? "Easy / Beginner"
      : launchMode === "hard"
      ? "Hard PYQs"
      : launchMode === "topic"
      ? topics.find((t) => t.id === selectedTopicId)?.name || "Topic-wise"
      : "All PYQs";

  const dashboardSolvedPct =
    dashboardCounts.all > 0
      ? Math.round((dashboardCounts.solved / dashboardCounts.all) * 100)
      : 0;

  // ============================================================================
  // 1. CHAPTER DASHBOARD (ALL FILTERS, COUNTS, YEAR WINDOW & ANALYTICS LIVE HERE)
  // ============================================================================
  if (viewMode === "dashboard") {
    return (
      <div className="mx-auto max-w-5xl space-y-5 pb-12 pt-1">
        {/* Header & Breadcrumb */}
        <div className="space-y-3 border-b border-slate-800/90 pb-4">
          <Link
            href={`/pyq/${exam.slug}/${subject.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to {subject.name} Chapters
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                <span className="rounded-md border border-sky-400/30 bg-sky-500/10 px-2 py-0.5 text-[10px] font-mono font-semibold text-sky-300">
                  {exam.short_name} · {subject.name}
                </span>
                <span className="rounded-md border border-slate-800 bg-black px-2 py-0.5 text-[10px] font-medium text-slate-300">
                  Class {chapter.class_level}
                </span>
                <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  <TrendingUp className="h-3 w-3" /> {yearTrend.trendLabel}
                </span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white break-words">
                {chapter.name}
              </h1>
            </div>

            <Link
  href={`/study-corner/mastery?chapter=${chapter.slug}`}
  className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-400/40 bg-indigo-500/15 px-3.5 py-2.5 text-xs font-bold text-indigo-300 hover:bg-indigo-500/25 transition"
>
  <Sparkles className="h-4 w-4" /> Mastery Hub
</Link>
          <button
              type="button"
              disabled={dashboardCounts.all === 0}
              onClick={() => openPractice("all")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-45 active:scale-95 transition shrink-0"
            >
              <BookOpen className="h-4 w-4" /> Practice All ({dashboardCounts.all})
            </button>
          </div>
        </div>

        {/* YEAR RANGE SELECTOR (1Y, 3Y, 5Y, 7Y, 10Y, ALL — INSTANTLY UPDATES ALL COUNTS) */}
        <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-3.5 sm:p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200">
              <Calendar className="h-3.5 w-3.5 text-cyan-400" />
              Select Years Window
            </span>
            <span className="text-[11px] font-mono text-slate-400">
              {yearWindow === "all"
                ? `Showing all years (${dashboardCounts.all} PYQs)`
                : `${minYear} â€“ ${latestDataYear} (${dashboardCounts.all} PYQs)`}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {YEAR_WINDOWS.map((opt) => {
              const active = yearWindow === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setYearWindow(opt.key)}
                  className={cn(
                    "rounded-xl border px-3 py-1.5 text-xs font-semibold transition active:scale-95",
                    active
                      ? "border-cyan-400/60 bg-cyan-500/20 text-cyan-200 shadow-[0_0_14px_-4px_rgba(34,211,238,0.4)]"
                      : "border-slate-800 bg-black/90 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                  )}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* CHAPTER IMPORTANCE & ANALYTICS SNAPSHOT */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-3">
            <p className="text-[10px] uppercase tracking-wider text-slate-400">
              PYQs ({activeWindowLabel})
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-white">
              {dashboardCounts.all}
            </p>
            <p className="text-[10px] text-slate-400">
              of {chapterQuestions.length} total
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-3">
            <p className="text-[10px] uppercase tracking-wider text-slate-400">
              Exam Weightage
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-cyan-300">
              ~{chapter.weightage_pct}%
            </p>
            <p className="text-[10px] text-slate-400">
              {subjectRank.rank
                ? `#${subjectRank.rank} of ${subjectRank.total} in ${subject.name}`
                : subject.name}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-3">
            <p className="text-[10px] uppercase tracking-wider text-slate-400">
              Solved Progress
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-emerald-300">
              {dashboardCounts.solved}{" "}
              <span className="text-xs font-medium text-slate-400">
                ({dashboardSolvedPct}%)
              </span>
            </p>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                style={{ width: `${dashboardSolvedPct}%` }}
                className="h-full rounded-full bg-emerald-400 transition-all duration-300"
              />
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-3">
            <p className="text-[10px] uppercase tracking-wider text-slate-400">
              Active Topics
            </p>
            <p className="mt-1 font-mono text-xl font-bold text-violet-300">
              {topics.length}
            </p>
            <p className="text-[10px] text-slate-400">Topic-wise ready</p>
          </div>
        </section>

        {/* PRACTICE CATEGORIES (COUNTS UPDATE LIVE WITH SELECTED YEARS) */}
        <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-sm sm:text-base font-semibold text-white">
              <Sparkles className="h-4 w-4 text-sky-400" /> Practice Categories
            </h2>
            <span className="text-[11px] text-slate-400">
              Tap any category to open focused PYQ practice
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <button
              type="button"
              disabled={dashboardCounts.all === 0}
              onClick={() => openPractice("all")}
              className="group rounded-xl border border-sky-500/30 bg-sky-500/10 p-3.5 text-left hover:border-sky-400 disabled:opacity-40 transition active:scale-[0.98]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 font-display text-sm font-bold text-sky-200">
                  <Layers className="h-4 w-4 text-sky-300" /> All PYQs
                </span>
                <span className="rounded-lg bg-black/90 px-2 py-0.5 font-mono text-xs font-bold text-sky-300">
                  {dashboardCounts.all}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-300">
                Complete archive for {activeWindowLabel.toLowerCase()}.
              </p>
            </button>

            <button
              type="button"
              disabled={dashboardCounts.important === 0}
              onClick={() => openPractice("important")}
              className="group rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-left hover:border-amber-400 disabled:opacity-40 transition active:scale-[0.98]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 font-display text-sm font-bold text-amber-200">
                  <Star className="h-4 w-4 text-amber-300" /> Important PYQs
                </span>
                <span className="rounded-lg bg-black/90 px-2 py-0.5 font-mono text-xs font-bold text-amber-300">
                  {dashboardCounts.important}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-300">
                High-frequency &amp; must-solve exam patterns.
              </p>
            </button>

            <button
              type="button"
              disabled={dashboardCounts.beginnerEasy === 0}
              onClick={() => openPractice("beginner")}
              className="group rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-left hover:border-emerald-400 disabled:opacity-40 transition active:scale-[0.98]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 font-display text-sm font-bold text-emerald-200">
                  <Target className="h-4 w-4 text-emerald-300" /> Beginner / Easy
                </span>
                <span className="rounded-lg bg-black/90 px-2 py-0.5 font-mono text-xs font-bold text-emerald-300">
                  {dashboardCounts.beginnerEasy}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-300">
                Concept-builder questions to build speed first.
              </p>
            </button>

            <button
              type="button"
              disabled={dashboardCounts.repeated === 0}
              onClick={() => openPractice("repeated")}
              className="group rounded-xl border border-violet-500/35 bg-violet-500/10 p-3.5 text-left hover:border-violet-400 disabled:opacity-40 transition active:scale-[0.98]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 font-display text-sm font-bold text-violet-200">
                  <Repeat className="h-4 w-4 text-violet-300" /> Repeated in JEE
                </span>
                <span className="rounded-lg bg-black/90 px-2 py-0.5 font-mono text-xs font-bold text-violet-300">
                  {dashboardCounts.repeated}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-300">
                Multi-shift recurring patterns with highest ROI.
              </p>
            </button>

            <button
              type="button"
              disabled={dashboardCounts.hard === 0}
              onClick={() => openPractice("hard")}
              className="group rounded-xl border border-pink-500/30 bg-pink-500/10 p-3.5 text-left hover:border-pink-400 disabled:opacity-40 transition active:scale-[0.98]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 font-display text-sm font-bold text-pink-200">
                  <Flame className="h-4 w-4 text-pink-300" /> Hard PYQs
                </span>
                <span className="rounded-lg bg-black/90 px-2 py-0.5 font-mono text-xs font-bold text-pink-300">
                  {dashboardCounts.hard}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-300">
                Rank-booster multi-concept tough problems.
              </p>
            </button>

            <button
              type="button"
              onClick={() => openPractice("mistakes")}
              className="group rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-left hover:border-rose-400 transition active:scale-[0.98]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 font-display text-sm font-bold text-rose-200">
                  <RotateCcw className="h-4 w-4 text-rose-300" /> Mistake Notebook
                </span>
                <span className="rounded-lg bg-black/90 px-2 py-0.5 font-mono text-[10px] font-bold text-rose-300">
                  RETRY
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-300">
                Re-attempt questions you previously missed.
              </p>
            </button>
          </div>
        </section>

        {/* TOPIC-WISE PYQs WITH EXACT LIVE COUNTS */}
        <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-sm sm:text-base font-semibold text-white">
              Topic-wise PYQs ({topics.length})
            </h2>
            <span className="text-[11px] text-slate-400">
              Counts reflect {activeWindowLabel}
            </span>
          </div>

          {topics.length === 0 ? (
            <p className="rounded-xl border border-dashed border-slate-800 py-5 text-center text-xs text-slate-400">
              No sub-topics mapped for this chapter yet. Launch any category above.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {topics.map((topic) => {
                const count = dashboardCounts.byTopic.get(topic.id) ?? 0;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    disabled={count === 0}
                    onClick={() => openPractice("topic", topic.id)}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-black/85 px-3.5 py-2.5 text-left hover:border-sky-400/50 disabled:opacity-45 transition active:scale-[0.99]"
                  >
                    <span className="text-xs sm:text-sm font-medium text-slate-100 truncate">
                      {topic.name}
                    </span>
                    <span className="shrink-0 rounded-lg border border-slate-800 bg-zinc-950 px-2.5 py-0.5 font-mono text-xs font-semibold text-sky-300">
                      {count} Qs
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        {/* YEAR-WISE TREND & HIGH-WEIGHTAGE CHAPTERS IN THIS SUBJECT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Chapter Year-wise Trend Chart */}
          <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                <TrendingUp className="h-4 w-4 text-cyan-400" /> Year-wise PYQ Trend
              </h2>
              <span className="text-[11px] text-slate-400">{yearTrend.trendLabel}</span>
            </div>

            {yearTrend.bars.length === 0 ? (
              <p className="py-6 text-center text-xs text-slate-400">
                Trend data will appear once questions are added.
              </p>
            ) : (
              <div className="flex items-end justify-between gap-2 pt-3 h-36">
                {yearTrend.bars.map((bar) => (
                  <div
                    key={bar.year}
                    className="flex-1 flex flex-col items-center justify-end gap-1.5 h-full"
                  >
                    <span className="font-mono text-[10px] font-semibold text-slate-300">
                      {bar.count}
                    </span>
                    <div className="w-full max-w-[34px] flex-1 flex items-end">
                      <div
                        style={{ height: `${bar.pct}%` }}
                        className={cn(
                          "w-full rounded-t-md transition-all duration-300",
                          bar.inWindow
                            ? "bg-gradient-to-t from-sky-500/80 to-cyan-300"
                            : "bg-slate-800"
                        )}
                      />
                    </div>
                    <span className="font-mono text-[10px] text-slate-400">
                      {String(bar.year).slice(-2)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Important / High-Weightage Chapters in Subject */}
          <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                <Award className="h-4 w-4 text-amber-400" /> Top Chapters in {subject.name}
              </h2>
              <span className="text-[11px] text-slate-400">By Weightage</span>
            </div>

            <div className="space-y-2">
              {subjectRank.topChapters.map((ch, idx) => {
                const isCurrent = ch.id === chapter.id;
                return (
                  <Link
                    key={ch.id}
                    href={`/pyq/${exam.slug}/${subject.slug}/${ch.slug}?range=${yearWindow}`}
                    className={cn(
                      "flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs transition",
                      isCurrent
                        ? "border-cyan-400/45 bg-cyan-500/10 text-cyan-200 font-semibold"
                        : "border-slate-800 bg-black/80 text-slate-300 hover:border-slate-600 hover:text-white"
                    )}
                  >
                    <span className="truncate">
                      <span className="mr-2 font-mono text-slate-500">#{idx + 1}</span>
                      {ch.name}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-cyan-300">
                      ~{ch.weightage_pct}%
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    );
  }

  // ============================================================================
  // 2. MINIMAL, DISTRACTION-FREE PYQ PRACTICE SCREEN
  // ============================================================================
  const hintText =
    currentQ?.hint_latex?.trim() ||
    "Identify the given physical/mathematical quantities first, write down the core formula for this topic, and check limiting cases or units.";

  const formattedCorrectAnswer = currentQ
    ? "value" in currentQ.correct_answer
      ? String(currentQ.correct_answer.value)
      : "values" in currentQ.correct_answer
      ? currentQ.correct_answer.values.join(", ")
      : String(currentQ.correct_answer.numeric)
    : "";

  return (
    <div className="mx-auto max-w-4xl space-y-4 pb-12 pt-1">
      {/* MINIMAL TOP BAR: TOP-LEFT QUESTION POPUP + BACK | TOP-RIGHT STOPWATCH */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-slate-800 bg-[#0D1424]/95 px-3.5 py-2.5">
        <div className="flex items-center gap-2 min-w-0">
          {/* Top-Left Question Number Popup Trigger */}
          <button
            type="button"
            onClick={() => setNavigatorOpen(true)}
            disabled={indexList.length === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-500/15 px-3 py-1.5 font-mono text-xs font-bold text-sky-200 hover:bg-sky-500/25 disabled:opacity-40 active:scale-95 transition shrink-0"
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            Q {indexList.length > 0 ? currentIndex + 1 : 0}/{indexList.length}
          </button>

          <button
            type="button"
            onClick={() => setViewMode("dashboard")}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-black px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-600 hover:text-white transition truncate"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate max-w-[140px] sm:max-w-[220px]">
              {activeModeLabel}
            </span>
          </button>
        </div>

        {/* Top-Right Per-Question Stopwatch (Click to Start/Pause + Reset) */}
        <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/90 bg-black px-2.5 py-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setTimerRunning((r) => !r)}
            title={timerRunning ? "Pause stopwatch (JEE target: ~2m)" : "Click to start stopwatch"}
            className={cn(
              "inline-flex items-center gap-1.5 font-mono text-xs font-semibold transition",
              elapsedSec > 210
                ? "text-rose-300"
                : elapsedSec > 120
                ? "text-amber-300"
                : "text-cyan-300 hover:text-white"
            )}
          >
            {timerRunning ? (
              <Pause className="h-3.5 w-3.5 text-amber-300" />
            ) : (
              <Play className="h-3.5 w-3.5 text-emerald-300" />
            )}
            <span>{formatStopwatch(elapsedSec)}</span>
            {elapsedSec > 120 && (
              <span className="hidden sm:inline rounded bg-zinc-950 px-1.5 py-0.2 text-[10px]">
                {elapsedSec > 210 ? "Over 3.5m" : "Slow"}
              </span>
            )}
          </button>
          <span className="h-3.5 w-px bg-slate-800 mx-0.5" />
          <button
            type="button"
            onClick={() => {
              setTimerRunning(false);
              setElapsedSec(0);
            }}
            aria-label="Reset stopwatch"
            title="Reset stopwatch"
            className="p-0.5 text-slate-400 hover:text-white transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* LOADING / ERROR / EMPTY STATES */}
      {loadingInitial && <SkeletonCrystal className="h-80 w-full" />}

      {!loadingInitial && fetchError && (
        <div className="rounded-2xl border border-red-500/35 bg-[#0D1424] p-6 text-center space-y-3">
          <p className="text-sm text-red-200">{fetchError}</p>
          <button
            type="button"
            onClick={() => fetchPage(1, true)}
            className="rounded-xl border border-slate-700 bg-zinc-950 px-4 py-2 text-xs font-semibold text-white"
          >
            Retry
          </button>
        </div>
      )}

      {!loadingInitial && !fetchError && indexList.length === 0 && (
        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-8 text-center space-y-3">
          <p className="font-display text-base font-semibold text-white">
            No PYQs found for {activeModeLabel} in {activeWindowLabel}.
          </p>
          <button
            type="button"
            onClick={() => setViewMode("dashboard")}
            className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition"
          >
            Back to Chapter Dashboard
          </button>
        </div>
      )}

      {/* PURE QUESTION CARD */}
      {!loadingInitial && !fetchError && indexList.length > 0 && (
        <>
          {!currentQ || loadingPage ? (
            <SkeletonCrystal className="h-80 w-full" />
          ) : (
            <div className="rounded-2xl border border-slate-800 bg-[#0D1424]/95 p-4 sm:p-6 space-y-5 shadow-xl">
              {/* Question Number + Exact Date, Shift, Year + Hint & Bookmark */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-slate-800 pb-3.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-black border border-slate-700 px-2.5 py-1 font-mono text-xs font-bold text-white">
                    Q {currentIndex + 1}
                  </span>
                  <span className="rounded-lg border border-sky-400/30 bg-sky-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-300">
                    {formatCleanPaperBadge(currentQ.year, currentQ.exam_date, currentQ.shift)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowHint((h) => !h)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition active:scale-95",
                      showHint
                        ? "border-amber-400 bg-amber-400/20 text-amber-200"
                        : "border-slate-700 bg-zinc-950 text-slate-300 hover:border-amber-400/50 hover:text-amber-200"
                    )}
                  >
                    <Lightbulb className="h-3.5 w-3.5" />
                    {showHint ? "Hide Hint" : "Hint"}
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleBookmark}
                    aria-label="Bookmark question"
                    title={
                      currentQ.isBookmarkedSelected
                        ? "Remove bookmark"
                        : "Bookmark question"
                    }
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition active:scale-95",
                      currentQ.isBookmarkedSelected
                        ? "border-sky-400 bg-sky-500/20 text-sky-200"
                        : "border-slate-700 bg-zinc-950 text-slate-300 hover:border-sky-400/50 hover:text-sky-200"
                    )}
                  >
                    <Bookmark
                      className={cn(
                        "h-3.5 w-3.5",
                        currentQ.isBookmarkedSelected && "fill-sky-300"
                      )}
                    />
                    <span className="hidden sm:inline">
                      {currentQ.isBookmarkedSelected ? "Saved" : "Bookmark"}
                    </span>
                  </button>

                  {ENABLE_STRIKE_AI && (<button
                  type="button"
                  onClick={() => setStrikeOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-100 transition hover:bg-white/15"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Ask Strike AI
                </button>)}
                <button
                    type="button"
                    onClick={() => setReportModalOpen(true)}
                    aria-label="Report issue"
                    title="Report LaTeX, answer key, or diagram issue"
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-zinc-950 px-2.5 py-1.5 text-xs font-semibold text-slate-400 hover:border-rose-400/50 hover:text-rose-200 transition active:scale-95"
                  >
                    <Flag className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Openable & Closable Hint Panel */}
              {showHint && (
                <div className="rounded-xl border border-amber-400/35 bg-amber-500/10 p-3.5 text-xs sm:text-sm text-amber-100 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
                      <Lightbulb className="h-4 w-4" /> Concept Hint
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowHint(false)}
                      aria-label="Close hint"
                      className="rounded-md p-0.5 text-amber-200/80 hover:bg-amber-400/20 hover:text-amber-100"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <KaTeXRenderer text={hintText} />
                </div>
              )}

              {/* Question Text + Optional Diagram / Table */}
              <div className="text-sm sm:text-base text-white">
                <div className="mb-2 flex items-center justify-end">
                <button
                  type="button"
                  disabled={translatingHi}
                  onClick={async () => {
                    if (langMode === "hi") { setLangMode("en"); return; }
                    if (hiCache[currentQ.id]) { setLangMode("hi"); return; }
                    setTranslatingHi(true);
                    try {
                      const r = await fetch("/api/pyq/translate", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ text: currentQ.question_latex, hint: currentQ.hint_latex || "" }),
                      });
                      const j = await r.json();
                      if (r.ok && j.question_hi) {
                        setHiCache((p) => ({ ...p, [currentQ.id]: { q: j.question_hi, h: j.hint_hi || "" } }));
                        setLangMode("hi");
                      }
                    } finally { setTranslatingHi(false); }
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-sky-400/35 bg-sky-500/10 px-2.5 py-1 text-[11px] font-bold text-sky-300 hover:bg-sky-500/20 disabled:opacity-50"
                >
                  {translatingHi ? "Translating..." : langMode === "hi" ? "Switch to English (EN)" : "EN / हिंदी"}
                </button>
              </div>
              <KaTeXRenderer text={langMode === "hi" && hiCache[currentQ.id]?.q ? hiCache[currentQ.id].q : currentQ.question_latex} />
                {(currentQ as { question_image_url?: string | null })
                  .question_image_url && (
                  <div className="mt-3">
                    <DiagramImage
                      src={
                        (currentQ as { question_image_url?: string | null })
                          .question_image_url!
                      }
                      alt="Question diagram"
                    />
                  </div>
                )}
              </div>

              {/* Options or Numerical Input */}
              {currentQ.question_type === "numerical" ? (
                <div className="py-1 flex flex-col items-center">
                  <NumericalKeypad
                    value={numericalInput}
                    onChange={setNumericalInput}
                    disabled={Boolean(feedback)}
                  />
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {currentQ.options.map((opt) => {
                    const isSelected =
                      currentQ.question_type === "multi_correct"
                        ? selectedMulti.includes(opt.key)
                        : selectedMcq === opt.key;

                    const expectedObj = feedback?.correctAnswer as
                      | { value?: string; values?: string[] }
                      | undefined;
                    const isCorrectOpt =
                      feedback &&
                      (expectedObj?.value === opt.key ||
                        expectedObj?.values?.includes(opt.key));

                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => {
                          if (currentQ.question_type === "multi_correct") {
                            setSelectedMulti((prev) =>
                              prev.includes(opt.key)
                                ? prev.filter((k) => k !== opt.key)
                                : [...prev, opt.key]
                            );
                          } else {
                            setSelectedMcq(opt.key);
                          }
                        }}
                        className={cn(
                          "flex items-center gap-3 rounded-xl border p-3.5 text-left text-xs sm:text-sm transition active:scale-[0.99] min-w-0",
                          isCorrectOpt
                            ? "border-emerald-400 bg-emerald-500/15 text-white"
                            : isSelected
                            ? "border-sky-400 bg-sky-500/15 text-white"
                            : "border-slate-800 bg-black/85 text-slate-200 hover:border-slate-700"
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold border",
                            isCorrectOpt
                              ? "border-emerald-400 bg-emerald-500/25 text-white"
                              : isSelected
                              ? "border-sky-400 bg-sky-500/25 text-white"
                              : "border-slate-700 text-slate-400"
                          )}
                        >
                          {opt.key}
                        </span>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-col gap-2">
                            {(opt as { image_url?: string }).image_url && (
                              <DiagramImage
                                src={(opt as { image_url?: string }).image_url!}
                                alt={`Option ${opt.key}`}
                                compact
                              />
                            )}
                            {opt.text && <KaTeXRenderer text={opt.text} />}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Feedback Banner */}
              {feedback && (
                <div
                  className={cn(
                    "flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 text-xs sm:text-sm font-medium",
                    feedback.isCorrect
                      ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                      : "border-red-400/40 bg-red-500/15 text-red-200"
                  )}
                >
                  <div className="flex items-center gap-2">
                    {feedback.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                        <span>Correct! Well solved.</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-red-400 shrink-0" />
                        <span>
                          Incorrect — Correct Answer:{" "}
                          <strong className="font-mono text-white">
                            {formattedCorrectAnswer}
                          </strong>
                        </span>
                      </>
                    )}
                  </div>

                  {feedback.isCorrect && feedback.gemsAwarded > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-xs font-bold text-cyan-200">
                      <Gem className="h-3.5 w-3.5 text-cyan-300" /> +
                      {feedback.gemsAwarded}
                    </span>
                  )}
                </div>
              )}

              {/* Submit + Solution + Previous / Next Navigation */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSubmitAnswer}
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-50 active:scale-95 transition"
                  >
                    {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    Check Answer
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowSolution((s) => !s)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-zinc-950 px-3.5 py-2 text-xs sm:text-sm font-medium text-slate-200 hover:border-slate-500 transition"
                  >
                    <Eye className="h-4 w-4" />
                    {showSolution ? "Hide Solution" : "Solution"}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={goPrev}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-black px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400/50 hover:text-white disabled:opacity-35 active:scale-95 transition"
                  >
                    <ChevronLeft className="h-4 w-4" /> Previous
                  </button>
                  <button
                    type="button"
                    disabled={currentIndex >= indexList.length - 1}
                    onClick={goNext}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-black px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400/50 hover:text-white disabled:opacity-35 active:scale-95 transition"
                  >
                    Next <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Solution Box */}
              {showSolution && (
                <div className="rounded-xl border border-sky-400/30 bg-sky-950/25 p-4 text-xs sm:text-sm text-slate-100 space-y-2">
                  <p className="font-display font-semibold text-sky-300">
                    Solution · Answer:{" "}
                    <span className="font-mono text-white">
                      {formattedCorrectAnswer}
                    </span>
                  </p>
                  <KaTeXRenderer text={currentQ.solution_latex} />
                
              <div className="mt-4 rounded-2xl border border-slate-800/90 bg-[#090e1c] p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-amber-300">30-Second Peer Tricks ({(tricksByQ[currentQ.id] || []).length})</span>
                  <span className="text-[11px] text-slate-400">Share fast exam shortcuts</span>
                </div>
                <div className="flex gap-2">
                  <input type="text" value={trickDraft} onChange={(e) => setTrickDraft(e.target.value)} placeholder="Write a crisp 30s shortcut or formula observation..." className="flex-1 rounded-xl border border-slate-800 bg-[#0b1122] px-3 py-1.5 text-xs text-slate-100 outline-none focus:border-amber-400" />
                  <button type="button" onClick={() => { if (!trickDraft.trim()) return; const list = [{ id: String(Date.now()), text: trickDraft.trim(), votes: 1 }, ...(tricksByQ[currentQ.id] || [])]; const next = { ...tricksByQ, [currentQ.id]: list }; setTricksByQ(next); setTrickDraft(""); try { localStorage.setItem("vajra_30s_tricks_v1", JSON.stringify(next)); } catch {} }} className="rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-bold text-slate-950">Post Trick</button>
                </div>
                {(tricksByQ[currentQ.id] || []).map((tr) => (
                  <div key={tr.id} className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#0b1122] px-3 py-2 text-xs">
                    <span className="text-slate-200">{tr.text}</span>
                    <button type="button" onClick={() => { const list = (tricksByQ[currentQ.id] || []).map((x) => x.id === tr.id ? { ...x, votes: x.votes + 1 } : x); const next = { ...tricksByQ, [currentQ.id]: list }; setTricksByQ(next); try { localStorage.setItem("vajra_30s_tricks_v1", JSON.stringify(next)); } catch {} }} className="shrink-0 rounded-lg bg-slate-800 px-2 py-1 font-mono text-[11px] text-amber-300">^ {tr.votes}</button>
                  </div>
                ))}
              </div>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {currentQ && (
        <QuestionReportModal
          questionId={currentQ.id}
          questionLabel={`${chapter.name} • Q${currentIndex + 1} (${currentQ.year}${currentQ.shift ? " " + currentQ.shift : ""})`}
          open={reportModalOpen}
          onClose={() => setReportModalOpen(false)}
        />
      )}
      {ENABLE_STRIKE_AI && currentQ && (
        <StrikeAIDrawer
          open={strikeOpen}
          onClose={() => setStrikeOpen(false)}
          questionId={currentQ.id}
          questionLabel={`${chapter.name} • Q${currentIndex + 1} (${currentQ.year}${currentQ.shift ? " " + currentQ.shift : ""})`}
          questionLatex={currentQ.question_latex}
          options={Array.isArray(currentQ.options) ? currentQ.options : []}
          solutionLatex={currentQ.solution_latex}
        />
      )}

      {/* TOP-LEFT QUESTION NUMBER NAVIGATOR POPUP */}
      {navigatorOpen && (
        <div
          onClick={() => setNavigatorOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[82dvh] w-full max-w-lg flex-col rounded-2xl border border-slate-700 bg-[#0a0a0d] p-4 sm:p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  Jump to Question
                </h3>
                <p className="text-[11px] text-slate-400">
                  {indexList.length} questions · {activeModeLabel} ({activeWindowLabel})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setNavigatorOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Quick Jump Input for Large Question Banks */}
            {indexList.length > 30 && (
              <form onSubmit={handleJumpToNumber} className="flex gap-2">
                <input
                  type="number"
                  min={1}
                  max={indexList.length}
                  value={jumpInput}
                  onChange={(e) => setJumpInput(e.target.value)}
                  placeholder={`Enter Q# (1â€“${indexList.length})`}
                  className="flex-1 rounded-xl border border-slate-700 bg-black px-3 py-1.5 font-mono text-xs text-white focus:border-sky-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition"
                >
                  Go
                </button>
              </form>
            )}

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-sky-500/40 border border-sky-400" />
                Current
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500/30 border border-emerald-400" />
                Correct
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-red-500/30 border border-red-400" />
                Wrong
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-zinc-950 border border-slate-700" />
                Unattempted
              </span>
            </div>

            {/* Scrollable Question Number Grid */}
            <div className="grid grid-cols-5 sm:grid-cols-8 gap-2 overflow-y-auto pr-1">
              {indexList.map((item, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setCurrentIndex(idx);
                      setNavigatorOpen(false);
                    }}
                    className={cn(
                      "h-9 rounded-lg border font-mono text-xs font-bold transition active:scale-95",
                      active
                        ? "border-sky-400 bg-sky-500/25 text-white"
                        : item.status === "correct"
                        ? "border-emerald-400/45 bg-emerald-500/15 text-emerald-200"
                        : item.status === "incorrect"
                        ? "border-red-400/45 bg-red-500/15 text-red-200"
                        : "border-slate-800 bg-black text-slate-300 hover:border-slate-600 hover:text-white"
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
// ===== [END SECTION] =====


