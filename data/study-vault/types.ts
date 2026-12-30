export interface FormulaItem {
  label: string;
  latex: string;
}

export interface ValueItem {
  label: string;
  value: string;
}

export interface FlashcardInput {
  heading: string;
  topic: string;
  front: string;
  back: string;
  formulas?: FormulaItem[];
  keyPoints: string[];
  trap?: string;
  important?: boolean;
  repeated?: boolean;
  stars?: 1 | 2 | 3 | 4 | 5;
  tags?: string[];
}

export interface ShortNoteTopicInput {
  title: string;
  highYield?: boolean;
  lines: string[];
  values?: ValueItem[];
  formulas?: FormulaItem[];
}

export interface MindMapBranchInput {
  label: string;
  detail: string;
  highlight?: boolean;
  leaves: Array<{
    label: string;
    detail: string;
    formula?: string;
    highlight?: boolean;
  }>;
}

export interface ChapterVaultPack {
  slug: string;
  overview: string;
  flashcards: FlashcardInput[];
  notes: ShortNoteTopicInput[];
  mindMap: MindMapBranchInput[];
}

export const f = (label: string, latex: string): FormulaItem => ({ label, latex });
export const v = (label: string, value: string): ValueItem => ({ label, value });

export function fc(
  heading: string,
  topic: string,
  front: string,
  back: string,
  keyPoints: string[],
  opts?: {
    formulas?: FormulaItem[];
    trap?: string;
    important?: boolean;
    repeated?: boolean;
    stars?: 1 | 2 | 3 | 4 | 5;
    tags?: string[];
  }
): FlashcardInput {
  return {
    heading,
    topic,
    front,
    back,
    keyPoints,
    formulas: opts?.formulas ?? [],
    trap: opts?.trap,
    important: opts?.important ?? false,
    repeated: opts?.repeated ?? false,
    stars: opts?.stars ?? (opts?.important ? 5 : 4),
    tags: opts?.tags ?? [],
  };
}

export function note(
  title: string,
  lines: string[],
  opts?: { highYield?: boolean; values?: ValueItem[]; formulas?: FormulaItem[] }
): ShortNoteTopicInput {
  return {
    title,
    lines,
    highYield: opts?.highYield ?? false,
    values: opts?.values ?? [],
    formulas: opts?.formulas ?? [],
  };
}

export function branch(
  label: string,
  detail: string,
  leaves: Array<[string, string, string?, boolean?]>,
  highlight = true
): MindMapBranchInput {
  return {
    label,
    detail,
    highlight,
    leaves: leaves.map(([l, d, form, hi]) => ({
      label: l,
      detail: d,
      ...(form ? { formula: form } : {}),
      highlight: Boolean(hi),
    })),
  };
}