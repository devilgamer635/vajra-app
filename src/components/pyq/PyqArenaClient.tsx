"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import katex from "katex";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Filter,
  Lock,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";
import { emitTelemetryRefresh } from "@/lib/plan-conquer/client";

interface PyqOption {
  key: string;
  text: string;
}

interface PyqItem {
  id: string;
  question_uid: string;
  year: number;
  shift: string;
  subject: "physics" | "chemistry" | "mathematics";
  chapter_slug: string;
  chapter_title: string;
  topic: string;
  difficulty: "easy" | "medium" | "hard";
  question_type: "mcq" | "numerical";
  question_latex: string;
  options: PyqOption[];
  correct_answer: string;
  solution_latex: string;
  diagram_url: string | null;
}

interface Facets {
  years: number[];
  shifts: string[];
  topics: string[];
  chapters: Array<{ slug: string; title: string; subject: string }>;
}

const COMING_SOON_EXAMS = [
  { slug: "jee-advanced", name: "JEE Advanced", tag: "IIT Paper 1 & 2" },
  { slug: "neet", name: "NEET UG", tag: "NTA PCB Archive" },
  { slug: "bitsat", name: "BITSAT", tag: "Speed Archive" },
  { slug: "mht-cet", name: "MHT-CET", tag: "Maharashtra CET" },
  { slug: "eapcet", name: "TG / AP EAPCET", tag: "State Engineering" },
  { slug: "viteee", name: "VITEEE & COMEDK", tag: "Private CBT" },
];

function renderLatexHtml(input: string): string {
  if (!input) return "";
  const escaped = input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  const withBlocks = escaped.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => {
    try {
      return katex.renderToString(expr.trim(), { displayMode: true, throwOnError: false });
    } catch {
      return expr;
    }
  });

  return withBlocks
    .replace(/\$([^$\n]+?)\$/g, (_, expr) => {
      try {
        return katex.renderToString(expr.trim(), { displayMode: false, throwOnError: false });
      } catch {
        return expr;
      }
    })
    .replace(/\n/g, "<br/>");
}

function MathBlock({ text, className = "" }: { text: string; className?: string }) {
  const html = useMemo(() => renderLatexHtml(text), [text]);
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function PyqArenaClient() {
  const [questions, setQuestions] = useState<PyqItem[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [facets, setFacets] = useState<Facets>({ years: [], shifts: [], topics: [], chapters: [] });
  const [attempts, setAttempts] = useState<Record<string, { selected_answer: string; is_correct: boolean }>>({});
  const [loading, setLoading] = useState<boolean>(true);

  // Filters
  const [search, setSearch] = useState("");
  const [subject, setSubject] = useState("all");
  const [year, setYear] = useState("all");
  const [shift, setShift] = useState("all");
  const [chapter, setChapter] = useState("all");
  const [topic, setTopic] = useState("all");
  const [difficulty, setDifficulty] = useState("all");
  const [qType, setQType] = useState("all");

  // Interactive UI state per question
  const [draftAnswers, setDraftAnswers] = useState<Record<string, string>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const [submittingId, setSubmittingId] = useState<string | null>(null);

  const fetchArena = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({
        exam: "jee-main",
        subject,
        year,
        shift,
        chapter,
        topic,
        difficulty,
        type: qType,
        q: search.trim(),
      });
      const res = await fetch(`/api/pyq/arena?${qs.toString()}`, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setQuestions(Array.isArray(data.questions) ? data.questions : []);
      setTotalCount(Number(data.totalCount ?? 0));
      if (data.facets) setFacets(data.facets);
      if (data.attempts) setAttempts(data.attempts);
    } finally {
      setLoading(false);
    }
  }, [subject, year, shift, chapter, topic, difficulty, qType, search]);

  useEffect(() => {
    const t = setTimeout(() => {
      void fetchArena();
    }, 180);
    return () => clearTimeout(t);
  }, [fetchArena]);

  const filteredChapters = useMemo(() => {
    if (subject === "all") return facets.chapters;
    return facets.chapters.filter((c) => c.subject === subject);
  }, [facets.chapters, subject]);

  const handleSubmitAttempt = async (q: PyqItem, answerVal: string) => {
    const cleaned = answerVal.trim();
    if (!cleaned || submittingId === q.id) return;
    setSubmittingId(q.id);
    try {
      const res = await fetch("/api/pyq/arena", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ questionId: q.id, selectedAnswer: cleaned }),
      });
      if (!res.ok) return;
      const data = await res.json();
      setAttempts((prev) => ({
        ...prev,
        [q.id]: { selected_answer: cleaned.toUpperCase(), is_correct: Boolean(data.isCorrect) },
      }));
      setOpenSolutions((prev) => ({ ...prev, [q.id]: true }));
      emitTelemetryRefresh();
    } finally {
      setSubmittingId(null);
    }
  };

  const resetFilters = () => {
    setSearch("");
    setSubject("all");
    setYear("all");
    setShift("all");
    setChapter("all");
    setTopic("all");
    setDifficulty("all");
    setQType("all");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
            <Sparkles className="h-3.5 w-3.5" /> JEE Main Live · Verified Hybrid PYQ Archive
          </span>
          <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            JEE Main PYQ Arena
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
            Filter by Year, Shift, Subject, Chapter, Topic, Difficulty, and Question Type. Every solved question auto-syncs to Plan &amp; Conquer.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-bold text-indigo-700">
            {totalCount} Verified JEE Main PYQs
          </div>
        </div>
      </div>

      {/* Coming Soon Exam Strip */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-2.5">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Exam Archives
          </p>
          <span className="text-[11px] font-medium text-slate-500">
            JEE Main is 100% live · More archives rolling out next
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-xl border-2 border-indigo-600 bg-indigo-50 px-3 py-2 text-xs font-bold text-indigo-800">
            <CheckCircle2 className="h-3.5 w-3.5 text-indigo-600" />
            JEE Main
            <span className="rounded-full bg-indigo-600 px-1.5 py-0.5 text-[9px] font-bold text-white">
              LIVE
            </span>
          </span>
          {COMING_SOON_EXAMS.map((ex) => (
            <div
              key={ex.slug}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-500"
            >
              <Lock className="h-3 w-3 text-slate-400" />
              <span>{ex.name}</span>
              <span className="rounded-full border border-amber-200 bg-amber-50 px-1.5 py-0.5 text-[9px] font-bold text-amber-700">
                Coming Soon
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Comprehensive Search & Multi-Facet Filter Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-3">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search PYQ text, chapter, formula, or topic..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(["all", "physics", "chemistry", "mathematics"] as const).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => {
                  setSubject(sub);
                  setChapter("all");
                }}
                className={
                  subject === sub
                    ? "rounded-xl bg-indigo-600 px-3 py-2 text-xs font-bold text-white capitalize shadow-sm"
                    : "rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 capitalize"
                }
              >
                {sub === "all" ? "All PCM" : sub}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-800"
          >
            <option value="all">All Years</option>
            {facets.years.map((y) => (
              <option key={y} value={String(y)}>
                {y}
              </option>
            ))}
          </select>

          <select
            value={shift}
            onChange={(e) => setShift(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-800"
          >
            <option value="all">All Shifts</option>
            {facets.shifts.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={chapter}
            onChange={(e) => setChapter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-800"
          >
            <option value="all">All Chapters</option>
            {filteredChapters.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.title}
              </option>
            ))}
          </select>

          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-800"
          >
            <option value="all">All Topics</option>
            {facets.topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-800"
          >
            <option value="all">All Difficulty</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <select
            value={qType}
            onChange={(e) => setQType(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-800"
          >
            <option value="all">MCQ + Numerical</option>
            <option value="mcq">MCQ Only</option>
            <option value="numerical">Numerical Only</option>
          </select>
        </div>

        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span className="inline-flex items-center gap-1">
            <Filter className="h-3.5 w-3.5 text-indigo-600" />
            Showing <strong className="text-slate-900">{questions.length}</strong> matching questions
          </span>
          <button
            type="button"
            onClick={resetFilters}
            className="font-semibold text-indigo-600 hover:underline"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Question Feed */}
      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="h-52 rounded-2xl border border-slate-200 bg-white animate-pulse" />
          ))}
        </div>
      ) : questions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center space-y-2">
          <BookOpen className="mx-auto h-9 w-9 text-indigo-400" />
          <h2 className="text-base font-bold text-slate-900">
            {totalCount === 0 ? "Ready for Your JEE Main PDFs!" : "No PYQs match these filters"}
          </h2>
          <p className="mx-auto max-w-lg text-xs sm:text-sm text-slate-600">
            {totalCount === 0
              ? "Drop your JEE Main PDFs into scripts/pyq-machine/pdfs/ and run python scripts/pyq-machine/pyq_machine.py to populate this arena automatically."
              : "Try clearing one or more filters above to see more questions."}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {questions.map((q, idx) => {
            const attempt = attempts[q.id];
            const showSol = Boolean(openSolutions[q.id]);
            const draft = draftAnswers[q.id] ?? "";

            return (
              <article
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-4"
              >
                {/* Meta Badges */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                      #{idx + 1} · {q.year} · {q.shift}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[10px] font-bold uppercase text-slate-700">
                      {q.subject}
                    </span>
                    <span className="rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 text-[10px] font-semibold text-sky-800">
                      {q.chapter_title}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-[10px] font-medium text-slate-600">
                      {q.topic}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                        q.difficulty === "hard"
                          ? "bg-rose-50 text-rose-700 border border-rose-200"
                          : q.difficulty === "easy"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-amber-50 text-amber-800 border border-amber-200"
                      }`}
                    >
                      {q.difficulty}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-600">
                      {q.question_type}
                    </span>
                  </div>
                </div>

                {/* Question Text (KaTeX) */}
                <MathBlock
                  text={q.question_latex}
                  className="text-sm sm:text-[15px] leading-relaxed text-slate-900"
                />

                {/* Cropped Diagram */}
                {q.diagram_url && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 flex justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={q.diagram_url}
                      alt={`Diagram for ${q.chapter_title}`}
                      className="max-h-64 w-auto rounded-lg object-contain"
                      loading="lazy"
                    />
                  </div>
                )}

                {/* MCQ Options or Numerical Input */}
                {q.question_type === "mcq" ? (
                  <div className="grid gap-2 sm:grid-cols-2">
                    {(Array.isArray(q.options) ? q.options : []).map((opt) => {
                      const isPicked = attempt?.selected_answer === opt.key.toUpperCase();
                      const isRight = q.correct_answer.toUpperCase() === opt.key.toUpperCase();

                      let cls =
                        "border-slate-200 bg-slate-50/70 text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/40";
                      if (attempt) {
                        if (isRight) cls = "border-emerald-400 bg-emerald-50 text-emerald-900 font-semibold";
                        else if (isPicked && !isRight) cls = "border-rose-400 bg-rose-50 text-rose-900";
                      }

                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={submittingId === q.id}
                          onClick={() => handleSubmitAttempt(q, opt.key)}
                          className={`flex items-start gap-2.5 rounded-xl border p-3 text-left text-xs sm:text-sm transition ${cls}`}
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-current/20 bg-white/80 text-xs font-bold">
                            {opt.key}
                          </span>
                          <MathBlock text={opt.text} className="min-w-0 flex-1 leading-snug" />
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={draft}
                      onChange={(e) => setDraftAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                      placeholder="Enter numerical answer..."
                      className="w-52 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 focus:border-indigo-500 focus:bg-white focus:outline-none"
                    />
                    <button
                      type="button"
                      disabled={!draft.trim() || submittingId === q.id}
                      onClick={() => handleSubmitAttempt(q, draft)}
                      className="rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white hover:bg-indigo-700 disabled:opacity-50"
                    >
                      Check Answer
                    </button>
                  </div>
                )}

                {/* Result & Solution Toggle */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <div className="text-xs font-semibold">
                    {attempt ? (
                      attempt.is_correct ? (
                        <span className="inline-flex items-center gap-1.5 text-emerald-700">
                          <CheckCircle2 className="h-4 w-4" /> Correct! (Ans: {q.correct_answer})
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-rose-700">
                          <XCircle className="h-4 w-4" /> Your answer: {attempt.selected_answer} · Correct:{" "}
                          {q.correct_answer}
                        </span>
                      )
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <Clock className="h-3.5 w-3.5" /> Select an option to log accuracy to Syllabus Tracker
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpenSolutions((p) => ({ ...p, [q.id]: !p[q.id] }))}
                    className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    {showSol ? "Hide Solution" : "View Solution"}
                    {showSol ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                  </button>
                </div>

                {showSol && (
                  <div className="rounded-xl border border-indigo-100 bg-indigo-50/40 p-4 space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                      Step-by-Step Solution (Answer: {q.correct_answer})
                    </p>
                    <MathBlock
                      text={q.solution_latex || "Detailed solution will appear here."}
                      className="text-xs sm:text-sm leading-relaxed text-slate-800"
                    />
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}