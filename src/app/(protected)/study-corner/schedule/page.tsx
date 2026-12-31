"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  Flame,
  Layers,
  ListChecks,
  PlayCircle,
  Plus,
  RefreshCw,
  Sparkles,
  Timer,
  Trash2,
  Video,
} from "lucide-react";
import { PlanConquerNav } from "@/components/plan-conquer/PlanNav";
import {
  createPlanTask,
  deletePlanTask,
  loadPlanTasks,
  rescheduleBacklogTasks,
  toIsoDate,
  togglePlanTaskCompleted,
} from "@/lib/plan-conquer/client";
import type { PlanStudyTask, PlanTaskType } from "@/lib/plan-conquer/types";
import { fetchAllChapters } from "@/lib/study-vault/client";
import type { StudyChapter } from "@/lib/study-vault/types";

const TASK_TYPES: Array<{
  type: PlanTaskType;
  label: string;
  defaultMinutes: number;
  badgeClass: string;
  icon: typeof Video;
  syncNote: string;
}> = [
  {
    type: "watch_lecture",
    label: "Watch Lecture",
    defaultMinutes: 60,
    badgeClass: "border-sky-400/30 bg-sky-500/15 text-sky-300",
    icon: Video,
    syncNote: "Syncs Theory stage",
  },
  {
    type: "theory_reading",
    label: "Theory Reading",
    defaultMinutes: 45,
    badgeClass: "border-indigo-400/30 bg-indigo-500/15 text-indigo-300",
    icon: BookOpen,
    syncNote: "Syncs Theory stage",
  },
  {
    type: "solve_pyqs",
    label: "Solve 30 PYQs",
    defaultMinutes: 60,
    badgeClass: "border-amber-400/30 bg-amber-500/15 text-amber-200",
    icon: Sparkles,
    syncNote: "Syncs PYQs stage",
  },
  {
    type: "flashcard_drill",
    label: "Flashcard Drill",
    defaultMinutes: 25,
    badgeClass: "border-purple-400/30 bg-purple-500/15 text-purple-300",
    icon: Layers,
    syncNote: "Syncs Revision stage",
  },
  {
    type: "error_log_review",
    label: "Error Log Review",
    defaultMinutes: 30,
    badgeClass: "border-rose-400/30 bg-rose-500/15 text-rose-300",
    icon: AlertCircle,
    syncNote: "Syncs Revision stage",
  },
  {
    type: "full_mock",
    label: "Full Mock",
    defaultMinutes: 180,
    badgeClass: "border-emerald-400/30 bg-emerald-500/15 text-emerald-300",
    icon: FileCheck2,
    syncNote: "Syncs Mock Test stage",
  },
];

function getTaskMeta(type: PlanTaskType) {
  return TASK_TYPES.find((t) => t.type === type) ?? TASK_TYPES[0];
}

function formatShortDay(iso: string): { dayName: string; dayNum: string; month: string } {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  return {
    dayName: dt.toLocaleDateString("en-IN", { weekday: "short" }),
    dayNum: String(dt.getDate()),
    month: dt.toLocaleDateString("en-IN", { month: "short" }),
  };
}

function ScheduleContent() {
  const searchParams = useSearchParams();
  const initialChapterParam = searchParams.get("chapter") ?? "";

  const todayIso = useMemo(() => toIsoDate(new Date()), []);
  const [selectedDate, setSelectedDate] = useState<string>(todayIso);
  const [tasks, setTasks] = useState<PlanStudyTask[]>([]);
  const [chapters, setChapters] = useState<StudyChapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [rescheduling, setRescheduling] = useState(false);
  const [bannerMsg, setBannerMsg] = useState<string | null>(null);

  // Add Task Form State
  const [taskType, setTaskType] = useState<PlanTaskType>("solve_pyqs");
  const [subjectFilter, setSubjectFilter] = useState<"physics" | "chemistry" | "mathematics">("physics");
  const [chapterSlug, setChapterSlug] = useState<string>(initialChapterParam);
  const [customTitle, setCustomTitle] = useState<string>("");
  const [estimatedMinutes, setEstimatedMinutes] = useState<number>(60);
  const [submitting, setSubmitting] = useState(false);

  const hydrate = useCallback(async () => {
    try {
      const [loadedTasks, loadedChapters] = await Promise.all([
        loadPlanTasks(),
        fetchAllChapters(),
      ]);
      setTasks(loadedTasks);
      setChapters(loadedChapters);

      if (initialChapterParam) {
        const match = loadedChapters.find((c) => c.slug === initialChapterParam);
        if (match) {
          setSubjectFilter(match.subject);
          setChapterSlug(match.slug);
        }
      }
    } finally {
      setLoading(false);
    }
  }, [initialChapterParam]);

  useEffect(() => {
    void hydrate();
  }, [hydrate]);

  const chapterMap = useMemo(() => {
    const m = new Map<string, StudyChapter>();
    for (const c of chapters) m.set(c.slug, c);
    return m;
  }, [chapters]);

  const subjectChapters = useMemo(
    () => chapters.filter((c) => c.subject === subjectFilter),
    [chapters, subjectFilter]
  );

  const upcomingStrip = useMemo(() => {
    const list: string[] = [];
    for (let i = -1; i < 6; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      list.push(toIsoDate(d));
    }
    return list;
  }, []);

  const overdueTasks = useMemo(
    () => tasks.filter((t) => !t.completed && t.task_date < todayIso),
    [tasks, todayIso]
  );

  const selectedDayTasks = useMemo(
    () => tasks.filter((t) => t.task_date === selectedDate),
    [tasks, selectedDate]
  );

  const stats = useMemo(() => {
    const dayTotal = selectedDayTasks.length;
    const dayDone = selectedDayTasks.filter((t) => t.completed).length;
    const dayPlannedMins = selectedDayTasks.reduce((a, t) => a + t.estimated_minutes, 0);
    const totalCompletedMins = tasks
      .filter((t) => t.completed)
      .reduce((a, t) => a + t.estimated_minutes, 0);
    return {
      dayTotal,
      dayDone,
      dayPlannedMins,
      totalCompletedHrs: Math.round((totalCompletedMins / 60) * 10) / 10,
      overdueCount: overdueTasks.length,
    };
  }, [selectedDayTasks, tasks, overdueTasks.length]);

  const handleSelectTaskType = (nextType: PlanTaskType) => {
    setTaskType(nextType);
    const meta = getTaskMeta(nextType);
    setEstimatedMinutes(meta.defaultMinutes);
  };

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setBannerMsg(null);
    try {
      const meta = getTaskMeta(taskType);
      const linkedChapter = chapterSlug ? chapterMap.get(chapterSlug) : null;
      const finalTitle =
        customTitle.trim() ||
        (linkedChapter ? `${meta.label}: ${linkedChapter.title}` : meta.label);

      const created = await createPlanTask({
        task_date: selectedDate,
        chapter_slug: linkedChapter?.slug ?? null,
        subject: linkedChapter?.subject ?? subjectFilter,
        task_type: taskType,
        title: finalTitle,
        estimated_minutes: Math.max(10, Math.min(300, estimatedMinutes)),
      });
      setTasks((prev) => [...prev, created]);
      setCustomTitle("");
      setBannerMsg(`Added "${finalTitle}" to ${selectedDate}.`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggle = async (task: PlanStudyTask) => {
    setBusyId(task.id);
    try {
      const updated = await togglePlanTaskCompleted(task, !task.completed);
      setTasks((prev) => prev.map((t) => (t.id === task.id ? updated : t)));
      if (updated.completed && updated.chapter_slug) {
        const ch = chapterMap.get(updated.chapter_slug);
        setBannerMsg(
          `Completed! Synced ${updated.estimated_minutes}m & syllabus progress for ${ch?.title ?? updated.chapter_slug}.`
        );
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (taskId: string) => {
    setBusyId(taskId);
    try {
      await deletePlanTask(taskId);
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
    } finally {
      setBusyId(null);
    }
  };

  const handleSmartReschedule = async () => {
    if (overdueTasks.length === 0 || rescheduling) return;
    setRescheduling(true);
    setBannerMsg(null);
    try {
      const count = overdueTasks.length;
      const nextTasks = await rescheduleBacklogTasks(tasks);
      setTasks(nextTasks);
      setBannerMsg(
        `Smart Backlog Rescheduler redistributed ${count} missed task${count > 1 ? "s" : ""} across your lightest upcoming days.`
      );
    } finally {
      setRescheduling(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/study-corner/plan-and-conquer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Plan & Conquer</Link>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Deep Study Schedule Planner
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-slate-300">
            Assign chapter-linked academic tasks. Completing tasks auto-updates your Syllabus Tracker and study hours.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSmartReschedule}
          disabled={overdueTasks.length === 0 || rescheduling}
          className={
            overdueTasks.length > 0
              ? "inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-amber-600 disabled:opacity-50"
              : "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-[#0b1324] px-4 py-2.5 text-xs font-semibold text-slate-400 cursor-not-allowed"
          }
        >
          <RefreshCw className={`h-3.5 w-3.5 ${rescheduling ? "animate-spin" : ""}`} />
          Smart Backlog Rescheduler {overdueTasks.length > 0 ? `(${overdueTasks.length})` : "(0)"}
        </button>
      </div>

      <PlanConquerNav />

      {bannerMsg && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-400/30 bg-emerald-500/15 px-4 py-3 text-xs font-semibold text-emerald-200">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
            {bannerMsg}
          </span>
          <button
            type="button"
            onClick={() => setBannerMsg(null)}
            className="text-emerald-300 hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-4 shadow-sm">
          <p className="text-[11px] font-medium text-slate-500">Selected Day Progress</p>
          <p className="mt-1 text-2xl font-bold text-white">
            {stats.dayDone}/{stats.dayTotal}
          </p>
          <p className="text-[10px] text-slate-500">tasks completed</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-4 shadow-sm">
          <p className="text-[11px] font-medium text-slate-500">Planned Load</p>
          <p className="mt-1 text-2xl font-bold text-indigo-400">
            {Math.round((stats.dayPlannedMins / 60) * 10) / 10}h
          </p>
          <p className="text-[10px] text-slate-500">{stats.dayPlannedMins} mins scheduled</p>
        </div>
        <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-4 shadow-sm">
          <p className="text-[11px] font-medium text-slate-500">Schedule Hours Logged</p>
          <p className="mt-1 text-2xl font-bold text-emerald-600">{stats.totalCompletedHrs}h</p>
          <p className="text-[10px] text-slate-500">synced to telemetry</p>
        </div>
        <div
          className={
            stats.overdueCount > 0
              ? "rounded-2xl border border-amber-400/30 bg-amber-500/15 p-4 shadow-sm"
              : "rounded-2xl border border-slate-800 bg-[#0b1324] p-4 shadow-sm"
          }
        >
          <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300">
            <Flame className="h-3 w-3" /> Missed Backlog
          </p>
          <p className="mt-1 text-2xl font-bold text-amber-200">{stats.overdueCount}</p>
          <p className="text-[10px] text-amber-300">
            {stats.overdueCount > 0 ? "1-click reschedule ready" : "Zero overdue tasks"}
          </p>
        </div>
      </div>

      {/* Date Strip + Picker */}
      <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-4 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500">
            <Calendar className="h-3.5 w-3.5 text-indigo-400" /> Select Study Date
          </p>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => e.target.value && setSelectedDate(e.target.value)}
            className="rounded-xl border border-slate-800 bg-[#070b14]/80 px-3 py-1.5 text-xs font-semibold text-slate-100 focus:border-indigo-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {upcomingStrip.map((iso) => {
            const { dayName, dayNum, month } = formatShortDay(iso);
            const active = selectedDate === iso;
            const isToday = iso === todayIso;
            const count = tasks.filter((t) => t.task_date === iso).length;
            const doneCount = tasks.filter((t) => t.task_date === iso && t.completed).length;

            return (
              <button
                key={iso}
                type="button"
                onClick={() => setSelectedDate(iso)}
                className={
                  active
                    ? "flex flex-col items-center rounded-xl border border-indigo-600 bg-indigo-600 px-1 py-2.5 text-white shadow-sm"
                    : "flex flex-col items-center rounded-xl border border-slate-800 bg-[#070b14]/80 px-1 py-2.5 text-slate-200 hover:border-indigo-400/50 hover:bg-indigo-50/40"
                }
              >
                <span className={`text-[10px] font-semibold ${active ? "text-indigo-100" : "text-slate-500"}`}>
                  {isToday ? "Today" : dayName}
                </span>
                <span className="mt-0.5 text-base font-bold leading-none">{dayNum}</span>
                <span className={`mt-0.5 text-[10px] ${active ? "text-indigo-100" : "text-slate-400"}`}>
                  {month}
                </span>
                <span
                  className={`mt-1.5 rounded-full px-1.5 py-0.5 text-[9px] font-bold ${
                    active
                      ? "bg-white/20 text-white"
                      : count > 0
                        ? "bg-indigo-500/20 text-indigo-300"
                        : "bg-slate-800/70 text-slate-500"
                  }`}
                >
                  {doneCount}/{count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Task Creator + Task Board */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Add Concrete Task */}
        <form
          onSubmit={handleAddTask}
          className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#0b1324] p-5 shadow-sm space-y-4 h-fit"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white">Assign Academic Task</h2>
            <span className="rounded-lg bg-indigo-500/15 px-2.5 py-1 text-[11px] font-semibold text-indigo-300">
              {selectedDate}
            </span>
          </div>

          <div className="space-y-2">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Task Action
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {TASK_TYPES.map((item) => {
                const Icon = item.icon;
                const active = taskType === item.type;
                return (
                  <button
                    key={item.type}
                    type="button"
                    onClick={() => handleSelectTaskType(item.type)}
                    className={
                      active
                        ? "flex items-center gap-1.5 rounded-xl border border-indigo-600 bg-indigo-500/15 px-2.5 py-2 text-left text-xs font-bold text-indigo-200"
                        : "flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#070b14]/80 px-2.5 py-2 text-left text-xs font-medium text-slate-300 hover:bg-slate-800"
                    }
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-500">
              Auto-sync rule: <strong className="text-indigo-300">{getTaskMeta(taskType).syncNote}</strong>
            </p>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {(["physics", "chemistry", "mathematics"] as const).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => {
                  setSubjectFilter(sub);
                  setChapterSlug("");
                }}
                className={
                  subjectFilter === sub
                    ? "rounded-xl bg-slate-900 py-1.5 text-xs font-bold text-white capitalize"
                    : "rounded-xl border border-slate-800 bg-[#070b14]/80 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 capitalize"
                }
              >
                {sub}
              </button>
            ))}
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Link Syllabus Chapter
            </label>
            <select
              value={chapterSlug}
              onChange={(e) => setChapterSlug(e.target.value)}
              className="w-full rounded-xl border border-slate-800 bg-[#070b14]/80 px-3 py-2.5 text-xs font-medium text-white focus:border-indigo-500 focus:bg-white focus:outline-none"
            >
              <option value="">General / Mixed Chapters</option>
              {subjectChapters.map((ch) => (
                <option key={ch.slug} value={ch.slug}>
                  Class {ch.class_level} · Ch. {ch.chapter_number} — {ch.title}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Task Note (Optional)
            </label>
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              placeholder={`e.g. ${getTaskMeta(taskType).label} (2022–2025 shifts)`}
              className="w-full rounded-xl border border-slate-800 bg-[#070b14]/80 px-3 py-2.5 text-xs text-white placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Estimated Duration
              </label>
              <span className="text-xs font-bold text-indigo-300">{estimatedMinutes} mins</span>
            </div>
            <input
              type="range"
              min={15}
              max={240}
              step={5}
              value={estimatedMinutes}
              onChange={(e) => setEstimatedMinutes(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50"
          >
            <Plus className="h-4 w-4" /> Add Task to {selectedDate}
          </button>
        </form>

        {/* Right: Day's Task Board + Backlog Panel */}
        <div className="lg:col-span-7 space-y-4">
          {overdueTasks.length > 0 && (
            <div className="rounded-2xl border border-amber-400/30 bg-amber-500/15 p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-200">
                  <AlertCircle className="h-4 w-4 text-amber-600" />
                  {overdueTasks.length} Overdue Backlog Task{overdueTasks.length > 1 ? "s" : ""}
                </p>
                <button
                  type="button"
                  onClick={handleSmartReschedule}
                  disabled={rescheduling}
                  className="inline-flex items-center gap-1 rounded-lg bg-amber-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-amber-700"
                >
                  <RefreshCw className={`h-3 w-3 ${rescheduling ? "animate-spin" : ""}`} />
                  Auto-Distribute to Lighter Days
                </button>
              </div>
              <div className="space-y-1.5">
                {overdueTasks.slice(0, 4).map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-amber-200/80 bg-[#0b1324] px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-slate-100 truncate">{t.title}</p>
                      <p className="text-[10px] text-amber-300">
                        Missed on {t.task_date} · {t.estimated_minutes}m
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleToggle(t)}
                      className="shrink-0 rounded-lg border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/25"
                    >
                      Mark Done
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="inline-flex items-center gap-2 text-sm font-bold text-white">
                <ListChecks className="h-4 w-4 text-indigo-400" />
                Tasks for {selectedDate}
              </h2>
              <span className="text-xs font-semibold text-slate-500">
                {stats.dayDone} of {stats.dayTotal} done
              </span>
            </div>

            {loading ? (
              <div className="space-y-2.5">
                {Array.from({ length: 3 }, (_, i) => (
                  <div key={i} className="h-16 rounded-xl bg-slate-900/90 animate-pulse" />
                ))}
              </div>
            ) : selectedDayTasks.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-800 bg-[#070b14]/70 py-10 text-center">
                <PlayCircle className="mx-auto h-8 w-8 text-slate-300" />
                <p className="mt-2 text-sm font-semibold text-slate-200">No tasks scheduled for {selectedDate}</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Add a lecture, PYQ sprint, flashcard drill, or mock test on the left.
                </p>
              </div>
            ) : (
              <div className="space-y-2.5">
                {selectedDayTasks.map((task) => {
                  const meta = getTaskMeta(task.task_type);
                  const ch = task.chapter_slug ? chapterMap.get(task.chapter_slug) : null;
                  const isBusy = busyId === task.id;

                  return (
                    <div
                      key={task.id}
                      className={
                        task.completed
                          ? "flex items-start gap-3 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3.5"
                          : "flex items-start gap-3 rounded-xl border border-slate-800 bg-[#0b1324] p-3.5 hover:border-indigo-200"
                      }
                    >
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => handleToggle(task)}
                        aria-label={`Toggle ${task.title}`}
                        className={
                          task.completed
                            ? "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-emerald-600 bg-emerald-600 text-white"
                            : "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 border-slate-700 bg-[#0b1324] text-transparent hover:border-emerald-500"
                        }
                      >
                        <Check className="h-3.5 w-3.5" />
                      </button>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}>
                            {meta.label}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
                            <Clock className="h-3 w-3" /> {task.estimated_minutes}m
                          </span>
                          {ch && (
                            <span className="rounded-full bg-slate-900/90 px-2 py-0.5 text-[10px] font-semibold text-slate-300 capitalize">
                              {ch.subject} · Ch. {ch.chapter_number}
                            </span>
                          )}
                        </div>
                        <p
                          className={
                            task.completed
                              ? "text-sm font-semibold text-slate-500 line-through"
                              : "text-sm font-semibold text-white"
                          }
                        >
                          {task.title}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        {!task.completed && (
                          <Link
                            href={`/study-corner/timer?taskId=${encodeURIComponent(task.id)}${
                              task.chapter_slug ? `&chapter=${encodeURIComponent(task.chapter_slug)}` : ""
                            }`}
                            className="inline-flex items-center gap-1 rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1.5 text-[11px] font-semibold text-indigo-300 hover:bg-indigo-500/25"
                          >
                            <Timer className="h-3 w-3" /> Focus
                          </Link>
                        )}
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => handleDelete(task.id)}
                          aria-label={`Delete ${task.title}`}
                          className="rounded-lg border border-slate-800 p-1.5 text-slate-400 hover:border-rose-200 hover:bg-rose-500/20 hover:text-rose-600"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DeepStudySchedulePage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="h-48 rounded-2xl border border-slate-800 bg-[#0b1324] animate-pulse" />
        </div>
      }
    >
      <ScheduleContent />
    </Suspense>
  );
}