"use client";

import React, { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  FlaskConical,
  Layers,
  Maximize2,
  Minimize2,
  Network,
  PenTool,
  Printer,
  Search,
  Shuffle,
  Sparkles,
  Target,
  Volume2,
  VolumeX,
  X,
  Zap,
} from "lucide-react";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { toSmartMath } from "@/lib/study-vault/mathFormat";
import { InteractiveLabs, type LabId } from "@/components/mastery/InteractiveLabs";
import { GlobalScratchpadDrawer } from "@/components/mastery/GlobalScratchpadDrawer";
import { isSoundEnabled, playVajraChime, setSoundEnabled } from "@/lib/vajra/soundEngine";

type MasteryTab = "dashboard" | "notes" | "shortnotes" | "flashcards" | "mindmap" | "labs" | "trends";

interface ChapterSummary {
  id: string;
  slug: string;
  name: string;
  subject_id: string;
  subject_slug: string;
  subject_name: string;
  class_level: string;
  weightage_percent: number;
}

interface TopicStat {
  id: string;
  slug: string;
  name: string;
  pyqCount: number;
}

interface FlashcardRow {
  id: string;
  card_order: number;
  heading: string;
  topic: string;
  front_content: string;
  back_content: string;
  formulas: string[] | null;
  key_points: string[] | null;
  common_trap: string | null;
  is_important: boolean;
  is_repeated: boolean;
}

interface MasteryApiData {
  chapters: ChapterSummary[];
  activeChapter: ChapterSummary;
  topics: TopicStat[];
  flashcards: FlashcardRow[];
  mindMap: { id: string; title: string; nodes: unknown; edges: unknown } | null;
  analytics: {
    totalPyqs: number;
    easy: number;
    medium: number;
    hard: number;
    mcq: number;
    numerical: number;
    yearlyTrend: Array<{ year: string; count: number }>;
  };
}

interface LocalProgress {
  masteredCards: Record<string, "review" | "good" | "mastered">;
  masteredChapters: string[];
  labsExplored: LabId[];
  xp: number;
  streak: number;
  unlockedBadges: string[];
}

const PROGRESS_KEY = "vajra_universal_mastery_v1";
const BADGES = [
  { id: "first_step", icon: "🧭", name: "First Mastery", desc: "Master your first concept card or chapter" },
  { id: "card_10", icon: "⚡", name: "Flashcard Sprinter", desc: "Master 10+ flashcards across VAJRA" },
  { id: "card_30", icon: "🔥", name: "Recall Champion", desc: "Master 30+ flashcards" },
  { id: "chap_3", icon: "📚", name: "Syllabus Climber", desc: "Mark 3+ chapters mastered" },
  { id: "chap_10", icon: "👑", name: "PCM Architect", desc: "Mark 10+ chapters mastered" },
  { id: "lab_1", icon: "🔬", name: "Lab Explorer", desc: "Try your first interactive PCM lab" },
  { id: "lab_all", icon: "🚀", name: "Simulation Master", desc: "Explore all 5 interactive PCM labs" },
  { id: "xp_500", icon: "💎", name: "500 XP Club", desc: "Reach 500 Mastery XP" },
];

function loadProgress(): LocalProgress {
  if (typeof window === "undefined") return { masteredCards: {}, masteredChapters: [], labsExplored: [], xp: 0, streak: 1, unlockedBadges: [] };
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return { masteredCards: {}, masteredChapters: [], labsExplored: [], xp: 0, streak: 1, unlockedBadges: [] };
    return { masteredCards: {}, masteredChapters: [], labsExplored: [], xp: 0, streak: 1, unlockedBadges: [], ...JSON.parse(raw) };
  } catch {
    return { masteredCards: {}, masteredChapters: [], labsExplored: [], xp: 0, streak: 1, unlockedBadges: [] };
  }
}

function MasteryHubInner() {
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("chapter") || "vector-algebra";

  const [data, setData] = useState<MasteryApiData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);
  const [subjectFilter, setSubjectFilter] = useState<string>("all");
  const [tab, setTab] = useState<MasteryTab>("dashboard");
  const [progress, setProgress] = useState<LocalProgress>(() => loadProgress());
  const [toast, setToast] = useState<{ title: string; sub: string } | null>(null);

  // Interactive tools state
  const [blurRecall, setBlurRecall] = useState(false);
  const [formulaQuery, setFormulaQuery] = useState("");
  const [formulaModalOpen, setFormulaModalOpen] = useState(false);
  const [scratchOpen, setScratchOpen] = useState(false);
  const [zenMode, setZenMode] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  // Flashcards state
  const [fcIndex, setFcIndex] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);
  const [fcOrder, setFcOrder] = useState<number[]>([]);

  // Mind Map state
  const [mmZoom, setMmZoom] = useState(1);
  const [mmSelectedIdx, setMmSelectedIdx] = useState(0);

  useEffect(() => {
    setSoundOn(isSoundEnabled());
  }, []);

  const fireToast = useCallback((title: string, sub: string) => {
    setToast({ title, sub });
    setTimeout(() => setToast(null), 3200);
  }, []);

  const saveProgress = useCallback((updater: (prev: LocalProgress) => LocalProgress) => {
    setProgress((prev) => {
      const next = updater(prev);
      const masteredCount = Object.values(next.masteredCards).filter((v) => v === "mastered").length;
      const rules: Record<string, boolean> = {
        first_step: masteredCount >= 1 || next.masteredChapters.length >= 1,
        card_10: masteredCount >= 10,
        card_30: masteredCount >= 30,
        chap_3: next.masteredChapters.length >= 3,
        chap_10: next.masteredChapters.length >= 10,
        lab_1: next.labsExplored.length >= 1,
        lab_all: next.labsExplored.length >= 5,
        xp_500: next.xp >= 500,
      };
      const badges = [...next.unlockedBadges];
      for (const b of BADGES) {
        if (rules[b.id] && !badges.includes(b.id)) {
          badges.push(b.id);
          playVajraChime("badge");
          fireToast("Badge Unlocked: " + b.name, b.desc);
        }
      }
      const finalState = { ...next, unlockedBadges: badges };
      try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(finalState)); } catch {}
      return finalState;
    });
  }, [fireToast]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/mastery?chapterSlug=${encodeURIComponent(selectedSlug)}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((json: MasteryApiData) => {
        if (!active || !json?.activeChapter) return;
        setData(json);
        setFcIndex(0);
        setFcFlipped(false);
        setFcOrder((json.flashcards || []).map((_, idx) => idx));
        setMmSelectedIdx(0);
      })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [selectedSlug]);

  // Keyboard shortcuts (F = Formula Modal, Z = Zen, Space/1/2/3 in Flashcards)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "f" || e.key === "F") { e.preventDefault(); setFormulaModalOpen((v) => !v); }
      else if (e.key === "z" || e.key === "Z") { e.preventDefault(); setZenMode((v) => !v); }
      else if (e.key === "Escape") { setFormulaModalOpen(false); setScratchOpen(false); }
      else if (tab === "flashcards" && e.code === "Space") { e.preventDefault(); setFcFlipped((v) => !v); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [tab]);

  const handleLabExplored = useCallback((labId: LabId) => {
    saveProgress((p) => {
      if (p.labsExplored.includes(labId)) return p;
      return { ...p, labsExplored: [...p.labsExplored, labId], xp: p.xp + 35 };
    });
  }, [saveProgress]);

  const visibleChapters = useMemo(() => {
    if (!data) return [];
    if (subjectFilter === "all") return data.chapters;
    return data.chapters.filter((c) => c.subject_slug === subjectFilter);
  }, [data, subjectFilter]);

  const activeChapter = data?.activeChapter;
  const flashcards = useMemo(() => data?.flashcards ?? [], [data]);
  const topics = useMemo(() => data?.topics ?? [], [data]);

  const chapterMasteredCards = useMemo(
    () => flashcards.filter((f) => progress.masteredCards[f.id] === "mastered").length,
    [flashcards, progress.masteredCards]
  );
  const isChapterMastered = activeChapter ? progress.masteredChapters.includes(activeChapter.id) : false;
  const chapterMasteryPct = useMemo(() => {
    const cardRatio = flashcards.length > 0 ? chapterMasteredCards / flashcards.length : 0;
    const chapScore = isChapterMastered ? 35 : 0;
    const labScore = Math.min(15, progress.labsExplored.length * 5);
    return Math.min(100, Math.round(chapScore + cardRatio * 50 + labScore));
  }, [flashcards.length, chapterMasteredCards, isChapterMastered, progress.labsExplored.length]);

  const rankLabel =
    progress.xp >= 1200 ? "JEE Grandmaster" :
    progress.xp >= 700 ? "Vajra Commander" :
    progress.xp >= 350 ? "Formula Tactician" :
    progress.xp >= 120 ? "Concept Explorer" : "Scalar Novice";

  const allFormulas = useMemo(() => {
    const q = formulaQuery.trim().toLowerCase();
    return flashcards
      .map((f) => ({
        id: f.id,
        heading: f.heading || f.topic,
        topic: f.topic,
        formulas: (f.formulas || []).filter((fm) => !q || fm.toLowerCase().includes(q) || (f.heading || "").toLowerCase().includes(q) || (f.topic || "").toLowerCase().includes(q)),
        trap: f.common_trap,
      }))
      .filter((g) => g.formulas.length > 0);
  }, [flashcards, formulaQuery]);

  const mindMapNodes = useMemo(() => {
    const sourceList = topics.length > 0
      ? topics.map((t) => ({ label: t.name, sub: `${t.pyqCount} PYQs`, id: t.id }))
      : flashcards.slice(0, 10).map((f) => ({ label: f.heading || f.topic, sub: f.topic, id: f.id }));
    const limited = sourceList.slice(0, 10);
    return limited.map((item, idx) => {
      const ang = (idx / Math.max(1, limited.length)) * Math.PI * 2 - Math.PI / 2;
      return {
        ...item,
        x: Math.round(350 + 230 * Math.cos(ang)),
        y: Math.round(230 + 165 * Math.sin(ang)),
      };
    });
  }, [topics, flashcards]);

  const toggleChapterMastered = () => {
    if (!activeChapter) return;
    saveProgress((p) => {
      const exists = p.masteredChapters.includes(activeChapter.id);
      if (!exists) {
        playVajraChime("levelup");
        fireToast("Chapter Mastered!", `${activeChapter.name} (+50 XP)`);
        return { ...p, masteredChapters: [...p.masteredChapters, activeChapter.id], xp: p.xp + 50 };
      }
      return { ...p, masteredChapters: p.masteredChapters.filter((id) => id !== activeChapter.id) };
    });
  };

  const rateCard = (cardId: string, rating: "review" | "good" | "mastered") => {
    saveProgress((p) => {
      const prev = p.masteredCards[cardId];
      const addXp = rating === "mastered" && prev !== "mastered" ? 15 : 0;
      if (rating === "mastered") playVajraChime("correct");
      else playVajraChime("click");
      return { ...p, masteredCards: { ...p.masteredCards, [cardId]: rating }, xp: p.xp + addXp };
    });
    setFcFlipped(false);
    if (fcOrder.length > 0) setFcIndex((i) => (i + 1) % fcOrder.length);
  };

  const activeFc = flashcards[fcOrder[fcIndex] ?? 0];
  const pyqHref = activeChapter ? `/pyq/jee-main/${activeChapter.subject_slug}/${activeChapter.slug}` : "/pyq/jee-main";
  const dashOffset = 283 - (283 * chapterMasteryPct) / 100;

  const TABS: Array<{ id: MasteryTab; label: string; icon: React.ReactNode }> = [
    { id: "dashboard", label: "Dashboard & Badges", icon: <Sparkles className="h-4 w-4" /> },
    { id: "notes", label: `Deep Notes (${flashcards.length})`, icon: <BookOpen className="h-4 w-4" /> },
    { id: "shortnotes", label: "Short Notes", icon: <Zap className="h-4 w-4" /> },
    { id: "flashcards", label: `Flashcards (${flashcards.length})`, icon: <Layers className="h-4 w-4" /> },
    { id: "mindmap", label: "Mind Map", icon: <Network className="h-4 w-4" /> },
    { id: "labs", label: "Interactive Labs (9)", icon: <FlaskConical className="h-4 w-4" /> },
    { id: "trends", label: "Trends & Analytics", icon: <BarChart3 className="h-4 w-4" /> },
  ];

  return (
    <div className={`mx-auto ${zenMode ? "max-w-5xl" : "max-w-7xl"} space-y-5 pb-12 vajra-page-enter`}>
      {/* Top Mastery Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800/90 bg-[#0b1122]/90 px-4 py-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <Link href="/study-corner" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-sky-300">
            <ArrowLeft className="h-4 w-4" /> Study Corner
          </Link>
          <span className="text-slate-600">/</span>
          <span className="rounded-full border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-bold text-sky-300">
            VAJRA 87-Chapter Mastery Engine
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button type="button" onClick={() => setFormulaModalOpen(true)} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#070b17] px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-sky-400/50">
            <span>∑</span> Formulas
          </button>
          <button type="button" onClick={() => { setTab("shortnotes"); setBlurRecall(false); setTimeout(() => window.print(), 250); }} className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20">
            <Printer className="h-3.5 w-3.5" /> 1-Page Cheat Sheet
          </button>
          <button type="button" onClick={() => setScratchOpen(true)} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#070b17] px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-sky-400/50">
            <PenTool className="h-3.5 w-3.5 text-sky-400" /> Scratchpad
          </button>
          <button type="button" onClick={() => setZenMode((v) => !v)} className={`inline-flex items-center gap-1 rounded-xl border px-3 py-1.5 text-xs font-semibold ${zenMode ? "border-sky-400 bg-sky-500 text-slate-950" : "border-slate-800 bg-[#070b17] text-slate-200"}`}>
            {zenMode ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />} Zen
          </button>
          <button
            type="button"
            onClick={() => { const n = !soundOn; setSoundOn(n); setSoundEnabled(n); if (n) playVajraChime("click"); }}
            className="rounded-xl border border-slate-800 bg-[#070b17] p-1.5 text-slate-200 hover:border-sky-400/50"
            title="Toggle Sound FX"
          >
            {soundOn ? <Volume2 className="h-4 w-4 text-emerald-400" /> : <VolumeX className="h-4 w-4 text-slate-500" />}
          </button>
        </div>
      </div>

      {/* Universal Chapter Switcher Bar */}
      {!zenMode && data && (
        <div className="flex flex-col gap-3 rounded-2xl border border-slate-800/90 bg-[#0b1122]/90 p-4 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {["all", "physics", "chemistry", "mathematics"].map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => { setSubjectFilter(sub); playVajraChime("click"); }}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold capitalize transition ${
                  subjectFilter === sub ? "bg-sky-500 text-slate-950" : "border border-slate-800 bg-[#070b17] text-slate-300 hover:text-white"
                }`}
              >
                {sub === "all" ? "All PCM (87)" : sub}
              </button>
            ))}
          </div>

          <div className="flex flex-1 md:max-w-md items-center gap-2">
            <select
              value={activeChapter?.slug || ""}
              onChange={(e) => { setSelectedSlug(e.target.value); playVajraChime("click"); }}
              className="w-full rounded-xl border border-slate-700/80 bg-[#070b17] px-3.5 py-2 text-xs font-semibold text-slate-100 outline-none focus:border-sky-400"
            >
              {visibleChapters.map((c) => (
                <option key={c.id} value={c.slug}>
                  [{c.subject_name.slice(0, 4)}] {c.name} ({c.class_level})
                </option>
              ))}
            </select>
            <Link
              href={pyqHref}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-3.5 py-2 text-xs font-bold text-white shadow-md hover:brightness-110"
            >
              <Target className="h-3.5 w-3.5" /> PYQ Arena
            </Link>
          </div>
        </div>
      )}

      {/* Main Workspace Grid */}
      <div className={`grid grid-cols-1 gap-5 ${zenMode ? "" : "lg:grid-cols-[240px_1fr]"}`}>
        {/* Left Mastery Sidebar */}
        {!zenMode && (
          <aside className="space-y-4">
            <div className="rounded-2xl border border-slate-800/90 bg-[#0b1122]/90 p-4 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-sky-300">{rankLabel}</span>
                <span className="font-mono font-bold text-white">{chapterMasteryPct}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div className="h-full rounded-full bg-gradient-to-r from-sky-400 to-indigo-500 transition-all duration-500" style={{ width: `${chapterMasteryPct}%` }} />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>{progress.xp} XP</span>
                <span className="inline-flex items-center gap-1 text-amber-300"><Flame className="h-3 w-3" /> {progress.unlockedBadges.length}/{BADGES.length}</span>
              </div>
            </div>

            <nav className="rounded-2xl border border-slate-800/90 bg-[#0b1122]/90 p-2 space-y-1">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => { setTab(t.id); playVajraChime("click"); }}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition ${
                    tab === t.id
                      ? "bg-sky-500/15 text-sky-300 border border-sky-400/30"
                      : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
                  }`}
                >
                  {t.icon}
                  <span className="truncate">{t.label}</span>
                </button>
              ))}
            </nav>
          </aside>
        )}

        {/* Active Tab Viewport */}
        <section className="min-w-0">
          {loading || !data || !activeChapter ? (
            <div className="space-y-4">
              <div className="h-40 animate-pulse rounded-2xl border border-slate-800 bg-[#0b1122]" />
              <div className="h-64 animate-pulse rounded-2xl border border-slate-800 bg-[#0b1122]" />
            </div>
          ) : (
            <>
              {/* TAB 1: DASHBOARD & BADGES */}
              {tab === "dashboard" && (
                <div className="space-y-5 vajra-page-enter">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6 rounded-2xl border border-slate-800/90 bg-[#0b1122]/90 p-6">
                    <div className="flex items-center gap-5">
                      <div className="relative h-24 w-24 shrink-0">
                        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
                          <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(148,163,184,0.18)" strokeWidth="8" />
                          <circle cx="50" cy="50" r="45" fill="none" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" strokeDasharray="283" strokeDashoffset={dashOffset} />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="font-mono text-xl font-bold text-white">{chapterMasteryPct}%</span>
                          <span className="text-[9px] uppercase text-slate-400">Mastery</span>
                        </div>
                      </div>
                      <div>
                        <div className="mb-1 inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-2.5 py-0.5 text-[11px] font-bold text-sky-300">
                          {activeChapter.subject_name} · {activeChapter.class_level} · ~{activeChapter.weightage_percent}% Weight
                        </div>
                        <h1 className="text-xl sm:text-2xl font-bold text-white">{activeChapter.name}</h1>
                        <p className="mt-1 text-xs text-slate-400">Synced with {flashcards.length} concept cards, {topics.length} subtopics, interactive mind map, 9 labs &amp; {data.analytics.totalPyqs} live PYQs.</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 shrink-0">
                      <button type="button" onClick={toggleChapterMastered} className={`rounded-xl px-4 py-2 text-xs font-bold transition ${isChapterMastered ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/40" : "bg-sky-500 text-slate-950"}`}>
                        {isChapterMastered ? "✓ Chapter Mastered" : "Mark Mastered (+50 XP)"}
                      </button>
                      <button type="button" onClick={() => setTab("notes")} className="rounded-xl border border-slate-700 bg-[#070b17] px-4 py-2 text-xs font-semibold text-slate-200 hover:border-sky-400/50">
                        Study Notes
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    <div className="rounded-xl border border-slate-800 bg-[#0b1122] p-4"><div className="text-xs text-slate-400">Total Mastery XP</div><div className="mt-1 font-mono text-xl font-bold text-sky-300">{progress.xp}</div></div>
                    <div className="rounded-xl border border-slate-800 bg-[#0b1122] p-4"><div className="text-xs text-slate-400">Cards Mastered</div><div className="mt-1 font-mono text-xl font-bold text-white">{chapterMasteredCards}/{flashcards.length}</div></div>
                    <div className="rounded-xl border border-slate-800 bg-[#0b1122] p-4"><div className="text-xs text-slate-400">Live Chapter PYQs</div><div className="mt-1 font-mono text-xl font-bold text-emerald-300">{data.analytics.totalPyqs}</div></div>
                    <div className="rounded-xl border border-slate-800 bg-[#0b1122] p-4"><div className="text-xs text-slate-400">Labs Explored</div><div className="mt-1 font-mono text-xl font-bold text-amber-300">{progress.labsExplored.length}/9</div></div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-5">
                      <h2 className="mb-3 text-sm font-bold text-white">Chapter Subtopics ({topics.length})</h2>
                      <div className="space-y-2.5">
                        {topics.length === 0 ? (
                          <p className="text-xs text-slate-400">Open Deep Notes or Flashcards to study this chapter.</p>
                        ) : topics.map((t) => (
                          <div key={t.id} className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#070b17] px-3.5 py-2.5 text-xs">
                            <span className="font-semibold text-slate-200 truncate">{t.name}</span>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="rounded-md bg-sky-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-300">{t.pyqCount} PYQs</span>
                              <Link href={pyqHref} className="text-sky-400 hover:underline">Practice →</Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-5">
                      <h2 className="mb-3 flex items-center gap-2 text-sm font-bold text-white"><Award className="h-4 w-4 text-amber-400" /> Earnable Mastery Badges ({progress.unlockedBadges.length}/{BADGES.length})</h2>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {BADGES.map((b) => {
                          const unlocked = progress.unlockedBadges.includes(b.id);
                          return (
                            <div key={b.id} className={`flex items-center gap-2.5 rounded-xl border p-3 ${unlocked ? "border-amber-400/40 bg-amber-500/10" : "border-slate-800 bg-[#070b17] opacity-50"}`}>
                              <span className="text-lg">{b.icon}</span>
                              <div className="min-w-0">
                                <div className="truncate text-xs font-bold text-white">{b.name}</div>
                                <div className="text-[10.5px] text-slate-400 leading-tight">{b.desc}</div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: DEEP CONCEPT NOTES */}
              {tab === "notes" && (
                <div className="space-y-4 vajra-page-enter">
                  {flashcards.length === 0 ? (
                    <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-8 text-center text-sm text-slate-400">No structured notes yet for this chapter.</div>
                  ) : flashcards.map((card, i) => (
                    <article key={card.id} className="rounded-2xl border border-slate-800/90 bg-[#0b1122]/90 p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2.5">
                        <div>
                          <span className="text-[11px] font-bold uppercase text-sky-400">Concept {i + 1} · {card.topic}</span>
                          <h3 className="text-base font-bold text-white">{card.heading || card.topic}</h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => rateCard(card.id, progress.masteredCards[card.id] === "mastered" ? "good" : "mastered")}
                          className={`inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold ${
                            progress.masteredCards[card.id] === "mastered" ? "bg-emerald-500/20 text-emerald-300" : "bg-slate-800 text-slate-200 hover:bg-sky-500 hover:text-slate-950"
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" /> {progress.masteredCards[card.id] === "mastered" ? "Mastered" : "Mark Mastered"}
                        </button>
                      </div>
                      <div className="text-sm text-slate-200 leading-relaxed"><KaTeXRenderer text={toSmartMath(card.front_content, false)} /></div>
                      <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3.5 text-sm text-slate-200"><KaTeXRenderer text={toSmartMath(card.back_content, false)} /></div>
                      {card.key_points && card.key_points.length > 0 && (
                        <ul className="list-disc pl-5 space-y-1 text-xs text-slate-300">
                          {card.key_points.map((kp, idx) => <li key={idx}><KaTeXRenderer text={toSmartMath(kp, false)} /></li>)}
                        </ul>
                      )}
                      {card.common_trap && (
                        <div className="flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200">
                          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400 mt-0.5" />
                          <div><strong>JEE Trap Alert: </strong><KaTeXRenderer text={toSmartMath(card.common_trap, false)} /></div>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              )}

              {/* TAB 3: SHORT NOTES (ACTIVE RECALL BLUR + PRINT) */}
              {tab === "shortnotes" && (
                <div className={`space-y-4 vajra-page-enter ${blurRecall ? "vajra-blur-recall" : ""}`}>
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#0b1122] p-4">
                    <div className="relative flex-1 min-w-[200px]">
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input type="text" value={formulaQuery} onChange={(e) => setFormulaQuery(e.target.value)} placeholder="Search formulas in this chapter..." className="w-full rounded-xl border border-slate-800 bg-[#070b17] py-2 pl-9 pr-3 text-xs text-slate-100 outline-none focus:border-sky-400" />
                    </div>
                    <div className="flex items-center gap-2">
                      <button type="button" onClick={() => setBlurRecall((v) => !v)} className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold ${blurRecall ? "bg-sky-500 text-slate-950" : "border border-slate-700 bg-[#070b17] text-slate-200"}`}>
                        {blurRecall ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />} Active Recall Blur
                      </button>
                      <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#070b17] px-3.5 py-2 text-xs font-semibold text-slate-200">
                        <Printer className="h-3.5 w-3.5" /> Print
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {allFormulas.length === 0 ? (
                      <div className="col-span-2 rounded-2xl border border-slate-800 bg-[#0b1122] p-8 text-center text-xs text-slate-400">No formula entries match your search.</div>
                    ) : allFormulas.map((grp) => (
                      <div key={grp.id} className="rounded-2xl border border-slate-800 bg-[#0b1122] p-4 space-y-2.5">
                        <span className="inline-block rounded-lg bg-sky-500/15 px-2.5 py-0.5 text-xs font-bold text-sky-300">{grp.heading}</span>
                        <div className="space-y-2 text-xs">
                          {grp.formulas.map((fm, idx) => (
                            <div key={idx} onClick={(e) => e.currentTarget.classList.toggle("revealed")} className="vajra-recall-target rounded-xl border border-slate-800 bg-[#070b17] p-2.5 text-slate-100">
                              <KaTeXRenderer text={fm} />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: 3D FLIP FLASHCARDS */}
              {tab === "flashcards" && (
                <div className="mx-auto max-w-2xl space-y-4 vajra-page-enter">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Card {flashcards.length ? fcIndex + 1 : 0} of {flashcards.length} · {chapterMasteredCards} Mastered</span>
                    <button
                      type="button"
                      onClick={() => { setFcOrder((prev) => [...prev].sort(() => Math.random() - 0.5)); setFcIndex(0); setFcFlipped(false); playVajraChime("click"); }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0b1122] px-3 py-1.5 font-semibold text-slate-200 hover:border-sky-400/50"
                    >
                      <Shuffle className="h-3.5 w-3.5" /> Shuffle
                    </button>
                  </div>
                  {activeFc ? (
                    <>
                      <div className="vajra-perspective cursor-pointer" onClick={() => setFcFlipped((v) => !v)}>
                        <div className={`vajra-flip-inner min-h-[290px] ${fcFlipped ? "is-flipped" : ""}`}>
                          <div className="vajra-flip-face absolute inset-0 flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b1122] p-6 shadow-xl">
                            <div className="flex items-center justify-between text-xs">
                              <span className="rounded-lg bg-sky-500/15 px-2.5 py-0.5 font-bold text-sky-300">{activeFc.topic}</span>
                              <span className="text-slate-400">Click or Space to Flip</span>
                            </div>
                            <div className="my-4 text-center text-base font-semibold text-white">
                              <KaTeXRenderer text={activeFc.front_content} />
                            </div>
                            <div className="text-center text-[11px] text-slate-400">{activeFc.heading}</div>
                          </div>
                          <div className="vajra-flip-face vajra-flip-back absolute inset-0 flex flex-col justify-between rounded-2xl border border-sky-400/50 bg-[#0d162e] p-6 shadow-xl">
                            <div className="flex items-center justify-between text-xs">
                              <span className="rounded-lg bg-emerald-500/20 px-2.5 py-0.5 font-bold text-emerald-300">Verified Answer</span>
                              <span className="uppercase text-slate-400">{progress.masteredCards[activeFc.id] || "new"}</span>
                            </div>
                            <div className="my-4 overflow-y-auto text-sm text-slate-100">
                              <KaTeXRenderer text={activeFc.back_content} />
                            </div>
                            <div className="text-center text-[11px] text-slate-400">Rate confidence below to earn XP</div>
                          </div>
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-2.5">
                        <button type="button" onClick={() => rateCard(activeFc.id, "review")} className="rounded-xl bg-rose-500/15 border border-rose-400/30 py-2.5 text-xs font-bold text-rose-300 hover:bg-rose-500/25">1 · Hard</button>
                        <button type="button" onClick={() => rateCard(activeFc.id, "good")} className="rounded-xl bg-amber-500/15 border border-amber-400/30 py-2.5 text-xs font-bold text-amber-300 hover:bg-amber-500/25">2 · Good</button>
                        <button type="button" onClick={() => rateCard(activeFc.id, "mastered")} className="rounded-xl bg-emerald-500/15 border border-emerald-400/30 py-2.5 text-xs font-bold text-emerald-300 hover:bg-emerald-500/25">3 · Mastered (+15 XP)</button>
                      </div>
                    </>
                  ) : (
                    <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-8 text-center text-xs text-slate-400">No flashcards available for this chapter yet.</div>
                  )}
                </div>
              )}

              {/* TAB 5: INTERACTIVE MIND MAP */}
              {tab === "mindmap" && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 vajra-page-enter">
                  <div className="lg:col-span-2 rounded-2xl border border-slate-800 bg-[#0b1122] overflow-hidden">
                    <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5 text-xs">
                      <span className="text-slate-400">Click any topic node to inspect formulas &amp; PYQs</span>
                      <div className="flex gap-1.5">
                        <button type="button" onClick={() => setMmZoom((z) => Math.min(1.5, +(z + 0.15).toFixed(2)))} className="rounded-lg bg-slate-800 px-2.5 py-1 font-bold text-slate-200">+</button>
                        <button type="button" onClick={() => setMmZoom((z) => Math.max(0.7, +(z - 0.15).toFixed(2)))} className="rounded-lg bg-slate-800 px-2.5 py-1 font-bold text-slate-200">−</button>
                        <button type="button" onClick={() => setMmZoom(1)} className="rounded-lg bg-slate-800 px-2.5 py-1 text-slate-200">Reset</button>
                      </div>
                    </div>
                    <div className="h-[430px] overflow-hidden bg-[#070b17]">
                      <svg viewBox="0 0 700 460" className="h-full w-full">
                        <g transform={`translate(${350 * (1 - mmZoom)}, ${230 * (1 - mmZoom)}) scale(${mmZoom})`}>
                          {mindMapNodes.map((n, idx) => (
                            <line key={n.id} x1={350} y1={230} x2={n.x} y2={n.y} stroke={idx === mmSelectedIdx ? "#38bdf8" : "#475569"} strokeWidth={idx === mmSelectedIdx ? 2.8 : 1.4} />
                          ))}
                          <rect x={265} y={204} width={170} height={52} rx={14} fill="#0284c7" />
                          <text x={350} y={234} textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="700">{activeChapter.name.slice(0, 22)}</text>
                          {mindMapNodes.map((n, idx) => (
                            <g key={n.id} onClick={() => { setMmSelectedIdx(idx); playVajraChime("click"); }} style={{ cursor: "pointer" }}>
                              <rect x={n.x - 68} y={n.y - 20} width={136} height={40} rx={10} fill={idx === mmSelectedIdx ? "#0c2544" : "#0f172a"} stroke={idx === mmSelectedIdx ? "#38bdf8" : "#334155"} strokeWidth={idx === mmSelectedIdx ? 2.2 : 1.2} />
                              <text x={n.x} y={n.y - 1} textAnchor="middle" fill="#f1f5f9" fontSize="10" fontWeight="600">{n.label.slice(0, 20)}</text>
                              <text x={n.x} y={n.y + 12} textAnchor="middle" fill="#94a3b8" fontSize="9">{n.sub}</text>
                            </g>
                          ))}
                        </g>
                      </svg>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-5 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <span className="rounded-lg bg-sky-500/15 px-2.5 py-0.5 text-xs font-bold text-sky-300">Selected Topic</span>
                      <h3 className="text-base font-bold text-white">{mindMapNodes[mmSelectedIdx]?.label || activeChapter.name}</h3>
                      <p className="text-xs text-slate-400">{mindMapNodes[mmSelectedIdx]?.sub || "Chapter Hub"} · Jump straight into concept notes or live JEE PYQs.</p>
                    </div>
                    <div className="space-y-2 border-t border-slate-800 pt-3">
                      <button type="button" onClick={() => setTab("notes")} className="w-full rounded-xl bg-sky-500 py-2.5 text-xs font-bold text-slate-950">Open Deep Notes</button>
                      <Link href={pyqHref} className="block w-full rounded-xl border border-slate-700 bg-[#070b17] py-2.5 text-center text-xs font-semibold text-slate-200 hover:border-sky-400/50">Practice Chapter PYQs</Link>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 6: 5 INTERACTIVE PCM LABS */}
              {tab === "labs" && (
                <InteractiveLabs defaultSubject={activeChapter.subject_name} onLabExplored={handleLabExplored} />
              )}

              {/* TAB 7: LIVE PYQ TRENDS & ANALYTICS */}
              {tab === "trends" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 vajra-page-enter">
                  <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-5">
                    <h3 className="text-sm font-bold text-white">Year-Wise Uploaded PYQs ({activeChapter.name})</h3>
                    <p className="text-xs text-slate-400 mb-4">Updates automatically as you upload more PDFs from VAJRA Studio</p>
                    {data.analytics.yearlyTrend.length === 0 ? (
                      <p className="text-xs text-slate-400 py-6 text-center">No PYQs uploaded for this chapter yet.</p>
                    ) : (
                      <div className="flex items-end gap-3 h-44 pt-4">
                        {data.analytics.yearlyTrend.map((yt) => {
                          const maxC = Math.max(1, ...data.analytics.yearlyTrend.map((x) => x.count));
                          const hPct = Math.max(14, Math.round((yt.count / maxC) * 100));
                          return (
                            <div key={yt.year} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                              <span className="font-mono text-xs font-bold text-sky-300">{yt.count}</span>
                              <div className="w-full max-w-[44px] rounded-t-lg bg-gradient-to-t from-indigo-600 to-sky-400" style={{ height: `${hPct}%` }} />
                              <span className="text-[11px] text-slate-400">{yt.year}</span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-[#0b1122] p-5 space-y-4">
                    <h3 className="text-sm font-bold text-white">Difficulty &amp; Question Type Split</h3>
                    <div className="grid grid-cols-3 gap-2.5 text-center">
                      <div className="rounded-xl bg-emerald-500/15 border border-emerald-500/30 p-3"><div className="text-[11px] text-emerald-300">Easy</div><div className="font-mono text-xl font-bold text-white">{data.analytics.easy}</div></div>
                      <div className="rounded-xl bg-amber-500/15 border border-amber-500/30 p-3"><div className="text-[11px] text-amber-300">Medium</div><div className="font-mono text-xl font-bold text-white">{data.analytics.medium}</div></div>
                      <div className="rounded-xl bg-rose-500/15 border border-rose-500/30 p-3"><div className="text-[11px] text-rose-300">Hard</div><div className="font-mono text-xl font-bold text-white">{data.analytics.hard}</div></div>
                    </div>
                    <div className="rounded-xl border border-slate-800 bg-[#070b17] p-3.5 text-xs flex items-center justify-between">
                      <span className="text-slate-300">Format Breakdown</span>
                      <span className="font-mono font-bold text-sky-300">{data.analytics.mcq} MCQs · {data.analytics.numerical} Numericals</span>
                    </div>
                    <Link href={pyqHref} className="block w-full rounded-xl bg-sky-500 py-2.5 text-center text-xs font-bold text-slate-950">Launch Live Chapter PYQ Practice →</Link>
                  </div>
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {/* Quick Formula Sheet Modal (F) */}
      {formulaModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" onClick={() => setFormulaModalOpen(false)}>
          <div className="max-h-[84vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-800 bg-[#0b1122] flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3.5">
              <h3 className="text-sm font-bold text-white">Quick Formula Sheet · {activeChapter?.name}</h3>
              <button type="button" onClick={() => setFormulaModalOpen(false)} className="rounded-lg bg-slate-800 p-1.5 text-slate-300 hover:text-white"><X className="h-4 w-4" /></button>
            </div>
            <div className="overflow-y-auto p-5 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {allFormulas.map((g) => (
                <div key={g.id} className="rounded-xl border border-slate-800 bg-[#070b17] p-3 space-y-1.5">
                  <div className="font-bold text-sky-300">{g.heading}</div>
                  {g.formulas.map((fm, idx) => <div key={idx} className="text-slate-200"><KaTeXRenderer text={fm} /></div>)}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Slide-out Scratchpad Drawer */}
      <GlobalScratchpadDrawer open={scratchOpen} onClose={() => setScratchOpen(false)} />

      {/* Badge / XP Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-amber-400/40 bg-[#0b1122] px-4 py-3 shadow-2xl virtus-pop-in">
          <div className="text-xs font-bold text-amber-300">{toast.title}</div>
          <div className="text-[11px] text-slate-300">{toast.sub}</div>
        </div>
      )}
    </div>
  );
}

export default function MasteryHubPage() {
  return (
    <Suspense fallback={<div className="p-8 text-xs text-slate-400">Loading VAJRA Mastery Hub...</div>}>
      <MasteryHubInner />
    </Suspense>
  );
}
