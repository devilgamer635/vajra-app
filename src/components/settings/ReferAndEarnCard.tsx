"use client";
import React, { useState } from "react";
import { Gift, Copy, Check, Sparkles, Gem, Loader2 } from "lucide-react";
import { copyToClipboard } from "@/lib/vajra/copyToClipboard";
import { emitGemCredit } from "@/components/layout/GemBurstOverlay";

interface Props {
  referralCode: string;
  onSuccess?: () => void;
}

export function ReferAndEarnCard({ referralCode, onSuccess }: Props) {
  const [inputCode, setInputCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [celebrate, setCelebrate] = useState(false);

  const handleCopy = async () => {
    if (!referralCode || referralCode === "VJR-...") return;
    const ok = await copyToClipboard(referralCode);
    setCopied(ok);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleRedeem = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inputCode.trim().toUpperCase();
    if (!clean || busy) return;
    setBusy(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/referral/redeem", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: clean }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFeedback({ ok: false, text: json.error || "Could not redeem code." });
        return;
      }
      const amt = json.credited || 150;
      setInputCode("");
      setCelebrate(true);
      setFeedback({ ok: true, text: `+${amt} Gems credited! Referred by ${json.referrerName || clean}.` });
      emitGemCredit(amt);
      onSuccess?.();
      setTimeout(() => setCelebrate(false), 3200);
    } catch {
      setFeedback({ ok: false, text: "Network error. Please try again." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section
      id="refer"
      className="scroll-mt-20 rounded-2xl border border-amber-400/25 bg-zinc-950 p-5 sm:p-6 space-y-4 vajra-prism-border"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2">
          <Gift className="h-4 w-4 text-amber-400" />
          <h2 className="font-display text-base sm:text-lg font-bold text-white">Refer &amp; Earn</h2>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-300">
          <Gem className="h-3 w-3" /> +150 Gems Each
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-white/10 bg-black p-4 space-y-2.5">
          <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">Your Referral Code</p>
          <div className="flex items-center gap-2">
            <code className="flex-1 rounded-lg border border-cyan-400/30 bg-zinc-950 px-3 py-2 font-mono text-sm font-bold tracking-wider text-cyan-300">
              {referralCode || "VJR-..."}
            </code>
            <button
              type="button"
              onClick={() => void handleCopy()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-black hover:bg-cyan-300 transition"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <p className="text-[11px] text-zinc-500">Share with friends. Both of you receive +150 Gems when they redeem it.</p>
        </div>

        <form onSubmit={handleRedeem} className="rounded-xl border border-white/10 bg-black p-4 space-y-2.5">
          <p className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">Redeem a Friend&apos;s Code</p>
          <div className="flex gap-2">
            <input
              type="text"
              value={inputCode}
              onChange={(e) => setInputCode(e.target.value)}
              placeholder="e.g. VJR-123456"
              className="flex-1 rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 font-mono text-xs sm:text-sm uppercase text-white placeholder:font-sans placeholder:normal-case placeholder:text-zinc-600 focus:border-amber-400/60 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!inputCode.trim() || busy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-semibold text-black hover:bg-amber-300 disabled:opacity-40 transition"
            >
              {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
              Redeem
            </button>
          </div>
          {feedback && (
            <p className={`text-[11px] font-medium ${feedback.ok ? "text-emerald-300" : "text-rose-300"} ${celebrate ? "animate-gem-pop" : ""}`}>
              {feedback.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}