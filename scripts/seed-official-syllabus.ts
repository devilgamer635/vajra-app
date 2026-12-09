// ===== [SECTION: SCRIPTS / seed-official-syllabus] =====
import { createRequire } from "module";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { createClient } from "@supabase/supabase-js";
import { FULL_SYLLABUS, type SubjectSlug } from "../src/config/syllabus.config";

const require = createRequire(import.meta.url);
const WebSocket = require("ws");
(globalThis as Record<string, unknown>).WebSocket = WebSocket;

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const EXAMS_LIST = [
  {
    slug: "jee-main",
    name: "JEE Main",
    shortName: "JEE Main",
    startedYear: 2002,
    description: "NTA Joint Entrance Examination (Main) for NITs, IIITs & GFTIs.",
    sortOrder: 1,
  },
  {
    slug: "jee-advanced",
    name: "JEE Advanced",
    shortName: "JEE Adv",
    startedYear: 1978,
    description: "Joint Entrance Examination (Advanced) for admission to the IITs.",
    sortOrder: 2,
  },
  {
    slug: "bitsat",
    name: "BITSAT",
    shortName: "BITSAT",
    startedYear: 2005,
    description: "Birla Institute of Technology & Science Admission Test.",
    sortOrder: 3,
  },
  {
    slug: "tg-eapcet",
    name: "TG EAPCET",
    shortName: "TG EAPCET",
    startedYear: 1984,
    description: "Telangana Engineering, Agriculture & Pharmacy Common Entrance Test.",
    sortOrder: 4,
  },
  {
    slug: "mht-cet",
    name: "MHT CET",
    shortName: "MHT CET",
    startedYear: 1999,
    description: "Maharashtra Common Entrance Test for Engineering & Technology.",
    sortOrder: 5,
  },
  {
    slug: "viteee",
    name: "VITEEE",
    shortName: "VITEEE",
    startedYear: 2007,
    description: "VIT Engineering Entrance Examination.",
    sortOrder: 6,
  },
];

const SUBJECTS_LIST: { slug: SubjectSlug; name: string; sortOrder: number }[] = [
  { slug: "physics", name: "Physics", sortOrder: 1 },
  { slug: "chemistry", name: "Chemistry", sortOrder: 2 },
  { slug: "mathematics", name: "Mathematics", sortOrder: 3 },
];

function slugifyTopic(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

async function seedOfficialSyllabus() {
  console.log("1/3 Cleaning synthetic questions and old partial chapters...");

  const { data: existingExams } = await supabase.from("exams").select("id, slug");
  for (const ex of existingExams ?? []) {
    const { error: delQErr } = await supabase.from("questions").delete().eq("exam_id", ex.id);
    if (delQErr) {
      throw new Error(`Failed clearing old questions for ${ex.slug}: ${delQErr.message}`);
    }
  }

  const { data: existingSubjects } = await supabase.from("subjects").select("id");
  for (const sub of existingSubjects ?? []) {
    const { error: delChErr } = await supabase.from("chapters").delete().eq("subject_id", sub.id);
    if (delChErr) {
      throw new Error(`Failed clearing old chapters: ${delChErr.message}`);
    }
  }

  console.log("2/3 Upserting all 6 exams, 18 subjects, and 522 official chapters...");

  let totalChaptersSeeded = 0;
  let totalTopicsSeeded = 0;

  for (const ex of EXAMS_LIST) {
    const { data: examRow, error: examErr } = await supabase
      .from("exams")
      .upsert(
        {
          slug: ex.slug,
          name: ex.name,
          short_name: ex.shortName,
          started_year: ex.startedYear,
          description: ex.description,
          is_active: true,
          sort_order: ex.sortOrder,
        },
        { onConflict: "slug" }
      )
      .select("id")
      .single();

    if (examErr || !examRow) {
      throw new Error(`Failed exam ${ex.slug}: ${examErr?.message}`);
    }

    for (const sub of SUBJECTS_LIST) {
      const { data: subRow, error: subErr } = await supabase
        .from("subjects")
        .upsert(
          {
            exam_id: examRow.id,
            slug: sub.slug,
            name: sub.name,
            sort_order: sub.sortOrder,
          },
          { onConflict: "exam_id,slug" }
        )
        .select("id")
        .single();

      if (subErr || !subRow) {
        throw new Error(`Failed subject ${ex.slug}/${sub.slug}: ${subErr?.message}`);
      }

      const syllabusChapters = FULL_SYLLABUS[sub.slug];
      const chapterPayload = syllabusChapters.map((ch) => ({
        subject_id: subRow.id,
        slug: ch.slug,
        name: ch.name,
        class_level: ch.class_level,
        weightage_pct: ch.weightage_pct,
        sort_order: ch.sort_order,
      }));

      const { data: insertedChapters, error: chErr } = await supabase
        .from("chapters")
        .upsert(chapterPayload, { onConflict: "subject_id,slug" })
        .select("id, slug");

      if (chErr || !insertedChapters) {
        throw new Error(`Failed chapters for ${ex.slug}/${sub.slug}: ${chErr?.message}`);
      }

      totalChaptersSeeded += insertedChapters.length;

      const chapterIdBySlug = new Map<string, string>(
        insertedChapters.map((row) => [row.slug, row.id])
      );

      const topicPayload: { chapter_id: string; slug: string; name: string }[] = [];
      for (const ch of syllabusChapters) {
        const chapterId = chapterIdBySlug.get(ch.slug);
        if (!chapterId) continue;
        for (const topicName of ch.topics) {
          topicPayload.push({
            chapter_id: chapterId,
            slug: slugifyTopic(topicName),
            name: topicName,
          });
        }
      }

      if (topicPayload.length > 0) {
        const { error: tpErr } = await supabase
          .from("topics")
          .upsert(topicPayload, { onConflict: "chapter_id,slug" });

        if (tpErr) {
          throw new Error(`Failed topics for ${ex.slug}/${sub.slug}: ${tpErr.message}`);
        }
        totalTopicsSeeded += topicPayload.length;
      }
    }

    console.log(`   Seeded ${ex.name}: 87 chapters across Physics, Chemistry & Mathematics`);
  }

  console.log(
    `3/3 Complete: ${totalChaptersSeeded} official chapters and ${totalTopicsSeeded} topics ready in Supabase.`
  );
}

seedOfficialSyllabus().catch((err) => {
  console.error("Syllabus seed failed:", err);
  process.exit(1);
});
// ===== [END SECTION] =====