// ===== [SECTION: PYQ / QuestionReportModal] =====
"use client";

import React, { useState } from "react";
import { Flag, X, CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuestionReportModalProps {
  questionId: string;
  questionLabel: string;
  open: boolean;
  onClose: () => void;
}

const REPORT_REASONS = [
  { id: "latex_typo", label: "LaTeX / Symbol Formatting" },
  { id: "wrong_answer", label: "Wrong Answer Key / Solution" },
  { id: "diagram_issue", label: "Missing or Blurry Diagram" },
  { id: "other", label: "Other Question Issue" },
];

export function QuestionReportModal({
  questionId,
  questionLabel,
  open,
  onClose,
}: QuestionReportModalProps) {
  const [reason, setReason] = useState("latex_typo");
  const [details, setDetails] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/pyq/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          questionId,
          reason,
          details: details.trim() || undefined,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Could not submit report");
      }
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setDetails("");
        onClose();
      }, 1200);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit report");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-slate-700 bg-[#0B1120] p-5 shadow-2xl space-y-4"
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <Flag className="h-4 w-4 text-rose-400" />
            <div>
              <h3 className="font-display text-sm font-bold text-white">
                Report Question Issue
              </h3>
              <p className="text-[11px] font-mono text-slate-400">{questionLabel}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="flex flex-col items-center justify-center gap-2 py-6 text-center">
            <CheckCircle2 className="h-8 w-8 text-emerald-400" />
            <p className="text-sm font-semibold text-emerald-200">
              Thanks! Flagged for instant review.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div className="grid grid-cols-1 gap-2">
              {REPORT_REASONS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setReason(r.id)}
                  className={cn(
                    "rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition",
                    reason === r.id
                      ? "border-rose-400/60 bg-rose-500/15 text-rose-100"
                      : "border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-600"
                  )}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <textarea
              rows={2}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Optional note (e.g. Option B minus sign missing)..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
            />

            {error && <p className="text-xs text-rose-300">{error}</p>}

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-300 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-1.5 rounded-xl bg-rose-500 px-4 py-2 text-xs font-semibold text-white hover:bg-rose-400 disabled:opacity-50"
              >
                {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Submit Report
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
// ===== [END SECTION] =====
