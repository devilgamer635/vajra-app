// ===== [SECTION: COMPONENTS / mock / MockConfigurator] =====
"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  Loader2,
  Play,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Target,
  Trophy,
} from "lucide-react";
import { MOCK_EXAM_PATTERNS } from "@/config/mock.config";
import { FULL_SYLLABUS, type SubjectSlug } from "@/config/syllabus.config";

export interface ExamWithCount {
  id: string;
  slug: string;
  name: string;
  short_name: string;
  questionCount: number;
}

export interface RecentMockSummary {
  id: string;
  title: string;
  exam_slug: string;
  exam_name: string;
  duration_minutes: number;
  status: "in_progress" | "completed";
  score: number | null;
  max_score: number | null;
  accuracy_pct: number | null;
  percentile: number | null;
  questionCount: number;
  created_at: string;
}

interface MockConfiguratorProps {
  exams: ExamWithCount[];
  recentSessions: RecentMockSummary[];
}

interface ReadyBriefing {
  testId: string;
  title: string;
  examName: string;
  questionCount: number;
  durationMinutes: number;
  positiveMarks: number;
  negativeMarks: number;
  subjects: string[];
  chapters: string[];
  includePyqs: boolean;
}

const SUBJECT_OPTIONS: { slug: SubjectSlug; label: string }[] = [
  { slug: "physics", label: "Physics" },
  { slug: "chemistry", label: "Chemistry" },
  { slug: "mathematics", label: "Mathematics" },
];

export default function MockConfigurator({
  exams,
  recentSessions,
}: MockConfiguratorProps) {
  const router = useRouter();

  const initialExamSlug = useMemo(() => {
    const withQuestions = exams.find((e) => e.questionCount > 0);
    return withQuestions?.slug || exams[0]?.slug || "jee-main";
  }, [exams]);

  const [selectedExam, setSelectedExam] = useState<string>(initialExamSlug);
  const pattern = MOCK_EXAM_PATTERNS[selectedExam] ?? MOCK_EXAM_PATTERNS["jee-main"];

  const [selectedSubjects, setSelectedSubjects] = useState<SubjectSlug[]>([
    "physics",
    "chemistry",
    "mathematics",
  ]);
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
  const [showChapterPicker, setShowChapterPicker] = useState(false);

  const [questionCount, setQuestionCount] = useState<number>(
    pattern.presets[0]?.questions ?? 15
  );
  const [durationMinutes, setDurationMinutes] = useState<number>(
    pattern.presets[0]?.durationMin ?? 30
  );
  const [difficulty, setDifficulty] = useState<"all" | "easy" | "medium" | "hard">("all");
  const [includePyqs, setIncludePyqs] = useState<boolean>(true);
  const [customTitle, setCustomTitle] = useState<string>("");

  const [isGenerating, setIsGenerating] = useState(false);
  const [isStartingTest, setIsStartingTest] = useState(false);
  const [briefing, setBriefing] = useState<ReadyBriefing | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeExamObj = exams.find((e) => e.slug === selectedExam);

  function handleExamChange(slug: string) {
    setSelectedExam(slug);
    setErrorMsg(null);
    const nextPattern = MOCK_EXAM_PATTERNS[slug] ?? MOCK_EXAM_PATTERNS["jee-main"];
    if (nextPattern.presets[0]) {
      setQuestionCount(nextPattern.presets[0].questions);
      setDurationMinutes(nextPattern.presets[0].durationMin);
    }
  }

  function toggleSubject(slug: SubjectSlug) {
    setSelectedSubjects((prev) => {
      if (prev.includes(slug)) {
        if (prev.length === 1) return prev;
        const next = prev.filter((s) => s !== slug);
        const allowedSlugs = new Set(
          next.flatMap((sub) => FULL_SYLLABUS[sub].map((c) => c.slug))
        );
        setSelectedChapters((chs) => chs.filter((c) => allowedSlugs.has(c)));
        return next;
      }
      return [...prev, slug];
    });
  }

  function toggleChapter(slug: string) {
    setSelectedChapters((prev) =>
      prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]
    );
  }

  async function handlePrepareMock() {
    setErrorMsg(null);
    setIsGenerating(true);
    try {
      const res = await fetch("/api/mock/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          examSlug: selectedExam,
          subjectSlugs: selectedSubjects,
          chapterSlugs: selectedChapters,
          questionCount,
          durationMinutes,
          difficulty,
          includePyqs,
          title: customTitle.trim() || undefined,
        }),
      });

      const data = (await res.json()) as {
        testId?: string;
        error?: string;
        summary?: Omit<ReadyBriefing, "testId">;
      };

      if (!res.ok || !data.testId) {
        setErrorMsg(data.error || "Unable to generate mock test.");
        setIsGenerating(false);
        return;
      }

      setIsGenerating(false);
      setBriefing({
        testId: data.testId,
        title:
          data.summary?.title ||
          customTitle.trim() ||
          `${activeExamObj?.name || "JEE"} Mock Test`,
        examName: data.summary?.examName || activeExamObj?.name || "JEE Main",
        questionCount: data.summary?.questionCount || questionCount,
        durationMinutes: data.summary?.durationMinutes || durationMinutes,
        positiveMarks: data.summary?.positiveMarks ?? pattern.positiveMarks,
        negativeMarks: data.summary?.negativeMarks ?? pattern.negativeMarks,
        subjects:
          data.summary?.subjects ??
          selectedSubjects.map((s) => SUBJECT_OPTIONS.find((o) => o.slug === s)?.label || s),
        chapters: data.summary?.chapters ?? [],
        includePyqs: data.summary?.includePyqs ?? includePyqs,
      });
    } catch (err) {
      setErrorMsg((err as Error).message || "Network error while generating test.");
      setIsGenerating(false);
    }
  }

  function handleConfirmStartTest() {
    if (!briefing || isStartingTest) return;
    setIsStartingTest(true);
    router.push(`/mock/${briefing.testId}`);
  }

  // Background Generation Loading Screen
  if (isGenerating) {
    return (
      <div className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 py-12 text-center">
        <div className="w-full rounded-2xl border border-indigo-500/30 bg-slate-900/95 p-8 shadow-2xl space-y-5">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-500/15 text-indigo-400">
            <Loader2 className="h-7 w-7 animate-spin" />
          </div>
          <div className="space-y-1.5">
            <h2 className="font-display text-xl font-bold text-white">
              Assembling Your Custom Mock Paper...
            </h2>
            <p className="text-sm text-slate-400">
              {includePyqs
                ? "Selecting verified PYQs (diagrams, tables, numericals & MCQs) and calibrating test structure."
                : "Generating fresh JEE-style practice questions across your selected syllabus."}
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 text-xs text-slate-300">
            <span className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-1">
              {questionCount} Questions
            </span>
            <span className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-1">
              {durationMinutes} Minutes
            </span>
            <span className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-1 capitalize">
              Difficulty: {difficulty}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Pre-Test Warning & Instructions Briefing Screen
  if (briefing) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="rounded-2xl border border-amber-400/30 bg-slate-900 p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300">
                <ShieldAlert className="h-3.5 w-3.5" /> Pre-Test Briefing & Warning
              </span>
              <h1 className="mt-2 font-display text-2xl font-bold text-white">
                {briefing.title}
              </h1>
              <p className="mt-1 text-xs text-slate-400">
                {briefing.examName} · {briefing.includePyqs ? "Includes PYQs & Question Formats" : "Custom Practice Set"}
              </p>
            </div>
          </div>

          {/* Syllabus & Test Specs */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5">
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Questions</p>
              <p className="mt-1 font-mono text-lg font-bold text-white">{briefing.questionCount}</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5">
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Duration</p>
              <p className="mt-1 font-mono text-lg font-bold text-sky-400">
                {briefing.durationMinutes}m
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5">
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Correct</p>
              <p className="mt-1 font-mono text-lg font-bold text-emerald-400">
                +{briefing.positiveMarks}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-3.5">
              <p className="text-[11px] uppercase tracking-wider text-slate-400">Incorrect</p>
              <p className="mt-1 font-mono text-lg font-bold text-rose-400">
                {briefing.negativeMarks > 0 ? `-${briefing.negativeMarks}` : "0"}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Syllabus Scope
            </p>
            <p className="text-sm text-white">
              <strong className="text-indigo-400">Subjects:</strong> {briefing.subjects.join(", ")}
            </p>
            <p className="text-xs text-slate-400">
              <strong className="text-slate-300">Chapters:</strong>{" "}
              {briefing.chapters.length > 0
                ? briefing.chapters.join(", ")
                : "All chapters across selected subjects"}
            </p>
          </div>

          <div className="rounded-xl border border-amber-500/25 bg-amber-500/10 p-4 space-y-2 text-xs sm:text-sm text-amber-100">
            <p className="flex items-center gap-1.5 font-bold text-amber-300">
              <AlertTriangle className="h-4 w-4 shrink-0" /> Important CBT Instructions & Warning
            </p>
            <ul className="list-disc pl-5 space-y-1 text-amber-100/90">
              <li>Once you click <strong>Start Test</strong>, the countdown timer runs continuously and auto-submits when time expires.</li>
              <li>Use the NTA Question Palette on the right to jump across questions or mark items for review.</li>
              <li>Click any diagram to zoom in clearly; use the NTA numerical keypad for integer/decimal answers.</li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
            <button
              type="button"
              disabled={isStartingTest}
              onClick={() => setBriefing(null)}
              className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-300 hover:text-white transition"
            >
              Back to Parameters
            </button>

            <button
              type="button"
              disabled={isStartingTest}
              onClick={handleConfirmStartTest}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-500 disabled:opacity-60 transition"
            >
              {isStartingTest ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Play className="h-4 w-4 fill-current" />
              )}
              {isStartingTest ? "Entering Test..." : "Start Test"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
            <Target className="h-3.5 w-3.5" />
            NTA-Style CBT Simulation
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Mock Arena
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Customize exam, subjects, chapters, duration, difficulty, and PYQ inclusion with instant NTA CBT simulation.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-900/70">
          <span className="font-medium text-slate-500 dark:text-slate-400">Marking Scheme:</span>
          <span className="font-bold text-emerald-600 dark:text-emerald-400">
            +{pattern.positiveMarks} Correct
          </span>
          <span className="text-slate-300 dark:text-slate-700">|</span>
          <span className="font-bold text-rose-600 dark:text-rose-400">
            {pattern.negativeMarks > 0 ? `-${pattern.negativeMarks} Wrong` : "0 Negative"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left 2 Columns: Test Builder */}
        <div className="space-y-6 lg:col-span-2">
          {/* Step 1: Select Exam */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Layers className="h-4 w-4 text-indigo-500" />
              1. Target Entrance Exam
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {exams.map((exam) => {
                const isSelected = exam.slug === selectedExam;
                return (
                  <button
                    key={exam.id}
                    type="button"
                    onClick={() => handleExamChange(exam.slug)}
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                      isSelected
                        ? "border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-600/20 dark:border-indigo-500 dark:bg-indigo-950/40"
                        : "border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700"
                    }`}
                  >
                    <span className="text-sm font-bold text-slate-900 dark:text-white">
                      {exam.short_name || exam.name}
                    </span>
                    <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {exam.questionCount.toLocaleString()} PYQs ready
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 2: Test Pattern Presets & Custom Size */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Clock className="h-4 w-4 text-indigo-500" />
              2. Format, Duration & Difficulty
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {pattern.presets.map((preset) => {
                const active =
                  questionCount === preset.questions &&
                  durationMinutes === preset.durationMin;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setQuestionCount(preset.questions);
                      setDurationMinutes(preset.durationMin);
                    }}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      active
                        ? "border-indigo-600 bg-indigo-50/70 ring-2 ring-indigo-600/20 dark:border-indigo-500 dark:bg-indigo-950/40"
                        : "border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700"
                    }`}
                  >
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      {preset.name}
                    </div>
                    <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {preset.durationMin} mins · {preset.description}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-3 dark:border-slate-800">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Questions (5–100)
                </label>
                <input
                  type="number"
                  min={5}
                  max={100}
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value) || 15)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Duration (Minutes)
                </label>
                <input
                  type="number"
                  min={5}
                  max={240}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value) || 30)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Difficulty Filter
                </label>
                <select
                  value={difficulty}
                  onChange={(e) =>
                    setDifficulty(e.target.value as "all" | "easy" | "medium" | "hard")
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-900 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                >
                  <option value="all">Mixed (All Levels)</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
            </div>

            {/* Include PYQs Toggle */}
            <div className="mt-5 flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-950/70">
              <div className="space-y-0.5">
                <p className="flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                  <Sparkles className="h-4 w-4 text-indigo-500" />
                  Include Official PYQs (Diagrams, Tables & Numericals)
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  When enabled, prioritizes real NTA PYQs including diagram, table, option-image, and numerical questions.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={includePyqs}
                onClick={() => setIncludePyqs((v) => !v)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                  includePyqs ? "bg-indigo-600" : "bg-slate-300 dark:bg-slate-700"
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                    includePyqs ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          </section>

          {/* Step 3: Subjects & Optional Chapter Scope */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <SlidersHorizontal className="h-4 w-4 text-indigo-500" />
                3. Subject & Chapter Scope
              </h2>

              <button
                type="button"
                onClick={() => setShowChapterPicker((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
              >
                <BookOpen className="h-3.5 w-3.5" />
                {showChapterPicker
                  ? "Hide Chapter Picker"
                  : selectedChapters.length > 0
                  ? `${selectedChapters.length} Chapter(s) Selected`
                  : "Filter Specific Chapters (Optional)"}
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              {SUBJECT_OPTIONS.map((sub) => {
                const active = selectedSubjects.includes(sub.slug);
                return (
                  <button
                    key={sub.slug}
                    type="button"
                    onClick={() => toggleSubject(sub.slug)}
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                      active
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300"
                    }`}
                  >
                    <CheckCircle2
                      className={`h-4 w-4 ${active ? "text-white" : "text-slate-400"}`}
                    />
                    {sub.label}
                  </button>
                );
              })}
            </div>

            {showChapterPicker && (
              <div className="mt-4 max-h-64 space-y-4 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Leave empty to include all chapters across selected subjects.
                  </span>
                  {selectedChapters.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedChapters([])}
                      className="text-xs font-semibold text-rose-600 hover:underline dark:text-rose-400"
                    >
                      Clear selection
                    </button>
                  )}
                </div>

                {selectedSubjects.map((subSlug) => (
                  <div key={subSlug} className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                      {subSlug}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {FULL_SYLLABUS[subSlug].map((ch) => {
                        const checked = selectedChapters.includes(ch.slug);
                        return (
                          <button
                            key={ch.slug}
                            type="button"
                            onClick={() => toggleChapter(ch.slug)}
                            className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                              checked
                                ? "border-indigo-600 bg-indigo-600 text-white"
                                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300"
                            }`}
                          >
                            {ch.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-5">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Custom Test Label (Optional)
              </label>
              <input
                type="text"
                placeholder={`e.g. ${activeExamObj?.short_name || "JEE Main"} Full Syllabus Test #1`}
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              />
            </div>

            {errorMsg && (
              <div className="mt-4 flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs font-medium text-rose-700 dark:border-rose-900/50 dark:bg-rose-950/40 dark:text-rose-300">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Max Score:{" "}
                <span className="font-bold text-slate-900 dark:text-white">
                  {questionCount * pattern.positiveMarks} Marks
                </span>{" "}
                · {durationMinutes} Minutes
              </div>

              <button
                type="button"
                disabled={isGenerating}
                onClick={handlePrepareMock}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Play className="h-4 w-4 fill-current" />
                Prepare Mock Test
              </button>
            </div>
          </section>
        </div>

        {/* Right Column: Recent Mock Attempts */}
        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <Trophy className="h-4 w-4 text-amber-500" />
              Recent Mock Sessions
            </h2>

            {recentSessions.length === 0 ? (
              <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                No mock attempts yet. Configure your first test on the left to benchmark your speed, accuracy, and percentile.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {recentSessions.map((session) => (
                  <div
                    key={session.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-slate-950/60"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                          {session.exam_name}
                        </span>
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                          {session.title}
                        </h3>
                      </div>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          session.status === "completed"
                            ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300"
                            : "bg-amber-100 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300"
                        }`}
                      >
                        {session.status === "completed" ? "Completed" : "In Progress"}
                      </span>
                    </div>

                    {session.status === "completed" ? (
                      <div className="mt-2.5 flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400">
                        <span>
                          Score:{" "}
                          <strong className="text-slate-900 dark:text-white">
                            {session.score ?? 0}/{session.max_score ?? 0}
                          </strong>
                        </span>
                        <span>·</span>
                        <span>Acc: {session.accuracy_pct ?? 0}%</span>
                        <span>·</span>
                        <span>~{session.percentile ?? 0}%ile</span>
                      </div>
                    ) : (
                      <div className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                        {session.questionCount} Questions · {session.duration_minutes} mins
                      </div>
                    )}

                    <Link
                      href={`/mock/${session.id}`}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400"
                    >
                      {session.status === "completed" ? "Review Solutions" : "Resume Test"}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
// ===== [END SECTION] =====