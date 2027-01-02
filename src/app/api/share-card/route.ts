import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { getStoreItem, parseStoreMetadata } from "@/config/store.config";

export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const admin = createAdminClient();
    const weekAgoIso = new Date(Date.now() - 7 * 86_400_000).toISOString();

    const [
      { data: profile },
      { data: stats },
      { data: allProfiles },
      { data: allStats },
      { data: weeklyAttempts },
      { data: authUser },
    ] = await Promise.all([
      admin.from("profiles").select("*").eq("id", user.id).maybeSingle(),
      admin.from("user_stats").select("*").eq("user_id", user.id).maybeSingle(),
      admin
        .from("profiles")
        .select("id, vajra_gems_balance, lifetime_gems, daily_streak")
        .limit(500),
      admin
        .from("user_stats")
        .select("user_id, chapters_mastered, tests_given, total_attempted, total_correct")
        .limit(500),
      admin
        .from("question_attempts")
        .select("is_correct")
        .eq("user_id", user.id)
        .gte("attempted_at", weekAgoIso)
        .limit(1000),
      admin.auth.admin.getUserById(user.id),
    ]);

    const statsMap = new Map<
      string,
      { chapters_mastered: number; tests_given: number; total_attempted: number; total_correct: number }
    >();
    for (const s of allStats ?? []) {
      statsMap.set(s.user_id, {
        chapters_mastered: Number(s.chapters_mastered ?? 0),
        tests_given: Number(s.tests_given ?? 0),
        total_attempted: Number(s.total_attempted ?? 0),
        total_correct: Number(s.total_correct ?? 0),
      });
    }

    const scored = (allProfiles ?? []).map((p) => {
      const st = statsMap.get(p.id) || {
        chapters_mastered: 0,
        tests_given: 0,
        total_attempted: 0,
        total_correct: 0,
      };
      const lifetimeGems = Math.max(Number(p.vajra_gems_balance ?? 0), Number(p.lifetime_gems ?? 0));
      const acc = st.total_attempted > 0 ? Math.round((st.total_correct / st.total_attempted) * 100) : 0;
      const pts =
        lifetimeGems * 2 +
        st.total_correct * 12 +
        Number(p.daily_streak ?? 0) * 30 +
        st.chapters_mastered * 45 +
        st.tests_given * 40 +
        (st.total_attempted >= 5 ? acc * 2 : 0);
      return { id: p.id, pts };
    });

    scored.sort((a, b) => b.pts - a.pts);
    const rankIdx = scored.findIndex((x) => x.id === user.id);
    const globalRank = rankIdx >= 0 ? rankIdx + 1 : scored.length + 1;
    const totalScholars = Math.max(1, scored.length);

    const weekAttempts = weeklyAttempts ?? [];
    const weeklySolved = weekAttempts.length;
    const weeklyCorrect = weekAttempts.filter((a) => a.is_correct).length;
    const totalAttempted = Number(stats?.total_attempted ?? 0);
    const totalCorrect = Number(stats?.total_correct ?? 0);
    const accuracyPct =
      weeklySolved >= 3
        ? Math.round((weeklyCorrect / weeklySolved) * 100)
        : totalAttempted > 0
        ? Math.round((totalCorrect / totalAttempted) * 100)
        : 0;

    const storeState = parseStoreMetadata(authUser?.user?.user_metadata?.vajra_store);
    const titleItem = getStoreItem(storeState.equippedTitle);

    return NextResponse.json({
      name: profile?.full_name || profile?.username || "VAJRA Scholar",
      vajraId: profile?.user_code || "VJR-" + user.id.slice(0, 6).toUpperCase(),
      studentClass: profile?.student_class || "12th",
      coaching: profile?.coaching_institute || "Self-Study",
      gems: Number(profile?.vajra_gems_balance ?? 0),
      streak: Number(profile?.daily_streak ?? 0),
      longestStreak: Number(profile?.longest_streak ?? 0),
      weeklySolved,
      totalSolved: totalAttempted,
      accuracyPct,
      testsGiven: Number(stats?.tests_given ?? 0),
      chaptersMastered: Number(stats?.chapters_mastered ?? 0),
      focusedMinutes: Number(stats?.time_spent_minutes ?? 0),
      globalRank,
      totalScholars,
      rankTitle: titleItem?.badgeText || "",
      equippedAccent: storeState.equippedAccent || "accent_cyan",
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
