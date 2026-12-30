import { createClient } from "@/lib/supabase/client";
import {
  fetchAllChapters,
  fetchAllFlashcards,
  fetchAllShortNoteTopics,
  loadGlobalProgress,
  saveChapterProgress,
} from "@/lib/study-vault/client";
import type { ProgressMap, StudyChapter } from "@/lib/study-vault/types";
import type {
  ChapterMasteryBreakdown,
  DailyRoutineRecord,
  FocusSessionRecord,
  FollowedTeacher,
  PlanStudyTask,
  PlanTaskType,
  PyqAttemptStat,
  RoutineBlock,
  VirtusTelemetrySnapshot,
} from "./types";

const LS_TASKS_KEY = "virtus_plan_tasks_v2";
const LS_ROUTINE_KEY = "virtus_plan_routine_v2";
const LS_FOCUS_KEY = "virtus_plan_focus_v2";
const LS_TEACHERS_KEY = "virtus_followed_teachers_v2";

export const ROUTINE_PRESETS: Record<string, { name: string; subtitle: string; blocks: RoutineBlock[] }> = {
  school_going: {
    name: "School-Going Student",
    subtitle: "Balanced school hours with evening deep study & morning revision",
    blocks: [
      { id: "sg-1", type: "sleep", label: "Sleep Cycle", startMinute: 0, endMinute: 360 },
      { id: "sg-2", type: "wake_fresh", label: "Wake Up & Fresh Up", startMinute: 360, endMinute: 405 },
      { id: "sg-3", type: "revision", label: "Morning Formula Revision", startMinute: 405, endMinute: 450 },
      { id: "sg-4", type: "meals", label: "Breakfast & Commute", startMinute: 450, endMinute: 480 },
      { id: "sg-5", type: "school_coaching", label: "School Hours", startMinute: 480, endMinute: 870 },
      { id: "sg-6", type: "meals", label: "Lunch & Power Rest", startMinute: 870, endMinute: 930 },
      { id: "sg-7", type: "deep_study", label: "Deep Study Slot 1 (Physics/Maths)", startMinute: 930, endMinute: 1080 },
      { id: "sg-8", type: "exercise_break", label: "Walk / Exercise & Snacks", startMinute: 1080, endMinute: 1140 },
      { id: "sg-9", type: "deep_study", label: "Deep Study Slot 2 (PYQs & Chemistry)", startMinute: 1140, endMinute: 1260 },
      { id: "sg-10", type: "meals", label: "Dinner & Family Time", startMinute: 1260, endMinute: 1320 },
      { id: "sg-11", type: "revision", label: "Flashcards & Next-Day Prep", startMinute: 1320, endMinute: 1380 },
      { id: "sg-12", type: "sleep", label: "Wind Down & Sleep", startMinute: 1380, endMinute: 1440 },
    ],
  },
  dropper_intensive: {
    name: "Dropper Intensive",
    subtitle: "3 high-focus study blocks + dedicated PYQ & Mock analysis",
    blocks: [
      { id: "dr-1", type: "sleep", label: "Sleep Cycle", startMinute: 0, endMinute: 360 },
      { id: "dr-2", type: "wake_fresh", label: "Wake Up, Hydrate & Fresh Up", startMinute: 360, endMinute: 405 },
      { id: "dr-3", type: "deep_study", label: "Deep Study Block 1 (Hardest Subject)", startMinute: 405, endMinute: 570 },
      { id: "dr-4", type: "meals", label: "Breakfast & Break", startMinute: 570, endMinute: 615 },
      { id: "dr-5", type: "school_coaching", label: "Coaching / Recorded Lectures", startMinute: 615, endMinute: 810 },
      { id: "dr-6", type: "meals", label: "Lunch & 30m Recharge", startMinute: 810, endMinute: 900 },
      { id: "dr-7", type: "deep_study", label: "Deep Study Block 2 (PYQ Practice)", startMinute: 900, endMinute: 1080 },
      { id: "dr-8", type: "exercise_break", label: "Workout / Outdoor Reset", startMinute: 1080, endMinute: 1140 },
      { id: "dr-9", type: "deep_study", label: "Deep Study Block 3 (Mocks & Mistakes)", startMinute: 1140, endMinute: 1290 },
      { id: "dr-10", type: "meals", label: "Dinner", startMinute: 1290, endMinute: 1335 },
      { id: "dr-11", type: "revision", label: "Spaced Repetition & Short Notes", startMinute: 1335, endMinute: 1410 },
      { id: "dr-12", type: "sleep", label: "Sleep", startMinute: 1410, endMinute: 1440 },
    ],
  },
  exam_sprint: {
    name: "Exam Sprint",
    subtitle: "Full mock test simulation in exam slot + rapid error-log revision",
    blocks: [
      { id: "es-1", type: "sleep", label: "Sleep Cycle", startMinute: 0, endMinute: 375 },
      { id: "es-2", type: "wake_fresh", label: "Wake Up & Morning Prep", startMinute: 375, endMinute: 420 },
      { id: "es-3", type: "revision", label: "Rapid Gold Flashcards Warmup", startMinute: 420, endMinute: 510 },
      { id: "es-4", type: "meals", label: "Light Breakfast", startMinute: 510, endMinute: 540 },
      { id: "es-5", type: "deep_study", label: "Official 9AM–12PM Mock Test Slot", startMinute: 540, endMinute: 720 },
      { id: "es-6", type: "meals", label: "Lunch & Mental Reset", startMinute: 720, endMinute: 810 },
      { id: "es-7", type: "deep_study", label: "Mock Analysis & Mistake Log Fixing", startMinute: 810, endMinute: 990 },
      { id: "es-8", type: "exercise_break", label: "Walk & Eye Rest", startMinute: 990, endMinute: 1050 },
      { id: "es-9", type: "revision", label: "Weak Chapter PYQ Sprint", startMinute: 1050, endMinute: 1230 },
      { id: "es-10", type: "meals", label: "Dinner", startMinute: 1230, endMinute: 1290 },
      { id: "es-11", type: "revision", label: "NCERT & Formula Sheet Scan", startMinute: 1290, endMinute: 1380 },
      { id: "es-12", type: "sleep", label: "Early Recovery Sleep", startMinute: 1380, endMinute: 1440 },
    ],
  },
};

export function emitTelemetryRefresh(): void {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("virtus:telemetry-updated"));
  }
}

function readLs<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLs<T>(key: string, val: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch {
    // ignore quota errors
  }
}

export function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

// --- Study Tasks ---
export async function loadPlanTasks(): Promise<PlanStudyTask[]> {
  const local = readLs<PlanStudyTask[]>(LS_TASKS_KEY, []);
  try {
    const sb = createClient();
    const { data: auth } = await sb.auth.getUser();
    if (!auth.user) return local;
    const { data, error } = await sb
      .from("plan_study_tasks")
      .select("*")
      .eq("user_id", auth.user.id)
      .order("task_date", { ascending: true })
      .order("created_at", { ascending: true });
    if (error || !data) return local;
    const tasks = data as PlanStudyTask[];
    writeLs(LS_TASKS_KEY, tasks);
    return tasks;
  } catch {
    return local;
  }
}

export async function createPlanTask(
  input: Omit<PlanStudyTask, "id" | "user_id" | "completed" | "completed_at" | "created_at">
): Promise<PlanStudyTask> {
  const optimistic: PlanStudyTask = {
    ...input,
    id: crypto.randomUUID(),
    completed: false,
    completed_at: null,
    created_at: new Date().toISOString(),
  };
  const current = readLs<PlanStudyTask[]>(LS_TASKS_KEY, []);
  writeLs(LS_TASKS_KEY, [...current, optimistic]);
  try {
    const sb = createClient();
    const { data: auth } = await sb.auth.getUser();
    if (auth.user) {
      const { data } = await sb
        .from("plan_study_tasks")
        .insert({ ...input, user_id: auth.user.id })
        .select("*")
        .single();
      if (data) {
        const saved = data as PlanStudyTask;
        writeLs(LS_TASKS_KEY, [...current, saved]);
        emitTelemetryRefresh();
        return saved;
      }
    }
  } catch {
    // fallback to local
  }
  emitTelemetryRefresh();
  return optimistic;
}

export async function togglePlanTaskCompleted(
  task: PlanStudyTask,
  nextCompleted: boolean
): Promise<PlanStudyTask> {
  const completedAt = nextCompleted ? new Date().toISOString() : null;
  const updated: PlanStudyTask = {
    ...task,
    completed: nextCompleted,
    completed_at: completedAt,
  };
  const current = readLs<PlanStudyTask[]>(LS_TASKS_KEY, []);
  writeLs(
    LS_TASKS_KEY,
    current.map((t) => (t.id === task.id ? updated : t))
  );

  try {
    const sb = createClient();
    const { data: auth } = await sb.auth.getUser();
    if (auth.user) {
      await sb
        .from("plan_study_tasks")
        .update({ completed: nextCompleted, completed_at: completedAt })
        .eq("id", task.id)
        .eq("user_id", auth.user.id);
    }
  } catch {
    // ignore
  }

  // Auto-sync completed task into Global Syllabus Tracker & Study Minutes
  if (nextCompleted && task.chapter_slug) {
    const stageMap: Partial<Record<PlanTaskType, keyof ProgressMap[string]["syllabus_stages"]>> = {
      watch_lecture: "theory",
      theory_reading: "theory",
      solve_pyqs: "pyqs",
      flashcard_drill: "revision",
      error_log_review: "revision",
      full_mock: "test",
    };
    const stageKey = stageMap[task.task_type];
    await saveChapterProgress(task.chapter_slug, (prev) => ({
      ...prev,
      syllabus_stages: stageKey
        ? { ...prev.syllabus_stages, [stageKey]: true }
        : prev.syllabus_stages,
    }));
    await creditChapterStudyMinutes(task.chapter_slug, task.estimated_minutes, true);
  }

  emitTelemetryRefresh();
  return updated;
}

export async function deletePlanTask(taskId: string): Promise<void> {
  const current = readLs<PlanStudyTask[]>(LS_TASKS_KEY, []);
  writeLs(
    LS_TASKS_KEY,
    current.filter((t) => t.id !== taskId)
  );
  try {
    const sb = createClient();
    const { data: auth } = await sb.auth.getUser();
    if (auth.user) {
      await sb
        .from("plan_study_tasks")
        .delete()
        .eq("id", taskId)
        .eq("user_id", auth.user.id);
    }
  } catch {
    // ignore
  }
  emitTelemetryRefresh();
}

export async function rescheduleBacklogTasks(tasks: PlanStudyTask[]): Promise<PlanStudyTask[]> {
  const todayStr = toIsoDate(new Date());
  const overdue = tasks.filter((t) => !t.completed && t.task_date < todayStr);
  if (overdue.length === 0) return tasks;

  // Compute load on next 7 days (today..today+6)
  const daySlots: Array<{ date: string; minutes: number }> = [];
  for (let offset = 0; offset < 7; offset++) {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    const iso = toIsoDate(d);
    const load = tasks
      .filter((t) => !t.completed && t.task_date === iso)
      .reduce((acc, t) => acc + t.estimated_minutes, 0);
    daySlots.push({ date: iso, minutes: load });
  }

  const updates = new Map<string, string>();
  for (const item of overdue) {
    daySlots.sort((a, b) => a.minutes - b.minutes);
    const target = daySlots[0];
    updates.set(item.id, target.date);
    target.minutes += item.estimated_minutes;
  }

  const nextTasks = tasks.map((t) =>
    updates.has(t.id) ? { ...t, task_date: updates.get(t.id)! } : t
  );
  writeLs(LS_TASKS_KEY, nextTasks);

  try {
    const sb = createClient();
    const { data: auth } = await sb.auth.getUser();
    if (auth.user) {
      await Promise.all(
        Array.from(updates.entries()).map(([id, task_date]) =>
          sb
            .from("plan_study_tasks")
            .update({ task_date })
            .eq("id", id)
            .eq("user_id", auth.user!.id)
        )
      );
    }
  } catch {
    // ignore
  }

  emitTelemetryRefresh();
  return nextTasks;
}

// --- 24-Hour Daily Routine ---
export async function loadDailyRoutine(): Promise<DailyRoutineRecord> {
  const fallback: DailyRoutineRecord = {
    preset_name: "school_going",
    blocks: ROUTINE_PRESETS.school_going.blocks,
  };
  const local = readLs<DailyRoutineRecord>(LS_ROUTINE_KEY, fallback);
  try {
    const sb = createClient();
    const { data: auth } = await sb.auth.getUser();
    if (!auth.user) return local;
    const { data } = await sb
      .from("plan_daily_routines")
      .select("preset_name, blocks, updated_at")
      .eq("user_id", auth.user.id)
      .maybeSingle();
    if (!data || !Array.isArray(data.blocks) || data.blocks.length === 0) return local;
    const rec: DailyRoutineRecord = {
      preset_name: String(data.preset_name ?? "custom"),
      blocks: data.blocks as RoutineBlock[],
      updated_at: data.updated_at ? String(data.updated_at) : undefined,
    };
    writeLs(LS_ROUTINE_KEY, rec);
    return rec;
  } catch {
    return local;
  }
}

export async function saveDailyRoutine(rec: DailyRoutineRecord): Promise<void> {
  const stamped: DailyRoutineRecord = { ...rec, updated_at: new Date().toISOString() };
  writeLs(LS_ROUTINE_KEY, stamped);
  try {
    const sb = createClient();
    const { data: auth } = await sb.auth.getUser();
    if (auth.user) {
      await sb.from("plan_daily_routines").upsert(
        {
          user_id: auth.user.id,
          preset_name: stamped.preset_name,
          blocks: stamped.blocks,
          updated_at: stamped.updated_at,
        },
        { onConflict: "user_id" }
      );
    }
  } catch {
    // ignore
  }
  emitTelemetryRefresh();
}

// --- Focus Sessions & Chapter Study Minutes ---
export async function loadFocusSessions(): Promise<FocusSessionRecord[]> {
  const local = readLs<FocusSessionRecord[]>(LS_FOCUS_KEY, []);
  try {
    const sb = createClient();
    const { data: auth } = await sb.auth.getUser();
    if (!auth.user) return local;
    const { data } = await sb
      .from("plan_focus_sessions")
      .select("*")
      .eq("user_id", auth.user.id)
      .order("completed_at", { ascending: false })
      .limit(120);
    if (!data) return local;
    const rows = data as FocusSessionRecord[];
    writeLs(LS_FOCUS_KEY, rows);
    return rows;
  } catch {
    return local;
  }
}

export async function creditChapterStudyMinutes(
  chapterSlug: string,
  addMinutes: number,
  markRevised = false
): Promise<void> {
  if (!chapterSlug || addMinutes <= 0) return;
  try {
    const sb = createClient();
    const { data: auth } = await sb.auth.getUser();
    if (!auth.user) return;
    const { data: existing } = await sb
      .from("user_study_progress")
      .select("study_minutes")
      .eq("user_id", auth.user.id)
      .eq("chapter_slug", chapterSlug)
      .maybeSingle();
    const nextMins = Number(existing?.study_minutes ?? 0) + Math.round(addMinutes);
    await sb.from("user_study_progress").upsert(
      {
        user_id: auth.user.id,
        chapter_slug: chapterSlug,
        study_minutes: nextMins,
        ...(markRevised ? { last_revised_at: new Date().toISOString() } : {}),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,chapter_slug" }
    );
  } catch {
    // ignore
  }
}

export async function logFocusSession(input: {
  chapterSlug: string | null;
  taskId: string | null;
  durationMinutes: number;
  theme: string;
}): Promise<FocusSessionRecord> {
  const rec: FocusSessionRecord = {
    id: crypto.randomUUID(),
    chapter_slug: input.chapterSlug,
    task_id: input.taskId,
    duration_minutes: Math.max(1, Math.round(input.durationMinutes)),
    theme: input.theme,
    completed_at: new Date().toISOString(),
  };
  const current = readLs<FocusSessionRecord[]>(LS_FOCUS_KEY, []);
  writeLs(LS_FOCUS_KEY, [rec, ...current].slice(0, 120));

  try {
    const sb = createClient();
    const { data: auth } = await sb.auth.getUser();
    if (auth.user) {
      await sb.from("plan_focus_sessions").insert({
        user_id: auth.user.id,
        chapter_slug: rec.chapter_slug,
        task_id: rec.task_id,
        duration_minutes: rec.duration_minutes,
        theme: rec.theme,
        completed_at: rec.completed_at,
      });
    }
  } catch {
    // ignore
  }

  if (input.chapterSlug) {
    await creditChapterStudyMinutes(input.chapterSlug, rec.duration_minutes, true);
  }
  emitTelemetryRefresh();
  return rec;
}

// --- Followed Teachers ---
export async function loadFollowedTeachers(): Promise<FollowedTeacher[]> {
  const local = readLs<FollowedTeacher[]>(LS_TEACHERS_KEY, []);
  try {
    const sb = createClient();
    const { data: auth } = await sb.auth.getUser();
    if (!auth.user) return local;
    const { data } = await sb
      .from("user_followed_teachers")
      .select("*")
      .eq("user_id", auth.user.id)
      .order("created_at", { ascending: false });
    if (!data) return local;
    const rows = data as FollowedTeacher[];
    writeLs(LS_TEACHERS_KEY, rows);
    return rows;
  } catch {
    return local;
  }
}

export async function toggleFollowTeacher(teacher: FollowedTeacher): Promise<FollowedTeacher[]> {
  const current = await loadFollowedTeachers();
  const exists = current.some((t) => t.teacher_id === teacher.teacher_id);
  const next = exists
    ? current.filter((t) => t.teacher_id !== teacher.teacher_id)
    : [{ ...teacher, created_at: new Date().toISOString() }, ...current];
  writeLs(LS_TEACHERS_KEY, next);

  try {
    const sb = createClient();
    const { data: auth } = await sb.auth.getUser();
    if (auth.user) {
      if (exists) {
        await sb
          .from("user_followed_teachers")
          .delete()
          .eq("user_id", auth.user.id)
          .eq("teacher_id", teacher.teacher_id);
      } else {
        await sb.from("user_followed_teachers").upsert(
          {
            user_id: auth.user.id,
            teacher_id: teacher.teacher_id,
            teacher_name: teacher.teacher_name,
            subject: teacher.subject,
            institute: teacher.institute,
          },
          { onConflict: "user_id,teacher_id" }
        );
      }
    }
  } catch {
    // ignore
  }
  emitTelemetryRefresh();
  return next;
}

// --- PYQ Attempts per Chapter ---
export async function loadPyqAttemptStats(): Promise<Map<string, PyqAttemptStat>> {
    const map = new Map<string, PyqAttemptStat>();
  try {
    const sb = createClient();
    const { data: auth } = await sb.auth.getUser();
    if (!auth.user) return map;
    const { data } = await sb
      .from("user_pyq_attempts")
      .select("chapter_slug, subject, is_correct")
      .eq("user_id", auth.user.id);
    for (const row of data ?? []) {
      const slug = String(row.chapter_slug);
      const cur = map.get(slug) ?? {
        chapter_slug: slug,
        subject: String(row.subject ?? "physics"),
        solved: 0,
        correct: 0,
        accuracyPct: 0,
      };
      cur.solved += 1;
      if (row.is_correct) cur.correct += 1;
      cur.accuracyPct = Math.round((cur.correct / cur.solved) * 100);
      map.set(slug, cur);
    }
  } catch {
    // ignore
  }
  return map;
}

export async function loadProgressMetaMap(): Promise<Map<string, { last_revised_at: string | null; study_minutes: number; mock_accuracy_pct: number | null }>> {
  const map = new Map<
    string,
    { last_revised_at: string | null; study_minutes: number; mock_accuracy_pct: number | null }
  >();
  try {
    const sb = createClient();
    const { data: auth } = await sb.auth.getUser();
    if (!auth.user) return map;
    const { data } = await sb
      .from("user_study_progress")
      .select("chapter_slug, last_revised_at, study_minutes, mock_accuracy_pct, updated_at")
      .eq("user_id", auth.user.id);
    for (const r of data ?? []) {
      map.set(String(r.chapter_slug), {
        last_revised_at: (r.last_revised_at as string | null) ?? (r.updated_at as string | null) ?? null,
        study_minutes: Number(r.study_minutes ?? 0),
        mock_accuracy_pct: r.mock_accuracy_pct != null ? Number(r.mock_accuracy_pct) : null,
      });
    }
  } catch {
    // ignore
  }
  return map;
}

// --- 5-Pillar Mastery & Spaced-Repetition / Weakness Calculator ---
export function computeChapterMastery(params: {
  chapter: StudyChapter;
  progress: ProgressMap[string] | undefined;
  totalCards: number;
  totalTopics: number;
  pyqStat: PyqAttemptStat | undefined;
  meta:
    | { last_revised_at: string | null; study_minutes: number; mock_accuracy_pct: number | null }
    | undefined;
}): ChapterMasteryBreakdown {
  const { chapter, progress, totalCards, totalTopics, pyqStat, meta } = params;

  const masteredCards = progress?.mastered_card_keys.length ?? 0;
  const flashcardPct = totalCards > 0 ? Math.min(100, Math.round((masteredCards / totalCards) * 100)) : 0;

  const doneTopics = progress?.completed_topic_keys.length ?? 0;
  const shortNotesPct = totalTopics > 0 ? Math.min(100, Math.round((doneTopics / totalTopics) * 100)) : 0;

  const mindMapPct = progress?.mindmap_reviewed ? 100 : 0;

  const pyqSolved = pyqStat?.solved ?? 0;
  const pyqAccuracyPct = pyqStat?.accuracyPct ?? 0;
  const pyqVolumeScore = Math.min(100, Math.round((pyqSolved / 15) * 100));
  const pyqPct =
    pyqSolved > 0
      ? Math.round(pyqVolumeScore * 0.5 + pyqAccuracyPct * 0.5)
      : progress?.syllabus_stages?.pyqs
        ? 70
        : 0;

  const stages = progress?.syllabus_stages;
  const stageCount = stages ? Object.values(stages).filter(Boolean).length : 0;
  const baseStagePct = Math.round((stageCount / 5) * 100);
  const mockAcc = meta?.mock_accuracy_pct ?? null;
  const mockRevisionPct =
    mockAcc !== null
      ? Math.round(baseStagePct * 0.5 + mockAcc * 0.5)
      : stages?.test && stages?.revision
        ? 100
        : stages?.test || stages?.revision
          ? 60
          : baseStagePct;

  const overallPct = Math.round(
    flashcardPct * 0.2 +
      shortNotesPct * 0.2 +
      mindMapPct * 0.15 +
      pyqPct * 0.25 +
      mockRevisionPct * 0.2
  );

  // Spaced repetition check (7, 14, 30 days)
  const hasActivity = overallPct > 0 || stageCount > 0 || pyqSolved > 0;
  let daysSinceRevision: number | null = null;
  let revisionAlert: ChapterMasteryBreakdown["revisionAlert"] = "unstarted";
  if (hasActivity) {
    const refIso = meta?.last_revised_at ?? progress?.updated_at ?? null;
    if (refIso) {
      const diffMs = Date.now() - new Date(refIso).getTime();
      daysSinceRevision = Math.max(0, Math.floor(diffMs / 86_400_000));
      if (daysSinceRevision >= 30) revisionAlert = "due_30d";
      else if (daysSinceRevision >= 14) revisionAlert = "due_14d";
      else if (daysSinceRevision >= 7) revisionAlert = "due_7d";
      else revisionAlert = "fresh";
    } else {
      revisionAlert = "fresh";
    }
  }

  const weightBonus = /high/i.test(chapter.weightage_tag) ? 35 : /medium/i.test(chapter.weightage_tag) ? 18 : 6;
  const overdueBonus =
    revisionAlert === "due_30d" ? 30 : revisionAlert === "due_14d" ? 20 : revisionAlert === "due_7d" ? 12 : 0;
  const lowAccBonus = pyqSolved >= 3 && pyqAccuracyPct < 60 ? 25 : 0;
  const weaknessGap = Math.round((100 - overallPct) * 0.45);
  const priorityScore = weightBonus + overdueBonus + lowAccBonus + weaknessGap;
  const isWeakPriority =
    (/high/i.test(chapter.weightage_tag) && overallPct < 60) ||
    (pyqSolved >= 3 && pyqAccuracyPct < 55) ||
    revisionAlert === "due_14d" ||
    revisionAlert === "due_30d";

  return {
    chapterSlug: chapter.slug,
    flashcardPct,
    shortNotesPct,
    mindMapPct,
    pyqPct,
    pyqSolved,
    pyqAccuracyPct,
    mockRevisionPct,
    overallPct,
    daysSinceRevision,
    revisionAlert,
    priorityScore,
    isWeakPriority,
    studyMinutes: meta?.study_minutes ?? 0,
  };
}

// --- Full Virtus Telemetry Aggregator (Home Dashboard + Settings) ---
export async function loadVirtusTelemetry(): Promise<VirtusTelemetrySnapshot> {
  const [chapters, flashcards, topics, progressMap, tasks, focusSessions, teachers, pyqMap, metaMap] =
    await Promise.all([
      fetchAllChapters(),
      fetchAllFlashcards(),
      fetchAllShortNoteTopics(),
      loadGlobalProgress(),
      loadPlanTasks(),
      loadFocusSessions(),
      loadFollowedTeachers(),
      loadPyqAttemptStats(),
      loadProgressMetaMap(),
    ]);

  const cardCountByCh = new Map<string, number>();
  for (const c of flashcards) cardCountByCh.set(c.chapter_id, (cardCountByCh.get(c.chapter_id) ?? 0) + 1);
  const topicCountByCh = new Map<string, number>();
  for (const t of topics) topicCountByCh.set(t.chapter_id, (topicCountByCh.get(t.chapter_id) ?? 0) + 1);

  const subSums = { physics: 0, chemistry: 0, mathematics: 0 };
  const subCounts = { physics: 0, chemistry: 0, mathematics: 0 };
  let totalMastery = 0;
  let overdueRevisions = 0;
  let mindMapsExplored = 0;

  for (const ch of chapters) {
    const bd = computeChapterMastery({
      chapter: ch,
      progress: progressMap[ch.slug],
      totalCards: cardCountByCh.get(ch.id) ?? 0,
      totalTopics: topicCountByCh.get(ch.id) ?? 0,
      pyqStat: pyqMap.get(ch.slug),
      meta: metaMap.get(ch.slug),
    });
    totalMastery += bd.overallPct;
    subSums[ch.subject] += bd.overallPct;
    subCounts[ch.subject] += 1;
    if (bd.revisionAlert === "due_7d" || bd.revisionAlert === "due_14d" || bd.revisionAlert === "due_30d") {
      overdueRevisions += 1;
    }
    if (progressMap[ch.slug]?.mindmap_reviewed) mindMapsExplored += 1;
  }

  let flashcardsMastered = 0;
  let shortNotesCompleted = 0;
  for (const p of Object.values(progressMap)) {
    flashcardsMastered += p.mastered_card_keys.length;
    shortNotesCompleted += p.completed_topic_keys.length;
  }

  let pyqSolved = 0;
  let pyqCorrect = 0;
  for (const s of pyqMap.values()) {
    pyqSolved += s.solved;
    pyqCorrect += s.correct;
  }

  const focusMinutes = focusSessions.reduce((a, s) => a + s.duration_minutes, 0);
  const scheduleMinutes = tasks
    .filter((t) => t.completed)
    .reduce((a, t) => a + t.estimated_minutes, 0);

  // Mock percentile trend & streak from Supabase
  const mockPercentileTrend: VirtusTelemetrySnapshot["mockPercentileTrend"] = [];
  let dailyStreak = 0;
  try {
    const sb = createClient();
    const { data: auth } = await sb.auth.getUser();
    if (auth.user) {
      const [{ data: mocks }, { data: prof }] = await Promise.all([
        sb
          .from("mock_sessions")
          .select("id, title, percentile, accuracy_pct, created_at")
          .eq("user_id", auth.user.id)
          .eq("status", "completed")
          .order("created_at", { ascending: true })
          .limit(12),
        sb
          .from("profiles")
          .select("streak_count")
          .eq("id", auth.user.id)
          .maybeSingle(),
      ]);
      for (const m of mocks ?? []) {
        mockPercentileTrend.push({
          id: String(m.id),
          title: String(m.title ?? "Mock"),
          percentile: Number(m.percentile ?? 0),
          accuracy: Number(m.accuracy_pct ?? 0),
          date: String(m.created_at ?? ""),
        });
      }
      dailyStreak = Number(prof?.streak_count ?? 0);
    }
  } catch {
    // ignore
  }

  return {
    teachersFollowed: teachers,
    totalStudyMinutes: focusMinutes + scheduleMinutes,
    focusMinutes,
    scheduleMinutes,
    overallMasteryPct: chapters.length > 0 ? Math.round(totalMastery / chapters.length) : 0,
    subjectMastery: {
      physics: subCounts.physics > 0 ? Math.round(subSums.physics / subCounts.physics) : 0,
      chemistry: subCounts.chemistry > 0 ? Math.round(subSums.chemistry / subCounts.chemistry) : 0,
      mathematics: subCounts.mathematics > 0 ? Math.round(subSums.mathematics / subCounts.mathematics) : 0,
    },
    pyqSolved,
    pyqCorrect,
    pyqAccuracyPct: pyqSolved > 0 ? Math.round((pyqCorrect / pyqSolved) * 100) : 0,
    dailyStreak,
    flashcardsMastered,
    flashcardsTotal: flashcards.length,
    shortNotesCompleted,
    shortNotesTotal: topics.length,
    mindMapsExplored,
    mindMapsTotal: chapters.length,
    mockPercentileTrend,
    overdueRevisions,
  };
}