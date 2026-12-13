"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, AlertTriangle, Plus, Trash2, CheckCircle2, Circle } from "lucide-react";

interface MistakeItem {
  id: string;
  subject: "Physics" | "Chemistry" | "Mathematics";
  chapter: string;
  errorType: "Conceptual" | "Formula" | "Silly Mistake" | "Time Pressure";
  note: string;
  resolved: boolean;
}

export default function MistakeLogPage() {
  const [mistakes, setMistakes] = useState<MistakeItem[]>([]);
  const [mSub, setMSub] = useState<MistakeItem["subject"]>("Physics");
  const [mChap, setMChap] = useState("");
  const [mType, setMType] = useState<MistakeItem["errorType"]>("Conceptual");
  const [mNote, setMNote] = useState("");

  useEffect(() => {
    try {
      const m = localStorage.getItem("vajra_mistake_log_v1");
      if (m) setMistakes(JSON.parse(m));
    } catch {}
  }, []);

  const saveMistakes = (next: MistakeItem[]) => {
    setMistakes(next);
    try { localStorage.setItem("vajra_mistake_log_v1", JSON.stringify(next)); } catch {}
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 space-y-6">
      <Link href="/study-corner" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition">
        <ArrowLeft className="h-4 w-4" /> Back to Study Corner
      </Link>
      <div className="flex items-center gap-3">
        <AlertTriangle className="h-7 w-7 text-amber-400" />
        <div>
          <h1 className="text-2xl font-bold text-white">Mistake Log</h1>
          <p className="text-sm text-slate-400">Capture every mock &amp; PYQ error, categorize why it happened, and mark it resolved after re-solving.</p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 grid gap-3 sm:grid-cols-4">
        <select value={mSub} onChange={(e) => setMSub(e.target.value as MistakeItem["subject"])} className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white">
          <option>Physics</option><option>Chemistry</option><option>Mathematics</option>
        </select>
        <input value={mChap} onChange={(e) => setMChap(e.target.value)} placeholder="Chapter (e.g. Rotational Motion)" className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white" />
        <select value={mType} onChange={(e) => setMType(e.target.value as MistakeItem["errorType"])} className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white">
          <option>Conceptual</option><option>Formula</option><option>Silly Mistake</option><option>Time Pressure</option>
        </select>
        <button
          type="button"
          onClick={() => {
            if (!mChap.trim() || !mNote.trim()) return;
            saveMistakes([{ id: String(Date.now()), subject: mSub, chapter: mChap.trim(), errorType: mType, note: mNote.trim(), resolved: false }, ...mistakes]);
            setMChap(""); setMNote("");
          }}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-amber-400 transition"
        >
          <Plus className="h-4 w-4" /> Log Mistake
        </button>
        <input value={mNote} onChange={(e) => setMNote(e.target.value)} placeholder="What went wrong & the exact fix to remember..." className="sm:col-span-4 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white" />
      </div>

      <div className="space-y-3">
        {mistakes.length === 0 ? (
          <p className="text-sm text-slate-400">No mistakes logged yet. Add your first mock-test error above.</p>
        ) : mistakes.map((item) => (
          <div key={item.id} className="flex items-start justify-between gap-3 rounded-xl border border-slate-800 bg-[#0D1424] p-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded bg-sky-500/15 px-2 py-0.5 text-sky-300">{item.subject}</span>
                <span className="rounded bg-amber-500/15 px-2 py-0.5 text-amber-300">{item.errorType}</span>
                <span className="font-semibold text-white">{item.chapter}</span>
              </div>
              <p className={`text-sm ${item.resolved ? "line-through text-slate-500" : "text-slate-200"}`}>{item.note}</p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => saveMistakes(mistakes.map((x) => x.id === item.id ? { ...x, resolved: !x.resolved } : x))} className="text-emerald-400">
                {item.resolved ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5 text-slate-500" />}
              </button>
              <button type="button" onClick={() => saveMistakes(mistakes.filter((x) => x.id !== item.id))} className="text-rose-400">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}