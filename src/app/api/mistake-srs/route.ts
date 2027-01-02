import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const admin = createAdminClient();
    const [{ data: attempts }, { data: strikeNotes }] = await Promise.all([
      admin
        .from("question_attempts")
        .select("id, question_id, selected_answer, is_correct, time_spent_sec, attempted_at")
        .eq("user_id", user.id)
        .order("attempted_at", { ascending: false })
        .limit(200),
      admin
        .from("vajra_chat_messages")
        .select("id, text, created_at")
        .eq("channel_id", `__meta_strike_mistakes_${user.id}`)
        .order("created_at", { ascending: false })
        .limit(40),
    ]);

    const candidates = (attempts ?? []).filter(
      (a) => !a.is_correct || Number(a.time_spent_sec || 0) >= 180
    );
    const qIds = Array.from(new Set(candidates.map((a) => a.question_id).filter(Boolean)));

    const { data: qRows } =
      qIds.length > 0
        ? await admin
            .from("questions")
            .select("id, question_latex, correct_answer, solution_latex, year, shift, difficulty, chapters(name, slug), subjects(name, slug)")
            .in("id", qIds.slice(0, 60))
        : { data: [] };

    const qById = new Map((qRows ?? []).map((q) => [q.id, q]));
    const seen = new Set<string>();
    const items = [];

    for (const att of candidates) {
      if (seen.has(att.question_id)) continue;
      const q = qById.get(att.question_id) as {
        id: string;
        question_latex: string | null;
        correct_answer: { value?: string; numeric?: number } | null;
        solution_latex: string | null;
        year: number | null;
        shift: string | null;
        chapters?: { name?: string; slug?: string } | { name?: string; slug?: string }[] | null;
        subjects?: { name?: string; slug?: string } | { name?: string; slug?: string }[] | null;
      } | undefined;
      if (!q) continue;
      seen.add(att.question_id);

      const chap = Array.isArray(q.chapters) ? q.chapters[0] : q.chapters;
      const sub = Array.isArray(q.subjects) ? q.subjects[0] : q.subjects;
      const ans =
        q.correct_answer?.value ??
        (typeof q.correct_answer?.numeric === "number" ? String(q.correct_answer.numeric) : "See solution");

      items.push({
        questionId: q.id,
        subjectName: sub?.name || "PCM",
        subjectSlug: sub?.slug || "physics",
        chapterName: chap?.name || "JEE Concept",
        chapterSlug: chap?.slug || "",
        questionPreview: String(q.question_latex || "").slice(0, 240),
        correctAnswer: ans,
        solutionPreview: String(q.solution_latex || "").slice(0, 360),
        reasonTag: !att.is_correct ? "conceptual" : "overtime",
        timeSpentSec: Number(att.time_spent_sec || 0),
        attemptedAt: att.attempted_at,
        shift: q.shift || (q.year ? String(q.year) : "PYQ"),
      });
    }

    // Append saved Strike AI Studio 2.0 Revision Notes
    for (const row of strikeNotes ?? []) {
      try {
        const parsed = JSON.parse(String(row.text || "{}")) as {
          title?: string;
          subject?: string;
          content?: string;
          savedAt?: string;
        };
        const subRaw = String(parsed.subject || "all").toLowerCase();
        const subName =
          subRaw === "physics" ? "Physics" :
          subRaw === "chemistry" ? "Chemistry" :
          subRaw === "mathematics" ? "Mathematics" : "Strike AI";
        items.push({
          questionId: `strike_note_${row.id}`,
          subjectName: subName,
          subjectSlug: subRaw,
          chapterName: "Strike AI Saved Note",
          chapterSlug: "",
          questionPreview: String(parsed.title || "Saved PCM Doubt"),
          correctAnswer: "Strike AI Note",
          solutionPreview: String(parsed.content || "").slice(0, 900),
          reasonTag: "conceptual",
          timeSpentSec: 0,
          attemptedAt: String(parsed.savedAt || row.created_at || new Date().toISOString()),
          shift: "Strike AI 2.0",
        });
      } catch {}
    }

    return NextResponse.json({ items });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
