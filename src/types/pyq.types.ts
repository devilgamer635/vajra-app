// ===== [SECTION: TYPES / pyq.types] =====
import type { Question, DifficultyLevel } from "./database.types";

export interface PyqFilterState {
  range: string;          // "1" | "2" | "3" | "5" | "all"
  important: boolean;
  selected: boolean;      // bookmarked
  repeated: boolean;
  topicId: string;        // "" or topic uuid
  beginner: boolean;
  difficulty: "" | DifficultyLevel; // "hard" for Hardest, etc.
  year: string;           // "" or "2025"
  shift: string;          // "" or "Shift 1 (Morning)"
  status: "" | "unattempted" | "incorrect";
}

export interface PyqQuestionWithUserState extends Question {
  userAttempt?: {
    is_correct: boolean;
    selected_answer: unknown;
  } | null;
  isBookmarkedSelected: boolean;
  isMarkedImportant: boolean;
  topicName?: string | null;
}

export interface YearRangeOption {
  value: string;
  label: string;
  minYear: number;
}

export function buildYearRangeOptions(startedYear: number): YearRangeOption[] {
  const currentYear = new Date().getFullYear();
  return [
    { value: "1", label: "Last 1 Year", minYear: currentYear },
    { value: "2", label: "Last 2 Years", minYear: currentYear - 1 },
    { value: "3", label: "Last 3 Years", minYear: currentYear - 2 },
    { value: "5", label: "Last 5 Years", minYear: currentYear - 4 },
    { value: "all", label: `Since Exam Started (${startedYear})`, minYear: startedYear },
  ];
}
// ===== [END SECTION] =====