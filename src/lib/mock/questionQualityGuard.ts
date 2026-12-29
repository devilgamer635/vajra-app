import type { MockOptionItem, MockQuestionItem } from "@/types/mock.types";

export function cleanMockText(input: string | null | undefined): string {
  if (!input) return "";
  return input
    .replace(/\bL{3,}(?=\s|[.,;:!?)%$\u03bc\u03a9\u00b0]|(?:m\/s|cm|mm|km|kg|Hz|eV|MeV)\b|$)/g, "______")
    .replace(/\\text\{\s*[_\u2014\u2013\s-]*_{2,}[_\u2014\u2013\s-]*\s*\}/g, "______")
    .replace(/\\(?:dots|ldots)\s*\\text\{([^}]*)\}/g, "______ $1")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function isValidMockQuestion(q: {
  question_type?: string;
  question_latex?: string | null;
  options?: MockOptionItem[] | null;
  correct_answer?: MockQuestionItem["correct_answer"] | null;
  solution_latex?: string | null;
}): boolean {
  const stem = cleanMockText(q.question_latex);
  if (stem.length < 14) return false;
  if (/undefined|\[object Object\]/i.test(stem) || /\bNaN\b/.test(stem)) return false;

  // Reject leaked multi-question blocks or broken equations from OCR/PDF crops
  if (/(?:^|\s)\d{1,3}\.\s+["']?[A-Z]["']?\s+is\s+an\s+oxoanion/i.test(stem)) return false;
  if (/value\s+of\s+is\s+equal\s+to/i.test(stem)) return false;
  if (/lim[₂2]-0\s+log/i.test(stem)) return false;

  // Reject solutions with self-doubt, re-verification loops, or hedging
  const sol = cleanMockText(q.solution_latex);
  if (
    /\b(?:let's compute carefully|re-verify|wait,\s*let's|let's check|let's recheck|depending on terminals|calculate carefully|check values|calculated based on|is likely an)\b/i.test(
      sol
    )
  ) {
    return false;
  }

  // Validate answer key against options / type
  const ans = q.correct_answer as Record<string, unknown> | null | undefined;
  if (!ans) return false;

  const opts = Array.isArray(q.options) ? q.options : [];
  if (q.question_type === "mcq") {
    const val = typeof ans.value === "string" ? ans.value.trim() : "";
    if (!val || opts.length < 2) return false;
    const validKeys = new Set(opts.map((o) => String(o.key).trim()));
    if (!validKeys.has(val)) return false;
    for (const o of opts) {
      const txt = cleanMockText(o.text);
      if (/^(?:BY|CY):/i.test(txt)) return false;
    }
  } else if (q.question_type === "multi_correct") {
    const vals = Array.isArray(ans.values) ? ans.values : [];
    if (vals.length === 0 || opts.length < 2) return false;
    const validKeys = new Set(opts.map((o) => String(o.key).trim()));
    if (vals.some((v) => !validKeys.has(String(v).trim()))) return false;
  } else if (q.question_type === "numerical") {
    const num = typeof ans.numeric === "number" ? ans.numeric : Number(ans.numeric);
    if (!Number.isFinite(num)) return false;
  }

  return true;
}

export function sanitizeMockQuestionItem(q: MockQuestionItem): MockQuestionItem {
  return {
    ...q,
    question_latex: cleanMockText(q.question_latex),
    solution_latex: cleanMockText(q.solution_latex),
    hint_latex: cleanMockText(q.hint_latex),
    options: Array.isArray(q.options)
      ? q.options.map((opt) => ({
          ...opt,
          text: cleanMockText(opt.text),
        }))
      : [],
  };
}