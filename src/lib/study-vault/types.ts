export type VaultSubject = "physics" | "chemistry" | "mathematics";

export interface StudyChapter {
  id: string;
  slug: string;
  subject: VaultSubject;
  class_level: number;
  chapter_number: number;
  title: string;
  star_rating: number;
  weightage_tag: string;
  ncert_book_part: string;
  ncert_pdf_url: string | null;
}

export interface FormulaItem {
  label: string;
  latex: string;
}

export interface ImportantValueItem {
  label: string;
  value: string;
}

export interface VaultFlashcard {
  id: string;
  chapter_id: string;
  card_key: string;
  card_order: number;
  heading: string;
  topic: string;
  front_content: string;
  back_content: string;
  formulas: FormulaItem[];
  key_points: string[];
  common_trap: string | null;
  is_important: boolean;
  tags: string[];
}

export interface VaultShortNoteTopic {
  id: string;
  chapter_id: string;
  topic_key: string;
  topic_order: number;
  topic_title: string;
  lines: string[];
  important_values: ImportantValueItem[];
  formulas: FormulaItem[];
  is_high_yield: boolean;
}

export interface MindMapNode {
  id: string;
  type: "root" | "branch" | "leaf" | string;
  label: string;
  detail?: string;
  formula?: string;
  parentId?: string | null;
  highlight?: boolean;
}

export interface VaultMindMap {
  id: string;
  chapter_id: string;
  title: string;
  nodes: MindMapNode[];
}

export interface SyllabusStages {
  theory: boolean;
  practice: boolean;
  pyqs: boolean;
  test: boolean;
  revision: boolean;
}

export interface ChapterProgressRecord {
  chapter_slug: string;
  completed_topic_keys: string[];
  mastered_card_keys: string[];
  review_card_keys: string[];
  bookmarked_card_keys: string[];
  chapter_star_rating: number;
  mindmap_reviewed: boolean;
  syllabus_stages: SyllabusStages;
  completed_celebrated: boolean;
  updated_at: string;
}

export type ProgressMap = Record<string, ChapterProgressRecord>;

export interface CelebrationDetail {
  title: string;
  subtitle?: string;
  type?: "chapter" | "gems" | "milestone";
  gems?: number;
}
