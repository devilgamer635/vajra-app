import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
  { auth: { autoRefreshToken: false, persistSession: false } }
);

async function main() {
  const { data: subjects, error: subErr } = await supabase
    .from("subjects")
    .select("id, slug");
  if (subErr) throw subErr;

  const subSlugById = new Map<string, string>(
    (subjects ?? []).map((s) => [s.id, s.slug])
  );

  const allRows: { year: number; shift: string | null; subject_id: string }[] = [];
  let from = 0;

  while (true) {
    const { data, error } = await supabase
      .from("questions")
      .select("year, shift, subject_id")
      .range(from, from + 999);
    if (error) throw error;
    if (!data || data.length === 0) break;
    allRows.push(...data);
    from += 1000;
  }

  const map = new Map<
    string,
    { Year: number; Shift: string; P: number; C: number; M: number; Have: number }
  >();

  for (const r of allRows) {
    const year = Number(r.year);
    const shift = r.shift || "General";
    const key = `${year}|${shift}`;
    const entry = map.get(key) ?? {
      Year: year,
      Shift: shift,
      P: 0,
      C: 0,
      M: 0,
      Have: 0,
    };

    const slug = subSlugById.get(r.subject_id);
    if (slug === "physics") entry.P++;
    else if (slug === "chemistry") entry.C++;
    else if (slug === "mathematics") entry.M++;
    entry.Have++;

    map.set(key, entry);
  }

  const rows = Array.from(map.values())
    .sort((a, b) => b.Year - a.Year || a.Shift.localeCompare(b.Shift))
    .map((r) => {
      const Target = r.Year <= 2024 ? 90 : 75;
      return {
        ...r,
        Target,
        Missing: Math.max(0, Target - r.Have),
      };
    });

  console.table(rows);
  console.log(
    `Total shifts: ${rows.length} | Total questions: ${allRows.length} | Shifts with Missing > 0: ${rows.filter((r) => r.Missing > 0).length}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});