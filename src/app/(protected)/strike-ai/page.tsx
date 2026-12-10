// ===== [SECTION: APP / protected / strike_ai / page] =====
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bot, Send, Sparkles, Loader2 } from "lucide-react";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const QUICK_PROMPTS = [
  "Derive time period of a simple pendulum with small amplitude and mention JEE traps",
  "Explain SN1 vs SN2 stereochemistry and solvent effects for JEE Organic Chemistry",
  "How to evaluate definite integrals using properties f(a+b-x) quickly in JEE Maths?",
];

export default function StrikeAiPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Welcome to **Strike AI**. Ask any Physics, Chemistry, or Mathematics doubt, request formula derivations, or ask for quick problem-solving strategies.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendPrompt = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = {
      id: `u_${Date.now()}`,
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
          messages: nextHistory.map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = await res.json();
      const replyText =
        res.ok && typeof data.reply === "string"
          ? data.reply
          : "Could not get a response right now. Please try again.";

      setMessages((prev) => [
        ...prev,
        { id: `a_${Date.now() + 1}`, role: "assistant", content: replyText },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err_${Date.now() + 1}`,
          role: "assistant",
          content: "Network error while reaching Strike AI. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-5 pb-10 pt-2">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <Link
            href="/home"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition mb-1.5"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Home Dashboard
          </Link>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-white">Strike AI</h1>
              <p className="text-xs text-slate-400">
                Instant JEE concept explanations, derivations &amp; exam strategies
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Starter Prompts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
        {QUICK_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            disabled={loading}
            onClick={() => sendPrompt(prompt)}
            className="rounded-xl border border-slate-800 bg-[#0D1424] p-3 text-left text-xs text-slate-300 hover:border-cyan-400/50 hover:text-white transition flex items-start gap-2"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
            <span className="line-clamp-3">{prompt}</span>
          </button>
        ))}
      </div>

      {/* Chat Thread */}
      <div className="rounded-2xl border border-slate-800 bg-[#0D1424]/90 p-4 sm:p-5 space-y-4 min-h-[340px] max-h-[58vh] overflow-y-auto">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "rounded-2xl p-4 text-xs sm:text-sm leading-relaxed",
              msg.role === "user"
                ? "ml-auto max-w-[85%] bg-sky-500/15 border border-sky-400/30 text-white"
                : "mr-auto max-w-[92%] bg-slate-950/80 border border-slate-800 text-slate-100"
            )}
          >
            <p className="mb-1 text-[10px] font-mono uppercase tracking-wider text-slate-400">
              {msg.role === "user" ? "You" : "Strike AI"}
            </p>
            <KaTeXRenderer text={msg.content} />
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-cyan-300 px-2">
            <Loader2 className="h-4 w-4 animate-spin" /> Strike AI is working out the explanation…
          </div>
        )}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendPrompt(input);
        }}
        className="flex items-center gap-2.5"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
          placeholder="Ask Strike AI a Physics, Chemistry, or Maths question..."
          className="flex-1 rounded-xl border border-slate-800 bg-[#0D1424] px-4 py-3 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-400 px-4 py-3 text-xs sm:text-sm font-semibold text-slate-950 hover:bg-cyan-300 disabled:opacity-40 transition active:scale-95"
        >
          <Send className="h-4 w-4" />
          <span className="hidden sm:inline">Send</span>
        </button>
      </form>
    </div>
  );
}
// ===== [END SECTION] =====
