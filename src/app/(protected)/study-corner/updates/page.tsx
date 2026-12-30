"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BellRing,
  Calendar,
  ExternalLink,
  Flame,
  Globe,
  RefreshCw,
  Search,
  Sparkles,
} from "lucide-react";

interface ExamAlertItem {
  id: string;
  exam: string;
  category: string;
  status: string;
  priority: "urgent" | "important" | "info";
  headline: string;
  insight: string;
  source: string;
  url: string;
  publishedAt: string;
  updatedAt: string;
}

const SEEN_STORAGE_KEY = "virtus_seen_exam_alerts_v1";

const OFFICIAL_PORTALS = [
  { name: "NTA JEE Main", url: "https://jeemain.nta.nic.in/", desc: "City Slip, Admit Card & Keys" },
  { name: "BITSAT Admission", url: "https://www.bitsadmission.com/", desc: "Application & Slot Booking" },
  { name: "JEE Advanced", url: "https://jeeadv.ac.in/", desc: "IIT Brochure & Schedule" },
  { name: "JoSAA Counseling", url: "https://josaa.nic.in/", desc: "IIT/NIT/IIIT Seat Allotment" },
  { name: "TG EAPCET", url: "https://eapcet.tsche.ac.in/", desc: "Telangana State Portal" },
  { name: "MHT CET Cell", url: "https://cetcell.mahacet.org/", desc: "Maharashtra CET Portal" },
];

const EXAM_FILTERS = ["All", "JEE Main", "BITSAT", "JEE Advanced", "EAPCET", "Other CETs"] as const;

function markAlertsAsSeen(ids: string[]) {
  if (!ids.length) return;
  try {
    const raw = localStorage.getItem(SEEN_STORAGE_KEY);
    const existing: string[] = raw ? JSON.parse(raw) : [];
    const merged = Array.from(new Set([...ids, ...existing])).slice(0, 120);
    localStorage.setItem(SEEN_STORAGE_KEY, JSON.stringify(merged));
    window.dispatchEvent(new CustomEvent("VIRTUS:alerts-read"));
  } catch {}
}

function timeAgoLabel(iso: string, fallback: string): string {
  const ts = new Date(iso).getTime();
  if (!Number.isFinite(ts)) return fallback;
  const diffHr = Math.floor((Date.now() - ts) / 3600000);
  if (diffHr < 1) return "Just now";
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  if (diffDays <= 7) return `${diffDays}d ago`;
  return fallback;
}

export default function LatestUpdatesPage() {
  const [updates, setUpdates] = useState<ExamAlertItem[]>([]);
  const [source, setSource] = useState<string>("loading");
  const [loading, setLoading] = useState(true);
  const [examFilter, setExamFilter] = useState<(typeof EXAM_FILTERS)[number]>("All");
  const [search, setSearch] = useState("");

  const fetchUpdates = useCallback(async (force = false) => {
    setLoading(true);
    try {
      const res = await fetch(force ? "/api/exam-updates?refresh=1" : "/api/exam-updates", {
        cache: force ? "no-store" : "default",
      });
      const data = await res.json();
      if (Array.isArray(data.updates)) {
        setUpdates(data.updates);
        setSource(data.source || "live-rss");
        markAlertsAsSeen(data.updates.map((u: ExamAlertItem) => u.id));
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchUpdates(false);
  }, [fetchUpdates]);

  const visibleUpdates = useMemo(() => {
    const q = search.trim().toLowerCase();
    return updates.filter((u) => {
      if (examFilter === "JEE Main" && u.exam !== "JEE Main") return false;
      if (examFilter === "BITSAT" && u.exam !== "BITSAT") return false;
      if (examFilter === "JEE Advanced" && u.exam !== "JEE Advanced") return false;
      if (examFilter === "EAPCET" && !u.exam.includes("EAPCET")) return false;
      if (
        examFilter === "Other CETs" &&
        (u.exam === "JEE Main" || u.exam === "BITSAT" || u.exam === "JEE Advanced" || u.exam.includes("EAPCET"))
      ) {
        return false;
      }
      if (
        q &&
        !u.headline.toLowerCase().includes(q) &&
        !u.exam.toLowerCase().includes(q) &&
        !u.status.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [updates, examFilter, search]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Dashboard
        </Link>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            {source === "live-rss" ? "Live News Feed" : "Official Exam Portals"}
          </span>
          <button
            type="button"
            onClick={() => void fetchUpdates(true)}
            disabled={loading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0b1324] px-3 py-1.5 text-xs font-semibold text-slate-300 hover:border-cyan-400/40 hover:text-white disabled:opacity-50 transition"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh Live
          </button>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <BellRing className="h-7 w-7 text-rose-400" />
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Exam Alerts &amp; Live Bulletins
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-400">
          Real-time updates for JEE Main City Intimation Slips, Admit Cards, BITSAT Applications, JEE Advanced, EAPCET, MHT CET, VITEEE &amp; Counseling.
        </p>
      </div>

      {/* Quick Official Exam Portals */}
      <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-4 space-y-2.5">
        <p className="flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300">
          <Globe className="h-3.5 w-3.5" /> Direct Official Portals
        </p>
        <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {OFFICIAL_PORTALS.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-white/10 bg-[#070b14] p-2.5 hover:border-cyan-400/45 transition"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="truncate text-xs font-bold text-white group-hover:text-cyan-300">
                  {p.name}
                </span>
                <ExternalLink className="h-3 w-3 shrink-0 text-slate-500 group-hover:text-cyan-300" />
              </div>
              <p className="mt-0.5 truncate text-[10px] text-slate-400">{p.desc}</p>
            </a>
          ))}
        </div>
      </div>

      {/* Filter Bar + Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {EXAM_FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setExamFilter(f)}
              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                examFilter === f
                  ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                  : "border-white/10 bg-[#0b1324] text-slate-300 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter city slip, admit card..."
            className="w-full rounded-xl border border-white/10 bg-[#0b1324] pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>
      </div>

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="h-40 animate-pulse rounded-2xl border border-slate-800 bg-[#0b1324]" />
          ))}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {visibleUpdates.map((u) => (
            <a
              key={u.id}
              href={u.url || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col justify-between rounded-2xl border p-5 space-y-3 transition ${
                u.priority === "urgent"
                  ? "border-rose-500/35 bg-gradient-to-br from-[#140d1b] to-[#0b1324] hover:border-rose-400/70"
                  : "border-slate-800/90 bg-[#0b1324] hover:border-cyan-400/45"
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-lg border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 text-xs font-bold text-sky-300">
                    {u.exam}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {u.priority === "urgent" && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/40 bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold text-rose-300">
                        <Flame className="h-3 w-3" /> Urgent
                      </span>
                    )}
                    <span className="rounded-full border border-white/10 bg-[#070b14] px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                      {u.status}
                    </span>
                  </div>
                </div>
                <h2 className="text-sm sm:text-base font-bold text-white leading-snug group-hover:text-cyan-200 transition">
                  {u.headline}
                </h2>
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                  {u.insight}
                </p>
              </div>

              <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
                <span className="truncate font-medium text-slate-300">{u.source}</span>
                <span className="inline-flex items-center gap-1.5 shrink-0 font-mono text-slate-400">
                  <Calendar className="h-3 w-3" /> {timeAgoLabel(u.publishedAt, u.updatedAt)}
                  <ExternalLink className="h-3 w-3 text-cyan-400" />
                </span>
              </div>
            </a>
          ))}

          {visibleUpdates.length === 0 && (
            <div className="sm:col-span-2 rounded-2xl border border-slate-800 bg-[#0b1324] p-8 text-center text-xs text-slate-400">
              No exam alerts match this filter right now. Try switching to All or clicking Refresh Live.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
