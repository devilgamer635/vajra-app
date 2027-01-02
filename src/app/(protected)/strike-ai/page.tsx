"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bot,
  Gem,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  Swords,
  ThumbsDown,
  ThumbsUp,
  Zap,
} from "lucide-react";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { cn } from "@/lib/utils";
import { playVajraChime } from "@/lib/vajra/soundEngine";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  provider?: string;
  memoryId?: string | null;
  gemsCharged?: number;
  feedback?: "up" | "down" | null;
}

const STARTER_PROMPTS = [
  "Help me plan a 2-hour revision block for Rotational Motion",
  "A block slides down a rough incline of angle theta with friction mu. Find acceleration & min theta to slide.",
  "Compare SN1 vs SN2 reactions with stereochemistry and solvent rules",
  "Solve 2x^2 - 7x + 3 = 0",
  "Find pH of 0.001 M HCl",
];

const QUICK_CHIPS = [
  { label: "Electrostatics Formulas", prompt: "Explain Electrostatics Coulomb Law and Gauss Law formulas" },
  { label: "Calculus Shortcuts", prompt: "Key Definite Integration and King property shortcuts" },
  { label: "Modern Physics", prompt: "Modern Physics Photoelectric effect and Bohr model formulas" },
  { label: "Vectors & 3D", prompt: "Vectors and 3D Geometry skew lines and projection formulas" },
];

export default function StrikeAiPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hey! I am **Strike AI** (powered by VAJRA's built-in **API-Key-Free Local PCM Engine + PYQ RAG**). Ask any Physics, Chemistry, or Maths doubt, type an equation to solve (`2x^2 - 7x + 3 = 0`, `derivative of 3x^3 - 2x`, `pH of 0.001 M HCl`), or ask for a chapter revision plan. Each chat costs **5 VAJRA Gems**.",
    },
  ]);
  const [input, setInput] = useState("");
  const [guidedMode, setGuidedMode] = useState(true);
  const [loading, setLoading] = useState(false);
  const [gemBalance, setGemBalance] = useState<number | null>(null);
  const [costPerChat, setCostPerChat] = useState(5);
  const [insufficientGems, setInsufficientGems] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/strike-ai", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!active || !d) return;
        if (typeof d.balance === "number") setGemBalance(d.balance);
        if (typeof d.costPerChat === "number") setCostPerChat(d.costPerChat);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, loading]);

  const sendPrompt = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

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

    try {
      const res = await fetch("/api/strike-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: trimmed,
          guidedMode,
          messages: nextHistory
            .filter((m) => m.id !== "welcome")
            .map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = await res.json();

      if (res.status === 402 || data.code === "INSUFFICIENT_GEMS") {
        setInsufficientGems(true);
        if (typeof data.balance === "number") setGemBalance(data.balance);
        playVajraChime("wrong");
        setMessages((prev) => [
          ...prev,
          {
            id: "gems_" + (Date.now() + 1),
            role: "assistant",
            content:
              data.error ||
              `You need **${costPerChat} VAJRA Gems** per Strike AI chat. Solve PYQs or win a 1v1 Battle to earn more Gems right away!`,
          },
        ]);
        return;
      }

      const replyText =
        res.ok && (typeof data.text === "string" || typeof data.reply === "string")
          ? data.text || data.reply
          : data.error || "Hmm, I hit a quick snag. Try sending that again!";

      if (typeof data.newBalance === "number") {
        setGemBalance(data.newBalance);
        window.dispatchEvent(
          new CustomEvent("VIRTUS:gem-balance", { detail: { newBalance: data.newBalance } })
        );
      }

      playVajraChime("click");
      setMessages((prev) => [
        ...prev,
        {
          id: "a_" + (Date.now() + 1),
          role: "assistant",
          content: replyText,
          provider: data.provider,
          memoryId: data.memoryId ?? null,
          gemsCharged: typeof data.gemsCharged === "number" ? data.gemsCharged : 0,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: "err_" + (Date.now() + 1),
          role: "assistant",
          content: "Network hiccup while reaching Strike AI \u2014 no Gems were charged. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (msgId: string, memoryId: string, vote: "up" | "down") => {
    setMessages((prev) =>
      prev.map((m) => (m.id === msgId ? { ...m, feedback: vote } : m))
    );
    try {
      await fetch("/api/strike-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "feedback", memoryId, vote }),
      });
    } catch {}
  };

  return (
    <div className="mx-auto max-w-4xl flex flex-col h-[calc(100dvh-96px)] sm:h-[calc(100dvh-108px)] space-y-3 vajra-page-enter">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <Link
            href="/home"
            className="rounded-xl border border-slate-800 bg-[#0b1122] p-2 text-slate-400 hover:text-white shrink-0"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
              <Bot className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-sm sm:text-base font-bold text-white flex flex-wrap items-center gap-1.5">
                <span>Strike AI</span>
                <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                  Independent Local Engine
                </span>
              </h1>
              <p className="text-[11px] text-slate-400 truncate">
                Zero API keys {"\u00b7"} Symbolic Solver + PYQ RAG + PCM Brain
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <span
            title={`Each Strike AI doubt costs ${costPerChat} VAJRA Gems`}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-1.5 font-mono text-[11px] font-bold text-cyan-200"
          >
            <Gem className="h-3.5 w-3.5 text-cyan-400" />
            <span>{gemBalance !== null ? gemBalance : "--"}</span>
            <span className="text-[10px] text-slate-400 font-normal">({costPerChat}/chat)</span>
          </span>
          <button
            type="button"
            onClick={() => setGuidedMode((v) => !v)}
            className={cn(
              "inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition",
              guidedMode
                ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                : "border-slate-800 bg-[#0b1122] text-slate-400"
            )}
          >
            <Sparkles className="h-3 w-3" />
            <span className="hidden sm:inline">{guidedMode ? "Guided: ON" : "Concise"}</span>
          </button>
          <button
            type="button"
            onClick={() =>
              setMessages([
                {
                  id: "welcome",
                  role: "assistant",
                  content: `Fresh session ready! Ask any PCM doubt, equation, or revision plan (${costPerChat} VAJRA Gems/chat).`,
                },
              ])
            }
            className="rounded-xl border border-slate-800 bg-[#0b1122] p-2 text-slate-400 hover:text-white"
            title="New chat"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Low Gem CTA Banner */}
      {(insufficientGems || (gemBalance !== null && gemBalance < costPerChat)) && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-400/40 bg-amber-500/10 px-4 py-2.5 text-xs">
          <div className="text-amber-200 font-semibold">
            Need {costPerChat} Gems per chat (Balance: {gemBalance ?? 0}). Earn Gems free:
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/pyq"
              className="inline-flex items-center gap-1 rounded-lg bg-sky-500 px-2.5 py-1 text-[11px] font-bold text-slate-950"
            >
              <Zap className="h-3 w-3" /> Solve PYQs
            </Link>
            <Link
              href="/study-corner/battles"
              className="inline-flex items-center gap-1 rounded-lg border border-amber-400/45 bg-amber-500/15 px-2.5 py-1 text-[11px] font-bold text-amber-200"
            >
              <Swords className="h-3 w-3" /> 1v1 Battle
            </Link>
          </div>
        </div>
      )}

      {/* Starter Prompts */}
      {messages.length <= 1 && (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-1.5">
            {QUICK_CHIPS.map((c) => (
              <button
                key={c.label}
                type="button"
                onClick={() => void sendPrompt(c.prompt)}
                className="rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-[11px] font-semibold text-sky-200 hover:bg-sky-500/20 transition"
              >
                {c.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {STARTER_PROMPTS.map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => void sendPrompt(sp)}
                className="rounded-xl border border-slate-800 bg-[#0b1122] px-3 py-2 text-left text-xs text-slate-300 hover:border-sky-400/50 hover:text-white transition"
              >
                {sp}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages Feed */}
      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain space-y-3 pr-1 virtus-scroll">
        {messages.map((m) => (
          <div key={m.id} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
            <div
              className={cn(
                "max-w-[90%] sm:max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow space-y-2",
                m.role === "user"
                  ? "rounded-br-sm bg-gradient-to-br from-sky-600 to-indigo-600 text-white"
                  : "rounded-bl-sm border border-slate-800 bg-[#0b1122] text-slate-100"
              )}
            >
              <div className="whitespace-pre-wrap leading-relaxed">
                <KaTeXRenderer text={m.content} />
              </div>
              {m.role === "assistant" && (m.provider || (m.gemsCharged ?? 0) > 0 || m.memoryId) && (
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-1.5 text-[10px] text-slate-400">
                  <div className="flex items-center gap-2 font-mono">
                    {m.provider && <span>{m.provider}</span>}
                    {(m.gemsCharged ?? 0) > 0 && (
                      <span className="rounded bg-cyan-500/15 px-1.5 py-0.5 text-cyan-300">
                        -{m.gemsCharged} Gems
                      </span>
                    )}
                  </div>
                  {m.memoryId && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => void handleVote(m.id, m.memoryId!, "up")}
                        className={cn(
                          "rounded p-1 hover:bg-slate-800",
                          m.feedback === "up" ? "text-emerald-400" : "text-slate-500"
                        )}
                        title="Helpful answer"
                      >
                        <ThumbsUp className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleVote(m.id, m.memoryId!, "down")}
                        className={cn(
                          "rounded p-1 hover:bg-slate-800",
                          m.feedback === "down" ? "text-rose-400" : "text-slate-500"
                        )}
                        title="Needs improvement"
                      >
                        <ThumbsDown className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-800 bg-[#0b1122] px-4 py-3 text-xs text-sky-300">
              <Loader2 className="h-4 w-4 animate-spin" /> Solving with VAJRA Local PCM Engine...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Composer */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void sendPrompt(input);
        }}
        className="flex items-center gap-2 rounded-2xl border border-slate-800 bg-[#0b1122] p-2.5 sm:p-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Ask any PCM doubt or equation (${costPerChat} Gems)...`}
          className="flex-1 rounded-xl border border-slate-800 bg-[#070b17] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-sky-400"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:brightness-110 disabled:opacity-50"
        >
          <Send className="h-4 w-4" />
          <span className="hidden sm:inline">Ask ({costPerChat})</span>
        </button>
      </form>
    </div>
  );
}
