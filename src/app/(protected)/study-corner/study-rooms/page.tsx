"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Copy,
  Flame,
  Gem,
  Headphones,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { emitGemCredit } from "@/components/layout/GemBurstOverlay";
import { playVajraChime } from "@/lib/vajra/soundEngine";

interface RoomPreset {
  id: string;
  name: string;
  tag: string;
  accent: string;
}

interface RoomMember {
  userId: string;
  name: string;
  studentClass: string;
  topic: string;
  durationMin: number;
  remainingSec: number;
  paused: boolean;
  isMe: boolean;
}

interface CheerItem {
  id: string;
  senderName: string;
  text: string;
}

const PUBLIC_ROOMS: RoomPreset[] = [
  { id: "room-physics-deep", name: "Physics Deep Focus", tag: "Mechanics & Electrodynamics", accent: "text-cyan-300 border-cyan-400/35 bg-cyan-500/10" },
  { id: "room-chem-ncert", name: "Chem & NCERT Vault", tag: "Organic & Inorganic Drill", accent: "text-emerald-300 border-emerald-400/35 bg-emerald-500/10" },
  { id: "room-maths-grind", name: "Maths Grind Room", tag: "Calculus, Vectors & Conics", accent: "text-indigo-300 border-indigo-400/35 bg-indigo-500/10" },
  { id: "room-99-squad", name: "99%ile Focus Squad", tag: "All-Subject Silent Sprint", accent: "text-amber-300 border-amber-400/35 bg-amber-500/10" },
];

const QUIET_CHEERS = [
  "Locked in! Keep going",
  "50-min streak mode ON",
  "Crushing PYQs silently",
  "Stay sharp, zero distractions",
];

function fmtClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function CoStudyPomodoroRoomsPage() {
  const [activeRoomId, setActiveRoomId] = useState(PUBLIC_ROOMS[0].id);
  const [activeRoomName, setActiveRoomName] = useState(PUBLIC_ROOMS[0].name);
  const [customCodeInput, setCustomCodeInput] = useState("");
  const [copiedCode, setCopiedCode] = useState(false);

  const [topic, setTopic] = useState("Solving JEE Main PYQs");
  const [durationMin, setDurationMin] = useState<15 | 25 | 50>(25);
  const [isBreak, setIsBreak] = useState(false);
  const [remainingSec, setRemainingSec] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  const [roomCounts, setRoomCounts] = useState<Record<string, number>>({});
  const [members, setMembers] = useState<RoomMember[]>([]);
  const [cheers, setCheers] = useState<CheerItem[]>([]);
  const [sessionBanner, setSessionBanner] = useState<string | null>(null);

  const completedRef = useRef(false);

  const fetchRoomState = useCallback(async (roomId: string) => {
    try {
      const res = await fetch(`/api/study-rooms?roomId=${encodeURIComponent(roomId)}`, {
        cache: "no-store",
      });
      if (!res.ok) return;
      const d = await res.json();
      setRoomCounts(d.roomCounts || {});
      setMembers(Array.isArray(d.members) ? d.members : []);
      setCheers(Array.isArray(d.cheers) ? d.cheers : []);
    } catch {}
  }, []);

  const sendHeartbeat = useCallback(
    async (remSec: number, isPaused: boolean) => {
      try {
        await fetch("/api/study-rooms", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "heartbeat",
            roomId: activeRoomId,
            roomName: activeRoomName,
            topic: isBreak ? "5-Min Break" : topic,
            durationMin,
            remainingSec: remSec,
            paused: isPaused,
          }),
        });
      } catch {}
    },
    [activeRoomId, activeRoomName, topic, durationMin, isBreak]
  );

  // Poll active room every 12s & clean up presence on unmount
  useEffect(() => {
    void fetchRoomState(activeRoomId);
    const poll = setInterval(() => {
      if (document.visibilityState === "visible") {
        void fetchRoomState(activeRoomId);
      }
    }, 12000);
    return () => clearInterval(poll);
  }, [activeRoomId, fetchRoomState]);

  useEffect(() => {
    return () => {
      fetch("/api/study-rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "leave", roomId: activeRoomId }),
        keepalive: true,
      }).catch(() => {});
    };
  }, [activeRoomId]);

  // Send live heartbeat whenever running or switching rooms
  useEffect(() => {
    if (!running) return;
    void sendHeartbeat(remainingSec, false);
    const hb = setInterval(() => {
      void sendHeartbeat(remainingSec, false);
    }, 25000);
    return () => clearInterval(hb);
  }, [running, activeRoomId, sendHeartbeat, remainingSec]);

  // 1-second timer tick
  useEffect(() => {
    if (!running) return;
    if (remainingSec <= 0) {
      setRunning(false);
      if (!isBreak && !completedRef.current) {
        completedRef.current = true;
        playVajraChime("badge");
        fetch("/api/study-rooms", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "complete",
            roomId: activeRoomId,
            durationMin,
            squadCount: Math.max(1, members.length),
          }),
        })
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => {
            if (d?.awarded > 0 && typeof d.newBalance === "number") {
              emitGemCredit({
                awarded: d.awarded,
                newBalance: d.newBalance,
                label: d.squadBonus ? "Co-Study Squad Bonus!" : "Pomodoro Focus Reward",
              });
              setSessionBanner(
                `Focus block complete! Earned +${d.awarded} VAJRA Gems${d.squadBonus ? " (includes +5 Squad Bonus!)" : ""}. Take a 5-min break.`
              );
            } else {
              setSessionBanner("Focus block complete! Take a quick 5-minute break.");
            }
          })
          .catch(() => {});
      }
      return;
    }
    const t = setInterval(() => setRemainingSec((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [running, remainingSec, isBreak, activeRoomId, durationMin, members.length]);

  const selectDuration = (mins: 15 | 25 | 50) => {
    setRunning(false);
    setIsBreak(false);
    setDurationMin(mins);
    setRemainingSec(mins * 60);
    completedRef.current = false;
    setSessionBanner(null);
  };

  const startBreak = () => {
    setRunning(true);
    setIsBreak(true);
    setRemainingSec(5 * 60);
    completedRef.current = false;
    playVajraChime("click");
  };

  const joinPrivateCode = () => {
    const clean = customCodeInput.trim().toUpperCase().replace(/[^A-Z0-9-]/g, "");
    const code = clean || `SQUAD-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    setActiveRoomId(`priv-${code.toLowerCase()}`);
    setActiveRoomName(`Private Squad: ${code}`);
    setCustomCodeInput(code);
    playVajraChime("click");
  };

  const sendCheer = async (text: string) => {
    playVajraChime("send");
    try {
      await fetch("/api/study-rooms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "cheer", roomId: activeRoomId, cheerText: text }),
      });
      void fetchRoomState(activeRoomId);
    } catch {}
  };

  const totalSec = isBreak ? 5 * 60 : durationMin * 60;
  const pct = Math.max(0, Math.min(100, ((totalSec - remainingSec) / totalSec) * 100));
  const dashOffset = 283 - (283 * pct) / 100;

  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-6 sm:py-6 space-y-5 vajra-page-enter">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href="/study-corner" className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-400 hover:text-sky-300">
          <ArrowLeft className="h-4 w-4" /> Back to Study Corner
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-bold text-emerald-300">
          <Gem className="h-3.5 w-3.5" /> +15 Gems (+5 Squad Bonus)
        </span>
      </div>

      {/* Hero */}
      <div className="rounded-2xl border border-slate-800 bg-[#0b1122]/95 p-4 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
            <Headphones className="h-6 w-6 text-sky-400" /> Live Co-Study Pomodoro Rooms
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl">
            Study silently alongside friends in real time. Pick your topic, start a 25m or 50m Pomodoro block, and earn bonus VAJRA Gems together.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-xl border border-sky-400/35 bg-sky-500/10 px-3 py-1.5 text-xs font-bold text-sky-200">
            Active Room: {activeRoomName}
          </span>
        </div>
      </div>

      {sessionBanner && (
        <div className="rounded-xl border border-emerald-400/45 bg-emerald-500/15 px-4 py-3 text-xs font-semibold text-emerald-200 flex items-center justify-between gap-2">
          <span>{sessionBanner}</span>
          <button type="button" onClick={startBreak} className="rounded-lg bg-emerald-500 px-3 py-1 text-slate-950 font-bold">
            Start 5m Break
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* LEFT: Room Picker + Private Squad Code */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-2.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Public Focus Rooms
            </h2>
            {PUBLIC_ROOMS.map((r) => {
              const active = activeRoomId === r.id;
              const cnt = roomCounts[r.id] || 0;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setActiveRoomId(r.id);
                    setActiveRoomName(r.name);
                    playVajraChime("click");
                  }}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl border p-3 text-left transition ${
                    active ? "border-sky-400 bg-sky-500/15" : "border-slate-800 bg-[#070b17] hover:border-slate-600"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">{r.name}</div>
                    <div className="text-[10.5px] text-slate-400 truncate">{r.tag}</div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-slate-800 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-300 shrink-0">
                    <Users className="h-3 w-3" /> {cnt}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Private Friend Squad */}
          <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-amber-400" /> Private Squad Room
            </h2>
            <div className="flex gap-2">
              <input
                type="text"
                value={customCodeInput}
                onChange={(e) => setCustomCodeInput(e.target.value.toUpperCase())}
                placeholder="Enter code or leave blank..."
                className="flex-1 rounded-xl border border-slate-800 bg-[#070b17] px-3 py-2 font-mono text-xs text-white outline-none focus:border-sky-400"
              />
              <button
                type="button"
                onClick={joinPrivateCode}
                className="inline-flex items-center gap-1 rounded-xl bg-sky-500 px-3 py-2 text-xs font-bold text-slate-950"
              >
                <Plus className="h-3.5 w-3.5" /> Join
              </button>
            </div>
            {activeRoomId.startsWith("priv-") && (
              <button
                type="button"
                onClick={() => {
                  const code = activeRoomId.replace("priv-", "").toUpperCase();
                  navigator.clipboard?.writeText(code);
                  setCopiedCode(true);
                  setTimeout(() => setCopiedCode(false), 1800);
                }}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-500/10 py-1.5 font-mono text-xs font-bold text-sky-300"
              >
                {copiedCode ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copiedCode ? "Code Copied!" : `Copy Squad Code: ${activeRoomId.replace("priv-", "").toUpperCase()}`}
              </button>
            )}
          </div>
        </div>

        {/* CENTER: Live Pomodoro Focus Console */}
        <div className="lg:col-span-4 rounded-2xl border border-sky-500/30 bg-[#0b1122] p-5 flex flex-col items-center justify-between space-y-5">
          <div className="w-full space-y-1.5">
            <label className="text-[11px] font-semibold text-slate-400">What are you studying right now?</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              maxLength={60}
              className="w-full rounded-xl border border-slate-800 bg-[#070b17] px-3 py-2 text-xs font-semibold text-white outline-none focus:border-sky-400"
            />
          </div>

          {/* SVG Circular Countdown */}
          <div className="relative h-48 w-48">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(148,163,184,0.15)" strokeWidth="6" />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke={isBreak ? "#34d399" : "#38bdf8"}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="283"
                strokeDashoffset={dashOffset}
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {isBreak ? "Break Time" : running ? "Deep Focus" : "Ready"}
              </span>
              <span className="font-mono text-4xl font-extrabold text-white mt-0.5">
                {fmtClock(remainingSec)}
              </span>
              <span className="text-[11px] text-sky-300 font-semibold mt-1">
                {durationMin}m block
              </span>
            </div>
          </div>

          {/* Duration Pills */}
          <div className="flex items-center gap-2">
            {([15, 25, 50] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => selectDuration(m)}
                className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-bold transition ${
                  !isBreak && durationMin === m
                    ? "border-sky-400 bg-sky-500/20 text-sky-200"
                    : "border-slate-800 bg-[#070b17] text-slate-400 hover:text-white"
                }`}
              >
                {m}m
              </button>
            ))}
            <button
              type="button"
              onClick={startBreak}
              className={`rounded-xl border px-3 py-1.5 font-mono text-xs font-bold transition ${
                isBreak
                  ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                  : "border-slate-800 bg-[#070b17] text-slate-400 hover:text-white"
              }`}
            >
              5m Break
            </button>
          </div>

          {/* Play / Pause / Reset */}
          <div className="flex w-full items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const next = !running;
                setRunning(next);
                completedRef.current = false;
                playVajraChime("click");
                void sendHeartbeat(remainingSec, !next);
                void fetchRoomState(activeRoomId);
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-sky-500 py-3 text-sm font-extrabold text-slate-950 hover:brightness-110"
            >
              {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {running ? "Pause Timer" : "Start Focus"}
            </button>
            <button
              type="button"
              onClick={() => {
                setRunning(false);
                setRemainingSec(isBreak ? 5 * 60 : durationMin * 60);
                completedRef.current = false;
              }}
              className="rounded-xl border border-slate-800 bg-[#070b17] p-3 text-slate-300 hover:text-white"
              title="Reset Timer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* RIGHT: Live Squadmates & Quiet Cheers */}
        <div className="lg:col-span-4 space-y-4">
          <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-emerald-400" /> Studying Live ({members.length})
              </h2>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            </div>

            {members.length === 0 ? (
              <p className="rounded-xl border border-slate-800 bg-[#070b17] p-4 text-center text-xs text-slate-400">
                Press <strong>Start Focus</strong> to appear live here—invite friends with a squad code for +5 Squad Bonus Gems!
              </p>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto pr-1 virtus-scroll">
                {members.map((m) => (
                  <div
                    key={m.userId}
                    className={`rounded-xl border p-2.5 text-xs ${
                      m.isMe ? "border-sky-400/45 bg-sky-500/10" : "border-slate-800 bg-[#070b17]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-white truncate">
                        {m.name} {m.isMe && <span className="text-[9px] text-sky-300">(YOU)</span>}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-amber-300 shrink-0">
                        {m.paused ? "Paused" : `${Math.ceil(m.remainingSec / 60)}m left`}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-400 truncate mt-0.5">
                      {m.topic} {"\u00b7"} {m.studentClass}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Silent Focus Cheers */}
          <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-3">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Flame className="h-3.5 w-3.5 text-amber-400" /> Silent Squad Cheers
            </h2>
            <div className="grid grid-cols-2 gap-1.5">
              {QUIET_CHEERS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => void sendCheer(c)}
                  className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-800 bg-[#070b17] px-2.5 py-2 text-[10.5px] font-semibold text-slate-300 hover:border-sky-400/50 hover:text-white transition"
                >
                  <Zap className="h-3 w-3 text-amber-400 shrink-0" />
                  <span className="truncate">{c}</span>
                </button>
              ))}
            </div>
            {cheers.length > 0 && (
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1 virtus-scroll">
                {cheers.slice(0, 6).map((ch) => (
                  <div key={ch.id} className="rounded-lg bg-[#070b17] px-2.5 py-1.5 text-[11px] text-slate-300">
                    <strong className="text-sky-300">{ch.senderName}:</strong> {ch.text}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
