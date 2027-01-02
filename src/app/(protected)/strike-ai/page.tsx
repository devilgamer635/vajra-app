"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Atom,
  BookmarkCheck,
  BookmarkPlus,
  Bot,
  Calculator,
  CalendarClock,
  Check,
  Copy,
  Flame,
  FlaskConical,
  Gem,
  History,
  Loader2,
  Menu,
  Plus,
  RotateCcw,
  Send,
  Sigma,
  Sparkles,
  Swords,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  X,
  Zap,
} from "lucide-react";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { cn } from "@/lib/utils";
import { playVajraChime } from "@/lib/vajra/soundEngine";

type StudioModeId = "all" | "physics" | "chemistry" | "mathematics" | "solver" | "planner";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  provider?: string;
  memoryId?: string | null;
  gemsCharged?: number;
  feedback?: "up" | "down" | null;
  savedMistake?: boolean;
}

interface SavedSession {
  sessionId: string;
  title: string;
  mode: StudioModeId;
  updatedAt: string;
  messages: Message[];
}

const STUDIO_MODES: Array<{
  id: StudioModeId;
  label: string;
  short: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  starters: Array<{ tag: string; prompt: string }>;
}> = [
  {
    id: "all",
    label: "All PCM Tutor",
    short: "All PCM",
    icon: Sparkles,
    accent: "text-cyan-300 border-cyan-400/40 bg-cyan-500/15",
    starters: [
      { tag: "Physics", prompt: "A block slides down a rough incline of angle theta with friction mu. Find acceleration & min theta to slide." },
      { tag: "Chemistry", prompt: "Compare SN1 vs SN2 reactions with stereochemistry and solvent rules" },
      { tag: "Solver", prompt: "Find determinant of [[2, 1, 0], [0, 3, 1], [1, 0, 2]]" },
      { tag: "Planner", prompt: "Help me plan a 2-hour revision block for Rotational Motion" },
    ],
  },
  {
    id: "physics",
    label: "Physics Lab",
    short: "Physics",
    icon: Atom,
    accent: "text-sky-300 border-sky-400/40 bg-sky-500/15",
    starters: [
      { tag: "Mechanics", prompt: "Explain Rotational Motion, Torque & Pure Rolling on an incline with formulas" },
      { tag: "Electrostatics", prompt: "Explain Electrostatics Coulomb Law, Gauss Law & Dipole formulas" },
      { tag: "Circuits", prompt: "Equivalent resistance of resistors 4, 6, 12 in parallel" },
      { tag: "Kinematics", prompt: "Kinematics u=10, a=2, t=5 find v and s" },
    ],
  },
  {
    id: "chemistry",
    label: "Chemistry Lab",
    short: "Chemistry",
    icon: FlaskConical,
    accent: "text-emerald-300 border-emerald-400/40 bg-emerald-500/15",
    starters: [
      { tag: "Organic", prompt: "Compare SN1 vs SN2 reactions with stereochemistry and solvent rules" },
      { tag: "Ionic Eq", prompt: "Find pH of 0.001 M HCl" },
      { tag: "Solutions", prompt: "Molarity dilution M1=2, V1=50, V2=200 find M2" },
      { tag: "Coordination", prompt: "Explain Crystal Field Theory, CFSE and spin-only magnetic moment" },
    ],
  },
  {
    id: "mathematics",
    label: "Maths Engine",
    short: "Maths",
    icon: Sigma,
    accent: "text-indigo-300 border-indigo-400/40 bg-indigo-500/15",
    starters: [
      { tag: "Calculus", prompt: "Key Definite Integration and King property shortcuts" },
      { tag: "Vectors", prompt: "Find dot product, cross product and angle between vectors (2, -1, 3) and (1, 4, -2)" },
      { tag: "Algebra", prompt: "Solve 2x^2 - 7x + 3 = 0" },
      { tag: "Geometry", prompt: "Find distance, midpoint and line through (1, 2) and (4, 6)" },
    ],
  },
  {
    id: "solver",
    label: "Symbolic Solver",
    short: "Solver",
    icon: Calculator,
    accent: "text-amber-300 border-amber-400/40 bg-amber-500/15",
    starters: [
      { tag: "Matrix 3x3", prompt: "Find determinant of [[1, 2, 3], [0, 4, 5], [1, 0, 6]]" },
      { tag: "3D Vectors", prompt: "Cross product and angle between vectors (1, 2, 3) and (4, 5, 6)" },
      { tag: "SUVAT", prompt: "Kinematics u=20, v=0, a=-4 find t and s" },
      { tag: "Capacitors", prompt: "Equivalent capacitance of capacitors 3, 6, 2 in series" },
    ],
  },
  {
    id: "planner",
    label: "Study Planner",
    short: "Planner",
    icon: CalendarClock,
    accent: "text-fuchsia-300 border-fuchsia-400/40 bg-fuchsia-500/15",
    starters: [
      { tag: "2h Sprint", prompt: "Help me plan a 2-hour revision block for Rotational Motion" },
      { tag: "Weak Topic", prompt: "Create a 7-day plan to master Electrostatics and Capacitors for JEE Main" },
      { tag: "Mock Strategy", prompt: "How should I split 3 hours across Physics, Chemistry and Maths in JEE Main?" },
      { tag: "Accuracy", prompt: "How do I reduce negative marking and silly mistakes in mocks?" },
    ],
  },
];

const QUICK_MATH_TOKENS = [
  { label: "Quadratic", insert: "Solve 2x^2 - 7x + 3 = 0" },
  { label: "det 3x3", insert: "det [[1,2,3],[0,4,5],[1,0,6]]" },
  { label: "Vectors", insert: "dot and cross product of vectors (2,-1,3) and (1,4,-2)" },
  { label: "SUVAT", insert: "Kinematics u=10, a=2, t=5 find v and s" },
  { label: "Parallel R", insert: "resistors 4, 6, 12 in parallel" },
  { label: "Dilution", insert: "dilution M1=2, V1=50, V2=200" },
  { label: "pH", insert: "Find pH of 0.001 M HCl" },
];

function providerBadge(provider?: string): { label: string; cls: string } {
  if (!provider) return { label: "Strike AI", cls: "border-slate-700 text-slate-300" };
  if (provider.includes("symbolic")) {
    return { label: "Symbolic Solver", cls: "border-amber-400/40 bg-amber-500/15 text-amber-200" };
  }
  if (provider.includes("strike_memory")) {
    return { label: "Verified Memory", cls: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200" };
  }
  if (provider.includes("scope_guard")) {
    return { label: "Free Guard", cls: "border-slate-600 bg-slate-800 text-slate-300" };
  }
  return { label: "PCM Brain + PYQ RAG", cls: "border-cyan-400/40 bg-cyan-500/15 text-cyan-200" };
}

function StrikeAiStudioInner() {
  const searchParams = useSearchParams();
  const [sessionId, setSessionId] = useState<string>(() => "st_" + Date.now());
  const [mode, setMode] = useState<StudioModeId>("all");
  const [messages, setMessages] = useState<Message[]>([]);
  const [history, setHistory] = useState<SavedSession[]>([]);
  const [showMobileDrawer, setShowMobileDrawer] = useState(false);

  const [input, setInput] = useState("");
  const [guidedMode, setGuidedMode] = useState(true);
  const [showMathBar, setShowMathBar] = useState(false);
  const [loading, setLoading] = useState(false);
  const [gemBalance, setGemBalance] = useState<number | null>(null);
  const [costPerChat, setCostPerChat] = useState(5);
  const [insufficientGems, setInsufficientGems] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const autoQueryFiredRef = useRef(false);

  const showNotice = (txt: string) => {
    setToast(txt);
    setTimeout(() => setToast(null), 2600);
  };

  const loadBootstrap = useCallback(async () => {
    try {
      const res = await fetch("/api/strike-ai?history=1", { cache: "no-store" });
      if (!res.ok) return;
      const d = await res.json();
      if (typeof d.balance === "number") setGemBalance(d.balance);
      if (typeof d.costPerChat === "number") setCostPerChat(d.costPerChat);
      if (Array.isArray(d.history)) setHistory(d.history as SavedSession[]);
    } catch {}
  }, []);

  useEffect(() => {
    void loadBootstrap();
  }, [loadBootstrap]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, loading]);

  const persistSession = useCallback(
    async (sid: string, nextMessages: Message[], activeMode: StudioModeId) => {
      const firstUser = nextMessages.find((m) => m.role === "user");
      if (!firstUser) return;
      const title = firstUser.content.slice(0, 56);
      try {
        await fetch("/api/strike-ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "save_history",
            sessionId: sid,
            title,
            mode: activeMode,
            messages: nextMessages.slice(-20),
          }),
        });
        setHistory((prev) => {
          const item: SavedSession = {
            sessionId: sid,
            title,
            mode: activeMode,
            updatedAt: new Date().toISOString(),
            messages: nextMessages.slice(-20),
          };
          return [item, ...prev.filter((h) => h.sessionId !== sid)].slice(0, 20);
        });
      } catch {}
    },
    []
  );

  const sendPrompt = useCallback(
    async (text: string, overrideMode?: StudioModeId) => {
      const trimmed = text.trim();
      if (!trimmed || loading) return;

      const activeMode = overrideMode || mode;
      setInsufficientGems(false);
      const userMsg: Message = {
        id: "u_" + Date.now(),
        role: "user",
        content: trimmed,
      };
      const nextHistory = [...messages, userMsg];
      setMessages(nextHistory);
      setInput("");
      setLoading(true);
      playVajraChime("send");

      try {
        const subjectParam =
          activeMode === "physics" || activeMode === "chemistry" || activeMode === "mathematics"
            ? activeMode
            : null;
        const res = await fetch("/api/strike-ai", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: trimmed,
            guidedMode,
            subject: subjectParam,
            messages: nextHistory.map(({ role, content }) => ({ role, content })),
          }),
        });
        const data = await res.json();

        if (res.status === 402 || data.code === "INSUFFICIENT_GEMS") {
          setInsufficientGems(true);
          if (typeof data.balance === "number") setGemBalance(data.balance);
          playVajraChime("wrong");
          const errMsg: Message = {
            id: "gems_" + (Date.now() + 1),
            role: "assistant",
            content:
              data.error ||
              `You need **${costPerChat} VAJRA Gems** per Strike AI chat. Complete today's **Daily 5 (+25 Gems)** or a **Formula Sprint (+20 Gems)** to recharge instantly!`,
            provider: "vajra_scope_guard",
            gemsCharged: 0,
          };
          setMessages((prev) => [...prev, errMsg]);
          return;
        }

        const replyText =
          res.ok && (typeof data.text === "string" || typeof data.reply === "string")
            ? String(data.text || data.reply)
            : String(data.error || "Strike AI could not process that right now. Please retry.");

        const aiMsg: Message = {
          id: "a_" + (Date.now() + 1),
          role: "assistant",
          content: replyText,
          provider: data.provider || "vajra_local_engine",
          memoryId: data.memoryId || null,
          gemsCharged: typeof data.gemsCharged === "number" ? data.gemsCharged : 0,
          feedback: null,
        };

        const updatedThread = [...nextHistory, aiMsg];
        setMessages(updatedThread);
        playVajraChime("correct");

        if (typeof data.newBalance === "number") {
          setGemBalance(data.newBalance);
          window.dispatchEvent(
            new CustomEvent("VIRTUS:gem-balance", { detail: { newBalance: data.newBalance } })
          );
        }

        void persistSession(sessionId, updatedThread, activeMode);
      } catch {
        setMessages((prev) => [
          ...prev,
          {
            id: "err_" + Date.now(),
            role: "assistant",
            content: "Network hiccup while contacting Strike AI. Please check your connection and try again.",
          },
        ]);
      } finally {
        setLoading(false);
      }
    },
    [loading, mode, messages, guidedMode, costPerChat, persistSession, sessionId]
  );

  // Auto-ask when arriving from Home Dashboard Quick-Ask bar (?q=...)
  useEffect(() => {
    const q = searchParams.get("q");
    if (q && q.trim() && !autoQueryFiredRef.current) {
      autoQueryFiredRef.current = true;
      void sendPrompt(q.trim());
    }
  }, [searchParams, sendPrompt]);

  const handleVote = async (msg: Message, vote: "up" | "down") => {
    setMessages((prev) => prev.map((m) => (m.id === msg.id ? { ...m, feedback: vote } : m)));
    playVajraChime("click");
    if (!msg.memoryId) return;
    try {
      await fetch("/api/strike-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "feedback", memoryId: msg.memoryId, vote }),
      });
    } catch {}
  };

  const handleSaveMistake = async (msg: Message, idx: number) => {
    const prevUser = messages
      .slice(0, idx)
      .reverse()
      .find((m) => m.role === "user");
    const title = prevUser?.content.slice(0, 90) || "Strike AI Concept Note";
    setMessages((prev) => prev.map((m) => (m.id === msg.id ? { ...m, savedMistake: true } : m)));
    playVajraChime("gem");
    try {
      await fetch("/api/strike-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "save_mistake",
          title,
          subject: mode,
          content: msg.content.slice(0, 1800),
        }),
      });
      showNotice("Saved to your Strike Revision Book!");
    } catch {}
  };

  const startNewChat = () => {
    setSessionId("st_" + Date.now());
    setMessages([]);
    setInsufficientGems(false);
    setShowMobileDrawer(false);
    playVajraChime("click");
  };

  const deleteSavedSession = async (sid: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHistory((prev) => prev.filter((h) => h.sessionId !== sid));
    if (sid === sessionId) {
      setSessionId("st_" + Date.now());
      setMessages([]);
    }
    try {
      await fetch("/api/strike-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete_history", sessionId: sid }),
      });
    } catch {}
  };

  const activeModeObj = useMemo(
    () => STUDIO_MODES.find((m) => m.id === mode) || STUDIO_MODES[0],
    [mode]
  );

  const SidebarContent = (
    <div className="flex h-full flex-col bg-[#070c1a] p-3.5 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0b1122] px-2.5 py-1.5 text-xs font-semibold text-slate-300 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Home
        </Link>
        <button
          type="button"
          onClick={startNewChat}
          className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-extrabold text-slate-950 hover:brightness-110 transition"
        >
          <Plus className="h-3.5 w-3.5" /> New Doubt
        </button>
      </div>

      {/* Studio Subject Modes */}
      <div className="space-y-1.5">
        <div className="px-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
          Studio Modes
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {STUDIO_MODES.map((m) => {
            const Icon = m.icon;
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setMode(m.id);
                  setShowMobileDrawer(false);
                  playVajraChime("click");
                }}
                className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-2 text-left text-[11px] font-bold transition ${
                  active
                    ? m.accent
                    : "border-slate-800/90 bg-[#0b1122] text-slate-400 hover:border-slate-700 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{m.short}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Doubt History */}
      <div className="flex-1 min-h-0 flex flex-col space-y-1.5">
        <div className="flex items-center justify-between px-1">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
            <History className="h-3 w-3" /> Saved Doubts ({history.length})
          </span>
        </div>
        <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 virtus-scroll">
          {history.length === 0 ? (
            <div className="rounded-xl border border-slate-800/80 bg-[#0b1122]/60 p-3 text-[11px] text-slate-500">
              Your solved PCM doubts sync here automatically across devices.
            </div>
          ) : (
            history.map((h) => {
              const selected = h.sessionId === sessionId;
              return (
                <div
                  key={h.sessionId}
                  onClick={() => {
                    setSessionId(h.sessionId);
                    setMode(h.mode || "all");
                    setMessages(h.messages || []);
                    setShowMobileDrawer(false);
                  }}
                  className={`group flex items-center justify-between gap-2 rounded-xl border px-2.5 py-2 text-xs cursor-pointer transition ${
                    selected
                      ? "border-sky-400/50 bg-sky-500/15 text-white"
                      : "border-slate-800/80 bg-[#0b1122]/70 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="truncate font-semibold">{h.title}</div>
                    <div className="text-[10px] text-slate-500 capitalize">
                      {h.mode} {"\u00b7"} {h.messages?.length || 0} msgs
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => void deleteSavedSession(h.sessionId, e)}
                    className="opacity-0 group-hover:opacity-100 rounded p-1 text-slate-400 hover:text-rose-300 transition"
                    title="Delete session"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Connected VAJRA Recharge & Tools */}
      <div className="border-t border-slate-800/90 pt-3 space-y-1.5">
        <Link
          href="/daily-5"
          className="flex items-center justify-between rounded-xl border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-[11px] font-bold text-amber-200 hover:bg-amber-500/20 transition"
        >
          <span className="flex items-center gap-1.5"><Flame className="h-3.5 w-3.5" /> Daily 5 Gauntlet</span>
          <span className="font-mono">+25 Gems</span>
        </Link>
        <Link
          href="/study-corner/formula-sprint"
          className="flex items-center justify-between rounded-xl border border-sky-400/30 bg-sky-500/10 px-3 py-2 text-[11px] font-bold text-sky-200 hover:bg-sky-500/20 transition"
        >
          <span className="flex items-center gap-1.5"><Zap className="h-3.5 w-3.5" /> Formula Sprint</span>
          <span className="font-mono">+20 Gems</span>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl vajra-page-enter">
      <div className="relative grid h-[calc(100dvh-92px)] sm:h-[calc(100dvh-112px)] min-h-[520px] grid-cols-1 overflow-hidden rounded-3xl border border-cyan-500/25 bg-[#090f20]/95 shadow-[0_24px_80px_-24px_rgba(34,211,238,0.22)] lg:grid-cols-[290px_1fr]">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block min-h-0 overflow-hidden border-r border-slate-800/90">
          {SidebarContent}
        </aside>

        {/* Mobile Drawer Overlay */}
        {showMobileDrawer && (
          <div
            className="fixed inset-0 z-50 flex bg-black/75 lg:hidden"
            onClick={() => setShowMobileDrawer(false)}
          >
            <div className="w-72 max-w-[85vw] h-full border-r border-slate-800" onClick={(e) => e.stopPropagation()}>
              {SidebarContent}
            </div>
          </div>
        )}

        {/* RIGHT: Flagship Studio Workspace */}
        <section className="relative flex min-h-0 flex-col min-w-0 bg-gradient-to-b from-[#0b1328]/95 via-[#070d1d] to-[#060a16]">
          {/* Studio Header */}
          <header className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 bg-[#0b1122]/90 px-4 py-3 backdrop-blur-md">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setShowMobileDrawer(true)}
                className="lg:hidden rounded-lg border border-slate-800 bg-[#070b17] p-2 text-slate-300"
                title="Modes & History"
              >
                <Menu className="h-4 w-4" />
              </button>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/40 bg-gradient-to-br from-cyan-500/25 to-indigo-500/25 text-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.25)]">
                <Bot className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h1 className="font-display text-sm sm:text-base font-extrabold text-white truncate">
                    Strike AI Studio 2.0
                  </h1>
                  <span className={`hidden sm:inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${activeModeObj.accent}`}>
                    {activeModeObj.label}
                  </span>
                </div>
                <p className="text-[10.5px] text-slate-400 truncate">
                  Symbolic PCM Solver {"\u00b7"} 1,790+ Live PYQ RAG {"\u00b7"} Zero External API Lag
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-bold text-cyan-200">
                <Gem className="h-3.5 w-3.5 text-cyan-400" />
                {gemBalance !== null ? gemBalance : "--"}
                <span className="text-[10px] text-slate-400 font-normal">({costPerChat}/ask)</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setGuidedMode((v) => !v);
                  playVajraChime("click");
                }}
                className={cn(
                  "rounded-xl border px-2.5 py-1 text-[11px] font-bold transition",
                  guidedMode
                    ? "border-emerald-400/45 bg-emerald-500/15 text-emerald-200"
                    : "border-slate-700 bg-[#070b17] text-slate-400"
                )}
                title="Toggle step-by-step teaching style"
              >
                Guided: {guidedMode ? "ON" : "OFF"}
              </button>
              <button
                type="button"
                onClick={startNewChat}
                className="rounded-xl border border-slate-800 bg-[#070b17] p-1.5 text-slate-400 hover:text-white"
                title="Reset conversation"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </header>

          {toast && (
            <div className="mx-4 mt-3 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-2 text-xs font-semibold text-emerald-200 flex items-center justify-between">
              <span>{toast}</span>
              <button type="button" onClick={() => setToast(null)}><X className="h-3.5 w-3.5" /></button>
            </div>
          )}

          {/* Main Feed OR Welcome Flagship Canvas */}
          <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 py-5 space-y-4 virtus-scroll">
            {messages.length === 0 ? (
              <div className="mx-auto max-w-2xl py-4 sm:py-8 space-y-6">
                <div className="text-center space-y-2.5">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 via-sky-500/15 to-indigo-500/25 text-cyan-300 shadow-[0_0_32px_rgba(34,211,238,0.28)]">
                    <Sparkles className="h-7 w-7" />
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-white via-cyan-100 to-sky-300 bg-clip-text text-transparent">
                    What PCM doubt shall we crush?
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-400 max-w-lg mx-auto">
                    Ask conceptual Physics, Chemistry &amp; Maths questions, run exact symbolic solvers (determinants, 3D vectors, SUVAT, circuits, pH), or generate chapter plans.
                  </p>
                </div>

                {/* Mode-Specific Interactive Starter Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeModeObj.starters.map((st, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => void sendPrompt(st.prompt)}
                      className="group rounded-2xl border border-slate-800/90 bg-[#0b1326]/90 p-4 text-left hover:border-cyan-400/50 hover:bg-[#0e1933] transition-all hover:-translate-y-0.5"
                    >
                      <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-300">
                        {st.tag}
                      </span>
                      <p className="mt-2 text-xs sm:text-sm font-medium text-slate-200 group-hover:text-white leading-snug">
                        {st.prompt}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mx-auto max-w-3xl space-y-4">
                {messages.map((m, idx) => {
                  const isUser = m.role === "user";
                  const badge = providerBadge(m.provider);
                  return (
                    <div
                      key={m.id}
                      className={cn("flex gap-3", isUser ? "justify-end" : "justify-start")}
                    >
                      {!isUser && (
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300 mt-1">
                          <Bot className="h-4 w-4" />
                        </div>
                      )}
                      <div
                        className={cn(
                          "max-w-[88%] sm:max-w-[84%] rounded-2xl px-4 py-3.5 text-sm shadow-lg space-y-2.5",
                          isUser
                            ? "rounded-br-sm bg-gradient-to-br from-sky-600 to-indigo-600 text-white"
                            : "rounded-bl-sm border border-slate-800/90 bg-[#0b1326]/95 text-slate-100"
                        )}
                      >
                        {!isUser && (
                          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2 text-[10px]">
                            <span className={`rounded-full border px-2 py-0.5 font-bold ${badge.cls}`}>
                              {badge.label}
                            </span>
                            {typeof m.gemsCharged === "number" && (
                              <span className="font-mono text-slate-400">
                                {m.gemsCharged === 0 ? "Free" : `-${m.gemsCharged} Gems`}
                              </span>
                            )}
                          </div>
                        )}

                        <div className="leading-relaxed">
                          <KaTeXRenderer text={m.content} />
                        </div>

                        {!isUser && (
                          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-2 text-[11px] text-slate-400">
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard?.writeText(m.content);
                                  setCopiedId(m.id);
                                  setTimeout(() => setCopiedId(null), 1600);
                                }}
                                className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#070b17] px-2 py-1 hover:text-white transition"
                              >
                                {copiedId === m.id ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                                <span>{copiedId === m.id ? "Copied" : "Copy"}</span>
                              </button>
                              <button
                                type="button"
                                disabled={m.savedMistake}
                                onClick={() => void handleSaveMistake(m, idx)}
                                className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-[#070b17] px-2 py-1 hover:border-amber-400/50 hover:text-amber-200 disabled:text-emerald-300 transition"
                              >
                                {m.savedMistake ? <BookmarkCheck className="h-3 w-3" /> : <BookmarkPlus className="h-3 w-3" />}
                                <span>{m.savedMistake ? "Saved" : "Save Note"}</span>
                              </button>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => void handleVote(m, "up")}
                                className={cn(
                                  "rounded-lg p-1.5 hover:bg-slate-800 transition",
                                  m.feedback === "up" && "text-emerald-400 bg-emerald-500/15"
                                )}
                                title="Helpful answer"
                              >
                                <ThumbsUp className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => void handleVote(m, "down")}
                                className={cn(
                                  "rounded-lg p-1.5 hover:bg-slate-800 transition",
                                  m.feedback === "down" && "text-rose-400 bg-rose-500/15"
                                )}
                                title="Needs improvement"
                              >
                                <ThumbsDown className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}

                {loading && (
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
                      <Loader2 className="h-4 w-4 animate-spin" />
                    </div>
                    <div className="rounded-2xl border border-slate-800 bg-[#0b1326] px-4 py-3 text-xs text-cyan-200">
                      Running Symbolic Solver &amp; searching 1,790+ live JEE PYQs...
                    </div>
                  </div>
                )}

                {insufficientGems && (
                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-400/40 bg-amber-500/10 p-4 text-xs text-amber-200">
                    <span>Need Gems to continue? Earn free Gems in 2 minutes:</span>
                    <div className="flex gap-2">
                      <Link href="/daily-5" className="rounded-lg bg-amber-400 px-3 py-1.5 font-extrabold text-slate-950">
                        Daily 5 (+25)
                      </Link>
                      <Link href="/study-corner/battles" className="inline-flex items-center gap-1 rounded-lg border border-amber-400/50 px-3 py-1.5 font-bold">
                        <Swords className="h-3.5 w-3.5" /> Battles
                      </Link>
                    </div>
                  </div>
                )}
                <div ref={bottomRef} />
              </div>
            )}
          </div>

          {/* Pro Composer Dock */}
          <div className="border-t border-slate-800/90 bg-[#0b1122]/95 p-3 sm:p-4 space-y-2">
            {showMathBar && (
              <div className="mx-auto max-w-3xl flex flex-wrap gap-1.5 rounded-xl border border-slate-800 bg-[#070b17] p-2">
                {QUICK_MATH_TOKENS.map((tk) => (
                  <button
                    key={tk.label}
                    type="button"
                    onClick={() => {
                      setInput(tk.insert);
                      setShowMathBar(false);
                    }}
                    className="rounded-lg border border-slate-700 bg-[#0b1122] px-2.5 py-1 font-mono text-[11px] text-cyan-200 hover:border-cyan-400 transition"
                  >
                    {tk.label}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendPrompt(input);
              }}
              className="mx-auto max-w-3xl flex items-center gap-2"
            >
              <button
                type="button"
                onClick={() => setShowMathBar((v) => !v)}
                className={cn(
                  "rounded-xl border p-2.5 transition shrink-0",
                  showMathBar
                    ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                    : "border-slate-800 bg-[#070b17] text-slate-300 hover:border-cyan-400/50"
                )}
                title="Symbolic Solver Templates"
              >
                <Sigma className="h-4 w-4" />
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Ask ${activeModeObj.label} anything (${costPerChat} Gems)...`}
                className="flex-1 min-w-0 rounded-xl border border-slate-800 bg-[#070b17] px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-400 transition"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-500 px-4 py-2.5 text-xs sm:text-sm font-extrabold text-slate-950 hover:brightness-110 disabled:opacity-45 transition shrink-0"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                <span>Ask ({costPerChat})</span>
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}

export default function StrikeAiPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-24 text-xs text-cyan-300 gap-2">
          <Loader2 className="h-4 w-4 animate-spin" /> Booting Strike AI Studio 2.0...
        </div>
      }
    >
      <StrikeAiStudioInner />
    </Suspense>
  );
}
