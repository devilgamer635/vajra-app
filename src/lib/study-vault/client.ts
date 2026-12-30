"use client";

import { createClient } from "@/lib/supabase/client";
import type {
  ChapterProgressRecord,
  CelebrationDetail,
  FormulaItem,
  ImportantValueItem,
  MindMapNode,
  ProgressMap,
  StudyChapter,
  SyllabusStages,
  VaultFlashcard,
  VaultMindMap,
  VaultShortNoteTopic,
} from "./types";

const LOCAL_PROGRESS_KEY = "virtus_study_progress_v1";

export const DEFAULT_STAGES: SyllabusStages = {
  theory: false,
  practice: false,
  pyqs: false,
  test: false,
  revision: false,
};

export function createEmptyProgress(chapterSlug: string): ChapterProgressRecord {
  return {
    chapter_slug: chapterSlug,
    completed_topic_keys: [],
    mastered_card_keys: [],
    review_card_keys: [],
    bookmarked_card_keys: [],
    chapter_star_rating: 0,
    mindmap_reviewed: false,
    syllabus_stages: { ...DEFAULT_STAGES },
    completed_celebrated: false,
    updated_at: new Date().toISOString(),
  };
}

export function triggerCelebration(detail: CelebrationDetail): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<CelebrationDetail>("virtus:celebrate", { detail }));
}

export function emitProgressUpdated(map: ProgressMap): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent<ProgressMap>("virtus:progress-updated", { detail: map }));
}

export async function fetchAllChapters(): Promise<StudyChapter[]> {
  const sb = createClient();
  const { data, error } = await sb
    .from("study_chapters")
    .select("id, slug, subject, class_level, chapter_number, title, star_rating, weightage_tag, ncert_book_part, ncert_pdf_url")
    .order("class_level", { ascending: true })
    .order("chapter_number", { ascending: true });
  if (error || !data) return [];
  return data as StudyChapter[];
}

export async function fetchAllFlashcards(): Promise<VaultFlashcard[]> {
  const sb = createClient();
  const all: VaultFlashcard[] = [];
  const pageSize = 1000;
  let from = 0;

  while (true) {
    const { data, error } = await sb
      .from("flashcards")
      .select("id, chapter_id, card_key, card_order, heading, topic, front_content, back_content, formulas, key_points, common_trap, is_important, tags")
      .order("chapter_id", { ascending: true })
      .order("card_order", { ascending: true })
      .range(from, from + pageSize - 1);

    if (error || !data || data.length === 0) break;
    for (const row of data) {
      all.push({
        id: String(row.id),
        chapter_id: String(row.chapter_id),
        card_key: String(row.card_key),
        card_order: Number(row.card_order ?? 0),
        heading: String(row.heading ?? ""),
        topic: String(row.topic ?? ""),
        front_content: String(row.front_content ?? ""),
        back_content: String(row.back_content ?? ""),
        formulas: Array.isArray(row.formulas) ? (row.formulas as FormulaItem[]) : [],
        key_points: Array.isArray(row.key_points) ? (row.key_points as string[]) : [],
        common_trap: row.common_trap ? String(row.common_trap) : null,
        is_important: Boolean(row.is_important),
        tags: Array.isArray(row.tags) ? (row.tags as string[]) : [],
      });
    }
    if (data.length < pageSize) break;
    from += pageSize;
  }
  return all;
}

export async function fetchAllShortNoteTopics(): Promise<VaultShortNoteTopic[]> {
  const sb = createClient();
  const all: VaultShortNoteTopic[] = [];
  const pageSize = 1000;
  let from = 0;

  while (true) {
    const { data, error } = await sb
      .from("short_notes_topics")
      .select("id, chapter_id, topic_key, topic_order, topic_title, lines, important_values, formulas, is_high_yield")
      .order("chapter_id", { ascending: true })
      .order("topic_order", { ascending: true })
      .range(from, from + pageSize - 1);

    if (error || !data || data.length === 0) break;
    for (const row of data) {
      all.push({
        id: String(row.id),
        chapter_id: String(row.chapter_id),
        topic_key: String(row.topic_key),
        topic_order: Number(row.topic_order ?? 0),
        topic_title: String(row.topic_title ?? ""),
        lines: Array.isArray(row.lines) ? (row.lines as string[]) : [],
        important_values: Array.isArray(row.important_values) ? (row.important_values as ImportantValueItem[]) : [],
        formulas: Array.isArray(row.formulas) ? (row.formulas as FormulaItem[]) : [],
        is_high_yield: Boolean(row.is_high_yield),
      });
    }
    if (data.length < pageSize) break;
    from += pageSize;
  }
  return all;
}

export async function fetchAllMindMaps(): Promise<VaultMindMap[]> {
  const sb = createClient();
  const { data, error } = await sb
    .from("mind_maps")
    .select("id, chapter_id, title, nodes");
  if (error || !data) return [];
  return data.map((row) => ({
    id: String(row.id),
    chapter_id: String(row.chapter_id),
    title: String(row.title ?? ""),
    nodes: Array.isArray(row.nodes) ? (row.nodes as MindMapNode[]) : [],
  }));
}

export function readLocalProgress(): ProgressMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(LOCAL_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ProgressMap;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

export function writeLocalProgress(map: ProgressMap): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export async function loadGlobalProgress(): Promise<ProgressMap> {
  const local = readLocalProgress();
  try {
    const sb = createClient();
    const { data: authData } = await sb.auth.getUser();
    const user = authData?.user;
    if (!user) return local;

    const { data, error } = await sb
      .from("user_study_progress")
      .select("chapter_slug, completed_topic_keys, mastered_card_keys, review_card_keys, bookmarked_card_keys, chapter_star_rating, mindmap_reviewed, syllabus_stages, completed_celebrated, updated_at")
      .eq("user_id", user.id);

    if (error || !data) return local;
    const merged: ProgressMap = { ...local };
    for (const row of data) {
      const slug = String(row.chapter_slug);
      const localItem = merged[slug];
      const remoteUpdated = String(row.updated_at ?? "");
      if (!localItem || remoteUpdated >= (localItem.updated_at ?? "")) {
        merged[slug] = {
          chapter_slug: slug,
          completed_topic_keys: Array.isArray(row.completed_topic_keys) ? (row.completed_topic_keys as string[]) : [],
          mastered_card_keys: Array.isArray(row.mastered_card_keys) ? (row.mastered_card_keys as string[]) : [],
          review_card_keys: Array.isArray(row.review_card_keys) ? (row.review_card_keys as string[]) : [],
          bookmarked_card_keys: Array.isArray(row.bookmarked_card_keys) ? (row.bookmarked_card_keys as string[]) : [],
          chapter_star_rating: Number(row.chapter_star_rating ?? 0),
          mindmap_reviewed: Boolean(row.mindmap_reviewed),
          syllabus_stages: {
            ...DEFAULT_STAGES,
            ...(row.syllabus_stages && typeof row.syllabus_stages === "object"
              ? (row.syllabus_stages as Partial<SyllabusStages>)
              : {}),
          },
          completed_celebrated: Boolean(row.completed_celebrated),
          updated_at: remoteUpdated || new Date().toISOString(),
        };
      }
    }
    writeLocalProgress(merged);
    return merged;
  } catch {
    return local;
  }
}

export async function saveChapterProgress(
  chapterSlug: string,
  updater: (prev: ChapterProgressRecord) => ChapterProgressRecord
): Promise<ProgressMap> {
  const current = readLocalProgress();
  const prev = current[chapterSlug] ?? createEmptyProgress(chapterSlug);
  const nextRecord: ChapterProgressRecord = {
    ...updater(prev),
    chapter_slug: chapterSlug,
    updated_at: new Date().toISOString(),
  };

  const nextMap: ProgressMap = {
    ...current,
    [chapterSlug]: nextRecord,
  };
  writeLocalProgress(nextMap);
  emitProgressUpdated(nextMap);

  try {
    const sb = createClient();
    const { data: authData } = await sb.auth.getUser();
    const user = authData?.user;
    if (user) {
      await sb.from("user_study_progress").upsert(
        {
          user_id: user.id,
          chapter_slug: nextRecord.chapter_slug,
          completed_topic_keys: nextRecord.completed_topic_keys,
          mastered_card_keys: nextRecord.mastered_card_keys,
          review_card_keys: nextRecord.review_card_keys,
          bookmarked_card_keys: nextRecord.bookmarked_card_keys,
          chapter_star_rating: nextRecord.chapter_star_rating,
          mindmap_reviewed: nextRecord.mindmap_reviewed,
          syllabus_stages: nextRecord.syllabus_stages,
          completed_celebrated: nextRecord.completed_celebrated,
          updated_at: nextRecord.updated_at,
        },
        { onConflict: "user_id,chapter_slug" }
      );
    }
  } catch {
    // keep local progress if offline
  }

  return nextMap;
}

export function computeChapterCompletionPct(
  progress: ChapterProgressRecord | undefined,
  totalTopics: number,
  totalCards: number
): number {
  if (!progress) return 0;
  const topicPct = totalTopics > 0 ? Math.min(1, progress.completed_topic_keys.length / totalTopics) : 0;
  const cardPct = totalCards > 0 ? Math.min(1, progress.mastered_card_keys.length / totalCards) : 0;
  const mindMapScore = progress.mindmap_reviewed ? 1 : 0;
  const stageDone = Object.values(progress.syllabus_stages).filter(Boolean).length / 5;
  return Math.round((topicPct * 0.35 + cardPct * 0.35 + mindMapScore * 0.1 + stageDone * 0.2) * 100);
}
