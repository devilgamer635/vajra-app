// ===== [SECTION: APP / protected / connect / page] =====
"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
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
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  loadSocialState,
  saveSocialState,
  type LocalUserPrefs,
  type VajraChatMessage,
} from "@/lib/vajra/socialStorage";

function MiniWhatsAppConnect() {
  const searchParams = useSearchParams();
  const discussTitle = searchParams.get("discuss");

  const [state, setState] = useState<LocalUserPrefs>(() => loadSocialState("Student", "vajra"));
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [imagePreview, setImagePreview] = useState<string>("");

  const [showAddFriend, setShowAddFriend] = useState(false);
  const [friendIdInput, setFriendIdInput] = useState("");
  const [friendNameInput, setFriendNameInput] = useState("");

  const [showNewGroup, setShowNewGroup] = useState(false);
  const [groupNameInput, setGroupNameInput] = useState("");
  const [copiedId, setCopiedId] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const loaded = loadSocialState("Student", "vajra");
    setState(loaded);
    if (discussTitle) {
      setActiveChatId("room-jee-doubts");
      setDraft("Discussing: " + discussTitle + " — ");
    }
  }, [discussTitle]);

  useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel("vajra-mini-whatsapp-v1")
      .on("broadcast", { event: "chat_msg" }, ({ payload }) => {
        const incoming = payload as VajraChatMessage;
        if (!incoming?.id) return;
        setState((prev) => {
          if (prev.messages.some((m) => m.id === incoming.id)) return prev;
          const next = { ...prev, messages: [...prev.messages, incoming] };
          saveSocialState(next);
          return next;
        });
      })
      .on("broadcast", { event: "delete_msg" }, ({ payload }) => {
        const delId = (payload as { id?: string })?.id;
        if (!delId) return;
        setState((prev) => {
          const next = { ...prev, messages: prev.messages.filter((m) => m.id !== delId) };
          saveSocialState(next);
          return next;
        });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const persist = (next: LocalUserPrefs) => {
    setState(next);
    saveSocialState(next);
  };

  const activeGroup = state.groups.find((g) => g.id === activeChatId);
  const activeFriend = state.friends.find((f) => f.vajraId === activeChatId);
  const activeTitle = activeGroup?.name ?? activeFriend?.name ?? null;
  const activeSubtitle = activeGroup
    ? "Study Group · Live"
    : activeFriend
    ? "Friend (" + activeFriend.vajraId + ")"
    : "";

  const activeMessages = activeChatId
    ? state.messages.filter((m) => m.channelId === activeChatId)
    : [];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeMessages.length, activeChatId]);

  const handleSelectImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImagePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChatId || (!draft.trim() && !imagePreview)) return;

    const msg: VajraChatMessage = {
      id: "msg_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      channelId: activeChatId,
      senderName: state.displayName,
      senderVajraId: state.vajraId,
      text: draft.trim(),
      imageDataUrl: imagePreview || undefined,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    persist({ ...state, messages: [...state.messages, msg] });
    setDraft("");
    setImagePreview("");

    try {
      const supabase = createClient();
      await supabase.channel("vajra-mini-whatsapp-v1").send({
        type: "broadcast",
        event: "chat_msg",
        payload: msg,
      });
    } catch {
      // local state already saved
    }
  };

  const handleDeleteMessage = async (msgId: string) => {
    persist({ ...state, messages: state.messages.filter((m) => m.id !== msgId) });
    try {
      const supabase = createClient();
      await supabase.channel("vajra-mini-whatsapp-v1").send({
        type: "broadcast",
        event: "delete_msg",
        payload: { id: msgId },
      });
    } catch {
      // ignore
    }
  };

  const handleAddFriend = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedId = friendIdInput.trim().toUpperCase();
    const cleanedName = friendNameInput.trim() || cleanedId;
    if (!cleanedId) return;
    if (!state.friends.some((f) => f.vajraId === cleanedId)) {
      persist({
        ...state,
        friends: [
          {
            id: "fr_" + Date.now(),
            vajraId: cleanedId,
            name: cleanedName,
            addedAt: new Date().toLocaleDateString(),
          },
          ...state.friends,
        ],
      });
    }
    setActiveChatId(cleanedId);
    setFriendIdInput("");
    setFriendNameInput("");
    setShowAddFriend(false);
  };

  const handleRemoveFriend = (vajraId: string) => {
    persist({
      ...state,
      friends: state.friends.filter((f) => f.vajraId !== vajraId),
      messages: state.messages.filter((m) => m.channelId !== vajraId),
    });
    if (activeChatId === vajraId) setActiveChatId(null);
  };

  const handleCreateGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!groupNameInput.trim()) return;
    const room = {
      id: "room_" + Date.now(),
      name: groupNameInput.trim(),
      topic: "Study Group",
      members: [state.displayName],
    };
    persist({ ...state, groups: [...state.groups, room] });
    setActiveChatId(room.id);
    setGroupNameInput("");
    setShowNewGroup(false);
  };

  const handleDeleteGroup = (groupId: string) => {
    persist({
      ...state,
      groups: state.groups.filter((g) => g.id !== groupId),
      messages: state.messages.filter((m) => m.channelId !== groupId),
    });
    if (activeChatId === groupId) setActiveChatId(null);
  };

  const copyMyId = async () => {
    try {
      await navigator.clipboard.writeText(state.vajraId);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="mx-auto max-w-5xl h-[calc(100vh-105px)] flex flex-col md:flex-row overflow-hidden rounded-2xl border border-slate-800 bg-[#0D1424]">
      <aside
        className={
          activeChatId
            ? "hidden md:flex md:w-[320px] shrink-0 flex-col border-r border-slate-800 bg-[#080D1A]"
            : "flex w-full md:w-[320px] shrink-0 flex-col border-r border-slate-800 bg-[#080D1A]"
        }
      >
        <div className="border-b border-slate-800 p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <h1 className="font-display text-lg font-bold text-white">Connect</h1>
            <button
              type="button"
              onClick={copyMyId}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-[11px] font-mono text-cyan-300 hover:border-cyan-400/40"
            >
              {copiedId ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
              {state.vajraId}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                setShowAddFriend((v) => !v);
                setShowNewGroup(false);
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25"
            >
              <UserPlus className="h-3.5 w-3.5" /> Add Friend
            </button>
            <button
              type="button"
              onClick={() => {
                setShowNewGroup((v) => !v);
                setShowAddFriend(false);
              }}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-sky-500/15 border border-sky-400/30 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/25"
            >
              <Plus className="h-3.5 w-3.5" /> New Group
            </button>
          </div>

          {showAddFriend && (
            <form onSubmit={handleAddFriend} className="space-y-2 pt-1">
              <input
                type="text"
                value={friendIdInput}
                onChange={(e) => setFriendIdInput(e.target.value)}
                placeholder="Friend Vajra ID (VJR-XXXXXX)"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white focus:border-emerald-400 focus:outline-none"
              />
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={friendNameInput}
                  onChange={(e) => setFriendNameInput(e.target.value)}
                  placeholder="Friend Name"
                  className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white focus:border-emerald-400 focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950"
                >
                  Add
                </button>
              </div>
            </form>
          )}

          {showNewGroup && (
            <form onSubmit={handleCreateGroup} className="flex gap-1.5 pt-1">
              <input
                type="text"
                value={groupNameInput}
                onChange={(e) => setGroupNameInput(e.target.value)}
                placeholder="Group name..."
                className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white focus:border-sky-400 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-xl bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950"
              >
                Create
              </button>
            </form>
          )}
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-800/60">
          <div className="p-2.5 space-y-1">
            <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Friends ({state.friends.length})
            </p>
            {state.friends.length === 0 ? (
              <p className="px-2 py-2 text-xs text-slate-500">
                No friends yet. Tap <strong className="text-slate-300">Add Friend</strong> above with their Vajra ID.
              </p>
            ) : (
              state.friends.map((f) => {
                const selected = activeChatId === f.vajraId;
                return (
                  <div
                    key={f.id}
                    className={
                      selected
                        ? "flex items-center justify-between rounded-xl bg-emerald-500/15 border border-emerald-400/35 px-3 py-2.5"
                        : "flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-slate-900"
                    }
                  >
                    <button
                      type="button"
                      onClick={() => setActiveChatId(f.vajraId)}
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
                      title="Delete friend"
                      className="p-1 text-slate-500 hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })
            )}
          </div>

          <div className="p-2.5 space-y-1">
            <p className="px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Study Groups ({state.groups.length})
            </p>
            {state.groups.map((g) => {
              const selected = activeChatId === g.id;
              return (
                <div
                  key={g.id}
                  className={
                    selected
                      ? "flex items-center justify-between rounded-xl bg-sky-500/15 border border-sky-400/35 px-3 py-2.5"
                      : "flex items-center justify-between rounded-xl px-3 py-2.5 hover:bg-slate-900"
                  }
                >
                  <button
                    type="button"
                    onClick={() => setActiveChatId(g.id)}
                    className="flex-1 text-left min-w-0 flex items-center gap-2"
                  >
                    <Hash className="h-3.5 w-3.5 text-sky-400 shrink-0" />
                    <span className="truncate text-xs sm:text-sm font-semibold text-white">
                      {g.name}
                    </span>
                  </button>
                  {g.id !== "room-jee-doubts" && (
                    <button
                      type="button"
                      onClick={() => handleDeleteGroup(g.id)}
                      title="Delete group"
                      className="p-1 text-slate-500 hover:text-red-400"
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

      <section
        className={
          activeChatId
            ? "flex flex-1 flex-col bg-[#0D1424]"
            : "hidden md:flex flex-1 flex-col items-center justify-center bg-[#0D1424] p-6 text-center"
        }
      >
        {!activeChatId ? (
          <div className="max-w-sm space-y-3">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
              <Users className="h-6 w-6" />
            </div>
            <h2 className="font-display text-lg font-bold text-white">
              Select a Friend or Study Group
            </h2>
            <p className="text-xs leading-relaxed text-slate-400">
              Pick a friend or study room on the left to share text messages, question photos, and solutions—or add a peer using their Unique Vajra ID (<span className="font-mono text-slate-300">{state.vajraId}</span>).
            </p>
          </div>
        ) : (
          <>
            <div className="border-b border-slate-800 px-4 py-3 flex items-center justify-between gap-2 bg-[#080D1A]">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => setActiveChatId(null)}
                  className="md:hidden rounded-lg border border-slate-800 p-1.5 text-slate-300"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-white">
                    {activeTitle}
                  </p>
                  <p className="text-[11px] text-emerald-400">{activeSubtitle}</p>
                </div>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {activeMessages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-1">
                  <MessageSquare className="h-6 w-6 opacity-40" />
                  <p className="text-xs">Send a message or question photo to start chatting</p>
                </div>
              ) : (
                activeMessages.map((m) => {
                  const mine = m.senderVajraId === state.vajraId;
                  return (
                    <div key={m.id} className={mine ? "flex justify-end" : "flex justify-start"}>
                      <div
                        className={
                          mine
                            ? "group relative max-w-[82%] rounded-2xl rounded-br-sm bg-sky-500 px-3.5 py-2 text-xs sm:text-sm text-slate-950 font-medium space-y-1.5"
                            : "group relative max-w-[82%] rounded-2xl rounded-bl-sm border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs sm:text-sm text-slate-100 space-y-1.5"
                        }
                      >
                        <div className="flex items-center justify-between gap-3">
                          {!mine && (
                            <span className="text-[10px] font-semibold text-sky-400">
                              {m.senderName}
                            </span>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDeleteMessage(m.id)}
                            title="Delete message"
                            className="opacity-60 hover:opacity-100 ml-auto"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </div>

                        {m.imageDataUrl && (
                          <img
                            src={m.imageDataUrl}
                            alt="Shared attachment"
                            className="max-h-56 rounded-xl object-contain border border-black/15"
                          />
                        )}

                        {m.text && <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>}

                        <p
                          className={
                            mine
                              ? "text-[9px] text-slate-900/70 text-right"
                              : "text-[9px] text-slate-500 text-right"
                          }
                        >
                          {m.timestamp}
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
              onSubmit={handleSend}
              className="border-t border-slate-800 p-2.5 flex items-center gap-2 bg-[#080D1A]"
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
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-slate-950 hover:bg-sky-400 transition"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}

export default function ConnectPage() {
  return (
    <Suspense fallback={<div className="p-6 text-xs text-slate-400">Loading Connect...</div>}>
      <MiniWhatsAppConnect />
    </Suspense>
  );
}
// ===== [END SECTION] =====