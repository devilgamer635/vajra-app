"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Compass,
  Maximize2,
  Network,
  RotateCcw,
  Search,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import {
  fetchAllChapters,
  fetchAllMindMaps,
  fetchAllShortNoteTopics,
  loadGlobalProgress,
  saveChapterProgress,
  triggerCelebration,
} from "@/lib/study-vault/client";
import { KaTeXRenderer } from "@/components/ui/KaTeXRenderer";
import { toSmartMath } from "@/lib/study-vault/mathFormat";
import type {
  MindMapNode,
  ProgressMap,
  StudyChapter,
  VaultMindMap,
  VaultShortNoteTopic,
  VaultSubject,
} from "@/lib/study-vault/types";

type SubjectFilter = VaultSubject;

const wrapFormula = (raw?: string): string => toSmartMath(raw || "", true);

const SUBJECT_META: Record<
  VaultSubject,
  { label: string; accent: string; badge: string; stroke: string; glow: string }
> = {
  physics: {
    label: "Physics",
    accent: "text-cyan-300 border-cyan-400/40 bg-cyan-500/15",
    badge: "text-cyan-200 bg-cyan-500/15 border-cyan-400/35",
    stroke: "#22d3ee",
    glow: "rgba(34,211,238,0.28)",
  },
  chemistry: {
    label: "Chemistry",
    accent: "text-emerald-300 border-emerald-400/40 bg-emerald-500/15",
    badge: "text-emerald-200 bg-emerald-500/15 border-emerald-400/35",
    stroke: "#34d399",
    glow: "rgba(52,211,153,0.28)",
  },
  mathematics: {
    label: "Mathematics",
    accent: "text-indigo-300 border-indigo-400/40 bg-indigo-500/15",
    badge: "text-indigo-200 bg-indigo-500/15 border-indigo-400/35",
    stroke: "#818cf8",
    glow: "rgba(129,140,248,0.28)",
  },
};


// Custom Concept Illustration SVG per chapter topic family
function ChapterConceptIllustration({
  subject,
  title,
}: {
  subject: VaultSubject;
  title: string;
}) {
  const t = title.toLowerCase();

  // Optics / Waves / Oscillations / AC
  if (/optic|wave|oscillation|alternating|em wave/.test(t)) {
    return (
      <svg viewBox="0 0 220 96" className="w-full h-24">
        <defs>
          <linearGradient id="mmWave" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
        </defs>
        <line x1="12" y1="48" x2="208" y2="48" stroke="#334155" strokeDasharray="3 3" />
        <path
          d="M 14 48 Q 38 10, 62 48 T 110 48 T 158 48 T 206 48"
          fill="none"
          stroke="url(#mmWave)"
          strokeWidth="2.5"
        />
        <line x1="62" y1="48" x2="62" y2="20" stroke="#f59e0b" strokeWidth="1.5" />
        <circle cx="62" cy="20" r="3" fill="#f59e0b" />
        <text x="68" y="23" fontSize="9" fill="#fcd34d" fontFamily="monospace">Amp A</text>
        <line x1="14" y1="78" x2="110" y2="78" stroke="#38bdf8" strokeWidth="1.2" />
        <text x="52" y="90" fontSize="9" fill="#7dd3fc" fontFamily="monospace">Wavelength</text>
      </svg>
    );
  }

  // Electricity / Magnetism / Semiconductors
  if (/electric|current|magnet|capacitor|induction|semiconductor/.test(t)) {
    return (
      <svg viewBox="0 0 220 96" className="w-full h-24">
        <rect x="26" y="22" width="168" height="52" rx="8" fill="none" stroke="#38bdf8" strokeWidth="1.8" />
        <rect x="86" y="14" width="48" height="16" rx="4" fill="#0b1324" stroke="#22d3ee" strokeWidth="1.8" />
        <text x="110" y="25" textAnchor="middle" fontSize="9" fill="#67e8f9" fontFamily="monospace">R / Z</text>
        <circle cx="26" cy="48" r="10" fill="#0b1324" stroke="#f59e0b" strokeWidth="1.8" />
        <text x="26" y="51" textAnchor="middle" fontSize="9" fill="#fcd34d" fontFamily="monospace">V</text>
        <polygon points="164,18 172,22 164,26" fill="#34d399" />
        <text x="155" y="13" fontSize="9" fill="#6ee7b7" fontFamily="monospace">I (flow)</text>
        <text x="110" y="88" textAnchor="middle" fontSize="9" fill="#94a3b8" fontFamily="monospace">Field &amp; Circuit Loop</text>
      </svg>
    );
  }

  // Thermodynamics / Equilibrium / Kinetics
  if (/thermo|kinetic|equilib|heat|gas|matter/.test(t)) {
    return (
      <svg viewBox="0 0 220 96" className="w-full h-24">
        <line x1="28" y1="14" x2="28" y2="78" stroke="#64748b" strokeWidth="1.5" />
        <line x1="28" y1="78" x2="196" y2="78" stroke="#64748b" strokeWidth="1.5" />
        <path d="M 48 24 Q 95 62, 178 68" fill="none" stroke="#34d399" strokeWidth="2.4" />
        <path d="M 48 24 Q 115 32, 178 68" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4 3" />
        <text x="16" y="20" fontSize="9" fill="#cbd5e1" fontFamily="monospace">P</text>
        <text x="190" y="90" fontSize="9" fill="#cbd5e1" fontFamily="monospace">V</text>
        <text x="108" y="34" fontSize="8.5" fill="#fcd34d" fontFamily="monospace">Isothermal / Adiabatic</text>
      </svg>
    );
  }

  // Chemistry: Organic / Bonding / Atom / Coordination
  if (subject === "chemistry") {
    return (
      <svg viewBox="0 0 220 96" className="w-full h-24">
        <polygon
          points="110,14 140,31 140,65 110,82 80,65 80,31"
          fill="rgba(52,211,153,0.08)"
          stroke="#34d399"
          strokeWidth="2"
        />
        <circle cx="110" cy="48" r="17" fill="none" stroke="#22d3ee" strokeWidth="1.5" strokeDasharray="4 3" />
        <line x1="140" y1="31" x2="168" y2="20" stroke="#34d399" strokeWidth="1.8" />
        <circle cx="174" cy="18" r="5" fill="#f59e0b" />
        <line x1="80" y1="65" x2="52" y2="76" stroke="#34d399" strokeWidth="1.8" />
        <circle cx="46" cy="78" r="5" fill="#38bdf8" />
        <text x="110" y="51" textAnchor="middle" fontSize="8.5" fill="#a7f3d0" fontFamily="monospace">Core Ring</text>
      </svg>
    );
  }

  // Mathematics: Vectors / 3D / Conics / Calculus / Algebra
  if (subject === "mathematics") {
    return (
      <svg viewBox="0 0 220 96" className="w-full h-24">
        <line x1="22" y1="76" x2="198" y2="76" stroke="#475569" strokeWidth="1.4" />
        <line x1="60" y1="12" x2="60" y2="86" stroke="#475569" strokeWidth="1.4" />
        <path d="M 30 70 Q 110 8, 190 70" fill="rgba(129,140,248,0.12)" stroke="#818cf8" strokeWidth="2.3" />
        <line x1="60" y1="76" x2="146" y2="28" stroke="#22d3ee" strokeWidth="2" />
        <polygon points="148,27 138,27 143,35" fill="#22d3ee" />
        <circle cx="110" cy="39" r="3.5" fill="#f59e0b" />
        <text x="150" y="26" fontSize="9" fill="#67e8f9" fontFamily="monospace">f(x) / Vec</text>
      </svg>
    );
  }

  // Default Physics Mechanics / Kinematics / Gravitation
  return (
    <svg viewBox="0 0 220 96" className="w-full h-24">
      <line x1="20" y1="78" x2="200" y2="78" stroke="#475569" strokeWidth="1.6" />
      <path d="M 30 78 Q 110 6, 190 78" fill="none" stroke="#22d3ee" strokeWidth="2.3" strokeDasharray="5 3" />
      <circle cx="110" cy="42" r="5" fill="#f59e0b" />
      <line x1="110" y1="42" x2="142" y2="42" stroke="#34d399" strokeWidth="1.8" />
      <line x1="110" y1="42" x2="110" y2="66" stroke="#f43f5e" strokeWidth="1.8" />
      <text x="145" y="45" fontSize="9" fill="#6ee7b7" fontFamily="monospace">vx</text>
      <text x="115" y="68" fontSize="9" fill="#fda4af" fontFamily="monospace">mg</text>
    </svg>
  );
}

interface BranchTree {
  branch: MindMapNode;
  leaves: MindMapNode[];
}

function buildMindMapTree(
  chapter: StudyChapter,
  mindMap: VaultMindMap | undefined,
  chapterTopics: VaultShortNoteTopic[]
): { rootNode: MindMapNode; branches: BranchTree[] } {
  const nodes = Array.isArray(mindMap?.nodes) ? mindMap!.nodes : [];
  const rootNode: MindMapNode =
    nodes.find((n) => n.type === "root" || !n.parentId) ?? {
      id: "root",
      type: "root",
      label: chapter.title,
      detail: `Class ${chapter.class_level} · ${chapter.weightage_tag || "Core JEE Chapter"}`,
      parentId: null,
      highlight: true,
    };

  const branchNodes = nodes.filter((n) => n.id !== rootNode.id && (n.type === "branch" || n.parentId === rootNode.id));

  if (branchNodes.length > 0) {
    const branches: BranchTree[] = branchNodes.map((b) => ({
      branch: b,
      leaves: nodes.filter((n) => n.id !== b.id && n.parentId === b.id),
    }));

    // Enrich with Short Notes topics if a mind map has very few leaf nodes
    const totalLeaves = branches.reduce((s, b) => s + b.leaves.length, 0);
    if (totalLeaves < 4 && chapterTopics.length > 0) {
      chapterTopics.forEach((tp, idx) => {
        const target = branches[idx % branches.length];
        if (!target.leaves.some((l) => l.label.toLowerCase() === tp.topic_title.toLowerCase())) {
          target.leaves.push({
            id: `sn_${tp.id}`,
            type: "leaf",
            label: tp.topic_title,
            detail: tp.lines[0] || "",
            formula: tp.formulas[0]?.latex,
            parentId: target.branch.id,
            highlight: tp.is_high_yield,
          });
        }
      });
    }
    return { rootNode, branches };
  }

  // Fallback: Construct rich branches directly from chapter Short Notes topics
  const fallbackBranches: BranchTree[] = chapterTopics.map((tp, idx) => ({
    branch: {
      id: `tb_${idx}`,
      type: "branch",
      label: tp.topic_title,
      detail: tp.lines[0] || "Key Concept Branch",
      parentId: rootNode.id,
      highlight: tp.is_high_yield,
    },
    leaves: [
      ...tp.formulas.slice(0, 3).map((fm, fIdx) => ({
        id: `tf_${idx}_${fIdx}`,
        type: "leaf",
        label: fm.label,
        formula: fm.latex,
        detail: tp.lines[fIdx + 1] || tp.lines[0] || "",
        parentId: `tb_${idx}`,
      })),
      ...tp.important_values.slice(0, 2).map((iv, vIdx) => ({
        id: `tv_${idx}_${vIdx}`,
        type: "leaf",
        label: iv.label,
        detail: iv.value,
        parentId: `tb_${idx}`,
      })),
    ],
  }));

  return { rootNode, branches: fallbackBranches };
}

export default function MindMapsPage() {
  const [chapters, setChapters] = useState<StudyChapter[]>([]);
  const [mindMaps, setMindMaps] = useState<VaultMindMap[]>([]);
  const [topics, setTopics] = useState<VaultShortNoteTopic[]>([]);
  const [progressMap, setProgressMap] = useState<ProgressMap>({});
  const [loading, setLoading] = useState(true);

  const [selectedSubject, setSelectedSubject] = useState<SubjectFilter>("physics");
  const [selectedClass, setSelectedClass] = useState<11 | 12 | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeChapterSlug, setActiveChapterSlug] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [focusedNode, setFocusedNode] = useState<MindMapNode | null>(null);
  const [collapsedBranches, setCollapsedBranches] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const [chs, mms, tps, prog] = await Promise.all([
          fetchAllChapters(),
          fetchAllMindMaps(),
          fetchAllShortNoteTopics(),
          loadGlobalProgress(),
        ]);
        if (!active) return;
        setChapters(chs);
        setMindMaps(mms);
        setTopics(tps);
        setProgressMap(prog);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const mindMapByChapterId = useMemo(
    () => new Map(mindMaps.map((m) => [m.chapter_id, m])),
    [mindMaps]
  );

  const topicsByChapterId = useMemo(() => {
    const map = new Map<string, VaultShortNoteTopic[]>();
    for (const t of topics) {
      const arr = map.get(t.chapter_id) || [];
      arr.push(t);
      map.set(t.chapter_id, arr);
    }
    return map;
  }, [topics]);

  const activeChapter = useMemo(
    () => chapters.find((c) => c.slug === activeChapterSlug) ?? null,
    [chapters, activeChapterSlug]
  );

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return chapters.filter((c) => {
      if (c.subject !== selectedSubject) return false;
      if (selectedClass !== "all" && c.class_level !== selectedClass) return false;
      if (q && !c.title.toLowerCase().includes(q) && !c.slug.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [chapters, selectedSubject, selectedClass, searchQuery]);

  const class11List = useMemo(
    () => filteredChapters.filter((c) => c.class_level === 11),
    [filteredChapters]
  );
  const class12List = useMemo(
    () => filteredChapters.filter((c) => c.class_level === 12),
    [filteredChapters]
  );

  const reviewedCount = useMemo(
    () => Object.values(progressMap).filter((p) => p.mindmap_reviewed).length,
    [progressMap]
  );

  const toggleReviewed = async (chapter: StudyChapter) => {
    const current = progressMap[chapter.slug];
    const nextVal = !current?.mindmap_reviewed;
    const updated = await saveChapterProgress(chapter.slug, (prev) => ({
      ...prev,
      mindmap_reviewed: nextVal,
      updated_at: new Date().toISOString(),
    }));
    setProgressMap(updated);
    if (nextVal) {
      triggerCelebration({
        title: "Mind Map Mastered!",
        subtitle: chapter.title,
        type: "milestone",
      });
    }
  };

  // =========================================================================
  // INTERACTIVE FLOWCHART / MIND-MAP VIEW FOR SELECTED CHAPTER
  // =========================================================================
  if (activeChapter) {
    const meta = SUBJECT_META[activeChapter.subject];
    const chapterMap = mindMapByChapterId.get(activeChapter.id);
    const chapterTopics = topicsByChapterId.get(activeChapter.id) || [];
    const { rootNode, branches } = buildMindMapTree(activeChapter, chapterMap, chapterTopics);

    const mid = Math.ceil(branches.length / 2);
    const leftBranches = branches.slice(0, mid);
    const rightBranches = branches.slice(mid);
    const isReviewed = Boolean(progressMap[activeChapter.slug]?.mindmap_reviewed);

    return (
      <div className="mx-auto max-w-7xl px-3 sm:px-6 py-5 space-y-5 pb-16">
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => {
                setActiveChapterSlug(null);
                setFocusedNode(null);
                setZoom(1);
                setCollapsedBranches({});
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back to Mind Maps Dashboard
            </button>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                {activeChapter.title}
              </h1>
              <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${meta.badge}`}>
                {meta.label} &middot; Class {activeChapter.class_level}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Zoom Controls */}
            <div className="flex items-center rounded-xl border border-white/10 bg-[#0b1324] p-1">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.1).toFixed(2))))}
                aria-label="Zoom out"
                className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <span className="px-2 font-mono text-[11px] text-slate-300">
                {Math.round(zoom * 100)}%
              </span>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(1.25, Number((z + 0.1).toFixed(2))))}
                aria-label="Zoom in"
                className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Reset zoom"
                className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => void toggleReviewed(activeChapter)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                isReviewed
                  ? "border-emerald-400/50 bg-emerald-500/20 text-emerald-200"
                  : "border-white/15 bg-[#0b1324] text-slate-200 hover:border-emerald-400/50"
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {isReviewed ? "Reviewed" : "Mark Reviewed"}
            </button>

            <Link
              href="/study-corner/notes"
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-500/15 px-3 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 transition"
            >
              Short Notes <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Visual Mind Map Interactive Canvas */}
        <div
          className="virtus-scroll relative overflow-x-auto rounded-3xl border border-white/10 bg-[#060b16] p-5 sm:p-8 shadow-2xl"
          style={{
            backgroundImage:
              "radial-gradient(rgba(148,163,184,0.14) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
          }}
        >
          <div
            className="mx-auto min-w-[920px] origin-top-left transition-transform duration-200"
            style={{ transform: `scale(${zoom})` }}
          >
            <div className="grid grid-cols-[1fr_270px_1fr] items-center gap-5">
              {/* LEFT BRANCHES FANNING FROM CENTER */}
              <div className="space-y-4">
                {leftBranches.map((bt) => {
                  const isCollapsed = Boolean(collapsedBranches[bt.branch.id]);
                  return (
                    <div key={bt.branch.id} className="relative flex items-center gap-3">
                      {/* Branch + Leaf Stack */}
                      <div className="flex-1 rounded-2xl border border-white/10 bg-[#0b1324]/95 p-3.5 shadow-lg hover:border-cyan-400/40 transition">
                        <button
                          type="button"
                          onClick={() => {
                            setFocusedNode(bt.branch);
                            setCollapsedBranches((prev) => ({
                              ...prev,
                              [bt.branch.id]: !prev[bt.branch.id],
                            }));
                          }}
                          className="flex w-full items-start justify-between gap-2 text-left"
                        >
                          <div>
                            <p className="text-xs font-extrabold text-cyan-300">
                              {bt.branch.label}
                            </p>
                            {bt.branch.detail && (
                              <p className="mt-0.5 text-[11px] text-slate-400">
                                {bt.branch.detail}
                              </p>
                            )}
                          </div>
                          <span className="rounded-md border border-white/10 bg-[#070b14] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                            {bt.leaves.length}
                          </span>
                        </button>

                        {!isCollapsed && bt.leaves.length > 0 && (
                          <div className="mt-3 space-y-2 border-t border-white/10 pt-2.5">
                            {bt.leaves.map((leaf) => (
                              <button
                                key={leaf.id}
                                type="button"
                                onClick={() => setFocusedNode(leaf)}
                                className={`block w-full rounded-xl border p-2.5 text-left transition ${
                                  focusedNode?.id === leaf.id
                                    ? "border-cyan-400 bg-cyan-500/15"
                                    : "border-white/5 bg-[#070b14]/90 hover:border-white/20"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-xs font-semibold text-slate-100">
                                    {leaf.label}
                                  </span>
                                  {leaf.highlight && (
                                    <Sparkles className="h-3 w-3 shrink-0 text-amber-300" />
                                  )}
                                </div>
                                {leaf.detail && (
                                  <p className="mt-0.5 text-[11px] text-slate-400">
                                    <KaTeXRenderer text={toSmartMath(leaf.detail, false)} />
                                  </p>
                                )}
                                {leaf.formula && (
                                  <div className="mt-1.5 rounded-lg border border-sky-400/25 bg-sky-500/10 px-2 py-1 text-[11px] text-sky-200">
                                    <KaTeXRenderer text={wrapFormula(leaf.formula)} />
                                  </div>
                                )}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Curved Connector Arrow to Center Hub */}
                      <svg width="36" height="24" viewBox="0 0 36 24" className="shrink-0">
                        <path
                          d="M 34 12 C 22 12, 16 12, 6 12"
                          fill="none"
                          stroke={meta.stroke}
                          strokeWidth="2"
                          strokeOpacity="0.7"
                        />
                        <polygon points="0,12 8,8 8,16" fill={meta.stroke} />
                      </svg>
                    </div>
                  );
                })}
              </div>

              {/* CENTER ROOT CHAPTER HUB + VISUAL ILLUSTRATION */}
              <div className="flex flex-col items-center justify-center">
                <div
                  className="w-full rounded-3xl border-2 border-cyan-400/60 bg-gradient-to-b from-[#0e1a33] to-[#081022] p-5 text-center space-y-3"
                  style={{ boxShadow: `0 0 42px -10px ${meta.glow}` }}
                >
                  <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${meta.badge}`}>
                    <Network className="h-3 w-3" /> Chapter Hub
                  </span>
                  <h2 className="font-display text-lg font-extrabold text-white leading-snug">
                    {rootNode.label}
                  </h2>
                  {rootNode.detail && (
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      <KaTeXRenderer text={toSmartMath(rootNode.detail, false)} />
                    </p>
                  )}

                  {/* Visual Concept Illustration */}
                  <div className="rounded-2xl border border-white/10 bg-[#050914] p-2">
                    <ChapterConceptIllustration
                      subject={activeChapter.subject}
                      title={activeChapter.title}
                    />
                  </div>

                  <div className="flex items-center justify-center gap-2 font-mono text-[10px] text-slate-400">
                    <span>{branches.length} Branches</span>
                    <span>&middot;</span>
                    <span>
                      {branches.reduce((acc, b) => acc + b.leaves.length, 0)} Concepts
                    </span>
                  </div>
                </div>
              </div>

              {/* RIGHT BRANCHES FANNING FROM CENTER */}
              <div className="space-y-4">
                {rightBranches.map((bt) => {
                  const isCollapsed = Boolean(collapsedBranches[bt.branch.id]);
                  return (
                    <div key={bt.branch.id} className="relative flex items-center gap-3">
                      {/* Curved Connector Arrow from Center Hub */}
                      <svg width="36" height="24" viewBox="0 0 36 24" className="shrink-0">
                        <path
                          d="M 2 12 C 14 12, 20 12, 30 12"
                          fill="none"
                          stroke={meta.stroke}
                          strokeWidth="2"
                          strokeOpacity="0.7"
                        />
                        <polygon points="36,12 28,8 28,16" fill={meta.stroke} />
                      </svg>

                      {/* Branch + Leaf Stack */}
                      <div className="flex-1 rounded-2xl border border-white/10 bg-[#0b1324]/95 p-3.5 shadow-lg hover:border-cyan-400/40 transition">
                        <button
                          type="button"
                          onClick={() => {
                            setFocusedNode(bt.branch);
                            setCollapsedBranches((prev) => ({
                              ...prev,
                              [bt.branch.id]: !prev[bt.branch.id],
                            }));
                          }}
                          className="flex w-full items-start justify-between gap-2 text-left"
                        >
                          <div>
                            <p className="text-xs font-extrabold text-cyan-300">
                              {bt.branch.label}
                            </p>
                            {bt.branch.detail && (
                              <p className="mt-0.5 text-[11px] text-slate-400">
                                {bt.branch.detail}
                              </p>
                            )}
                          </div>
                          <span className="rounded-md border border-white/10 bg-[#070b14] px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                            {bt.leaves.length}
                          </span>
                        </button>

                        {!isCollapsed && bt.leaves.length > 0 && (
                          <div className="mt-3 space-y-2 border-t border-white/10 pt-2.5">
                            {bt.leaves.map((leaf) => (
                              <button
                                key={leaf.id}
                                type="button"
                                onClick={() => setFocusedNode(leaf)}
                                className={`block w-full rounded-xl border p-2.5 text-left transition ${
                                  focusedNode?.id === leaf.id
                                    ? "border-cyan-400 bg-cyan-500/15"
                                    : "border-white/5 bg-[#070b14]/90 hover:border-white/20"
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-xs font-semibold text-slate-100">
                                    {leaf.label}
                                  </span>
                                  {leaf.highlight && (
                                    <Sparkles className="h-3 w-3 shrink-0 text-amber-300" />
                                  )}
                                </div>
                                {leaf.detail && (
                                  <p className="mt-0.5 text-[11px] text-slate-400">
                                    <KaTeXRenderer text={toSmartMath(leaf.detail, false)} />
                                  </p>
                                )}
                                {leaf.formula && (
                                  <div className="mt-1.5 rounded-lg border border-sky-400/25 bg-sky-500/10 px-2 py-1 text-[11px] text-sky-200">
                                    <KaTeXRenderer text={wrapFormula(leaf.formula)} />
                                  </div>
                                )}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Focused Concept Inspector Strip */}
        {focusedNode && (
          <div className="rounded-2xl border border-cyan-400/35 bg-[#0b1324] p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                Selected Concept Node
              </p>
              <h3 className="text-sm font-bold text-white">{focusedNode.label}</h3>
              {focusedNode.detail && (
                <p className="text-xs text-slate-300">
                  <KaTeXRenderer text={toSmartMath(focusedNode.detail, false)} />
                </p>
              )}
            </div>
            {focusedNode.formula && (
              <div className="rounded-xl border border-sky-400/35 bg-sky-500/15 px-4 py-2 text-sm text-sky-200">
                <KaTeXRenderer text={wrapFormula(focusedNode.formula)} />
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // MIND MAPS DASHBOARD (ALL 3 SUBJECTS, CLASS 11 & 12 CHAPTER CARDS)
  // =========================================================================
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link
            href="/study-corner"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white mb-2.5 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Corner</Link>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2.5">
            <Network className="h-6 w-6 text-cyan-400" /> Visual Mind Maps
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Interactive chapter flowcharts with center concept hubs, arrows, formulas, and visual illustrations across Class 11 &amp; 12 PCM.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="rounded-xl border border-slate-800 bg-[#0b1324] px-3.5 py-2 text-center">
            <p className="font-mono text-base font-bold text-white">{chapters.length}</p>
            <p className="text-[10px] text-slate-400">Chapter Maps</p>
          </div>
          <div className="rounded-xl border border-emerald-400/35 bg-[#0b1324] px-3.5 py-2 text-center">
            <p className="font-mono text-base font-bold text-emerald-300">{reviewedCount}</p>
            <p className="text-[10px] text-slate-400">Reviewed</p>
          </div>
        </div>
      </div>

      {/* Subject Tabs + Class Filter + Search */}
      <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(["physics", "chemistry", "mathematics"] as SubjectFilter[]).map((sub) => {
            const active = selectedSubject === sub;
            return (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSubject(sub)}
                className={`rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? SUBJECT_META[sub].accent
                    : "border-white/10 bg-[#070b14] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                {SUBJECT_META[sub].label}
              </button>
            );
          })}

          <span className="mx-1 hidden sm:inline-block h-5 w-px bg-white/10" />

          {(["all", 11, 12] as const).map((cls) => (
            <button
              key={String(cls)}
              type="button"
              onClick={() => setSelectedClass(cls)}
              className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                selectedClass === cls
                  ? "border-cyan-400/60 bg-cyan-500/15 text-cyan-200"
                  : "border-white/10 bg-[#070b14] text-slate-300 hover:text-white"
              }`}
            >
              {cls === "all" ? "Class 11 & 12" : `Class ${cls}`}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search chapter mind map..."
            className="w-full rounded-xl border border-white/10 bg-[#070b14] pl-8 pr-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>
      </div>

      {loading ? (
        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="h-32 animate-pulse rounded-2xl border border-slate-800 bg-[#0b1324]" />
          ))}
        </div>
      ) : (
        <div className="space-y-7">
          {[
            { label: "Class 11", list: class11List },
            { label: "Class 12", list: class12List },
          ]
            .filter((sec) => sec.list.length > 0)
            .map((sec) => (
              <section key={sec.label} className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
                    <Compass className="h-4 w-4 text-cyan-400" />
                    {SUBJECT_META[selectedSubject].label} &middot; {sec.label}
                  </h2>
                  <span className="font-mono text-xs text-slate-400">
                    {sec.list.length} Chapters
                  </span>
                </div>

                <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {sec.list.map((ch) => {
                    const mm = mindMapByChapterId.get(ch.id);
                    const nodeCount = Array.isArray(mm?.nodes) ? mm.nodes.length : 0;
                    const reviewed = Boolean(progressMap[ch.slug]?.mindmap_reviewed);
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setActiveChapterSlug(ch.slug)}
                        className="group flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0b1324] p-4 text-left hover:border-cyan-400/50 hover:bg-[#101a30] transition"
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] font-bold uppercase text-cyan-300">
                              Ch {ch.chapter_number}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {reviewed && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                                  <CheckCircle2 className="h-3 w-3" /> Done
                                </span>
                              )}
                              <span className="rounded-full border border-white/10 bg-[#070b14] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                                {nodeCount > 0 ? `${nodeCount} nodes` : "Flowchart"}
                              </span>
                            </div>
                          </div>

                          <h3 className="text-sm font-bold text-white leading-snug group-hover:text-cyan-300 transition">
                            {ch.title}
                          </h3>
                        </div>

                        <div className="mt-4 flex items-center justify-between text-xs font-semibold text-cyan-400">
                          <span className="inline-flex items-center gap-1">
                            <Maximize2 className="h-3 w-3" /> Open Visual Flowchart
                          </span>
                          <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}

          {filteredChapters.length === 0 && (
            <div className="rounded-2xl border border-slate-800 bg-[#0b1324] p-8 text-center text-xs text-slate-400">
              No chapters match your search.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
