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

export function normalizeCanonicalStem(latex: string | null | undefined): string {
  return cleanMockText(latex)
    .toLowerCase()
    .replace(/\\text\{([^}]*)\}/g, "$1")
    .replace(/[$\\{}^_]/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .slice(0, 180);
}

export function isValidMockQuestion(q: {
  question_type?: string;
  question_latex?: string | null;
  options?: MockOptionItem[] | null;
  correct_answer?: MockQuestionItem["correct_answer"] | null;
  solution_latex?: string | null;
}): boolean {
  const stem = cleanMockText(q.question_latex);
  if (stem.length < 16) return false;
  if (/undefined|\[object Object\]|\bnull\b|\bInfinity\b/i.test(stem) || /\bNaN\b/.test(stem)) {
    return false;
  }

  // Reject leaked multi-question blocks or broken OCR equations
  if (/(?:^|\s)\d{1,3}\.\s+["']?[A-Z]["']?\s+is\s+an\s+oxoanion/i.test(stem)) return false;
  if (/value\s+of\s+is\s+equal\s+to/i.test(stem)) return false;
  if (/lim[?2]-0\s+log/i.test(stem)) return false;

  // Validate solution quality ? reject empty, self-doubting, or broken solutions
  const sol = cleanMockText(q.solution_latex);
  if (sol.length < 10) return false;
  if (/undefined|\[object Object\]|\bInfinity\b/i.test(sol) || /\bNaN\b/.test(sol)) return false;
  if (
    /\b(?:let's compute carefully|re-verify|wait,\s*let's|let's check|let's recheck|depending on terminals|calculate carefully|check values|calculated based on|is likely an|might be wrong)\b/i.test(
      sol
    )
  ) {
    return false;
  }

  // Validate answer key against options / type
  const ans = q.correct_answer as Record<string, unknown> | null | undefined;
  if (!ans || typeof ans !== "object") return false;

  const opts = Array.isArray(q.options) ? q.options : [];
  if (q.question_type === "mcq") {
    const val = typeof ans.value === "string" ? ans.value.trim().toUpperCase() : "";
    if (!val || opts.length < 4) return false;
    const validKeys = new Set(opts.map((o) => String(o.key).trim().toUpperCase()));
    if (!validKeys.has(val)) return false;

    const seenOptionTexts = new Set<string>();
    for (const o of opts) {
      const txt = cleanMockText(o.text);
      if (!txt || /^(?:BY|CY):/i.test(txt) || /\bNaN\b|undefined|Infinity/i.test(txt)) {
        return false;
      }
      const normOpt = txt.toLowerCase().replace(/\s+/g, "");
      if (seenOptionTexts.has(normOpt)) return false; // Reject duplicate options
      seenOptionTexts.add(normOpt);
    }
  } else if (q.question_type === "multi_correct") {
    const vals = Array.isArray(ans.values) ? ans.values : [];
    if (vals.length === 0 || opts.length < 2) return false;
    const validKeys = new Set(opts.map((o) => String(o.key).trim().toUpperCase()));
    if (vals.some((v) => !validKeys.has(String(v).trim().toUpperCase()))) return false;
  } else if (q.question_type === "numerical") {
    const raw = "numeric" in ans && ans.numeric !== undefined && ans.numeric !== null && ans.numeric !== ""
      ? ans.numeric
      : ans.value;
    const num = typeof raw === "number" ? raw : Number(String(raw ?? "").trim());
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
