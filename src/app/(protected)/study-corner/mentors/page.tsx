"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Compass,
  Search,
  ExternalLink,
  GraduationCap,
  Clock,
  Sparkles,
  CheckCircle2,
  X,
  PlayCircle,
  User,
} from "lucide-react";
import { TOP_MENTORS, type MentorProfile } from "@/config/mentors.config";

const CATEGORIES = ["All", "Strategy & Mentorship", "Physics", "Chemistry", "Mathematics", "All-Rounder"] as const;

export default function MentorsGuidancePage() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>("All");
  const [selected, setSelected] = useState<MentorProfile | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOP_MENTORS.filter((m) => {
      const matchCat = cat === "All" || m.category === cat;
      const matchQ =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.channelName.toLowerCase().includes(q) ||
        m.qualification.toLowerCase().includes(q) ||
        m.guidanceStyle.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [query, cat]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/study-corner" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition">
          <ArrowLeft className="h-4 w-4" /> Back to Study Corner
        </Link>
        <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300">
          {TOP_MENTORS.length} Top Online Mentors Decoded
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <Compass className="h-7 w-7 text-indigo-400" />
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Mentors &amp; Guidance</h1>
        </div>
        <p className="text-sm text-slate-400">
          Tap any mentor to inspect their qualification, age/experience, guidance style, core strengths, and direct channel link.
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search mentor (Rohit Nagar, Rohit Shaw, Nova, Ashish Arora, Anup Gupta...)"
            className="w-full rounded-xl border border-slate-800 bg-[#0D1424] pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition border ${
                cat === c
                  ? "border-indigo-400/50 bg-indigo-500/20 text-indigo-200"
                  : "border-slate-800 bg-[#0D1424] text-slate-400 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelected(m)}
            className="group flex items-start gap-3.5 rounded-2xl border border-slate-800/90 bg-[#0D1424] p-4 text-left hover:border-indigo-400/45 hover:bg-[#111B30] transition"
          >
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-bold text-sm text-white border"
              style={{
                backgroundColor: `${m.accentColor}22`,
                borderColor: `${m.accentColor}66`,
                color: m.accentColor,
              }}
            >
              {m.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
            </div>
            <div className="min-w-0 flex-1 space-y-1">
              <h2 className="truncate text-sm font-bold text-white group-hover:text-indigo-300 transition">
                {m.name}
              </h2>
              <p className="truncate text-xs text-slate-400">{m.channelName}</p>
              <div className="flex items-center justify-between pt-0.5">
                <span className="rounded-md bg-slate-900 px-2 py-0.5 text-[10px] font-medium text-slate-300 border border-slate-800">
                  {m.category}
                </span>
                <span className="text-[11px] font-medium text-indigo-400">Decode →</span>
              </div>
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
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl font-extrabold text-lg border"
                style={{
                  backgroundColor: `${selected.accentColor}22`,
                  borderColor: `${selected.accentColor}77`,
                  color: selected.accentColor,
                }}
              >
                {selected.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{selected.name}</h2>
                <p className="text-xs text-slate-400">{selected.channelName} · {selected.category}</p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5"><GraduationCap className="h-3.5 w-3.5 text-sky-400" /> Qualification</p>
                <p className="mt-1 text-xs font-medium text-white">{selected.qualification}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5"><User className="h-3.5 w-3.5 text-indigo-400" /> Age Group</p>
                <p className="mt-1 text-xs font-medium text-white">{selected.approxAge}</p>
              </div>
              <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-emerald-400" /> Experience</p>
                <p className="mt-1 text-xs font-medium text-white">{selected.experience}</p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-1">
              <p className="text-xs font-semibold text-indigo-300 flex items-center gap-1.5"><Sparkles className="h-4 w-4" /> Way of Guidance</p>
              <p className="text-sm text-slate-200 leading-relaxed">{selected.guidanceStyle}</p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
              <p className="text-xs font-semibold text-sky-300">Key Strengths</p>
              <ul className="space-y-1.5 text-sm text-slate-200">
                {selected.strengths.map((s) => (
                  <li key={s} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" /> {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4">
              <p className="text-xs font-semibold text-emerald-300">Best Suited For</p>
              <p className="mt-1 text-sm text-emerald-100">{selected.bestFor}</p>
            </div>

            <div className="flex justify-end">
              <a
                href={selected.channelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-400 transition"
              >
                <PlayCircle className="h-4 w-4" /> Open Channel <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}