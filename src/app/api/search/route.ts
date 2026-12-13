import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { COACHING_INSTITUTES } from "@/config/coaching.config";
import { TOP_MENTORS } from "@/config/mentors.config";
import { MOCK_EXAM_PATTERNS } from "@/config/mock.config";

const STUDY_TOOLS = [
  { title: "NETWORK (Tough Questions Community)", href: "/practice", category: "Study Corner" },
  { title: "Coaching Options (26+ Institutes)", href: "/study-corner/coaching", category: "Study Corner" },
  { title: "Mentors & Guidance (22+ Mentors)", href: "/study-corner/mentors", category: "Study Corner" },
  { title: "Mistake Log", href: "/study-corner/mistake-log", category: "Study Corner" },
  { title: "Complete PCM Syllabus Tracker", href: "/study-corner/syllabus", category: "Study Corner" },
  { title: "Schedule & Time Table Planner", href: "/study-corner/schedule", category: "Study Corner" },
  { title: "Latest Exam Updates (AI Live)", href: "/study-corner/updates", category: "Study Corner" },
  { title: "College, Branch & Rank Predictors", href: "/study-corner/predictors", category: "Study Corner" },
  { title: "Chapter Flashcards", href: "/study-corner/flashcards", category: "Study Corner" },
  { title: "Short Notes", href: "/study-corner/notes", category: "Study Corner" },
  { title: "Best Online Faculty", href: "/study-corner/faculty", category: "Study Corner" },
  { title: "Reference Books", href: "/study-corner/books", category: "Study Corner" },
  { title: "Focus Timer & Stopwatch", href: "/study-corner/timer", category: "Study Corner" },
  { title: "Strike AI Tutor", href: "/strike-ai", category: "AI" },
  { title: "Mock Arena (17 Exams)", href: "/mock", category: "Mocks" },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = (searchParams.get("q") ?? "").trim();

  if (q.length < 2) {
    return NextResponse.json({
      chapters: [],
      topics: [],
      pyqs: [],
      coaching: [],
      mentors: [],
      exams: [],
      tools: [],
    });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const ql = q.toLowerCase();

  const [{ data: chapters }, { data: topics }, { data: pyqs }] = await Promise.all([
    supabase
      .from("chapters")
      .select("id, slug, name, class_level, subjects(slug, name, exams(slug, name))")
      .ilike("name", `%${q}%`)
      .limit(8),
    supabase
      .from("topics")
      .select("id, slug, name, chapters(slug, name, subjects(slug, name, exams(slug, name)))")
      .ilike("name", `%${q}%`)
      .limit(8),
    supabase
      .from("questions")
      .select("id, question_latex, year, shift, chapters(slug, name, subjects(slug, name, exams(slug)))")
      .ilike("question_latex", `%${q}%`)
      .limit(6),
  ]);

  const coaching = COACHING_INSTITUTES.filter(
    (c) =>
      c.name.toLowerCase().includes(ql) ||
      c.keyCities.toLowerCase().includes(ql) ||
      c.ownedBy.toLowerCase().includes(ql)
  )
    .slice(0, 5)
    .map((c) => ({
      id: c.id,
      name: c.name,
      subtitle: `${c.mode} · Est. ${c.established} · ${c.states}`,
      href: "/study-corner/coaching",
    }));

  const mentors = TOP_MENTORS.filter(
    (m) =>
      m.name.toLowerCase().includes(ql) ||
      m.channelName.toLowerCase().includes(ql) ||
      m.category.toLowerCase().includes(ql)
  )
    .slice(0, 5)
    .map((m) => ({
      id: m.id,
      name: m.name,
      subtitle: `${m.channelName} · ${m.category}`,
      href: "/study-corner/mentors",
    }));

  const exams = Object.values(MOCK_EXAM_PATTERNS)
    .filter(
      (ex) =>
        ex.label.toLowerCase().includes(ql) ||
        ex.examSlug.toLowerCase().includes(ql) ||
        ex.conductingBody.toLowerCase().includes(ql)
    )
    .slice(0, 5)
    .map((ex) => ({
      slug: ex.examSlug,
      name: ex.label,
      subtitle: `${ex.conductingBody} · +${ex.positiveMarks}/-${ex.negativeMarks}`,
      href: "/mock",
    }));

  const tools = STUDY_TOOLS.filter((t) => t.title.toLowerCase().includes(ql)).slice(0, 5);

  return NextResponse.json(
    {
      chapters: chapters ?? [],
      topics: topics ?? [],
      pyqs: pyqs ?? [],
      coaching,
      mentors,
      exams,
      tools,
    },
    {
      headers: {
        "Cache-Control": "private, max-age=30, stale-while-revalidate=60",
      },
    }
  );
}