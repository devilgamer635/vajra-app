// ===== [SECTION: APP / protected / practice / page] =====
"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Award,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Edit3,
  Lightbulb,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  Send,
  Share2,
  Sparkles,
  ThumbsUp,
  Trash2,
  X,
} from "lucide-react";
import { loadSocialState } from "@/lib/vajra/socialStorage";
import { RichMathRenderer } from "@/components/RichMathRenderer";
import type {
  ThoughtKind,
  ToughQuestionPost,
  ToughThought,
} from "@/app/api/tough-questions/route";

const FALLBACK_LOCAL_KEY = "vajra_tough_qs_local_fallback_v1";
const LIKED_LOCAL_KEY = "vajra_network_liked_posts_v1";
const BOOKMARK_LOCAL_KEY = "vajra_network_bookmarks_v1";

type SubjectType = "Physics" | "Chemistry" | "Mathematics";
type StatusFilter = "all" | "open" | "solved" | "saved" | "mine";
type SortMode = "newest" | "upvotes" | "discussed" | "unsolved";

interface ViewerInfo {
  id: string;
  code: string;
  name: string | null;
}

const SUBJECT_STYLES: Record<SubjectType, string> = {
  Physics: "border-cyan-400/35 bg-cyan-500/10 text-cyan-300",
  Chemistry: "border-emerald-400/35 bg-emerald-500/10 text-emerald-300",
  Mathematics: "border-indigo-400/35 bg-indigo-500/10 text-indigo-300",
};

const THOUGHT_KIND_META: Record<
  ThoughtKind,
  { label: string; style: string }
> = {
  solution: {
    label: "Solution",
    style: "border-emerald-400/35 bg-emerald-500/10 text-emerald-300",
  },
  hint: {
    label: "Hint",
    style: "border-amber-400/35 bg-amber-500/10 text-amber-300",
  },
  comment: {
    label: "Discussion",
    style: "border-white/15 bg-white/5 text-zinc-300",
  },
};

const LATEX_SNIPPETS = [
  { label: "a/b", snippet: "$\\frac{a}{b}$" },
  { label: "sqrt", snippet: "$\\sqrt{x}$" },
  { label: "x^n", snippet: "$x^{2}$" },
  { label: "int", snippet: "$\\int_{a}^{b} f(x)\\,dx$" },
  { label: "sum", snippet: "$\\sum_{i=1}^{n} i$" },
  { label: "vec", snippet: "$\\vec{F}$" },
  { label: "theta", snippet: "$\\theta$" },
  { label: "lim", snippet: "$\\lim_{x \\to 0}$" },
];

function formatRelativeTime(iso: string): string {
  const ts = Date.parse(iso);
  if (!Number.isFinite(ts)) return "";
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return "just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  if (diffDay < 30) return `${diffDay}d ago`;
  return new Date(ts).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

export default function NetworkCommunityPage() {
  const [posts, setPosts] = useState<ToughQuestionPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [dbReady, setDbReady] = useState(true);
  const [viewer, setViewer] = useState<ViewerInfo | null>(null);
  const [localDisplayName, setLocalDisplayName] = useState("Student");
  const [localFallbackCode, setLocalFallbackCode] = useState("");

  const [subjectFilter, setSubjectFilter] = useState<"All" | SubjectType>("All");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [sortMode, setSortMode] = useState<SortMode>("newest");
  const [searchQuery, setSearchQuery] = useState("");
  const [highlightedPostId, setHighlightedPostId] = useState<string | null>(null);

  const [toast, setToast] = useState<{ kind: "ok" | "err"; text: string } | null>(null);

  // Composer state
  const [showComposer, setShowComposer] = useState(false);
  const [composerTab, setComposerTab] = useState<"write" | "preview">("write");
  const [subject, setSubject] = useState<SubjectType>("Physics");
  const [chapter, setChapter] = useState("");
  const [title, setTitle] = useState("");
  const [questionBody, setQuestionBody] = useState("");
  const [initialThought, setInitialThought] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const composerBodyRef = useRef<HTMLTextAreaElement | null>(null);

  // Edit modal state
  const [editingPost, setEditingPost] = useState<ToughQuestionPost | null>(null);
  const [editSubject, setEditSubject] = useState<SubjectType>("Physics");
  const [editChapter, setEditChapter] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");
  const [editInitialThought, setEditInitialThought] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);

  // Interactions state
  const [thoughtDrafts, setThoughtDrafts] = useState<Record<string, string>>({});
  const [thoughtKinds, setThoughtKinds] = useState<Record<string, ThoughtKind>>({});
  const [thoughtPreview, setThoughtPreview] = useState<Record<string, boolean>>({});
  const [expandedApproaches, setExpandedApproaches] = useState<Record<string, boolean>>({});
  const [expandedThreads, setExpandedThreads] = useState<Record<string, boolean>>({});
  const [localLikes, setLocalLikes] = useState<Record<string, boolean>>({});
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyKey, setBusyKey] = useState<string | null>(null);

  const showToast = useCallback((kind: "ok" | "err", text: string) => {
    setToast({ kind, text });
    window.setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 3500);
  }, []);

  useEffect(() => {
    const prefs = loadSocialState("Student", "VIRTUS");
    setLocalDisplayName(prefs.displayName || "Student");
    setLocalFallbackCode(prefs.vajraId || "");
    try {
      const savedLikes = localStorage.getItem(LIKED_LOCAL_KEY);
      if (savedLikes) setLocalLikes(JSON.parse(savedLikes));
      const savedBookmarks = localStorage.getItem(BOOKMARK_LOCAL_KEY);
      if (savedBookmarks) setBookmarks(JSON.parse(savedBookmarks));
    } catch {}
    const params = new URLSearchParams(window.location.search);
    const postParam = params.get("post");
    if (postParam) {
      setHighlightedPostId(postParam);
      setExpandedThreads((prev) => ({ ...prev, [postParam]: true }));
    }
  }, []);

  const fetchFeed = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/tough-questions", { cache: "no-store" });
      const data = await res.json();
      if (data.viewer) setViewer(data.viewer);
      if (data.dbReady) {
        setDbReady(true);
        setPosts(Array.isArray(data.posts) ? data.posts : []);
      } else {
        setDbReady(false);
        try {
          const raw = localStorage.getItem(FALLBACK_LOCAL_KEY);
          if (raw) setPosts(JSON.parse(raw));
        } catch {}
      }
    } catch {
      showToast("err", "Could not refresh the community feed.");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchFeed();
  }, [fetchFeed]);

  const isPostAuthor = useCallback(
    (post: ToughQuestionPost) => {
      const postCode = (post.author_vajra_id || "").trim().toUpperCase();
      if (!postCode) return false;
      const serverCode = (viewer?.code || "").trim().toUpperCase();
      const shortId = (viewer?.id || "").slice(0, 10).toUpperCase();
      if (serverCode && postCode === serverCode) return true;
      if (shortId && postCode === shortId) return true;
      if (!dbReady && localFallbackCode && postCode === localFallbackCode.toUpperCase()) {
        return true;
      }
      return false;
    },
    [viewer, dbReady, localFallbackCode]
  );

  const isThoughtAuthor = useCallback(
    (th: ToughThought) => {
      const thCode = (th.authorVajraId || "").trim().toUpperCase();
      if (!thCode) return false;
      const serverCode = (viewer?.code || "").trim().toUpperCase();
      const shortId = (viewer?.id || "").slice(0, 10).toUpperCase();
      return Boolean((serverCode && thCode === serverCode) || (shortId && thCode === shortId));
    },
    [viewer]
  );

  const isPostLiked = useCallback(
    (post: ToughQuestionPost) => {
      if (dbReady && typeof post.viewer_liked === "boolean") return post.viewer_liked;
      return Boolean(localLikes[post.id]);
    },
    [dbReady, localLikes]
  );

  const insertLatexSnippet = (snippet: string) => {
    const el = composerBodyRef.current;
    if (!el) {
      setQuestionBody((prev) => (prev ? `${prev} ${snippet}` : snippet));
      return;
    }
    const start = el.selectionStart ?? questionBody.length;
    const end = el.selectionEnd ?? questionBody.length;
    const next = questionBody.slice(0, start) + snippet + questionBody.slice(end);
    setQuestionBody(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + snippet.length, start + snippet.length);
    });
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !questionBody.trim() || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/tough-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          authorName: viewer?.name || localDisplayName,
          subject,
          chapter: chapter.trim() || "Mixed Concept",
          title: title.trim(),
          questionBody: questionBody.trim(),
          initialThought: initialThought.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.post) {
        showToast("err", data.error || "Could not publish question.");
        return;
      }
      setPosts((prev) => [data.post, ...prev]);
      setTitle("");
      setChapter("");
      setQuestionBody("");
      setInitialThought("");
      setComposerTab("write");
      setShowComposer(false);
      showToast("ok", "Question published to NETWORK.");
    } catch {
      showToast("err", "Network error while publishing question.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleBookmark = (postId: string) => {
    setBookmarks((prev) => {
      const next = { ...prev, [postId]: !prev[postId] };
      if (!next[postId]) delete next[postId];
      try {
        localStorage.setItem(BOOKMARK_LOCAL_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const handleCopyShareLink = async (postId: string) => {
    try {
      const url = `${window.location.origin}/practice?post=${encodeURIComponent(postId)}`;
      await navigator.clipboard.writeText(url);
      setCopiedId(postId);
      showToast("ok", "Share link copied to clipboard.");
      window.setTimeout(() => setCopiedId((p) => (p === postId ? null : p)), 2000);
    } catch {
      showToast("err", "Could not copy link automatically.");
    }
  };

  const handleToggleLike = async (post: ToughQuestionPost) => {
    const key = `like:${post.id}`;
    if (busyKey === key) return;
    setBusyKey(key);
    const wasLiked = isPostLiked(post);

    setPosts((prev) =>
      prev.map((p) =>
        p.id === post.id
          ? {
              ...p,
              viewer_liked: !wasLiked,
              upvotes: Math.max(0, Number(p.upvotes || 0) + (wasLiked ? -1 : 1)),
            }
          : p
      )
    );
    if (!dbReady) {
      setLocalLikes((prev) => {
        const next = { ...prev, [post.id]: !wasLiked };
        try {
          localStorage.setItem(LIKED_LOCAL_KEY, JSON.stringify(next));
        } catch {}
        return next;
      });
    }

    try {
      const res = await fetch("/api/tough-questions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: post.id, action: "upvote" }),
      });
      const data = await res.json();
      if (res.ok && data.post) {
        setPosts((prev) => prev.map((p) => (p.id === post.id ? data.post : p)));
      } else {
        setPosts((prev) => prev.map((p) => (p.id === post.id ? post : p)));
        showToast("err", data.error || "Could not update upvote.");
      }
    } catch {
      setPosts((prev) => prev.map((p) => (p.id === post.id ? post : p)));
      showToast("err", "Network error updating upvote.");
    } finally {
      setBusyKey(null);
    }
  };

  const handleAddThought = async (postId: string) => {
    const text = (thoughtDrafts[postId] || "").trim();
    if (!text) return;
    const key = `reply:${postId}`;
    if (busyKey === key) return;
    setBusyKey(key);
    const kind: ThoughtKind = thoughtKinds[postId] || "solution";

    try {
      const res = await fetch("/api/tough-questions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: postId,
          action: "thought",
          text,
          kind,
          authorName: viewer?.name || localDisplayName,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.post) {
        showToast("err", data.error || "Could not post reply.");
        return;
      }
      setPosts((prev) => prev.map((p) => (p.id === postId ? data.post : p)));
      setThoughtDrafts((prev) => ({ ...prev, [postId]: "" }));
      setThoughtPreview((prev) => ({ ...prev, [postId]: false }));
      setExpandedThreads((prev) => ({ ...prev, [postId]: true }));
      showToast("ok", `${THOUGHT_KIND_META[kind].label} added.`);
    } catch {
      showToast("err", "Network error posting reply.");
    } finally {
      setBusyKey(null);
    }
  };

  const handleThoughtAction = async (
    postId: string,
    thoughtId: string,
    action: "upvote_thought" | "accept_thought" | "delete_thought"
  ) => {
    const key = `${action}:${postId}:${thoughtId}`;
    if (busyKey === key) return;
    setBusyKey(key);
    try {
      const res = await fetch("/api/tough-questions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: postId, thoughtId, action }),
      });
      const data = await res.json();
      if (!res.ok || !data.post) {
        showToast("err", data.error || "Action failed.");
        return;
      }
      setPosts((prev) => prev.map((p) => (p.id === postId ? data.post : p)));
      if (action === "accept_thought") {
        showToast("ok", data.post.is_solved ? "Marked as accepted solution." : "Accepted status removed.");
      } else if (action === "delete_thought") {
        showToast("ok", "Reply removed.");
      }
    } catch {
      showToast("err", "Network error performing action.");
    } finally {
      setBusyKey(null);
    }
  };

  const openEditModal = (post: ToughQuestionPost) => {
    setEditingPost(post);
    setEditSubject(post.subject);
    setEditChapter(post.chapter);
    setEditTitle(post.title);
    setEditBody(post.question_body);
    setEditInitialThought(post.initial_thought || "");
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPost || !editTitle.trim() || !editBody.trim() || savingEdit) return;
    setSavingEdit(true);
    try {
      const res = await fetch("/api/tough-questions", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingPost.id,
          action: "edit_post",
          subject: editSubject,
          chapter: editChapter.trim() || "Mixed Concept",
          title: editTitle.trim(),
          questionBody: editBody.trim(),
          initialThought: editInitialThought.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.post) {
        showToast("err", data.error || "Could not save edits.");
        return;
      }
      setPosts((prev) => prev.map((p) => (p.id === editingPost.id ? data.post : p)));
      setEditingPost(null);
      showToast("ok", "Question updated.");
    } catch {
      showToast("err", "Network error updating question.");
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDeletePost = async (postId: string) => {
    const key = `del:${postId}`;
    if (busyKey === key) return;
    setBusyKey(key);
    try {
      const res = await fetch(
        `/api/tough-questions?id=${encodeURIComponent(postId)}`,
        { method: "DELETE" }
      );
      const data = await res.json();
      if (!res.ok) {
        showToast("err", data.error || "Could not delete question.");
        return;
      }
      setPosts((prev) => prev.filter((p) => p.id !== postId));
      setConfirmDeleteId(null);
      showToast("ok", "Question deleted.");
    } catch {
      showToast("err", "Network error deleting question.");
    } finally {
      setBusyKey(null);
    }
  };

  // Community metrics & leaderboard
  const stats = useMemo(() => {
    let solved = 0;
    let totalThoughts = 0;
    for (const p of posts) {
      if (p.is_solved || (p.thoughts ?? []).some((t) => t.isAccepted)) solved++;
      totalThoughts += Array.isArray(p.thoughts) ? p.thoughts.length : 0;
    }
    const savedCount = posts.filter((p) => Boolean(bookmarks[p.id])).length;
    return { total: posts.length, solved, totalThoughts, savedCount };
  }, [posts, bookmarks]);

  const topContributors = useMemo(() => {
    const map = new Map<string, { name: string; code: string; score: number; accepted: number }>();
    const bump = (code: string, name: string, pts: number, acc = 0) => {
      const k = (code || name).toUpperCase();
      if (!k) return;
      const prev = map.get(k) ?? { name: name || "Student", code, score: 0, accepted: 0 };
      prev.score += pts;
      prev.accepted += acc;
      map.set(k, prev);
    };
    for (const p of posts) {
      bump(p.author_vajra_id, p.author_name, 2);
      for (const th of p.thoughts ?? []) {
        bump(th.authorVajraId, th.authorName, th.isAccepted ? 8 : 3, th.isAccepted ? 1 : 0);
      }
    }
    return Array.from(map.values())
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);
  }, [posts]);

  const visiblePosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = posts.filter((p) => {
      if (subjectFilter !== "All" && p.subject !== subjectFilter) return false;
      const solved = Boolean(p.is_solved || (p.thoughts ?? []).some((t) => t.isAccepted));
      if (statusFilter === "solved" && !solved) return false;
      if (statusFilter === "open" && solved) return false;
      if (statusFilter === "saved" && !bookmarks[p.id]) return false;
      if (statusFilter === "mine" && !isPostAuthor(p)) return false;
      if (q) {
        const matchThoughts = (p.thoughts ?? []).some((t) =>
          t.text.toLowerCase().includes(q)
        );
        if (
          !p.title.toLowerCase().includes(q) &&
          !p.question_body.toLowerCase().includes(q) &&
          !p.chapter.toLowerCase().includes(q) &&
          !p.author_name.toLowerCase().includes(q) &&
          !matchThoughts
        ) {
          return false;
        }
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (highlightedPostId) {
        if (a.id === highlightedPostId && b.id !== highlightedPostId) return -1;
        if (b.id === highlightedPostId && a.id !== highlightedPostId) return 1;
      }
      if (sortMode === "upvotes") {
        return Number(b.upvotes || 0) - Number(a.upvotes || 0);
      }
      if (sortMode === "discussed") {
        return (b.thoughts?.length || 0) - (a.thoughts?.length || 0);
      }
      if (sortMode === "unsolved") {
        const aSolved = a.is_solved ? 1 : 0;
        const bSolved = b.is_solved ? 1 : 0;
        if (aSolved !== bSolved) return aSolved - bSolved;
        return Number(b.upvotes || 0) - Number(a.upvotes || 0);
      }
      return Date.parse(b.created_at || "") - Date.parse(a.created_at || "");
    });
  }, [posts, subjectFilter, statusFilter, sortMode, searchQuery, bookmarks, isPostAuthor, highlightedPostId]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 space-y-6 pb-14">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="space-y-1.5">
          <Link
            href="/study-corner"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-cyan-400 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Corner
          </Link>
          <div className="flex items-center gap-2.5">
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              NETWORK
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-cyan-300">
              <Sparkles className="h-3 w-3" /> Community
            </span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400">
            Post tough problems in LaTeX, share hints or full derivations, and verify accepted solutions.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={fetchFeed}
            aria-label="Refresh feed"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-zinc-950 text-zinc-300 hover:border-white/30 hover:text-white transition"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin text-cyan-400" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => setShowComposer((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-black hover:bg-cyan-300 active:scale-95 transition"
          >
            <Plus className="h-4 w-4" />
            Ask Doubt
          </button>
        </div>
      </div>

      {/* Toast Banner */}
      {toast && (
        <div
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-xs font-medium ${
            toast.kind === "ok"
              ? "border-emerald-400/35 bg-emerald-500/10 text-emerald-200"
              : "border-rose-400/35 bg-rose-500/10 text-rose-200"
          }`}
        >
          <span className="inline-flex items-center gap-2">
            {toast.kind === "ok" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            {toast.text}
          </span>
          <button type="button" onClick={() => setToast(null)} className="opacity-70 hover:opacity-100">
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Stats + Top Contributors */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl border border-white/10 bg-zinc-950 p-3.5">
          <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Questions</p>
          <p className="mt-1 font-mono text-xl font-bold text-white">{stats.total}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-zinc-950 p-3.5">
          <p className="text-[10px] font-mono uppercase tracking-wider text-emerald-400">Solved</p>
          <p className="mt-1 font-mono text-xl font-bold text-emerald-300">{stats.solved}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-zinc-950 p-3.5">
          <p className="text-[10px] font-mono uppercase tracking-wider text-cyan-400">Replies</p>
          <p className="mt-1 font-mono text-xl font-bold text-cyan-300">{stats.totalThoughts}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-zinc-950 p-3.5">
          <p className="text-[10px] font-mono uppercase tracking-wider text-zinc-500">Saved</p>
          <p className="mt-1 font-mono text-xl font-bold text-white">{stats.savedCount}</p>
        </div>
      </div>

      {topContributors.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-black/90 px-4 py-2.5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-amber-300 mr-1">
            <Award className="h-3.5 w-3.5" /> Top Contributors
          </span>
          {topContributors.map((c, idx) => (
            <span
              key={c.code || c.name}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-950 px-2.5 py-1 text-[11px] text-zinc-200"
            >
              <span className="font-mono text-cyan-400">#{idx + 1}</span>
              <span className="font-medium truncate max-w-[130px]">{c.name}</span>
              <span className="font-mono text-zinc-500">{c.score} pts</span>
            </span>
          ))}
        </div>
      )}

      {/* Composer */}
      {showComposer && (
        <form
          onSubmit={handlePublish}
          className="rounded-2xl border border-cyan-400/35 bg-zinc-950 p-5 space-y-4 shadow-[0_0_32px_-12px_rgba(34,211,238,0.3)]"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h2 className="font-display text-base font-bold text-white">
              Post a Tough Question
            </h2>
            <button
              type="button"
              onClick={() => setShowComposer(false)}
              className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-zinc-400">Subject</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value as SubjectType)}
                className="w-full rounded-xl border border-white/10 bg-black px-3 py-2 text-xs sm:text-sm text-white focus:border-cyan-400/60 focus:outline-none"
              >
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Mathematics">Mathematics</option>
              </select>
            </div>
            <div className="sm:col-span-2 space-y-1">
              <label className="text-[11px] font-mono uppercase text-zinc-400">Chapter / Topic</label>
              <input
                type="text"
                value={chapter}
                onChange={(e) => setChapter(e.target.value)}
                placeholder="e.g. Rotational Motion, Thermodynamics, Definite Integrals"
                className="w-full rounded-xl border border-white/10 bg-black px-3 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:border-cyan-400/60 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-mono uppercase text-zinc-400">Short Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Summarize the key concept or snag in one line..."
              className="w-full rounded-xl border border-white/10 bg-black px-3 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:border-cyan-400/60 focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-[11px] font-mono uppercase text-zinc-400">
                Question Statement (Supports LaTeX)
              </label>
              <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-black p-0.5">
                <button
                  type="button"
                  onClick={() => setComposerTab("write")}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                    composerTab === "write" ? "bg-white text-black" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Write
                </button>
                <button
                  type="button"
                  onClick={() => setComposerTab("preview")}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition ${
                    composerTab === "preview" ? "bg-white text-black" : "text-zinc-400 hover:text-white"
                  }`}
                >
                  Preview
                </button>
              </div>
            </div>

            {composerTab === "write" ? (
              <>
                <div className="flex flex-wrap gap-1.5">
                  {LATEX_SNIPPETS.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => insertLatexSnippet(s.snippet)}
                      className="rounded-lg border border-white/10 bg-black px-2 py-1 font-mono text-[10px] text-cyan-300 hover:border-cyan-400/50 transition"
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
                <textarea
                  ref={composerBodyRef}
                  required
                  rows={4}
                  value={questionBody}
                  onChange={(e) => setQuestionBody(e.target.value)}
                  placeholder="Type the question clearly. Wrap equations in $...$ for inline LaTeX."
                  className="w-full rounded-xl border border-white/10 bg-black px-3 py-2.5 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:border-cyan-400/60 focus:outline-none"
                />
              </>
            ) : (
              <div className="min-h-[110px] rounded-xl border border-white/10 bg-black p-4 text-sm text-zinc-200">
                {questionBody.trim() ? (
                  <RichMathRenderer content={questionBody} />
                ) : (
                  <p className="text-zinc-500 italic">Nothing to preview yet.</p>
                )}
              </div>
            )}
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-mono uppercase text-zinc-400">
              Your Initial Approach / Where You Got Stuck (Optional)
            </label>
            <textarea
              rows={2}
              value={initialThought}
              onChange={(e) => setInitialThought(e.target.value)}
              placeholder="Share what you tried so others can give sharper hints..."
              className="w-full rounded-xl border border-white/10 bg-black px-3 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:border-cyan-400/60 focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={() => setShowComposer(false)}
              className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-300 hover:bg-white/10 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-2 text-xs font-semibold text-black hover:bg-cyan-300 disabled:opacity-50 transition"
            >
              <Send className="h-3.5 w-3.5" />
              {submitting ? "Publishing..." : "Publish Question"}
            </button>
          </div>
        </form>
      )}

      {/* Search, Filter & Sort Controls */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search titles, chapters, formulas, authors, or solutions..."
              className="w-full rounded-xl border border-white/10 bg-zinc-950 py-2 pl-9 pr-3 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400/60 focus:outline-none transition"
            />
          </div>
          <select
            value={sortMode}
            onChange={(e) => setSortMode(e.target.value as SortMode)}
            aria-label="Sort community questions"
            className="rounded-xl border border-white/10 bg-zinc-950 px-3 py-2 text-xs sm:text-sm text-zinc-200 focus:border-cyan-400/60 focus:outline-none"
          >
            <option value="newest">Sort: Newest</option>
            <option value="upvotes">Sort: Most Upvoted</option>
            <option value="discussed">Sort: Most Discussed</option>
            <option value="unsolved">Sort: Needs Solution</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-zinc-950 p-1">
            {(["All", "Physics", "Chemistry", "Mathematics"] as const).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSubjectFilter(sub)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                  subjectFilter === sub
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-zinc-950 p-1">
            {(
              [
                { id: "all", label: "All" },
                { id: "open", label: "Open" },
                { id: "solved", label: "Solved" },
                { id: "saved", label: "Saved" },
                { id: "mine", label: "My Posts" },
              ] as const
            ).map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStatusFilter(st.id)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                  statusFilter === st.id
                    ? "bg-cyan-400 text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Feed */}
      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-44 rounded-2xl border border-white/10 bg-zinc-950 animate-pulse"
            />
          ))}
        </div>
      ) : visiblePosts.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-zinc-950 p-10 text-center space-y-2">
          <p className="text-sm font-semibold text-zinc-200">
            No matching questions found.
          </p>
          <p className="text-xs text-zinc-500">
            Try clearing your filters or be the first to post a doubt.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {visiblePosts.map((post) => {
            const owner = isPostAuthor(post);
            const liked = isPostLiked(post);
            const saved = Boolean(bookmarks[post.id]);
            const solved = Boolean(
              post.is_solved || (post.thoughts ?? []).some((t) => t.isAccepted)
            );
            const thoughts = [...(Array.isArray(post.thoughts) ? post.thoughts : [])].sort(
              (a, b) => {
                if (a.isAccepted !== b.isAccepted) return a.isAccepted ? -1 : 1;
                return Number(b.upvotes || 0) - Number(a.upvotes || 0);
              }
            );
            const threadOpen = expandedThreads[post.id] ?? (thoughts.length > 0 && highlightedPostId === post.id);
            const approachOpen = Boolean(expandedApproaches[post.id]);
            const draftKind: ThoughtKind = thoughtKinds[post.id] || "solution";
            const draftText = thoughtDrafts[post.id] || "";
            const previewingReply = Boolean(thoughtPreview[post.id]);
            const isHighlighted = highlightedPostId === post.id;

            return (
              <article
                key={post.id}
                className={`rounded-2xl border bg-zinc-950 p-4 sm:p-5 space-y-4 transition ${
                  isHighlighted
                    ? "border-cyan-400/60 shadow-[0_0_28px_-10px_rgba(34,211,238,0.45)]"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                {/* Card Top Meta */}
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-[11px]">
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono font-semibold ${SUBJECT_STYLES[post.subject]}`}
                    >
                      {post.subject}
                    </span>
                    <span className="rounded-md border border-white/10 bg-black px-2 py-0.5 text-zinc-300">
                      {post.chapter}
                    </span>
                    {solved ? (
                      <span className="inline-flex items-center gap-1 rounded-md border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 font-mono font-semibold text-emerald-300">
                        <CheckCircle2 className="h-3 w-3" /> Solved
                      </span>
                    ) : (
                      <span className="rounded-md border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 font-mono text-amber-300">
                        Open
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-zinc-500">
                      <Clock className="h-3 w-3" />
                      {formatRelativeTime(post.created_at)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleToggleBookmark(post.id)}
                      aria-label={saved ? "Remove bookmark" : "Bookmark question"}
                      className={`flex h-7 w-7 items-center justify-center rounded-lg border transition ${
                        saved
                          ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-300"
                          : "border-white/10 text-zinc-400 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      <Bookmark className={`h-3.5 w-3.5 ${saved ? "fill-current" : ""}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopyShareLink(post.id)}
                      aria-label="Copy share link"
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:bg-white/10 hover:text-white transition"
                    >
                      {copiedId === post.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                      ) : (
                        <Share2 className="h-3.5 w-3.5" />
                      )}
                    </button>
                    {owner && (
                      <>
                        <button
                          type="button"
                          onClick={() => openEditModal(post)}
                          aria-label="Edit question"
                          className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:bg-white/10 hover:text-white transition"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        {confirmDeleteId === post.id ? (
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => handleDeletePost(post.id)}
                              disabled={busyKey === `del:${post.id}`}
                              className="rounded-lg border border-rose-500/50 bg-rose-500/20 px-2 py-1 text-[10px] font-semibold text-rose-200 hover:bg-rose-500/30 transition"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="rounded-lg border border-white/10 px-1.5 py-1 text-[10px] text-zinc-400 hover:text-white"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(post.id)}
                            aria-label="Delete question"
                            className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:border-rose-400/50 hover:text-rose-300 transition"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>

                {/* Title & Body */}
                <div className="space-y-2">
                  <h2 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-[11px] text-zinc-500">
                    Asked by <span className="font-semibold text-zinc-300">{post.author_name}</span>
                  </p>
                  <div className="rounded-xl border border-white/10 bg-black p-4 text-sm text-zinc-100">
                    <RichMathRenderer content={post.question_body} />
                  </div>
                </div>

                {/* Collapsible Initial Approach */}
                {post.initial_thought && (
                  <div className="rounded-xl border border-amber-400/25 bg-amber-500/[0.06]">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedApproaches((prev) => ({
                          ...prev,
                          [post.id]: !prev[post.id],
                        }))
                      }
                      className="flex w-full items-center justify-between px-3.5 py-2 text-xs font-semibold text-amber-300"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Lightbulb className="h-3.5 w-3.5" /> Author&apos;s Initial Approach
                      </span>
                      {approachOpen ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                    {approachOpen && (
                      <div className="border-t border-amber-400/15 px-3.5 py-2.5 text-xs text-zinc-200">
                        <RichMathRenderer content={post.initial_thought} />
                      </div>
                    )}
                  </div>
                )}

                {/* Action Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleLike(post)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                        liked
                          ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-200"
                          : "border-white/10 bg-black text-zinc-300 hover:border-white/30 hover:text-white"
                      }`}
                    >
                      <ThumbsUp className={`h-3.5 w-3.5 ${liked ? "fill-current" : ""}`} />
                      <span className="font-mono">{post.upvotes || 0}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedThreads((prev) => ({
                          ...prev,
                          [post.id]: !threadOpen,
                        }))
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-black px-3 py-1.5 text-xs font-semibold text-zinc-300 hover:border-white/30 hover:text-white transition"
                    >
                      <MessageSquare className="h-3.5 w-3.5 text-cyan-400" />
                      <span className="font-mono">{thoughts.length}</span>
                      <span>{thoughts.length === 1 ? "Reply" : "Replies"}</span>
                      {threadOpen ? (
                        <ChevronUp className="h-3 w-3 text-zinc-500" />
                      ) : (
                        <ChevronDown className="h-3 w-3 text-zinc-500" />
                      )}
                    </button>
                  </div>

                  {!threadOpen && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedThreads((prev) => ({ ...prev, [post.id]: true }))
                      }
                      className="text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition"
                    >
                      Write a solution or hint
                    </button>
                  )}
                </div>

                {/* Replies & Reply Composer */}
                {threadOpen && (
                  <div className="space-y-3 border-t border-white/10 pt-3">
                    {thoughts.length > 0 && (
                      <div className="space-y-2.5">
                        {thoughts.map((th) => {
                          const kindMeta = THOUGHT_KIND_META[th.kind || "comment"];
                          const canDel = owner || isThoughtAuthor(th);
                          return (
                            <div
                              key={th.id}
                              className={`rounded-xl border p-3.5 space-y-2 ${
                                th.isAccepted
                                  ? "border-emerald-400/45 bg-emerald-500/[0.06]"
                                  : "border-white/10 bg-black"
                              }`}
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="font-semibold text-white">{th.authorName}</span>
                                  <span className={`rounded border px-1.5 py-0.5 font-mono text-[10px] ${kindMeta.style}`}>
                                    {kindMeta.label}
                                  </span>
                                  {th.isAccepted && (
                                    <span className="inline-flex items-center gap-1 rounded border border-emerald-400/45 bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-200">
                                      <CheckCircle2 className="h-3 w-3" /> Accepted Solution
                                    </span>
                                  )}
                                  {th.createdAt && (
                                    <span className="text-zinc-500">{th.createdAt}</span>
                                  )}
                                </div>

                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleThoughtAction(post.id, th.id, "upvote_thought")
                                    }
                                    className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 font-mono text-[10px] transition ${
                                      th.viewerLiked
                                        ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-200"
                                        : "border-white/10 text-zinc-400 hover:text-white"
                                    }`}
                                  >
                                    <ThumbsUp className="h-2.5 w-2.5" />
                                    {th.upvotes || 0}
                                  </button>

                                  {owner && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleThoughtAction(post.id, th.id, "accept_thought")
                                      }
                                      className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[10px] font-semibold transition ${
                                        th.isAccepted
                                          ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                                          : "border-white/10 text-zinc-400 hover:border-emerald-400/50 hover:text-emerald-300"
                                      }`}
                                    >
                                      <CheckCircle2 className="h-2.5 w-2.5" />
                                      {th.isAccepted ? "Accepted" : "Accept"}
                                    </button>
                                  )}

                                  {canDel && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handleThoughtAction(post.id, th.id, "delete_thought")
                                      }
                                      aria-label="Delete reply"
                                      className="rounded-lg border border-white/10 p-1 text-zinc-500 hover:border-rose-400/50 hover:text-rose-300 transition"
                                    >
                                      <Trash2 className="h-2.5 w-2.5" />
                                    </button>
                                  )}
                                </div>
                              </div>

                              <div className="text-xs sm:text-sm text-zinc-200">
                                <RichMathRenderer content={th.text} />
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {/* Reply Box */}
                    <div className="rounded-xl border border-white/10 bg-black p-3 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1">
                          {(["solution", "hint", "comment"] as const).map((k) => (
                            <button
                              key={k}
                              type="button"
                              onClick={() =>
                                setThoughtKinds((prev) => ({ ...prev, [post.id]: k }))
                              }
                              className={`rounded-md border px-2 py-0.5 text-[10px] font-mono uppercase transition ${
                                draftKind === k
                                  ? THOUGHT_KIND_META[k].style
                                  : "border-white/10 text-zinc-500 hover:text-zinc-300"
                              }`}
                            >
                              {THOUGHT_KIND_META[k].label}
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setThoughtPreview((prev) => ({
                              ...prev,
                              [post.id]: !prev[post.id],
                            }))
                          }
                          className="text-[10px] font-semibold text-cyan-300 hover:text-cyan-200"
                        >
                          {previewingReply ? "Edit text" : "Preview LaTeX"}
                        </button>
                      </div>

                      {previewingReply ? (
                        <div className="min-h-[60px] rounded-lg border border-white/10 bg-zinc-950 p-3 text-xs sm:text-sm text-zinc-200">
                          {draftText.trim() ? (
                            <RichMathRenderer content={draftText} />
                          ) : (
                            <span className="italic text-zinc-500">Nothing to preview.</span>
                          )}
                        </div>
                      ) : (
                        <textarea
                          rows={2}
                          value={draftText}
                          onChange={(e) =>
                            setThoughtDrafts((prev) => ({
                              ...prev,
                              [post.id]: e.target.value,
                            }))
                          }
                          placeholder={`Share a ${draftKind} (LaTeX $...$ supported)...`}
                          className="w-full rounded-lg border border-white/10 bg-zinc-950 px-3 py-2 text-xs sm:text-sm text-white placeholder:text-zinc-600 focus:border-cyan-400/60 focus:outline-none"
                        />
                      )}

                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleAddThought(post.id)}
                          disabled={!draftText.trim() || busyKey === `reply:${post.id}`}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-black hover:bg-cyan-300 disabled:opacity-40 transition"
                        >
                          <Send className="h-3 w-3" />
                          Post {THOUGHT_KIND_META[draftKind].label}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Edit Question Modal */}
      {editingPost && (
        <div
          onClick={() => setEditingPost(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveEdit}
            className="w-full max-w-xl rounded-2xl border border-white/15 bg-zinc-950 p-5 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h3 className="font-display text-base font-bold text-white">Edit Question</h3>
              <button
                type="button"
                onClick={() => setEditingPost(null)}
                className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <select
                value={editSubject}
                onChange={(e) => setEditSubject(e.target.value as SubjectType)}
                className="rounded-xl border border-white/10 bg-black px-3 py-2 text-xs sm:text-sm text-white focus:border-cyan-400/60 focus:outline-none"
              >
                <option value="Physics">Physics</option>
                <option value="Chemistry">Chemistry</option>
                <option value="Mathematics">Mathematics</option>
              </select>
              <input
                type="text"
                value={editChapter}
                onChange={(e) => setEditChapter(e.target.value)}
                placeholder="Chapter"
                className="sm:col-span-2 rounded-xl border border-white/10 bg-black px-3 py-2 text-xs sm:text-sm text-white focus:border-cyan-400/60 focus:outline-none"
              />
            </div>

            <input
              type="text"
              required
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              placeholder="Question title"
              className="w-full rounded-xl border border-white/10 bg-black px-3 py-2 text-xs sm:text-sm text-white focus:border-cyan-400/60 focus:outline-none"
            />

            <textarea
              required
              rows={4}
              value={editBody}
              onChange={(e) => setEditBody(e.target.value)}
              placeholder="Question statement"
              className="w-full rounded-xl border border-white/10 bg-black px-3 py-2 text-xs sm:text-sm text-white focus:border-cyan-400/60 focus:outline-none"
            />

            <textarea
              rows={2}
              value={editInitialThought}
              onChange={(e) => setEditInitialThought(e.target.value)}
              placeholder="Initial approach (optional)"
              className="w-full rounded-xl border border-white/10 bg-black px-3 py-2 text-xs sm:text-sm text-white focus:border-cyan-400/60 focus:outline-none"
            />

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingPost(null)}
                className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-300 hover:bg-white/10 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="rounded-xl bg-white px-5 py-2 text-xs font-semibold text-black hover:bg-cyan-300 disabled:opacity-50 transition"
              >
                {savingEdit ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
// ===== [END SECTION] =====