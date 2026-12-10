// ===== [SECTION: PYQ / ChapterWorkspace] =====
"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Lightbulb,
  Bookmark,
  Star,
  Flag,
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
} from "lucide-react";
import { DiagramImage } from "@/components/DiagramImage";
import { NumericalKeypad } from "@/components/NumericalKeypad";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { SkeletonCrystal } from "@/components/ui/SkeletonCrystal";
import { emitGemCredit } from "@/components/layout/GemBurstOverlay";
import {
  buildYearRangeOptions,
  type PyqFilterState,
  type PyqQuestionWithUserState,
} from "@/types/pyq.types";
import { formatStopwatch, cn } from "@/lib/utils";
import type { Chapter, Exam, Subject, Topic } from "@/types/database.types";

interface QuestionIndexItem {
  id: string;
  status: "correct" | "incorrect" | "unattempted";
  topic_id?: string | null;
  difficulty?: "easy" | "medium" | "hard";
  is_beginner?: boolean;
}

interface ChapterWorkspaceProps {
  exam: Exam;
  subject: Subject;
  chapter: Chapter;
  topics: Topic[];
  availableYears: number[];
  availableShifts: string[];
  initialRange: string;
  initialFilter?: string;
  initialTopicId?: string;
}

type LaunchMode = "all" | "beginner" | "jee_main" | "hard" | "topic";

const PAGE_SIZE = 20;

export function ChapterWorkspace({
  exam,
  subject,
  chapter,
  topics,
  initialRange,
  initialFilter,
  initialTopicId,
}: ChapterWorkspaceProps) {
  const rangeOptions = useMemo(
    () => buildYearRangeOptions(exam.started_year),
    [exam.started_year]
  );

  const hasInitialPracticeTrigger = Boolean(initialFilter || initialTopicId);
  const [viewMode, setViewMode] = useState<"dashboard" | "practice">(
    hasInitialPracticeTrigger ? "practice" : "dashboard"
  );
  const [launchMode, setLaunchMode] = useState<LaunchMode>(() => {
    if (initialTopicId) return "topic";
    if (initialFilter === "beginner") return "beginner";
    if (initialFilter === "hardest") return "hard";
    return "all";
  });
  const [selectedTopicId, setSelectedTopicId] = useState<string>(initialTopicId || "");

  const [filters, setFilters] = useState<PyqFilterState>({
    range: initialRange || "all",
    important: initialFilter === "important",
    selected: initialFilter === "selected",
    repeated: initialFilter === "repeated",
    topicId: initialTopicId || "",
    beginner: initialFilter === "beginner",
    difficulty: initialFilter === "hardest" ? "hard" : "",
    year: "",
    shift: "",
    status:
      initialFilter === "incorrect"
        ? "incorrect"
        : initialFilter === "unattempted"
        ? "unattempted"
        : "",
  });

  const [reviewLaterIds, setReviewLaterIds] = useState<Set<string>>(() => {
    if (typeof window === "undefined") return new Set();
    try {
      const raw = localStorage.getItem(`vajra_review_later_${chapter.id}`);
      return new Set(raw ? (JSON.parse(raw) as string[]) : []);
    } catch {
      return new Set();
    }
  });

  const [indexList, setIndexList] = useState<QuestionIndexItem[]>([]);
  const [questionCache, setQuestionCache] = useState<Record<string, PyqQuestionWithUserState>>({});
  const loadedPagesRef = useRef<Set<number>>(new Set());
  const inFlightPagesRef = useRef<Set<number>>(new Set());

  const [loadingInitial, setLoadingInitial] = useState(true);
  const [loadingPage, setLoadingPage] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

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

  const [elapsedSec, setElapsedSec] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState("Wrong answer key");
  const [reportDetails, setReportDetails] = useState("");
  const [reportSubmitted, setReportSubmitted] = useState(false);

  const activeRange = useMemo(
    () => rangeOptions.find((o) => o.value === filters.range) ?? rangeOptions[rangeOptions.length - 1],
    [rangeOptions, filters.range]
  );

  const buildQueryParams = useCallback(
    (page: number) => {
      const params = new URLSearchParams({
        chapterId: chapter.id,
        minYear: String(activeRange.minYear),
        page: String(page),
        pageSize: String(PAGE_SIZE),
      });
      if (filters.important) params.set("important", "true");
      if (filters.selected) params.set("selected", "true");
      if (filters.repeated) params.set("repeated", "true");
      if (filters.beginner) params.set("beginner", "true");
      if (filters.topicId) params.set("topicId", filters.topicId);
      if (filters.difficulty) params.set("difficulty", filters.difficulty);
      if (filters.year) params.set("year", filters.year);
      if (filters.shift) params.set("shift", filters.shift);
      if (filters.status) params.set("status", filters.status);
      return params;
    },
    [chapter.id, filters, activeRange.minYear]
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
        const res = await fetch(`/api/pyq/questions?${params.toString()}`);
        if (!res.ok) throw new Error("Failed to load questions from database.");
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

  useEffect(() => {
    loadedPagesRef.current = new Set();
    inFlightPagesRef.current = new Set();
    fetchPage(1, true);
  }, [fetchPage]);

  useEffect(() => {
    if (viewMode !== "practice" || indexList.length === 0) return;
    const neededPage = Math.floor(currentIndex / PAGE_SIZE) + 1;
    if (!loadedPagesRef.current.has(neededPage)) {
      fetchPage(neededPage, false);
    }

    const posInBatch = currentIndex % PAGE_SIZE;
    const nextPage = neededPage + 1;
    const hasNextPage = neededPage * PAGE_SIZE < indexList.length;
    if (posInBatch >= 12 && hasNextPage && !loadedPagesRef.current.has(nextPage)) {
      fetchPage(nextPage, false);
    }
  }, [viewMode, currentIndex, indexList.length, fetchPage]);

  const currentMeta = indexList[currentIndex] ?? null;
  const currentQ = currentMeta ? questionCache[currentMeta.id] ?? null : null;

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
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || reportOpen) return;

      if (e.key === "ArrowLeft") {
        goPrev();
      } else if (e.key === "ArrowRight") {
        goNext();
      } else if (currentQ && currentQ.question_type === "mcq") {
        const keyMap: Record<string, string> = {
          "1": "A",
          a: "A",
          A: "A",
          "2": "B",
          b: "B",
          B: "B",
          "3": "C",
          c: "C",
          C: "C",
          "4": "D",
          d: "D",
          D: "D",
        };
        const chosen = keyMap[e.key];
        if (chosen && currentQ.options.some((o) => o.key === chosen)) {
          setSelectedMcq(chosen);
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [viewMode, goPrev, goNext, currentQ, reportOpen]);

  const launchPracticeMode = (mode: LaunchMode, topicId = "") => {
    setLaunchMode(mode);
    setSelectedTopicId(topicId);
    setFilters((prev) => ({
      ...prev,
      important: false,
      selected: false,
      repeated: false,
      status: "",
      year: "",
      shift: "",
      beginner: mode === "beginner",
      difficulty: mode === "hard" ? "hard" : mode === "jee_main" ? "medium" : "",
      topicId: mode === "topic" ? topicId : "",
    }));
    setCurrentIndex(0);
    setViewMode("practice");
  };

  const topicCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of indexList) {
      if (item.topic_id) {
        map.set(item.topic_id, (map.get(item.topic_id) ?? 0) + 1);
      }
    }
    return map;
  }, [indexList]);

  const handleToggleReviewLater = () => {
    if (!currentQ) return;
    setReviewLaterIds((prev) => {
      const next = new Set(prev);
      if (next.has(currentQ.id)) next.delete(currentQ.id);
      else next.add(currentQ.id);
      try {
        localStorage.setItem(`vajra_review_later_${chapter.id}`, JSON.stringify([...next]));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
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
      instantCorrect = answerPayload.trim().toUpperCase() === targetVal.trim().toUpperCase();
    } else if (q.question_type === "multi_correct" && Array.isArray(answerPayload)) {
      const rawVals = Array.isArray(expected.values)
        ? expected.values.map((v) => String(v).toUpperCase())
        : [];
      const expSet = new Set(rawVals);
      const gotSet = new Set(answerPayload.map((v) => v.toUpperCase()));
      instantCorrect = expSet.size === gotSet.size && [...expSet].every((v) => gotSet.has(v));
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

    setQuestionCache((prev) => {
      const cached = prev[qId] ?? q;
      return {
        ...prev,
        [qId]: {
          ...cached,
          userAttempt: { is_correct: instantCorrect, selected_answer: answerPayload },
        } as PyqQuestionWithUserState,
      };
    });

    setIndexList((prev) =>
      prev.map((item, i) =>
        i === currentIndex ? { ...item, status: instantCorrect ? "correct" : "incorrect" } : item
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
        setQuestionCache((prev) => {
          const cached = prev[qId] ?? q;
          return {
            ...prev,
            [qId]: {
              ...cached,
              userAttempt: { is_correct: serverCorrect, selected_answer: answerPayload },
            } as PyqQuestionWithUserState,
          };
        });
        setIndexList((prev) =>
          prev.map((item, i) =>
            i === currentIndex
              ? { ...item, status: serverCorrect ? "correct" : "incorrect" }
              : item
          )
        );
      }
    } catch {
      // keep instant local feedback if request is delayed
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleBookmark = async (listType: "selected" | "important") => {
    if (!currentQ) return;
    const q = currentQ;
    const qId = q.id;
    const res = await fetch("/api/pyq/bookmark", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId: qId, listType }),
    });
    if (res.ok) {
      const { active } = await res.json();
      setQuestionCache((prev) => {
        const cached = prev[qId] ?? q;
        return {
          ...prev,
          [qId]: {
            ...cached,
            isBookmarkedSelected:
              listType === "selected" ? active : cached.isBookmarkedSelected,
            isMarkedImportant: listType === "important" ? active : cached.isMarkedImportant,
          },
        };
      });
    }
  };

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentQ) return;
    const res = await fetch("/api/pyq/report", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        questionId: currentQ.id,
        reason: reportReason,
        details: reportDetails,
      }),
    });
    if (res.ok) {
      setReportSubmitted(true);
      setTimeout(() => {
        setReportOpen(false);
        setReportSubmitted(false);
        setReportDetails("");
      }, 1000);
    }
  };

  const solvedInSet = indexList.filter((item) => item.status === "correct").length;
  const setProgressPct =
    indexList.length > 0 ? Math.round((solvedInSet / indexList.length) * 100) : 0;
  const isReviewLater = currentQ ? reviewLaterIds.has(currentQ.id) : false;

  const activeModeLabel =
    launchMode === "beginner"
      ? "Easy / Beginner"
      : launchMode === "jee_main"
      ? "JEE Main Level"
      : launchMode === "hard"
      ? "Hard"
      : launchMode === "topic"
      ? topics.find((t) => t.id === selectedTopicId)?.name || "Topic-wise"
      : "All Chapter PYQs";

  // ============================================================================
  // 1. CHAPTER DASHBOARD (DEFAULT FIRST VIEW WHEN CLICKING A CHAPTER)
  // ============================================================================
  if (viewMode === "dashboard") {
    return (
      <div className="space-y-6 pb-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link
              href={`/pyq/${exam.slug}/${subject.slug}?range=${filters.range}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition mb-1.5"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to {subject.name} Chapters
            </Link>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              {chapter.name}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-400">
              {exam.name} · Class {chapter.class_level} · Weightage{" "}
              <span className="font-mono font-semibold text-cyan-300">
                ~{chapter.weightage_pct}%
              </span>{" "}
              · Window: <span className="text-slate-200">{activeRange.label}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => launchPracticeMode("all")}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 hover:bg-sky-400 transition active:scale-95"
          >
            <BookOpen className="h-4 w-4" /> Start All Chapter PYQs
          </button>
        </div>

        {/* Chapter Analysis Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/90 p-4">
            <p className="text-[11px] uppercase tracking-wider text-slate-400">Available PYQs</p>
            <p className="mt-1 font-mono text-2xl font-bold text-white">
              {loadingInitial ? "…" : indexList.length}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/90 p-4">
            <p className="text-[11px] uppercase tracking-wider text-slate-400">Exam Weightage</p>
            <p className="mt-1 font-mono text-2xl font-bold text-cyan-300">
              ~{chapter.weightage_pct}%
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/90 p-4">
            <p className="text-[11px] uppercase tracking-wider text-slate-400">Topics Covered</p>
            <p className="mt-1 font-mono text-2xl font-bold text-violet-300">{topics.length}</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/90 p-4">
            <p className="text-[11px] uppercase tracking-wider text-slate-400">Solved in Window</p>
            <p className="mt-1 font-mono text-2xl font-bold text-emerald-300">
              {solvedInSet} <span className="text-xs text-slate-400">({setProgressPct}%)</span>
            </p>
          </div>
        </div>

        {/* Level & Mode Launchers */}
        <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/90 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 font-display text-sm sm:text-base font-semibold text-white">
              <Sparkles className="h-4 w-4 text-sky-400" /> Choose Practice Mode
            </h2>
            <span className="text-xs text-slate-400">Opens clean distraction-free practice</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => launchPracticeMode("beginner")}
              className="group rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-left hover:border-emerald-400 transition"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-emerald-300">
                  Easy / Beginner
                </span>
                <Target className="h-4 w-4 text-emerald-300" />
              </div>
              <p className="mt-1 text-xs text-slate-300">
                Build fundamentals and confidence with starter &amp; beginner-tagged PYQs.
              </p>
            </button>

            <button
              type="button"
              onClick={() => launchPracticeMode("jee_main")}
              className="group rounded-xl border border-sky-500/30 bg-sky-500/10 p-4 text-left hover:border-sky-400 transition"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-sky-300">
                  JEE Main Level
                </span>
                <Layers className="h-4 w-4 text-sky-300" />
              </div>
              <p className="mt-1 text-xs text-slate-300">
                Standard JEE Main core difficulty &amp; exam-pace problem solving.
              </p>
            </button>

            <button
              type="button"
              onClick={() => launchPracticeMode("hard")}
              className="group rounded-xl border border-pink-500/30 bg-pink-500/10 p-4 text-left hover:border-pink-400 transition"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-pink-300">Hard</span>
                <Flame className="h-4 w-4 text-pink-300" />
              </div>
              <p className="mt-1 text-xs text-slate-300">
                High-challenge multi-concept &amp; tough PYQs for rank push.
              </p>
            </button>
          </div>
        </div>

        {/* Topics in This Chapter & Topic-Wise Launch */}
        <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/90 p-5 space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-sm sm:text-base font-semibold text-white">
              Topics in {chapter.name} ({topics.length})
            </h2>
            <span className="text-xs text-slate-400">Select a topic to practice topic-wise</span>
          </div>

          {topics.length === 0 ? (
            <p className="text-xs text-slate-400 py-4">
              No sub-topics mapped yet for this chapter. Use &ldquo;Start All Chapter PYQs&rdquo; or a
              difficulty mode above.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {topics.map((topic) => {
                const count = topicCounts.get(topic.id) ?? 0;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    onClick={() => launchPracticeMode("topic", topic.id)}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-left hover:border-sky-400/50 transition"
                  >
                    <span className="text-xs sm:text-sm font-medium text-slate-100 truncate">
                      {topic.name}
                    </span>
                    <span className="shrink-0 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 font-mono text-xs font-semibold text-sky-300">
                      {count} Qs
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    );
  }

  // ============================================================================
  // 2. CLEAN PYQ PRACTICE SCREEN (NO COMBINABLE FILTER BARS)
  // ============================================================================
  return (
    <div className="space-y-4 pb-10">
      {/* Clean Practice Header: Back to Chapter Dashboard + Mode + Progress */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={() => setViewMode("dashboard")}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition mb-1"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to {chapter.name} Dashboard
          </button>
          <h1 className="font-display text-lg sm:text-xl font-bold text-white">
            {chapter.name}{" "}
            <span className="ml-1.5 rounded-md border border-sky-400/30 bg-sky-500/10 px-2 py-0.5 text-xs font-medium text-sky-300">
              {activeModeLabel}
            </span>
          </h1>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#0F172A]/90 px-3.5 py-2">
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-wider text-slate-400">Progress</p>
            <p className="font-mono text-xs font-semibold text-white">
              {solvedInSet} / {indexList.length} ({setProgressPct}%)
            </p>
          </div>
          <div className="h-2 w-16 overflow-hidden rounded-full bg-slate-800">
            <div
              style={{ width: `${setProgressPct}%` }}
              className="h-full rounded-full bg-emerald-400 transition-all duration-200"
            />
          </div>
        </div>
      </div>

      {loadingInitial && <SkeletonCrystal className="h-80 w-full" />}

      {!loadingInitial && fetchError && (
        <div className="rounded-2xl border border-red-500/40 bg-[#0F172A] p-6 text-center space-y-3">
          <p className="text-sm text-red-200">{fetchError}</p>
          <button
            type="button"
            onClick={() => fetchPage(1, true)}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
          >
            Retry
          </button>
        </div>
      )}

      {!loadingInitial && !fetchError && indexList.length === 0 && (
        <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/90 p-8 text-center space-y-3">
          <p className="font-display text-base font-semibold text-white">
            No PYQs available for this mode yet.
          </p>
          <button
            type="button"
            onClick={() => setViewMode("dashboard")}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:border-sky-400/50 transition"
          >
            Back to Chapter Dashboard
          </button>
        </div>
      )}

      {/* QUESTION PLAYER */}
      {!loadingInitial && !fetchError && indexList.length > 0 && (
        <div className="space-y-4">
          {/* Question Index Strip */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {indexList.map((item, idx) => {
                const active = idx === currentIndex;
                const markedReview = reviewLaterIds.has(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={cn(
                      "relative h-8 min-w-[34px] rounded-lg px-2 font-mono text-xs font-semibold border transition shrink-0",
                      active
                        ? "border-sky-400 bg-sky-500/20 text-white"
                        : item.status === "correct"
                        ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                        : item.status === "incorrect"
                        ? "border-red-400/40 bg-red-500/15 text-red-200"
                        : "border-slate-800 bg-slate-950 text-slate-400 hover:text-white"
                    )}
                  >
                    {idx + 1}
                    {markedReview && (
                      <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-purple-400" />
                    )}
                  </button>
                );
              })}
            </div>
            <span className="hidden md:inline font-mono text-[11px] text-slate-400 shrink-0">
              Q {currentIndex + 1} of {indexList.length}
            </span>
          </div>

          {!currentQ || loadingPage ? (
            <SkeletonCrystal className="h-80 w-full" />
          ) : (
            <motion.div
              key={currentQ.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.08, ease: "easeOut" }}
              className="rounded-2xl border border-slate-800 bg-[#0F172A]/95 p-5 sm:p-6 space-y-4 shadow-xl"
            >
              {/* Top Metadata & Action Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3.5">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-lg border border-sky-400/30 bg-sky-500/10 px-2.5 py-1 font-mono font-semibold text-sky-300">
                    {exam.short_name} {currentQ.year}
                    {currentQ.exam_date ? ` · ${currentQ.exam_date}` : ""}
                    {currentQ.shift ? ` · ${currentQ.shift}` : ""}
                  </span>

                  <span
                    className={cn(
                      "rounded-md px-2 py-0.5 text-[11px] font-medium capitalize",
                      currentQ.difficulty === "easy"
                        ? "bg-emerald-500/15 text-emerald-300"
                        : currentQ.difficulty === "hard"
                        ? "bg-pink-500/15 text-pink-300"
                        : "bg-amber-500/15 text-amber-300"
                    )}
                  >
                    {currentQ.difficulty}
                  </span>

                  {currentQ.topicName && (
                    <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">
                      {currentQ.topicName}
                    </span>
                  )}
                </div>

                {/* Stopwatch + Review Later + Hint + Bookmark + Important + Report */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-950 px-2.5 py-1">
                    <button
                      type="button"
                      onClick={() => setTimerRunning((r) => !r)}
                      title={timerRunning ? "Pause stopwatch" : "Tap to start stopwatch"}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-400 hover:text-white"
                    >
                      {timerRunning ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Play className="h-3.5 w-3.5" />
                      )}
                      {formatStopwatch(elapsedSec)}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTimerRunning(false);
                        setElapsedSec(0);
                      }}
                      aria-label="Reset stopwatch"
                      title="Reset stopwatch"
                      className="ml-1 text-slate-400 hover:text-white"
                    >
                      <RotateCcw className="h-3 w-3" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleToggleReviewLater}
                    title="Mark for Review Later"
                    aria-label="Toggle Review Later"
                    className={cn(
                      "inline-flex h-8 items-center gap-1 rounded-xl border px-2.5 text-xs font-medium transition",
                      isReviewLater
                        ? "border-purple-400 bg-purple-500/20 text-purple-200"
                        : "border-slate-700 bg-slate-900 text-slate-300 hover:border-purple-400/50 hover:text-purple-200"
                    )}
                  >
                    <span className="hidden sm:inline">
                      {isReviewLater ? "Reviewing" : "Review Later"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowHint((h) => !h)}
                    title="Show formula / concept hint"
                    aria-label="Toggle hint"
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-xl border transition",
                      showHint
                        ? "border-amber-400 bg-amber-400/20 text-amber-300"
                        : "border-slate-700 bg-slate-900 text-slate-300 hover:border-amber-400/50 hover:text-amber-300"
                    )}
                  >
                    <Lightbulb className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleBookmark("selected")}
                    title="Bookmark to Revision List"
                    aria-label="Bookmark question"
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-xl border transition",
                      currentQ.isBookmarkedSelected
                        ? "border-sky-400 bg-sky-500/20 text-sky-300"
                        : "border-slate-700 bg-slate-900 text-slate-300 hover:text-sky-300"
                    )}
                  >
                    <Bookmark className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleBookmark("important")}
                    title="Mark Important"
                    aria-label="Mark question important"
                    className={cn(
                      "flex h-8 w-8 items-center justify-center rounded-xl border transition",
                      currentQ.isMarkedImportant
                        ? "border-amber-400 bg-amber-400/20 text-amber-300"
                        : "border-slate-700 bg-slate-900 text-slate-300 hover:text-amber-300"
                    )}
                  >
                    <Star className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setReportOpen(true)}
                    title="Report an error in this question"
                    aria-label="Report question error"
                    className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-400 hover:border-red-400/50 hover:text-red-300 transition"
                  >
                    <Flag className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {showHint && (
                <div className="rounded-xl border border-amber-400/35 bg-amber-400/10 p-3 text-xs sm:text-sm text-amber-100">
                  <p className="font-semibold text-amber-300 mb-1 flex items-center gap-1.5">
                    <Lightbulb className="h-4 w-4" /> Key Formula / Concept Hint
                  </p>
                  <KaTeXRenderer text={currentQ.hint_latex} />
                </div>
              )}

              {/* Question Stem */}
              <div className="text-sm sm:text-base text-white">
                <KaTeXRenderer text={currentQ.question_latex} />
                {(currentQ as { question_image_url?: string | null }).question_image_url && (
                  <div className="mt-2.5">
                    <DiagramImage
                      src={(currentQ as { question_image_url?: string | null }).question_image_url!}
                      alt="Question diagram"
                    />
                  </div>
                )}
              </div>

              {/* Options or Centered Numerical Keypad */}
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
                      (expectedObj?.value === opt.key || expectedObj?.values?.includes(opt.key));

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
                          "flex items-center gap-3 rounded-xl border p-3.5 text-left text-xs sm:text-sm transition active:scale-[0.99]",
                          isCorrectOpt
                            ? "border-emerald-400 bg-emerald-500/15 text-white"
                            : isSelected
                            ? "border-sky-400 bg-sky-500/15 text-white"
                            : "border-slate-800 bg-slate-950/80 text-slate-200 hover:border-slate-700"
                        )}
                      >
                        <span
                          className={cn(
                            "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold border",
                            isSelected
                              ? "border-sky-400 bg-sky-500/25 text-white"
                              : "border-slate-700 text-slate-400"
                          )}
                        >
                          {opt.key}
                        </span>
                        <div className="flex-1">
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

              {/* Answer Verification Banner + +1 Diamond */}
              {feedback && (
                <div
                  className={cn(
                    "flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 text-xs sm:text-sm font-medium",
                    feedback.isCorrect
                      ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                      : "border-red-400/40 bg-red-500/15 text-red-200"
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    {feedback.isCorrect ? (
                      <>
                        <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                        <span>Correct! Well solved.</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-5 w-5 text-red-400 shrink-0" />
                        <span>
                          Incorrect — added to your Error Notebook for revision. Review the solution
                          below.
                        </span>
                      </>
                    )}
                  </div>

                  {feedback.isCorrect && feedback.gemsAwarded > 0 && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 font-mono text-xs font-bold text-cyan-200">
                      <Gem className="h-3.5 w-3.5 text-cyan-300" /> +{feedback.gemsAwarded} Diamond
                    </span>
                  )}
                </div>
              )}

              {/* Bottom Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleSubmitAnswer}
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-50 transition active:scale-95"
                  >
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                    Submit Answer
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowSolution((s) => !s)}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs sm:text-sm font-medium text-slate-200 hover:border-slate-600 transition"
                  >
                    <Eye className="h-4 w-4" />
                    {showSolution ? "Hide Solution" : "View Solution"}
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={currentIndex === 0}
                    onClick={goPrev}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-medium text-slate-300 hover:border-sky-400/50 hover:text-white disabled:opacity-40 transition active:scale-95"
                  >
                    <ChevronLeft className="h-4 w-4" /> Previous
                  </button>
                  <button
                    type="button"
                    disabled={currentIndex >= indexList.length - 1}
                    onClick={goNext}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-medium text-slate-300 hover:border-sky-400/50 hover:text-white disabled:opacity-40 transition active:scale-95"
                  >
                    Next <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Step-by-Step Solution */}
              {showSolution && (
                <div className="rounded-xl border border-sky-400/30 bg-sky-950/25 p-4 text-xs sm:text-sm text-slate-100 space-y-2">
                  <p className="font-display font-semibold text-sky-300">
                    Step-by-Step Solution (Correct Answer:{" "}
                    <span className="font-mono text-white">
                      {"value" in currentQ.correct_answer
                        ? currentQ.correct_answer.value
                        : "values" in currentQ.correct_answer
                        ? currentQ.correct_answer.values.join(", ")
                        : currentQ.correct_answer.numeric}
                    </span>
                    )
                  </p>
                  <KaTeXRenderer text={currentQ.solution_latex} />
                </div>
              )}
            </motion.div>
          )}
        </div>
      )}

      {/* Report Error Modal */}
      {reportOpen && currentQ && (
        <div
          onClick={() => setReportOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#0F172A] p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-white">Report Question Issue</h3>
              <button onClick={() => setReportOpen(false)} className="text-slate-400 hover:text-white">
                <X className="h-4 w-4" />
              </button>
            </div>

            {reportSubmitted ? (
              <p className="py-4 text-center text-sm text-emerald-300">
                ✓ Thank you! Our academic team will review this PYQ.
              </p>
            ) : (
              <form onSubmit={handleReportSubmit} className="space-y-3">
                <select
                  value={reportReason}
                  onChange={(e) => setReportReason(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2.5 text-xs text-white"
                >
                  <option>Wrong answer key</option>
                  <option>LaTeX / symbol formatting error</option>
                  <option>Incorrect year or shift tag</option>
                  <option>Incomplete solution explanation</option>
                </select>
                <textarea
                  rows={3}
                  value={reportDetails}
                  onChange={(e) => setReportDetails(e.target.value)}
                  placeholder="Optional details..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder:text-slate-500"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-sky-500 py-2.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition"
                >
                  Submit Report
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
// ===== [END SECTION] =====
