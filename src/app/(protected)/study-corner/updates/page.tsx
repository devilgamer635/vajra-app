"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bell, Clock, ExternalLink, Flame, History, Radio, RefreshCw, Search } from "lucide-react";
import type { ExamUpdateItem } from "@/app/api/exam-updates/route";

const EXAM_FILTERS = ["ALL", "JEE Main", "BITSAT", "JEE Advanced", "EAPCET", "Other CETs"];
const OFFICIAL_PORTALS = [
  { name: "NTA JEE Main", sub: "City Slip, Admit Card & Keys", url: "https://jeemain.nta.nic.in/" },
  { name: "BITSAT Admission", sub: "Application & Slot Booking", url: "https://www.bitsadmission.com/" },
  { name: "JEE Advanced", sub: "IIT Brochure & Schedule", url: "https://jeeadv.ac.in/" },
  { name: "JoSAA Counselling", sub: "IIT/NIT/IIIT Seat Allotment", url: "https://josaa.nic.in/" },
  { name: "TG EAPCET", sub: "Telangana State Portal", url: "https://eapcet.tgche.ac.in/" },
  { name: "MHT CET Cell", sub: "Maharashtra CET Portal", url: "https://cetcell.mahacet.org/" },
];

export default function ExamUpdatesPage() {
  const [items, setItems] = useState<ExamUpdateItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [examFilter, setExamFilter] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [syncedAtIst, setSyncedAtIst] = useState("");
  const [historyCount, setHistoryCount] = useState(0);

  const loadUpdates = useCallback(async (manual = false) => {
    if (manual) setRefreshing(true);
    try {
      const params = new URLSearchParams();
      if (examFilter !== "ALL") params.set("exam", examFilter);
      if (searchQuery.trim()) params.set("q", searchQuery.trim());
      const res = await fetch(`/api/exam-updates?${params.toString()}`, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      setItems(Array.isArray(data.items) ? data.items : []);
      setSyncedAtIst(data.syncedAtIst || "");
      setHistoryCount(Number(data.historyCount || 0));
    } finally { setLoading(false); setRefreshing(false); }
  }, [examFilter, searchQuery]);

  useEffect(() => { loadUpdates(false); }, [loadUpdates]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link href="/home" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-400 transition hover:text-sky-300"><ArrowLeft className="h-4 w-4" /><span>Back to Dashboard</span></Link>
        <div className="flex items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300"><Radio className="h-3.5 w-3.5" /><span>Live News + History ({historyCount} archived)</span></span>
          <button type="button" onClick={() => loadUpdates(true)} disabled={refreshing} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#0d1428] px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-sky-400/50 hover:text-sky-300 disabled:opacity-50"><RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} /><span>{refreshing ? "Syncing..." : "Refresh Live"}</span></button>
        </div>
      </div>
      <div className="mb-6">
        <div className="flex items-center gap-2.5"><Bell className="h-6 w-6 text-rose-400" /><h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">Exam Alerts &amp; Live Bulletins</h1></div>
        <p className="mt-1.5 text-sm text-slate-400">Real-time exam notifications &amp; persistent history log with exact original date &amp; time (IST).{syncedAtIst ? ` Synced: ${syncedAtIst}.` : ""}</p>
      </div>
      <div className="mb-6 rounded-2xl border border-slate-800/90 bg-[#0b1122]/85 p-4">
        <div className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">Direct Official Portals</div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {OFFICIAL_PORTALS.map((p) => (
            <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="group rounded-xl border border-slate-800 bg-[#070b17] p-3 transition hover:border-sky-500/50 hover:bg-[#0e162e]">
              <div className="flex items-center justify-between gap-1 text-xs font-bold text-slate-100 group-hover:text-sky-300"><span className="truncate">{p.name}</span><ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-500 group-hover:text-sky-400" /></div>
              <div className="mt-1 line-clamp-1 text-[11px] text-slate-400">{p.sub}</div>
            </a>
          ))}
        </div>
      </div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {EXAM_FILTERS.map((tag) => (
            <button key={tag} type="button" onClick={() => setExamFilter(tag)} className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${examFilter === tag ? "bg-sky-500 text-slate-950" : "border border-slate-800 bg-[#0b1122] text-slate-300 hover:border-slate-600 hover:text-white"}`}>{tag === "ALL" ? "All" : tag}</button>
          ))}
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Filter city slip, admit card..." className="w-full rounded-xl border border-slate-800 bg-[#0b1122] py-2 pl-9 pr-3.5 text-xs text-slate-100 placeholder-slate-500 outline-none focus:border-sky-400" />
        </div>
      </div>
      {loading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">{[1, 2, 3, 4].map((n) => (<div key={n} className="h-36 animate-pulse rounded-2xl border border-slate-800/80 bg-[#0b1122]/70 p-5" />))}</div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-10 text-center"><History className="mx-auto mb-2 h-8 w-8 text-slate-500" /><p className="text-sm font-semibold text-slate-200">No matching exam updates found</p></div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {items.map((item) => (
            <article key={item.id} className={`flex flex-col justify-between rounded-2xl border p-5 transition hover:border-sky-500/40 ${item.is_urgent ? "border-rose-500/40 bg-gradient-to-br from-[#160d18] to-[#0b1122]" : "border-slate-800/90 bg-[#0b1122]/90"}`}>
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 text-[11px] font-bold text-sky-300">{item.exam_tag}</span>
                    {item.is_archived && <span className="rounded-lg border border-slate-700 bg-slate-800/70 px-2 py-0.5 text-[10px] font-semibold text-slate-300">History</span>}
                  </div>
                  <div className="flex items-center gap-1.5">
                    {item.is_urgent && <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/40 bg-rose-500/15 px-2.5 py-0.5 text-[10px] font-bold text-rose-300"><Flame className="h-3 w-3" /><span>Urgent</span></span>}
                    <span className="rounded-lg border border-slate-700/80 bg-slate-900/90 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">{item.category}</span>
                  </div>
                </div>
                <h2 className="text-base font-bold leading-snug text-white sm:text-[17px]">{item.title}</h2>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">{item.summary}</p>
              </div>
              <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-xs">
                <span className="font-semibold text-slate-300">{item.source_name}</span>
                <a href={item.source_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-slate-400 transition hover:text-sky-300"><Clock className="h-3.5 w-3.5 text-slate-500" /><span>{item.published_label_ist}</span><ExternalLink className="h-3.5 w-3.5 text-sky-400" /></a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
