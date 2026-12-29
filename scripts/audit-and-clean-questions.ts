import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config();
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const applyMode = process.argv.includes("--apply");
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(url, key, { auth: { persistSession: false } });

interface OptionItem {
  key: string;
  text?: string;
  image_url?: string | null;
}

interface QuestionRow {
  id: string;
  chapter_id?: string | null;
  question_type?: string | null;
  question_latex?: string | null;
  options?: OptionItem[] | null;
  correct_answer?: Record<string, unknown> | null;
  solution_latex?: string | null;
  hint_latex?: string | null;
}

function cleanSafeText(input: string): string {
  return input
    .replace(/\bL{3,}(?=\s|[.,;:!?)%$\u03bc\u03a9\u00b0]|(?:m\/s|cm|mm|km|kg|Hz|eV|MeV)\b|$)/g, "______")
    .replace(/\\text\{\s*[_\u2014\u2013\s-]*_{2,}[_\u2014\u2013\s-]*\s*\}/g, "______")
    .replace(/\\(?:dots|ldots)\s*\\text\{([^}]*)\}/g, "______ $1");
}

function normalizeStem(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().slice(0, 140);
}

async function run() {
  const pageSize = 500;
  let from = 0;
  const rows: QuestionRow[] = [];

  while (true) {
    const { data, error } = await supabase
      .from("questions")
      .select("id, chapter_id, question_type, question_latex, options, correct_answer, solution_latex, hint_latex")
      .range(from, from + pageSize - 1);

    if (error) {
      console.error(`Fetch failed at offset ${from}:`, error.message);
      process.exit(1);
    }
    if (!data || data.length === 0) break;
    rows.push(...(data as QuestionRow[]));
    console.log(`Scanned ${rows.length} questions...`);
    if (data.length < pageSize) break;
    from += pageSize;
  }

  const buckets: Record<string, { id: string; reason: string; preview: string }[]> = {
    text_cleanable: [],
    leaked_or_corrupt_stem: [],
    hedging_solution: [],
    invalid_key_or_options: [],
    possible_key_solution_mismatch: [],
    duplicate_stem: [],
  };

  const stemSeen = new Map<string, string>();
  const textFixes: { id: string; patch: Record<string, unknown> }[] = [];

  for (const q of rows) {
    const stem = String(q.question_latex ?? "");
    const sol = String(q.solution_latex ?? "");
    const hint = String(q.hint_latex ?? "");
    const opts = Array.isArray(q.options) ? q.options : [];
    const ans = q.correct_answer && typeof q.correct_answer === "object" ? q.correct_answer : null;
    const preview = stem.replace(/\s+/g, " ").slice(0, 100);

    // 1. Safe auto-cleanable OCR blanks / raw LaTeX
    const cleanedStem = cleanSafeText(stem);
    const cleanedSol = cleanSafeText(sol);
    const cleanedHint = cleanSafeText(hint);
    let optsChanged = false;
    const cleanedOpts = opts.map((o) => {
      const orig = String(o.text ?? "");
      const fixed = cleanSafeText(orig);
      if (fixed !== orig) optsChanged = true;
      return { ...o, text: fixed };
    });

    if (cleanedStem !== stem || cleanedSol !== sol || cleanedHint !== hint || optsChanged) {
      buckets.text_cleanable.push({ id: q.id, reason: "LLLL/raw blank placeholder", preview });
      const patch: Record<string, unknown> = {};
      if (cleanedStem !== stem) patch.question_latex = cleanedStem;
      if (cleanedSol !== sol) patch.solution_latex = cleanedSol;
      if (cleanedHint !== hint) patch.hint_latex = cleanedHint;
      if (optsChanged) patch.options = cleanedOpts;
      textFixes.push({ id: q.id, patch });
    }

    // 2. Corrupted or leaked multi-question stem
    if (
      stem.trim().length < 14 ||
      /undefined|\[object Object\]|NaN/i.test(stem) ||
      /(?:^|\s)\d{1,3}\.\s+["']?[A-Z]["']?\s+is\s+an\s+oxoanion/i.test(stem) ||
      /value\s+of\s+is\s+equal\s+to/i.test(stem) ||
      /lim[₂2]-0\s+log/i.test(stem)
    ) {
      buckets.leaked_or_corrupt_stem.push({ id: q.id, reason: "truncated/leaked/OCR-broken stem", preview });
    }

    // 3. Hedging / AI thinking leaks inside solutions
    if (/\b(?:let's compute carefully|re-verify|wait,\s*let's|depending on terminals|calculate carefully)\b/i.test(sol)) {
      buckets.hedging_solution.push({
        id: q.id,
        reason: "hedging/self-doubt phrase in solution",
        preview: sol.replace(/\s+/g, " ").slice(0, 120),
      });
    }

    // 4. Key / option structural validation
    let keyInvalid = false;
    if (!ans) {
      keyInvalid = true;
      buckets.invalid_key_or_options.push({ id: q.id, reason: "missing correct_answer", preview });
    } else if (q.question_type === "mcq") {
      const val = typeof ans.value === "string" ? ans.value.trim().toUpperCase() : "";
      const keys = new Set(opts.map((o) => String(o.key ?? "").trim().toUpperCase()));
      if (!val || opts.length < 2 || !keys.has(val)) {
        keyInvalid = true;
        buckets.invalid_key_or_options.push({ id: q.id, reason: `MCQ key '${val}' not in options`, preview });
      }
      if (opts.some((o) => /^(?:BY|CY):/i.test(String(o.text ?? "").trim()) || (!String(o.text ?? "").trim() && !o.image_url))) {
        buckets.invalid_key_or_options.push({ id: q.id, reason: "malformed or empty option", preview });
      }
    } else if (q.question_type === "multi_correct") {
      const vals = Array.isArray(ans.values) ? ans.values.map((v) => String(v).trim().toUpperCase()) : [];
      const keys = new Set(opts.map((o) => String(o.key ?? "").trim().toUpperCase()));
      if (vals.length === 0 || opts.length < 2 || vals.some((v) => !keys.has(v))) {
        keyInvalid = true;
        buckets.invalid_key_or_options.push({ id: q.id, reason: "multi_correct key mismatch", preview });
      }
    } else if (q.question_type === "numerical") {
      const num = ans.numeric === null || ans.numeric === undefined || ans.numeric === "" ? NaN : Number(ans.numeric);
      if (!Number.isFinite(num)) {
        keyInvalid = true;
        buckets.invalid_key_or_options.push({ id: q.id, reason: "non-finite numerical key", preview });
      }
    }

    // 5. Heuristic mismatch check (solution explicitly claims a different option letter)
    if (!keyInvalid && ans && q.question_type === "mcq" && typeof ans.value === "string") {
      const keyLetter = ans.value.trim().toUpperCase();
      const tail = sol.slice(-260);
      const match = tail.match(/(?:correct\s+(?:answer|option)|answer)\s*(?:is|:)\s*\(?([A-D])\)?(?![a-zA-Z])/i);
      if (match && match[1].toUpperCase() !== keyLetter) {
        buckets.possible_key_solution_mismatch.push({
          id: q.id,
          reason: `key=${keyLetter}, solution tail says ${match[1].toUpperCase()}`,
          preview,
        });
      }
    }

    // 6. Duplicate normalized stem detection
    const norm = normalizeStem(stem);
    if (norm.length >= 40) {
      if (stemSeen.has(norm)) {
        buckets.duplicate_stem.push({ id: q.id, reason: `duplicate of ${stemSeen.get(norm)}`, preview });
      } else {
        stemSeen.set(norm, q.id);
      }
    }
  }

  console.log("\n=== QUESTION BANK AUDIT SUMMARY ===");
  console.log(`Total scanned: ${rows.length}`);
  for (const [k, list] of Object.entries(buckets)) {
    console.log(`  ${k}: ${list.length}`);
  }

  const reportPath = path.resolve(process.cwd(), "data/question-audit-report.json");
  fs.writeFileSync(reportPath, JSON.stringify({ total: rows.length, counts: Object.fromEntries(Object.entries(buckets).map(([k, v]) => [k, v.length])), buckets }, null, 2));
  console.log(`Saved full report to ${reportPath}`);

  if (applyMode && textFixes.length > 0) {
    console.log(`Applying ${textFixes.length} safe text cleanups...`);
    let updated = 0;
    for (const fix of textFixes) {
      const { error } = await supabase.from("questions").update(fix.patch).eq("id", fix.id);
      if (error) console.error(`Update failed for ${fix.id}: ${error.message}`);
      else updated++;
    }
    console.log(`Updated ${updated} / ${textFixes.length} rows.`);
  } else if (textFixes.length > 0) {
    console.log("Dry-run only. Re-run with --apply to fix safe LLLL/blank text corruptions in Supabase.");
  }
}

run();