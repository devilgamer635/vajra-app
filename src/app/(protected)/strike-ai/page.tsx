/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bot,
  Camera,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { cn } from "@/lib/utils";
import { playVajraChime } from "@/lib/vajra/soundEngine";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  imageDataUrl?: string;
  provider?: string;
}

const STARTER_PROMPTS = [
  "Help me plan a 2-hour revision block for Rotational Motion",
  "A block slides down a rough incline of angle $\\theta$ with friction $\\mu$. Find acceleration & min $\\theta$ to slide.",
  "Compare SN1 vs SN2 reactions with stereochemistry and solvent rules",
];

function compressPhoto(file: File, maxDim = 1024): Promise<string> {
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
        if (!ctx) {
          resolve(String(reader.result || ""));
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

export default function StrikeAiPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hey! I am **Strike AI**, your JEE study mentor on VAJRA. Type any Physics, Chemistry, or Maths doubt—or **upload / paste (Ctrl+V) a photo** of any handwritten or coaching-sheet question for a step-by-step walkthrough.",
    },
  ]);
  const [input, setInput] = useState("");
  const [photoDataUrl, setPhotoDataUrl] = useState("");
  const [guidedMode, setGuidedMode] = useState(true);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length, loading]);

  const handlePaste = async (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of Array.from(items)) {
      if (item.type.startsWith("image/")) {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          try {
            setPhotoDataUrl(await compressPhoto(file));
          } catch {}
        }
        break;
      }
    }
  };

  const sendPrompt = async (text: string) => {
    const trimmed = text.trim();
    if ((!trimmed && !photoDataUrl) || loading) return;

    const userText = trimmed || "Please read this question image and guide me step-by-step.";
    const attachedPhoto = photoDataUrl;

    const userMsg: Message = {
      id: "u_" + Date.now(),
      role: "user",
      content: userText,
      imageDataUrl: attachedPhoto || undefined,
    };
    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setPhotoDataUrl("");
    setLoading(true);

    try {
      const res = await fetch("/api/strike-ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: userText,
          imageDataUrl: attachedPhoto || undefined,
          guidedMode,
          messages: nextHistory
            .filter((m) => m.id !== "welcome")
            .map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = await res.json();
      const replyText =
        res.ok && (typeof data.text === "string" || typeof data.reply === "string")
          ? data.text || data.reply
          : data.error || "Hmm, I hit a quick snag connecting. Try sending that again!";

      playVajraChime("click");
      setMessages((prev) => [
        ...prev,
        {
          id: "a_" + (Date.now() + 1),
          role: "assistant",
          content: replyText,
          provider: data.provider,
        },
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
    <div className="mx-auto max-w-4xl flex flex-col h-[calc(100dvh-110px)] space-y-3 vajra-page-enter">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-3">
          <Link href="/home" className="rounded-xl border border-slate-800 bg-[#0b1122] p-2 text-slate-400 hover:text-white">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-300">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-base font-bold text-white flex items-center gap-2">
                Strike AI
                <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-300">
                  Photo Vision + PCM Mentor
                </span>
              </h1>
              <p className="text-[11px] text-slate-400">Upload or paste (Ctrl+V) any handwritten or coaching problem</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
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
            <Sparkles className="h-3 w-3" /> {guidedMode ? "Guided Steps: ON" : "Direct Mode"}
          </button>
          <button
            type="button"
            onClick={() =>
              setMessages([
                {
                  id: "welcome",
                  role: "assistant",
                  content: "Fresh session started! Drop a PCM doubt or upload a question photo.",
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

      {/* Starter Chips */}
      {messages.length <= 1 && (
        <div className="flex flex-wrap gap-2">
          {STARTER_PROMPTS.map((sp) => (
            <button
              key={sp}
              type="button"
              onClick={() => sendPrompt(sp)}
              className="rounded-xl border border-slate-800 bg-[#0b1122] px-3 py-2 text-left text-xs text-slate-300 hover:border-sky-400/50 hover:text-white transition"
            >
              {sp.replace(/\$/g, "")}
            </button>
          ))}
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-3 pr-1 virtus-scroll">
        {messages.map((m) => (
          <div key={m.id} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
            <div
              className={cn(
                "max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow",
                m.role === "user"
                  ? "rounded-br-sm bg-gradient-to-br from-sky-600 to-indigo-600 text-white"
                  : "rounded-bl-sm border border-slate-800 bg-[#0b1122] text-slate-100"
              )}
            >
              {m.imageDataUrl && (
                <img
                  src={m.imageDataUrl}
                  alt="Uploaded doubt"
                  className="mb-2 max-h-56 rounded-xl border border-white/15 object-contain"
                />
              )}
              <KaTeXRenderer text={m.content} />
              {m.provider && (
                <div className="mt-1.5 text-[10px] text-slate-400 font-mono">via {m.provider}</div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-800 bg-[#0b1122] px-4 py-3 text-xs text-sky-300">
              <Loader2 className="h-4 w-4 animate-spin" /> Analyzing problem &amp; writing steps...
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Composer */}
      <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-3 space-y-2">
        {photoDataUrl && (
          <div className="relative inline-block">
            <img src={photoDataUrl} alt="Doubt preview" className="h-20 rounded-xl border border-sky-400/40 object-cover" />
            <button
              type="button"
              onClick={() => setPhotoDataUrl("")}
              className="absolute -right-2 -top-2 rounded-full bg-rose-500 p-0.5 text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendPrompt(input);
          }}
          className="flex items-center gap-2"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              try {
                setPhotoDataUrl(await compressPhoto(f));
              } catch {}
              e.target.value = "";
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Upload question photo"
            className="rounded-xl border border-slate-800 bg-[#070b17] p-2.5 text-sky-300 hover:border-sky-400/50"
          >
            <Camera className="h-4 w-4" />
          </button>
          <input
            type="text"
            value={input}
            onPaste={handlePaste}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a PCM doubt or paste a screenshot (Ctrl+V)..."
            className="flex-1 rounded-xl border border-slate-800 bg-[#070b17] px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-sky-400"
          />
          <button
            type="submit"
            disabled={loading || (!input.trim() && !photoDataUrl)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:brightness-110 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            <span className="hidden sm:inline">Solve</span>
          </button>
        </form>
      </div>
    </div>
  );
}
