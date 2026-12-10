// ===== [SECTION: APP / protected / connect / page] =====
"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Send,
  Users,
  MessageSquare,
  Settings,
  Plus,
  Hash,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import {
  loadSocialState,
  saveSocialState,
  type LocalUserPrefs,
  type VajraChatMessage,
} from "@/lib/vajra/socialStorage";

function ConnectContent() {
  const searchParams = useSearchParams();
  const discussTitle = searchParams.get("discuss");

  const [state, setState] = useState<LocalUserPrefs>(() => loadSocialState("Student", "vajra"));
  const [tab, setTab] = useState<"rooms" | "direct">("rooms");
  const [activeChannelId, setActiveChannelId] = useState<string>("room-jee-doubts");
  const [draft, setDraft] = useState("");
  const [newRoomName, setNewRoomName] = useState("");
  const [showNewRoom, setShowNewRoom] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const loaded = loadSocialState("Student", "vajra");
    setState(loaded);
    if (discussTitle) {
      setTab("rooms");
      setActiveChannelId("room-jee-doubts");
      setDraft("Discussing: " + discussTitle + " — ");
    }
  }, [discussTitle]);

  // Lightweight live broadcast channel via Supabase Realtime
  useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel("vajra-connect-live")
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
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const activeMessages = state.messages.filter((m) => m.channelId === activeChannelId);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeMessages.length, activeChannelId]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    const msg: VajraChatMessage = {
      id: "msg_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      channelId: activeChannelId,
      senderName: state.displayName,
      senderVajraId: state.vajraId,
      text: draft.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const next = { ...state, messages: [...state.messages, msg] };
    setState(next);
    saveSocialState(next);
    setDraft("");

    try {
      const supabase = createClient();
      await supabase.channel("vajra-connect-live").send({
        type: "broadcast",
        event: "chat_msg",
        payload: msg,
      });
    } catch {
      // local message already saved
    }
  };

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;
    const room = {
      id: "room_" + Date.now(),
      name: newRoomName.trim(),
      topic: "Student study room",
      members: [state.displayName],
    };
    const next = { ...state, groups: [...state.groups, room] };
    setState(next);
    saveSocialState(next);
    setActiveChannelId(room.id);
    setNewRoomName("");
    setShowNewRoom(false);
  };

  const activeLabel =
    tab === "rooms"
      ? state.groups.find((g) => g.id === activeChannelId)?.name ?? "Study Room"
      : state.friends.find((f) => f.vajraId === activeChannelId)?.name ?? "Direct Chat";

  return (
    <div className="mx-auto max-w-4xl flex flex-col h-[calc(100vh-110px)] space-y-3">
      {/* Compact Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h1 className="font-display text-xl font-bold text-white">Connect</h1>
          <div className="flex rounded-xl border border-slate-800 bg-[#0D1424] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => {
                setTab("rooms");
                if (state.groups[0]) setActiveChannelId(state.groups[0].id);
              }}
              className={
                tab === "rooms"
                  ? "rounded-lg bg-sky-500 px-3 py-1 font-semibold text-slate-950"
                  : "rounded-lg px-3 py-1 text-slate-400 hover:text-white"
              }
            >
              Rooms
            </button>
            <button
              type="button"
              onClick={() => {
                setTab("direct");
                if (state.friends[0]) setActiveChannelId(state.friends[0].vajraId);
              }}
              className={
                tab === "direct"
                  ? "rounded-lg bg-sky-500 px-3 py-1 font-semibold text-slate-950"
                  : "rounded-lg px-3 py-1 text-slate-400 hover:text-white"
              }
            >
              Friends ({state.friends.length})
            </button>
          </div>
        </div>

        <Link
          href="/settings"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-sky-400/40 hover:text-white transition"
        >
          <Settings className="h-3.5 w-3.5 text-sky-400" /> Friends &amp; ID
        </Link>
      </div>

      {/* Horizontal Pill Channel Selector (Mobile-First) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {tab === "rooms" ? (
          <>
            {state.groups.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => setActiveChannelId(g.id)}
                className={
                  activeChannelId === g.id
                    ? "shrink-0 inline-flex items-center gap-1.5 rounded-full bg-sky-500/20 border border-sky-400/50 px-3.5 py-1.5 text-xs font-semibold text-sky-200"
                    : "shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#0D1424] border border-slate-800 px-3.5 py-1.5 text-xs text-slate-400 hover:text-white"
                }
              >
                <Hash className="h-3 w-3" /> {g.name}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setShowNewRoom((v) => !v)}
              className="shrink-0 inline-flex items-center gap-1 rounded-full border border-dashed border-slate-700 px-3 py-1.5 text-xs text-slate-400 hover:text-white"
            >
              <Plus className="h-3 w-3" /> New Room
            </button>
          </>
        ) : state.friends.length === 0 ? (
          <Link
            href="/settings"
            className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-slate-700 px-3.5 py-1.5 text-xs text-sky-400 hover:border-sky-400/50"
          >
            <Users className="h-3.5 w-3.5" /> Add a friend in Settings to start chatting
          </Link>
        ) : (
          state.friends.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setActiveChannelId(f.vajraId)}
              className={
                activeChannelId === f.vajraId
                  ? "shrink-0 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 px-3.5 py-1.5 text-xs font-semibold text-emerald-200"
                  : "shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[#0D1424] border border-slate-800 px-3.5 py-1.5 text-xs text-slate-400 hover:text-white"
              }
            >
              <MessageSquare className="h-3 w-3" /> {f.name}
            </button>
          ))
        )}
      </div>

      {showNewRoom && (
        <form onSubmit={handleCreateRoom} className="flex gap-2">
          <input
            type="text"
            value={newRoomName}
            onChange={(e) => setNewRoomName(e.target.value)}
            placeholder="Room name (e.g., Rotational Physics Doubt Squad)"
            className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-sky-400 focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950"
          >
            Create
          </button>
        </form>
      )}

      {/* Minimal Chat Canvas */}
      <div className="flex-1 flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0D1424]">
        <div className="border-b border-slate-800/80 px-4 py-2.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-white">{activeLabel}</span>
          <span className="text-[10px] font-mono text-emerald-400">● Live</span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {activeMessages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-1.5">
              <MessageSquare className="h-6 w-6 opacity-50" />
              <p className="text-xs">No messages yet. Start the discussion below.</p>
            </div>
          ) : (
            activeMessages.map((m) => {
              const mine = m.senderVajraId === state.vajraId;
              return (
                <div key={m.id} className={mine ? "flex justify-end" : "flex justify-start"}>
                  <div
                    className={
                      mine
                        ? "max-w-[80%] rounded-2xl rounded-br-sm bg-sky-500 px-3.5 py-2 text-xs sm:text-sm text-slate-950 font-medium"
                        : "max-w-[80%] rounded-2xl rounded-bl-sm border border-slate-800 bg-slate-900 px-3.5 py-2 text-xs sm:text-sm text-slate-100"
                    }
                  >
                    {!mine && (
                      <p className="text-[10px] font-semibold text-sky-400 mb-0.5">
                        {m.senderName}
                      </p>
                    )}
                    <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>
                    <p
                      className={
                        mine
                          ? "mt-1 text-[9px] text-slate-900/70 text-right"
                          : "mt-1 text-[9px] text-slate-500 text-right"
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

        <form
          onSubmit={handleSend}
          className="border-t border-slate-800/80 p-2.5 flex items-center gap-2 bg-[#080D1A]"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Write a message..."
            className="flex-1 rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-500 text-slate-950 hover:bg-sky-400 transition"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

export default function ConnectPage() {
  return (
    <Suspense fallback={<div className="p-6 text-xs text-slate-400">Loading Connect...</div>}>
      <ConnectContent />
    </Suspense>
  );
}
// ===== [END SECTION] =====
