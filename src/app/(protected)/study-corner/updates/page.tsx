"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BellRing, RefreshCw, Sparkles, Calendar } from "lucide-react";

interface ExamNewsItem {
  exam: string;
  category: string;
  status: string;
  headline: string;
  insight: string;
  updatedAt: string;
}

export default function LatestUpdatesPage() {
  const [updates, setUpdates] = useState<ExamNewsItem[]>([]);
  const [source, setSource] = useState<string>("loading");
  const [loading, setLoading] = useState(true);

  const fetchUpdates = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/exam-updates");
      const data = await res.json();
      if (Array.isArray(data.updates)) {
        setUpdates(data.updates);
        setSource(data.source || "ai-live");
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUpdates();
  }, []);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/study-corner" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition">
          <ArrowLeft className="h-4 w-4" /> Back to Study Corner
        </Link>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs font-semibold text-rose-300">
            <Sparkles className="h-3.5 w-3.5" />
            {source === "ai-live" ? "AI Live Web Scan" : "Verified Exam Feed"}
          </span>
          <button
            type="button"
            onClick={fetchUpdates}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <BellRing className="h-7 w-7 text-rose-400" />
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Latest Exam Updates</h1>
        </div>
        <p className="text-sm text-slate-400">
          AI-scanned short insights covering exam date releases, registrations, pattern alerts &amp; counseling across JEE, BITSAT, EAPCET, CETs &amp; private universities.
        </p>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="h-36 animate-pulse rounded-2xl border border-slate-800 bg-[#0D1424]" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {updates.map((u, idx) => (
            <div key={`${u.exam}_${idx}`} className="rounded-2xl border border-slate-800/90 bg-[#0D1424] p-5 space-y-2.5 hover:border-rose-400/40 transition">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-lg bg-sky-500/15 px-2.5 py-1 text-xs font-bold text-sky-300">{u.exam}</span>
                <span className="rounded-full border border-rose-500/30 bg-rose-500/10 px-2.5 py-0.5 text-[11px] font-medium text-rose-300">
                  {u.status}
                </span>
              </div>
              <h2 className="text-base font-bold text-white leading-snug">{u.headline}</h2>
              <p className="text-xs text-slate-300 leading-relaxed">{u.insight}</p>
              <div className="pt-1 flex items-center justify-between text-[11px] text-slate-500">
                <span>{u.category}</span>
                <span className="inline-flex items-center gap-1"><Calendar className="h-3 w-3" /> {u.updatedAt}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}