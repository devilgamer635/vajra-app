"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Search,
  Star,
  MapPin,
  Users,
  Trophy,
  Calendar,
  ExternalLink,
  X,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { COACHING_INSTITUTES, type CoachingInstitute } from "@/config/coaching.config";

function NeonCoachingLogo({ item }: { item: CoachingInstitute }) {
  return (
    <svg width="46" height="46" viewBox="0 0 48 48" fill="none" className="shrink-0">
      <rect x="3" y="3" width="42" height="42" rx="13" fill="#091022" stroke={item.logoColor} strokeWidth="2.2" />
      <rect x="7" y="7" width="34" height="34" rx="9" fill={item.logoColor} fillOpacity="0.12" />
      {item.logoIcon === "bolt" && (
        <path d="M26 11L15 26H23L21 37L33 22H25L26 11Z" fill={item.logoColor} stroke={item.logoAccent} strokeWidth="1.5" strokeLinejoin="round" />
      )}
      {item.logoIcon === "crown" && (
        <path d="M12 31L15 17L24 23L33 17L36 31H12Z" fill={item.logoColor} stroke={item.logoAccent} strokeWidth="1.6" strokeLinejoin="round" />
      )}
      {item.logoIcon === "flame" && (
        <path d="M24 11C29 17 33 21 33 27C33 32 29 36 24 36C19 36 15 32 15 27C15 22 19 18 21 15C21 18 23 19 24 11Z" fill={item.logoColor} stroke={item.logoAccent} strokeWidth="1.5" />
      )}
      {item.logoIcon === "atom" && (
        <>
          <circle cx="24" cy="24" r="4" fill={item.logoColor} />
          <ellipse cx="24" cy="24" rx="13" ry="5.5" stroke={item.logoColor} strokeWidth="1.8" transform="rotate(30 24 24)" />
          <ellipse cx="24" cy="24" rx="13" ry="5.5" stroke={item.logoAccent} strokeWidth="1.8" transform="rotate(-30 24 24)" />
        </>
      )}
      {item.logoIcon === "shield" && (
        <path d="M24 11L35 16V24C35 30 30 34.5 24 37C18 34.5 13 30 13 24V16L24 11Z" fill={item.logoColor} fillOpacity="0.28" stroke={item.logoColor} strokeWidth="2" />
      )}
      {item.logoIcon === "rocket" && (
        <path d="M24 11C29 15 31 22 29 30L24 35L19 30C17 22 19 15 24 11Z" fill={item.logoColor} stroke={item.logoAccent} strokeWidth="1.6" />
      )}
      {item.logoIcon === "star" && (
        <path d="M24 11L27.7 19.2L36.5 20.1L29.8 26L31.7 34.8L24 30.2L16.3 34.8L18.2 26L11.5 20.1L20.3 19.2L24 11Z" fill={item.logoColor} stroke={item.logoAccent} strokeWidth="1.4" />
      )}
      {item.logoIcon === "compass" && (
        <>
          <circle cx="24" cy="24" r="11" stroke={item.logoColor} strokeWidth="2" />
          <path d="M29 19L25.8 25.8L19 29L22.2 22.2L29 19Z" fill={item.logoAccent} />
        </>
      )}
    </svg>
  );
}

export default function CoachingOptionsPage() {
  const [query, setQuery] = useState("");
  const [modeFilter, setModeFilter] = useState<"All" | "Offline" | "Online" | "Hybrid">("All");
  const [selected, setSelected] = useState<CoachingInstitute | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COACHING_INSTITUTES.filter((c) => {
      const matchMode = modeFilter === "All" || c.mode === modeFilter;
      const matchQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.keyCities.toLowerCase().includes(q) ||
        c.ownedBy.toLowerCase().includes(q) ||
        c.states.toLowerCase().includes(q);
      return matchMode && matchQuery;
    });
  }, [query, modeFilter]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/study-corner" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition">
          <ArrowLeft className="h-4 w-4" /> Back to Study Corner
        </Link>
        <span className="rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold text-sky-300">
          {COACHING_INSTITUTES.length} Verified Institutes Decoded
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <Building2 className="h-7 w-7 text-sky-400" />
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Coaching Options</h1>
        </div>
        <p className="text-sm text-slate-400">
          Click any institute to inspect its complete breakdown: founders, annual student intake, states &amp; cities, teaching style, legacy, and top ranks.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search institute, city (Kota, Hyderabad, Pune, Sikar), or founder..."
            className="w-full rounded-xl border border-slate-800 bg-[#0D1424] pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none"
          />
        </div>
        <div className="flex gap-1.5">
          {(["All", "Hybrid", "Online", "Offline"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setModeFilter(m)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition border ${
                modeFilter === m
                  ? "border-sky-400/50 bg-sky-500/20 text-sky-300"
                  : "border-slate-800 bg-[#0D1424] text-slate-400 hover:text-white"
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
            className="group flex items-start gap-3.5 rounded-2xl border border-slate-800/90 bg-[#0D1424] p-4 text-left hover:border-sky-400/45 hover:bg-[#111B30] transition"
          >
            <NeonCoachingLogo item={item} />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <h2 className="truncate text-sm font-bold text-white group-hover:text-sky-300 transition">
                  {item.name}
                </h2>
                <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-amber-400 shrink-0">
                  <Star className="h-3.5 w-3.5 fill-amber-400" /> {item.rating.toFixed(1)}
                </span>
              </div>
              <p className="text-xs text-slate-400 truncate">Est. {item.established} · {item.mode} · {item.states}</p>
              <p className="text-[11px] text-sky-400/90 font-medium">Tap to decode full profile →</p>
            </div>
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700 bg-[#0A1120] p-6 shadow-2xl space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 rounded-lg border border-slate-800 p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-4 pr-8">
              <NeonCoachingLogo item={selected} />
              <div>
                <h2 className="text-xl font-bold text-white">{selected.name}</h2>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-full bg-sky-500/15 px-2.5 py-0.5 font-semibold text-sky-300">{selected.mode}</span>
                  <span className="inline-flex items-center gap-1 text-amber-400 font-semibold">
                    <Star className="h-3.5 w-3.5 fill-amber-400" /> {selected.rating.toFixed(1)} / 5.0
                  </span>
                  <span className="text-slate-400">Est. {selected.established}</span>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5"><Sparkles className="h-3.5 w-3.5 text-sky-400" /> Owned By / Founders</p>
                <p className="mt-1 text-sm font-medium text-white">{selected.ownedBy}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5"><Users className="h-3.5 w-3.5 text-emerald-400" /> Students / Year</p>
                <p className="mt-1 text-sm font-medium text-white">{selected.studentsPerYear}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-indigo-400" /> Experience &amp; Legacy</p>
                <p className="mt-1 text-sm font-medium text-white">{selected.experience}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-rose-400" /> Presence ({selected.states})</p>
                <p className="mt-1 text-sm font-medium text-white">{selected.keyCities}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                <p className="text-xs font-semibold text-sky-300">Teaching Style &amp; Ecosystem</p>
                <p className="mt-1 text-sm text-slate-200 leading-relaxed">{selected.style}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                <p className="text-xs font-semibold text-amber-300 flex items-center gap-1.5"><Trophy className="h-4 w-4" /> Notable Ranks &amp; Track Record</p>
                <p className="mt-1 text-sm text-slate-200 leading-relaxed">{selected.topRanks}</p>
              </div>
              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4">
                <p className="text-xs font-semibold text-emerald-300 flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4" /> Best Suited For</p>
                <p className="mt-1 text-sm text-emerald-100">{selected.bestFor}</p>
              </div>
            </div>

            <div className="flex justify-end">
              <a
                href={selected.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400 transition"
              >
                Official Website <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}