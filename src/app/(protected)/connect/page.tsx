/* eslint-disable @next/next/no-img-element */
"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import {
  ConnectCardBubble,
  encodeVajraCard,
  parseVajraCard,
  type CardVoteSummary,
  type PyqCardPayload,
} from "@/components/connect/ConnectCardBubble";
import { getStoreItem } from "@/config/store.config";
import { playVajraChime } from "@/lib/vajra/soundEngine";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Camera,
  Check,
  Copy,
  Eraser,
  Flag,
  Hash,
  Home,
  ImagePlus,
  Info,
  LogOut,
  MoreVertical,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Send,
  Smile,
  Trash2,
  UserPlus,
  Users,
  X,
  BarChart2,
  BookOpen,
  Flame,
  Headphones,
  Share2,
  Sigma,
  Sparkles,
} from "lucide-react";
import { copyToClipboard } from "@/lib/vajra/copyToClipboard";

interface MeInfo {
  userId: string;
  vajraId: string;
  name: string;
  username: string;
  avatar: string;
}

interface SocialFriend {
  requestId: string;
  vajraId: string;
  name: string;
  username: string;
  avatar: string;
  equippedFrame?: string;
  equippedTitle?: string;
  studentClass: string;
  coaching: string;
}

interface FriendRequestRow {
  id: string;
  sender_vajra_id: string;
  sender_name: string;
  sender_avatar?: string;
  sender_frame?: string;
  sender_title?: string;
  receiver_vajra_id: string;
  receiver_name: string;
  receiver_avatar?: string;
  status: string;
}

interface SocialGroup {
  id: string;
  name: string;
  description?: string;
  icon_data_url?: string;
  created_by_vajra_id: string;
  members: string[];
}

interface ChatMsg {
  id: string;
  channel_id: string;
  sender_vajra_id: string;
  sender_name: string;
  sender_avatar?: string;
  text: string;
  edited?: boolean;
  image_data_url?: string | null;
  created_at: string;
}

interface DirectoryUser {
  vajraId: string;
  name: string;
  username: string;
  studentClass: string;
  coaching: string;
  avatar: string;
}

const QUICK_EMOJIS = ["👍", "🔥", "🎯", "💡", "🙌", "⚡", "📐", "✅", "😂", "🤝"];
const REPORT_REASONS = [
  "Spam or unwanted messages",
  "Harassment or abusive language",
  "Sharing inappropriate content",
  "Impersonation / fake account",
];

function dmChannelId(idA: string, idB: string): string {
  return "dm_" + [idA, idB].sort().join("_");
}

function formatMsgTime(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
}

function formatDateDivider(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  const now = new Date();
  if (d.toDateString() === now.toDateString()) return "Today";
  const yest = new Date(now);
  yest.setDate(now.getDate() - 1);
  if (d.toDateString() === yest.toDateString()) return "Yesterday";
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function compressImageFile(file: File, maxDim = 900, quality = 0.78): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(String(reader.result || ""));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) { resolve(String(reader.result || "")); return; }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

function AvatarCircle({ name, avatar, size = "md" }: { name: string; avatar?: string; size?: "sm" | "md" | "lg" }) {
  const dim = size === "sm" ? "h-8 w-8 text-xs" : size === "lg" ? "h-12 w-12 text-base" : "h-10 w-10 text-sm";
  if (avatar) {
    return <img src={avatar} alt={name} className={`${dim} shrink-0 rounded-full object-cover border border-sky-400/35`} />;
  }
  return (
    <div className={`${dim} shrink-0 flex items-center justify-center rounded-full bg-gradient-to-br from-sky-500/25 to-indigo-500/30 border border-sky-400/30 font-bold text-sky-300`}>
      {(name || "S").trim().charAt(0).toUpperCase()}
    </div>
  );
}

function ConnectWorkspace() {
  const searchParams = useSearchParams();
  const discussTitle = searchParams.get("discuss");

  const [me, setMe] = useState<MeInfo | null>(null);
  const [friends, setFriends] = useState<SocialFriend[]>([]);
  const [incoming, setIncoming] = useState<FriendRequestRow[]>([]);
  const [outgoing, setOutgoing] = useState<FriendRequestRow[]>([]);
  const [groups, setGroups] = useState<SocialGroup[]>([]);
  const [messages, setMessages] = useState<ChatMsg[]>([]);

  const [sidebarQuery, setSidebarQuery] = useState("");
  const [activeTarget, setActiveTarget] = useState<{ type: "friend" | "group"; id: string; channelId: string } | null>(null);

  const [draft, setDraft] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const [showEmojiBar, setShowEmojiBar] = useState(false);
  const [editingMsg, setEditingMsg] = useState<ChatMsg | null>(null);
  const [replyToMsg, setReplyToMsg] = useState<ChatMsg | null>(null);
  const [showInChatSearch, setShowInChatSearch] = useState(false);
  const [inChatSearch, setInChatSearch] = useState("");
  const [msgReactions, setMsgReactions] = useState<Record<string, Record<string, number>>>(() => {
    if (typeof window === "undefined") return {};
    try { return JSON.parse(localStorage.getItem("vajra_chat_reactions_v1") || "{}"); } catch { return {}; }
  });
  const [showMathBar, setShowMathBar] = useState(false);
  const [showPyqModal, setShowPyqModal] = useState(false);
  const [pyqSearch, setPyqSearch] = useState("");
  const [pyqSubject, setPyqSubject] = useState<"all" | "physics" | "chemistry" | "mathematics">("all");
  const [pyqResults, setPyqResults] = useState<Omit<PyqCardPayload, "type" | "cardId">[]>([]);
  const [pyqLoading, setPyqLoading] = useState(false);

  const [showPollModal, setShowPollModal] = useState(false);
  const [pollQuestion, setPollQuestion] = useState("");
  const [pollOptions, setPollOptions] = useState(["", "", ""]);

  const [cardVotes, setCardVotes] = useState<Record<string, CardVoteSummary>>({});

  const loadCardVotes = useCallback(async (chId: string) => {
    if (!chId) return;
    try {
      const res = await fetch(`/api/social/card?mode=votes&channelId=${encodeURIComponent(chId)}`, { cache: "no-store" });
      if (!res.ok) return;
      const d = await res.json();
      if (d.votes && typeof d.votes === "object") setCardVotes(d.votes);
    } catch {}
  }, []);

  const searchPyqsForChat = useCallback(async (q: string, sub: string) => {
    setPyqLoading(true);
    try {
      const res = await fetch(
        `/api/social/card?mode=searchPyq&q=${encodeURIComponent(q)}&subject=${encodeURIComponent(sub)}`,
        { cache: "no-store" }
      );
      if (!res.ok) return;
      const d = await res.json();
      setPyqResults(Array.isArray(d.items) ? d.items : []);
    } finally {
      setPyqLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!activeTarget?.channelId) return;
    void loadCardVotes(activeTarget.channelId);
  }, [activeTarget?.channelId, messages.length, loadCardVotes]);

  useEffect(() => {
    if (!showPyqModal) return;
    const t = setTimeout(() => void searchPyqsForChat(pyqSearch, pyqSubject), 220);
    return () => clearTimeout(t);
  }, [showPyqModal, pyqSearch, pyqSubject, searchPyqsForChat]);

  const sendStudyCard = async (encoded: string, successLabel: string) => {
    if (!activeTarget?.channelId) return;
    try {
      await postSocial({ action: "send_card", channelId: activeTarget.channelId, text: encoded });
      playVajraChime("send");
      showToast(true, successLabel);
      await fetchSocial(activeTarget.channelId, false);
    } catch (err) {
      showToast(false, (err as Error).message);
    }
  };

  const QUICK_MATH_SNIPPETS = [
    { label: "x^2", insert: "$x^2$" },
    { label: "a/b", insert: "$\\frac{a}{b}$" },
    { label: "sqrt", insert: "$\\sqrt{x}$" },
    { label: "int", insert: "$\\int_{a}^{b} f(x)\,dx$" },
    { label: "vec", insert: "$\\vec{F}$" },
    { label: "theta", insert: "$\\theta$" },
    { label: "Delta", insert: "$\\Delta$" },
    { label: "pi", insert: "$\\pi$" },
    { label: "inf", insert: "$\\infty$" },
  ];

  const toggleReaction = (msgId: string, emoji: string) => {
    playVajraChime("click");
    setMsgReactions((prev) => {
      const cur = { ...(prev[msgId] || {}) };
      cur[emoji] = cur[emoji] ? 0 : 1;
      if (!cur[emoji]) delete cur[emoji];
      const next = { ...prev, [msgId]: cur };
      try { localStorage.setItem("vajra_chat_reactions_v1", JSON.stringify(next)); } catch {}
      return next;
    });
  };
  const [editDraft, setEditDraft] = useState("");
  const [nowTick, setNowTick] = useState(Date.now());
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  // Modals & menus
  const [showAddFriend, setShowAddFriend] = useState(false);
  const [friendSearchInput, setFriendSearchInput] = useState("");
  const [directoryUsers, setDirectoryUsers] = useState<DirectoryUser[]>([]);
  const [searchingUsers, setSearchingUsers] = useState(false);

  const [showNewGroup, setShowNewGroup] = useState(false);
  const [groupNameInput, setGroupNameInput] = useState("");
  const [groupDescInput, setGroupDescInput] = useState("");
  const [groupIconInput, setGroupIconInput] = useState("");
  const [selectedGroupMembers, setSelectedGroupMembers] = useState<string[]>([]);

  const [showChatMenu, setShowChatMenu] = useState(false);
  const [showGroupInfo, setShowGroupInfo] = useState(false);
  const [editGroupName, setEditGroupName] = useState("");
  const [editGroupDesc, setEditGroupDesc] = useState("");
  const [editGroupIcon, setEditGroupIcon] = useState("");

  const [reportTarget, setReportTarget] = useState<{ vajraId: string; name: string } | null>(null);
  const [reportReason, setReportReason] = useState(REPORT_REASONS[0]);
  const [reportDetails, setReportDetails] = useState("");

  const [copiedId, setCopiedId] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [toast, setToast] = useState<{ ok: boolean; msg: string } | null>(null);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const messagesBoxRef = useRef<HTMLDivElement | null>(null);
  const isNearBottomRef = useRef(true);
  const prevScrollKeyRef = useRef<string>("");
  const [showJumpLatest, setShowJumpLatest] = useState(false);
  const chatImgInputRef = useRef<HTMLInputElement | null>(null);

  const showToast = useCallback((ok: boolean, msg: string) => {
    setToast({ ok, msg });
    setTimeout(() => setToast(null), 3200);
  }, []);

  const fetchSocial = useCallback(async (channelId?: string, manual = false) => {
    if (manual) setRefreshing(true);
    try {
      const qs = channelId ? `?channelId=${encodeURIComponent(channelId)}` : "";
      const res = await fetch(`/api/social${qs}`, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setMe(data.me || null);
      setFriends(Array.isArray(data.friends) ? data.friends : []);
      setIncoming(Array.isArray(data.pendingIncoming) ? data.pendingIncoming : []);
      setOutgoing(Array.isArray(data.pendingOutgoing) ? data.pendingOutgoing : []);
      setGroups(Array.isArray(data.groups) ? data.groups : []);
      if (channelId) {
        setMessages(Array.isArray(data.messages) ? data.messages : []);
      }
    } finally {
      if (manual) setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void fetchSocial(activeTarget?.channelId);
  }, [fetchSocial, activeTarget?.channelId]);

  // Live polling every 4s for real-time feel + 15s tick for 2-min edit window
  useEffect(() => {
    const poll = setInterval(() => {
      if (document.visibilityState === "visible") {
        void fetchSocial(activeTarget?.channelId);
      }
    }, 6000);
    const clock = setInterval(() => setNowTick(Date.now()), 15000);
    return () => { clearInterval(poll); clearInterval(clock); };
  }, [fetchSocial, activeTarget?.channelId]);

  // Handle ?discuss= deep link from PYQ Arena
  useEffect(() => {
    if (discussTitle && groups.length > 0 && !activeTarget) {
      const room = groups.find((g) => g.id === "room-jee-doubts") || groups[0];
      if (room) {
        setActiveTarget({ type: "group", id: room.id, channelId: room.id });
        setDraft(`Can someone help me solve this PYQ: ${discussTitle}?`);
      }
    }
  }, [discussTitle, groups, activeTarget]);

  useEffect(() => {
    const lastId = messages[messages.length - 1]?.id || "";
    const chan = activeTarget?.channelId || "";
    const key = `${chan}|${messages.length}|${lastId}`;
    if (key === prevScrollKeyRef.current) return;
    const switchedChannel = !prevScrollKeyRef.current.startsWith(chan + "|");
    prevScrollKeyRef.current = key;
    if (switchedChannel || isNearBottomRef.current) {
      requestAnimationFrame(() => {
        const box = messagesBoxRef.current;
        if (box) box.scrollTop = box.scrollHeight;
      });
    }
  }, [messages, activeTarget?.channelId]);

  // Live student search when Add Friend modal opens or query changes
  useEffect(() => {
    if (!showAddFriend) return;
    let active = true;
    setSearchingUsers(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/social?searchUsers=${encodeURIComponent(friendSearchInput.trim())}`, { cache: "no-store" });
        if (res.ok && active) {
          const j = await res.json();
          setDirectoryUsers(Array.isArray(j.users) ? j.users : []);
        }
      } finally {
        if (active) setSearchingUsers(false);
      }
    }, 220);
    return () => { active = false; clearTimeout(timer); };
  }, [showAddFriend, friendSearchInput]);

  const activeFriend = useMemo(
    () => (activeTarget?.type === "friend" ? friends.find((f) => f.vajraId === activeTarget.id) || null : null),
    [activeTarget, friends]
  );
  const activeGroup = useMemo(
    () => (activeTarget?.type === "group" ? groups.find((g) => g.id === activeTarget.id) || null : null),
    [activeTarget, groups]
  );

  const filteredFriends = useMemo(() => {
    const q = sidebarQuery.trim().toLowerCase();
    if (!q) return friends;
    return friends.filter((f) => f.name.toLowerCase().includes(q) || f.vajraId.toLowerCase().includes(q) || f.username.toLowerCase().includes(q));
  }, [friends, sidebarQuery]);

  const filteredGroups = useMemo(() => {
    const q = sidebarQuery.trim().toLowerCase();
    if (!q) return groups;
    return groups.filter((g) => g.name.toLowerCase().includes(q) || (g.description || "").toLowerCase().includes(q));
  }, [groups, sidebarQuery]);

  const postSocial = async (payload: Record<string, unknown>) => {
    const res = await fetch("/api/social", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Request failed");
    return data;
  };

  const handleSendFriendRequest = async (vajraId: string) => {
    try {
      const res = await postSocial({ action: "send_request", targetVajraId: vajraId });
      playVajraChime("correct");
      showToast(true, `Friend request sent to ${res.targetName || vajraId}!`);
      void fetchSocial(activeTarget?.channelId);
    } catch (e) {
      showToast(false, (e as Error).message);
    }
  };

  const handleRespondRequest = async (requestId: string, decision: "accepted" | "declined") => {
    try {
      await postSocial({ action: "respond_request", requestId, decision });
      playVajraChime(decision === "accepted" ? "correct" : "click");
      showToast(true, decision === "accepted" ? "Friend added!" : "Request declined");
      void fetchSocial(activeTarget?.channelId);
    } catch (e) {
      showToast(false, (e as Error).message);
    }
  };

  const handleCreateGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupNameInput.trim()) return;
    try {
      const res = await postSocial({
        action: "create_group",
        name: groupNameInput.trim(),
        description: groupDescInput.trim(),
        iconDataUrl: groupIconInput,
        memberIds: selectedGroupMembers,
      });
      playVajraChime("correct");
      setShowNewGroup(false);
      setGroupNameInput("");
      setGroupDescInput("");
      setGroupIconInput("");
      setSelectedGroupMembers([]);
      showToast(true, "Study group created!");
      if (res.group?.id) setActiveTarget({ type: "group", id: res.group.id, channelId: res.group.id });
      void fetchSocial(res.group?.id);
    } catch (err) {
      showToast(false, (err as Error).message);
    }
  };

  const handleSaveGroupInfo = async () => {
    if (!activeGroup) return;
    try {
      await postSocial({
        action: "update_group",
        groupId: activeGroup.id,
        name: editGroupName.trim() || activeGroup.name,
        description: editGroupDesc.trim(),
        iconDataUrl: editGroupIcon,
      });
      playVajraChime("correct");
      setShowGroupInfo(false);
      showToast(true, "Group info updated!");
      void fetchSocial(activeTarget?.channelId);
    } catch (err) {
      showToast(false, (err as Error).message);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTarget) return;
    if (editingMsg) {
      if (!editDraft.trim()) return;
      try {
        await postSocial({ action: "edit_message", messageId: editingMsg.id, text: editDraft.trim() });
        setEditingMsg(null);
        setEditDraft("");
        playVajraChime("click");
        showToast(true, "Message edited");
        void fetchSocial(activeTarget.channelId);
      } catch (err) {
        showToast(false, (err as Error).message);
      }
      return;
    }
    if (!draft.trim() && !imagePreview) return;
    try {
      await postSocial({
        action: "send_message",
        channelId: activeTarget.channelId,
        text: replyToMsg ? `> ${replyToMsg.sender_name}: ${replyToMsg.text.slice(0, 80)}\n${draft.trim()}` : draft.trim(),
        imageDataUrl: imagePreview || null,
      });
      setDraft("");
      setReplyToMsg(null);
      playVajraChime("send");
      setImagePreview("");
      setShowEmojiBar(false);
      playVajraChime("click");
      void fetchSocial(activeTarget.channelId);
    } catch (err) {
      showToast(false, (err as Error).message);
    }
  };

  const handleDeleteMessage = async (msgId: string) => {
    try {
      setMessages((prev) => prev.filter((m) => m.id !== msgId));
      await postSocial({ action: "delete_message", messageId: msgId });
      showToast(true, "Message deleted");
    } catch (err) {
      showToast(false, (err as Error).message);
    }
  };

  const handleClearChat = async () => {
    if (!activeTarget) return;
    setShowChatMenu(false);
    try {
      await postSocial({ action: "clear_chat", channelId: activeTarget.channelId });
      setMessages([]);
      showToast(true, "Chat cleared");
    } catch (err) {
      showToast(false, (err as Error).message);
    }
  };

  const handleDeleteOrLeaveChat = async () => {
    if (!activeTarget) return;
    setShowChatMenu(false);
    try {
      if (activeTarget.type === "friend" && activeFriend) {
        await postSocial({ action: "delete_chat", friendVajraId: activeFriend.vajraId, channelId: activeTarget.channelId });
        showToast(true, `Deleted chat with ${activeFriend.name}`);
      } else if (activeGroup) {
        if (activeGroup.created_by_vajra_id === me?.vajraId) {
          await postSocial({ action: "delete_group", groupId: activeGroup.id });
          showToast(true, "Group deleted");
        } else {
          await postSocial({ action: "leave_group", groupId: activeGroup.id });
          showToast(true, "Left study group");
        }
      }
      setActiveTarget(null);
      setMessages([]);
      void fetchSocial();
    } catch (err) {
      showToast(false, (err as Error).message);
    }
  };

  const handleSubmitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTarget) return;
    try {
      await postSocial({
        action: "report_user",
        reportedVajraId: reportTarget.vajraId,
        reportedName: reportTarget.name,
        reason: reportReason,
        details: reportDetails.trim(),
      });
      setReportTarget(null);
      setReportDetails("");
      showToast(true, "User report submitted for moderation review.");
    } catch (err) {
      showToast(false, (err as Error).message);
    }
  };

  const friendIdsSet = useMemo(() => new Set(friends.map((f) => f.vajraId)), [friends]);
  const outgoingIdsSet = useMemo(() => new Set(outgoing.map((r) => r.receiver_vajra_id)), [outgoing]);

  const canEditMessage = (m: ChatMsg) => {
    if (m.text?.startsWith("VAJRA_CARD::")) return false;
    if (!me || m.sender_vajra_id !== me.vajraId) return false;
    return nowTick - new Date(m.created_at).getTime() <= 2 * 60 * 1000;
  };

  return (
    <div className="mx-auto max-w-6xl vajra-page-enter">
      <div className="grid h-[calc(100dvh-92px)] sm:h-[calc(100dvh-112px)] min-h-[460px] grid-cols-1 overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0b1122]/95 shadow-2xl md:grid-cols-[330px_1fr]">
        {/* LEFT SIDEBAR: Identity, Search, Requests, Friends & Groups */}
        <aside className={`${activeTarget ? "hidden md:flex" : "flex"} min-h-0 overflow-hidden flex-col border-r border-slate-800/90 bg-[#080d1c]`}>
          <div className="border-b border-slate-800/90 p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Link href="/home" className="rounded-lg border border-slate-800 bg-[#0b1122] p-1.5 text-slate-400 hover:text-white" title="Home">
                  <Home className="h-4 w-4" />
                </Link>
                <h1 className="font-display text-base font-bold text-white">Connect</h1>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => void fetchSocial(activeTarget?.channelId, true)}
                  className="rounded-lg border border-slate-800 bg-[#0b1122] p-1.5 text-slate-400 hover:text-sky-300"
                  title="Sync chats"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!me?.vajraId) return;
                    void copyToClipboard(me.vajraId);
                    setCopiedId(true);
                    setTimeout(() => setCopiedId(false), 1800);
                    showToast(true, `Copied your ID: ${me.vajraId}`);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-sky-400/30 bg-sky-500/10 px-2 py-1 font-mono text-[11px] font-bold text-sky-300 hover:bg-sky-500/20"
                >
                  {copiedId ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{me?.vajraId || "Loading..."}</span>
                </button>
              </div>
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={sidebarQuery}
                onChange={(e) => setSidebarQuery(e.target.value)}
                placeholder="Filter chats or groups..."
                className="w-full rounded-xl border border-slate-800 bg-[#0b1122] py-2 pl-9 pr-3 text-xs text-slate-100 placeholder-slate-500 outline-none focus:border-sky-400"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => { setShowAddFriend(true); setFriendSearchInput(""); }}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition"
              >
                <UserPlus className="h-3.5 w-3.5" /> Find Friends
              </button>
              <button
                type="button"
                onClick={() => setShowNewGroup(true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-sky-500/35 bg-sky-500/10 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/20 transition"
              >
                <Plus className="h-3.5 w-3.5" /> New Group
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-4">
            {/* Incoming Friend Requests */}
            {incoming.length > 0 && (
              <div className="space-y-2">
                <div className="px-1 text-[10px] font-bold uppercase tracking-wider text-amber-400">
                  Pending Requests ({incoming.length})
                </div>
                {incoming.map((req) => (
                  <div key={req.id} className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-2.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <AvatarCircle name={req.sender_name || req.sender_vajra_id} avatar={req.sender_avatar} size="sm" />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-white">{req.sender_name || req.sender_vajra_id}</div>
                        <div className="font-mono text-[10px] text-slate-400">{req.sender_vajra_id}</div>
                      </div>
                    </div>
                    <div className="flex gap-1 shrink-0">
                      <button type="button" onClick={() => handleRespondRequest(req.id, "accepted")} className="rounded-lg bg-emerald-500 px-2 py-1 text-[11px] font-bold text-slate-950">Accept</button>
                      <button type="button" onClick={() => handleRespondRequest(req.id, "declined")} className="rounded-lg bg-slate-800 px-2 py-1 text-[11px] text-slate-300">✕</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Friends List */}
            <div className="space-y-1.5">
              <div className="px-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Direct Chats ({filteredFriends.length})
              </div>
              {filteredFriends.length === 0 ? (
                <p className="px-2 py-2 text-xs text-slate-500">No friends connected yet. Click Find Friends above to search by name, username or VAJRA ID.</p>
              ) : filteredFriends.map((f) => {
                const chId = me ? dmChannelId(me.vajraId, f.vajraId) : "";
                const selected = activeTarget?.channelId === chId;
                return (
                  <button
                    key={f.vajraId}
                    type="button"
                    onClick={() => { setActiveTarget({ type: "friend", id: f.vajraId, channelId: chId }); setEditingMsg(null); setShowChatMenu(false); }}
                    className={`w-full flex items-center gap-3 rounded-xl px-2.5 py-2 text-left transition ${selected ? "bg-sky-500/15 border border-sky-400/35" : "hover:bg-slate-800/50 border border-transparent"}`}
                  >
                    <AvatarCircle name={f.name} avatar={f.avatar} size="md" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 min-w-0"><span className="truncate text-sm font-semibold text-white">{f.name}</span>{(() => { const ti = getStoreItem(f.equippedTitle || ""); return ti?.badgeText ? <span className={`shrink-0 rounded-full border px-1.5 py-0.2 text-[9px] font-bold ${ti.titleClass || ""}`}>{ti.badgeText}</span> : null; })()}</div>
                      <div className="truncate text-[11px] text-slate-400">{f.vajraId}{f.studentClass ? ` · ${f.studentClass}` : ""}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Study Rooms & Groups */}
            <div className="space-y-1.5">
              <div className="px-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Groups &amp; Study Rooms ({filteredGroups.length})
              </div>
              {filteredGroups.map((g) => {
                const selected = activeTarget?.channelId === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => { setActiveTarget({ type: "group", id: g.id, channelId: g.id }); setEditingMsg(null); setShowChatMenu(false); }}
                    className={`w-full flex items-center gap-3 rounded-xl px-2.5 py-2 text-left transition ${selected ? "bg-sky-500/15 border border-sky-400/35" : "hover:bg-slate-800/50 border border-transparent"}`}
                  >
                    {g.icon_data_url ? (
                      <img src={g.icon_data_url} alt={g.name} className="h-10 w-10 shrink-0 rounded-xl object-cover border border-sky-400/30" />
                    ) : (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300">
                        <Hash className="h-4 w-4" />
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold text-white">{g.name}</div>
                      <div className="truncate text-[11px] text-slate-400">{g.description || `${g.members?.length || 1} members`}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* RIGHT CHAT VIEWPORT */}
        <section className={`${activeTarget ? "flex" : "hidden md:flex"} relative min-h-0 overflow-hidden flex-col min-w-0 bg-[#070b17]`}>
          {!activeTarget ? (
            <div className="flex flex-1 flex-col items-center justify-center p-6 sm:p-8 text-center overflow-y-auto">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/35 bg-sky-500/15 text-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.2)]">
                <Users className="h-7 w-7" />
              </div>
              <h2 className="font-display text-xl font-extrabold text-white">VAJRA Connect Study Hub</h2>
              <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-400">
                Drop clickable A/B/C/D PYQs, run live Study Polls, write KaTeX math, or invite friends to a Co-Study Pomodoro Squad. Your ID:{" "}
                <strong className="font-mono text-sky-300">{me?.vajraId || "..."}</strong>
              </p>

              <div className="mt-6 grid w-full max-w-md grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
                <button
                  type="button"
                  onClick={() => setActiveTarget({ type: "group", id: "room-jee-doubts", channelId: "room-jee-doubts" })}
                  className="rounded-xl border border-sky-400/35 bg-sky-500/10 p-3 hover:bg-sky-500/20 transition"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-sky-200">
                    <Hash className="h-3.5 w-3.5" /> Open JEE Doubts Room
                  </div>
                  <div className="mt-0.5 text-[10.5px] text-slate-400">Drop PYQs &amp; solve with peers</div>
                </button>
                <Link
                  href="/study-corner/study-rooms"
                  className="rounded-xl border border-emerald-400/35 bg-emerald-500/10 p-3 hover:bg-emerald-500/20 transition"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-200">
                    <Headphones className="h-3.5 w-3.5" /> Live Pomodoro Rooms
                  </div>
                  <div className="mt-0.5 text-[10.5px] text-slate-400">Study silently + earn +20 Gems</div>
                </Link>
                <Link
                  href="/daily-5"
                  className="rounded-xl border border-amber-400/35 bg-amber-500/10 p-3 hover:bg-amber-500/20 transition"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-200">
                    <Flame className="h-3.5 w-3.5" /> Today&apos;s Daily 5
                  </div>
                  <div className="mt-0.5 text-[10.5px] text-slate-400">Beat friends on today&apos;s 5 PYQs</div>
                </Link>
                <Link
                  href="/share-card"
                  className="rounded-xl border border-fuchsia-400/35 bg-fuchsia-500/10 p-3 hover:bg-fuchsia-500/20 transition"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-fuchsia-200">
                    <Share2 className="h-3.5 w-3.5" /> Share Weekly Card
                  </div>
                  <div className="mt-0.5 text-[10.5px] text-slate-400">Export HD WhatsApp/Story PNG</div>
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Pro Chat Header */}
              <header className="relative flex items-center justify-between gap-3 border-b border-slate-800/90 bg-[#0b1122] px-4 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <button type="button" onClick={() => setActiveTarget(null)} className="md:hidden rounded-lg p-1.5 text-slate-400 hover:text-white">
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  {activeFriend ? (
                    <AvatarCircle name={activeFriend.name} avatar={activeFriend.avatar} size="md" />
                  ) : activeGroup?.icon_data_url ? (
                    <img src={activeGroup.icon_data_url} alt={activeGroup.name} className="h-10 w-10 rounded-xl object-cover border border-sky-400/30" />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300"><Hash className="h-4 w-4" /></div>
                  )}
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-white">{activeFriend?.name || activeGroup?.name}</div>
                    <div className="truncate text-[11px] text-slate-400">
                      {activeFriend ? `${activeFriend.vajraId}${activeFriend.coaching ? " · " + activeFriend.coaching : ""}` : (activeGroup?.description || `${activeGroup?.members?.length || 1} members`)}
                    </div>
                  </div>
                </div>

                <div className="relative flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => { setShowInChatSearch((v) => !v); setInChatSearch(""); }}
                    className={`rounded-lg p-2 transition ${showInChatSearch ? "bg-sky-500/20 text-sky-300" : "text-slate-400 hover:bg-slate-800 hover:text-white"}`}
                    title="Search in conversation"
                  >
                    <Search className="h-4 w-4" />
                  </button>
                  {activeGroup && (
                    <button
                      type="button"
                      onClick={() => {
                        setEditGroupName(activeGroup.name);
                        setEditGroupDesc(activeGroup.description || "");
                        setEditGroupIcon(activeGroup.icon_data_url || "");
                        setShowGroupInfo(true);
                      }}
                      className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-sky-300"
                      title="Group Info"
                    >
                      <Info className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowChatMenu((v) => !v)}
                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
                    title="Chat options"
                  >
                    <MoreVertical className="h-4 w-4" />
                  </button>

                  {showChatMenu && (
                    <div className="absolute right-0 top-11 z-30 w-48 rounded-xl border border-slate-700 bg-[#0b1122] p-1.5 shadow-2xl text-xs">
                      <button type="button" onClick={handleClearChat} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-slate-200 hover:bg-slate-800">
                        <Eraser className="h-3.5 w-3.5 text-amber-400" /> Clear Chat
                      </button>
                      {activeFriend && (
                        <button type="button" onClick={() => { setShowChatMenu(false); setReportTarget({ vajraId: activeFriend.vajraId, name: activeFriend.name }); }} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-amber-300 hover:bg-slate-800">
                          <Flag className="h-3.5 w-3.5" /> Report User
                        </button>
                      )}
                      {activeGroup?.id !== "room-jee-doubts" && (
                        <button type="button" onClick={handleDeleteOrLeaveChat} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-rose-300 hover:bg-rose-500/15">
                          {activeFriend || activeGroup?.created_by_vajra_id === me?.vajraId ? <Trash2 className="h-3.5 w-3.5" /> : <LogOut className="h-3.5 w-3.5" />}
                          <span>{activeFriend ? "Delete Chat & Unfriend" : activeGroup?.created_by_vajra_id === me?.vajraId ? "Delete Group" : "Leave Group"}</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </header>

              {showInChatSearch && (
                <div className="flex items-center gap-2 border-b border-slate-800/80 bg-[#090f20] px-4 py-2">
                  <Search className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                  <input
                    type="text"
                    value={inChatSearch}
                    onChange={(e) => setInChatSearch(e.target.value)}
                    placeholder="Filter messages in this chat..."
                    className="flex-1 bg-transparent text-xs text-white placeholder-slate-500 outline-none"
                    autoFocus
                  />
                  {inChatSearch && (
                    <button type="button" onClick={() => setInChatSearch("")} className="text-[11px] text-slate-400 hover:text-white">
                      Clear
                    </button>
                  )}
                </div>
              )}

              {/* Messages Feed */}
              <div
                ref={messagesBoxRef}
                onScroll={(e) => {
                  const el = e.currentTarget;
                  const distFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
                  const nearBottom = distFromBottom < 140;
                  isNearBottomRef.current = nearBottom;
                  setShowJumpLatest(!nearBottom && messages.length > 6);
                }}
                className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-3 sm:px-4 py-4 space-y-3 virtus-scroll"
              >
                {messages.length > 10 && (
                  <div className="flex justify-center pb-1">
                    <span className="rounded-full border border-slate-800/80 bg-[#0b1122]/80 px-3 py-0.5 text-[10px] text-slate-400">
                      Beginning of conversation · {messages.length} messages
                    </span>
                  </div>
                )}
                {messages.length === 0 ? (
                  <div className="flex h-full items-center justify-center text-xs text-slate-500">No messages yet. Say hi or drop a doubt image below!</div>
                ) : (inChatSearch.trim() ? messages.filter((x) => (x.text || "").toLowerCase().includes(inChatSearch.trim().toLowerCase())) : messages).map((m, idx) => {
                  const mine = m.sender_vajra_id === me?.vajraId;
                  const curDay = formatDateDivider(m.created_at);
                  const prevDay = idx > 0 ? formatDateDivider(messages[idx - 1].created_at) : "";
                  const editable = canEditMessage(m);
                  return (
                    <React.Fragment key={m.id}>
                      {curDay && curDay !== prevDay && (
                        <div className="my-2 flex justify-center">
                          <span className="rounded-full border border-slate-800 bg-[#0b1122] px-3 py-0.5 text-[10px] font-semibold text-slate-400">{curDay}</span>
                        </div>
                      )}
                      <div className={`group flex items-end gap-2 ${mine ? "justify-end" : "justify-start"}`}>
                        {!mine && <AvatarCircle name={m.sender_name} avatar={m.sender_avatar} size="sm" />}
                        <div className={`max-w-[78%] rounded-2xl px-3.5 py-2.5 text-sm shadow ${mine ? "rounded-br-sm bg-gradient-to-br from-sky-600 to-indigo-600 text-white" : "rounded-bl-sm border border-slate-800 bg-[#0b1122] text-slate-100"}`}>
                          {!mine && activeTarget.type === "group" && (
                            <div className="mb-1 flex items-center justify-between gap-3 text-[11px] font-bold text-sky-300">
                              <span>{m.sender_name}{(() => { const ti = getStoreItem((m as { sender_title?: string }).sender_title || ""); return ti?.badgeText ? <span className={`ml-1.5 rounded-full border px-1.5 py-0.2 text-[9px] font-bold ${ti.titleClass || ""}`}>{ti.badgeText}</span> : null; })()}</span>
                              <button type="button" onClick={() => setReportTarget({ vajraId: m.sender_vajra_id, name: m.sender_name })} title="Report user" className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-amber-300"><Flag className="h-3 w-3" /></button>
                            </div>
                          )}
                          {m.image_data_url && (
                            <img
                              src={m.image_data_url}
                              alt="Shared attachment"
                              onClick={() => setLightboxUrl(m.image_data_url || null)}
                              className="mb-2 max-h-64 w-auto cursor-zoom-in rounded-xl border border-white/10 object-contain"
                            />
                          )}
                          {m.text && (() => { const parsedCard = parseVajraCard(m.text); if (parsedCard) { return <ConnectCardBubble card={parsedCard} channelId={activeTarget.channelId} voteData={cardVotes[parsedCard.cardId]} onVoted={() => void loadCardVotes(activeTarget.channelId)} />; } return m.text.includes("$") ? <div className="whitespace-pre-wrap break-words leading-relaxed"><KaTeXRenderer text={m.text} /></div> : <p className="whitespace-pre-wrap break-words leading-relaxed">{m.text}</p>; })()}
                          <div className={`mt-1 flex items-center justify-end gap-2 text-[10px] ${mine ? "text-sky-100/80" : "text-slate-400"}`}>
                            {m.edited && <span className="italic">edited</span>}
                            <span>{formatMsgTime(m.created_at)}</span>
                            <button type="button" onClick={() => setReplyToMsg(m)} className="opacity-70 hover:opacity-100 underline">Reply</button>
                            <span className="inline-flex items-center gap-0.5 ml-1 opacity-75 group-hover:opacity-100">
                              {["\ud83d\udd25", "\ud83d\udc4d", "\ud83d\udca1", "\ud83c\udfaf"].map((em) => {
                                const active = Boolean(msgReactions[m.id]?.[em]);
                                return (
                                  <button key={em} type="button" onClick={() => toggleReaction(m.id, em)} className={`rounded px-1 text-[10px] transition ${active ? "bg-sky-400/25 scale-110" : "opacity-55 hover:opacity-100"}`}>{em}</button>
                                );
                              })}
                            </span>
                            {mine && editable && (
                              <button type="button" onClick={() => { setEditingMsg(m); setEditDraft(m.text); }} title="Edit (within 2 mins)" className="opacity-75 hover:opacity-100">
                                <Pencil className="h-3 w-3" />
                              </button>
                            )}
                            {mine && (
                              <button type="button" onClick={() => handleDeleteMessage(m.id)} title="Delete message" className="opacity-75 hover:text-rose-200">
                                <Trash2 className="h-3 w-3" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </React.Fragment>
                  );
                })}
                <div ref={bottomRef} />
                {showJumpLatest && (
                  <div className="sticky bottom-2 flex justify-end pointer-events-none">
                    <button
                      type="button"
                      onClick={() => {
                        const box = messagesBoxRef.current;
                        if (box) box.scrollTo({ top: box.scrollHeight, behavior: "smooth" });
                      }}
                      className="pointer-events-auto rounded-full border border-sky-400/45 bg-[#0b1122]/95 px-3 py-1 text-[11px] font-bold text-sky-300 shadow-lg hover:bg-sky-500/20"
                    >
                      Jump to latest ↓
                    </button>
                  </div>
                )}
              </div>

              {/* Composer Area */}
              <div className="border-t border-slate-800/90 bg-[#0b1122] p-3 space-y-2">
                {replyToMsg && !editingMsg && (
                  <div className="flex items-center justify-between rounded-xl border border-indigo-400/35 bg-indigo-500/10 px-3 py-1.5 text-xs text-indigo-200">
                    <span className="truncate">Replying to <strong>{replyToMsg.sender_name}</strong>: &ldquo;{replyToMsg.text.slice(0, 60)}&rdquo;</span>
                    <button type="button" onClick={() => setReplyToMsg(null)} className="text-slate-300 hover:text-white"><X className="h-3.5 w-3.5" /></button>
                  </div>
                )}
                {editingMsg && (
                  <div className="flex items-center justify-between rounded-xl border border-sky-400/35 bg-sky-500/10 px-3 py-1.5 text-xs text-sky-200">
                    <span className="truncate">Editing message (2-min window): &ldquo;{editingMsg.text.slice(0, 50)}&rdquo;</span>
                    <button type="button" onClick={() => { setEditingMsg(null); setEditDraft(""); }} className="text-slate-300 hover:text-white"><X className="h-3.5 w-3.5" /></button>
                  </div>
                )}
                {imagePreview && (
                  <div className="relative inline-block">
                    <img src={imagePreview} alt="Upload preview" className="h-20 rounded-xl border border-slate-700 object-cover" />
                    <button type="button" onClick={() => setImagePreview("")} className="absolute -right-2 -top-2 rounded-full bg-rose-500 p-0.5 text-white"><X className="h-3.5 w-3.5" /></button>
                  </div>
                )}
                {showEmojiBar && (
                  <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-[#070b17] p-2">
                    {QUICK_EMOJIS.map((em) => (
                      <button key={em} type="button" onClick={() => editingMsg ? setEditDraft((d) => d + em) : setDraft((d) => d + em)} className="rounded-lg px-2 py-1 text-base hover:bg-slate-800">{em}</button>
                    ))}
                  </div>
                )}
                {!editingMsg && (
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setShowMathBar((v) => !v)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold transition ${showMathBar ? "border-sky-400 bg-sky-500/20 text-sky-200" : "border-slate-800 bg-[#070b17] text-slate-300 hover:border-sky-400/50"}`}
                    >
                      <Sigma className="h-3 w-3 text-sky-400" /> Math
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowPyqModal(true)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#070b17] px-2 py-1 text-[11px] font-semibold text-cyan-200 hover:border-cyan-400/50 transition"
                    >
                      <BookOpen className="h-3 w-3 text-cyan-400" /> Drop PYQ
                    </button>
                    <button
                      type="button"
                      onClick={() => { setPollQuestion(""); setPollOptions(["", "", ""]); setShowPollModal(true); }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#070b17] px-2 py-1 text-[11px] font-semibold text-indigo-200 hover:border-indigo-400/50 transition"
                    >
                      <BarChart2 className="h-3 w-3 text-indigo-400" /> Study Poll
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const code = "SQUAD-" + Math.random().toString(36).slice(2, 6).toUpperCase();
                        const enc = encodeVajraCard({
                          type: "room",
                          cardId: "rm_" + Date.now(),
                          roomCode: code,
                          topic: "Silent 25m JEE Focus Sprint",
                          durationMin: 25,
                        });
                        void sendStudyCard(enc, "Sent Co-Study Squad invite!");
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#070b17] px-2 py-1 text-[11px] font-semibold text-emerald-200 hover:border-emerald-400/50 transition"
                    >
                      <Headphones className="h-3 w-3 text-emerald-400" /> Squad Invite
                    </button>
                  </div>
                )}
                {showMathBar && (
                  <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-[#070b17] p-2">
                    {QUICK_MATH_SNIPPETS.map((sn) => (
                      <button
                        key={sn.label}
                        type="button"
                        onClick={() => setDraft((d) => (d ? d + " " + sn.insert : sn.insert))}
                        className="rounded-lg border border-slate-700 bg-[#0b1122] px-2 py-1 font-mono text-[11px] text-sky-200 hover:border-sky-400"
                      >
                        {sn.label}
                      </button>
                    ))}
                  </div>
                )}
                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                  <input
                    ref={chatImgInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try { setImagePreview(await compressImageFile(file)); } catch { showToast(false, "Could not process image"); }
                      e.target.value = "";
                    }}
                  />
                  {!editingMsg && (
                    <button type="button" onClick={() => chatImgInputRef.current?.click()} title="Attach image" className="rounded-xl border border-slate-800 bg-[#070b17] p-2.5 text-slate-300 hover:border-sky-400/50 hover:text-sky-300">
                      <ImagePlus className="h-4 w-4" />
                    </button>
                  )}
                  <button type="button" onClick={() => setShowEmojiBar((v) => !v)} title="Emoji" className="rounded-xl border border-slate-800 bg-[#070b17] p-2.5 text-slate-300 hover:border-sky-400/50 hover:text-amber-300">
                    <Smile className="h-4 w-4" />
                  </button>
                  <input
                    type="text"
                    value={editingMsg ? editDraft : draft}
                    onChange={(e) => editingMsg ? setEditDraft(e.target.value) : setDraft(e.target.value)}
                    placeholder={editingMsg ? "Update your message..." : "Type a message or doubt..."}
                    className="flex-1 rounded-xl border border-slate-800 bg-[#070b17] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-sky-400"
                  />
                  <button type="submit" className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:brightness-110">
                    <Send className="h-4 w-4" />
                    <span className="hidden sm:inline">{editingMsg ? "Save" : "Send"}</span>
                  </button>
                </form>
              </div>
            </>
          )}
        </section>
      </div>

      {/* MODAL: DROP INTERACTIVE PYQ CARD */}
      {showPyqModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" onClick={() => setShowPyqModal(false)}>
          <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-[#0b1122] p-5 shadow-2xl space-y-3.5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-cyan-400" /> Drop Interactive PYQ Card
              </h3>
              <button type="button" onClick={() => setShowPyqModal(false)} className="rounded-lg p-1 text-slate-400 hover:text-white"><X className="h-4 w-4" /></button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(["all", "physics", "chemistry", "mathematics"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setPyqSubject(s)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold capitalize ${pyqSubject === s ? "bg-sky-500 text-slate-950" : "border border-slate-800 bg-[#070b17] text-slate-300"}`}
                >
                  {s}
                </button>
              ))}
            </div>
            <input
              type="text"
              value={pyqSearch}
              onChange={(e) => setPyqSearch(e.target.value)}
              placeholder="Search PYQ text (e.g. spring, matrix, equilibrium)..."
              className="w-full rounded-xl border border-slate-700 bg-[#070b17] px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
            />
            <div className="max-h-72 overflow-y-auto space-y-2 pr-1 virtus-scroll">
              {pyqLoading ? (
                <div className="py-8 text-center text-xs text-sky-300">Searching live Supabase PYQs...</div>
              ) : pyqResults.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400">No matching MCQ PYQs found. Try another keyword.</div>
              ) : (
                pyqResults.map((item) => (
                  <div key={item.questionId} className="rounded-xl border border-slate-800 bg-[#070b17] p-3 space-y-2">
                    <div className="flex items-center justify-between text-[10px] text-cyan-300 font-bold">
                      <span>{item.subject} {"·"} {item.chapter}</span>
                      <span className="font-mono text-slate-400">{item.shift}</span>
                    </div>
                    <div className="text-xs text-slate-200 line-clamp-3">
                      <KaTeXRenderer text={item.questionLatex} />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const enc = encodeVajraCard({
                          type: "pyq",
                          cardId: "pyq_" + Date.now(),
                          ...item,
                        });
                        setShowPyqModal(false);
                        void sendStudyCard(enc, "Dropped interactive PYQ card!");
                      }}
                      className="rounded-lg bg-cyan-500 px-3 py-1.5 text-[11px] font-extrabold text-slate-950 hover:brightness-110"
                    >
                      Send PYQ to Chat
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL: CREATE LIVE STUDY POLL */}
      {showPollModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" onClick={() => setShowPollModal(false)}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const cleanOpts = pollOptions.map((o) => o.trim()).filter(Boolean);
              if (!pollQuestion.trim() || cleanOpts.length < 2) {
                showToast(false, "Enter a poll question and at least 2 options.");
                return;
              }
              const enc = encodeVajraCard({
                type: "poll",
                cardId: "poll_" + Date.now(),
                question: pollQuestion.trim().slice(0, 140),
                options: cleanOpts.slice(0, 4),
              });
              setShowPollModal(false);
              void sendStudyCard(enc, "Posted live study poll!");
            }}
            className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#0b1122] p-5 shadow-2xl space-y-3.5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <BarChart2 className="h-4 w-4 text-indigo-400" /> Create Live Study Poll
              </h3>
              <button type="button" onClick={() => setShowPollModal(false)} className="rounded-lg p-1 text-slate-400 hover:text-white"><X className="h-4 w-4" /></button>
            </div>
            <input
              type="text"
              value={pollQuestion}
              onChange={(e) => setPollQuestion(e.target.value)}
              placeholder="e.g. Which chapter should we grind tonight?"
              className="w-full rounded-xl border border-slate-700 bg-[#070b17] px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
              required
            />
            <div className="space-y-2">
              {pollOptions.map((opt, i) => (
                <input
                  key={i}
                  type="text"
                  value={opt}
                  onChange={(e) => setPollOptions((prev) => prev.map((v, idx) => (idx === i ? e.target.value : v)))}
                  placeholder={`Option ${i + 1}`}
                  className="w-full rounded-xl border border-slate-800 bg-[#070b17] px-3 py-2 text-xs text-slate-100 outline-none focus:border-sky-400"
                />
              ))}
              {pollOptions.length < 4 && (
                <button
                  type="button"
                  onClick={() => setPollOptions((prev) => [...prev, ""])}
                  className="text-[11px] font-semibold text-sky-400 hover:underline"
                >
                  + Add 4th option
                </button>
              )}
            </div>
            <button type="submit" className="w-full rounded-xl bg-sky-500 py-2.5 text-xs font-extrabold text-slate-950 hover:brightness-110">
              Post Live Poll
            </button>
          </form>
        </div>
      )}

      {/* MODAL 1: FIND FRIENDS (Search by Name, Username or VJR ID) */}
      {showAddFriend && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" onClick={() => setShowAddFriend(false)}>
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#0b1122] p-5 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Find &amp; Add Friends</h3>
              <button type="button" onClick={() => setShowAddFriend(false)} className="rounded-lg p-1 text-slate-400 hover:text-white"><X className="h-4 w-4" /></button>
            </div>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="text"
                value={friendSearchInput}
                onChange={(e) => setFriendSearchInput(e.target.value)}
                placeholder="Search by name, @username, or VJR-XXXXXX..."
                className="w-full rounded-xl border border-slate-700 bg-[#070b17] py-2.5 pl-9 pr-3 text-sm text-slate-100 outline-none focus:border-sky-400"
              />
            </div>
            <div className="max-h-72 overflow-y-auto space-y-2">
              {searchingUsers ? (
                <p className="py-6 text-center text-xs text-slate-400">Searching VAJRA students...</p>
              ) : directoryUsers.length === 0 ? (
                <p className="py-6 text-center text-xs text-slate-400">No matching students found.</p>
              ) : directoryUsers.map((u) => {
                const isFriend = friendIdsSet.has(u.vajraId);
                const isPending = outgoingIdsSet.has(u.vajraId);
                return (
                  <div key={u.vajraId} className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#070b17] p-2.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <AvatarCircle name={u.name} avatar={u.avatar} size="sm" />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-white">{u.name}</div>
                        <div className="truncate font-mono text-[10.5px] text-slate-400">{u.vajraId}{u.username ? ` · @${u.username}` : ""}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={isFriend || isPending}
                      onClick={() => handleSendFriendRequest(u.vajraId)}
                      className={`shrink-0 rounded-lg px-2.5 py-1.5 text-[11px] font-bold ${isFriend ? "bg-emerald-500/15 text-emerald-300" : isPending ? "bg-slate-800 text-slate-400" : "bg-sky-500 text-slate-950"}`}
                    >
                      {isFriend ? "Friends" : isPending ? "Sent" : "Add"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: CREATE GROUP (Icon, Name, Description & Friends) */}
      {showNewGroup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" onClick={() => setShowNewGroup(false)}>
          <form onSubmit={handleCreateGroup} className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#0b1122] p-5 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Create Study Group</h3>
              <button type="button" onClick={() => setShowNewGroup(false)} className="rounded-lg p-1 text-slate-400 hover:text-white"><X className="h-4 w-4" /></button>
            </div>
            <div className="flex items-center gap-3">
              <label className="relative flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-slate-700 bg-[#070b17] text-sky-300 hover:border-sky-400">
                {groupIconInput ? <img src={groupIconInput} alt="Group icon" className="h-full w-full object-cover" /> : <Camera className="h-5 w-5" />}
                <input type="file" accept="image/*" className="hidden" onChange={async (e) => { const f = e.target.files?.[0]; if (f) setGroupIconInput(await compressImageFile(f, 256, 0.8)); }} />
              </label>
              <div className="flex-1 space-y-2">
                <input type="text" required value={groupNameInput} onChange={(e) => setGroupNameInput(e.target.value)} placeholder="Group Name (e.g. JEE 2027 Physics)" className="w-full rounded-xl border border-slate-700 bg-[#070b17] px-3 py-2 text-sm text-white outline-none focus:border-sky-400" />
              </div>
            </div>
            <textarea value={groupDescInput} onChange={(e) => setGroupDescInput(e.target.value)} rows={2} placeholder="Group description (goals, topics, rules)..." className="w-full resize-none rounded-xl border border-slate-700 bg-[#070b17] p-3 text-xs text-slate-100 outline-none focus:border-sky-400" />
            {friends.length > 0 && (
              <div className="space-y-1.5">
                <div className="text-[11px] font-semibold text-slate-400">Add Friends</div>
                <div className="max-h-36 overflow-y-auto space-y-1">
                  {friends.map((f) => {
                    const checked = selectedGroupMembers.includes(f.vajraId);
                    return (
                      <label key={f.vajraId} className="flex cursor-pointer items-center justify-between rounded-lg border border-slate-800 bg-[#070b17] px-3 py-2 text-xs text-slate-200">
                        <span>{f.name} ({f.vajraId})</span>
                        <input type="checkbox" checked={checked} onChange={() => setSelectedGroupMembers((prev) => checked ? prev.filter((x) => x !== f.vajraId) : [...prev, f.vajraId])} />
                      </label>
                    );
                  })}
                </div>
              </div>
            )}
            <button type="submit" className="w-full rounded-xl bg-sky-500 py-2.5 text-sm font-bold text-slate-950">Create Group</button>
          </form>
        </div>
      )}

      {/* MODAL 3: GROUP INFO & SETTINGS */}
      {showGroupInfo && activeGroup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" onClick={() => setShowGroupInfo(false)}>
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#0b1122] p-5 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Group Info</h3>
              <button type="button" onClick={() => setShowGroupInfo(false)} className="rounded-lg p-1 text-slate-400 hover:text-white"><X className="h-4 w-4" /></button>
            </div>
            <div className="flex items-center gap-3">
              <label className="relative flex h-14 w-14 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-slate-700 bg-[#070b17] text-sky-300">
                {editGroupIcon ? <img src={editGroupIcon} alt="Icon" className="h-full w-full object-cover" /> : <Hash className="h-6 w-6" />}
                {activeGroup.created_by_vajra_id === me?.vajraId && (
                  <input type="file" accept="image/*" className="hidden" onChange={async (e) => { const f = e.target.files?.[0]; if (f) setEditGroupIcon(await compressImageFile(f, 256, 0.8)); }} />
                )}
              </label>
              <div className="flex-1">
                <input type="text" disabled={activeGroup.created_by_vajra_id !== me?.vajraId} value={editGroupName} onChange={(e) => setEditGroupName(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-[#070b17] px-3 py-2 text-sm font-bold text-white outline-none disabled:opacity-70" />
              </div>
            </div>
            <textarea disabled={activeGroup.created_by_vajra_id !== me?.vajraId} value={editGroupDesc} onChange={(e) => setEditGroupDesc(e.target.value)} rows={3} className="w-full resize-none rounded-xl border border-slate-700 bg-[#070b17] p-3 text-xs text-slate-200 outline-none disabled:opacity-70" />
            <div className="text-xs text-slate-400">Members ({activeGroup.members?.length || 1}): <span className="font-mono text-slate-300">{(activeGroup.members || []).join(", ") || "All Students"}</span></div>
            {activeGroup.created_by_vajra_id === me?.vajraId && (
              <button type="button" onClick={handleSaveGroupInfo} className="w-full rounded-xl bg-sky-500 py-2.5 text-xs font-bold text-slate-950">Save Group Details</button>
            )}
          </div>
        </div>
      )}

      {/* MODAL 4: REPORT USER */}
      {reportTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4" onClick={() => setReportTarget(null)}>
          <form onSubmit={handleSubmitReport} className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#0b1122] p-5 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-rose-300">Report {reportTarget.name}</h3>
              <button type="button" onClick={() => setReportTarget(null)} className="rounded-lg p-1 text-slate-400 hover:text-white"><X className="h-4 w-4" /></button>
            </div>
            <select value={reportReason} onChange={(e) => setReportReason(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-[#070b17] px-3 py-2 text-xs text-slate-100">
              {REPORT_REASONS.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
            <textarea value={reportDetails} onChange={(e) => setReportDetails(e.target.value)} rows={3} placeholder="Add details (optional)..." className="w-full resize-none rounded-xl border border-slate-700 bg-[#070b17] p-3 text-xs text-slate-100 outline-none" />
            <button type="submit" className="w-full rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white">Submit Report</button>
          </form>
        </div>
      )}

      {/* FULLSCREEN IMAGE LIGHTBOX */}
      {lightboxUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setLightboxUrl(null)}>
          <img src={lightboxUrl} alt="Full preview" className="max-h-[90vh] max-w-[92vw] rounded-xl object-contain" />
        </div>
      )}

      {/* TOAST */}
      {toast && (
        <div className={`fixed bottom-5 left-1/2 -translate-x-1/2 z-50 rounded-xl border px-4 py-2.5 text-xs font-bold shadow-2xl ${toast.ok ? "border-emerald-400/40 bg-[#0b1122] text-emerald-300" : "border-rose-400/40 bg-[#0b1122] text-rose-300"}`}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}

export default function ConnectPage() {
  return (
    <Suspense fallback={<div className="p-8 text-xs text-slate-400">Loading VAJRA Connect...</div>}>
      <ConnectWorkspace />
    </Suspense>
  );
}
