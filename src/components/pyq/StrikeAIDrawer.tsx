"use client";

import React, { useEffect, useRef, useState } from "react";
import { Sparkles, X, Send, Lightbulb, BookOpen, AlertTriangle, Loader2 } from "lucide-react";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";

interface DrawerOption {
  key: string;
  text: string;
}

interface StrikeAIDrawerProps {
  open: boolean;
  onClose: () => void;
  questionId: string;
  questionLabel: string;
  questionLatex: string;
  options?: DrawerOption[];
  solutionLatex?: string | null;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  source?: "database" | "cache" | "ai";
}

export function StrikeAIDrawer({
  open,
  onClose,
  questionId,
  questionLabel,
  questionLatex,
  options = [],
  solutionLatex,
}: StrikeAIDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Reset conversation whenever the student switches to a different PYQ
  useEffect(() => {
    setMessages([]);
    setInput("");
    setError(null);
  }, [questionId]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  if (!open) return null;

  const buildQuestionContext = () => {
    const optText =
      options.length > 0
        ? "\nOptions:\n" + options.map((o) => `(${o.key}) ${o.text}`).join("\n")
        : "";
    const solHint = solutionLatex
      ? `\nReference Solution (for your internal verification only—do NOT dump it if the student asks for a Socratic hint): ${solutionLatex}`
      : "";
    return `Active PYQ (${questionLabel}):\n${questionLatex}${optText}${solHint}`;
  };

  async function sendRequest(
    userLabel: string,
    payload: {
      mode: "hint" | "solution" | "doubt";
      promptForAI?: string;
    }
  ) {
    if (loading) return;
    setError(null);
    setLoading(true);

    const nextHistory: ChatMessage[] = [...messages, { role: "user", content: userLabel }];
    setMessages(nextHistory);

    try {
      const apiMessages =
        payload.mode === "doubt"
          ? [
              ...messages.map((m) => ({ role: m.role, content: m.content })),
              {
                role: "user" as const,
                content:
                  messages.length === 0
                    ? `${buildQuestionContext()}\n\nStudent request: ${payload.promptForAI ?? userLabel}`
                    : payload.promptForAI ?? userLabel,
              },
            ]
          : [{ role: "user" as const, content: userLabel }];

      const res = await fetch("/api/strike-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId,
          mode: payload.mode,
          messages: apiMessages,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Strike AI could not respond right now.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
          source: data.source,
        },
      ]);
    } catch (err) {
      setError((err as Error).message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || loading) return;
    setInput("");
    void sendRequest(trimmed, { mode: "doubt", promptForAI: trimmed });
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-lg flex-col border-l border-white/10 bg-[#050507] text-zinc-100 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5">
              <Sparkles className="h-4 w-4 text-zinc-100" />
            </div>
            <div>
              <h3 className="text-sm font-semibold tracking-tight text-white">Strike AI Tutor</h3>
              <p className="text-xs text-zinc-400 truncate max-w-[280px]">{questionLabel}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Close Strike AI"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 bg-white/[0.015] px-5 py-3">
          <button
            disabled={loading}
            onClick={() =>
              sendRequest("Give me a Socratic hint (don't spoil the final answer).", {
                mode: "hint",
              })
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-white/10 disabled:opacity-50"
          >
            <Lightbulb className="h-3.5 w-3.5 text-amber-300" />
            Socratic Hint
          </button>

          <button
            disabled={loading}
            onClick={() =>
              sendRequest("Explain the full step-by-step solution.", {
                mode: "solution",
              })
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-white/10 disabled:opacity-50"
          >
            <BookOpen className="h-3.5 w-3.5 text-sky-300" />
            Step-by-Step
          </button>

          <button
            disabled={loading}
            onClick={() =>
              sendRequest("What is the key formula and common JEE trap here?", {
                mode: "doubt",
                promptForAI:
                  "Give ONLY the key formula/concept and the #1 common JEE trap or sign mistake students make on this question. Keep it crisp (under 5 lines) without giving away the final option.",
              })
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-white/10 disabled:opacity-50"
          >
            <AlertTriangle className="h-3.5 w-3.5 text-rose-300" />
            Formula & Trap
          </button>
        </div>

        {/* Chat Body */}
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          {messages.length === 0 && (
            <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 text-xs leading-relaxed text-zinc-400">
              <p className="font-medium text-zinc-200 mb-1">Context loaded automatically.</p>
              Tap <span className="text-zinc-200">Socratic Hint</span> for an instant nudge without
              spoiling the answer, or ask any specific doubt about a step, sign, or formula below.
            </div>
          )}

          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"}`}
            >
              <div
                className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "bg-white text-black font-medium"
                    : "border border-white/10 bg-white/[0.04] text-zinc-100"
                }`}
              >
                {m.role === "assistant" ? (
                  <KaTeXRenderer text={m.content} />
                ) : (
                  <span>{m.content}</span>
                )}
              </div>
              {m.role === "assistant" && m.source && (
                <span className="mt-1 px-1 text-[10px] uppercase tracking-wider text-zinc-500">
                  {m.source === "database"
                    ? "Instant • Verified DB"
                    : m.source === "cache"
                    ? "Instant • Cached"
                    : "Strike AI"}
                </span>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <Loader2 className="h-4 w-4 animate-spin" />
              Thinking...
            </div>
          )}

          {error && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-300">
              {error}
            </div>
          )}
        </div>

        {/* Input */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-white/10 bg-white/[0.02] p-4"
        >
          <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-black/50 px-3 py-2 focus-within:border-white/35">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask a doubt about this question..."
              className="flex-1 bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-black transition hover:bg-zinc-200 disabled:opacity-40"
              aria-label="Send doubt"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
