import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { parseStoreMetadata } from "@/config/store.config";

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  username: string;
  vajraId: string;
  studentClass: string;
  coaching: string;
  avatar: string;
  gems: number;
  lifetimeGems: number;
  streakDays: number;
  longestStreak: number;
  totalAttempted: number;
  totalCorrect: number;
  accuracyPct: number;
  chaptersMastered: number;
  testsGiven: number;
  points: number;
  tier: string;
  equippedFrame: string;
  equippedTitle: string;
  isMe: boolean;
}

function tierFromPoints(pts: number): string {
  if (pts >= 4000) return "Vajra Elite";
  if (pts >= 2200) return "Diamond";
  if (pts >= 1200) return "Platinum";
  if (pts >= 600) return "Gold";
  if (pts >= 250) return "Silver";
  return "Bronze";
}

export async function GET() {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const admin = createAdminClient();
    const [profilesRes, statsRes, authRes] = await Promise.all([
      admin
        .from("profiles")
        .select(
          "id, user_code, full_name, username, coaching_institute, student_class, vajra_gems_balance, lifetime_gems, daily_streak, longest_streak, last_active_date"
        )
        .limit(500),
      admin
        .from("user_stats")
        .select("user_id, chapters_mastered, tests_given, total_attempted, total_correct")
        .limit(500),
      admin.auth.admin.listUsers({ page: 1, perPage: 500 }),
    ]);

    const statsByUser = new Map<
      string,
      {
        chapters_mastered: number;
        tests_given: number;
        total_attempted: number;
        total_correct: number;
      }
    >();
    for (const s of statsRes.data ?? []) {
      statsByUser.set(s.user_id, {
        chapters_mastered: Number(s.chapters_mastered ?? 0),
        tests_given: Number(s.tests_given ?? 0),
        total_attempted: Number(s.total_attempted ?? 0),
        total_correct: Number(s.total_correct ?? 0),
      });
    }

    const avatarByUser = new Map<string, string>();
    const cosmeticsByUser = new Map<string, { frame: string; title: string }>();
    for (const u of authRes.data?.users ?? []) {
      const av =
        (typeof u.user_metadata?.vajra_avatar === "string" && u.user_metadata.vajra_avatar) ||
        (typeof u.user_metadata?.avatar_url === "string" && u.user_metadata.avatar_url) ||
        "";
      if (av && !av.startsWith("data:")) {
        avatarByUser.set(u.id, av);
      }
      const stMeta = parseStoreMetadata(u.user_metadata?.vajra_store);
      cosmeticsByUser.set(u.id, { frame: stMeta.equippedFrame, title: stMeta.equippedTitle });
    }

    const rawEntries: Omit<LeaderboardEntry, "rank">[] = (profilesRes.data ?? []).map((p) => {
      const st = statsByUser.get(p.id) || {
        chapters_mastered: 0,
        tests_given: 0,
        total_attempted: 0,
        total_correct: 0,
      };
      const gems = Number(p.vajra_gems_balance ?? 0);
      const lifetimeGems = Math.max(gems, Number(p.lifetime_gems ?? 0));
      const streakDays = Number(p.daily_streak ?? 0);
      const longestStreak = Math.max(streakDays, Number(p.longest_streak ?? 0));
      const accuracyPct =
        st.total_attempted >= 3
          ? Math.round((st.total_correct / st.total_attempted) * 100)
          : st.total_attempted > 0
          ? Math.round((st.total_correct / st.total_attempted) * 100)
          : 0;

      // Balanced composite score rewarding real solving, accuracy, consistency & gems
      const accuracyBonus = st.total_attempted >= 5 ? Math.round(accuracyPct * 2) : 0;
      const points =
        lifetimeGems * 2 +
        st.total_correct * 12 +
        streakDays * 30 +
        st.chapters_mastered * 45 +
        st.tests_given * 40 +
        accuracyBonus;

      return {
        userId: p.id,
        name: p.full_name || p.username || "VAJRA Scholar",
        username: p.username || "",
        vajraId: p.user_code || "VJR-" + p.id.slice(0, 6).toUpperCase(),
        studentClass: p.student_class || "12th",
        coaching: p.coaching_institute || "Self-Study",
        avatar: avatarByUser.get(p.id) || "",
        gems,
        lifetimeGems,
        streakDays,
        longestStreak,
        totalAttempted: st.total_attempted,
        totalCorrect: st.total_correct,
        accuracyPct,
        chaptersMastered: st.chapters_mastered,
        testsGiven: st.tests_given,
        points,
        tier: tierFromPoints(points),
        equippedFrame: cosmeticsByUser.get(p.id)?.frame || "frame_default",
        equippedTitle: cosmeticsByUser.get(p.id)?.title || "title_none",
        isMe: p.id === user.id,
      };
    });

    rawEntries.sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.totalCorrect !== a.totalCorrect) return b.totalCorrect - a.totalCorrect;
      return b.lifetimeGems - a.lifetimeGems;
    });

    const entries: LeaderboardEntry[] = rawEntries.map((r, i) => ({
      ...r,
      rank: i + 1,
    }));

    const me = entries.find((e) => e.isMe) || null;
    const nextRival = me && me.rank > 1 ? entries[me.rank - 2] : null;

    return NextResponse.json({
      totalStudents: entries.length,
      me,
      nextRival,
      entries: entries.slice(0, 100),
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
