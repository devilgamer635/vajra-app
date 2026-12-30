// ===== [SECTION: TYPES / mock.types] =====
export interface MockOptionItem {
  key: string;
  text: string;
  image_url?: string | null;
}

export type MockQuestionType = "mcq" | "numerical" | "multi_correct";
export type MockDifficulty = "easy" | "medium" | "hard";

export interface MockQuestionItem {
  id: string;
  subject_slug: string;
  subject_name: string;
  chapter_name: string;
  question_type: MockQuestionType;
  question_latex: string;
  question_image_url?: string | null;
  diagram_svg?: string | null;
  data_table?: { headers: string[]; rows: string[][] } | null;
  options: MockOptionItem[];
  correct_answer:
    | { value: string }
    | { values: string[] }
    | { numeric: number; tolerance?: number };
  solution_latex: string;
  hint_latex: string;
  difficulty: MockDifficulty;
  year: number;
  shift: string | null;
}

export type QuestionVisitStatus =
  | "not_visited"
  | "not_answered"
  | "answered"
  | "marked_review"
  | "answered_marked";

export interface MockResponseEntry {
  answer: string | string[] | null;
  status: QuestionVisitStatus;
  timeSpentSec: number;
}

export interface MockTestSessionData {
  id: string;
  title: string;
  exam_slug: string;
  exam_name: string;
  duration_minutes: number;
  positive_marks: number;
  negative_marks: number;
  questions: MockQuestionItem[];
  status: "in_progress" | "completed";
  score?: number;
  max_score?: number;
  accuracy_pct?: number;
  percentile?: number;
  responses?: Record<string, MockResponseEntry>;
  created_at?: string;
}
// ===== [END SECTION] =====