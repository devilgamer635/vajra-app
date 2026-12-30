// ===== [SECTION: APP / protected / strike_ai / page] =====
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bot, Send, Sparkles, Loader2, RotateCcw } from "lucide-react";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  memoryId?: string | null;
  cached?: boolean;
  provider?: string;
  feedback?: "up" | "down" | null;
}

const STARTER_PROMPTS = [
  "Hey Strike! Help me plan a 2-hour revision block for Rotational Motion",
  "A block slides down a rough incline of angle Î¸ with friction Î¼. Find acceleration & min Î¸ to slide.",
  "Compare SN1 vs SN2 reactions with stereochemistry and solvent rules",
];

export default function StrikeAiPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hey! I am **Strike AI**, your JEE study partner on VIRTUS. Paste any Physics, Chemistry, or Maths question you are stuck on, ask for a concept breakdown, or tell me what chapter you are revising today.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, loading]);

  const sendPrompt = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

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
          messages: nextHistory
            .filter((m) => m.id !== "welcome")
            .map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = await res.json();
      const replyText =
        res.ok && typeof data.reply === "string"
          ? data.reply
          : "Hmm, I hit a quick snag connecting. Try sending that again!";

      setMessages((prev) => [
        ...prev,
        { id: "a_" + (Date.now() + 1), role: "assistant", content: replyText },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: "err_" + (Date.now() + 1),
          role: "assistant",
          content: "Network hiccup while reaching Strike AI—please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl flex flex-col h-[calc(100vh-105px)] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-3">
          <Link
            href="/home"
            className="rounded-xl border border-slate-800 bg-[#0D1424] p-2 text-slate-300 hover:border-sky-400/40 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-lg sm:text-xl font-bold text-white">Strike AI</h1>
              <p className="text-[11px] text-slate-400">
                Your conversational JEE mentor for step-by-step solutions &amp; concepts
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            setMessages([
              {
                id: "welcome",
                role: "assistant",
                content:
                  "Fresh slate! Drop any Physics, Chemistry, or Maths question or topic you want to tackle.",
              },
            ])
          }
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] px-3 py-1.5 text-xs text-slate-300 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" /> New Chat
        </button>
      </div>

      {messages.length <= 1 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {STARTER_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              disabled={loading}
              onClick={() => sendPrompt(prompt)}
              className="rounded-xl border border-slate-800 bg-[#0D1424] p-3 text-left text-xs text-slate-300 hover:border-cyan-400/50 hover:text-white transition flex items-start gap-2"
            >
              <Sparkles className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
              <span className="line-clamp-2">{prompt}</span>
            </button>
          ))}
        </div>
      )}

      <div className="flex-1 overflow-y-auto rounded-2xl border border-slate-800 bg-[#0D1424]/90 p-4 space-y-3.5">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              "rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed",
              msg.role === "user"
                ? "ml-auto max-w-[85%] bg-sky-500/15 border border-sky-400/30 text-white"
                : "mr-auto max-w-[92%] bg-black/85 border border-slate-800 text-slate-100"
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
            <Loader2 className="h-4 w-4 animate-spin" /> Strike AI is thinkingâ€¦
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendPrompt(input);
        }}
        className="flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
          placeholder="Ask anything or paste a question..."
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
