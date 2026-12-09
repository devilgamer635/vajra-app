// ===== [SECTION: PYQ / ChapterWorkspace] =====
"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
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
  Filter,
  Loader2,
  X,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { NeonButton } from "@/components/ui/NeonButton";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { SkeletonCrystal } from "@/components/ui/SkeletonCrystal";
import { emitGemCredit } from "@/components/layout/GemBurstOverlay";
import { buildYearRangeOptions, type PyqFilterState, type PyqQuestionWithUserState } from "@/types/pyq.types";
import { formatStopwatch, cn } from "@/lib/utils";
import type { Chapter, Exam, Subject, Topic } from "@/types/database.types";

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

export function ChapterWorkspace({
  exam,
  subject,
  chapter,
  topics,
  availableYears,
  availableShifts,
  initialRange,
  initialFilter,
  initialTopicId,
}: ChapterWorkspaceProps) {
  const rangeOptions = useMemo(() => buildYearRangeOptions(exam.started_year), [exam.started_year]);

  // Step 6: Combinable Filter State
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

  const [questions, setQuestions] = useState<PyqQuestionWithUserState[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Step 7: Question Interaction States
  const [selectedMcq, setSelectedMcq] = useState<string>("");
  const [selectedMulti, setSelectedMulti] = useState<string[]>([]);
  const [numericalInput, setNumericalInput] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; correctAnswer: unknown } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  // Stopwatch state (starts at 00:00:00, starts when tapped)
  const [elapsedSec, setElapsedSec] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  // Report an Error Modal state
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState("Wrong answer key");
  const [reportDetails, setReportDetails] = useState("");
  const [reportSubmitted, setReportSubmitted] = useState(false);

  // Fetch filtered questions from PostgreSQL via `/api/pyq/questions`
  const loadQuestions = useCallback(async () => {
    setLoading(true);
    setFetchError(null);
    try {
      const activeRange =
        rangeOptions.find((o) => o.value === filters.range) ?? rangeOptions[rangeOptions.length - 1];

      const params = new URLSearchParams({
        chapterId: chapter.id,
        minYear: String(activeRange.minYear),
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

      const res = await fetch(`/api/pyq/questions?${params.toString()}`);
      if (!res.ok) throw new Error("Failed to load questions from database.");
      const data = await res.json();
      setQuestions(data.questions ?? []);
      setCurrentIndex(0);
    } catch (err) {
      setFetchError((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, [chapter.id, filters, rangeOptions]);

  useEffect(() => {
    loadQuestions();
  }, [loadQuestions]);

  const currentQ = questions[currentIndex] ?? null;

  // Reset per-question UI state when moving to another PYQ
  useEffect(() => {
    setSelectedMcq("");
    setSelectedMulti([]);
    setNumericalInput("");
    setFeedback(null);
    setShowHint(false);
    setShowSolution(false);
    setElapsedSec(0);
    setTimerRunning(false);
  }, [currentIndex, currentQ?.id]);

  // Stopwatch tick
  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const toggleFilterBool = (key: "important" | "selected" | "repeated" | "beginner") => {
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetAllFilters = () => {
    setFilters({
      range: initialRange || "all",
      important: false,
      selected: false,
      repeated: false,
      topicId: "",
      beginner: false,
      difficulty: "",
      year: "",
      shift: "",
      status: "",
    });
  };

  // Submit student's answer
  const handleSubmitAnswer = async () => {
    if (!currentQ) return;
    const answerPayload =
      currentQ.question_type === "mcq"
        ? selectedMcq
        : currentQ.question_type === "multi_correct"
        ? selectedMulti
        : numericalInput.trim();

    if (
      (typeof answerPayload === "string" && !answerPayload) ||
      (Array.isArray(answerPayload) && answerPayload.length === 0)
    ) {
      return;
    }

    setTimerRunning(false);
    setSubmitting(true);
    try {
      const res = await fetch("/api/pyq/attempt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId: currentQ.id,
          answer: answerPayload,
          timeSpentSec: elapsedSec,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setFeedback({ isCorrect: data.isCorrect, correctAnswer: data.correctAnswer });
        setShowSolution(true);
        if (data.gemResult?.awarded > 0) {
          emitGemCredit(data.gemResult);
        }
        // Update local attempt badge
        setQuestions((prev) =>
          prev.map((item, i) =>
            i === currentIndex
              ? { ...item, userAttempt: { is_correct: data.isCorrect, selected_answer: answerPayload } }
              : item
          )
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Toggle Bookmark ("selected") or Mark Important ("important")
  const handleToggleBookmark = async (listType: "selected" | "important") => {
    if (!currentQ) return;
    const res = await fetch("/api/pyq/bookmark", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ questionId: currentQ.id, listType }),
    });
    if (res.ok) {
      const { active } = await res.json();
      setQuestions((prev) =>
        prev.map((item, i) =>
          i === currentIndex
            ? {
                ...item,
                isBookmarkedSelected: listType === "selected" ? active : item.isBookmarkedSelected,
                isMarkedImportant: listType === "important" ? active : item.isMarkedImportant,
              }
            : item
        )
      );
    }
  };

  // Submit Error Report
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
      }, 1200);
    }
  };

  return (
    <div className="space-y-5 pb-10">
      {/* Top Breadcrumb & Back Option */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href={`/pyq/${exam.slug}/${subject.slug}?range=${filters.range}`}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-vajra-cyan transition mb-1.5"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to {subject.name} Chapters
          </Link>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-white">
            {chapter.name}{" "}
            <span className="text-xs font-normal text-slate-400">
              ({exam.short_name} · Class {chapter.class_level})
            </span>
          </h1>
        </div>

        <span className="rounded-xl border border-white/10 bg-slate-950/60 px-3 py-1.5 font-mono text-xs text-slate-300">
          {questions.length} matching {questions.length === 1 ? "PYQ" : "PYQs"}
        </span>
      </div>

      {/* STEP 6: COMBINABLE DATABASE-SIDE FILTER BAR */}
      <GlassCard prismBorder={false} shimmer={false} glowColor="none" className="p-4 border border-white/10 space-y-3">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-300">
            <Filter className="h-3.5 w-3.5 text-vajra-cyan" /> Combinable PYQ Filters
          </span>
          <button
            type="button"
            onClick={resetAllFilters}
            className="text-xs text-slate-400 hover:text-vajra-cyan transition"
          >
            Reset Filters
          </button>
        </div>

        {/* Toggle Pills */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={resetAllFilters}
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-medium border transition",
              !filters.important &&
                !filters.selected &&
                !filters.repeated &&
                !filters.beginner &&
                !filters.difficulty &&
                !filters.status &&
                !filters.topicId &&
                !filters.year &&
                !filters.shift
                ? "border-vajra-cyan bg-vajra-cyan/15 text-white"
                : "border-white/10 bg-slate-950/60 text-slate-400 hover:text-white"
            )}
          >
            All PYQs
          </button>

          {[
            { key: "important" as const, label: "Important" },
            { key: "selected" as const, label: "Selected (Bookmarked)" },
            { key: "repeated" as const, label: "Repeated PYQs" },
            { key: "beginner" as const, label: "Beginner Level" },
          ].map((pill) => (
            <button
              key={pill.key}
              type="button"
              onClick={() => toggleFilterBool(pill.key)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium border transition",
                filters[pill.key]
                  ? "border-vajra-cyan bg-vajra-cyan/15 text-white"
                  : "border-white/10 bg-slate-950/60 text-slate-400 hover:text-white"
              )}
            >
              {pill.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() =>
              setFilters((p) => ({ ...p, difficulty: p.difficulty === "hard" ? "" : "hard" }))
            }
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-medium border transition",
              filters.difficulty === "hard"
                ? "border-pink-400 bg-pink-500/15 text-pink-200"
                : "border-white/10 bg-slate-950/60 text-slate-400 hover:text-white"
            )}
          >
            Hardest
          </button>

          <button
            type="button"
            onClick={() =>
              setFilters((p) => ({
                ...p,
                status: p.status === "unattempted" ? "" : "unattempted",
              }))
            }
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-medium border transition",
              filters.status === "unattempted"
                ? "border-sky-400 bg-sky-500/15 text-sky-200"
                : "border-white/10 bg-slate-950/60 text-slate-400 hover:text-white"
            )}
          >
            Unattempted
          </button>

          <button
            type="button"
            onClick={() =>
              setFilters((p) => ({
                ...p,
                status: p.status === "incorrect" ? "" : "incorrect",
              }))
            }
            className={cn(
              "rounded-lg px-3 py-1.5 text-xs font-medium border transition",
              filters.status === "incorrect"
                ? "border-amber-400 bg-amber-500/15 text-amber-200"
                : "border-white/10 bg-slate-950/60 text-slate-400 hover:text-white"
            )}
          >
            Incorrect
          </button>
        </div>

        {/* Dropdown Selectors: Topic-wise, Year-wise, Shift-wise */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
          <select
            aria-label="Filter by Topic"
            value={filters.topicId}
            onChange={(e) => setFilters((p) => ({ ...p, topicId: e.target.value }))}
            className="rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2 text-xs text-slate-200 focus:border-vajra-cyan focus:outline-none"
          >
            <option value="">Topic-wise: All Topics</option>
            {topics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by Year"
            value={filters.year}
            onChange={(e) => setFilters((p) => ({ ...p, year: e.target.value }))}
            className="rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2 text-xs text-slate-200 focus:border-vajra-cyan focus:outline-none"
          >
            <option value="">Year-wise: All Years in Range</option>
            {availableYears.map((yr) => (
              <option key={yr} value={String(yr)}>
                {yr}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by Shift"
            value={filters.shift}
            onChange={(e) => setFilters((p) => ({ ...p, shift: e.target.value }))}
            className="rounded-xl border border-white/10 bg-slate-950/80 px-3 py-2 text-xs text-slate-200 focus:border-vajra-cyan focus:outline-none"
          >
            <option value="">Shift-wise: All Shifts</option>
            {availableShifts.map((sh) => (
              <option key={sh} value={sh}>
                {sh}
              </option>
            ))}
          </select>
        </div>
      </GlassCard>

      {/* LOADING / ERROR / EMPTY STATES */}
      {loading && <SkeletonCrystal className="h-80 w-full" />}

      {!loading && fetchError && (
        <GlassCard prismBorder={false} shimmer={false} className="p-6 border border-red-500/40 text-center">
          <p className="text-sm text-red-200">{fetchError}</p>
          <NeonButton size="sm" variant="secondary" onClick={loadQuestions} className="mt-3">
            Retry
          </NeonButton>
        </GlassCard>
      )}

      {!loading && !fetchError && questions.length === 0 && (
        <GlassCard prismBorder={false} shimmer={false} className="p-8 border border-white/10 text-center space-y-3">
          <p className="font-display text-base font-semibold text-white">
            No PYQs matched your combined filter selection.
          </p>
          <p className="text-xs text-slate-400">
            Try clearing one or more filters or expanding the year range.
          </p>
          <NeonButton size="sm" variant="secondary" onClick={resetAllFilters}>
            Show All Chapter PYQs
          </NeonButton>
        </GlassCard>
      )}

      {/* STEP 7: QUESTION PLAYER SCREEN */}
      {!loading && !fetchError && currentQ && (
        <div className="space-y-4">
          {/* Question Number Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {questions.map((q, idx) => {
              const active = idx === currentIndex;
              const attempted = q.userAttempt;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={cn(
                    "h-8 min-w-[34px] rounded-lg px-2 font-mono text-xs font-semibold border transition shrink-0",
                    active
                      ? "border-vajra-cyan bg-vajra-cyan/20 text-white"
                      : attempted?.is_correct
                      ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                      : attempted && !attempted.is_correct
                      ? "border-red-400/40 bg-red-500/15 text-red-200"
                      : "border-white/10 bg-slate-950/60 text-slate-400 hover:text-white"
                  )}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <GlassCard prismBorder={false} shimmer={false} glowColor="none" className="p-5 sm:p-6 border border-white/10 space-y-5">
            {/* Top Metadata Bar: Year/Date/Shift + Stopwatch + Hint Bulb + Bookmark/Important/Report */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              {/* Exact Year, Date, and Shift Badge */}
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
                  <span className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[11px] text-slate-300">
                    {currentQ.topicName}
                  </span>
                )}
              </div>

              {/* Stopwatch (00:00:00, starts when tapped, pause & reset) + Action Icons */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-slate-950/80 px-2.5 py-1">
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    title={timerRunning ? "Pause stopwatch" : "Tap to start stopwatch"}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-vajra-cyan hover:text-white"
                  >
                    {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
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

                {/* Small Bulb Icon for Hint */}
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  title="Show formula / concept hint"
                  aria-label="Toggle hint"
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-xl border transition",
                    showHint
                      ? "border-amber-400 bg-amber-400/20 text-amber-300"
                      : "border-white/15 bg-white/[0.04] text-slate-300 hover:border-amber-400/50 hover:text-amber-300"
                  )}
                >
                  <Lightbulb className="h-4 w-4" />
                </button>

                {/* Bookmark (Selected) */}
                <button
                  type="button"
                  onClick={() => handleToggleBookmark("selected")}
                  title="Bookmark to Revision List"
                  aria-label="Bookmark question"
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-xl border transition",
                    currentQ.isBookmarkedSelected
                      ? "border-vajra-cyan bg-vajra-cyan/20 text-vajra-cyan"
                      : "border-white/15 bg-white/[0.04] text-slate-300 hover:text-vajra-cyan"
                  )}
                >
                  <Bookmark className="h-4 w-4" />
                </button>

                {/* Mark Important */}
                <button
                  type="button"
                  onClick={() => handleToggleBookmark("important")}
                  title="Mark Important"
                  aria-label="Mark question important"
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-xl border transition",
                    currentQ.isMarkedImportant
                      ? "border-amber-400 bg-amber-400/20 text-amber-300"
                      : "border-white/15 bg-white/[0.04] text-slate-300 hover:text-amber-300"
                  )}
                >
                  <Star className="h-4 w-4" />
                </button>

                {/* Report Error */}
                <button
                  type="button"
                  onClick={() => setReportOpen(true)}
                  title="Report an error in this question"
                  aria-label="Report question error"
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-400 hover:border-red-400/50 hover:text-red-300 transition"
                >
                  <Flag className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Hint Box (Formula / Concept without giving away the answer) */}
            {showHint && (
              <div className="rounded-xl border border-amber-400/35 bg-amber-400/10 p-3.5 text-xs sm:text-sm text-amber-100">
                <p className="font-semibold text-amber-300 mb-1 flex items-center gap-1.5">
                  <Lightbulb className="h-4 w-4" /> Key Formula / Concept Hint
                </p>
                <KaTeXRenderer text={currentQ.hint_latex} />
              </div>
            )}

            {/* Question Stem (KaTeX Rendered) */}
            <div className="text-sm sm:text-base text-white">
              <KaTeXRenderer text={currentQ.question_latex} />
            </div>

            {/* Answer Input Area (MCQ / Multi-Correct / Numerical) */}
            {currentQ.question_type === "numerical" ? (
              <div className="max-w-xs">
                <label htmlFor="num-ans" className="block text-xs font-medium text-slate-400 mb-1.5">
                  Enter Numerical Value
                </label>
                <input
                  id="num-ans"
                  type="number"
                  step="any"
                  value={numericalInput}
                  onChange={(e) => setNumericalInput(e.target.value)}
                  placeholder="e.g. 14"
                  className="w-full rounded-xl border border-white/15 bg-slate-950/80 px-4 py-2.5 font-mono text-sm text-white focus:border-vajra-cyan focus:outline-none"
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
                        "flex items-center gap-3 rounded-xl border p-3.5 text-left text-xs sm:text-sm transition",
                        isCorrectOpt
                          ? "border-emerald-400 bg-emerald-500/15 text-white"
                          : isSelected
                          ? "border-vajra-cyan bg-vajra-cyan/15 text-white"
                          : "border-white/10 bg-slate-950/60 text-slate-200 hover:border-white/25"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold border",
                          isSelected
                            ? "border-vajra-cyan bg-vajra-cyan/25 text-white"
                            : "border-white/15 text-slate-400"
                        )}
                      >
                        {opt.key}
                      </span>
                      <div className="flex-1">
                        <KaTeXRenderer text={opt.text} />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Instant Verification Banner */}
            {feedback && (
              <div
                className={cn(
                  "flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs sm:text-sm font-medium",
                  feedback.isCorrect
                    ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-200"
                    : "border-red-400/40 bg-red-500/15 text-red-200"
                )}
              >
                {feedback.isCorrect ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                    <span>Correct! Well solved.</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 text-red-400 shrink-0" />
                    <span>
                      Incorrect — logged to your Error Notebook for revision. Check the step-by-step solution below.
                    </span>
                  </>
                )}
              </div>
            )}

            {/* Primary Action Controls: Submit, View Solution, Prev/Next */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <NeonButton
                  size="sm"
                  onClick={handleSubmitAnswer}
                  disabled={submitting}
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  Submit Answer
                </NeonButton>

                <NeonButton
                  size="sm"
                  variant="secondary"
                  onClick={() => setShowSolution((s) => !s)}
                >
                  <Eye className="h-4 w-4" />
                  {showSolution ? "Hide Solution" : "View Solution"}
                </NeonButton>
              </div>

              <div className="flex items-center gap-2">
                <NeonButton
                  size="sm"
                  variant="ghost"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                >
                  <ChevronLeft className="h-4 w-4" /> Previous
                </NeonButton>
                <NeonButton
                  size="sm"
                  variant="ghost"
                  disabled={currentIndex >= questions.length - 1}
                  onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                >
                  Next <ChevronRight className="h-4 w-4" />
                </NeonButton>
              </div>
            </div>

            {/* Step-by-Step KaTeX Solution */}
            {showSolution && (
              <div className="rounded-xl border border-sky-400/30 bg-sky-950/30 p-4 text-xs sm:text-sm text-slate-100 space-y-2">
                <p className="font-display font-semibold text-sky-300">
                  Step-by-Step Solution (Answer:{" "}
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
          </GlassCard>
        </div>
      )}

      {/* Report Question Modal */}
      {reportOpen && currentQ && (
        <div
          onClick={() => setReportOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-white/15 bg-[#080d20] p-5 space-y-4"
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
                  className="w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-2.5 text-xs text-white"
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
                  className="w-full rounded-xl border border-white/15 bg-slate-950 px-3 py-2 text-xs text-white placeholder:text-slate-500"
                />
                <NeonButton type="submit" size="sm" className="w-full">
                  Submit Report
                </NeonButton>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
// ===== [END SECTION] =====