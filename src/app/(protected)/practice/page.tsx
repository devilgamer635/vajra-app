// ===== [SECTION: APP / protected / practice / page] =====
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Share2,
  Plus,
  ThumbsUp,
  MessageSquare,
  Send,
  Lightbulb,
  RefreshCw,
} from "lucide-react";
import { loadSocialState } from "@/lib/vajra/socialStorage";
import type { ToughQuestionPost } from "@/app/api/tough-questions/route";

const FALLBACK_LOCAL_KEY = "vajra_tough_qs_local_fallback_v1";

export default function ToughQuestionsNetworkPage() {
  const [posts, setPosts] = useState<ToughQuestionPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [dbReady, setDbReady] = useState(true);
  const [subjectFilter, setSubjectFilter] = useState<"All" | "Physics" | "Chemistry" | "Mathematics">("All");
const [searchQuery, setSearchQuery] = useState("");
  const [showComposer, setShowComposer] = useState(false);

  // Composer fields
  const [subject, setSubject] = useState<"Physics" | "Chemistry" | "Mathematics">("Physics");
  const [chapter, setChapter] = useState("");
  const [title, setTitle] = useState("");
  const [questionBody, setQuestionBody] = useState("");
  const [initialThought, setInitialThought] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Per-post thought input
  const [thoughtDrafts, setThoughtDrafts] = useState<Record<string, string>>({});
  const [promoSecondsLeft, setPromoSecondsLeft] = useState<number>(6 * 3600 + 42 * 60);

  useEffect(() => {
    const id = setInterval(() => {
      setPromoSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const promoHrs = String(Math.floor(promoSecondsLeft / 3600)).padStart(2, "0");
  const promoMins = String(Math.floor((promoSecondsLeft % 3600) / 60)).padStart(2, "0");
  const promoSecs = String(promoSecondsLeft % 60).padStart(2, "0");

  const fetchFeed = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/tough-questions", { cache: "no-store" });
      const data = await res.json();
      if (data.dbReady) {
        setDbReady(true);
        setPosts(Array.isArray(data.posts) ? data.posts : []);
      } else {
        setDbReady(false);
        const raw = localStorage.getItem(FALLBACK_LOCAL_KEY);
        if (raw) setPosts(JSON.parse(raw));
      }
    } catch {
      setDbReady(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeed();
  }, []);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !questionBody.trim() || submitting) return;
    setSubmitting(true);
    const prefs = loadSocialState("Student", "vajra");

    try {
      const res = await fetch("/api/tough-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          authorName: prefs.displayName,
          authorVajraId: prefs.vajraId,
          subject,
          chapter: chapter.trim() || "Mixed Concept",
          title: title.trim(),
          questionBody: questionBody.trim(),
          initialThought: initialThought.trim(),
        }),
      });
      const data = await res.json();
      if (res.ok && data.post) {
        setPosts((prev) => [data.post, ...prev]);
      } else {
        const localPost: ToughQuestionPost = {
          id: "local_" + Date.now(),
          author_name: prefs.displayName,
          author_vajra_id: prefs.vajraId,
          subject,
          chapter: chapter.trim() || "Mixed Concept",
          title: title.trim(),
          question_body: questionBody.trim(),
          initial_thought: initialThought.trim(),
          thoughts: [],
          upvotes: 1,
          created_at: new Date().toISOString(),
        };
        const next = [localPost, ...posts];
        setPosts(next);
        localStorage.setItem(FALLBACK_LOCAL_KEY, JSON.stringify(next));
      }
      setTitle("");
      setChapter("");
      setQuestionBody("");
      setInitialThought("");
      setShowComposer(false);
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddThought = async (postId: string) => {
    const text = (thoughtDrafts[postId] || "").trim();
    if (!text) return;
    const prefs = loadSocialState("Student", "vajra");
    setThoughtDrafts((prev) => ({ ...prev, [postId]: "" }));

    const res = await fetch("/api/tough-questions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: postId,
        action: "thought",
        authorName: prefs.displayName,
        authorVajraId: prefs.vajraId,
        text,
      }),
    });
    const data = await res.json();
    if (res.ok && data.post) {
      setPosts((prev) => prev.map((p) => (p.id === postId ? data.post : p)));
    }
  };

  const handleUpvote = async (postId: string) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, upvotes: (p.upvotes || 0) + 1 } : p))
    );
    const res = await fetch("/api/tough-questions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: postId, action: "upvote" }),
    });
    const data = await res.json();
    if (res.ok && data.post) {
      setPosts((prev) => prev.map((p) => (p.id === postId ? data.post : p)));
    }
  };

  const visiblePosts = posts.filter((p) => {
    const matchesSubject = subjectFilter === "All" || p.subject === subjectFilter;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return matchesSubject;
    const hay = `${p.title ?? ""} ${p.chapter ?? ""} ${p.question_body ?? ""} ${p.author_name ?? ""} ${p.author_vajra_id ?? ""}`.toLowerCase();
    return matchesSubject && hay.includes(q);
  });

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-14 pt-1">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-400/30 bg-gradient-to-r from-amber-500/10 via-[#121829] to-cyan-500/10 px-3.5 py-2 text-xs">
          <div className="flex items-center gap-2">
            <span className="rounded-md border border-amber-400/40 bg-amber-500/20 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-300">
              Promo Active
            </span>
            <span className="text-slate-200 font-medium">
              Extra Diamonds for quality peer solutions in Network
            </span>
          </div>
          <span className="font-mono text-[11px] font-semibold text-cyan-300">
            Ends in {promoHrs}:{promoMins}:{promoSecs}
          </span>
        </div>
      {/* Header */}
      <div className="border-b border-slate-800 pb-5 space-y-3">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home Dashboard
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
              <Share2 className="h-5 w-5" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-white">Tough Qs Network</h1>
              <p className="text-xs text-slate-400">
                Post tricky JEE questions you encountered, compare approaches &amp; discuss live in Connect
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={fetchFeed}
              aria-label="Refresh feed"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-[#0D1424] text-slate-300 hover:border-sky-400/40"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setShowComposer((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 transition"
            >
              <Plus className="h-4 w-4" /> Share Tough Question
            </button>
          </div>
        </div>
      </div>

      {!dbReady && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
          Run <code className="font-mono text-white">supabase/migrations/004_tough_questions.sql</code> in Supabase SQL Editor to enable cross-student cloud sync (local preview active).
        </div>
      )}

      {/* Share Tough Question Composer */}
      {showComposer && (
        <form
          onSubmit={handlePublish}
          className="rounded-2xl border border-sky-400/30 bg-[#0D1424] p-5 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-sm font-bold text-white">
              Post a Tough Question to the Student Network
            </h2>
            <div className="flex gap-1.5">
              {(["Physics", "Chemistry", "Mathematics"] as const).map((sub) => (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSubject(sub)}
                  className={
                    subject === sub
                      ? "rounded-lg bg-sky-500 px-2.5 py-1 text-xs font-semibold text-slate-950"
                      : "rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1 text-xs text-slate-300"
                  }
                >
                  {sub}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Short headline (e.g., Rolling cylinder on moving wedge)"
              className="rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
            />
            <input
              type="text"
              value={chapter}
              onChange={(e) => setChapter(e.target.value)}
              placeholder="Chapter name (e.g., Rotational Motion)"
              className="rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
            />
          </div>

          <textarea
            rows={3}
            value={questionBody}
            onChange={(e) => setQuestionBody(e.target.value)}
            placeholder="Write the full question statement, given values, or where you got stuck..."
            className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
          />

          <input
            type="text"
            value={initialThought}
            onChange={(e) => setInitialThought(e.target.value)}
            placeholder="Your approach / hint so far (optional)"
            className="w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs sm:text-sm text-white focus:border-sky-400 focus:outline-none"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowComposer(false)}
              className="rounded-xl border border-slate-800 px-4 py-2 text-xs text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-sky-500 px-5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 disabled:opacity-60"
            >
              {submitting ? "Publishing..." : "Publish to Network"}
            </button>
          </div>
        </form>
      )}

      {/* Subject Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3">
  <div className="flex flex-wrap gap-2">
    {(["All", "Physics", "Chemistry", "Mathematics"] as const).map((sub) => (
      <button key={sub} type="button" onClick={() => setSubjectFilter(sub)} className={subjectFilter === sub ? "rounded-xl bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950" : "rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white"}>{sub}</button>
    ))}
  </div>
  <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search chapter, title, or Vajra ID..." className="w-full sm:w-64 rounded-xl border border-slate-800 bg-[#0D1424] px-3.5 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none" />
</div>
      {/* filtered list below */}
      {/* Shared Feed */}
      {loading ? (
        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-8 text-center text-xs text-slate-400">
          Loading shared tough questions...
        </div>
      ) : visiblePosts.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-800 bg-[#0D1424]/60 p-10 text-center space-y-2">
          <p className="font-display text-base font-bold text-white">No tough questions posted yet</p>
          <p className="text-xs text-slate-400">
            Be the first to share a tricky problem—every student on Vajra will see it here and can share thoughts.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visiblePosts.map((post) => (
            <article
              key={post.id}
              className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-sky-500/15 border border-sky-400/25 px-2.5 py-0.5 text-[11px] font-semibold text-sky-300">
                    {post.subject}
                  </span>
                  <span className="text-xs text-slate-400">{post.chapter}</span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">
                  Posted by {post.author_name} ({post.author_vajra_id})
                </span>
              </div>

              <div className="space-y-1.5">
                <h2 className="font-display text-base sm:text-lg font-bold text-white">
                  {post.title}
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-200 whitespace-pre-wrap">
                  {post.question_body}
                </p>
              </div>

              {post.initial_thought && (
                <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 px-3.5 py-2.5 text-xs text-amber-200 flex items-start gap-2">
                  <Lightbulb className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Author&apos;s Approach:</strong> {post.initial_thought}
                  </span>
                </div>
              )}

              {/* Student Thoughts / Approaches */}
              {Array.isArray(post.thoughts) && post.thoughts.length > 0 && (
                <div className="space-y-2 border-t border-slate-800/80 pt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Peer Approaches &amp; Thoughts ({post.thoughts.length})
                  </p>
                  {post.thoughts.map((th) => (
                    <div
                      key={th.id}
                      className="rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2 text-xs"
                    >
                      <div className="flex items-center justify-between text-[10px] text-slate-400 mb-0.5">
                        <span className="font-semibold text-sky-300">{th.authorName}</span>
                        <span>{th.createdAt}</span>
                      </div>
                      <p className="text-slate-200 whitespace-pre-wrap">{th.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Thought Input */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  value={thoughtDrafts[post.id] || ""}
                  onChange={(e) =>
                    setThoughtDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                  }
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddThought(post.id);
                    }
                  }}
                  placeholder="Share a hint, formula, or solving thought..."
                  className="flex-1 rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => handleAddThought(post.id)}
                  aria-label="Post thought"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-800 text-sky-400 hover:bg-sky-500 hover:text-slate-950 transition"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Action Bar: Upvote + Discuss in Connect */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3">
                <button
                  type="button"
                  onClick={() => handleUpvote(post.id)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-sky-400/40 hover:text-white transition"
                >
                  <ThumbsUp className="h-3.5 w-3.5 text-sky-400" /> Tough ({post.upvotes || 0})
                </button>

                <Link
                  href={`/connect?discuss=${encodeURIComponent(post.title)}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500/15 border border-indigo-400/30 px-3.5 py-1.5 text-xs font-semibold text-indigo-300 hover:bg-indigo-500/25 transition"
                >
                  <MessageSquare className="h-3.5 w-3.5" /> Discuss in Connect
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
// ===== [END SECTION] =====
