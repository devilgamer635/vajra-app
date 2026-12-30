require("dotenv").config({ path: ".env.local" });
const fs = require("fs");
const path = require("path");
const { createClient } = require("@supabase/supabase-js");

(async () => {
  const sb = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  const { data, error } = await sb
    .from("study_chapters")
    .select("slug, title, subject, class_level, chapter_number")
    .order("subject", { ascending: true })
    .order("class_level", { ascending: true })
    .order("chapter_number", { ascending: true });

  if (error) {
    console.error("Failed to export study_chapters:", error.message);
    process.exit(1);
  }
  const outPath = path.join(process.cwd(), "scripts", "pyq-machine", "master_syllabus.json");
  fs.writeFileSync(outPath, JSON.stringify(data || [], null, 2), "utf8");
  console.log(`Exported ${(data || []).length} master syllabus chapters to ${outPath}`);
})();