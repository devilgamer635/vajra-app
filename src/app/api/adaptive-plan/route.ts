import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const admin = createAdminClient();
    const { data: jeeExam } = await admin.from("exams").select("id").eq("slug", "jee-main").maybeSingle();
    if (!jeeExam) return NextResponse.json({ targets: [] });

    const { data: subjects } = await admin.from("subjects").select("id, slug, name").eq("exam_id", jeeExam.id);
    const subById = new Map((subjects ?? []).map((s) => [s.id, s]));
    const subIds = (subjects ?? []).map((s) => s.id);

    const [{ data: chapters }, { data: attempts }] = await Promise.all([
      admin.from("chapters").select("id, subject_id, slug, name, weightage_percent").in("subject_id", subIds).limit(200),
      admin
        .from("question_attempts")
        .select("question_id, is_correct, time_spent_sec")
        .eq("user_id", user.id)
        .order("attempted_at", { ascending: false })
        .limit(300),
    ]);

    const chapterById = new Map((chapters ?? []).map((c) => [c.id, c]));
    const attemptedQIds = Array.from(new Set((attempts ?? []).map((a) => a.question_id).filter(Boolean)));

    const statsByChapter = new Map<string, { total: number; correct: number; totalSec: number }>();
    if (attemptedQIds.length > 0) {
      const { data: qRows } = await admin.from("questions").select("id, chapter_id").in("id", attemptedQIds.slice(0, 200));
      const chapOfQ = new Map((qRows ?? []).map((q) => [q.id, q.chapter_id]));
      for (const a of attempts ?? []) {
        const cid = chapOfQ.get(a.question_id);
        if (!cid) continue;
        const cur = statsByChapter.get(cid) ?? { total: 0, correct: 0, totalSec: 0 };
        cur.total++;
        if (a.is_correct) cur.correct++;
        cur.totalSec += Number(a.time_spent_sec || 0);
        statsByChapter.set(cid, cur);
      }
    }

    const scored = (chapters ?? []).map((c) => {
      const sub = subById.get(c.subject_id);
      const st = statsByChapter.get(c.id);
      const weight = Number(c.weightage_percent || 3.5);
      let priority = weight * 1.4;
      let reason = `High-Yield JEE Main · ~${weight}% weightage`;
      let accuracyPct: number | null = null;
      let avgSec = 0;

      if (st && st.total > 0) {
        accuracyPct = Math.round((st.correct / st.total) * 100);
        avgSec = Math.round(st.totalSec / st.total);
        const weakness = (100 - accuracyPct) / 100;
        const slowBonus = avgSec > 140 ? 2.5 : 0;
        priority = weight * (1.2 + weakness * 3) + slowBonus;
        if (accuracyPct < 65) reason = `Accuracy ${accuracyPct}% (${st.correct}/${st.total}) · Needs concept repair`;
        else if (avgSec > 140) reason = `Avg ${avgSec}s/Q · Practice timed speed drills`;
        else reason = `Accuracy ${accuracyPct}% · Push to 90%+ mastery`;
      }

      return {
        chapterId: c.id,
        chapterSlug: c.slug,
        chapterName: c.name,
        subjectSlug: sub?.slug || "physics",
        subjectName: sub?.name || "Physics",
        weightage: weight,
        accuracyPct,
        avgSec,
        reason,
        priority,
      };
    });

    scored.sort((a, b) => b.priority - a.priority);
    const picked = [];
    const usedSubs = new Set<string>();
    for (const item of scored) {
      if (picked.length >= 3) break;
      if (!usedSubs.has(item.subjectSlug)) {
        usedSubs.add(item.subjectSlug);
        picked.push(item);
      }
    }
    for (const item of scored) {
      if (picked.length >= 3) break;
      if (!picked.some((p) => p.chapterId === item.chapterId)) picked.push(item);
    }

    return NextResponse.json({
      targets: picked,
      analyzedAttempts: attempts?.length || 0,
      totalChapters: chapterById.size,
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
