// ===== [SECTION: APP / protected / connect / page] =====
"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Send,
  Users,
  MessageSquare,
  Plus,
  Hash,
  ImagePlus,
  Trash2,
  UserPlus,
  Copy,
  Check,
  ArrowLeft,
  X,
  Bell,
  RefreshCw,
  Search,
  Home,
} from "lucide-react";
import { copyToClipboard } from "@/lib/vajra/copyToClipboard";

interface SocialFriend {
  requestId: string;
  vajraId: string;
  name: string;
}

interface FriendRequestRow {
  id: string;
  sender_vajra_id: string;
  sender_name: string;
  receiver_vajra_id: string;
  receiver_name: string;
  status: string;
}

interface SocialGroup {
  id: string;
  name: string;
  created_by_vajra_id: string;
  members: string[];
}

interface ChatMsg {
  id: string;
  channel_id: string;
  sender_vajra_id: string;
  sender_name: string;
  text: string;
  image_data_url?: string | null;
  created_at: string;
}

function dmChannelId(idA: string, idB: string): string {
  return "dm_" + [idA, idB].sort().join("_");
}

function ConnectWorkspace() {
  const searchParams = useSearchParams();
  const discussTitle = searchParams.get("discuss");

  const [me, setMe] = useState<{ vajraId: string; name: string } | null>(null);
  const [dbReady, setDbReady] = useState(true);
  const [friends, setFriends] = useState<SocialFriend[]>([]);
  const [incoming, setIncoming] = useState<FriendRequestRow[]>([]);
  const [outgoing, setOutgoing] = useState<FriendRequestRow[]>([]);
  const [groups, setGroups] = useState<SocialGroup[]>([
    {
      id: "room-jee-doubts",
      name: "JEE Doubts & Tough Qs",
      created_by_vajra_id: "SYSTEM",
      members: [],
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [activeTarget, setActiveTarget] = useState<{
    type: "friend" | "group";
    id: string;
    channelId: string;
    title: string;
    subtitle: string;
  } | null>(null);

  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [draft, setDraft] = useState("");
  const [imagePreview, setImagePreview] = useState("");

  const [showAddFriend, setShowAddFriend] = useState(false);
  const [targetIdInput, setTargetIdInput] = useState("");
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  const [showNewGroup, setShowNewGroup] = useState(false);
  const [groupNameInput, setGroupNameInput] = useState("");
  const [selectedGroupMemberIds, setSelectedGroupMemberIds] = useState<string[]>([]);
  const [groupMembersInput, setGroupMembersInput] = useState("");
  const [copiedId, setCopiedId] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  const showToast = (ok: boolean, msg: string) => {
    setFeedback({ ok, msg });
    setTimeout(() => setFeedback(null), 3000);
  };

  const loadSocial = useCallback(async (channelId?: string) => {
    try {
      const q = channelId ? "?channelId=" + encodeURIComponent(channelId) : "";
      const res = await fetch("/api/social" + q, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setDbReady(Boolean(data.dbReady));
      if (data.me) setMe({ vajraId: data.me.vajraId, name: data.me.name });
      if (Array.isArray(data.friends)) setFriends(data.friends);
      if (Array.isArray(data.pendingIncoming)) setIncoming(data.pendingIncoming);
      if (Array.isArray(data.pendingOutgoing)) setOutgoing(data.pendingOutgoing);
      const defaultRoom: SocialGroup = {
        id: "room-jee-doubts",
        name: "JEE Doubts & Tough Qs",
        created_by_vajra_id: "SYSTEM",
        members: [],
      };
      const serverGroups: SocialGroup[] = Array.isArray(data.groups) ? data.groups : [];
      const hasDefault = serverGroups.some((g) => g.id === "room-jee-doubts");
      setGroups(hasDefault ? serverGroups : [defaultRoom, ...serverGroups]);
      if (channelId && Array.isArray(data.messages)) {
        setMessages(data.messages);
      }
    } catch {
      // ignore transient network errors
    }
  }, []);

  useEffect(() => {
    void loadSocial(activeTarget?.channelId);
    const intervalMs = activeTarget?.channelId ? 12000 : 30000;
    const timer = setInterval(() => {
      if (typeof document !== "undefined" && document.visibilityState === "visible") {
        void loadSocial(activeTarget?.channelId);
      }
    }, intervalMs);
    const onVisible = () => {
      if (document.visibilityState === "visible") {
        void loadSocial(activeTarget?.channelId);
      }
    };
    window.addEventListener("focus", onVisible);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", onVisible);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [loadSocial, activeTarget?.channelId]);

  useEffect(() => {
    if (discussTitle) {
      setActiveTarget({
        type: "group",
        id: "room-jee-doubts",
        channelId: "room-jee-doubts",
        title: "JEE Doubts & Tough Qs",
        subtitle: "Public Study Room Â· Live",
      });
      setDraft("Discussing: " + discussTitle + " â€” ");
    }
  }, [discussTitle]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, activeTarget?.channelId]);

  const handleManualRefresh = async () => {
    setRefreshing(true);
    await loadSocial(activeTarget?.channelId);
    setTimeout(() => setRefreshing(false), 350);
  };

  const handleSendFriendRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = targetIdInput.trim().toUpperCase();
    if (!clean) return;
    const res = await fetch("/api/social", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "send_request", targetVajraId: clean }),
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(false, data.error || "Could not send request.");
      return;
    }
    showToast(true, "Friend request sent to " + (data.targetName || clean));
    setTargetIdInput("");
    setShowAddFriend(false);
    void loadSocial(activeTarget?.channelId);
  };

  const handleRespondRequest = async (
    requestId: string,
    decision: "accepted" | "declined"
  ) => {
    await fetch("/api/social", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "respond_request", requestId, decision }),
    });
    showToast(
      true,
      decision === "accepted" ? "Friend request accepted!" : "Request declined."
    );
    void loadSocial(activeTarget?.channelId);
  };

  const handleRemoveFriend = async (friendVajraId: string) => {
    await fetch("/api/social", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "remove_friend", friendVajraId }),
    });
    if (activeTarget?.id === friendVajraId) setActiveTarget(null);
    void loadSocial();
  };

  const toggleGroupMemberChip = (vajraId: string) => {
    setSelectedGroupMemberIds((prev) =>
      prev.includes(vajraId)
        ? prev.filter((id) => id !== vajraId)
        : [...prev, vajraId]
    );
  };

  const handleCreateGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupNameInput.trim()) return;
    const typedIds = groupMembersInput
      .split(",")
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);
    const memberIds = Array.from(new Set([...selectedGroupMemberIds, ...typedIds]));

    const res = await fetch("/api/social", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "create_group",
        name: groupNameInput.trim(),
        memberIds,
      }),
    });
    const data = await res.json();
    if (res.ok && data.group) {
      setGroupNameInput("");
      setGroupMembersInput("");
      setSelectedGroupMemberIds([]);
      setShowNewGroup(false);
      setActiveTarget({
        type: "group",
        id: data.group.id,
        channelId: data.group.id,
        title: data.group.name,
        subtitle: "Study Group Â· Live",
      });
      void loadSocial(data.group.id);
    } else {
      showToast(false, data.error || "Could not create group");
    }
  };

  const handleDeleteGroup = async (groupId: string) => {
    await fetch("/api/social", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "delete_group", groupId }),
    });
    if (activeTarget?.id === groupId) setActiveTarget(null);
    void loadSocial();
  };

  const handleSelectImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTarget || (!draft.trim() && !imagePreview)) return;
    const textToSend = draft.trim();
    const imgToSend = imagePreview;
    setDraft("");
    setImagePreview("");

    const res = await fetch("/api/social", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "send_message",
        channelId: activeTarget.channelId,
        text: textToSend,
        imageDataUrl: imgToSend || null,
      }),
    });
    const data = await res.json();
    if (res.ok && data.message) {
      setMessages((prev) => [...prev, data.message]);
    } else {
      showToast(false, data.error || "Message failed to send");
    }
  };

  const handleDeleteMessage = async (messageId: string) => {
    setMessages((prev) => prev.filter((m) => m.id !== messageId));
    await fetch("/api/social", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "delete_message", messageId }),
    });
  };

  const copyMyId = async () => {
    if (!me?.vajraId) return;
    const ok = await copyToClipboard(me.vajraId);
    setCopiedId(ok);
    if (ok) showToast(true, `Copied your ID: ${me.vajraId}`);
    setTimeout(() => setCopiedId(false), 1800);
  };

  const filteredFriends = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return friends;
    return friends.filter(
      (f) =>
        f.name.toLowerCase().includes(q) || f.vajraId.toLowerCase().includes(q)
    );
  }, [friends, searchQuery]);

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return groups;
    return groups.filter((g) => g.name.toLowerCase().includes(q));
  }, [groups, searchQuery]);

  return (
    <div className="mx-auto max-w-5xl space-y-2.5">
      {!dbReady && (
        <div className="rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-2 text-xs text-amber-200">
          Run{" "}
          <code className="font-mono text-white">
            supabase/migrations/005_social_and_mock_fix.sql
          </code>{" "}
          in Supabase SQL Editor to activate cross-account friend requests &amp; live chats.
        </div>
      )}

      {feedback && (
        <div
          className={
            feedback.ok
              ? "rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200"
              : "rounded-xl border border-red-500/40 bg-red-500/15 px-4 py-2 text-xs font-semibold text-red-200"
          }
        >
          {feedback.msg}
        </div>
      )}

      <div className="h-[calc(100dvh-7.25rem)] min-h-[480px] flex flex-col md:flex-row overflow-hidden rounded-2xl border border-slate-800 bg-[#0D1424] shadow-xl">
        {/* LEFT DIRECTORY PANE */}
        <aside
          className={
            activeTarget
              ? "hidden md:flex md:w-[330px] shrink-0 flex-col border-r border-slate-800 bg-[#080D1A]"
              : "flex w-full md:w-[330px] shrink-0 flex-col border-r border-slate-800 bg-[#080D1A]"
          }
        >
          <div className="border-b border-white/[0.08] bg-[#060A15]/90 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Link
                  href="/home"
                  title="Back to Home"
                  className="flex h-7 w-7 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:border-sky-400/40 hover:text-white transition"
                >
                  <Home className="h-3.5 w-3.5" />
                </Link>
                <h1 className="font-display text-lg font-bold text-white">Connect</h1>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleManualRefresh}
                  title="Sync messages & requests"
                  className="rounded-lg border border-slate-800 bg-slate-900 p-1.5 text-slate-400 hover:text-white transition"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
                </button>
                <button
                  type="button"
                  onClick={copyMyId}
                  title="Copy your Unique VIRTUS ID"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-[11px] font-mono text-cyan-300 hover:border-cyan-400/40 transition"
                >
                  {copiedId ? <Check className="h-3 w-3 text-emerald-300" /> : <Copy className="h-3 w-3" />}
                  {me?.vajraId ?? "VJR-..."}
                </button>
              </div>
            </div>

            {/* Quick Search */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search friends or groups..."
                className="w-full rounded-xl border border-slate-800 bg-slate-950 pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowAddFriend((v) => !v);
                  setShowNewGroup(false);
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 transition"
              >
                <UserPlus className="h-3.5 w-3.5" /> Add Friend
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowNewGroup((v) => !v);
                  setShowAddFriend(false);
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-sky-500/15 border border-sky-400/30 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/25 transition"
              >
                <Plus className="h-3.5 w-3.5" /> New Group
              </button>
            </div>

            {showAddFriend && (
              <form onSubmit={handleSendFriendRequest} className="space-y-2 pt-1">
                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={targetIdInput}
                    onChange={(e) => setTargetIdInput(e.target.value)}
                    placeholder="Peer VIRTUS ID (VJR-XXXXXX)"
                    className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white focus:border-emerald-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
                  >
                    Send
                  </button>
                </div>
                <p className="text-[10px] text-slate-400">
                  Your peer receives a request and unlocks chat once they accept.
                </p>
              </form>
            )}

            {showNewGroup && (
              <form onSubmit={handleCreateGroup} className="space-y-2 pt-1">
                <input
                  type="text"
                  value={groupNameInput}
                  onChange={(e) => setGroupNameInput(e.target.value)}
                  placeholder="Group name (e.g. JEE 2027 Sprint)"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white focus:border-sky-400 focus:outline-none"
                />

                {friends.length > 0 && (
                  <div className="space-y-1">
                    <p className="text-[10px] text-slate-400">Tap friends to include:</p>
                    <div className="flex flex-wrap gap-1.5 max-h-20 overflow-y-auto">
                      {friends.map((f) => {
                        const picked = selectedGroupMemberIds.includes(f.vajraId);
                        return (
                          <button
                            key={f.vajraId}
                            type="button"
                            onClick={() => toggleGroupMemberChip(f.vajraId)}
                            className={
                              picked
                                ? "rounded-lg border border-sky-400 bg-sky-500/20 px-2 py-0.5 text-[10px] font-semibold text-sky-200"
                                : "rounded-lg border border-slate-800 bg-slate-950 px-2 py-0.5 text-[10px] text-slate-400 hover:text-white"
                            }
                          >
                            {picked ? "âœ“ " : "+ "}
                            {f.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={groupMembersInput}
                    onChange={(e) => setGroupMembersInput(e.target.value)}
                    placeholder="Or extra IDs (comma-separated)"
                    className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white focus:border-sky-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400"
                  >
                    Create
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-800/60">
            {/* INCOMING FRIEND REQUESTS */}
            {incoming.length > 0 && (
              <div className="p-2.5 space-y-2 bg-amber-500/5">
                <p className="px-2 text-[10px] font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1">
                  <Bell className="h-3 w-3" /> Friend Requests ({incoming.length})
                </p>
                {incoming.map((req) => (
                  <div
                    key={req.id}
                    className="rounded-xl border border-amber-500/30 bg-slate-950/90 p-2.5 space-y-2"
                  >
                    <div>
                      <p className="text-xs font-semibold text-white">{req.sender_name}</p>
                      <p className="text-[10px] font-mono text-slate-400">
                        {req.sender_vajra_id}
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleRespondRequest(req.id, "accepted")}
                        className="rounded-lg bg-emerald-500 py-1 text-[11px] font-semibold text-slate-950 hover:bg-emerald-400"
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRespondRequest(req.id, "declined")}
                        className="rounded-lg border border-slate-700 bg-slate-900 py-1 text-[11px] font-medium text-slate-300 hover:text-white"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* OUTGOING PENDING REQUESTS */}
            {outgoing.length > 0 && (
              <div className="p-2.5 space-y-1">
                <p className="px-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  Sent Requests ({outgoing.length})
                </p>
                {outgoing.map((req) => (
                  <div
                    key={req.id}
                    className="flex items-center justify-between rounded-xl px-2.5 py-1.5 text-xs text-slate-400"
                  >
                    <span className="truncate">
                      {req.receiver_name || req.receiver_vajra_id}
                    </span>
                    <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] text-amber-300">
                      Pending
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* ACCEPTED FRIENDS LIST */}
            <div className="p-2.5 space-y-1">
              <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Friends ({filteredFriends.length})
              </p>
              {filteredFriends.length === 0 ? (
                <p className="px-2 py-2 text-xs text-slate-500">
                  {searchQuery
                    ? "No matching friends."
                    : "No connected friends yet. Send a request using a peer's VIRTUS ID."}
                </p>
              ) : (
                filteredFriends.map((f) => {
                  const chId = me ? dmChannelId(me.vajraId, f.vajraId) : f.vajraId;
                  const selected = activeTarget?.channelId === chId;
                  return (
                    <div
                      key={f.vajraId}
                      className={
                        selected
                          ? "flex items-center justify-between rounded-xl bg-emerald-500/15 border border-emerald-400/35 px-3 py-2.5"
                          : "flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-slate-900 transition"
                      }
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveTarget({
                            type: "friend",
                            id: f.vajraId,
                            channelId: chId,
                            title: f.name,
                            subtitle: "Direct Chat Â· " + f.vajraId,
                          });
                          void loadSocial(chId);
                        }}
                        className="flex-1 text-left min-w-0"
                      >
                        <p className="truncate text-xs sm:text-sm font-semibold text-white">
                          {f.name}
                        </p>
                        <p className="text-[10px] font-mono text-slate-400">{f.vajraId}</p>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveFriend(f.vajraId)}
                        title="Remove friend"
                        className="p-1 text-slate-500 hover:text-red-400 transition"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* STUDY GROUPS */}
            <div className="p-2.5 space-y-1">
              <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Study Rooms ({filteredGroups.length})
              </p>
              {filteredGroups.map((g) => {
                const selected = activeTarget?.channelId === g.id;
                return (
                  <div
                    key={g.id}
                    className={
                      selected
                        ? "flex items-center justify-between rounded-xl bg-sky-500/15 border border-sky-400/35 px-3 py-2.5"
                        : "flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-slate-900 transition"
                    }
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTarget({
                          type: "group",
                          id: g.id,
                          channelId: g.id,
                          title: g.name,
                          subtitle: "Study Room Â· Live",
                        });
                        void loadSocial(g.id);
                      }}
                      className="flex-1 text-left min-w-0 flex items-center gap-2"
                    >
                      <Hash className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                      <span className="truncate text-xs sm:text-sm font-semibold text-white">
                        {g.name}
                      </span>
                    </button>
                    {g.id !== "room-jee-doubts" &&
                      g.created_by_vajra_id === me?.vajraId && (
                        <button
                          type="button"
                          onClick={() => handleDeleteGroup(g.id)}
                          title="Delete group"
                          className="p-1 text-slate-500 hover:text-red-400 transition"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* RIGHT CHAT PANE */}
        <section
          className={
            activeTarget
              ? "flex flex-1 flex-col bg-[#0D1424] min-w-0"
              : "hidden md:flex flex-1 flex-col items-center justify-center bg-[#0D1424] p-6 text-center"
          }
        >
          {!activeTarget ? (
            <div className="max-w-sm space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
                <Users className="h-6 w-6" />
              </div>
              <h2 className="font-display text-lg font-bold text-white">
                Select a Friend or Study Room
              </h2>
              <p className="text-xs leading-relaxed text-slate-400">
                Share your Unique VIRTUS ID (
                <span className="font-mono text-slate-300">{me?.vajraId ?? "..."}</span>
                ) or open <strong className="text-slate-200">JEE Doubts &amp; Tough Qs</strong> on the left to solve problems together in real time.
              </p>
            </div>
          ) : (
            <>
              <div className="border-b border-slate-800 px-4 py-3 flex items-center justify-between gap-2 bg-[#080D1A]">
                <div className="flex items-center gap-2.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => setActiveTarget(null)}
                    aria-label="Back to conversations"
                    className="md:hidden rounded-lg border border-slate-800 p-1.5 text-slate-300 hover:text-white"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-white">
                      {activeTarget.title}
                    </p>
                    <p className="flex items-center gap-1.5 text-[11px] text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {activeTarget.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-1.5">
                    <MessageSquare className="h-6 w-6 opacity-40" />
                    <p className="text-xs">
                      Send a message or question photo to start the discussion
                    </p>
                  </div>
                ) : (
                  messages.map((m) => {
                    const mine = m.sender_vajra_id === me?.vajraId;
                    const timeLabel = m.created_at
                      ? new Date(m.created_at).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })
                      : "";
                    return (
                      <div
                        key={m.id}
                        className={mine ? "flex justify-end" : "flex justify-start"}
                      >
                        <div
                          className={
                            mine
                              ? "max-w-[82%] rounded-2xl rounded-br-sm bg-sky-500 px-3.5 py-2 text-xs sm:text-sm text-slate-950 font-medium space-y-1.5 break-words"
                              : "max-w-[82%] rounded-2xl rounded-bl-sm border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs sm:text-sm text-slate-100 space-y-1.5 break-words"
                          }
                        >
                          <div className="flex items-center justify-between gap-3">
                            {!mine && (
                              <span className="text-[10px] font-semibold text-sky-400">
                                {m.sender_name}
                              </span>
                            )}
                            {mine && (
                              <button
                                type="button"
                                onClick={() => handleDeleteMessage(m.id)}
                                title="Delete message"
                                className="opacity-65 hover:opacity-100 ml-auto"
                              >
                                <Trash2 className="h-3 w-3" />
                              </button>
                            )}
                          </div>

                          {m.image_data_url && (
                            <img
                              src={m.image_data_url}
                              alt="Shared attachment"
                              className="max-h-56 rounded-xl object-contain border border-black/15"
                            />
                          )}

                          {m.text && (
                            <p className="leading-relaxed whitespace-pre-wrap break-words">
                              {m.text}
                            </p>
                          )}

                          <p
                            className={
                              mine
                                ? "text-[9px] text-slate-900/75 text-right"
                                : "text-[9px] text-slate-500 text-right"
                            }
                          >
                            {timeLabel}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={bottomRef} />
              </div>

              {imagePreview && (
                <div className="border-t border-slate-800 bg-slate-950 px-4 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="h-12 w-12 rounded-lg object-cover border border-slate-700"
                    />
                    <span className="text-xs text-slate-300">Image attached</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setImagePreview("")}
                    className="text-slate-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              <form
                onSubmit={handleSendMessage}
                className="border-t border-white/[0.08] p-3 flex items-center gap-2 bg-[#060A15]/95 backdrop-blur-xl safe-bottom"
              >
                <label
                  title="Send image"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-800 bg-slate-950 text-slate-300 hover:border-sky-400/40 hover:text-sky-300 transition"
                >
                  <ImagePlus className="h-4 w-4" />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleSelectImage}
                    className="hidden"
                  />
                </label>

                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />

                <button
                  type="submit"
                  aria-label="Send"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-slate-950 hover:bg-sky-400 active:scale-95 transition"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default function ConnectPage() {
  return (
    <Suspense
      fallback={
        <div className="p-6 text-xs text-slate-400">Loading Connect...</div>
      }
    >
      <ConnectWorkspace />
    </Suspense>
  );
}
// ===== [END SECTION] =====

