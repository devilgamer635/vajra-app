import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { autoRefreshToken: false, persistSession: false } }
);

async function main() {
  const { data: subjects } = await supabase.from("subjects").select("id, name");
  const { data: chapters } = await supabase.from("chapters").select("id, name, subject_id");
  const subMap = new Map((subjects ?? []).map((s) => [s.id, s.name]));
  const chMap = new Map((chapters ?? []).map((c) => [c.id, { name: c.name, sub: subMap.get(c.subject_id) ?? "Unknown" }]));

  const counts = new Map<string, number>();
  let total = 0, badNewlines = 0, missingSol = 0, from = 0;

  while (true) {
    const { data, error } = await supabase
      .from("questions")
      .select("chapter_id, solution_latex")
      .range(from, from + 999);
    if (error) throw error;
    if (!data || data.length === 0) break;
    for (const q of data) {
      total++;
      const ch = chMap.get(q.chapter_id);
      const key = `${ch?.sub ?? "?"} :: ${ch?.name ?? "UNKNOWN"}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
      if (!q.solution_latex || q.solution_latex.trim().length < 15) missingSol++;
      if (q.solution_latex && /\\n(?![a-zA-Z])/.test(q.solution_latex)) badNewlines++;
    }
    from += 1000;
  }

  console.log(`\nTotal Questions in DB : ${total}`);
  console.log(`Missing Solutions     : ${missingSol}`);
  console.log(`Raw \\n Glitches       : ${badNewlines}\n`);
  console.log("Top 12 Chapters by Question Count (look for bloated chapter[0] buckets):");
  [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .forEach(([k, v]) => console.log(`  ${String(v).padStart(4)} | ${k}`));
}
main();
