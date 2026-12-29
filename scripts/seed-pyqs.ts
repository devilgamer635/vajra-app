import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config();
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const fileArg = process.argv[2] || "data/pyq_sample.json";
const raw = JSON.parse(fs.readFileSync(path.resolve(process.cwd(), fileArg), "utf8"));
const supabase = createClient(url, key, { auth: { persistSession: false } });

async function run() {
  const { data: chapters } = await supabase.from("chapters").select("id, name");
  const chapterMap = new Map((chapters ?? []).map((c: { id: string; name: string }) => [c.name.toLowerCase(), c.id]));

  const payload = raw.map((q: Record<string, unknown>) => {
    const row: Record<string, unknown> = { ...q };
    if (!row.chapter_id && typeof row.chapter_name === "string") {
      const matched = chapterMap.get(row.chapter_name.toLowerCase());
      if (matched) row.chapter_id = matched;
      delete row.chapter_name;
    }
    return row;
  });

  const { error } = await supabase.from("questions").insert(payload);
  if (error) { console.error("Insert failed:", error.message); process.exit(1); }
  console.log(`Inserted ${payload.length} PYQs.`);
}
run();