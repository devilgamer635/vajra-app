import path from "path";
import dotenv from "dotenv";
import { createClient } from "@supabase/supabase-js";

dotenv.config({ path: path.join(process.cwd(), ".env.local") });

const rawArgs = process.argv.slice(2);
const examArg = rawArgs.find((a) => a.startsWith("--exam="))?.split("=")[1]?.toLowerCase() || "";
const clearAll = rawArgs.includes("--all");
const confirmed = rawArgs.includes("--confirm");

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) {
    console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
    process.exit(1);
  }

  const sb = createClient(url, key, { auth: { persistSession: false } });
  const { data: exams } = await sb.from("exams").select("id, slug, name").order("sort_order");

  console.log("\n=== VAJRA QUESTIONS DATABASE STATUS ===");
  let total = 0;
  for (const ex of exams || []) {
    const { count } = await sb
      .from("questions")
      .select("id", { count: "exact", head: true })
      .eq("exam_id", ex.id);
    const c = count || 0;
    total += c;
    console.log("  " + ex.slug.padEnd(15) + ": " + c + " questions");
  }
  console.log("  TOTAL          : " + total + " questions");

  if (!confirmed) {
    console.log("\nPREVIEW ONLY (nothing deleted).");
    console.log("To wipe one exam cleanly:  npm run db:clear-pyq -- --exam=jee-main --confirm");
    console.log("To wipe ALL exams cleanly: npm run db:clear-pyq -- --all --confirm");
    console.log("(Profiles, Diamonds, Short Notes, Flashcards, Mind Maps & Syllabus are NEVER touched.)");
    return;
  }

  if (clearAll) {
    const { error } = await sb
      .from("questions")
      .delete()
      .neq("id", "00000000-0000-0000-0000-000000000000");
    if (error) throw error;
    console.log("\nCLEARED ALL questions across all exams. Clean slate ready!");
    return;
  }

  if (!examArg) {
    console.error("Specify --exam=<slug> (e.g. --exam=jee-main) or --all with --confirm.");
    process.exit(1);
  }

  const target = (exams || []).find((e) => e.slug.toLowerCase() === examArg);
  if (!target) {
    console.error('Exam slug "' + examArg + '" not found.');
    process.exit(1);
  }

  const { error } = await sb.from("questions").delete().eq("exam_id", target.id);
  if (error) throw error;
  console.log("\nCLEARED all questions for [" + target.slug + "]. Clean slate ready!");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
