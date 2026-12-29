// ===== [SECTION: API / social / route] =====
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { makeUniqueVajraId } from "@/lib/vajra/socialStorage";

export async function GET(req: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const admin = createAdminClient();
    const { data: profile } = await admin
      .from("profiles")
      .select("id, full_name, username, coaching_institute, student_class")
      .eq("id", user.id)
      .single();

    const myVajraId = makeUniqueVajraId(user.id);
    const myName = profile?.full_name || profile?.username || "Student";
    const myAvatar = (user.user_metadata?.vajra_avatar as string) || "";

    const url = new URL(req.url);
    const channelId = url.searchParams.get("channelId");

    const [incomingRes, outgoingRes, groupsRes, msgsRes] = await Promise.all([
      admin
        .from("vajra_friend_requests")
        .select("*")
        .eq("receiver_vajra_id", myVajraId)
        .order("created_at", { ascending: false }),
      admin
        .from("vajra_friend_requests")
        .select("*")
        .eq("sender_vajra_id", myVajraId)
        .order("created_at", { ascending: false }),
      admin
        .from("vajra_groups")
        .select("*")
        .order("created_at", { ascending: true }),
      channelId
        ? admin
            .from("vajra_chat_messages")
            .select("*")
            .eq("channel_id", channelId)
            .order("created_at", { ascending: true })
            .limit(100)
        : Promise.resolve({ data: [], error: null }),
    ]);

    const dbReady = !incomingRes.error;
    const incoming = incomingRes.data ?? [];
    const outgoing = outgoingRes.data ?? [];

    const pendingIncoming = incoming.filter((r) => r.status === "pending");
    const pendingOutgoing = outgoing.filter((r) => r.status === "pending");

    const friendMap = new Map<string, { requestId: string; vajraId: string; name: string }>();
    for (const r of incoming) {
      if (r.status === "accepted") {
        friendMap.set(r.sender_vajra_id, {
          requestId: r.id,
          vajraId: r.sender_vajra_id,
          name: r.sender_name || r.sender_vajra_id,
        });
      }
    }
    for (const r of outgoing) {
      if (r.status === "accepted") {
        friendMap.set(r.receiver_vajra_id, {
          requestId: r.id,
          vajraId: r.receiver_vajra_id,
          name: r.receiver_name || r.receiver_vajra_id,
        });
      }
    }

    const allGroups = (groupsRes.data ?? []).filter((g) => {
      if (g.id === "room-jee-doubts") return true;
      const members = Array.isArray(g.members) ? g.members : [];
      return g.created_by_vajra_id === myVajraId || members.includes(myVajraId);
    });

    return NextResponse.json({
      dbReady,
      me: {
        userId: user.id,
        vajraId: myVajraId,
        name: myName,
        avatar: myAvatar,
        coaching: profile?.coaching_institute || "Other / Self-study",
        studentClass: profile?.student_class || "12th",
      },
      friends: Array.from(friendMap.values()),
      pendingIncoming,
      pendingOutgoing,
      groups: allGroups,
      messages: msgsRes.data ?? [],
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const admin = createAdminClient();
    const { data: profile } = await admin
      .from("profiles")
      .select("id, full_name, username")
      .eq("id", user.id)
      .single();

    const myVajraId = makeUniqueVajraId(user.id);
    const myName = profile?.full_name || profile?.username || "Student";
    const body = await req.json();
    const action = String(body.action || "");

    // 1. Send real friend request to target VIRTUS ID
    if (action === "send_request") {
      const targetId = String(body.targetVajraId || "").trim().toUpperCase();
      if (!targetId || !targetId.startsWith("VJR-")) {
        return NextResponse.json({ error: "Enter a valid VIRTUS ID (e.g. VJR-470702)." }, { status: 400 });
      }
      if (targetId === myVajraId) {
        return NextResponse.json({ error: "You cannot send a friend request to your own ID." }, { status: 400 });
      }

      // Look up target user profile name if present
      const { data: allProfiles } = await admin.from("profiles").select("id, full_name, username");
      const matchedProfile = (allProfiles ?? []).find((p) => makeUniqueVajraId(p.id) === targetId);
      if (!matchedProfile) {
        return NextResponse.json({ error: "No VIRTUS student found with ID " + targetId }, { status: 404 });
      }
      const targetName = matchedProfile.full_name || matchedProfile.username || targetId;

      // Check existing pending or accepted request between the two
      const { data: existing } = await admin
        .from("vajra_friend_requests")
        .select("*")
        .or(
          `and(sender_vajra_id.eq.${myVajraId},receiver_vajra_id.eq.${targetId}),and(sender_vajra_id.eq.${targetId},receiver_vajra_id.eq.${myVajraId})`
        );

      const activeReq = (existing ?? []).find((r) => r.status === "pending" || r.status === "accepted");
      if (activeReq) {
        return NextResponse.json(
          { error: activeReq.status === "accepted" ? "You are already friends!" : "Friend request already pending." },
          { status: 400 }
        );
      }

      const { error } = await admin.from("vajra_friend_requests").insert({
        sender_vajra_id: myVajraId,
        sender_name: myName,
        receiver_vajra_id: targetId,
        receiver_name: targetName,
        status: "pending",
      });

      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ ok: true, targetName });
    }

    // 2. Accept or Decline incoming friend request
    if (action === "respond_request") {
      const requestId = String(body.requestId || "");
      const decision = body.decision === "accepted" ? "accepted" : "declined";
      const { error } = await admin
        .from("vajra_friend_requests")
        .update({ status: decision, receiver_name: myName })
        .eq("id", requestId)
        .eq("receiver_vajra_id", myVajraId);
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ ok: true });
    }

    // 3. Remove Friend
    if (action === "remove_friend") {
      const friendVajraId = String(body.friendVajraId || "");
      await admin
        .from("vajra_friend_requests")
        .delete()
        .or(
          `and(sender_vajra_id.eq.${myVajraId},receiver_vajra_id.eq.${friendVajraId}),and(sender_vajra_id.eq.${friendVajraId},receiver_vajra_id.eq.${myVajraId})`
        );
      return NextResponse.json({ ok: true });
    }

    // 4. Create Study Group
    if (action === "create_group") {
      const name = String(body.name || "").trim().slice(0, 60);
      if (!name) return NextResponse.json({ error: "Group name required" }, { status: 400 });
      const extraMembers = Array.isArray(body.memberIds)
        ? body.memberIds.map((m: unknown) => String(m).trim().toUpperCase()).filter(Boolean)
        : [];
      const members = Array.from(new Set([myVajraId, ...extraMembers]));
      const group = {
        id: "grp_" + Date.now(),
        name,
        created_by_vajra_id: myVajraId,
        members,
      };
      const { error } = await admin.from("vajra_groups").insert(group);
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ ok: true, group });
    }

    // 5. Delete Study Group
    if (action === "delete_group") {
      const groupId = String(body.groupId || "");
      await admin.from("vajra_groups").delete().eq("id", groupId).eq("created_by_vajra_id", myVajraId);
      await admin.from("vajra_chat_messages").delete().eq("channel_id", groupId);
      return NextResponse.json({ ok: true });
    }

    // 6. Send Chat Message (Text or Image)
    if (action === "send_message") {
      const channelId = String(body.channelId || "");
      const text = String(body.text || "").trim().slice(0, 2000);
      const imageDataUrl = typeof body.imageDataUrl === "string" ? body.imageDataUrl.slice(0, 350000) : null;
      if (!channelId || (!text && !imageDataUrl)) {
        return NextResponse.json({ error: "Message or image required" }, { status: 400 });
      }
      const msg = {
        id: "msg_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
        channel_id: channelId,
        sender_vajra_id: myVajraId,
        sender_name: myName,
        text,
        image_data_url: imageDataUrl,
      };
      const { data, error } = await admin.from("vajra_chat_messages").insert(msg).select("*").single();
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ ok: true, message: data });
    }

    // 7. Delete Chat Message
    if (action === "delete_message") {
      const messageId = String(body.messageId || "");
      await admin
        .from("vajra_chat_messages")
        .delete()
        .eq("id", messageId)
        .eq("sender_vajra_id", myVajraId);
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Unsupported action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
// ===== [END SECTION] =====

