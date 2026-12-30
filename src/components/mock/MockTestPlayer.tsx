// ===== [SECTION: COMPONENTS / mock / MockTestPlayer] =====
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  CloudCheck,
  Eraser,
  LayoutGrid,
  LogOut,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { getQuestionMarking } from "@/lib/mock/marking";
import { DiagramImage } from "@/components/DiagramImage";
import { NumericalKeypad } from "@/components/NumericalKeypad";
import { MockRichBlock } from "@/components/mock/MockRichBlock";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { MOCK_EXAM_PATTERNS } from "@/config/mock.config";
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

  // Anchor exam end-time to real server created_at + duration so clock never resets on leave/reload
  const endTimeMs = useMemo(() => {
    const startMs = session.created_at ? new Date(session.created_at).getTime() : Date.now();
    const safeStart = Number.isFinite(startMs) ? startMs : Date.now();
    return safeStart + (Number(session.duration_minutes) || 60) * 60 * 1000;
  }, [session.created_at, session.duration_minutes]);

  const idxStorageKey = `virtus_mock_idx_${session.id}`;

  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    if (typeof window !== "undefined") {
      const saved = Number(sessionStorage.getItem(idxStorageKey));
      if (Number.isInteger(saved) && saved >= 0 && saved < questions.length) {
        return saved;
      }
    }
    return 0;
  });

  const [responses, setResponses] = useState<Record<string, MockResponseEntry>>(() => {
    const initial: Record<string, MockResponseEntry> = {
      ...(session.responses ?? {}),
    };
    const firstQ = questions[0];
    if (firstQ && !initial[firstQ.id]) {
      initial[firstQ.id] = {
        answer: null,
        status: "not_answered",
        timeSpentSec: 0,
      };
    }
    return initial;
  });

  const [secondsLeft, setSecondsLeft] = useState<number>(() =>
    Math.max(0, Math.floor((endTimeMs - Date.now()) / 1000))
  );
  const [confirmSubmit, setConfirmSubmit] = useState<boolean>(false);
  const [confirmLeave, setConfirmLeave] = useState<boolean>(false);
  const [mobilePaletteOpen, setMobilePaletteOpen] = useState<boolean>(false);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isLeaving, setIsLeaving] = useState<boolean>(false);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("saved");
  const [submitError, setSubmitError] = useState<string | null>(null);

  const responsesRef = useRef(responses);
  responsesRef.current = responses;
  const hasAutoSubmittedRef = useRef(false);
  const allowLeaveRef = useRef(false);
  const dirtyRef = useRef(false);

  const activeQuestion: MockQuestionItem | undefined = questions[currentIndex];

  // Lock TopBar (Diamonds/Logo/Menu/Search) while active CBT player is mounted
  useEffect(() => {
    document.documentElement.dataset.virtusExamLive = "1";
    window.dispatchEvent(new CustomEvent("VIRTUS:exam-lock", { detail: { locked: true } }));
    return () => {
      delete document.documentElement.dataset.virtusExamLive;
      window.dispatchEvent(new CustomEvent("VIRTUS:exam-lock", { detail: { locked: false } }));
    };
  }, []);

  // Persist current question index locally for seamless resume
  useEffect(() => {
    try {
      sessionStorage.setItem(idxStorageKey, String(currentIndex));
    } catch {}
  }, [currentIndex, idxStorageKey]);

  const subjects = useMemo(() => {
    const map = new Map<string, { slug: string; name: string; firstIdx: number; total: number; answered: number }>();
    questions.forEach((q, idx) => {
      const existing = map.get(q.subject_slug);
      const isAns = hasAnswerValue(responses[q.id]?.answer);
      if (!existing) {
        map.set(q.subject_slug, {
          slug: q.subject_slug,
          name: q.subject_name,
          firstIdx: idx,
          total: 1,
          answered: isAns ? 1 : 0,
        });
      } else {
        existing.total++;
        if (isAns) existing.answered++;
      }
    });
    return Array.from(map.values());
  }, [questions, responses]);

  const stats = useMemo(() => {
    let answered = 0;
    let marked = 0;
    let answeredMarked = 0;
    let notAnswered = 0;
    let notVisited = 0;

    for (const q of questions) {
      const st = responses[q.id]?.status;
      if (!st) notVisited++;
      else if (st === "answered") answered++;
      else if (st === "marked_review") marked++;
      else if (st === "answered_marked") answeredMarked++;
      else notAnswered++;
    }
    return {
      answered,
      marked,
      answeredMarked,
      notAnswered,
      notVisited,
      totalAnswered: answered + answeredMarked,
    };
  }, [questions, responses]);

  const saveProgress = useCallback(
    async (silent = true) => {
      if (isSubmitting) return;
      if (!silent) setSaveState("saving");
      try {
        const res = await fetch("/api/mock/save", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify({
            testId: session.id,
            responses: responsesRef.current,
          }),
        });
        if (res.ok) {
          const data = (await res.json()) as { expired?: boolean };
          dirtyRef.current = false;
          setSaveState("saved");
          if (data.expired) {
            allowLeaveRef.current = true;
            router.refresh();
          }
        }
      } catch {
        // non-fatal; retried next cycle
      }
    },
    [isSubmitting, router, session.id]
  );

  const handleSubmitTest = useCallback(async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    allowLeaveRef.current = true;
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
        allowLeaveRef.current = false;
        return;
      }

      try {
        sessionStorage.removeItem(idxStorageKey);
        for (let i = localStorage.length - 1; i >= 0; i--) {
          const k = localStorage.key(i);
          if (k && k.includes(session.id)) localStorage.removeItem(k);
        }
      } catch {}

      delete document.documentElement.dataset.virtusExamLive;
      window.dispatchEvent(new CustomEvent("VIRTUS:exam-lock", { detail: { locked: false } }));
      router.refresh();
    } catch (err) {
      setSubmitError((err as Error).message || "Network error during submission.");
      setIsSubmitting(false);
      allowLeaveRef.current = false;
    }
  }, [idxStorageKey, isSubmitting, router, session.id]);

  const handleLeaveAndSave = useCallback(async () => {
    if (isLeaving || isSubmitting) return;
    setIsLeaving(true);
    allowLeaveRef.current = true;
    await saveProgress(false);
    delete document.documentElement.dataset.virtusExamLive;
    window.dispatchEvent(new CustomEvent("VIRTUS:exam-lock", { detail: { locked: false } }));
    router.push("/mock");
    router.refresh();
  }, [isLeaving, isSubmitting, router, saveProgress]);

  // Periodic background auto-save + pagehide flush
  useEffect(() => {
    const interval = setInterval(() => {
      if (dirtyRef.current && !isSubmitting) {
        void saveProgress(true);
      }
    }, 12000);

    const onVisibility = () => {
      if (document.visibilityState === "hidden" && !isSubmitting) {
        void saveProgress(true);
      }
    };

    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (allowLeaveRef.current || isSubmitting) return;
      void saveProgress(true);
      e.preventDefault();
      e.returnValue = "";
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, [isSubmitting, saveProgress]);

  // True wall-clock countdown + per-question time spent tracker
  useEffect(() => {
    const tick = () => {
      const rem = Math.max(0, Math.floor((endTimeMs - Date.now()) / 1000));
      setSecondsLeft(rem);

      if (rem <= 0) {
        if (!hasAutoSubmittedRef.current) {
          hasAutoSubmittedRef.current = true;
          void handleSubmitTest();
        }
        return;
      }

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
    };

    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [currentIndex, endTimeMs, handleSubmitTest, questions]);

  const navigateToQuestion = useCallback(
    (targetIdx: number) => {
      if (targetIdx < 0 || targetIdx >= questions.length) return;
      const targetQ = questions[targetIdx];
      setResponses((prev) => {
        if (prev[targetQ.id]) return prev;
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
    },
    [questions]
  );

  const updateAnswerDraft = useCallback(
    (newAnswer: string | string[] | null) => {
      if (!activeQuestion) return;
      dirtyRef.current = true;
      setSaveState("idle");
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
    },
    [activeQuestion]
  );

  const handleToggleMultiOption = useCallback(
    (key: string) => {
      if (!activeQuestion) return;
      const current = responses[activeQuestion.id]?.answer;
      const arr = Array.isArray(current) ? [...current] : [];
      const next = arr.includes(key) ? arr.filter((k) => k !== key) : [...arr, key].sort();
      updateAnswerDraft(next.length > 0 ? next : null);
    },
    [activeQuestion, responses, updateAnswerDraft]
  );

  const handleSaveAndNext = useCallback(() => {
    if (!activeQuestion) return;
    const entry = responsesRef.current[activeQuestion.id];
    const answered = hasAnswerValue(entry?.answer);
    dirtyRef.current = true;
    setResponses((prev) => ({
      ...prev,
      [activeQuestion.id]: {
        answer: entry?.answer ?? null,
        status: answered ? "answered" : "not_answered",
        timeSpentSec: entry?.timeSpentSec ?? 0,
      },
    }));
    void saveProgress(true);
    if (currentIndex + 1 < questions.length) {
      navigateToQuestion(currentIndex + 1);
    }
  }, [activeQuestion, currentIndex, navigateToQuestion, questions.length, saveProgress]);

  const handleMarkForReview = useCallback(() => {
    if (!activeQuestion) return;
    const entry = responsesRef.current[activeQuestion.id];
    const answered = hasAnswerValue(entry?.answer);
    dirtyRef.current = true;
    setResponses((prev) => ({
      ...prev,
      [activeQuestion.id]: {
        answer: entry?.answer ?? null,
        status: answered ? "answered_marked" : "marked_review",
        timeSpentSec: entry?.timeSpentSec ?? 0,
      },
    }));
    void saveProgress(true);
    if (currentIndex + 1 < questions.length) {
      navigateToQuestion(currentIndex + 1);
    }
  }, [activeQuestion, currentIndex, navigateToQuestion, questions.length, saveProgress]);

  const handleClearResponse = useCallback(() => {
    if (!activeQuestion) return;
    dirtyRef.current = true;
    setResponses((prev) => ({
      ...prev,
      [activeQuestion.id]: {
        answer: null,
        status: "not_answered",
        timeSpentSec: prev[activeQuestion.id]?.timeSpentSec ?? 0,
      },
    }));
  }, [activeQuestion]);

  // Keyboard shortcuts for fast CBT flow (arrows + A-D for MCQ)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (confirmSubmit || confirmLeave) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        navigateToQuestion(currentIndex + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        navigateToQuestion(currentIndex - 1);
      } else if (activeQuestion?.question_type === "mcq") {
        const keyMap: Record<string, string> = {
          a: "A", b: "B", c: "C", d: "D",
          "1": "A", "2": "B", "3": "C", "4": "D",
        };
        const optKey = keyMap[e.key.toLowerCase()];
        if (optKey && activeQuestion.options.some((o) => o.key === optKey)) {
          updateAnswerDraft(optKey);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeQuestion, confirmLeave, confirmSubmit, currentIndex, navigateToQuestion, updateAnswerDraft]);

  if (!activeQuestion) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-slate-800 bg-[#0b1324] p-6 text-center text-slate-300">
        No questions found in this session.
      </div>
    );
  }

  const currentEntry = responses[activeQuestion.id];
  const currentAnswer = currentEntry?.answer ?? null;
  const marking = getQuestionMarking(
    session.exam_slug,
    activeQuestion.question_type,
    session.positive_marks,
    session.negative_marks
  );

  const isLowTime = secondsLeft <= 300;
  const isCriticalTime = secondsLeft <= 120;
  const progressPct = questions.length > 0 ? Math.round((stats.totalAnswered / questions.length) * 100) : 0;

  const paletteBtnStyle = (qId: string, idx: number) => {
    const st = responses[qId]?.status;
    const isCurrent = idx === currentIndex;
    let base = "border-slate-800 bg-[#070b14] text-slate-400 hover:border-slate-600";
    if (st === "answered") base = "border-emerald-400/50 bg-emerald-500/20 text-emerald-200";
    else if (st === "answered_marked") base = "border-violet-400/60 bg-violet-500/25 text-violet-200";
    else if (st === "marked_review") base = "border-amber-400/50 bg-amber-500/20 text-amber-200";
    else if (st === "not_answered") base = "border-rose-400/40 bg-rose-500/15 text-rose-200";

    return `${base} ${isCurrent ? "ring-2 ring-cyan-400 ring-offset-1 ring-offset-[#0b1324] scale-[1.04]" : ""}`;
  };

  const richExtra = activeQuestion as MockQuestionItem & {
    diagramSvg?: string | null;
    dataTable?: { headers: string[]; rows: string[][] } | null;
  };

  return (
    <div className="mx-auto max-w-7xl space-y-4 pb-8">
      {/* Premium CBT Command Bar */}
      <div className="rounded-2xl border border-white/10 bg-[#0b1324]/95 px-4 py-3 shadow-xl backdrop-blur-xl">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-cyan-400/35 bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                {session.exam_name}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                <CloudCheck className={`h-3.5 w-3.5 ${saveState === "saving" ? "text-amber-300 animate-pulse" : "text-emerald-400"}`} />
                {saveState === "saving" ? "Saving..." : "Synced"}
              </span>
            </div>
            <h1 className="truncate text-sm sm:text-base font-bold text-white">
              {session.title}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Real Countdown Clock */}
            <div
              className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 font-mono text-sm font-bold tracking-wider transition ${
                isCriticalTime
                  ? "border-rose-500/60 bg-rose-500/15 text-rose-300 animate-pulse"
                  : isLowTime
                  ? "border-amber-400/50 bg-amber-500/15 text-amber-200"
                  : "border-white/10 bg-[#070b14] text-cyan-300"
              }`}
            >
              <Clock className="h-4 w-4 shrink-0" />
              <span>{formatSeconds(secondsLeft)}</span>
            </div>

            <button
              type="button"
              onClick={() => setMobilePaletteOpen(true)}
              className="lg:hidden inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#070b14] px-3 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-400/40"
            >
              <LayoutGrid className="h-3.5 w-3.5 text-cyan-400" />
              <span>{currentIndex + 1}/{questions.length}</span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmLeave(true)}
              disabled={isSubmitting || isLeaving}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-200 hover:border-amber-400/45 hover:bg-amber-500/10 hover:text-amber-200 transition disabled:opacity-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Leave &amp; Save</span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmSubmit(true)}
              disabled={isSubmitting}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-sky-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-lg shadow-cyan-500/20 hover:from-cyan-400 hover:to-sky-400 transition disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
              Submit
            </button>
          </div>
        </div>

        {/* Thin Live Completion Track */}
        <div className="mt-3 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800/90">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="font-mono text-[11px] font-semibold text-slate-400">
            {stats.totalAnswered}/{questions.length} Answered
          </span>
        </div>
      </div>

      {/* Subject Switcher Bar */}
      <div className="flex flex-wrap items-center gap-2">
        {subjects.map((sub) => {
          const active = activeQuestion.subject_slug === sub.slug;
          return (
            <button
              key={sub.slug}
              type="button"
              onClick={() => navigateToQuestion(sub.firstIdx)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                active
                  ? "border-cyan-400/55 bg-cyan-500/15 text-white shadow-[0_0_16px_-6px_rgba(34,211,238,0.6)]"
                  : "border-white/10 bg-[#0b1324]/80 text-slate-400 hover:border-white/25 hover:text-white"
              }`}
            >
              <span>{sub.name}</span>
              <span className="rounded-md bg-black/50 px-1.5 py-0.5 font-mono text-[10px] text-cyan-300">
                {sub.answered}/{sub.total}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Split CBT Workspace */}
      <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
        {/* Left: Minimal Rich Question Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b1324]/95 p-5 sm:p-6 shadow-xl min-h-[520px]">
          <div className="space-y-5">
            {/* Question Metadata Row */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-cyan-500/15 border border-cyan-400/35 px-2.5 py-1 font-mono text-xs font-bold text-cyan-200">
                  Q.{currentIndex + 1}
                </span>
                <span className="rounded-lg border border-white/10 bg-[#070b14] px-2.5 py-1 text-[11px] font-semibold text-slate-200">
                  {activeQuestion.chapter_name}
                </span>
                <span className="rounded-lg border border-white/10 bg-[#070b14] px-2.5 py-1 text-[11px] uppercase tracking-wide text-slate-400">
                  {activeQuestion.question_type === "numerical"
                    ? "Numerical"
                    : activeQuestion.question_type === "multi_correct"
                    ? "Multi-Correct"
                    : "Single MCQ"}
                </span>
              </div>
              <div className="flex items-center gap-2 font-mono text-xs">
                <span className="rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2 py-0.5 font-bold text-emerald-300">
                  +{marking.pos}
                </span>
                <span className="rounded-lg border border-rose-400/30 bg-rose-500/10 px-2 py-0.5 font-bold text-rose-300">
                  {marking.neg > 0 ? `-${marking.neg}` : "0"}
                </span>
              </div>
            </div>

            {/* Question Stem */}
            <div className="text-sm sm:text-[15.5px] leading-relaxed text-slate-100">
              <KaTeXRenderer text={activeQuestion.question_latex} />
            </div>

            {/* Optional Diagram / Rich Block */}
            {activeQuestion.question_image_url && (
              <div className="my-3 flex justify-center rounded-xl border border-white/10 bg-[#070b14] p-3">
                <DiagramImage src={activeQuestion.question_image_url} alt="Question diagram" />
              </div>
            )}
            <MockRichBlock diagramSvg={richExtra.diagramSvg} dataTable={richExtra.dataTable} />

            {/* Interactive Answer Input */}
            <div className="pt-1">
              {activeQuestion.question_type === "numerical" ? (
                <div className="max-w-sm space-y-3 rounded-2xl border border-white/10 bg-[#070b14] p-4">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Enter Numerical Answer
                  </label>
                  <input
                    type="text"
                    inputMode="decimal"
                    value={typeof currentAnswer === "string" ? currentAnswer : ""}
                    onChange={(e) => updateAnswerDraft(e.target.value)}
                    placeholder="Type value (e.g. 12 or 4.5)"
                    className="w-full rounded-xl border border-white/15 bg-[#0b1324] px-3.5 py-2.5 font-mono text-base font-bold text-white focus:border-cyan-400 focus:outline-none"
                  />
                  <NumericalKeypad
                    value={typeof currentAnswer === "string" ? currentAnswer : ""}
                    onChange={(val: string) => updateAnswerDraft(val)}
                  />
                </div>
              ) : (
                <div className="grid gap-2.5">
                  {activeQuestion.options.map((opt) => {
                    const isSelected =
                      activeQuestion.question_type === "multi_correct"
                        ? Array.isArray(currentAnswer) && currentAnswer.includes(opt.key)
                        : currentAnswer === opt.key;

                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() =>
                          activeQuestion.question_type === "multi_correct"
                            ? handleToggleMultiOption(opt.key)
                            : updateAnswerDraft(opt.key)
                        }
                        className={`group flex w-full items-start gap-3.5 rounded-xl border p-3.5 text-left transition ${
                          isSelected
                            ? "border-cyan-400 bg-cyan-500/15 shadow-[0_0_20px_-8px_rgba(34,211,238,0.65)]"
                            : "border-white/10 bg-[#070b14]/85 hover:border-white/25 hover:bg-[#0f192f]"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold transition ${
                            isSelected
                              ? "border-cyan-300 bg-cyan-400 text-slate-950"
                              : "border-white/15 bg-white/[0.04] text-slate-300 group-hover:border-cyan-400/50"
                          }`}
                        >
                          {opt.key}
                        </span>
                        <div className="flex-1 text-sm leading-relaxed text-slate-100">
                          <KaTeXRenderer text={opt.text} />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Bottom Ergonomic Action Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => navigateToQuestion(currentIndex - 1)}
                className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#070b14] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-white/25 disabled:opacity-40 transition"
              >
                <ChevronLeft className="h-3.5 w-3.5" /> Prev
              </button>
              <button
                type="button"
                onClick={handleClearResponse}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#070b14] px-3 py-2 text-xs font-semibold text-slate-300 hover:border-rose-400/40 hover:text-rose-200 transition"
              >
                <Eraser className="h-3.5 w-3.5" /> Clear
              </button>
              <button
                type="button"
                onClick={handleMarkForReview}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-500/20 transition"
              >
                <Bookmark className="h-3.5 w-3.5" /> Mark Review &amp; Next
              </button>
            </div>

            <button
              type="button"
              onClick={handleSaveAndNext}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs font-bold text-slate-950 shadow-md shadow-emerald-500/20 hover:bg-emerald-400 transition"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {currentIndex + 1 < questions.length ? "Save & Next" : "Save Answer"}
              {currentIndex + 1 < questions.length && <ChevronRight className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Right: Sticky Question Palette (Desktop) */}
        <aside className="hidden lg:flex flex-col rounded-2xl border border-white/10 bg-[#0b1324]/95 p-4 shadow-xl h-fit sticky top-20 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Question Palette
            </p>
            <span className="font-mono text-[11px] text-cyan-300">{pattern.badgeLabel}</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="flex items-center justify-between rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1.5 text-emerald-200">
              <span>Answered</span>
              <strong className="font-mono">{stats.answered}</strong>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-rose-400/25 bg-rose-500/10 px-2.5 py-1.5 text-rose-200">
              <span>Unanswered</span>
              <strong className="font-mono">{stats.notAnswered}</strong>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-amber-400/25 bg-amber-500/10 px-2.5 py-1.5 text-amber-200">
              <span>Review</span>
              <strong className="font-mono">{stats.marked}</strong>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-violet-400/25 bg-violet-500/10 px-2.5 py-1.5 text-violet-200">
              <span>Ans+Review</span>
              <strong className="font-mono">{stats.answeredMarked}</strong>
            </div>
          </div>

          <div className="virtus-scroll max-h-[340px] overflow-y-auto pr-1">
            <div className="grid grid-cols-5 gap-2">
              {questions.map((q, idx) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => navigateToQuestion(idx)}
                  className={`flex h-9 items-center justify-center rounded-lg border font-mono text-xs font-bold transition ${paletteBtnStyle(q.id, idx)}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#070b14] p-2.5 text-[11px] text-slate-400 flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-cyan-400 shrink-0" />
            <span>Shortcuts: A-D to answer, Left / Right arrows to navigate.</span>
          </div>
        </aside>
      </div>

      {/* Mobile Palette Drawer */}
      {mobilePaletteOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 p-3 backdrop-blur-sm lg:hidden">
          <div className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0b1324] p-4 space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-white">Question Palette</p>
              <button
                type="button"
                onClick={() => setMobilePaletteOpen(false)}
                className="rounded-lg border border-white/10 p-1.5 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="virtus-scroll max-h-64 overflow-y-auto grid grid-cols-5 gap-2 pr-1">
              {questions.map((q, idx) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => navigateToQuestion(idx)}
                  className={`flex h-10 items-center justify-center rounded-lg border font-mono text-xs font-bold transition ${paletteBtnStyle(q.id, idx)}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Intentional Leave & Save Modal */}
      {confirmLeave && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-amber-400/35 bg-[#0b1324] p-5 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-500/15 text-amber-300">
                <LogOut className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-bold text-white">Leave Test &amp; Save Progress?</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  All {stats.totalAnswered} answered questions, review flags, and your current question (Q.{currentIndex + 1}) will be saved so you can resume right from here.
                </p>
                <p className="mt-2 rounded-lg border border-amber-400/25 bg-amber-500/10 px-2.5 py-1.5 text-[11px] font-medium text-amber-200">
                  Note: Your exam clock ({formatSeconds(secondsLeft)} left) continues running in real time and will auto-submit if time runs out.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setConfirmLeave(false)}
                className="rounded-xl border border-white/10 bg-[#070b14] px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white"
              >
                Stay in Exam
              </button>
              <button
                type="button"
                onClick={() => void handleLeaveAndSave()}
                disabled={isLeaving}
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300 disabled:opacity-50"
              >
                {isLeaving ? "Saving..." : "Save & Leave to Mock Arena"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {confirmSubmit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl border border-cyan-400/35 bg-[#0b1324] p-5 shadow-2xl space-y-4">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
                <AlertTriangle className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-bold text-white">Submit Mock Test?</h2>
                <p className="mt-1 text-xs text-slate-300">
                  Once submitted, your score, accuracy, and solutions will be finalized immediately.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-2.5">
                <p className="font-mono text-base font-bold text-emerald-300">{stats.totalAnswered}</p>
                <p className="text-[10px] text-slate-400">Answered</p>
              </div>
              <div className="rounded-xl border border-amber-400/25 bg-amber-500/10 p-2.5">
                <p className="font-mono text-base font-bold text-amber-300">{stats.marked}</p>
                <p className="text-[10px] text-slate-400">Marked</p>
              </div>
              <div className="rounded-xl border border-slate-700 bg-[#070b14] p-2.5">
                <p className="font-mono text-base font-bold text-slate-200">{questions.length - stats.totalAnswered}</p>
                <p className="text-[10px] text-slate-400">Unattempted</p>
              </div>
            </div>

            {submitError && (
              <p className="rounded-lg border border-rose-500/40 bg-rose-500/15 px-3 py-2 text-xs text-rose-200">
                {submitError}
              </p>
            )}

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                disabled={isSubmitting}
                className="rounded-xl border border-white/10 bg-[#070b14] px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleSubmitTest()}
                disabled={isSubmitting}
                className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-500 px-5 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400 disabled:opacity-50"
              >
                {isSubmitting ? "Evaluating..." : "Confirm & Submit"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
// ===== [END SECTION] =====
