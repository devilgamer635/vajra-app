// ===== [SECTION: COMPONENTS / mock / MockTestPlayer] =====
"use client";
import { getQuestionMarking } from "@/lib/mock/marking";

import { DiagramImage } from "@/components/DiagramImage";
import { NumericalKeypad } from "@/components/NumericalKeypad";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { MOCK_EXAM_PATTERNS } from "@/config/mock.config";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  LayoutGrid,
  Lock,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import type {
  MockQuestionItem,
  MockResponseEntry,
  MockTestSessionData,
  QuestionVisitStatus,
} from "@/types/mock.types";

interface MockTestPlayerProps {
  session: MockTestSessionData;
}

function formatSeconds(totalSec: number): string {
  const clamped = Math.max(0, totalSec);
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
}

function hasAnswerValue(ans: string | string[] | null | undefined): boolean {
  if (Array.isArray(ans)) return ans.length > 0;
  return typeof ans === "string" && ans.trim().length > 0;
}

export default function MockTestPlayer({ session }: MockTestPlayerProps) {
  const router = useRouter();
  const questions = session.questions;
  const pattern =
    MOCK_EXAM_PATTERNS[session.exam_slug] ?? MOCK_EXAM_PATTERNS["jee-main"];

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [responses, setResponses] = useState<Record<string, MockResponseEntry>>(
    () => {
      const initial: Record<string, MockResponseEntry> = {
        ...(session.responses ?? {}),
      };
      if (questions[0] && !initial[questions[0].id]) {
        initial[questions[0].id] = {
          answer: null,
          status: "not_answered",
          timeSpentSec: 0,
        };
      }
      return initial;
    }
  );

  const [secondsLeft, setSecondsLeft] = useState<number>(
    session.duration_minutes * 60
  );
  const [confirmSubmit, setConfirmSubmit] = useState<boolean>(false);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const responsesRef = useRef(responses);
  responsesRef.current = responses;
  const hasAutoSubmittedRef = useRef(false);

  const activeQuestion: MockQuestionItem | undefined = questions[currentIndex];

  const subjects = useMemo(() => {
    const seen = new Map<string, string>();
    for (const q of questions) {
      if (!seen.has(q.subject_slug)) {
        seen.set(q.subject_slug, q.subject_name);
      }
    }
    return Array.from(seen.entries()).map(([slug, name]) => ({ slug, name }));
  }, [questions]);

  // Warn user if they try to close/refresh tab mid-exam
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isSubmitting) return;
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [isSubmitting]);

  const handleSubmitTest = useCallback(async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const res = await fetch("/api/mock/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          testId: session.id,
          responses: responsesRef.current,
        }),
      });

      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setSubmitError(data.error || "Failed to submit test.");
        setIsSubmitting(false);
        return;
      }

      try {
        for (let i = localStorage.length - 1; i >= 0; i--) {
          const k = localStorage.key(i);
          if (
            k &&
            (k.includes(session.id) ||
              k.toLowerCase().includes("mock_draft") ||
              k.toLowerCase().includes("vajra_mock"))
          ) {
            localStorage.removeItem(k);
          }
        }
      } catch {
        // ignore
      }
      router.refresh();
    } catch (err) {
      setSubmitError((err as Error).message || "Network error during submission.");
      setIsSubmitting(false);
    }
  }, [isSubmitting, router, session.id]);

  // Countdown timer & per-question time tracker
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (!hasAutoSubmittedRef.current) {
            hasAutoSubmittedRef.current = true;
            void handleSubmitTest();
          }
          return 0;
        }
        return prev - 1;
      });

      const currentQ = questions[currentIndex];
      if (currentQ) {
        setResponses((prev) => {
          const existing = prev[currentQ.id] ?? {
            answer: null,
            status: "not_answered" as QuestionVisitStatus,
            timeSpentSec: 0,
          };
          return {
            ...prev,
            [currentQ.id]: {
              ...existing,
              timeSpentSec: existing.timeSpentSec + 1,
            },
          };
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, handleSubmitTest, questions]);

  const navigateToQuestion = (targetIdx: number) => {
    if (targetIdx < 0 || targetIdx >= questions.length) return;
    const targetQ = questions[targetIdx];
    setResponses((prev) => {
      const existing = prev[targetQ.id];
      if (existing) return prev;
      return {
        ...prev,
        [targetQ.id]: {
          answer: null,
          status: "not_answered",
          timeSpentSec: 0,
        },
      };
    });
    setCurrentIndex(targetIdx);
    setMobilePaletteOpen(false);
  };

  const updateAnswerDraft = (newAnswer: string | string[] | null) => {
    if (!activeQuestion) return;
    setResponses((prev) => {
      const existing = prev[activeQuestion.id] ?? {
        answer: null,
        status: "not_answered" as QuestionVisitStatus,
        timeSpentSec: 0,
      };
      const answered = hasAnswerValue(newAnswer);
      const isMarked =
        existing.status === "marked_review" ||
        existing.status === "answered_marked";
      const nextStatus: QuestionVisitStatus = isMarked
        ? answered
          ? "answered_marked"
          : "marked_review"
        : answered
        ? "answered"
        : "not_answered";

      return {
        ...prev,
        [activeQuestion.id]: {
          ...existing,
          answer: newAnswer,
          status: nextStatus,
        },
      };
    });
  };

  const handleSaveAndNext = () => {
    if (!activeQuestion) return;
    const entry = responses[activeQuestion.id];
    const answered = hasAnswerValue(entry?.answer);
    setResponses((prev) => ({
      ...prev,
      [activeQuestion.id]: {
        answer: entry?.answer ?? null,
        status: answered ? "answered" : "not_answered",
        timeSpentSec: entry?.timeSpentSec ?? 0,
      },
    }));
    if (currentIndex + 1 < questions.length) {
      navigateToQuestion(currentIndex + 1);
    }
  };

  const handleSaveAndMarkReview = () => {
    if (!activeQuestion) return;
    const entry = responses[activeQuestion.id];
    const answered = hasAnswerValue(entry?.answer);
    setResponses((prev) => ({
      ...prev,
      [activeQuestion.id]: {
        answer: entry?.answer ?? null,
        status: answered ? "answered_marked" : "marked_review",
        timeSpentSec: entry?.timeSpentSec ?? 0,
      },
    }));
    if (currentIndex + 1 < questions.length) {
      navigateToQuestion(currentIndex + 1);
    }
  };

  const handleMarkReviewAndNext = () => {
    if (!activeQuestion) return;
    const entry = responses[activeQuestion.id];
    const answered = hasAnswerValue(entry?.answer);
    setResponses((prev) => ({
      ...prev,
      [activeQuestion.id]: {
        answer: entry?.answer ?? null,
        status: answered ? "answered_marked" : "marked_review",
        timeSpentSec: entry?.timeSpentSec ?? 0,
      },
    }));
    if (currentIndex + 1 < questions.length) {
      navigateToQuestion(currentIndex + 1);
    }
  };

  const handleClearResponse = () => {
    if (!activeQuestion) return;
    setResponses((prev) => {
      const existing = prev[activeQuestion.id];
      return {
        ...prev,
        [activeQuestion.id]: {
          answer: null,
          status: "not_answered",
          timeSpentSec: existing?.timeSpentSec ?? 0,
        },
      };
    });
  };

  const statusCounts = useMemo(() => {
    let answered = 0;
    let notAnswered = 0;
    let marked = 0;
    let answeredMarked = 0;
    let notVisited = 0;

    for (const q of questions) {
      const st = responses[q.id]?.status ?? "not_visited";
      if (st === "answered") answered++;
      else if (st === "not_answered") notAnswered++;
      else if (st === "marked_review") marked++;
      else if (st === "answered_marked") answeredMarked++;
      else notVisited++;
    }
    return { answered, notAnswered, marked, answeredMarked, notVisited };
  }, [questions, responses]);

  const currentEntry = activeQuestion ? responses[activeQuestion.id] : undefined;
  const currentAnswer = currentEntry?.answer ?? null;

  if (!activeQuestion) {
    return (
      <div className="p-8 text-center text-sm text-slate-400">
        No questions found in this mock session.
      </div>
    );
  }

  const isLowTime = secondsLeft <= 300;
  const isNtaStyle = session.exam_slug === "jee-main";

  const renderPaletteContent = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-300">
          Question Palette
        </h2>
        <span className="font-mono text-[11px] text-slate-400">
          {questions.length} Qs
        </span>
      </div>

      {/* Official CBT Legend */}
      <div className="grid grid-cols-2 gap-2 border-b border-slate-800/80 pb-3.5 text-[11px]">
        <div className="flex items-center gap-2 text-slate-300">
          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-emerald-600 font-mono text-[11px] font-bold text-white">
            {statusCounts.answered}
          </span>
          Answered
        </div>
        <div className="flex items-center gap-2 text-slate-300">
          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-rose-600 font-mono text-[11px] font-bold text-white">
            {statusCounts.notAnswered}
          </span>
          Not Answered
        </div>
        <div className="flex items-center gap-2 text-slate-300">
          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-600 font-mono text-[11px] font-bold text-white">
            {statusCounts.marked}
          </span>
          Marked
        </div>
        <div className="flex items-center gap-2 text-slate-300">
          <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded bg-slate-800 font-mono text-[11px] font-bold text-slate-300">
            {statusCounts.notVisited}
          </span>
          Not Visited
        </div>
        <div className="col-span-2 flex items-center gap-2 text-slate-300">
          <span className="relative inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-purple-600 font-mono text-[11px] font-bold text-white">
            {statusCounts.answeredMarked}
            <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 ring-1 ring-slate-950" />
          </span>
          Answered &amp; Marked for Review
        </div>
      </div>

      {/* Number Grid */}
      <div className="grid max-h-80 grid-cols-5 gap-2 overflow-y-auto pr-1">
        {questions.map((q, idx) => {
          const st = responses[q.id]?.status ?? "not_visited";
          const isCurrent = idx === currentIndex;

          let badgeClass =
            "rounded-lg bg-zinc-950 border border-slate-700/80 text-slate-300 hover:bg-slate-800";
          if (st === "answered") {
            badgeClass = "rounded-lg bg-emerald-600 text-white";
          } else if (st === "not_answered") {
            badgeClass = "rounded-lg bg-rose-600 text-white";
          } else if (st === "marked_review" || st === "answered_marked") {
            badgeClass = "rounded-full bg-purple-600 text-white";
          }

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => navigateToQuestion(idx)}
              className={`relative flex h-9 w-full items-center justify-center font-mono text-xs font-bold transition ${badgeClass} ${
                isCurrent
                  ? "ring-2 ring-sky-400 ring-offset-2 ring-offset-[#0D1424]"
                  : ""
              }`}
            >
              {idx + 1}
              {st === "answered_marked" && (
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-1 ring-slate-950" />
              )}
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => {
          setMobilePaletteOpen(false);
          setConfirmSubmit(true);
        }}
        className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition"
      >
        <Send className="h-3.5 w-3.5" /> Submit Final Paper
      </button>
    </div>
  );

  return (
    <div className="min-h-[calc(100dvh-3.5rem)] bg-[#000000] pb-10">
      {/* OFFICIAL TESTING-BODY CBT HEADER */}
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-[#090F1E]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5 px-3 py-2.5 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 rounded border border-sky-400/35 bg-sky-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                <ShieldCheck className="h-3 w-3" /> {pattern.conductingBody}
              </span>
              <span className="inline-flex items-center gap-1 rounded border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                <Lock className="h-2.5 w-2.5" /> Exam Mode Locked
              </span>
            </div>
            <h1 className="mt-1 truncate font-display text-xs sm:text-base font-bold text-white">
              {session.title}
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Official Time Left Box */}
            <div
              className={`flex items-center gap-2 rounded-xl border px-3 py-1.5 font-mono text-xs sm:text-sm font-bold ${
                isLowTime
                  ? "border-rose-500/50 bg-rose-500/15 text-rose-300 animate-pulse"
                  : "border-slate-700 bg-black text-cyan-300"
              }`}
            >
              <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              <div className="leading-none">
                <span className="block text-[9px] font-sans font-normal uppercase text-slate-400">
                  Time Left
                </span>
                <span>{formatSeconds(secondsLeft)}</span>
              </div>
            </div>

            {/* Mobile Palette Button */}
            <button
              type="button"
              onClick={() => setMobilePaletteOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-zinc-950 px-3 py-2 text-xs font-semibold text-slate-200"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-sky-400" />
              <span>
                {currentIndex + 1}/{questions.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmSubmit(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-950 hover:bg-emerald-400 active:scale-95 transition"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Submit</span>
            </button>
          </div>
        </div>

        {/* Subject Section Tabs (NTA / BITSAT / VITEEE Section Bar) */}
        <div className="border-t border-slate-800/80 bg-black/90 px-3 py-1.5 sm:px-6">
          <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto">
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 shrink-0">
              Sections:
            </span>
            {subjects.map((sub) => {
              const isCurrentSub = activeQuestion.subject_slug === sub.slug;
              const firstIdx = questions.findIndex(
                (q) => q.subject_slug === sub.slug
              );
              const subCount = questions.filter(
                (q) => q.subject_slug === sub.slug
              ).length;
              return (
                <button
                  key={sub.slug}
                  type="button"
                  onClick={() => navigateToQuestion(firstIdx)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-semibold transition shrink-0 ${
                    isCurrentSub
                      ? "bg-sky-500 text-slate-950 font-bold"
                      : "bg-[#0D1424] text-slate-300 border border-slate-800 hover:border-slate-600 hover:text-white"
                  }`}
                >
                  <span>{sub.name}</span>
                  <span
                    className={`rounded px-1.5 py-0.2 font-mono text-[10px] ${
                      isCurrentSub
                        ? "bg-black/20 text-slate-950"
                        : "bg-zinc-950 text-slate-400"
                    }`}
                  >
                    {subCount}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* SUBMIT CONFIRMATION MODAL */}
      {confirmSubmit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-amber-400/35 bg-[#0a0a0d] p-5 shadow-2xl space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-500/15 text-amber-300">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-white">
                  Submit {session.exam_name} Test?
                </h3>
                <p className="text-xs text-slate-400">
                  Time Remaining: {formatSeconds(secondsLeft)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 rounded-xl border border-slate-800 bg-black p-3 text-center text-xs">
              <div>
                <p className="text-[10px] text-slate-400">Answered</p>
                <p className="mt-0.5 font-mono text-base font-bold text-emerald-400">
                  {statusCounts.answered + statusCounts.answeredMarked}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400">Marked</p>
                <p className="mt-0.5 font-mono text-base font-bold text-purple-400">
                  {statusCounts.marked}
                </p>
              </div>
              <div>
                <p className="text-[10px] text-slate-400">Unanswered</p>
                <p className="mt-0.5 font-mono text-base font-bold text-rose-400">
                  {statusCounts.notAnswered + statusCounts.notVisited}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-1">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setConfirmSubmit(false)}
                className="rounded-xl border border-slate-700 bg-zinc-950 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800"
              >
                Continue Test
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => void handleSubmitTest()}
                className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
              >
                {isSubmitting ? "Submitting..." : "Confirm & View Analysis"}
              </button>
            </div>
          </div>
        </div>
      )}

      {submitError && (
        <div className="mx-auto mt-3 max-w-7xl px-3 sm:px-6">
          <div className="rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs font-medium text-rose-300">
            {submitError}
          </div>
        </div>
      )}

      {/* MAIN CBT WORKSPACE (LEFT QUESTION PANEL + RIGHT PALETTE) */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-3 pt-4 sm:px-6 lg:grid-cols-3">
        {/* Question Panel (2 Columns) */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0D1424] p-4 sm:p-6 shadow-xl lg:col-span-2">
          <div>
            {/* Question Header Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-sky-500 px-2.5 py-1 font-mono text-xs font-bold text-slate-950">
                  Question {currentIndex + 1} of {questions.length}
                </span>
                <span className="text-xs font-semibold text-slate-300">
                  {activeQuestion.subject_name}
                </span>
                <span className="hidden sm:inline text-xs text-slate-500">
                  · {activeQuestion.chapter_name}
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-md border border-slate-700 bg-black px-2 py-0.5 font-mono text-[11px] uppercase text-slate-300">
                  {activeQuestion.question_type === "numerical"
                    ? "Numerical"
                    : activeQuestion.question_type === "multi_correct"
                    ? "Multi-Correct"
                    : "Single MCQ"}
                </span>
                <span className="font-mono font-bold text-emerald-400">
                  +{getQuestionMarking(session.exam_slug, activeQuestion.question_type, session.positive_marks, session.negative_marks).pos}
                </span>
                <span className="font-mono font-bold text-rose-400">
                  {(() => { const n = getQuestionMarking(session.exam_slug, activeQuestion.question_type, session.positive_marks, session.negative_marks).neg; return n > 0 ? `-${n}` : "0"; })()}
                </span>
              </div>
            </div>

            {/* Question Body */}
            <div className="mt-4 text-sm sm:text-base text-white">
              <KaTeXRenderer text={activeQuestion.question_latex} />
              {(activeQuestion as { question_image_url?: string | null })
                .question_image_url && (
                <div className="mt-3">
                  <DiagramImage
                    src={
                      (activeQuestion as { question_image_url?: string | null })
                        .question_image_url!
                    }
                    alt="Question diagram"
                  />
                </div>
              )}
            </div>

            {/* Answer Controls */}
            <div className="mt-5 space-y-2.5">
              {activeQuestion.question_type === "numerical" ? (
                <div className="pt-1 flex flex-col items-center sm:items-start">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Enter Numerical Answer
                  </label>
                  <NumericalKeypad
                    value={typeof currentAnswer === "string" ? currentAnswer : ""}
                    onChange={(val) => updateAnswerDraft(val === "" ? null : val)}
                  />
                </div>
              ) : (
                activeQuestion.options.map((opt) => {
                  const isMulti = activeQuestion.question_type === "multi_correct";
                  const selectedArr = Array.isArray(currentAnswer)
                    ? currentAnswer
                    : typeof currentAnswer === "string" && currentAnswer
                    ? [currentAnswer]
                    : [];
                  const isSelected = selectedArr.includes(opt.key);

                  const handleSelectOption = () => {
                    if (isMulti) {
                      const next = isSelected
                        ? selectedArr.filter((k) => k !== opt.key)
                        : [...selectedArr, opt.key];
                      updateAnswerDraft(next);
                    } else {
                      updateAnswerDraft(opt.key);
                    }
                  };

                  return (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={handleSelectOption}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition active:scale-[0.99] min-w-0 ${
                        isSelected
                          ? "border-sky-400 bg-sky-500/15 text-white"
                          : "border-slate-800 bg-black/75 text-slate-200 hover:border-slate-600"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold border ${
                          isSelected
                            ? "border-sky-400 bg-sky-500 text-slate-950"
                            : "border-slate-700 bg-zinc-950 text-slate-300"
                        }`}
                      >
                        {opt.key}
                      </span>
                      <div className="flex-1 pt-0.5 text-xs sm:text-sm min-w-0">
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
                })
              )}
            </div>
          </div>

          {/* Official Testing-Body Bottom Control Bar */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-800 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSaveAndNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-emerald-400 active:scale-95 transition"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Save &amp; Next
              </button>

              <button
                type="button"
                onClick={handleClearResponse}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-black px-3 py-2 text-xs font-semibold text-slate-300 hover:border-slate-500 hover:text-white transition"
              >
                <Eraser className="h-3.5 w-3.5" />
                Clear
              </button>

              {isNtaStyle && (
                <button
                  type="button"
                  onClick={handleSaveAndMarkReview}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-500/25 transition"
                >
                  Save &amp; Mark for Review
                </button>
              )}

              <button
                type="button"
                onClick={handleMarkReviewAndNext}
                className="inline-flex items-center gap-1.5 rounded-xl border border-purple-400/35 bg-purple-500/15 px-3 py-2 text-xs font-semibold text-purple-200 hover:bg-purple-500/25 transition"
              >
                <Bookmark className="h-3.5 w-3.5" />
                Mark for Review &amp; Next
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => navigateToQuestion(currentIndex - 1)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-black px-3 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400/50 disabled:opacity-35 transition"
              >
                <ChevronLeft className="h-4 w-4" />
                Back
              </button>

              <button
                type="button"
                disabled={currentIndex >= questions.length - 1}
                onClick={() => navigateToQuestion(currentIndex + 1)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-700 bg-black px-3 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400/50 disabled:opacity-35 transition"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Desktop CBT Question Palette */}
        <aside className="hidden lg:block rounded-2xl border border-slate-800 bg-[#0D1424] p-5 shadow-xl h-fit">
          {renderPaletteContent()}
        </aside>
      </div>

      {/* Mobile Question Palette Drawer */}
      {mobilePaletteOpen && (
        <div
          onClick={() => setMobilePaletteOpen(false)}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 p-3 backdrop-blur-sm lg:hidden"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-slate-700 bg-[#0D1424] p-4 shadow-2xl space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase text-sky-300">
                {pattern.badgeLabel}
              </span>
              <button
                type="button"
                onClick={() => setMobilePaletteOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {renderPaletteContent()}
          </div>
        </div>
      )}
    </div>
  );
}
// ===== [END SECTION] =====