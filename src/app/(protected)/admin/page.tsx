"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Copy,
  Database,
  Edit3,
  Loader2,
  Save,
  Search,
  ShieldAlert,
  Trash2,
  Users,
} from "lucide-react";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";

interface AdminQuestion {
  id: string;
  question_latex: string;
  solution_latex: string;
  hint_latex: string;
  correct_answer: { value?: string; numeric?: number; values?: string[] } | null;
  difficulty: string;
  year: number;
  shift: string | null;
  question_image_url: string | null;
  question_type: string;
}

interface AdminReport {
  id: string;
  user_id: string;
  question_id: string;
  reason: string;
  details: string | null;
  created_at: string;
  question: AdminQuestion | null;
}

const SCALE_SQL = `CREATE INDEX IF NOT EXISTS idx_questions_exam_chapter_year_diff ON public.questions (exam_id, chapter_id, year DESC, difficulty);
CREATE INDEX IF NOT EXISTS idx_questions_exam_year_shift ON public.questions (exam_id, year DESC, shift) WHERE shift IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_questions_subject_year ON public.questions (subject_id, year DESC);
CREATE INDEX IF NOT EXISTS idx_question_attempts_user_question ON public.question_attempts (user_id, question_id);
CREATE INDEX IF NOT EXISTS idx_question_attempts_user_recent ON public.question_attempts (user_id, attempted_at DESC);
CREATE INDEX IF NOT EXISTS idx_mock_sessions_user_recent ON public.mock_sessions (user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_seen_questions_lookup ON public.user_seen_questions (user_id, exam_slug, seen_at DESC);
CREATE INDEX IF NOT EXISTS idx_question_reports_recent ON public.question_reports (created_at DESC);`;

export default function AdminConsolePage() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({
    usersCount: 0,
    questionsCount: 0,
    attemptsCount: 0,
    mocksCount: 0,
    openReportsCount: 0,
  });
  const [reports, setReports] = useState<AdminReport[]>([]);
  const [questions, setQuestions] = useState<AdminQuestion[]>([]);
  const [searchQ, setSearchQ] = useState("");
  const [tab, setTab] = useState<"reports" | "editor" | "scale">("reports");
  const [editing, setEditing] = useState<AdminQuestion | null>(null);
  const [answerDraft, setAnswerDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const loadData = useCallback(async (q = "") => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin${q ? `?q=${encodeURIComponent(q)}` : ""}`, {
        cache: "no-store",
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not load admin dashboard.");
        return;
      }
      setStats(data.stats);
      setReports(data.reports || []);
      setQuestions(data.questions || []);
    } catch {
      setError("Network error reaching admin API.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const startEditing = (q: AdminQuestion) => {
    setEditing({ ...q });
    const c = q.correct_answer;
    setAnswerDraft(
      c?.value ?? (typeof c?.numeric === "number" ? String(c.numeric) : c?.values?.join(",") || "")
    );
    setTab("editor");
  };

  const saveQuestion = async () => {
    if (!editing) return;
    setSaving(true);
    setToast(null);
    try {
      const isNum = editing.question_type === "numerical";
      const parsedAnswer = isNum
        ? { numeric: Number(answerDraft) }
        : { value: answerDraft.trim().toUpperCase() };

      const res = await fetch("/api/admin", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "update_question",
          questionId: editing.id,
          question_latex: editing.question_latex,
          solution_latex: editing.solution_latex,
          hint_latex: editing.hint_latex,
          difficulty: editing.difficulty,
          year: Number(editing.year),
          shift: editing.shift,
          question_image_url: editing.question_image_url,
          correct_answer: parsedAnswer,
        }),
      });
      const d = await res.json();
      if (!res.ok) {
        setToast("Error: " + (d.error || "Save failed"));
        return;
      }
      setToast("Question updated cleanly in Supabase!");
      void loadData(searchQ);
    } finally {
      setSaving(false);
    }
  };

  const dismissReport = async (reportId: string) => {
    const res = await fetch("/api/admin", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "dismiss_report", reportId }),
    });
    if (res.ok) {
      setReports((prev) => prev.filter((r) => r.id !== reportId));
      setStats((s) => ({ ...s, openReportsCount: Math.max(0, s.openReportsCount - 1) }));
      setToast("Report resolved & removed from queue.");
    }
  };

  if (error) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 text-center space-y-4">
        <ShieldAlert className="mx-auto h-10 w-10 text-rose-400" />
        <h1 className="text-xl font-bold text-white">Admin Access Restricted</h1>
        <p className="text-sm text-slate-400">{error}</p>
        <Link href="/home" className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-bold text-slate-950">
          <ArrowLeft className="h-4 w-4" /> Return to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6 vajra-page-enter">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href="/home" className="rounded-xl border border-slate-800 bg-[#0b1122] p-2 text-slate-400 hover:text-white">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-white flex items-center gap-2">
              <ShieldAlert className="h-6 w-6 text-sky-400" /> VAJRA Admin &amp; Moderation Console
            </h1>
            <p className="text-xs text-slate-400">Review PYQ reports, edit LaTeX/answers live, and monitor platform scale.</p>
          </div>
        </div>
        {toast && (
          <span className="rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300">
            {toast}
          </span>
        )}
      </div>

      {/* Platform KPI Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
        {[
          { label: "Students", val: stats.usersCount, icon: Users, color: "text-sky-300" },
          { label: "Live PYQs", val: stats.questionsCount, icon: Database, color: "text-emerald-300" },
          { label: "PYQ Attempts", val: stats.attemptsCount, icon: CheckCircle2, color: "text-indigo-300" },
          { label: "Mock Tests", val: stats.mocksCount, icon: Edit3, color: "text-cyan-300" },
          { label: "Open Reports", val: stats.openReportsCount, icon: AlertTriangle, color: "text-amber-300" },
        ].map((k) => (
          <div key={k.label} className="rounded-xl border border-slate-800 bg-[#0b1122] p-3.5">
            <div className="text-[11px] text-slate-400 flex items-center justify-center gap-1">
              <k.icon className="h-3.5 w-3.5" /> {k.label}
            </div>
            <div className={`mt-1 font-mono text-xl font-extrabold ${k.color}`}>
              {loading ? "..." : k.val.toLocaleString("en-IN")}
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "reports", label: `Reported PYQs (${reports.length})` },
          { id: "editor", label: "Inline Question Editor" },
          { id: "scale", label: "PostgreSQL Scale Indexes (18K+ PYQs)" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id as "reports" | "editor" | "scale")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              tab === t.id ? "bg-sky-500 text-slate-950" : "border border-slate-800 bg-[#0b1122] text-slate-300 hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: REPORTED PYQS */}
      {tab === "reports" && (
        <div className="space-y-3">
          {reports.length === 0 ? (
            <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-8 text-center text-sm text-slate-400">
              Zero open PYQ reports! Your question bank is spotless.
            </div>
          ) : (
            reports.map((r) => (
              <div key={r.id} className="rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-amber-500/15 px-2 py-0.5 font-bold text-amber-300">{r.reason}</span>
                    <span className="font-mono text-[11px] text-slate-400">QID: {r.question_id}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {r.question && (
                      <button
                        type="button"
                        onClick={() => startEditing(r.question!)}
                        className="inline-flex items-center gap-1 rounded-lg bg-sky-500 px-3 py-1 text-xs font-bold text-slate-950"
                      >
                        <Edit3 className="h-3.5 w-3.5" /> Edit PYQ
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => dismissReport(r.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Resolve
                    </button>
                  </div>
                </div>
                {r.details && <p className="text-xs text-slate-300">Note: {r.details}</p>}
                {r.question && (
                  <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3 text-xs text-slate-200">
                    <KaTeXRenderer text={r.question.question_latex.slice(0, 260)} />
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB 2: INLINE QUESTION EDITOR */}
      {tab === "editor" && (
        <div className="grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-5">
          <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-3">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void loadData(searchQ);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                placeholder="Search question text or UUID..."
                className="flex-1 rounded-xl border border-slate-800 bg-[#070b17] px-3 py-2 text-xs text-white outline-none focus:border-sky-400"
              />
              <button type="submit" className="rounded-xl bg-sky-500 px-3 py-2 text-slate-950">
                <Search className="h-4 w-4" />
              </button>
            </form>
            <div className="max-h-[480px] overflow-y-auto space-y-2 pr-1 virtus-scroll">
              {questions.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => startEditing(q)}
                  className={`w-full rounded-xl border p-3 text-left text-xs transition ${
                    editing?.id === q.id
                      ? "border-sky-400 bg-sky-500/15 text-white"
                      : "border-slate-800 bg-[#070b17] text-slate-300 hover:border-slate-600"
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                    <span>{q.shift || q.year}</span>
                    <span className="uppercase">{q.difficulty}</span>
                  </div>
                  <div className="line-clamp-2">{q.question_latex}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-5 space-y-4">
            {!editing ? (
              <div className="py-16 text-center text-sm text-slate-400">
                Select any question on the left (or from Reported PYQs) to edit LaTeX, answer, or diagram live.
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <span className="font-mono text-xs text-sky-300">Editing: {editing.id}</span>
                  <button
                    type="button"
                    disabled={saving}
                    onClick={saveQuestion}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-bold text-slate-950 hover:brightness-110 disabled:opacity-50"
                  >
                    {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                    Save to Supabase
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1">Correct Answer</label>
                    <input value={answerDraft} onChange={(e) => setAnswerDraft(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-[#070b17] px-2.5 py-1.5 font-mono text-white" />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1">Difficulty</label>
                    <select value={editing.difficulty} onChange={(e) => setEditing({ ...editing, difficulty: e.target.value })} className="w-full rounded-lg border border-slate-700 bg-[#070b17] px-2.5 py-1.5 text-white">
                      <option value="easy">easy</option>
                      <option value="medium">medium</option>
                      <option value="hard">hard</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1">Year</label>
                    <input type="number" value={editing.year} onChange={(e) => setEditing({ ...editing, year: Number(e.target.value) })} className="w-full rounded-lg border border-slate-700 bg-[#070b17] px-2.5 py-1.5 text-white" />
                  </div>
                  <div>
                    <label className="block text-[10px] text-slate-400 mb-1">Shift</label>
                    <input value={editing.shift || ""} onChange={(e) => setEditing({ ...editing, shift: e.target.value })} className="w-full rounded-lg border border-slate-700 bg-[#070b17] px-2.5 py-1.5 text-white" />
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <label className="block text-slate-300 font-semibold">Question LaTeX</label>
                  <textarea rows={4} value={editing.question_latex} onChange={(e) => setEditing({ ...editing, question_latex: e.target.value })} className="w-full rounded-xl border border-slate-700 bg-[#070b17] p-3 font-mono text-xs text-white" />
                  <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3 text-slate-200">
                    <div className="text-[10px] uppercase text-sky-400 mb-1">Live KaTeX Preview</div>
                    <KaTeXRenderer text={editing.question_latex} />
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <label className="block text-slate-300 font-semibold">Solution LaTeX</label>
                  <textarea rows={4} value={editing.solution_latex} onChange={(e) => setEditing({ ...editing, solution_latex: e.target.value })} className="w-full rounded-xl border border-slate-700 bg-[#070b17] p-3 font-mono text-xs text-white" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Hint LaTeX</label>
                    <input value={editing.hint_latex || ""} onChange={(e) => setEditing({ ...editing, hint_latex: e.target.value })} className="w-full rounded-xl border border-slate-700 bg-[#070b17] px-3 py-2 text-white" />
                  </div>
                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">Diagram Image URL</label>
                    <input value={editing.question_image_url || ""} onChange={(e) => setEditing({ ...editing, question_image_url: e.target.value })} className="w-full rounded-xl border border-slate-700 bg-[#070b17] px-3 py-2 text-white" />
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: POSTGRESQL COMPOSITE INDEXES */}
      {tab === "scale" && (
        <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white">PostgreSQL Scale Indexes (18,000+ PYQs Ready)</h2>
              <p className="text-xs text-slate-400">Copy &amp; run once inside Supabase Dashboard &rarr; SQL Editor (also saved in <code>supabase/migrations/20270101_vajra_scale_indexes.sql</code>).</p>
            </div>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(SCALE_SQL);
                setToast("SQL copied! Paste into Supabase SQL Editor.");
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-bold text-slate-950"
            >
              <Copy className="h-3.5 w-3.5" /> Copy SQL
            </button>
          </div>
          <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-[#070b17] p-4 font-mono text-xs text-emerald-300">
            {SCALE_SQL}
          </pre>
        </div>
      )}
    </div>
  );
}
