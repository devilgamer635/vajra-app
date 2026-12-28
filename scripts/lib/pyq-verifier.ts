// ===== [SECTION: SCRIPTS / lib/pyq-verifier] =====
import { GoogleGenAI } from "@google/genai";

export interface SyllabusChapter {
  slug: string;
  name: string;
  topics?: string[];
}

export interface StoredOptionLike {
  key: string;
  text: string;
  image_url?: string;
}

export interface AuditableQuestion {
  question_number: number;
  chapter_slug: string;
  topic_name: string;
  question_latex: string;
  solution_latex: string;
  difficulty: "easy" | "medium" | "hard";
}

/**
 * Cleans literal "\n" artifacts and normalizes whitespace without breaking LaTeX commands like \nu, \neq, \nabla.
 */
export function sanitizeLatexNewlines(raw: string): string {
  if (!raw) return "";
  return raw
    .replace(/\\n(?![a-zA-Z])/g, "\n")
    .replace(/\\n(?=(?:Given|Now|Therefore|Hence|Potential|Using|Since|Step|From|Let|Thus|So|Here|Where)\b)/g, "\n")
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function normalizeToken(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

/**
 * Step 1: Zero-fallback chapter resolver:
 * 1) Exact slug match
 * 2) Normalized slug/name match
 * 3) Weighted keyword overlap across chapter name + topics
 * Returns null if confidence is too low (NEVER silently dumps into chapter[0]).
 */
export function resolveVerifiedChapterSlug(
  rawSlug: string | undefined,
  rawTopic: string | undefined,
  stem: string,
  solution: string,
  syllabusChapters: SyllabusChapter[]
): { slug: string | null; method: "exact" | "normalized" | "keyword" | "unmatched" } {
  const cleanRaw = String(rawSlug ?? "").trim().toLowerCase();

  // 1. Exact slug match
  const exact = syllabusChapters.find((c) => c.slug.toLowerCase() === cleanRaw);
  if (exact) return { slug: exact.slug, method: "exact" };

  // 2. Normalized slug or chapter name match
  const normRaw = normalizeToken(cleanRaw);
  if (normRaw) {
    const byNorm = syllabusChapters.find(
      (c) => normalizeToken(c.slug) === normRaw || normalizeToken(c.name) === normRaw
    );
    if (byNorm) return { slug: byNorm.slug, method: "normalized" };
  }

  // 3. Weighted keyword scoring (requires strong match >= 5 to avoid cross-subject bleed)
  const haystack = normalizeToken(`${cleanRaw} ${rawTopic ?? ""} ${stem} ${solution}`);
  let bestSlug: string | null = null;
  let bestScore = 0;

  for (const ch of syllabusChapters) {
    let score = 0;
    const chWords = normalizeToken(ch.name)
      .split(" ")
      .filter((w) => w.length >= 4 && !["and", "the", "with", "from", "into", "laws", "basic", "some", "concepts"].includes(w));

    for (const w of chWords) {
      if (haystack.includes(w)) score += 3;
    }

    for (const t of ch.topics ?? []) {
      const tNorm = normalizeToken(t);
      if (tNorm.length >= 5 && haystack.includes(tNorm)) {
        score += 5;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestSlug = ch.slug;
    }
  }

  if (bestSlug && bestScore >= 5) {
    return { slug: bestSlug, method: "keyword" };
  }

  return { slug: null, method: "unmatched" };
}

/**
 * Step 2: Dedicated text-only AI classification audit.
 * Reviews all extracted questions for one subject and fixes chapter_slug, topic_name, and difficulty.
 */
export async function auditSubjectClassification<T extends AuditableQuestion>(
  subjectSlug: string,
  questions: T[],
  syllabusChapters: SyllabusChapter[],
  apiKeys: string[]
): Promise<T[]> {
  if (questions.length === 0 || apiKeys.length === 0) return questions;

  const validSlugs = new Set(syllabusChapters.map((c) => c.slug));
  const chapterList = syllabusChapters
    .map((c) => `- "${c.slug}" (${c.name})`)
    .join("\n");

  const compactItems = questions.map((q) => ({
    q: q.question_number,
    cur_slug: q.chapter_slug,
    stem: q.question_latex.slice(0, 260),
    sol: q.solution_latex.slice(0, 140),
  }));

  const prompt = `You are a strict JEE ${subjectSlug.toUpperCase()} syllabus auditor.
For each question below, verify and assign the SINGLE most accurate:
1. "chapter_slug" — MUST be one of these exact slugs:
${chapterList}
2. "topic_name" — concise 2-5 word subtopic name (e.g., "Wheatstone Bridge", "SN1 vs SN2", "Definite Integration by Parts").
3. "difficulty" — strictly "easy", "medium", or "hard" based on JEE Main standard.

Questions:
${JSON.stringify(compactItems)}

Return ONLY a valid JSON array:
[{"q":1,"chapter_slug":"exact-slug","topic_name":"Concise Topic","difficulty":"medium"}]`;

  const models = ["gemini-2.5-flash-lite", "gemini-2.5-flash"];

  for (let i = 0; i < apiKeys.length; i++) {
    const ai = new GoogleGenAI({ apiKey: apiKeys[i] });
    for (const model of models) {
      try {
        const res = await ai.models.generateContent({
          model,
          contents: prompt,
          config: { temperature: 0, responseMimeType: "application/json" },
        });
        const text = (res.text ?? "").trim();
        const match = text.match(/\[[\s\S]*\]/);
        if (!match) continue;

        const audited = JSON.parse(match[0]) as Array<{
          q: number;
          chapter_slug: string;
          topic_name: string;
          difficulty: string;
        }>;

        const byQ = new Map(audited.map((a) => [Number(a.q), a]));
        let fixedCount = 0;

        for (const item of questions) {
          const upd = byQ.get(Number(item.question_number));
          if (!upd) continue;
          if (upd.chapter_slug && validSlugs.has(upd.chapter_slug) && upd.chapter_slug !== item.chapter_slug) {
            item.chapter_slug = upd.chapter_slug;
            fixedCount++;
          }
          if (upd.topic_name && upd.topic_name.trim().length >= 3) {
            item.topic_name = upd.topic_name.trim();
          }
          if (upd.difficulty === "easy" || upd.difficulty === "medium" || upd.difficulty === "hard") {
            item.difficulty = upd.difficulty;
          }
        }

        console.log(`   [Audit | ${subjectSlug.toUpperCase()}] Verified ${questions.length} Qs (reclassified ${fixedCount} chapter(s))`);
        return questions;
      } catch {
        continue;
      }
    }
  }

  console.log(`   [Audit | ${subjectSlug.toUpperCase()}] Skipped text audit (API busy); keeping Step 1 verified slugs.`);
  return questions;
}

/**
 * Step 3: Cross-verifies MCQ correct_answer against the final numerical value calculated in solution_latex.
 */
export function verifyAnswerAgainstSolution(
  questionType: string,
  parsedAnswer: string,
  options: StoredOptionLike[],
  solutionLatex: string
): { answer: string; corrected: boolean; note?: string } {
  if (questionType === "numerical" || options.length < 2 || !solutionLatex) {
    return { answer: parsedAnswer, corrected: false };
  }

  const tail = solutionLatex.slice(-260);

  const explicitOpt = tail.match(/(?:option|answer|correct\s+option)\s*[:\-]?\s*\(?([A-D])\)?/i);
  if (explicitOpt) {
    const letter = explicitOpt[1].toUpperCase();
    if (letter !== parsedAnswer && options.some((o) => o.key === letter)) {
      return {
        answer: letter,
        corrected: true,
        note: `Auto-fixed answer ${parsedAnswer} -> ${letter} (explicitly stated in solution)`,
      };
    }
  }

  const numMatches = [...tail.matchAll(/(?:=|\\approx|\\simeq)\s*(-?\d+(?:\.\d+)?)/g)];
  if (numMatches.length > 0) {
    const finalNum = Number(numMatches[numMatches.length - 1][1]);
    if (!Number.isNaN(finalNum)) {
      const matchingOpts = options.filter((o) => {
        const cleaned = o.text.replace(/[$\\,\s]/g, "");
        const m = cleaned.match(/^-?\d+(?:\.\d+)?$/);
        return m && Math.abs(Number(m[0]) - finalNum) <= 0.02;
      });
      if (matchingOpts.length === 1 && matchingOpts[0].key !== parsedAnswer) {
        return {
          answer: matchingOpts[0].key,
          corrected: true,
          note: `Auto-fixed answer ${parsedAnswer} -> ${matchingOpts[0].key} (solution value ${finalNum})`,
        };
      }
    }
  }

  return { answer: parsedAnswer, corrected: false };
}
// ===== [END SECTION] =====
