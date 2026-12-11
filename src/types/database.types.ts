// ===== [SECTION: TYPES / database.types] =====
export type StudentClass = "11th" | "12th" | "Dropper";
export type DifficultyLevel = "easy" | "medium" | "hard";
export type QuestionType = "mcq" | "numerical" | "multi_correct";

export interface Profile {
  id: string;
  user_code: string;
  full_name: string;
  username: string;
  coaching_institute: string;
  student_class: StudentClass;
  stream?: string | null;
  target_exams?: string[] | null;
  current_tier_id: string;
  vajra_gems_balance: number;
  lifetime_gems: number;
  daily_streak: number;
  longest_streak: number;
  daily_goal_questions: number;
  last_active_date: string;
  created_at: string;
}

export interface UserStats {
  user_id: string;
  chapters_mastered: number;
  topics_done: number;
  time_spent_minutes: number;
  tests_given: number;
  competitors_known: number;
  groups_joined: number;
  total_attempted: number;
  total_correct: number;
}

export interface Exam {
  id: string;
  slug: string;
  name: string;
  short_name: string;
  started_year: number;
  description: string | null;
  is_active: boolean;
  sort_order: number;
}

export interface Subject {
  id: string;
  exam_id: string;
  slug: string;
  name: string;
  sort_order: number;
}

export interface Chapter {
  id: string;
  subject_id: string;
  slug: string;
  name: string;
  class_level: "11th" | "12th";
  weightage_pct: number;
  sort_order: number;
}

export interface Topic {
  id: string;
  chapter_id: string;
  slug: string;
  name: string;
}

export interface QuestionOption {
  key: string;
  text: string;
}

export type CorrectAnswerPayload =
  | { value: string }
  | { values: string[] }
  | { numeric: number; tolerance?: number };

export interface Question {
  id: string;
  exam_id: string;
  subject_id: string;
  chapter_id: string;
  topic_id: string | null;
  question_type: QuestionType;
  question_latex: string;
  options: QuestionOption[];
  correct_answer: CorrectAnswerPayload;
  solution_latex: string;
  hint_latex: string;
  difficulty: DifficultyLevel;
  year: number;
  exam_date: string | null;
  shift: string | null;
  tags: string[];
  is_important: boolean;
  is_repeated: boolean;
  is_beginner: boolean;
}
// ===== [END SECTION] =====