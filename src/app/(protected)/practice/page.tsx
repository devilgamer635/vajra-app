// ===== [SECTION: APP / protected / practice / page] =====
"use client";

import React, { useEffect, useMemo, useState } from "react";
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
  Trash2,
  Search,
} from "lucide-react";
import { loadSocialState } from "@/lib/vajra/socialStorage";
import { RichMathRenderer } from "@/components/RichMathRenderer";
import type { ToughQuestionPost } from "@/app/api/tough-questions/route";

const FALLBACK_LOCAL_KEY = "vajra_tough_qs_local_fallback_v1";
const LIKED_LOCAL_KEY = "vajra_network_liked_posts_v1";

export default function NetworkCommunityPage() {
  const [posts, setPosts] = useState<ToughQuestionPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [subjectFilter, setSubjectFilter] = useState<"All" | "Physics" | "Chemistry" | "Mathematics">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showComposer, setShowComposer] = useState(false);

  const [subject, setSubject] = useState<"Physics" | "Chemistry" | "Mathematics">("Physics");
  const [chapter, setChapter] = useState("");
  const [title, setTitle] = useState("");
  const [questionBody, setQuestionBody] = useState("");
  const [initialThought, setInitialThought] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [thoughtDrafts, setThoughtDrafts] = useState<Record<string, string>>({});
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [likingId, setLikingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [currentUserVajraId, setCurrentUserVajraId] = useState<string>("");

  useEffect(() => {
    const prefs = loadSocialState("Student", "VIRTUS");
    setCurrentUserVajraId(prefs.vajraId);
    try {
      const savedLikes = localStorage.getItem(LIKED_LOCAL_KEY);
      if (savedLikes) setLikedIds(JSON.parse(savedLikes));
    } catch {}
  }, []);

  const fetchFeed = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/tough-questions", { cache: "no-store" });
      const data = await res.json();
      if (data.dbReady) {
        setPosts(Array.isArray(data.posts) ? data.posts : []);
      } else {
        const raw = localStorage.getItem(FALLBACK_LOCAL_KEY);
        if (raw) setPosts(JSON.parse(raw));
      }
    } catch {
      // ignore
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
    const prefs = loadSocialState("Student", "VIRTUS");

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
        setLikedIds((prev) => {
          const next = { ...prev, [data.post.id]: true };
          try { localStorage.setItem(LIKED_LOCAL_KEY, JSON.stringify(next)); } catch {}
          return next;
        });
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

  const handleToggleLike = async (postId: string) => {
    if (likingId === postId) return;
    setLikingId(postId);
    const wasLiked = Boolean(likedIds[postId]);

    // Optimistic toggle (1 like per user; tapping again removes like)
    setLikedIds((prev) => {
      const next = { ...prev, [postId]: !wasLiked };
      try { localStorage.setItem(LIKED_LOCAL_KEY, JSON.stringify(next)); } catch {}
      return next;
    });
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? { ...p, upvotes: Math.max(0, Number(p.upvotes || 0) + (wasLiked ? -1 : 1)) }
          : p
      )
    );

    try {
      const res = await fetch("/api/tough-questions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: postId, action: "upvote" }),
      });
      const data = await res.json();
      if (res.ok && data.post) {
        setPosts((prev) => prev.map((p) => (p.id === postId ? data.post : p)));
        if (typeof data.liked === "boolean") {
          setLikedIds((prev) => {
            const next = { ...prev, [postId]: data.liked };
            try { localStorage.setItem(LIKED_LOCAL_KEY, JSON.stringify(next)); } catch {}
            return next;
          });
        }
      }
    } finally {
      setLikingId(null);
    }
  };

  const handleAddThought = async (postId: string) => {
    const text = (thoughtDrafts[postId] || "").trim();
    if (!text) return;
    const prefs = loadSocialState("Student", "VIRTUS");
    setThoughtDrafts((prev) => ({ ...prev, [postId]: "" }));

    const res = await fetch("/api/tough-questions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: postId,
        action: "thought",
        text,
        authorName: prefs.displayName,
        authorVajraId: prefs.vajraId,
      }),
    });
    const data = await res.json();
    if (res.ok && data.post) {
      setPosts((prev) => prev.map((p) => (p.id === postId ? data.post : p)));
    }
  };

  const handleDeletePost = async (postId: string) => {
    if (deletingId === postId) return;
    setDeletingId(postId);
    try {
      const res = await fetch(
        `/api/tough-questions?id=${encodeURIComponent(postId)}&vajraId=${encodeURIComponent(currentUserVajraId)}`,
        { method: "DELETE" }
      );
      if (res.ok) {
        setPosts((prev) => prev.filter((p) => p.id !== postId));
      }
    } finally {
      setDeletingId(null);
    }
  };

  const visiblePosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((p) => {
      if (subjectFilter !== "All" && p.subject !== subjectFilter) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.question_body.toLowerCase().includes(q) &&
        !p.chapter.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [posts, subjectFilter, searchQuery]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/study-corner"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Study Corner
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fetchFeed}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
          </button>
          <button
            type="button"
            onClick={() => setShowComposer((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-sky-400 transition"
          >
            <Plus className="h-4 w-4" /> Post Tough Question
          </button>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <Share2 className="h-7 w-7 text-sky-400" />
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">NETWORK</h1>
        </div>
        <p className="text-sm text-slate-400">
          Peer problem-solving arena inside Study Corner. Share challenging questions, post step-by-step thoughts, and upvote helpful problems.
        </p>
      </div>

      {showComposer && (
        <form onSubmit={handlePublish} className="rounded-2xl border border-sky-500/30 bg-[#0D1424] p-5 space-y-4">
          <h2 className="text-base font-bold text-white">Publish to NETWORK</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value as "Physics" | "Chemistry" | "Mathematics")}
              className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
            >
              <option>Physics</option>
              <option>Chemistry</option>
              <option>Mathematics</option>
            </select>
            <input
              value={chapter}
              onChange={(e) => setChapter(e.target.value)}
              placeholder="Chapter (e.g. Rotational Dynamics)"
              className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
            />
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Short problem title..."
              required
              className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
            />
          </div>
          <textarea
            value={questionBody}
            onChange={(e) => setQuestionBody(e.target.value)}
            rows={3}
            required
            placeholder="Write the full question (supports $LaTeX$ math)..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900 p-3 text-sm text-white"
          />
          <input
            value={initialThought}
            onChange={(e) => setInitialThought(e.target.value)}
            placeholder="Optional: Where did you get stuck or what approach did you try?"
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowComposer(false)}
              className="rounded-xl border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-sky-500 px-5 py-2 text-xs font-bold text-slate-950 hover:bg-sky-400 disabled:opacity-50"
            >
              {submitting ? "Publishing..." : "Publish Question"}
            </button>
          </div>
        </form>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(["All", "Physics", "Chemistry", "Mathematics"] as const).map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSubjectFilter(sub)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold border transition ${
                subjectFilter === sub
                  ? "border-sky-400/50 bg-sky-500/20 text-sky-200"
                  : "border-slate-800 bg-[#0D1424] text-slate-400 hover:text-white"
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
        <div className="relative min-w-[240px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search NETWORK questions..."
            className="w-full rounded-xl border border-slate-800 bg-[#0D1424] pl-9 pr-3 py-2 text-xs text-white"
          />
        </div>
      </div>

      {/* Posts Feed */}
      <div className="space-y-4">
        {loading ? (
          <p className="py-10 text-center text-sm text-slate-400">Loading NETWORK feed...</p>
        ) : visiblePosts.length === 0 ? (
          <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-8 text-center space-y-2">
            <p className="text-sm font-semibold text-white">No questions in NETWORK yet.</p>
            <p className="text-xs text-slate-400">Be the first to post a challenging problem above!</p>
          </div>
        ) : (
          visiblePosts.map((post) => {
            const isLiked = Boolean(likedIds[post.id]);
            const isAuthor =
              Boolean(currentUserVajraId) && post.author_vajra_id === currentUserVajraId;
            const thoughts = Array.isArray(post.thoughts) ? post.thoughts : [];

            return (
              <div
                key={post.id}
                className="rounded-2xl border border-slate-800/90 bg-[#0D1424] p-5 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-md bg-sky-500/15 px-2 py-0.5 font-semibold text-sky-300">
                        {post.subject}
                      </span>
                      <span className="text-slate-400">{post.chapter}</span>
                      <span className="text-slate-600">Â·</span>
                      <span className="text-slate-400">by {post.author_name}</span>
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-white">{post.title}</h2>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleLike(post.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                        isLiked
                          ? "border-sky-400/60 bg-sky-500/20 text-sky-300"
                          : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-600"
                      }`}
                    >
                      <ThumbsUp className={`h-3.5 w-3.5 ${isLiked ? "fill-sky-300" : ""}`} />
                      {post.upvotes ?? 0}
                    </button>

                    {isAuthor && (
                      <button
                        type="button"
                        onClick={() => handleDeletePost(post.id)}
                        disabled={deletingId === post.id}
                        title="Delete your question"
                        className="inline-flex items-center gap-1 rounded-xl border border-rose-500/30 bg-rose-500/10 px-2.5 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20 transition"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-4 text-sm text-slate-200">
                  <RichMathRenderer content={post.question_body} />
                </div>

                {post.initial_thought && (
                  <div className="flex items-start gap-2 rounded-xl border border-amber-500/20 bg-amber-500/5 px-3.5 py-2.5 text-xs text-amber-200">
                    <Lightbulb className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>
                      <strong>Uploader&apos;s Approach:</strong> {post.initial_thought}
                    </span>
                  </div>
                )}

                {/* Peer Thoughts */}
                <div className="space-y-2 pt-1">
                  <p className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                    <MessageSquare className="h-3.5 w-3.5" /> Peer Solutions &amp; Thoughts ({thoughts.length})
                  </p>
                  {thoughts.map((th) => (
                    <div
                      key={th.id}
                      className="rounded-xl border border-slate-800 bg-slate-900/60 px-3.5 py-2.5 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between text-slate-400">
                        <span className="font-semibold text-slate-200">{th.authorName}</span>
                        <span>{th.createdAt}</span>
                      </div>
                      <div className="text-slate-300">
                        <RichMathRenderer content={th.text} />
                      </div>
                    </div>
                  ))}

                  <div className="flex gap-2 pt-1">
                    <input
                      value={thoughtDrafts[post.id] || ""}
                      onChange={(e) =>
                        setThoughtDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                      }
                      placeholder="Add your solution hint or thought..."
                      className="flex-1 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs text-white"
                    />
                    <button
                      type="button"
                      onClick={() => handleAddThought(post.id)}
                      className="inline-flex items-center gap-1 rounded-xl bg-slate-800 px-3.5 py-2 text-xs font-semibold text-sky-300 hover:bg-slate-700"
                    >
                      <Send className="h-3.5 w-3.5" /> Reply
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
// ===== [END SECTION] =====

