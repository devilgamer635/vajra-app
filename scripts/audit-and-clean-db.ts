import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
import { createClient } from "@supabase/supabase-js";

const sb = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { autoRefreshToken: false, persistSession: false } }
);

const applyFixes = process.argv.includes("--apply");

async function main() {
  const { data: sample, error: sampleErr } = await sb.from("questions").select("*").limit(1);
  if (sampleErr) throw sampleErr;
  if (!sample || sample.length === 0) {
    console.log("No rows in questions table.");
    return;
  }

  const cols = Object.keys(sample[0]);
  const qCol = cols.find((c) => ["question_latex", "question_text", "question"].includes(c));
  const sCol = cols.find((c) => ["solution_latex", "solution_text", "solution", "explanation"].includes(c));
  const ansCol = cols.find((c) => ["correct_option", "correct_answer", "answer"].includes(c));

  console.log("Detected columns:", { qCol, sCol, ansCol });
  if (!qCol) throw new Error(`Could not find question column in: ${cols.join(", ")}`);

  const selectCols = ["id", qCol, sCol, ansCol, "question_type", "year", "shift", "chapter_id"]
    .filter((c): c is string => Boolean(c && cols.includes(c)))
    .join(", ");

  const rows: any[] = [];
  let from = 0;
  while (true) {
    const { data, error } = await sb.from("questions").select(selectCols).range(from, from + 999);
    if (error) throw error;
    if (!data || data.length === 0) break;
    rows.push(...data);
    from += 1000;
  }

  const skippedIds: string[] = [];
  const dupeIds: string[] = [];
  const seen = new Map<string, string>();
  const keyFixUpdates: { id: string; value: string }[] = [];
  const textCleanUpdates: { id: string; qVal?: string; sVal?: string }[] = [];

  for (const r of rows) {
    const q = String(r[qCol] || "").trim();
    const s = sCol ? String(r[sCol] || "").trim() : "";

    // 1. Corrupted AI-skipped placeholder rows
    if (/skipping per instructions|this question is from .* not /i.test(q)) {
      skippedIds.push(r.id);
      continue;
    }

    // 2. Exact duplicates (normalized question text + year + shift)
    const norm = q.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 120);
    const key = `${r.year ?? ""}::${String(r.shift || "").toLowerCase().trim()}::${norm}`;
    if (norm.length > 20 && seen.has(key)) {
      dupeIds.push(r.id);
      continue;
    }
    seen.set(key, r.id);

    // 3. Clean \textunderscore and AI scratchpad phrases
    const cleanQ = q.replace(/(?:\\textunderscore\s*){2,}/g, "______").replace(/\\textunderscore/g, "_");
    const cleanS = s
      .replace(/(?:\\textunderscore\s*){2,}/g, "______")
      .replace(/\\textunderscore/g, "_")
      .replace(/\s*Wait,\s*let'?s\s+(?:recalculate|recompute|check)[\s\S]*$/i, "")
      .trim();

    if (cleanQ !== q || (sCol && cleanS !== s)) {
      textCleanUpdates.push({ id: r.id, qVal: cleanQ, sVal: cleanS });
    }

    // 4. Detect MCQ answer-key mismatches where solution explicitly states final option
    if (ansCol && s) {
      const curAns = String(r[ansCol] || "").trim().toUpperCase();
      const optMatch = s.match(/(?:option|answer|correct(?:\s+option|\s+answer)?)\s*(?:is|:)?\s*\(?([A-D])\)?(?:\s*\([^)\n]{1,30}\))?\.?\s*$/i);
      if (optMatch && /^[A-D]$/.test(curAns) && optMatch[1].toUpperCase() !== curAns) {
        keyFixUpdates.push({ id: r.id, value: optMatch[1].toUpperCase() });
      }
    }
  }

  console.log({
    mode: applyFixes ? "APPLY" : "DRY-RUN",
    totalRows: rows.length,
    skippedPlaceholderRows: skippedIds.length,
    exactDuplicateRows: dupeIds.length,
    textAndScratchpadCleanups: textCleanUpdates.length,
    answerKeyMismatches: keyFixUpdates.length,
  });

  if (!applyFixes) {
    console.log("Dry-run complete. Re-run with --apply to execute changes.");
    return;
  }

  const toDelete = [...skippedIds, ...dupeIds];
  for (let i = 0; i < toDelete.length; i += 100) {
    const batch = toDelete.slice(i, i + 100);
    const { error } = await sb.from("questions").delete().in("id", batch);
    if (error) console.error("Delete batch error:", error.message);
  }

  for (const u of textCleanUpdates) {
    const payload: Record<string, string> = { [qCol]: u.qVal! };
    if (sCol && u.sVal !== undefined) payload[sCol] = u.sVal;
    const { error } = await sb.from("questions").update(payload).eq("id", u.id);
    if (error) console.error("Text clean error:", error.message);
  }

  if (ansCol) {
    for (const k of keyFixUpdates) {
      const { error } = await sb.from("questions").update({ [ansCol]: k.value }).eq("id", k.id);
      if (error) console.error("Key fix error:", error.message);
    }
  }

  console.log("Batch 1 DB cleanup applied successfully.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

