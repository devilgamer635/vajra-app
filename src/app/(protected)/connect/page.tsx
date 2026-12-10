// ===== [SECTION: APP / protected / connect / page] =====
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  UserPlus,
  Users,
  MessageCircle,
  Send,
  Image as ImageIcon,
  Trash2,
  Plus,
  Bell,
  Copy,
  Check,
  Camera,
  UserCheck,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

interface FriendItem {
  id: string;
  userCode: string;
  name: string;
  status: string;
  avatarUrl: string;
}

interface GroupItem {
  id: string;
  name: string;
  memberCodes: string[];
}

interface ChatMessage {
  id: string;
  channelId: string;
  senderName: string;
  senderCode: string;
  text: string;
  imageUrl?: string;
  timestamp: string;
}

interface NotificationItem {
  id: string;
  text: string;
  unread: boolean;
}

const STORAGE_KEY_PREFIX = "vajra_connect_v1_";

export default function ConnectHubPage() {
  const [userId, setUserId] = useState<string>("guest");
  const [userCode, setUserCode] = useState<string>("VJR-STUDENT");
  const [displayName, setDisplayName] = useState<string>("JEE Aspirant");
  const [avatarUrl, setAvatarUrl] = useState<string>("");
  const [copiedId, setCopiedId] = useState(false);

  const [friends, setFriends] = useState<FriendItem[]>([
    {
      id: "f_aarav",
      userCode: "VJR-1042",
      name: "Aarav Sharma",
      status: "Solving Rotational Motion PYQs",
      avatarUrl: "",
    },
    {
      id: "f_diya",
      userCode: "VJR-2089",
      name: "Diya Nair",
      status: "Organic Chemistry revision",
      avatarUrl: "",
    },
  ]);

  const [groups, setGroups] = useState<GroupItem[]>([
    {
      id: "g_jee_sprint",
      name: "JEE Main Sprint Squad",
      memberCodes: ["VJR-1042", "VJR-2089"],
    },
  ]);

  const [activeChannelId, setActiveChannelId] = useState<string>("g_jee_sprint");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "m_1",
      channelId: "g_jee_sprint",
      senderName: "Aarav Sharma",
      senderCode: "VJR-1042",
      text: "Welcome to the study squad! Share doubts, mock targets, or notes here.",
      timestamp: "Today",
    },
  ]);

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: "n_1",
      text: "Aarav Sharma (VJR-1042) posted in JEE Main Sprint Squad",
      unread: true,
    },
  ]);

  const [friendCodeInput, setFriendCodeInput] = useState("");
  const [friendNameInput, setFriendNameInput] = useState("");
  const [newGroupName, setNewGroupName] = useState("");
  const [messageText, setMessageText] = useState("");
  const [pendingImageUrl, setPendingImageUrl] = useState<string>("");
  const [profileSavedNotice, setProfileSavedNotice] = useState(false);

  const channelRef = useRef<ReturnType<ReturnType<typeof createClient>["channel"]> | null>(null);

  useEffect(() => {
    let active = true;
    const loadProfile = async () => {
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (!active) return;

        const uid = user?.id || "guest";
        setUserId(uid);

        let initialCode = "VJR-STUDENT";
        let initialName = "JEE Aspirant";
        let initialAvatar = "";

        if (user) {
          const { data: prof } = await supabase
            .from("profiles")
            .select("user_code, full_name, avatar_url")
            .eq("id", user.id)
            .single();
          if (prof) {
            if (prof.user_code) initialCode = prof.user_code;
            if (prof.full_name) initialName = prof.full_name;
            if (prof.avatar_url) initialAvatar = prof.avatar_url;
          }
        }

        const savedRaw = localStorage.getItem(`${STORAGE_KEY_PREFIX}${uid}`);
        if (savedRaw) {
          const parsed = JSON.parse(savedRaw);
          if (parsed.userCode) initialCode = parsed.userCode;
          if (parsed.displayName) initialName = parsed.displayName;
          if (typeof parsed.avatarUrl === "string") initialAvatar = parsed.avatarUrl;
          if (Array.isArray(parsed.friends)) setFriends(parsed.friends);
          if (Array.isArray(parsed.groups)) setGroups(parsed.groups);
          if (Array.isArray(parsed.messages)) setMessages(parsed.messages);
          if (Array.isArray(parsed.notifications)) setNotifications(parsed.notifications);
        }

        setUserCode(initialCode);
        setDisplayName(initialName);
        setAvatarUrl(initialAvatar);
      } catch {
        // ignore storage/auth errors
      }
    };

    loadProfile();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        `${STORAGE_KEY_PREFIX}${userId}`,
        JSON.stringify({
          userCode,
          displayName,
          avatarUrl,
          friends,
          groups,
          messages,
          notifications,
        })
      );
    } catch {
      // ignore quota errors
    }
  }, [userId, userCode, displayName, avatarUrl, friends, groups, messages, notifications]);

  useEffect(() => {
    try {
      const supabase = createClient();
      const ch = supabase
        .channel("vajra-connect-live")
        .on("broadcast", { event: "chat_message" }, (payload) => {
          const incoming = payload?.payload as ChatMessage | undefined;
          if (!incoming || incoming.senderCode === userCode) return;
          setMessages((prev) => (prev.some((m) => m.id === incoming.id) ? prev : [...prev, incoming]));
          setNotifications((prev) => [
            {
              id: `n_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
              text: `New message from ${incoming.senderName}`,
              unread: true,
            },
            ...prev,
          ]);
        })
        .subscribe();

      channelRef.current = ch;
      return () => {
        supabase.removeChannel(ch);
      };
    } catch {
      // ignore realtime fallback errors
    }
  }, [userCode]);

  const activeChannelTitle = useMemo(() => {
    const grp = groups.find((g) => g.id === activeChannelId);
    if (grp) return grp.name;
    const fr = friends.find((f) => f.id === activeChannelId);
    if (fr) return fr.name;
    return "Study Chat";
  }, [activeChannelId, groups, friends]);

  const channelMessages = useMemo(
    () => messages.filter((m) => m.channelId === activeChannelId),
    [messages, activeChannelId]
  );

  const unreadCount = useMemo(
    () => notifications.filter((n) => n.unread).length,
    [notifications]
  );

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = displayName.trim() || "JEE Aspirant";
    setDisplayName(cleanName);
    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        await supabase
          .from("profiles")
          .update({ full_name: cleanName, avatar_url: avatarUrl.trim() || null })
          .eq("id", user.id);
      }
    } catch {
      // keep local persistence even if remote update isn't needed
    }
    setProfileSavedNotice(true);
    setTimeout(() => setProfileSavedNotice(false), 1800);
  };

  const handleAvatarFile = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatarUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAttachmentFile = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPendingImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddFriend = (e: React.FormEvent) => {
    e.preventDefault();
    const code = friendCodeInput.trim().toUpperCase();
    if (!code) return;
    const name = friendNameInput.trim() || `Aspirant ${code}`;
    const newFriend: FriendItem = {
      id: `f_${code}_${Date.now()}`,
      userCode: code,
      name,
      status: "Connected on VAJRA",
      avatarUrl: "",
    };
    setFriends((prev) => [newFriend, ...prev]);
    setNotifications((prev) => [
      { id: `n_${Date.now()}`, text: `Added ${name} (${code}) to friends`, unread: true },
      ...prev,
    ]);
    setFriendCodeInput("");
    setFriendNameInput("");
    setActiveChannelId(newFriend.id);
  };

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newGroupName.trim();
    if (!name) return;
    const newGroup: GroupItem = {
      id: `g_${Date.now()}`,
      name,
      memberCodes: friends.map((f) => f.userCode),
    };
    setGroups((prev) => [...prev, newGroup]);
    setNewGroupName("");
    setActiveChannelId(newGroup.id);
  };

  const handleDeleteGroup = (groupId: string) => {
    setGroups((prev) => {
      const next = prev.filter((g) => g.id !== groupId);
      if (activeChannelId === groupId) {
        setActiveChannelId(next[0]?.id || friends[0]?.id || "");
      }
      return next;
    });
    setMessages((prev) => prev.filter((m) => m.channelId !== groupId));
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = messageText.trim();
    if (!trimmed && !pendingImageUrl) return;
    if (!activeChannelId) return;

    const msg: ChatMessage = {
      id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      channelId: activeChannelId,
      senderName: displayName,
      senderCode: userCode,
      text: trimmed,
      imageUrl: pendingImageUrl || undefined,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, msg]);
    setMessageText("");
    setPendingImageUrl("");

    try {
      await channelRef.current?.send({
        type: "broadcast",
        event: "chat_message",
        payload: msg,
      });
    } catch {
      // local message already added
    }
  };

  const handleDeleteMessage = (msgId: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== msgId));
  };

  const copyUserCode = async () => {
    try {
      await navigator.clipboard.writeText(userCode);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 1500);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-12 pt-2">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <Link
            href="/home"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition mb-1.5"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home Dashboard
          </Link>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            VAJRA Connect Hub
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Unique User ID, friends, real-time study chats, groups, media &amp; profile customization
          </p>
        </div>

        {/* Persisted Unique User ID Pill */}
        <div className="flex items-center gap-2.5 rounded-2xl border border-cyan-400/30 bg-cyan-500/10 px-4 py-2.5">
          <div>
            <p className="text-[10px] uppercase tracking-wider text-cyan-300">Your Unique ID</p>
            <p className="font-mono text-sm font-bold text-white">{userCode}</p>
          </div>
          <button
            type="button"
            onClick={copyUserCode}
            className="rounded-lg border border-cyan-400/30 bg-slate-950/80 p-2 text-cyan-300 hover:text-white transition"
            title="Copy Unique User ID"
          >
            {copiedId ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Profile Editor + Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <form
          onSubmit={handleSaveProfile}
          className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#0D1424] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5">
            <label className="relative cursor-pointer group">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt={displayName}
                  className="h-14 w-14 rounded-2xl object-cover border border-cyan-400/40"
                />
              ) : (
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 font-display text-lg font-bold text-cyan-300">
                  {displayName.slice(0, 2).toUpperCase()}
                </div>
              )}
              <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-lg bg-sky-500 text-slate-950 shadow">
                <Camera className="h-3.5 w-3.5" />
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleAvatarFile(e.target.files?.[0])}
                className="hidden"
              />
            </label>

            <div className="space-y-1.5">
              <label className="block text-[11px] uppercase tracking-wider text-slate-400">
                Display Name &amp; Profile Photo
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition"
          >
            {profileSavedNotice ? "Saved ✓" : "Save Profile"}
          </button>
        </form>

        {/* Notifications Panel */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#0D1424] p-4 sm:p-5 space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
              <Bell className="h-4 w-4 text-amber-400" /> Notifications
              {unreadCount > 0 && (
                <span className="rounded-full bg-amber-400/20 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                  {unreadCount} new
                </span>
              )}
            </h2>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={() =>
                  setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
                }
                className="text-[11px] text-sky-400 hover:underline"
              >
                Mark all read
              </button>
            )}
          </div>
          <div className="max-h-24 overflow-y-auto space-y-1.5 pr-1">
            {notifications.length === 0 ? (
              <p className="text-xs text-slate-400">No notifications yet.</p>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  className={cn(
                    "rounded-xl px-3 py-1.5 text-xs border",
                    n.unread
                      ? "border-amber-400/30 bg-amber-500/10 text-amber-100"
                      : "border-slate-800 bg-slate-950/60 text-slate-400"
                  )}
                >
                  {n.text}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Main Connect Grid: Friends & Groups Sidebar + Real-Time Chat */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-4 space-y-4">
          {/* Add Friend */}
          <form
            onSubmit={handleAddFriend}
            className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 space-y-2.5"
          >
            <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
              <UserPlus className="h-4 w-4 text-emerald-400" /> Add Friend by User ID
            </h2>
            <input
              type="text"
              value={friendCodeInput}
              onChange={(e) => setFriendCodeInput(e.target.value)}
              placeholder="Enter User ID (e.g. VJR-3019)"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
            <input
              type="text"
              value={friendNameInput}
              onChange={(e) => setFriendNameInput(e.target.value)}
              placeholder="Friend name (optional)"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-emerald-400 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-300 transition"
            >
              Add Friend
            </button>
          </form>

          {/* Friends List */}
          <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 space-y-2.5">
            <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
              <UserCheck className="h-4 w-4 text-sky-400" /> Friends ({friends.length})
            </h2>
            <div className="space-y-1.5">
              {friends.map((fr) => (
                <button
                  key={fr.id}
                  type="button"
                  onClick={() => setActiveChannelId(fr.id)}
                  className={cn(
                    "w-full rounded-xl border px-3 py-2.5 text-left transition flex items-center justify-between gap-2",
                    activeChannelId === fr.id
                      ? "border-sky-400 bg-sky-500/15 text-white"
                      : "border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700"
                  )}
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold truncate">{fr.name}</p>
                    <p className="font-mono text-[10px] text-slate-400">{fr.userCode}</p>
                  </div>
                  <MessageCircle className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                </button>
              ))}
            </div>
          </div>

          {/* Groups List + Create Group */}
          <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 space-y-3">
            <h2 className="flex items-center gap-2 font-display text-sm font-semibold text-white">
              <Users className="h-4 w-4 text-violet-400" /> Study Groups ({groups.length})
            </h2>

            <form onSubmit={handleCreateGroup} className="flex items-center gap-2">
              <input
                type="text"
                value={newGroupName}
                onChange={(e) => setNewGroupName(e.target.value)}
                placeholder="New group name..."
                className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Create group"
                className="rounded-xl bg-violet-500 p-2 text-white hover:bg-violet-400 transition"
              >
                <Plus className="h-4 w-4" />
              </button>
            </form>

            <div className="space-y-1.5">
              {groups.map((grp) => (
                <div
                  key={grp.id}
                  className={cn(
                    "flex items-center justify-between gap-2 rounded-xl border px-3 py-2 transition",
                    activeChannelId === grp.id
                      ? "border-violet-400 bg-violet-500/15 text-white"
                      : "border-slate-800 bg-slate-950/70 text-slate-300"
                  )}
                >
                  <button
                    type="button"
                    onClick={() => setActiveChannelId(grp.id)}
                    className="flex-1 text-left text-xs font-semibold truncate"
                  >
                    {grp.name}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteGroup(grp.id)}
                    aria-label={`Delete group ${grp.name}`}
                    className="rounded-lg p-1 text-slate-400 hover:bg-red-500/15 hover:text-red-300 transition"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Room */}
        <div className="lg:col-span-8 rounded-2xl border border-slate-800 bg-[#0D1424] p-4 sm:p-5 flex flex-col justify-between min-h-[460px]">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <div>
              <h2 className="font-display text-base font-bold text-white">{activeChannelTitle}</h2>
              <p className="text-[11px] text-slate-400">
                Real-time study room · Text &amp; image sharing enabled
              </p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto py-4 space-y-3 max-h-[360px]">
            {channelMessages.length === 0 ? (
              <p className="py-12 text-center text-xs text-slate-400">
                No messages in this chat yet. Start the conversation below.
              </p>
            ) : (
              channelMessages.map((m) => {
                const isMine = m.senderCode === userCode;
                return (
                  <div
                    key={m.id}
                    className={cn(
                      "group rounded-2xl p-3.5 max-w-[85%] space-y-1.5 border",
                      isMine
                        ? "ml-auto border-sky-400/30 bg-sky-500/15 text-white"
                        : "mr-auto border-slate-800 bg-slate-950/80 text-slate-100"
                    )}
                  >
                    <div className="flex items-center justify-between gap-3 text-[10px] text-slate-400">
                      <span className="font-mono font-semibold text-cyan-300">
                        {m.senderName} ({m.senderCode}) · {m.timestamp}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteMessage(m.id)}
                        aria-label="Delete message"
                        className="text-slate-500 hover:text-red-300 transition"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                    {m.text && <p className="text-xs sm:text-sm leading-relaxed">{m.text}</p>}
                    {m.imageUrl && (
                      <img
                        src={m.imageUrl}
                        alt="Shared study attachment"
                        className="max-h-52 rounded-xl object-contain border border-white/10"
                      />
                    )}
                  </div>
                );
              })
            )}
          </div>

          {pendingImageUrl && (
            <div className="mb-2 flex items-center justify-between rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200">
              <span>Image attached ready to send</span>
              <button
                type="button"
                onClick={() => setPendingImageUrl("")}
                className="text-red-300 hover:underline"
              >
                Remove
              </button>
            </div>
          )}

          <form onSubmit={handleSendMessage} className="flex items-center gap-2 pt-2 border-t border-slate-800">
            <label className="cursor-pointer rounded-xl border border-slate-700 bg-slate-950 p-2.5 text-slate-300 hover:border-sky-400 hover:text-white transition">
              <ImageIcon className="h-4 w-4" />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleAttachmentFile(e.target.files?.[0])}
                className="hidden"
              />
            </label>

            <input
              type="text"
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Write a message or doubt..."
              className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 hover:bg-sky-400 transition"
            >
              <Send className="h-4 w-4" />
              <span>Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
// ===== [END SECTION] =====
