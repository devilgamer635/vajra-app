// ===== [SECTION: COMPONENTS / mock / MockConfigurator] =====
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ArrowLeft,
  Building2,
  CheckCircle2,
  Clock,
  FileText,
  Layers,
  Loader2,
  Lock,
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
  const pattern =
    MOCK_EXAM_PATTERNS[selectedExam] ?? MOCK_EXAM_PATTERNS["jee-main"];

  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(() =>
    (MOCK_EXAM_PATTERNS[initialExamSlug] ?? MOCK_EXAM_PATTERNS["jee-main"]).availableSubjects.map(
      (s) => s.slug
    )
  );
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
  const [showChapterPicker, setShowChapterPicker] = useState(false);

  const [questionCount, setQuestionCount] = useState<number>(
    pattern.presets[0]?.questions ?? 15
  );
  const [durationMinutes, setDurationMinutes] = useState<number>(
    pattern.presets[0]?.durationMin ?? 30
  );
  const [difficulty, setDifficulty] = useState<"all" | "easy" | "medium" | "hard">(
    "all"
  );
  const [includePyqs, setIncludePyqs] = useState<boolean>(true);
  const [historyFilter, setHistoryFilter] = useState<"all" | "in_progress" | "completed">("all");
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const hasLive = recentSessions.some((s) => s.status === "in_progress");
    if (!hasLive) return;
    const id = setInterval(() => {
      const t = Date.now();
      setNowMs(t);
      const justExpired = recentSessions.some((s) => {
        if (s.status !== "in_progress") return false;
        const endMs = new Date(s.created_at).getTime() + (s.duration_minutes || 60) * 60 * 1000;
        return t >= endMs;
      });
      if (justExpired) {
        router.refresh();
      }
    }, 1000);
    return () => clearInterval(id);
  }, [recentSessions, router]);

  const filteredSessions = useMemo(() => {
    if (historyFilter === "all") return recentSessions;
    return recentSessions.filter((s) => s.status === historyFilter);
  }, [recentSessions, historyFilter]);
  const [customTitle, setCustomTitle] = useState<string>("");
  const [acknowledgedRules, setAcknowledgedRules] = useState<boolean>(true);

  const [isGenerating, setIsGenerating] = useState(false);
  const [isStartingTest, setIsStartingTest] = useState(false);
  const [briefing, setBriefing] = useState<ReadyBriefing | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeExamObj = exams.find((e) => e.slug === selectedExam);

  function handleExamChange(slug: string) {
    setSelectedExam(slug);
    setErrorMsg(null);
    const nextPattern = MOCK_EXAM_PATTERNS[slug] ?? MOCK_EXAM_PATTERNS["jee-main"];
    setSelectedSubjects(nextPattern.availableSubjects.map((s) => s.slug));
    setSelectedChapters([]);
    if (nextPattern.presets[0]) {
      setQuestionCount(nextPattern.presets[0].questions);
      setDurationMinutes(nextPattern.presets[0].durationMin);
    }
  }

  function toggleSubject(slug: string) {
    setSelectedSubjects((prev) => {
      if (prev.includes(slug)) {
        if (prev.length === 1) return prev;
        const next = prev.filter((s) => s !== slug);
        const pcmNext = next.filter(
          (s): s is SubjectSlug =>
            s === "physics" || s === "chemistry" || s === "mathematics"
        );
        const allowedSlugs = new Set(
          pcmNext.flatMap((sub) => FULL_SYLLABUS[sub].map((c) => c.slug))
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
      setAcknowledgedRules(true);
      setBriefing({
        testId: data.testId,
        title:
          data.summary?.title ||
          customTitle.trim() ||
          `${activeExamObj?.name || pattern.label} Mock Test`,
        examName: data.summary?.examName || activeExamObj?.name || pattern.label,
        questionCount: data.summary?.questionCount || questionCount,
        durationMinutes: data.summary?.durationMinutes || durationMinutes,
        positiveMarks: data.summary?.positiveMarks ?? pattern.positiveMarks,
        negativeMarks: data.summary?.negativeMarks ?? pattern.negativeMarks,
        subjects:
          data.summary?.subjects ??
          selectedSubjects.map(
            (s) =>
              pattern.availableSubjects.find((o) => o.slug === s)?.label || s
          ),
        chapters: data.summary?.chapters ?? [],
        includePyqs: data.summary?.includePyqs ?? includePyqs,
      });
    } catch (err) {
      setErrorMsg(
        (err as Error).message || "Network error while generating test."
      );
      setIsGenerating(false);
    }
  }

  function handleConfirmStartTest() {
    if (!briefing || isStartingTest || !acknowledgedRules) return;
    setIsStartingTest(true);
    router.push(`/mock/${briefing.testId}`);
  }

  const pcmSelectedSubjects = selectedSubjects.filter(
    (s): s is SubjectSlug =>
      s === "physics" || s === "chemistry" || s === "mathematics"
  );

  // 1. ASSEMBLING PAPER LOADING VIEW
  if (isGenerating) {
    return (
      <div className="mx-auto flex min-h-[60dvh] max-w-xl flex-col items-center justify-center px-3 py-10 text-center">
        <div className="w-full rounded-2xl border border-indigo-400/30 bg-[#0D1424] p-6 sm:p-8 shadow-2xl space-y-5">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-500/15 text-sky-300">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-300">
              {pattern.conductingBody}
            </p>
            <h2 className="font-display text-lg sm:text-xl font-bold text-white">
              Assembling Your {pattern.badgeLabel}...
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Calibrating sections, marking rules, and authentic CBT palette.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2 text-xs text-slate-300">
            <span className="rounded-lg border border-slate-800 bg-black px-3 py-1 font-mono">
              {questionCount} Qs
            </span>
            <span className="rounded-lg border border-slate-800 bg-black px-3 py-1 font-mono">
              {durationMinutes} Mins
            </span>
            <span className="rounded-lg border border-slate-800 bg-black px-3 py-1 capitalize">
              {difficulty}
            </span>
          </div>
        </div>
      </div>
    );
  }

  // 2. PRE-TEST WARNING & INSTRUCTIONS MODAL POPUP
  if (briefing) {
    const maxMarks = briefing.questionCount * briefing.positiveMarks;
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 sm:p-5 backdrop-blur-sm overflow-y-auto">
        <div className="my-auto w-full max-w-2xl rounded-2xl border border-amber-400/35 bg-[#0a0a0d] p-5 sm:p-6 shadow-2xl space-y-5">
          {/* Top Header */}
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                <ShieldAlert className="h-3.5 w-3.5" /> Pre-Test Instructions &amp; Warning
              </span>
              <h1 className="font-display text-lg sm:text-2xl font-bold text-white">
                {briefing.title}
              </h1>
              <p className="flex items-center gap-1.5 text-xs text-slate-400">
                <Building2 className="h-3.5 w-3.5 text-sky-400" />
                Conducting Pattern: <span className="text-slate-200 font-medium">{pattern.conductingBody}</span>
              </p>
            </div>
          </div>

          {/* Core Specs Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="rounded-xl border border-slate-800 bg-black p-3">
              <p className="text-[10px] uppercase tracking-wider text-slate-400">Questions</p>
              <p className="mt-0.5 font-mono text-base sm:text-lg font-bold text-white">
                {briefing.questionCount} Qs
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-black p-3">
              <p className="text-[10px] uppercase tracking-wider text-slate-400">Duration</p>
              <p className="mt-0.5 font-mono text-base sm:text-lg font-bold text-sky-300">
                {briefing.durationMinutes} Mins
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-black p-3">
              <p className="text-[10px] uppercase tracking-wider text-slate-400">Max Marks</p>
              <p className="mt-0.5 font-mono text-base sm:text-lg font-bold text-indigo-300">
                {maxMarks}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-black p-3">
              <p className="text-[10px] uppercase tracking-wider text-slate-400">Marking</p>
              <p className="mt-0.5 font-mono text-base sm:text-lg font-bold">
                <span className="text-emerald-400">+{briefing.positiveMarks}</span>
                <span className="text-slate-500"> / </span>
                <span className="text-rose-400">
                  {briefing.negativeMarks > 0 ? `-${briefing.negativeMarks}` : "0"}
                </span>
              </p>
            </div>
          </div>

          {/* Syllabus & Exam Pattern */}
          <div className="rounded-xl border border-slate-800 bg-black/85 p-3.5 space-y-1.5 text-xs">
            <p className="flex items-center gap-1.5 font-semibold text-sky-300">
              <FileText className="h-3.5 w-3.5" /> Test Syllabus &amp; Structure
            </p>
            <p className="text-slate-200">
              <strong className="text-slate-400">Subjects:</strong>{" "}
              {briefing.subjects.join(", ")}
            </p>
            <p className="text-slate-300">
              <strong className="text-slate-400">Chapters:</strong>{" "}
              {briefing.chapters.length > 0
                ? briefing.chapters.join(", ")
                : "Full syllabus across selected subjects"}
            </p>
            <p className="text-slate-400 pt-0.5">{pattern.sectionStructure}</p>
          </div>

          {/* Warning & CBT Rules */}
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 space-y-2 text-xs text-amber-100">
            <p className="flex items-center gap-1.5 font-bold text-amber-300">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              Exam Mode Lock &amp; Instructions
            </p>
            <ul className="list-disc pl-5 space-y-1 text-amber-100/90">
              <li>
                Once you start, navigation menus, search, and sidebars are disabled until you submit the test.
              </li>
              {pattern.instructions.map((rule, idx) => (
                <li key={idx}>{rule}</li>
              ))}
            </ul>
          </div>

          {/* Declaration Checkbox */}
          <label className="flex items-start gap-2.5 rounded-xl border border-slate-800 bg-black/70 p-3 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={acknowledgedRules}
              onChange={(e) => setAcknowledgedRules(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-600 bg-zinc-950 text-emerald-500 focus:ring-emerald-400"
            />
            <span>
              I have read the syllabus, duration, and marking scheme, and I am ready to enter the locked CBT exam window.
            </span>
          </label>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-4">
            <button
              type="button"
              disabled={isStartingTest}
              onClick={() => setBriefing(null)}
              className="rounded-xl border border-slate-700 bg-black px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white transition"
            >
              Change Settings
            </button>

            <button
              type="button"
              disabled={isStartingTest || !acknowledgedRules}
              onClick={handleConfirmStartTest}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-45 active:scale-95 transition"
            >
              {isStartingTest ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Lock className="h-4 w-4" />
              )}
              {isStartingTest ? "Starting Exam..." : "Continue & Start Test"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 3. RESPONSIVE PARAMETER BUILDER + STORED HISTORY
  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-12 pt-1">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 border-b border-slate-800 pb-5 sm:flex-row sm:items-end">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-mono font-semibold text-sky-300">
            <Target className="h-3.5 w-3.5" />
            {pattern.badgeLabel} · {pattern.conductingBody}
          </div>
          <Link
              href="/home"
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Dashboard
            </Link>
            <h1 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Mock Arena
            </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            {pattern.sectionStructure}
          </p>
        </div>

        <div className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-2 text-xs shrink-0">
          <span className="text-slate-400">Marking:</span>
          <span className="font-mono font-bold text-emerald-400">
            +{pattern.positiveMarks}
          </span>
          <span className="text-slate-600">|</span>
          <span className="font-mono font-bold text-rose-400">
            {pattern.negativeMarks > 0 ? `-${pattern.negativeMarks}` : "0 Neg"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left 2 Columns: Clean Responsive Parameter Controls */}
        <div className="space-y-5 lg:col-span-2">
          {/* 1. Target Exam */}
          <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 sm:p-5 space-y-3.5">
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
              <Layers className="h-4 w-4 text-sky-400" />
              1. Select Entrance Exam
            </h2>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {exams.map((exam) => {
                const isSelected = exam.slug === selectedExam;
                const exPat = MOCK_EXAM_PATTERNS[exam.slug];
                return (
                  <button
                    key={exam.id}
                    type="button"
                    onClick={() => handleExamChange(exam.slug)}
                    className={`flex flex-col items-start rounded-xl border p-3 text-left transition active:scale-[0.98] ${
                      isSelected
                        ? "border-sky-400 bg-sky-500/15 shadow-[0_0_16px_-6px_rgba(56,189,248,0.45)]"
                        : "border-slate-800 bg-black/75 hover:border-slate-600"
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-bold text-white">
                      {exam.short_name || exam.name}
                    </span>
                    <span className="mt-0.5 text-[10px] text-slate-400 truncate max-w-full">
                      {exPat?.conductingBody || `${exam.questionCount} PYQs`}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 2. Subjects & Optional Chapter Scope (Includes English/LR/Aptitude for BITSAT/VITEEE) */}
          <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 sm:p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <SlidersHorizontal className="h-4 w-4 text-sky-400" />
                2. Subjects &amp; Syllabus
              </h2>

              {pcmSelectedSubjects.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowChapterPicker((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  {showChapterPicker
                    ? "Hide Chapters"
                    : selectedChapters.length > 0
                    ? `${selectedChapters.length} Chapter(s) Selected`
                    : "Filter Chapters (Optional)"}
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {pattern.availableSubjects.map((sub) => {
                const active = selectedSubjects.includes(sub.slug);
                return (
                  <button
                    key={sub.slug}
                    type="button"
                    onClick={() => toggleSubject(sub.slug)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-semibold transition active:scale-95 ${
                      active
                        ? "border-sky-400 bg-sky-500/20 text-sky-200"
                        : "border-slate-800 bg-black/85 text-slate-400 hover:border-slate-600 hover:text-slate-200"
                    }`}
                  >
                    <CheckCircle2
                      className={`h-3.5 w-3.5 ${
                        active ? "text-sky-300" : "text-slate-500"
                      }`}
                    />
                    {sub.label}
                  </button>
                );
              })}
            </div>

            {showChapterPicker && pcmSelectedSubjects.length > 0 && (
              <div className="virtus-scroll max-h-56 space-y-3 overflow-y-auto rounded-xl border border-slate-800 bg-black p-3.5">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">
                    Leave unselected to cover the full syllabus.
                  </span>
                  {selectedChapters.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedChapters([])}
                      className="font-semibold text-rose-400 hover:underline"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {pcmSelectedSubjects.map((subSlug) => (
                  <div key={subSlug} className="space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                      {subSlug}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {FULL_SYLLABUS[subSlug].map((ch) => {
                        const checked = selectedChapters.includes(ch.slug);
                        return (
                          <button
                            key={ch.slug}
                            type="button"
                            onClick={() => toggleChapter(ch.slug)}
                            className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium transition ${
                              checked
                                ? "border-sky-400 bg-sky-500/25 text-white"
                                : "border-slate-800 bg-[#0D1424] text-slate-300 hover:border-slate-600"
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
          </section>

          {/* 3. Duration, Questions & Difficulty */}
          <section className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 sm:p-5 space-y-4">
            <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
              <Clock className="h-4 w-4 text-sky-400" />
              3. Test Format &amp; Timing
            </h2>

            {/* Quick Presets */}
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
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
                    className={`rounded-xl border p-3 text-left transition active:scale-[0.98] ${
                      active
                        ? "border-sky-400 bg-sky-500/15"
                        : "border-slate-800 bg-black/75 hover:border-slate-600"
                    }`}
                  >
                    <p className="text-xs sm:text-sm font-bold text-white">
                      {preset.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      {preset.durationMin}m · {preset.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Custom Controls */}
            <div className="grid grid-cols-1 gap-3 border-t border-slate-800/80 pt-4 sm:grid-cols-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-400">
                  Questions (5–100)
                </label>
                <select
      value={questionCount}
      onChange={(e) => setQuestionCount(Number(e.target.value))}
      className="w-full rounded-xl border border-white/15 bg-[#0b1324] px-3 py-2.5 text-sm font-mono text-white focus:border-cyan-400 focus:outline-none"
    >
      {[10, 15, 20, 25, 30, 45, 50, 75, 90].map((q) => (
        <option key={q} value={q}>{q} Questions</option>
      ))}
    </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400">
                  Duration (Minutes)
                </label>
                <select
      value={durationMinutes}
      onChange={(e) => setDurationMinutes(Number(e.target.value))}
      className="w-full rounded-xl border border-white/15 bg-[#0b1324] px-3 py-2.5 text-sm font-mono text-white focus:border-cyan-400 focus:outline-none"
    >
      {[15, 30, 45, 60, 90, 120, 180].map((m) => (
        <option key={m} value={m}>{m} Minutes</option>
      ))}
    </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400">
                  Difficulty
                </label>
                <select
                  value={difficulty}
                  onChange={(e) =>
                    setDifficulty(
                      e.target.value as "all" | "easy" | "medium" | "hard"
                    )
                  }
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-black px-3 py-2 text-xs sm:text-sm font-medium text-white focus:border-sky-400 focus:outline-none"
                >
                  <option value="all">Mixed (Exam Level)</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-[11px] font-medium text-slate-400">
                  Test Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder={`e.g. ${activeExamObj?.short_name || "JEE Main"} Full Mock #1`}
                  value={customTitle}
                  onChange={(e) => setCustomTitle(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-700 bg-black px-3 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-black/80 px-3.5 py-2.5">
                <div className="min-w-0">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-white">
                    <Sparkles className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                    Prioritize Official PYQs
                  </p>
                  <p className="text-[10px] text-slate-400 truncate">
                    Real shift questions, diagrams &amp; numericals
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={includePyqs}
                  onClick={() => setIncludePyqs((v) => !v)}
                  className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    includePyqs ? "bg-sky-500" : "bg-slate-700"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                      includePyqs ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="flex items-start gap-2 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3 text-xs font-medium text-rose-300">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
              <div className="text-xs text-slate-400">
                Max Score:{" "}
                <strong className="font-mono text-white">
                  {questionCount * pattern.positiveMarks}
                </strong>{" "}
                · <strong className="font-mono text-white">{durationMinutes}m</strong>
              </div>

              <button
                type="button"
                disabled={isGenerating}
                onClick={handlePrepareMock}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-xs sm:text-sm font-bold text-slate-950 hover:bg-sky-400 disabled:opacity-50 active:scale-95 transition"
              >
                <Play className="h-4 w-4 fill-current" />
                Start Mock Setup
              </button>
            </div>
          </section>
        </div>

        {/* Right Column: Stored Test History & Analytics */}
        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-300">
                <Trophy className="h-4 w-4 text-amber-400" />
                Test History ({filteredSessions.length})
              </h2>
            </div>

            {recentSessions.length === 0 ? (
              <p className="mt-4 rounded-xl border border-dashed border-slate-800 p-4 text-center text-xs leading-relaxed text-slate-400">
                No tests taken yet. Configure your first exam on the left to unlock score &amp; percentile analytics.
              </p>
            ) : (
              <>
              <div className="mt-3 flex items-center gap-1.5">
                {(["all", "in_progress", "completed"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setHistoryFilter(tab)}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                      historyFilter === tab
                        ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-200"
                        : "border-slate-800 bg-black/50 text-slate-400 hover:text-white"
                    }`}
                  >
                    {tab === "all" ? "All" : tab === "in_progress" ? "Live" : "Analyzed"}
                  </button>
                ))}
              </div>
              <div className="virtus-scroll mt-3 space-y-2.5 max-h-[540px] overflow-y-auto pr-1.5">
                {filteredSessions.map((session) => (
                  <Link
                    key={session.id}
                    href={`/mock/${session.id}`}
                    className="group block rounded-xl border border-slate-800 bg-black/80 p-3.5 hover:border-sky-400/45 transition"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-sky-400">
                          {session.exam_name}
                        </span>
                        <h3 className="truncate text-xs sm:text-sm font-semibold text-white group-hover:text-sky-200 transition-colors">
                          {session.title}
                        </h3>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          session.status === "completed"
                            ? "bg-emerald-500/15 text-emerald-300 border border-emerald-400/25"
                            : "bg-amber-500/15 text-amber-300 border border-amber-400/25"
                        }`}
                      >
                        {session.status === "completed" ? "Analyzed" : "Resume"}
                      </span>
                    </div>

                    {session.status === "completed" ? (
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-slate-400">
                        <span className="font-mono text-white font-semibold">
                          {session.score ?? 0}/{session.max_score ?? 0}
                        </span>
                        <span>·</span>
                        <span>{session.accuracy_pct ?? 0}% acc</span>
                        <span>·</span>
                        <span className="text-cyan-300 font-medium">
                          ~{session.percentile ?? 0}%ile
                        </span>
                      </div>
                    ) : (
                      <p className="mt-1.5 text-[11px] text-slate-400">
                        {session.questionCount} Qs · {session.duration_minutes} mins
                      </p>
                    )}

                    <div className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-sky-400 group-hover:text-cyan-300">
                      {session.status === "completed"
                        ? "Open Deep Analysis"
                        : "Resume Exam"}
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </Link>
                ))}
              </div>
              </>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
// ===== [END SECTION] =====