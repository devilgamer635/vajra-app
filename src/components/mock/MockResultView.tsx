"use client";
import { getQuestionMarking } from "@/lib/mock/marking";
import { DiagramImage } from "@/components/DiagramImage";
import { DeepMockAnalytics } from "@/components/mock/DeepMockAnalytics";
import { ExamForensicsPanel } from "@/components/mock/ExamForensicsPanel";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import katex from "katex";
import {
  ArrowLeft,
  ArrowUp,
  Award,
  CheckCircle2,
  Clock,
  MinusCircle,
  Target,
  XCircle,
} from "lucide-react";
import type { MockQuestionItem, MockTestSessionData } from "@/types/mock.types";

interface MockResultViewProps {
  session: MockTestSessionData;
}

type ReviewFilter = "all" | "correct" | "incorrect" | "unattempted";

function sanitizeMathSource(raw: string): string {
  return raw
    .replace(/\uFFFD/g, "")
    .replace(/\r(?=ight|ho|ightarrow|angle)/g, "\\r")
    .replace(/\x08(?=eta|inom|ar|egin|matrix)/g, "\\b")
    .replace(/\t(?=heta|imes|au|an|ext|o|riangle)/g, "\\t")
    .replace(/\f(?=rac|orall)/g, "\\f")
    .replace(/(?<![\\a-zA-Z])ight([)\]|.])/g, "\\right$1")
    .replace(/\\text\{\s*\^\\circ\s*([CFK]?)\s*\}/g, "^\\circ\\text{$1}");
}

function renderKaTeXHtml(text: string): string {
  if (!text) return "";
  const sanitized = sanitizeMathSource(text);
  const escaped = sanitized
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  return escaped.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, (_full, blockExpr, inlineExpr) => {
    const rawExpr = (blockExpr ?? inlineExpr ?? "")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/\\text\{\s*\^\\circ\s*([CFK]?)\s*\}/g, "^\\circ\\text{$1}");
    const displayMode = Boolean(blockExpr);
    try {
      return katex.renderToString(rawExpr, {
        displayMode,
        throwOnError: false,
        errorColor: "inherit",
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

function getCorrectLabel(q: MockQuestionItem): string {
  const c = q.correct_answer;
  if ("numeric" in c) return String(c.numeric);
  if ("values" in c) return c.values.join(", ");
  if ("value" in c) return c.value;
  return "";
}

function evaluateQuestionOutcome(
  q: MockQuestionItem,
  rawAnswer: string | string[] | null | undefined
): "correct" | "incorrect" | "unattempted" {
  const hasAttempt = Array.isArray(rawAnswer)
    ? rawAnswer.length > 0
    : typeof rawAnswer === "string" && rawAnswer.trim().length > 0;

  if (!hasAttempt || rawAnswer === null || rawAnswer === undefined) {
    return "unattempted";
  }

  const c = q.correct_answer;
  if (q.question_type === "numerical" && "numeric" in c) {
    const str = Array.isArray(rawAnswer) ? rawAnswer[0] : rawAnswer;
    const num = Number(str.trim());
    if (Number.isNaN(num)) return "incorrect";
    const tol = c.tolerance ?? 0.01;
    return Math.abs(num - c.numeric) <= tol ? "correct" : "incorrect";
  }

  if (q.question_type === "multi_correct" && "values" in c) {
    const userArr = Array.isArray(rawAnswer)
      ? rawAnswer.map((s) => s.trim().toUpperCase()).filter(Boolean)
      : rawAnswer
          .split(",")
          .map((s) => s.trim().toUpperCase())
          .filter(Boolean);
    const expected = [...c.values].map((s) => s.trim().toUpperCase()).sort();
    const actual = Array.from(new Set(userArr)).sort();
    return expected.length === actual.length &&
      expected.every((val, idx) => val === actual[idx])
      ? "correct"
      : "incorrect";
  }

  if ("value" in c) {
    const str = Array.isArray(rawAnswer) ? rawAnswer[0] : rawAnswer;
    return str.trim().toUpperCase() === c.value.trim().toUpperCase()
      ? "correct"
      : "incorrect";
  }

  return "incorrect";
}

export default function MockResultView({ session }: MockResultViewProps) {
  const [filter, setFilter] = useState<ReviewFilter>("all");
  const responses = useMemo(() => session.responses ?? {}, [session.responses]);

  const evaluated = useMemo(() => {
    return session.questions.map((q, index) => {
      const entry = responses[q.id];
      const outcome = evaluateQuestionOutcome(q, entry?.answer);
      const userAnswerDisplay = Array.isArray(entry?.answer)
        ? entry.answer.join(", ")
        : entry?.answer || "Not Attempted";

      return {
        index,
        question: q,
        outcome,
        userAnswerDisplay,
        correctDisplay: getCorrectLabel(q),
        timeSpentSec: entry?.timeSpentSec ?? 0,
      };
    });
  }, [responses, session.questions]);

  const counts = useMemo(() => {
    let correct = 0;
    let incorrect = 0;
    let unattempted = 0;
    for (const item of evaluated) {
      if (item.outcome === "correct") correct++;
      else if (item.outcome === "incorrect") incorrect++;
      else unattempted++;
    }
    return { correct, incorrect, unattempted };
  }, [evaluated]);

  const subjectBreakdown = useMemo(() => {
    const map = new Map<
      string,
      {
        name: string;
        total: number;
        correct: number;
        incorrect: number;
        unattempted: number;
        marks: number; maxMarks: number;
      }
    >();

    for (const item of evaluated) {
      const key = item.question.subject_slug;
      const cur = map.get(key) ?? {
        name: item.question.subject_name,
        total: 0,
        correct: 0,
        incorrect: 0,
        unattempted: 0,
        marks: 0,
        maxMarks: 0,
      };
      const { pos, neg } = getQuestionMarking(
        session.exam_slug,
        item.question.question_type,
        session.positive_marks,
        session.negative_marks
      );
      cur.total++;
      cur.maxMarks += pos;
      if (item.outcome === "correct") {
        cur.correct++;
        cur.marks += pos;
      } else if (item.outcome === "incorrect") {
        cur.incorrect++;
        cur.marks -= neg;
      } else {
        cur.unattempted++;
      }
      map.set(key, cur);
    }

    return Array.from(map.values());
  }, [evaluated, session.exam_slug, session.negative_marks, session.positive_marks]);

  const chapterBreakdown = useMemo(() => {
    const map = new Map<
      string,
      { chapter: string; subject: string; total: number; correct: number; incorrect: number; marks: number }
    >();
    for (const item of evaluated) {
      const chap = item.question.chapter_name || "General";
      const key = item.question.subject_slug + "::" + chap;
      const cur = map.get(key) ?? {
        chapter: chap,
        subject: item.question.subject_name,
        total: 0,
        correct: 0,
        incorrect: 0,
        marks: 0,
      };
      const { pos, neg } = getQuestionMarking(
        session.exam_slug,
        item.question.question_type,
        session.positive_marks,
        session.negative_marks
      );
      cur.total++;
      if (item.outcome === "correct") {
        cur.correct++;
        cur.marks += pos;
      } else if (item.outcome === "incorrect") {
        cur.incorrect++;
        cur.marks -= neg;
      }
      map.set(key, cur);
    }
    return Array.from(map.values()).sort((a, b) => a.marks - b.marks);
  }, [evaluated, session.exam_slug, session.negative_marks, session.positive_marks]);

  const [showBackToTop, setShowBackToTop] = useState(false);

  // Ensure TopBar, Sidebar, Search & Diamonds are fully unlocked on detailed analysis
  useEffect(() => {
    delete document.documentElement.dataset.virtusExamLive;
    window.dispatchEvent(new CustomEvent("VIRTUS:exam-lock", { detail: { locked: false } }));
    const onScroll = () => setShowBackToTop(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filteredItems = evaluated.filter((item) =>
    filter === "all" ? true : item.outcome === filter
  );

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/mock"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-indigo-500 dark:text-indigo-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Mock Arena
          </Link>
          <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl dark:text-white">
            {session.title}
          </h1>
          <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-400">
            {session.exam_name} · {session.questions.length} Questions · {session.duration_minutes} Mins
          </p>
        </div>

        <Link
          href="/mock"
          className="rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-sky-500/90"
        >
          Configure New Mock
        </Link>
      </div>

      {/* KPI Scorecard */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 shadow-sm dark:border-slate-800 dark:bg-zinc-950">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 dark:text-slate-400">
            <Award className="h-4 w-4 text-indigo-500" />
            Total Score
          </div>
          <div className="mt-2 text-2xl font-extrabold text-white dark:text-white">
            {session.score ?? 0}{" "}
            <span className="text-sm font-medium text-slate-400">
              / {session.max_score ?? evaluated.reduce((s, item) => s + getQuestionMarking(session.exam_slug, item.question.question_type, session.positive_marks, session.negative_marks).pos, 0)}
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 shadow-sm dark:border-slate-800 dark:bg-zinc-950">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 dark:text-slate-400">
            <Target className="h-4 w-4 text-emerald-500" />
            Accuracy
          </div>
          <div className="mt-2 text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {session.accuracy_pct ?? 0}%
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 shadow-sm dark:border-slate-800 dark:bg-zinc-950">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 dark:text-slate-400">
            <Award className="h-4 w-4 text-amber-500" />
            Est. Percentile
          </div>
          <div className="mt-2 text-2xl font-extrabold text-amber-600 dark:text-amber-400">
            ~{session.percentile ?? 0}%ile
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 shadow-sm dark:border-slate-800 dark:bg-zinc-950">
          <div className="text-xs font-semibold text-slate-400 dark:text-slate-400">
            Question Breakdown
          </div>
          <div className="mt-2.5 flex items-center gap-3 text-xs font-bold">
            <span className="text-emerald-600 dark:text-emerald-400">
              {counts.correct} Correct
            </span>
            <span className="text-rose-600 dark:text-rose-400">
              {counts.incorrect} Wrong
            </span>
            <span className="text-slate-400 dark:text-slate-400">
              {counts.unattempted} Skip
            </span>
          </div>
        </div>
      </div>

      {/* Subject-Wise Analysis Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0D1424] shadow-sm dark:border-slate-800 dark:bg-zinc-950">
        <div className="border-b border-slate-800/80 px-6 py-4 dark:border-slate-800">
          <h2 className="text-sm font-bold text-white dark:text-white">
            Subject-Wise Performance
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-black text-slate-400 dark:bg-black/60 dark:text-slate-400">
              <tr>
                <th className="px-6 py-3 font-semibold">Subject</th>
                <th className="px-6 py-3 font-semibold">Total Qs</th>
                <th className="px-6 py-3 font-semibold">Correct</th>
                <th className="px-6 py-3 font-semibold">Incorrect</th>
                <th className="px-6 py-3 font-semibold">Unattempted</th>
                <th className="px-6 py-3 font-semibold">Net Marks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 dark:divide-slate-800">
              {subjectBreakdown.map((row) => (
                <tr key={row.name}>
                  <td className="px-6 py-3.5 font-semibold text-white dark:text-white">
                    {row.name}
                  </td>
                  <td className="px-6 py-3.5 text-slate-300 dark:text-slate-300">{row.total}</td>
                  <td className="px-6 py-3.5 font-semibold text-emerald-600 dark:text-emerald-400">
                    {row.correct}
                  </td>
                  <td className="px-6 py-3.5 font-semibold text-rose-600 dark:text-rose-400">
                    {row.incorrect}
                  </td>
                  <td className="px-6 py-3.5 text-slate-400 dark:text-slate-400">
                    {row.unattempted}
                  </td>
                  <td className="px-6 py-3.5 font-bold text-white dark:text-white">
                    {row.marks} / {row.maxMarks}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Chapter-Wise Breakdown */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0D1424] shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-800/80 px-6 py-4">
          <h2 className="text-sm font-bold text-white">Chapter-Wise Accuracy &amp; Net Marks</h2>
          <span className="text-[11px] text-slate-400">Sorted lowest-to-highest net marks</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-black text-slate-400">
              <tr>
                <th className="px-6 py-3 font-semibold">Chapter</th>
                <th className="px-6 py-3 font-semibold">Subject</th>
                <th className="px-6 py-3 font-semibold">Correct / Total</th>
                <th className="px-6 py-3 font-semibold">Incorrect</th>
                <th className="px-6 py-3 font-semibold">Net Marks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {chapterBreakdown.map((row) => (
                <tr key={row.subject + "-" + row.chapter}>
                  <td className="px-6 py-3 font-semibold text-white">{row.chapter}</td>
                  <td className="px-6 py-3 text-slate-300">{row.subject}</td>
                  <td className="px-6 py-3 font-mono text-emerald-400">{row.correct} / {row.total}</td>
                  <td className="px-6 py-3 font-mono text-rose-400">{row.incorrect}</td>
                  <td className="px-6 py-3 font-mono font-bold text-white">{row.marks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Solution Review Section */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-bold text-white dark:text-white">
            Detailed Question &amp; Solution Review
          </h2>

          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: "all", label: `All (${evaluated.length})` },
                { key: "correct", label: `Correct (${counts.correct})` },
                { key: "incorrect", label: `Incorrect (${counts.incorrect})` },
                { key: "unattempted", label: `Unattempted (${counts.unattempted})` },
              ] as { key: ReviewFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  filter === tab.key
                    ? "bg-sky-500 text-white"
                    : "border border-slate-800 bg-[#0D1424] text-slate-300 hover:bg-black dark:border-slate-800 dark:bg-zinc-950 dark:text-slate-300"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filteredItems.map(({ index, question, outcome, userAnswerDisplay, correctDisplay, timeSpentSec }) => (
            <div
              key={question.id}
              className="rounded-2xl border border-slate-800 bg-[#0D1424] p-6 shadow-sm dark:border-slate-800 dark:bg-zinc-950"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="rounded-md bg-zinc-950 px-2 py-0.5 text-xs font-bold text-white dark:bg-slate-800">
                    Q.{index + 1}
                  </span>
                  <span className="text-xs font-medium text-slate-400 dark:text-slate-400">
                    {question.subject_name} · {question.chapter_name} · {question.year}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1 text-slate-400 dark:text-slate-400">
                    <Clock className="h-3.5 w-3.5" />
                    {timeSpentSec}s
                  </span>

                  {outcome === "correct" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-semibold text-emerald-300 dark:bg-emerald-950/70 dark:text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      +{getQuestionMarking(session.exam_slug, question.question_type, session.positive_marks, session.negative_marks).pos}
                    </span>
                  )}
                  {outcome === "incorrect" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2.5 py-0.5 font-semibold text-rose-300 dark:bg-rose-950/70 dark:text-rose-300">
                      <XCircle className="h-3.5 w-3.5" />
                      {(() => { const n = getQuestionMarking(session.exam_slug, question.question_type, session.positive_marks, session.negative_marks).neg; return n > 0 ? `-${n}` : "0"; })()}
                    </span>
                  )}
                  {outcome === "unattempted" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-zinc-950 px-2.5 py-0.5 font-semibold text-slate-300 dark:bg-slate-800 dark:text-slate-300">
                      <MinusCircle className="h-3.5 w-3.5" />
                      0
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-4 space-y-3 text-sm text-white dark:text-slate-100">
                <MathText content={question.question_latex} />
                {question.question_image_url && (
                  <div className="inline-block rounded-xl border border-slate-800 bg-white p-2">
                    <DiagramImage src={question.question_image_url} alt={`Question ${index + 1} figure`} />
                  </div>
                )}
              </div>

              {question.options.length > 0 && (
                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {question.options.map((opt) => (
                    <div
                      key={opt.key}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-black/70 p-3 text-xs dark:border-slate-800 dark:bg-black/40"
                    >
                      <span className="font-bold text-slate-200 dark:text-slate-300">
                        ({opt.key})
                      </span>
                      <div className="flex-1 space-y-1.5">
                        {opt.text && (
                          <MathText content={opt.text} className="text-slate-200 dark:text-slate-300" />
                        )}
                        {opt.image_url && (
                          <div className="inline-block rounded-lg border border-slate-800 bg-white p-1.5">
                            <DiagramImage src={opt.image_url} alt={`Option ${opt.key}`} compact />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="mt-4 flex flex-wrap gap-6 rounded-xl bg-black px-4 py-3 text-xs dark:bg-black/70">
                <div>
                  <span className="text-slate-400 dark:text-slate-400">Your Answer: </span>
                  <strong
                    className={
                      outcome === "correct"
                        ? "text-emerald-600 dark:text-emerald-400"
                        : outcome === "incorrect"
                        ? "text-rose-600 dark:text-rose-400"
                        : "text-slate-300 dark:text-slate-300"
                    }
                  >
                    {userAnswerDisplay}
                  </strong>
                </div>
                <div>
                  <span className="text-slate-400 dark:text-slate-400">Correct Answer: </span>
                  <strong className="text-emerald-600 dark:text-emerald-400">
                    {correctDisplay}
                  </strong>
                </div>
              </div>

              {question.solution_latex && (
                <div className="mt-4 rounded-xl border border-sky-500/25 bg-sky-500/10 p-4 text-xs text-slate-200 dark:border-indigo-950 dark:bg-indigo-950/20 dark:text-slate-300">
                  <div className="mb-1 font-bold uppercase tracking-wider text-sky-300 dark:text-indigo-400">
                    Solution &amp; Verification
                  </div>
                  <MathText content={question.solution_latex} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {/* Smooth Floating Back-to-Top Button */}
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="fixed bottom-6 right-5 z-40 inline-flex items-center gap-1.5 rounded-full border border-cyan-400/50 bg-[#0b1324]/95 px-4 py-2.5 text-xs font-bold text-cyan-200 shadow-2xl shadow-cyan-500/20 backdrop-blur-xl hover:border-cyan-300 hover:bg-cyan-500/20 hover:text-white transition"
        >
          <ArrowUp className="h-4 w-4 text-cyan-300" />
          <span>Back to Top</span>
        </button>
      )}
    
      <ExamForensicsPanel session={session} />
      <DeepMockAnalytics session={session} evaluated={evaluated} />
    </div>
  );
}
