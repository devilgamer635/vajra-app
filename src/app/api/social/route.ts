import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { makeUniqueVajraId } from "@/lib/vajra/socialStorage";
import { parseStoreMetadata } from "@/config/store.config";

const EDIT_MARKER = "\u200B[edited]";
const EDIT_WINDOW_MS = 2 * 60 * 1000;

interface ProfileRow {
  id: string;
  user_code: string | null;
  full_name: string | null;
  username: string | null;
  coaching_institute: string | null;
  student_class: string | null;
}

interface GroupMeta {
  description?: string;
  iconDataUrl?: string;
}

function canonicalVajraId(p: { id: string; user_code?: string | null }): string {
  const code = String(p.user_code || "").trim().toUpperCase();
  if (/^VJR-[A-Z0-9]{4,10}$/.test(code)) return code;
  return makeUniqueVajraId(p.id);
}

function dmChannelId(idA: string, idB: string): string {
  return "dm_" + [idA, idB].sort().join("_");
}

async function loadAvatarMap(admin: ReturnType<typeof createAdminClient>) {
  const map = new Map<string, { avatar: string; frame: string; title: string }>();
  try {
    const { data } = await admin.auth.admin.listUsers({ page: 1, perPage: 300 });
    for (const u of data?.users ?? []) {
      const av = (u.user_metadata?.vajra_avatar as string) || (u.user_metadata?.avatar_url as string) || "";
      const st = parseStoreMetadata(u.user_metadata?.vajra_store);
      map.set(u.id, { avatar: av, frame: st.equippedFrame, title: st.equippedTitle });
    }
  } catch {}
  return map;
}

async function ensureProfileCode(admin: ReturnType<typeof createAdminClient>, profile: ProfileRow | null, userId: string): Promise<string> {
  if (profile?.user_code && /^VJR-[A-Z0-9]{4,10}$/i.test(profile.user_code.trim())) {
    return profile.user_code.trim().toUpperCase();
  }
  const generated = makeUniqueVajraId(userId);
  try {
    await admin.from("profiles").update({ user_code: generated }).eq("id", userId);
  } catch {}
  return generated;
}

export async function GET(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const admin = createAdminClient();
    const url = new URL(req.url);
    const channelId = url.searchParams.get("channelId") || "";
    const searchParam = (url.searchParams.get("searchUsers") || "").trim().toLowerCase();

    const [{ data: allProfilesData }, avatarByUserId] = await Promise.all([
      admin.from("profiles").select("id, user_code, full_name, username, coaching_institute, student_class").limit(300),
      loadAvatarMap(admin),
    ]);

    const allProfiles = (allProfilesData ?? []) as ProfileRow[];
    const myProfile = allProfiles.find((p) => p.id === user.id) ?? null;
    const myVajraId = await ensureProfileCode(admin, myProfile, user.id);
    const myName = myProfile?.full_name || myProfile?.username || "Student";
    const myCosmetics = avatarByUserId.get(user.id) || { avatar: (user.user_metadata?.vajra_avatar as string) || "", frame: "frame_default", title: "title_none" };
    const myAvatar = myCosmetics.avatar;

    const profileByVajraId = new Map<string, ProfileRow & { vajraId: string; avatar: string; frame: string; title: string }>();
    for (const p of allProfiles) {
      const vid = canonicalVajraId(p);
      const cos = avatarByUserId.get(p.id);
      profileByVajraId.set(vid, { ...p, vajraId: vid, avatar: cos?.avatar || "", frame: cos?.frame || "frame_default", title: cos?.title || "title_none" });
    }

    // Live Student Search endpoint for Add Friend drawer
    if (url.searchParams.has("searchUsers")) {
      const matches = Array.from(profileByVajraId.values())
        .filter((p) => {
          if (p.vajraId === myVajraId) return false;
          if (!searchParam) return true;
          return (
            p.vajraId.toLowerCase().includes(searchParam) ||
            (p.full_name || "").toLowerCase().includes(searchParam) ||
            (p.username || "").toLowerCase().includes(searchParam)
          );
        })
        .slice(0, 20)
        .map((p) => ({
          vajraId: p.vajraId,
          name: p.full_name || p.username || p.vajraId,
          username: p.username || "",
          studentClass: p.student_class || "",
          coaching: p.coaching_institute || "",
          avatar: p.avatar,
        }));
      return NextResponse.json({ users: matches });
    }

    const legacyHashId = makeUniqueVajraId(user.id);
    const myIds = Array.from(new Set([myVajraId, legacyHashId]));

    // Fast lightweight unread chat ping for global TopBar notifications
    if (new URL(req.url).searchParams.get("ping") === "1") {
      const [reqIn, reqOut, grpRes] = await Promise.all([
        admin.from("vajra_friend_requests").select("sender_vajra_id, status").in("receiver_vajra_id", myIds),
        admin.from("vajra_friend_requests").select("receiver_vajra_id, status").in("sender_vajra_id", myIds),
        admin.from("vajra_groups").select("id, name, members"),
      ]);
      const pendingRequests = (reqIn.data ?? []).filter((r) => r.status === "pending").length;
      const channelIds = new Set<string>();
      for (const r of reqIn.data ?? []) {
        if (r.status === "accepted") {
          const pair = [myVajraId, r.sender_vajra_id].sort().join("__");
          channelIds.add("dm_" + pair);
        }
      }
      for (const r of reqOut.data ?? []) {
        if (r.status === "accepted") {
          const pair = [myVajraId, r.receiver_vajra_id].sort().join("__");
          channelIds.add("dm_" + pair);
        }
      }
      for (const g of grpRes.data ?? []) {
        const mems = Array.isArray(g.members) ? g.members : [];
        if (g.id === "room-jee-doubts" || g.id === "room-physics-lab" || g.id === "room-chem-maths" || mems.some((m: string) => myIds.includes(m))) {
          channelIds.add(g.id);
        }
      }
      let latestMessage: {
        id: string;
        channelId: string;
        senderName: string;
        preview: string;
        createdAt: string;
      } | null = null;
      if (channelIds.size > 0) {
        const { data: recentMsgs } = await admin
          .from("vajra_chat_messages")
          .select("id, channel_id, sender_vajra_id, sender_name, text, image_data_url, created_at")
          .in("channel_id", Array.from(channelIds))
          .order("created_at", { ascending: false })
          .limit(15);
        const incomingMsg = (recentMsgs ?? []).find((m) => !myIds.includes(m.sender_vajra_id));
        if (incomingMsg) {
          latestMessage = {
            id: String(incomingMsg.id),
            channelId: String(incomingMsg.channel_id),
            senderName: String(incomingMsg.sender_name || "VAJRA Friend"),
            preview: String(incomingMsg.text || (incomingMsg.image_data_url ? "Sent an image" : "New message")).slice(0, 90),
            createdAt: String(incomingMsg.created_at),
          };
        }
      }
      return NextResponse.json({ pendingRequests, latestMessage });
    }

    const [incomingRes, outgoingRes, groupsRes, groupMetaRes, clearMetaRes, msgsRes] = await Promise.all([
      admin.from("vajra_friend_requests").select("*").in("receiver_vajra_id", myIds).order("created_at", { ascending: false }),
      admin.from("vajra_friend_requests").select("*").in("sender_vajra_id", myIds).order("created_at", { ascending: false }),
      admin.from("vajra_groups").select("*").order("created_at", { ascending: true }),
      admin.from("vajra_chat_messages").select("channel_id, text, created_at").like("channel_id", "__meta_group_%").order("created_at", { ascending: true }),
      channelId
        ? admin.from("vajra_chat_messages").select("text, created_at").eq("channel_id", `__meta_clear_${myVajraId}_${channelId}`).order("created_at", { ascending: false }).limit(1)
        : Promise.resolve({ data: [], error: null }),
      channelId
        ? admin.from("vajra_chat_messages").select("*").eq("channel_id", channelId).order("created_at", { ascending: false }).limit(500).then((r) => ({ ...r, data: (r.data ?? []).slice().reverse() }))
        : Promise.resolve({ data: [], error: null }),
    ]);

    const dbReady = !incomingRes.error;
    const incoming = incomingRes.data ?? [];
    const outgoing = outgoingRes.data ?? [];

    const pendingIncoming = incoming
      .filter((r) => r.status === "pending")
      .map((r) => ({ ...r, sender_avatar: profileByVajraId.get(r.sender_vajra_id)?.avatar || "" }));
    const pendingOutgoing = outgoing
      .filter((r) => r.status === "pending")
      .map((r) => ({ ...r, receiver_avatar: profileByVajraId.get(r.receiver_vajra_id)?.avatar || "" }));

    const friendMap = new Map<string, { requestId: string; vajraId: string; name: string; username: string; avatar: string; equippedFrame: string; equippedTitle: string; studentClass: string; coaching: string }>();
    for (const r of incoming) {
      if (r.status === "accepted") {
        const p = profileByVajraId.get(r.sender_vajra_id);
        friendMap.set(r.sender_vajra_id, {
          requestId: r.id,
          vajraId: r.sender_vajra_id,
          name: p?.full_name || r.sender_name || r.sender_vajra_id,
          username: p?.username || "",
          avatar: p?.avatar || "",
          equippedFrame: p?.frame || "frame_default",
          equippedTitle: p?.title || "title_none",
          studentClass: p?.student_class || "",
          coaching: p?.coaching_institute || "",
        });
      }
    }
    for (const r of outgoing) {
      if (r.status === "accepted") {
        const p = profileByVajraId.get(r.receiver_vajra_id);
        friendMap.set(r.receiver_vajra_id, {
          requestId: r.id,
          vajraId: r.receiver_vajra_id,
          name: p?.full_name || r.receiver_name || r.receiver_vajra_id,
          username: p?.username || "",
          avatar: p?.avatar || "",
          equippedFrame: p?.frame || "frame_default",
          equippedTitle: p?.title || "title_none",
          studentClass: p?.student_class || "",
          coaching: p?.coaching_institute || "",
        });
      }
    }

    const groupMetaMap = new Map<string, GroupMeta>();
    for (const row of groupMetaRes.data ?? []) {
      const gid = String(row.channel_id || "").replace("__meta_group_", "");
      try {
        const parsed = JSON.parse(String(row.text || "{}")) as GroupMeta;
        groupMetaMap.set(gid, parsed);
      } catch {}
    }

    const PUBLIC_ROOMS = [
      { id: "room-jee-doubts", name: "JEE Main & Adv Doubts", description: "Public room for tough PCM problems, PYQ cards & polls" },
      { id: "room-physics-lab", name: "Physics Doubt Lab", description: "Mechanics, Electrodynamics, Optics & Modern Physics" },
      { id: "room-chem-maths", name: "Chem & Maths Hub", description: "Organic mechanisms, NCERT traps, Calculus & Conics" },
    ];
    const PUBLIC_IDS = new Set(PUBLIC_ROOMS.map((r) => r.id));

    const dbGroups = (groupsRes.data ?? [])
      .filter((g) => {
        if (PUBLIC_IDS.has(g.id)) return true;
        const members: string[] = Array.isArray(g.members) ? g.members : [];
        return myIds.includes(g.created_by_vajra_id) || members.some((m) => myIds.includes(m));
      })
      .map((g) => {
        const meta = groupMetaMap.get(g.id) || {};
        const pub = PUBLIC_ROOMS.find((r) => r.id === g.id);
        return {
          ...g,
          description: meta.description || pub?.description || "VAJRA Study Group",
          icon_data_url: meta.iconDataUrl || "",
        };
      });

    const existingGroupIds = new Set(dbGroups.map((g) => g.id));
    const missingPublic = PUBLIC_ROOMS.filter((r) => !existingGroupIds.has(r.id)).map((r) => ({
      id: r.id,
      name: r.name,
      description: r.description,
      icon_data_url: "",
      created_by_vajra_id: "VAJRA-SYSTEM",
      members: [myVajraId],
      created_at: new Date().toISOString(),
    }));
    const allGroups = [...missingPublic, ...dbGroups];

    // Respect per-user Clear Chat timestamp
    let clearedAfterMs = 0;
    const clearRow = clearMetaRes.data?.[0];
    if (clearRow?.text) {
      const ts = Number(clearRow.text);
      if (Number.isFinite(ts)) clearedAfterMs = ts;
    }

    const messages = (msgsRes.data ?? [])
      .filter((m) => {
        if (!clearedAfterMs) return true;
        return new Date(m.created_at).getTime() > clearedAfterMs;
      })
      .map((m) => {
        const rawText = String(m.text || "");
        const edited = rawText.endsWith(EDIT_MARKER);
        const cleanText = edited ? rawText.slice(0, -EDIT_MARKER.length) : rawText;
        const senderProfile = profileByVajraId.get(m.sender_vajra_id);
        return {
          ...m,
          text: cleanText,
          edited,
          sender_avatar: senderProfile?.avatar || "",
          sender_frame: senderProfile?.frame || "frame_default",
          sender_title: senderProfile?.title || "title_none",
        };
      });

    return NextResponse.json({
      dbReady,
      me: {
        userId: user.id,
        vajraId: myVajraId,
        name: myName,
        username: myProfile?.username || "",
        avatar: myAvatar,
        coaching: myProfile?.coaching_institute || "Other / Self-study",
        studentClass: myProfile?.student_class || "12th",
      },
      friends: Array.from(friendMap.values()),
      pendingIncoming,
      pendingOutgoing,
      groups: allGroups,
      messages,
    });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const admin = createAdminClient();
    const { data: allProfilesData } = await admin.from("profiles").select("id, user_code, full_name, username, coaching_institute, student_class").limit(300);
    const allProfiles = (allProfilesData ?? []) as ProfileRow[];
    const myProfile = allProfiles.find((p) => p.id === user.id) ?? null;
    const myVajraId = await ensureProfileCode(admin, myProfile, user.id);
    const myName = myProfile?.full_name || myProfile?.username || "Student";
    const body = await req.json();
    const action = String(body.action || "");

    // 0. Drop Interactive PYQ Card, Live Poll, or Co-Study Room Invite
    if (action === "send_card") {
      const targetChannel = String(body.channelId || "").trim();
      const encodedText = String(body.text || "").trim();
      if (!targetChannel || !encodedText.startsWith("VAJRA_CARD::")) {
        return NextResponse.json({ error: "Invalid study card payload." }, { status: 400 });
      }
      const { error } = await admin.from("vajra_chat_messages").insert({
        channel_id: targetChannel,
        sender_vajra_id: myVajraId,
        sender_name: myName,
        text: encodedText.slice(0, 4000),
      });
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ ok: true });
    }

    // 1. Send friend request (by unique VJR ID)
    if (action === "send_request") {
      const targetId = String(body.targetVajraId || "").trim().toUpperCase();
      if (!targetId || !targetId.startsWith("VJR-")) {
        return NextResponse.json({ error: "Enter a valid VAJRA ID (e.g. VJR-555484)." }, { status: 400 });
      }
      if (targetId === myVajraId) {
        return NextResponse.json({ error: "You cannot add your own VAJRA ID." }, { status: 400 });
      }
      const matchedProfile = allProfiles.find((p) => canonicalVajraId(p) === targetId);
      if (!matchedProfile) {
        return NextResponse.json({ error: "No VAJRA student found with ID " + targetId }, { status: 404 });
      }
      const targetName = matchedProfile.full_name || matchedProfile.username || targetId;
      const { data: existing } = await admin
        .from("vajra_friend_requests")
        .select("*")
        .or(`and(sender_vajra_id.eq.${myVajraId},receiver_vajra_id.eq.${targetId}),and(sender_vajra_id.eq.${targetId},receiver_vajra_id.eq.${myVajraId})`);
      const activeReq = (existing ?? []).find((r) => r.status === "pending" || r.status === "accepted");
      if (activeReq) {
        return NextResponse.json({ error: activeReq.status === "accepted" ? "Already connected as friends!" : "Friend request already pending." }, { status: 400 });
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

    // 2. Accept or decline friend request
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

    // 3. Remove friend / delete DM chat
    if (action === "remove_friend" || action === "delete_chat") {
      const friendVajraId = String(body.friendVajraId || "").trim().toUpperCase();
      const channelId = String(body.channelId || "");
      if (friendVajraId) {
        await admin
          .from("vajra_friend_requests")
          .delete()
          .or(`and(sender_vajra_id.eq.${myVajraId},receiver_vajra_id.eq.${friendVajraId}),and(sender_vajra_id.eq.${friendVajraId},receiver_vajra_id.eq.${myVajraId})`);
        const dmId = channelId || dmChannelId(myVajraId, friendVajraId);
        await admin.from("vajra_chat_messages").delete().eq("channel_id", dmId);
      }
      return NextResponse.json({ ok: true });
    }

    // 4. Create Group with Icon & Description
    if (action === "create_group") {
      const name = String(body.name || "").trim().slice(0, 60);
      const description = String(body.description || "").trim().slice(0, 240);
      const iconDataUrl = typeof body.iconDataUrl === "string" ? body.iconDataUrl.slice(0, 160000) : "";
      if (!name) return NextResponse.json({ error: "Group name required" }, { status: 400 });
      const extraMembers = Array.isArray(body.memberIds)
        ? body.memberIds.map((m: unknown) => String(m).trim().toUpperCase()).filter(Boolean)
        : [];
      const members = Array.from(new Set([myVajraId, ...extraMembers]));
      const groupId = "grp_" + Date.now();
      const { error } = await admin.from("vajra_groups").insert({
        id: groupId,
        name,
        created_by_vajra_id: myVajraId,
        members,
      });
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      if (description || iconDataUrl) {
        await admin.from("vajra_chat_messages").insert({
          id: "meta_" + Date.now(),
          channel_id: "__meta_group_" + groupId,
          sender_vajra_id: "SYSTEM_META",
          sender_name: "System",
          text: JSON.stringify({ description, iconDataUrl }),
          image_data_url: null,
        });
      }
      return NextResponse.json({ ok: true, group: { id: groupId, name, description, icon_data_url: iconDataUrl, created_by_vajra_id: myVajraId, members } });
    }

    // 5. Update Group Info (name, description, icon, add members)
    if (action === "update_group") {
      const groupId = String(body.groupId || "");
      if (!groupId || groupId === "room-jee-doubts") return NextResponse.json({ error: "Cannot edit system room" }, { status: 400 });
      const { data: grp } = await admin.from("vajra_groups").select("*").eq("id", groupId).maybeSingle();
      if (!grp || grp.created_by_vajra_id !== myVajraId) return NextResponse.json({ error: "Only group admin can update info" }, { status: 403 });
      const nextName = String(body.name || grp.name).trim().slice(0, 60) || grp.name;
      const addMembers: string[] = Array.isArray(body.addMembers) ? body.addMembers.map((x: unknown) => String(x).trim().toUpperCase()).filter(Boolean) : [];
      const mergedMembers = Array.from(new Set([...(Array.isArray(grp.members) ? grp.members : []), ...addMembers]));
      await admin.from("vajra_groups").update({ name: nextName, members: mergedMembers }).eq("id", groupId);
      const description = String(body.description || "").trim().slice(0, 240);
      const iconDataUrl = typeof body.iconDataUrl === "string" ? body.iconDataUrl.slice(0, 160000) : "";
      await admin.from("vajra_chat_messages").delete().eq("channel_id", "__meta_group_" + groupId);
      await admin.from("vajra_chat_messages").insert({
        id: "meta_" + Date.now(),
        channel_id: "__meta_group_" + groupId,
        sender_vajra_id: "SYSTEM_META",
        sender_name: "System",
        text: JSON.stringify({ description, iconDataUrl }),
        image_data_url: null,
      });
      return NextResponse.json({ ok: true });
    }

    // 6. Leave or Delete Group
    if (action === "delete_group") {
      const groupId = String(body.groupId || "");
      await admin.from("vajra_groups").delete().eq("id", groupId).eq("created_by_vajra_id", myVajraId);
      await admin.from("vajra_chat_messages").delete().eq("channel_id", groupId);
      await admin.from("vajra_chat_messages").delete().eq("channel_id", "__meta_group_" + groupId);
      return NextResponse.json({ ok: true });
    }

    if (action === "leave_group") {
      const groupId = String(body.groupId || "");
      const { data: grp } = await admin.from("vajra_groups").select("*").eq("id", groupId).maybeSingle();
      if (grp && Array.isArray(grp.members)) {
        const updated = grp.members.filter((m: string) => m !== myVajraId);
        await admin.from("vajra_groups").update({ members: updated }).eq("id", groupId);
      }
      return NextResponse.json({ ok: true });
    }

    // 7. Send Message (Text or Image)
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
      return NextResponse.json({ ok: true, message: { ...data, edited: false } });
    }

    // 8. Edit Message (STRICT 2-MINUTE WINDOW AFTER SENT)
    if (action === "edit_message") {
      const messageId = String(body.messageId || "");
      const newText = String(body.text || "").trim().slice(0, 2000);
      if (!messageId || !newText) return NextResponse.json({ error: "Updated text required" }, { status: 400 });
      const { data: existing } = await admin
        .from("vajra_chat_messages")
        .select("*")
        .eq("id", messageId)
        .eq("sender_vajra_id", myVajraId)
        .maybeSingle();
      if (!existing) return NextResponse.json({ error: "Message not found" }, { status: 404 });
      const ageMs = Date.now() - new Date(existing.created_at).getTime();
      if (ageMs > EDIT_WINDOW_MS) {
        return NextResponse.json({ error: "Edit window expired (messages can only be edited within 2 minutes of sending)." }, { status: 400 });
      }
      const { error } = await admin
        .from("vajra_chat_messages")
        .update({ text: newText + EDIT_MARKER })
        .eq("id", messageId)
        .eq("sender_vajra_id", myVajraId);
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ ok: true });
    }

    // 9. Delete Message
    if (action === "delete_message") {
      const messageId = String(body.messageId || "");
      await admin.from("vajra_chat_messages").delete().eq("id", messageId).eq("sender_vajra_id", myVajraId);
      return NextResponse.json({ ok: true });
    }

    // 10. Clear Chat (per-user timestamp so your chat clears cleanly)
    if (action === "clear_chat") {
      const channelId = String(body.channelId || "");
      if (!channelId) return NextResponse.json({ error: "Channel required" }, { status: 400 });
      const clearChannel = `__meta_clear_${myVajraId}_${channelId}`;
      await admin.from("vajra_chat_messages").delete().eq("channel_id", clearChannel);
      await admin.from("vajra_chat_messages").insert({
        id: "clr_" + Date.now(),
        channel_id: clearChannel,
        sender_vajra_id: myVajraId,
        sender_name: "System",
        text: String(Date.now()),
        image_data_url: null,
      });
      return NextResponse.json({ ok: true });
    }

    // 11. Report User (persisted safely in Supabase for admin review)
    if (action === "report_user") {
      const reportedVajraId = String(body.reportedVajraId || "").trim().toUpperCase();
      const reportedName = String(body.reportedName || "").trim();
      const reason = String(body.reason || "Inappropriate behavior").trim().slice(0, 120);
      const details = String(body.details || "").trim().slice(0, 600);
      if (!reportedVajraId) return NextResponse.json({ error: "User ID required" }, { status: 400 });
      await admin.from("vajra_chat_messages").insert({
        id: "rep_" + Date.now(),
        channel_id: "__admin_user_reports",
        sender_vajra_id: myVajraId,
        sender_name: myName,
        text: JSON.stringify({ reportedVajraId, reportedName, reason, details, reportedAt: new Date().toISOString() }),
        image_data_url: null,
      });
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Unsupported action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json({ error: (err as Error).message }, { status: 500 });
  }
}
