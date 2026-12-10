// ===== [SECTION: COMPONENTS / mock / MockTestPlayer] =====
"use client";

import { DiagramImage } from "@/components/DiagramImage";
import { NumericalKeypad } from "@/components/NumericalKeypad";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import katex from "katex";
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Send,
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

function renderKaTeXHtml(text: string): string {
  if (!text) return "";
  const escaped = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  return escaped.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, (_full, blockExpr, inlineExpr) => {
    const rawExpr = (blockExpr ?? inlineExpr ?? "")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">");
    const displayMode = Boolean(blockExpr);
    try {
      return katex.renderToString(rawExpr, {
        displayMode,
        throwOnError: false,
        strict: "ignore",
      });
    } catch {
      return rawExpr;
    }
  });
}

function MathText({ content, className = "" }: { content: string; className?: string }) {
  const html = useMemo(() => renderKaTeXHtml(content), [content]);
  return (
    <div
      className={`leading-relaxed whitespace-pre-wrap ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function formatSeconds(totalSec: number): string {
  const clamped = Math.max(0, totalSec);
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  const pad = (n: number) => String(n).padStart(2, "0");
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

function hasAnswerValue(ans: string | string[] | null | undefined): boolean {
  if (Array.isArray(ans)) return ans.length > 0;
  return typeof ans === "string" && ans.trim().length > 0;
}

export default function MockTestPlayer({ session }: MockTestPlayerProps) {
  const router = useRouter();
  const questions = session.questions;

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [responses, setResponses] = useState<Record<string, MockResponseEntry>>(() => {
    const initial: Record<string, MockResponseEntry> = { ...(session.responses ?? {}) };
    if (questions[0] && !initial[questions[0].id]) {
      initial[questions[0].id] = {
        answer: null,
        status: "not_answered",
        timeSpentSec: 0,
      };
    }
    return initial;
  });

  const [secondsLeft, setSecondsLeft] = useState<number>(session.duration_minutes * 60);
  const [confirmSubmit, setConfirmSubmit] = useState<boolean>(false);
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

      try { localStorage.removeItem(draftStorageKey); } catch {}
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
        existing.status === "marked_review" || existing.status === "answered_marked";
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

  if (!activeQuestion) {
    return (
      <div className="p-8 text-center text-sm text-slate-400">
        No questions found in this mock session.
      </div>
    );
  }

  // Keyboard shortcuts: 1-4 / A-D select MCQ option, Enter saves & moves next
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (confirmSubmit || isSubmitting || !activeQuestion) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const key = e.key.toUpperCase();
      if (activeQuestion.question_type !== 'numerical') {
        const indexMap: Record<string, number> = { '1': 0, 'A': 0, '2': 1, 'B': 1, '3': 2, 'C': 2, '4': 3, 'D': 3 };
        if (key in indexMap) {
          const opt = activeQuestion.options[indexMap[key]];
          if (opt) {
            e.preventDefault();
            if (activeQuestion.question_type === 'multi_correct') {
              const curArr = Array.isArray(currentAnswer) ? currentAnswer : typeof currentAnswer === 'string' && currentAnswer ? [currentAnswer] : [];
              const next = curArr.includes(opt.key) ? curArr.filter((k) => k !== opt.key) : [...curArr, opt.key];
              updateAnswerDraft(next);
            } else {
              updateAnswerDraft(opt.key);
            }
          }
        }
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSaveAndNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const currentEntry = responses[activeQuestion.id];
  const currentAnswer = currentEntry?.answer ?? null;
  const isLowTime = secondsLeft <= 300;

  return (
    <div className="min-h-screen bg-slate-950 dark:bg-slate-950">
      {/* Top CBT Header Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-[#080D1A]/95 backdrop-blur dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400 dark:text-indigo-400">
              {session.exam_name}
            </span>
            <h1 className="text-sm font-bold text-white sm:text-base dark:text-white">
              {session.title}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-sm font-bold ${
                isLowTime
                  ? "border-rose-500/40 bg-rose-500/10 text-rose-300 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                  : "border-slate-800 bg-slate-900 text-white dark:border-slate-700 dark:bg-slate-800 dark:text-white"
              }`}
            >
              <Clock className="h-4 w-4" />
              <span>{formatSeconds(secondsLeft)}</span>
            </div>

            <button
              type="button"
              onClick={() => setConfirmSubmit(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500"
            >
              <Send className="h-3.5 w-3.5" />
              Submit Test
            </button>
          </div>
        </div>

        {/* Subject Quick-Jump Bar */}
        <div className="border-t border-slate-800/80 bg-slate-950/80 px-4 py-2 sm:px-6 dark:border-slate-800/80 dark:bg-slate-950/60">
          <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto">
            {subjects.map((sub) => {
              const isCurrentSub = activeQuestion.subject_slug === sub.slug;
              const firstIdx = questions.findIndex((q) => q.subject_slug === sub.slug);
              return (
                <button
                  key={sub.slug}
                  type="button"
                  onClick={() => navigateToQuestion(firstIdx)}
                  className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                    isCurrentSub
                      ? "bg-sky-500 text-white"
                      : "bg-[#0D1424] text-slate-200 hover:bg-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  {sub.name}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Submit Confirmation Banner */}
      {confirmSubmit && (
        <div className="border-b border-amber-500/30 bg-amber-500/10 px-4 py-4 dark:border-amber-900/60 dark:bg-amber-950/50">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm text-amber-200 dark:text-amber-200">
              <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>
                Submit test now? You have answered{" "}
                <strong>{statusCounts.answered + statusCounts.answeredMarked}</strong> of{" "}
                <strong>{questions.length}</strong> questions.
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => setConfirmSubmit(false)}
                className="rounded-lg border border-slate-700 bg-[#0D1424] px-3.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Continue Test
              </button>
              <button
                type="button"
                disabled={isSubmitting}
                onClick={() => void handleSubmitTest()}
                className="rounded-lg bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-60"
              >
                {isSubmitting ? "Submitting..." : "Confirm & View Result"}
              </button>
            </div>
          </div>
        </div>
      )}

      {submitError && (
        <div className="mx-auto mt-4 max-w-7xl px-4 sm:px-6">
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs font-medium text-rose-300 dark:border-rose-900 dark:bg-rose-950/60 dark:text-rose-300">
            {submitError}
          </div>
        </div>
      )}

      {/* Main Split Workspace */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-3">
        {/* Question Area (2 Columns) */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0D1424] p-6 shadow-sm lg:col-span-2 dark:border-slate-800 dark:bg-slate-900">
          <div>
            {/* Question Metadata Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-4 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-slate-900 px-2.5 py-1 text-xs font-bold text-white dark:bg-sky-500">
                  Q.{currentIndex + 1}
                </span>
                <span className="text-xs font-medium text-slate-400 dark:text-slate-400">
                  {activeQuestion.subject_name} · {activeQuestion.chapter_name}
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <span className="rounded-md bg-slate-900 px-2 py-0.5 font-medium uppercase text-slate-300 dark:bg-slate-800 dark:text-slate-300">
                  {activeQuestion.question_type === "numerical"
                    ? "Numerical"
                    : activeQuestion.question_type === "multi_correct"
                    ? "Multi-Correct"
                    : "Single MCQ"}
                </span>
                <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                  +{session.positive_marks}
                </span>
                <span className="font-semibold text-rose-600 dark:text-rose-400">
                  {session.negative_marks > 0 ? `-${session.negative_marks}` : "0"}
                </span>
              </div>
            </div>

            {/* Question Stem */}
            <div className="mt-5 text-base text-white dark:text-slate-100">
              <MathText content={activeQuestion.question_latex} />
              {(activeQuestion as { question_image_url?: string | null }).question_image_url && (
                <div className="mt-3">
                  <DiagramImage
                    src={(activeQuestion as { question_image_url?: string | null }).question_image_url!}
                    alt="Question diagram"
                  />
                </div>
              )}
            </div>

            {/* Answer Controls */}
            <div className="mt-6 space-y-3">
              {activeQuestion.question_type === "numerical" ? (
                <div className="pt-1">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-400 mb-2">
                    Enter Numerical Value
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
                      className={`flex w-full items-start gap-3.5 rounded-xl border p-4 text-left transition ${
                        isSelected
                          ? "border-sky-400 bg-sky-500/15 ring-2 ring-indigo-600/20 dark:border-indigo-500 dark:bg-indigo-950/40"
                          : "border-slate-800 hover:border-slate-700 hover:bg-slate-950/70 dark:border-slate-800 dark:hover:border-slate-700 dark:hover:bg-slate-950/50"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                          isSelected
                            ? "bg-sky-500 text-white"
                            : "bg-slate-900 text-slate-200 dark:bg-slate-800 dark:text-slate-300"
                        }`}
                      >
                        {opt.key}
                      </span>
                      <div className="pt-0.5 text-sm text-slate-100 dark:text-slate-200">
                        <div className="flex flex-col gap-2">
                      {(opt as { image_url?: string }).image_url && (
                        <DiagramImage
                          src={(opt as { image_url?: string }).image_url!}
                          alt={`Option ${opt.key}`}
                          compact
                        />
                      )}
                      {opt.text && <MathText content={opt.text} />}
                    </div>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Bottom Navigation & Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-5 dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleMarkReviewAndNext}
                className="inline-flex items-center gap-1.5 rounded-xl border border-violet-400/30 bg-violet-500/15 px-3.5 py-2 text-xs font-semibold text-violet-300 hover:bg-purple-100 dark:border-purple-800/60 dark:bg-purple-950/40 dark:text-purple-300"
              >
                <Bookmark className="h-3.5 w-3.5" />
                Mark for Review & Next
              </button>

              <button
                type="button"
                onClick={handleClearResponse}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-2 text-xs font-semibold text-slate-300 hover:bg-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              >
                <Eraser className="h-3.5 w-3.5" />
                Clear Response
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => navigateToQuestion(currentIndex - 1)}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-950 disabled:opacity-40 dark:border-slate-700 dark:text-slate-200"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>

              <button
                type="button"
                onClick={handleSaveAndNext}
                className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-sky-500/150"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {currentIndex + 1 < questions.length ? "Save & Next" : "Save Answer"}
                {currentIndex + 1 < questions.length && <ChevronRight className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: NTA Question Palette */}
        <aside className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400">
            Question Palette
          </h2>

          {/* Status Legend */}
          <div className="mt-3 grid grid-cols-2 gap-2 border-b border-slate-800/80 pb-4 text-[11px] dark:border-slate-800">
            <div className="flex items-center gap-2 text-slate-300 dark:text-slate-400">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-emerald-600 font-bold text-white">
                {statusCounts.answered}
              </span>
              Answered
            </div>
            <div className="flex items-center gap-2 text-slate-300 dark:text-slate-400">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-rose-600 font-bold text-white">
                {statusCounts.notAnswered}
              </span>
              Not Answered
            </div>
            <div className="flex items-center gap-2 text-slate-300 dark:text-slate-400">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-purple-600 font-bold text-white">
                {statusCounts.marked}
              </span>
              Marked Review
            </div>
            <div className="flex items-center gap-2 text-slate-300 dark:text-slate-400">
              <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-slate-800 font-bold text-slate-200 dark:bg-slate-800 dark:text-slate-300">
                {statusCounts.notVisited}
              </span>
              Not Visited
            </div>
            <div className="col-span-2 flex items-center gap-2 text-slate-300 dark:text-slate-400">
              <span className="relative inline-flex h-5 w-5 items-center justify-center rounded bg-purple-600 font-bold text-white">
                {statusCounts.answeredMarked}
                <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-emerald-400 ring-1 ring-white" />
              </span>
              Answered & Marked for Review
            </div>
          </div>

          {/* Number Grid */}
          <div className="mt-4 grid max-h-96 grid-cols-5 gap-2 overflow-y-auto pr-1 sm:grid-cols-6 lg:grid-cols-5">
            {questions.map((q, idx) => {
              const st = responses[q.id]?.status ?? "not_visited";
              const isCurrent = idx === currentIndex;

              let badgeClass =
                "bg-slate-900 text-slate-200 hover:bg-slate-800 dark:bg-slate-800 dark:text-slate-300";
              if (st === "answered") {
                badgeClass = "bg-emerald-600 text-white";
              } else if (st === "not_answered") {
                badgeClass = "bg-rose-600 text-white";
              } else if (st === "marked_review" || st === "answered_marked") {
                badgeClass = "bg-purple-600 text-white";
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => navigateToQuestion(idx)}
                  className={`relative flex h-9 w-full items-center justify-center rounded-lg text-xs font-bold transition ${badgeClass} ${
                    isCurrent ? "ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-slate-900" : ""
                  }`}
                >
                  {idx + 1}
                  {st === "answered_marked" && (
                    <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-1 ring-white" />
                  )}
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
// ===== [END SECTION] =====