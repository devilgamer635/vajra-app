"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Compass, Sparkles } from "lucide-react";

export default function MindMapsComingSoonPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Link
        href="/study-corner"
        className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white mb-6"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Hub
      </Link>
      <div className="rounded-2xl border border-white/10 bg-[#0b1324] p-8 text-center space-y-4">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-500/10 text-amber-300">
          <Compass className="h-6 w-6" />
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
          <Sparkles className="h-3.5 w-3.5" /> Coming Soon
        </span>
        <h1 className="text-2xl font-bold text-white">Mind Maps</h1>
        <p className="mx-auto max-w-lg text-sm text-slate-400">
          Interactive chapter mind maps are coming soon. We are refining the structure and will release them in a future update.
        </p>
      </div>
    </div>
  );
}
