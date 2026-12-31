"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  BellRing,
  CalendarPlus,
  Check,
  CheckCircle2,
  ExternalLink,
  Flame,
  Layers,
  Network,
  RefreshCw,
  RotateCcw,
  Search,
  Sparkles,
  StickyNote,
  Target,
  Timer,
} from "lucide-react";
import { PlanConquerNav } from "@/components/plan-conquer/PlanNav";
import {
  DEFAULT_STAGES,
  fetchAllChapters,
  fetchAllFlashcards,
  fetchAllShortNoteTopics,
  loadGlobalProgress,
  saveChapterProgress,
  triggerCelebration,
} from "@/lib/study-vault/client";
import type {
  ProgressMap,
  StudyChapter,
  SyllabusStages,
  VaultFlashcard,
  VaultShortNoteTopic,
  VaultSubject,
} from "@/lib/study-vault/types";
import {
  computeChapterMastery,
  creditChapterStudyMinutes,
  emitTelemetryRefresh,
  loadProgressMetaMap,
  loadPyqAttemptStats,
} from "@/lib/plan-conquer/client";
import type { ChapterMasteryBreakdown, PyqAttemptStat } from "@/lib/plan-conquer/types";

type StageKey = keyof SyllabusStages;
type StatusFilter = "all" | "weak" | "overdue" | "in_progress" | "completed";

const STAGES: Array<{ key: StageKey; label: string; short: string; active: string }> = [
  { key: "theory", label: "Theory", short: "Theory", active: "border-sky-400/40 bg-sky-500/15 text-sky-300" },
  { key: "practice", label: "Practice", short: "Prac", active: "border-indigo-400/40 bg-indigo-500/15 text-indigo-300" },
  { key: "pyqs", label: "PYQs", short: "PYQs", active: "border-amber-400/40 bg-amber-500/15 text-amber-300" },
  { key: "test", label: "Mock Test", short: "Test", active: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300" },
  { key: "revision", label: "Revision", short: "Rev", active: "border-purple-400/40 bg-purple-500/15 text-purple-300" },
];

export default function GlobalSyllabusTrackerPage() {
  const [chapters, setChapters] = useState<StudyChapter[]>([]);
  const [flashcards, setFlashcards] = useState<VaultFlashcard[]>([]);
  const [topics, setTopics] = useState<VaultShortNoteTopic[]>([]);
  const [progressMap, setProgressMap] = useState<ProgressMap>({});
 const [pyqMap, setPyqMap] = useState<Map<string, PyqAttemptStat>>(new Map());
  const [metaMap, setMetaMap] = useState<
    Map<string, { last_revised_at: string | null; study_minutes: number; mock_accuracy_pct: number | null }>
  >(new Map());
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [selectedClass, setSelectedClass] = useState<11 | 12 | "all">("all");
  const [selectedSubject, setSelectedSubject] = useState<VaultSubject | "all">("physics");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const hydrateAll = useCallback(async () => {
    try {
      const [chs, fcs, tps, prog, pyqStats, meta] = await Promise.all([
        fetchAllChapters(),
        fetchAllFlashcards(),
        fetchAllShortNoteTopics(),
        loadGlobalProgress(),
        loadPyqAttemptStats(),
        loadProgressMetaMap(),
      ]);
      setChapters(chs);
      setFlashcards(fcs);
      setTopics(tps);
      setProgressMap(prog);
      setPyqMap(pyqStats);
      setMetaMap(meta);
      if (chs.length === 0) {
        setLoadError("No chapters returned from Supabase study_chapters.");
      }
    } catch {
      setLoadError("Unable to sync Global Syllabus Tracker from Supabase.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void hydrateAll();
    const onProg = (e: Event) => {
      const detail = (e as CustomEvent<ProgressMap>).detail;
      if (detail) setProgressMap(detail);
    };
    const onTel = () => {
      void hydrateAll();
    };
    window.addEventListener("virtus:progress-updated", onProg);
    window.addEventListener("virtus:telemetry-updated", onTel);
    return () => {
      window.removeEventListener("virtus:progress-updated", onProg);
      window.removeEventListener("virtus:telemetry-updated", onTel);
    };
  }, [hydrateAll]);

  const cardCountByChapterId = useMemo(() => {
    const m = new Map<string, number>();
    for (const c of flashcards) m.set(c.chapter_id, (m.get(c.chapter_id) ?? 0) + 1);
    return m;
  }, [flashcards]);

  const topicCountByChapterId = useMemo(() => {
    const m = new Map<string, number>();
    for (const t of topics) m.set(t.chapter_id, (m.get(t.chapter_id) ?? 0) + 1);
    return m;
  }, [topics]);

  const masteryBySlug = useMemo(() => {
    const m = new Map<string, ChapterMasteryBreakdown>();
    for (const ch of chapters) {
      m.set(
        ch.slug,
        computeChapterMastery({
          chapter: ch,
          progress: progressMap[ch.slug],
          totalCards: cardCountByChapterId.get(ch.id) ?? 0,
          totalTopics: topicCountByChapterId.get(ch.id) ?? 0,
          pyqStat: pyqMap.get(ch.slug),
          meta: metaMap.get(ch.slug),
        })
      );
    }
    return m;
  }, [chapters, progressMap, cardCountByChapterId, topicCountByChapterId, pyqMap, metaMap]);

  const summary = useMemo(() => {
    let sumOverall = 0;
    let sumFlash = 0;
    let sumNotes = 0;
    let sumMaps = 0;
    let sumPyq = 0;
    let sumMockRev = 0;
    let overdue = 0;
    let weakCount = 0;
    let completed = 0;

    for (const ch of chapters) {
      const bd = masteryBySlug.get(ch.slug);
      if (!bd) continue;
      sumOverall += bd.overallPct;
      sumFlash += bd.flashcardPct;
      sumNotes += bd.shortNotesPct;
      sumMaps += bd.mindMapPct;
      sumPyq += bd.pyqPct;
      sumMockRev += bd.mockRevisionPct;
      if (bd.revisionAlert === "due_7d" || bd.revisionAlert === "due_14d" || bd.revisionAlert === "due_30d") {
        overdue++;
      }
      if (bd.isWeakPriority) weakCount++;
      if (bd.overallPct >= 85) completed++;
    }

    const n = Math.max(1, chapters.length);
    return {
      overallPct: Math.round(sumOverall / n),
      flashPct: Math.round(sumFlash / n),
      notesPct: Math.round(sumNotes / n),
      mapsPct: Math.round(sumMaps / n),
      pyqPct: Math.round(sumPyq / n),
      mockRevPct: Math.round(sumMockRev / n),
      overdue,
      weakCount,
      completed,
      total: chapters.length,
    };
  }, [chapters, masteryBySlug]);

  const priorityChapters = useMemo(() => {
    return chapters
      .map((ch) => ({ ch, bd: masteryBySlug.get(ch.slug)! }))
      .filter((item) => item.bd && item.bd.isWeakPriority)
      .sort((a, b) => b.bd.priorityScore - a.bd.priorityScore)
      .slice(0, 6);
  }, [chapters, masteryBySlug]);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return chapters.filter((ch) => {
      if (selectedClass !== "all" && ch.class_level !== selectedClass) return false;
      if (selectedSubject !== "all" && ch.subject !== selectedSubject) return false;
      if (q && !ch.title.toLowerCase().includes(q)) return false;

      const bd = masteryBySlug.get(ch.slug);
      if (!bd) return true;
      if (statusFilter === "weak" && !bd.isWeakPriority) return false;
      if (
        statusFilter === "overdue" &&
        bd.revisionAlert !== "due_7d" &&
        bd.revisionAlert !== "due_14d" &&
        bd.revisionAlert !== "due_30d"
      ) {
        return false;
      }
      if (statusFilter === "completed" && bd.overallPct < 85) return false;
      if (statusFilter === "in_progress" && (bd.overallPct === 0 || bd.overallPct >= 85)) return false;
      return true;
    });
  }, [chapters, selectedClass, selectedSubject, searchQuery, statusFilter, masteryBySlug]);

  const toggleStage = async (chapter: StudyChapter, stageKey: StageKey) => {
    let shouldCelebrate = false;
    const next = await saveChapterProgress(chapter.slug, (prev) => {
      const nextStages: SyllabusStages = {
        ...prev.syllabus_stages,
        [stageKey]: !prev.syllabus_stages[stageKey],
      };
      const allDone = Object.values(nextStages).every(Boolean);
      if (allDone && !prev.completed_celebrated) shouldCelebrate = true;
      return {
        ...prev,
        syllabus_stages: nextStages,
        completed_celebrated: prev.completed_celebrated || allDone,
      };
    });
    setProgressMap(next);
    await creditChapterStudyMinutes(chapter.slug, 15, stageKey === "revision");
    emitTelemetryRefresh();
    if (shouldCelebrate) {
      triggerCelebration({
        title: "Chapter Conquered: " + chapter.title,
        subtitle: "All 5 syllabus stages synced across Virtus!",
        type: "chapter",
        gems: 20,
      });
    }
  };

  const markRevisedToday = async (chapter: StudyChapter) => {
    const next = await saveChapterProgress(chapter.slug, (prev) => ({
      ...prev,
      syllabus_stages: { ...prev.syllabus_stages, revision: true },
    }));
    setProgressMap(next);
    await creditChapterStudyMinutes(chapter.slug, 20, true);
    const refreshedMeta = await loadProgressMetaMap();
    setMetaMap(refreshedMeta);
    emitTelemetryRefresh();
  };

  const toggleMindMap = async (chapter: StudyChapter) => {
    const next = await saveChapterProgress(chapter.slug, (prev) => ({
      ...prev,
      mindmap_reviewed: !prev.mindmap_reviewed,
    }));
    setProgressMap(next);
    emitTelemetryRefresh();
  };

  const resetChapter = async (chapter: StudyChapter) => {
    const next = await saveChapterProgress(chapter.slug, (prev) => ({
      ...prev,
      syllabus_stages: { ...DEFAULT_STAGES },
      mindmap_reviewed: false,
      completed_celebrated: false,
    }));
    setProgressMap(next);
    emitTelemetryRefresh();
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/study-corner/plan-and-conquer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Plan & Conquer</Link>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Global Syllabus Tracker
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
            Central nervous system syncing Flashcards, Short Notes, Mind Maps, PYQs, Mocks &amp; Spaced Repetition.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/study-corner/flashcards"
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/30 bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-200 hover:bg-amber-500/25"
          >
            <Layers className="h-3.5 w-3.5" /> Flashcards
          </Link>
          <Link
            href="/study-corner/notes"
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/25"
          >
            <StickyNote className="h-3.5 w-3.5" /> Short Notes
          </Link>
          <Link
            href="/pyq"
            className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/30 bg-sky-500/15 px-3 py-2 text-xs font-semibold text-sky-200 hover:bg-sky-100"
          >
            <Sparkles className="h-3.5 w-3.5" /> PYQ Arena
          </Link>
        </div>
      </div>

      <PlanConquerNav />

      {/* 5-Pillar Global Mastery KPI Bar */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <div className="rounded-2xl border border-indigo-400/30 bg-gradient-to-br from-indigo-500/15 to-white p-3.5 shadow-sm">
          <p className="text-[11px] font-semibold text-indigo-300">Global Mastery</p>
          <p className="mt-1 text-2xl font-bold text-white">{summary.overallPct}%</p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-indigo-500/20">
            <div className="h-full rounded-full bg-indigo-600" style={{ width: `${summary.overallPct}%` }} />
          </div>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-3.5 shadow-sm">
          <p className="text-[11px] font-medium text-slate-500">Flashcards</p>
          <p className="mt-1 text-xl font-bold text-amber-600">{summary.flashPct}%</p>
          <p className="text-[10px] text-slate-500">Vault mastery</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-3.5 shadow-sm">
          <p className="text-[11px] font-medium text-slate-500">Short Notes</p>
          <p className="mt-1 text-xl font-bold text-emerald-600">{summary.notesPct}%</p>
          <p className="text-[10px] text-slate-500">Checked topics</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-3.5 shadow-sm">
          <p className="text-[11px] font-medium text-slate-500">Mind Maps</p>
          <p className="mt-1 text-xl font-bold text-cyan-600">{summary.mapsPct}%</p>
          <p className="text-[10px] text-slate-500">Visual maps</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-3.5 shadow-sm">
          <p className="text-[11px] font-medium text-slate-500">PYQ Mastery</p>
          <p className="mt-1 text-xl font-bold text-sky-600">{summary.pyqPct}%</p>
          <p className="text-[10px] text-slate-500">Solved &amp; accuracy</p>
        </div>
        <div className="rounded-2xl border border-rose-400/30 bg-rose-500/15 p-3.5 shadow-sm">
          <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-300">
            <BellRing className="h-3 w-3" /> Revision Alerts
          </p>
          <p className="mt-1 text-xl font-bold text-rose-300">{summary.overdue}</p>
          <p className="text-[10px] text-rose-600">{summary.weakCount} priority weak</p>
        </div>
      </div>

      {/* Priority & Weakness Detector */}
      {!loading && priorityChapters.length > 0 && (
        <section className="rounded-2xl border border-amber-400/30 bg-gradient-to-r from-amber-500/15 via-white to-rose-500/10 p-4 sm:p-5 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm">
                <AlertTriangle className="h-4 w-4" />
              </span>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-white">
                  Priority &amp; Weakness Detector
                </h2>
                <p className="text-[11px] text-slate-300">
                  High-weightage chapters with low mastery, weak PYQ accuracy, or 7/14/30-day overdue revision.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStatusFilter((f) => (f === "weak" ? "all" : "weak"))}
              className="rounded-xl border border-amber-400/40 bg-[#0b1324] px-3 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/20"
            >
              {statusFilter === "weak" ? "Show All Chapters" : `Filter All ${summary.weakCount} Priority`}
            </button>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {priorityChapters.map(({ ch, bd }) => (
              <div
                key={ch.slug}
                className="flex flex-col justify-between rounded-xl border border-amber-200/80 bg-[#0b1324] p-3.5 shadow-sm space-y-2.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-200">
                      {ch.subject} · {ch.weightage_tag}
                    </span>
                    <span className="text-xs font-bold text-rose-600">{bd.overallPct}%</span>
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-white line-clamp-1">{ch.title}</p>
                  <p className="mt-0.5 text-[11px] text-slate-500">
                    {bd.revisionAlert === "due_30d"
                      ? `Overdue ${bd.daysSinceRevision}d (30-day cycle)`
                      : bd.revisionAlert === "due_14d"
                        ? `Overdue ${bd.daysSinceRevision}d (14-day cycle)`
                        : bd.pyqSolved >= 3 && bd.pyqAccuracyPct < 55
                          ? `Low PYQ accuracy (${bd.pyqAccuracyPct}%)`
                          : "High-weightage mastery gap"}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => markRevisedToday(ch)}
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-700"
                  >
                    <RefreshCw className="h-3 w-3" /> Mark Revised
                  </button>
                  <Link
                    href={`/study-corner/schedule?chapter=${encodeURIComponent(ch.slug)}`}
                    className="inline-flex items-center justify-center gap-1 rounded-lg border border-slate-800 bg-[#070b14]/80 px-2.5 py-1.5 text-[11px] font-semibold text-slate-200 hover:bg-slate-800"
                  >
                    <CalendarPlus className="h-3 w-3" /> Schedule
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {loadError && (
        <div className="rounded-2xl border border-rose-400/30 bg-rose-500/15 p-4 text-xs sm:text-sm text-rose-300">
          {loadError}
        </div>
      )}

      {/* Filter Bar */}
      <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-4 shadow-sm space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {(["physics", "chemistry", "mathematics", "all"] as const).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSubject(sub)}
                className={
                  selectedSubject === sub
                    ? "rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-bold text-white capitalize shadow-sm"
                    : "rounded-xl border border-slate-800 bg-[#070b14]/80 px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 capitalize"
                }
              >
                {sub}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chapter..."
              className="w-full rounded-xl border border-slate-800 bg-[#070b14]/80 py-2 pl-9 pr-3 text-xs text-white placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {([11, 12, "all"] as const).map((cls) => (
              <button
                key={String(cls)}
                type="button"
                onClick={() => setSelectedClass(cls)}
                className={
                  selectedClass === cls
                    ? "rounded-xl bg-amber-500 px-3 py-1.5 text-xs font-bold text-white"
                    : "rounded-xl border border-slate-800 bg-[#070b14]/80 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800"
                }
              >
                {cls === "all" ? "All Classes" : `Class ${cls}`}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "all", label: "All" },
                { id: "weak", label: "Weak Priority" },
                { id: "overdue", label: "Overdue Revision" },
                { id: "in_progress", label: "In Progress" },
                { id: "completed", label: "Mastered (85%+)" },
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStatusFilter(st.id)}
                className={
                  statusFilter === st.id
                    ? "rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white"
                    : "rounded-xl border border-slate-800 bg-[#070b14]/80 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800"
                }
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chapter Cards with 5-Pillar Mastery Matrix */}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }, (_, i) => (
            <div key={i} className="h-36 rounded-2xl border border-slate-800 bg-[#0b1324] animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="space-y-3.5">
          {filteredChapters.map((ch) => {
            const prog = progressMap[ch.slug];
            const bd = masteryBySlug.get(ch.slug);
            if (!bd) return null;

            const revBadge =
              bd.revisionAlert === "due_30d"
                ? { text: `Revise Now (${bd.daysSinceRevision}d · 30d alert)`, cls: "bg-rose-500/20 text-rose-300 border-rose-400/30" }
                : bd.revisionAlert === "due_14d"
                  ? { text: `Due (${bd.daysSinceRevision}d · 14d alert)`, cls: "bg-amber-500/20 text-amber-200 border-amber-400/30" }
                  : bd.revisionAlert === "due_7d"
                    ? { text: `7-Day Review (${bd.daysSinceRevision}d)`, cls: "bg-sky-500/20 text-sky-300 border-sky-400/30" }
                    : null;

            return (
              <div
                key={ch.slug}
                className={
                  bd.overallPct >= 85
                    ? "rounded-2xl border border-emerald-400/30 bg-gradient-to-r from-emerald-500/15 to-white p-4 sm:p-5 shadow-sm space-y-3.5"
                    : "rounded-2xl border border-slate-800 bg-[#0b1324] p-4 sm:p-5 shadow-sm hover:border-indigo-200 transition space-y-3.5"
                }
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full border border-slate-800 bg-[#070b14]/80 px-2.5 py-0.5 text-[10px] font-bold uppercase text-slate-300">
                        {ch.subject} · Class {ch.class_level} · Ch. {ch.chapter_number}
                      </span>
                      <span className="rounded-full border border-amber-400/30 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-300">
                        {ch.weightage_tag}
                      </span>
                      {bd.isWeakPriority && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/30 bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold text-rose-300">
                          <Flame className="h-3 w-3" /> Priority Focus
                        </span>
                      )}
                      {revBadge && (
                        <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${revBadge.cls}`}>
                          {revBadge.text}
                        </span>
                      )}
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-white">{ch.title}</h2>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
                      <span>
                        Mastery: <strong className="text-indigo-300">{bd.overallPct}%</strong>
                      </span>
                      <span>
                        Logged: <strong className="text-slate-200">{Math.round((bd.studyMinutes / 60) * 10) / 10}h</strong>
                      </span>
                      {bd.pyqSolved > 0 && (
                        <span>
                          PYQs: <strong className="text-sky-300">{bd.pyqSolved} ({bd.pyqAccuracyPct}% acc)</strong>
                        </span>
                      )}
                      {ch.ncert_pdf_url && (
                        <a
                          href={ch.ncert_pdf_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-indigo-400 hover:underline"
                        >
                          NCERT PDF <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => markRevisedToday(ch)}
                      className="inline-flex items-center gap-1 rounded-xl border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/25"
                    >
                      <CheckCircle2 className="h-3 w-3" /> Revised Today
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleMindMap(ch)}
                      className={
                        prog?.mindmap_reviewed
                          ? "inline-flex items-center gap-1 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-cyan-200"
                          : "inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-[#070b14]/80 px-2.5 py-1.5 text-[11px] font-medium text-slate-300 hover:border-cyan-300"
                      }
                    >
                      <Network className="h-3 w-3" /> {prog?.mindmap_reviewed ? "Map Done" : "Mind Map"}
                    </button>
                    <Link
                      href={`/study-corner/timer?chapter=${encodeURIComponent(ch.slug)}`}
                      className="inline-flex items-center gap-1 rounded-xl border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-indigo-300 hover:bg-indigo-500/25"
                    >
                      <Timer className="h-3 w-3" /> Focus
                    </Link>
                    <button
                      type="button"
                      onClick={() => resetChapter(ch)}
                      aria-label={`Reset ${ch.title}`}
                      className="rounded-xl border border-slate-800 bg-[#070b14]/80 p-1.5 text-slate-500 hover:border-rose-300 hover:text-rose-600"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* 5-Pillar Real-Time Mastery Bars */}
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                  {[
                    { label: "Flashcards", pct: bd.flashcardPct, bar: "bg-amber-500" },
                    { label: "Short Notes", pct: bd.shortNotesPct, bar: "bg-emerald-500" },
                    { label: "Mind Map", pct: bd.mindMapPct, bar: "bg-cyan-500" },
                    { label: "PYQ Arena", pct: bd.pyqPct, bar: "bg-sky-500" },
                    { label: "Mock & Rev", pct: bd.mockRevisionPct, bar: "bg-indigo-600" },
                  ].map((pillar) => (
                    <div
                      key={pillar.label}
                      className="rounded-xl border border-slate-800/80 bg-[#070b14]/80 px-2.5 py-2"
                    >
                      <div className="flex items-center justify-between text-[10px] font-semibold text-slate-300">
                        <span>{pillar.label}</span>
                        <span className="text-white">{pillar.pct}%</span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-800/80">
                        <div
                          className={`h-full rounded-full transition-all ${pillar.bar}`}
                          style={{ width: `${pillar.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* 5-Stage Quick Checkboxes */}
                <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                  {STAGES.map((stage) => {
                    const checked = Boolean(prog?.syllabus_stages?.[stage.key]);
                    return (
                      <button
                        key={stage.key}
                        type="button"
                        onClick={() => toggleStage(ch, stage.key)}
                        className={
                          checked
                            ? `flex flex-col sm:flex-row items-center justify-center gap-1 rounded-xl border px-1.5 py-2 text-[10px] sm:text-xs font-semibold ${stage.active}`
                            : "flex flex-col sm:flex-row items-center justify-center gap-1 rounded-xl border border-slate-800 bg-[#070b14]/80 px-1.5 py-2 text-[10px] sm:text-xs font-medium text-slate-500 hover:border-slate-600 hover:text-slate-100"
                        }
                      >
                        <Check className={checked ? "h-3 w-3 shrink-0 opacity-100" : "h-3 w-3 shrink-0 opacity-25"} />
                        <span className="sm:hidden truncate">{stage.short}</span>
                        <span className="hidden sm:inline truncate">{stage.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
          {filteredChapters.length === 0 && (
            <div className="rounded-2xl border border-slate-800 bg-[#0b1324] py-12 text-center">
              <Target className="mx-auto h-8 w-8 text-slate-300" />
              <p className="mt-2 text-sm font-medium text-slate-300">No chapters match your active filters.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}