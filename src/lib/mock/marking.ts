import type { MockQuestionType } from "@/types/mock.types";

export interface QuestionMarking {
  pos: number;
  neg: number;
}

export function getQuestionMarking(
  examSlug: string | null | undefined,
  questionType: MockQuestionType | string | null | undefined,
  defaultPos: number | null | undefined,
  defaultNeg: number | null | undefined
): QuestionMarking {
  const slug = String(examSlug ?? "").trim().toLowerCase();
  if (slug === "jee-advanced") {
    if (questionType === "multi_correct") return { pos: 4, neg: 2 };
    if (questionType === "numerical") return { pos: 4, neg: 0 };
    return { pos: 3, neg: 1 };
  }
  const pos =
    defaultPos !== null && defaultPos !== undefined && Number.isFinite(Number(defaultPos))
      ? Math.abs(Number(defaultPos))
      : 4;
  const neg =
    defaultNeg !== null && defaultNeg !== undefined && Number.isFinite(Number(defaultNeg))
      ? Math.abs(Number(defaultNeg))
      : 0;
  return { pos, neg };
}