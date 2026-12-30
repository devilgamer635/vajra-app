export type PlanTaskType =
  | "watch_lecture"
  | "theory_reading"
  | "solve_pyqs"
  | "flashcard_drill"
  | "error_log_review"
  | "full_mock";

export interface PlanStudyTask {
  id: string;
  user_id?: string;
  task_date: string; // YYYY-MM-DD
  chapter_slug: string | null;
  subject: string | null;
  task_type: PlanTaskType;
  title: string;
  estimated_minutes: number;
  completed: boolean;
  completed_at: string | null;
  created_at?: string;
}

export type RoutineBlockType =
  | "sleep"
  | "wake_fresh"
  | "meals"
  | "school_coaching"
  | "deep_study"
  | "exercise_break"
  | "revision";

export interface RoutineBlock {
  id: string;
  type: RoutineBlockType;
  label: string;
  startMinute: number; // 0..1440
  endMinute: number;   // 0..1440
  notes?: string;
}

export interface DailyRoutineRecord {
  preset_name: string;
  blocks: RoutineBlock[];
  updated_at?: string;
}

export interface FocusSessionRecord {
  id: string;
  chapter_slug: string | null;
  task_id: string | null;
  duration_minutes: number;
  theme: string;
  completed_at: string;
}

export interface FollowedTeacher {
  id?: string;
  teacher_id: string;
  teacher_name: string;
  subject: string | null;
  institute: string | null;
  created_at?: string;
}

export interface PyqAttemptStat {
  chapter_slug: string;
  subject: string;
  solved: number;
  correct: number;
  accuracyPct: number;
}

export interface ChapterMasteryBreakdown {
  chapterSlug: string;
  flashcardPct: number;
  shortNotesPct: number;
  mindMapPct: number;
  pyqPct: number;
  pyqSolved: number;
  pyqAccuracyPct: number;
  mockRevisionPct: number;
  overallPct: number;
  daysSinceRevision: number | null;
  revisionAlert: "due_7d" | "due_14d" | "due_30d" | "fresh" | "unstarted";
  priorityScore: number;
  isWeakPriority: boolean;
  studyMinutes: number;
}

export interface VirtusTelemetrySnapshot {
  teachersFollowed: FollowedTeacher[];
  totalStudyMinutes: number;
  focusMinutes: number;
  scheduleMinutes: number;
  overallMasteryPct: number;
  subjectMastery: {
    physics: number;
    chemistry: number;
    mathematics: number;
  };
  pyqSolved: number;
  pyqCorrect: number;
  pyqAccuracyPct: number;
  dailyStreak: number;
  flashcardsMastered: number;
  flashcardsTotal: number;
  shortNotesCompleted: number;
  shortNotesTotal: number;
  mindMapsExplored: number;
  mindMapsTotal: number;
  mockPercentileTrend: Array<{
    id: string;
    title: string;
    percentile: number;
    accuracy: number;
    date: string;
  }>;
  overdueRevisions: number;
}