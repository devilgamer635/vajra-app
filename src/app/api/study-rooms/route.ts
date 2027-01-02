import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { creditVajraGems } from "@/lib/gems/engine";

interface PresencePayload {
  roomId: string;
  roomName: string;
  topic: string;
  durationMin: number;
  endsAtMs: number;
  paused: boolean;
  studentClass: string;
  updatedAtMs: number;
}

const PRESENCE_CHANNEL = "__meta_pomo_presence_v1";
const CHEER_CHANNEL_PREFIX = "__meta_pomo_cheer_";
const ACTIVE_WINDOW_MS = 3 * 60 * 1000;

export async function GET(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const roomId = (req.nextUrl.searchParams.get("roomId") || "room-physics-deep").trim();
    const admin = createAdminClient();
    const cutoffIso = new Date(Date.now() - ACTIVE_WINDOW_MS).toISOString();

    const [{ data: presenceRows }, { data: cheerRows }] = await Promise.all([
      admin
        .from("vajra_chat_messages")
        .select("sender_vajra_id, sender_name, text, created_at")
        .eq("channel_id", PRESENCE_CHANNEL)
        .gte("created_at", cutoffIso)
        .order("created_at", { ascending: false })
        .limit(200),
      admin
        .from("vajra_chat_messages")
        .select("id, sender_name, text, created_at")
        .eq("channel_id", `${CHEER_CHANNEL_PREFIX}${roomId}`)
        .gte("created_at", new Date(Date.now() - 10 * 60 * 1000).toISOString())
        .order("created_at", { ascending: false })
        .limit(12),
    ]);

    const seenUsers = new Set<string>();
    const roomCounts: Record<string, number> = {};
    const members: Array<{
      userId: string;
      name: string;
      studentClass: string;
      topic: string;
      durationMin: number;
      remainingSec: number;
      paused: boolean;
      isMe: boolean;
    }> = [];

    const nowMs = Date.now();
    for (const row of presenceRows ?? []) {
      const uid = String(row.sender_vajra_id || "");
      if (!uid || seenUsers.has(uid)) continue;
      seenUsers.add(uid);
      try {
        const p = JSON.parse(String(row.text || "{}")) as PresencePayload;
        if (!p.roomId) continue;
        roomCounts[p.roomId] = (roomCounts[p.roomId] || 0) + 1;
        if (p.roomId === roomId) {
          const remainingSec = Math.max(0, Math.round((Number(p.endsAtMs || nowMs) - nowMs) / 1000));
          members.push({
            userId: uid,
            name: String(row.sender_name || "VAJRA Scholar"),
            studentClass: String(p.studentClass || "12th"),
            topic: String(p.topic || "Focused PCM Study"),
            durationMin: Number(p.durationMin || 25),
            remainingSec,
            paused: Boolean(p.paused),
            isMe: uid === user.id,
          });
        }
      } catch {}
    }

    const cheers = (cheerRows ?? []).map((c) => ({
      id: String(c.id),
      senderName: String(c.sender_name || "Scholar"),
      text: String(c.text || ""),
      createdAt: String(c.created_at || ""),
    }));

    return NextResponse.json({
      roomId,
      roomCounts,
      members,
      cheers,
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = (await req.json()) as {
      action?: "heartbeat" | "leave" | "cheer" | "complete";
      roomId?: string;
      roomName?: string;
      topic?: string;
      durationMin?: number;
      remainingSec?: number;
      paused?: boolean;
      cheerText?: string;
      squadCount?: number;
    };

    const action = body.action || "heartbeat";
    const roomId = String(body.roomId || "room-physics-deep").trim().slice(0, 64);
    const admin = createAdminClient();

    const { data: profile } = await admin
      .from("profiles")
      .select("full_name, username, student_class")
      .eq("id", user.id)
      .maybeSingle();

    const displayName = profile?.full_name || profile?.username || "VAJRA Scholar";
    const studentClass = profile?.student_class || "12th";

    if (action === "leave") {
      await admin
        .from("vajra_chat_messages")
        .delete()
        .eq("channel_id", PRESENCE_CHANNEL)
        .eq("sender_vajra_id", user.id);
      return NextResponse.json({ ok: true });
    }

    if (action === "cheer") {
      const msg = String(body.cheerText || "Keep grinding!").trim().slice(0, 80);
      await admin.from("vajra_chat_messages").insert({
        channel_id: `${CHEER_CHANNEL_PREFIX}${roomId}`,
        sender_vajra_id: user.id,
        sender_name: displayName,
        text: msg,
      });
      return NextResponse.json({ ok: true });
    }

    if (action === "complete") {
      const durationMin = Math.max(15, Math.min(90, Math.round(Number(body.durationMin || 25))));
      const squadCount = Math.max(1, Math.round(Number(body.squadCount || 1)));
      // Sync Co-Study focus minutes into user_stats so Home Dashboard Focused counter stays accurate
      try {
        const { data: curSt } = await admin
          .from("user_stats")
          .select("time_spent_minutes")
          .eq("user_id", user.id)
          .maybeSingle();
        if (curSt) {
          await admin
            .from("user_stats")
            .update({ time_spent_minutes: Number(curSt.time_spent_minutes ?? 0) + durationMin })
            .eq("user_id", user.id);
        } else {
          await admin.from("user_stats").insert({
            user_id: user.id,
            time_spent_minutes: durationMin,
          });
        }
      } catch {}

      const baseGems = durationMin >= 50 ? 25 : durationMin >= 25 ? 15 : 10;
      const squadBonus = squadCount >= 2 ? 5 : 0;
      const slotBucket = Math.floor(Date.now() / (15 * 60 * 1000));

      const gemRes = await creditVajraGems({
        userId: user.id,
        amount: baseGems + squadBonus,
        reason: squadBonus > 0 ? "co_study_squad_pomodoro" : "co_study_pomodoro",
        referenceId: `pomo_${slotBucket}`,
      });

      return NextResponse.json({
        ok: true,
        awarded: gemRes.awarded,
        newBalance: gemRes.newBalance,
        squadBonus: squadBonus > 0,
      });
    }

    // Heartbeat: replace previous presence row for this user cleanly
    const remainingSec = Math.max(0, Math.min(7200, Math.round(Number(body.remainingSec ?? 1500))));
    const payload: PresencePayload = {
      roomId,
      roomName: String(body.roomName || "Study Room").slice(0, 50),
      topic: String(body.topic || "PCM Focus Session").trim().slice(0, 60),
      durationMin: Math.max(5, Math.min(90, Math.round(Number(body.durationMin || 25)))),
      endsAtMs: Date.now() + remainingSec * 1000,
      paused: Boolean(body.paused),
      studentClass,
      updatedAtMs: Date.now(),
    };

    await admin
      .from("vajra_chat_messages")
      .delete()
      .eq("channel_id", PRESENCE_CHANNEL)
      .eq("sender_vajra_id", user.id);

    await admin.from("vajra_chat_messages").insert({
      channel_id: PRESENCE_CHANNEL,
      sender_vajra_id: user.id,
      sender_name: displayName,
      text: JSON.stringify(payload),
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
