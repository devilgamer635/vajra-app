"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calculator,
  Building,
  Plus,
  X,
  Sliders,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  TrendingUp,
} from "lucide-react";

interface CollegeCutoff {
  id: string;
  examSlug: string;
  college: string;
  branch: string;
  cutoffPct: number;
  location: string;
}

interface ExamPredictorSpec {
  slug: string;
  name: string;
  maxMarks: number;
  defaultMarks: number;
  totalCandidates: number;
}

type ShiftDifficulty = "tough" | "moderate" | "easy";
type CategoryKey = "GEN" | "EWS" | "OBC" | "SC" | "ST";

const CATEGORY_MULT: Record<CategoryKey, number> = {
  GEN: 1,
  EWS: 0.88,
  OBC: 0.85,
  SC: 0.65,
  ST: 0.56,
};

const SHIFT_OFFSET_PCT: Record<ShiftDifficulty, number> = {
  tough: -3.2,
  moderate: 0,
  easy: 3.2,
};

const PREDICTOR_EXAMS: ExamPredictorSpec[] = [
  { slug: "jee-main", name: "JEE Main", maxMarks: 300, defaultMarks: 175, totalCandidates: 1538468 },
  { slug: "jee-advanced", name: "JEE Advanced", maxMarks: 360, defaultMarks: 145, totalCandidates: 185000 },
  { slug: "bitsat", name: "BITSAT", maxMarks: 390, defaultMarks: 265, totalCandidates: 300000 },
  { slug: "tg-eapcet", name: "TG EAPCET", maxMarks: 160, defaultMarks: 95, totalCandidates: 250000 },
  { slug: "ap-eapcet", name: "AP EAPCET", maxMarks: 160, defaultMarks: 95, totalCandidates: 260000 },
  { slug: "mht-cet", name: "MHT CET", maxMarks: 200, defaultMarks: 135, totalCandidates: 380000 },
  { slug: "viteee", name: "VITEEE", maxMarks: 125, defaultMarks: 82, totalCandidates: 220000 },
  { slug: "srmjeee", name: "SRMJEEE", maxMarks: 125, defaultMarks: 80, totalCandidates: 150000 },
  { slug: "aeee", name: "AEEE (Amrita)", maxMarks: 300, defaultMarks: 170, totalCandidates: 90000 },
  { slug: "met", name: "MET (Manipal)", maxMarks: 240, defaultMarks: 140, totalCandidates: 85000 },
  { slug: "comedk", name: "COMEDK UGET", maxMarks: 180, defaultMarks: 112, totalCandidates: 115000 },
  { slug: "kcet", name: "KCET", maxMarks: 180, defaultMarks: 118, totalCandidates: 240000 },
  { slug: "wbjee", name: "WBJEE", maxMarks: 200, defaultMarks: 105, totalCandidates: 125000 },
  { slug: "ugee", name: "IIIT-H UGEE", maxMarks: 150, defaultMarks: 92, totalCandidates: 35000 },
  { slug: "keam", name: "KEAM", maxMarks: 480, defaultMarks: 280, totalCandidates: 110000 },
  { slug: "gujcet", name: "GUJCET", maxMarks: 120, defaultMarks: 82, totalCandidates: 130000 },
  { slug: "kiitee", name: "KIITEE", maxMarks: 480, defaultMarks: 270, totalCandidates: 95000 },
];

const COLLEGE_DATABASE: CollegeCutoff[] = [
  // JEE Main (12)
  { id: "nitt-cse", examSlug: "jee-main", college: "NIT Trichy", branch: "Computer Science (CSE)", cutoffPct: 78, location: "Tamil Nadu" },
  { id: "nitt-ece", examSlug: "jee-main", college: "NIT Trichy", branch: "Electronics & Comm. (ECE)", cutoffPct: 70, location: "Tamil Nadu" },
  { id: "nitk-cse", examSlug: "jee-main", college: "NIT Surathkal", branch: "Computer Science (CSE)", cutoffPct: 76, location: "Karnataka" },
  { id: "nitw-cse", examSlug: "jee-main", college: "NIT Warangal", branch: "Computer Science (CSE)", cutoffPct: 74, location: "Telangana" },
  { id: "nitw-ece", examSlug: "jee-main", college: "NIT Warangal", branch: "Electronics & Comm. (ECE)", cutoffPct: 66, location: "Telangana" },
  { id: "nitw-eee", examSlug: "jee-main", college: "NIT Warangal", branch: "Electrical & Electronics (EEE)", cutoffPct: 58, location: "Telangana" },
  { id: "iiita-it", examSlug: "jee-main", college: "IIIT Allahabad", branch: "Information Technology (IT)", cutoffPct: 68, location: "Uttar Pradesh" },
  { id: "mnnit-cse", examSlug: "jee-main", college: "MNNIT Allahabad", branch: "Computer Science (CSE)", cutoffPct: 67, location: "Uttar Pradesh" },
  { id: "mnit-cse", examSlug: "jee-main", college: "MNIT Jaipur", branch: "Computer Science (CSE)", cutoffPct: 64, location: "Rajasthan" },
  { id: "dtu-cse", examSlug: "jee-main", college: "DTU Delhi", branch: "Computer Engineering", cutoffPct: 62, location: "Delhi" },
  { id: "vnit-ece", examSlug: "jee-main", college: "VNIT Nagpur", branch: "Electronics & Comm. (ECE)", cutoffPct: 55, location: "Maharashtra" },
  { id: "nit-calicut-mech", examSlug: "jee-main", college: "NIT Calicut", branch: "Mechanical Engineering", cutoffPct: 48, location: "Kerala" },
  // JEE Advanced (8)
  { id: "iitb-cse", examSlug: "jee-advanced", college: "IIT Bombay", branch: "Computer Science (CSE)", cutoffPct: 76, location: "Maharashtra" },
  { id: "iitd-cse", examSlug: "jee-advanced", college: "IIT Delhi", branch: "Computer Science (CSE)", cutoffPct: 73, location: "Delhi" },
  { id: "iitd-mnc", examSlug: "jee-advanced", college: "IIT Delhi", branch: "Mathematics & Computing", cutoffPct: 67, location: "Delhi" },
  { id: "iitm-ee", examSlug: "jee-advanced", college: "IIT Madras", branch: "Electrical Engineering", cutoffPct: 56, location: "Tamil Nadu" },
  { id: "iith-ai", examSlug: "jee-advanced", college: "IIT Hyderabad", branch: "Artificial Intelligence", cutoffPct: 60, location: "Telangana" },
  { id: "iitk-mech", examSlug: "jee-advanced", college: "IIT Kanpur", branch: "Mechanical Engineering", cutoffPct: 44, location: "Uttar Pradesh" },
  { id: "iitkgp-ece", examSlug: "jee-advanced", college: "IIT Kharagpur", branch: "Electronics & ECE", cutoffPct: 52, location: "West Bengal" },
  { id: "iitr-civil", examSlug: "jee-advanced", college: "IIT Roorkee", branch: "Civil Engineering", cutoffPct: 36, location: "Uttarakhand" },
  // BITSAT (6)
  { id: "bits-pilani-cse", examSlug: "bitsat", college: "BITS Pilani", branch: "B.E. Computer Science", cutoffPct: 84, location: "Rajasthan" },
  { id: "bits-pilani-ece", examSlug: "bitsat", college: "BITS Pilani", branch: "B.E. Electronics & Comm.", cutoffPct: 77, location: "Rajasthan" },
  { id: "bits-goa-cse", examSlug: "bitsat", college: "BITS Goa", branch: "B.E. Computer Science", cutoffPct: 76, location: "Goa" },
  { id: "bits-goa-ece", examSlug: "bitsat", college: "BITS Goa", branch: "B.E. Electronics & Comm.", cutoffPct: 71, location: "Goa" },
  { id: "bits-hyd-cse", examSlug: "bitsat", college: "BITS Hyderabad", branch: "B.E. Computer Science", cutoffPct: 74, location: "Telangana" },
  { id: "bits-hyd-msc", examSlug: "bitsat", college: "BITS Hyderabad", branch: "M.Sc. Economics Dual", cutoffPct: 61, location: "Telangana" },
  // TG EAPCET (6)
  { id: "jntuh-cse", examSlug: "tg-eapcet", college: "JNTUH College of Engg", branch: "Computer Science (CSE)", cutoffPct: 70, location: "Hyderabad" },
  { id: "ouce-cse", examSlug: "tg-eapcet", college: "Osmania Univ (OUCE)", branch: "Computer Science (CSE)", cutoffPct: 68, location: "Hyderabad" },
  { id: "cbit-cse", examSlug: "tg-eapcet", college: "CBIT Hyderabad", branch: "Computer Science (CSE)", cutoffPct: 65, location: "Hyderabad" },
  { id: "vnr-cse", examSlug: "tg-eapcet", college: "VNR VJIET Hyderabad", branch: "CSE / AI & ML", cutoffPct: 60, location: "Hyderabad" },
  { id: "vasavi-it", examSlug: "tg-eapcet", college: "Vasavi College of Engg", branch: "Information Technology", cutoffPct: 56, location: "Hyderabad" },
  { id: "griet-ece", examSlug: "tg-eapcet", college: "GRIET Hyderabad", branch: "ECE / Data Science", cutoffPct: 49, location: "Hyderabad" },
  // AP EAPCET (6)
  { id: "au-vizag-cse", examSlug: "ap-eapcet", college: "Andhra Univ (AUE)", branch: "Computer Science (CSE)", cutoffPct: 68, location: "Visakhapatnam" },
  { id: "jntuk-cse", examSlug: "ap-eapcet", college: "JNTUK Kakinada", branch: "Computer Science (CSE)", cutoffPct: 65, location: "Kakinada" },
  { id: "svu-cse", examSlug: "ap-eapcet", college: "SVU Tirupati", branch: "Computer Science (CSE)", cutoffPct: 62, location: "Tirupati" },
  { id: "vr-siddhartha-cse", examSlug: "ap-eapcet", college: "VR Siddhartha Engg", branch: "CSE / AI & DS", cutoffPct: 58, location: "Vijayawada" },
  { id: "gvp-ece", examSlug: "ap-eapcet", college: "Gayatri Vidya Parishad", branch: "Electronics & Comm.", cutoffPct: 53, location: "Visakhapatnam" },
  { id: "vignans-it", examSlug: "ap-eapcet", college: "Vignan's Lara", branch: "Information Technology", cutoffPct: 47, location: "Guntur" },
];

const CUSTOM_STORAGE_KEY = "vajra_custom_predictor_colleges_v1";

function estimateMetricsForMarks(
  marks: number,
  spec: ExamPredictorSpec,
  shift: ShiftDifficulty,
  category: CategoryKey,
  homeState: boolean
) {
  const safeMarks = Math.max(0, Math.min(spec.maxMarks, marks));
  const rawPct = spec.maxMarks > 0 ? (safeMarks / spec.maxMarks) * 100 : 0;
  const effectivePct = Math.max(
    0,
    Math.min(100, rawPct - SHIFT_OFFSET_PCT[shift] + (homeState ? 2.2 : 0))
  );

  // Smooth non-linear curve so 1-mark changes visibly shift percentile & rank
  const normalizedRatio = Math.max(0, Math.min(1, effectivePct / 100));
  const percentile = Math.min(
    99.999,
    Math.max(1, Number((100 - Math.pow(1 - normalizedRatio, 1.85) * 98.5).toFixed(3)))
  );

  const air = Math.max(
    1,
    Math.round(((100 - percentile) / 100) * spec.totalCandidates)
  );
  const categoryRank = Math.max(1, Math.round(air * CATEGORY_MULT[category]));

  return { safeMarks, rawPct, effectivePct, percentile, air, categoryRank };
}

export default function PredictorsPage() {
  const [selectedExam, setSelectedExam] = useState<string>("jee-main");
  const [marksByExam, setMarksByExam] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    for (const ex of PREDICTOR_EXAMS) initial[ex.slug] = ex.defaultMarks;
    return initial;
  });
  const [shift, setShift] = useState<ShiftDifficulty>("moderate");
  const [category, setCategory] = useState<CategoryKey>("GEN");
  const [homeState, setHomeState] = useState<boolean>(false);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<"all" | "safe" | "borderline" | "reach">("all");
  const [customColleges, setCustomColleges] = useState<CollegeCutoff[]>([]);

  // Add custom college modal state
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [newCollegeName, setNewCollegeName] = useState<string>("");
  const [newBranchName, setNewBranchName] = useState<string>("");
  const [newCutoffPct, setNewCutoffPct] = useState<string>("65");
  const [newLocation, setNewLocation] = useState<string>("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_STORAGE_KEY);
      if (saved) setCustomColleges(JSON.parse(saved));
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(customColleges));
    } catch {
      // ignore storage errors
    }
  }, [customColleges]);

  const currentSpec = useMemo(
    () => PREDICTOR_EXAMS.find((e) => e.slug === selectedExam) ?? PREDICTOR_EXAMS[0],
    [selectedExam]
  );

  const currentMarks = marksByExam[currentSpec.slug] ?? currentSpec.defaultMarks;

  const setMarks = (next: number) => {
    const clamped = Math.max(0, Math.min(currentSpec.maxMarks, Math.round(next)));
    setMarksByExam((prev) => ({ ...prev, [currentSpec.slug]: clamped }));
  };

  const metrics = useMemo(
    () => estimateMetricsForMarks(currentMarks, currentSpec, shift, category, homeState),
    [currentMarks, currentSpec, shift, category, homeState]
  );

  const plus4Metrics = useMemo(
    () => estimateMetricsForMarks(currentMarks + 4, currentSpec, shift, category, homeState),
    [currentMarks, currentSpec, shift, category, homeState]
  );

  const allCollegesForExam = useMemo(() => {
    const base = COLLEGE_DATABASE.filter((c) => c.examSlug === currentSpec.slug);
    const custom = customColleges.filter((c) => c.examSlug === currentSpec.slug);
    return [...base, ...custom];
  }, [currentSpec.slug, customColleges]);

  const evaluatedColleges = useMemo(() => {
    return allCollegesForExam
      .map((item) => {
        const adjustedCutoff = Math.max(
          15,
          Number((item.cutoffPct * CATEGORY_MULT[category]).toFixed(1))
        );
        const diffPct = Number((metrics.effectivePct - adjustedCutoff).toFixed(1));
        const marksDelta = Math.round(((adjustedCutoff - metrics.effectivePct) / 100) * currentSpec.maxMarks);

        let status: "safe" | "borderline" | "reach" = "reach";
        if (diffPct >= 3) status = "safe";
        else if (diffPct >= -4) status = "borderline";

        return { ...item, adjustedCutoff, diffPct, marksDelta, status };
      })
      .filter((item) => {
        if (statusFilter !== "all" && item.status !== statusFilter) return false;
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          item.college.toLowerCase().includes(q) ||
          item.branch.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.diffPct - a.diffPct);
  }, [allCollegesForExam, category, metrics.effectivePct, currentSpec.maxMarks, statusFilter, searchQuery]);

  const newlyUnlockedWithPlus4 = useMemo(() => {
    const unlocked: string[] = [];
    for (const item of allCollegesForExam) {
      const adjustedCutoff = Math.max(
        15,
        Number((item.cutoffPct * CATEGORY_MULT[category]).toFixed(1))
      );
      const wasReach = metrics.effectivePct < adjustedCutoff - 4;
      const nowEligible = plus4Metrics.effectivePct >= adjustedCutoff - 4;
      if (wasReach && nowEligible) {
        unlocked.push(`${item.college} (${item.branch})`);
      }
    }
    return unlocked;
  }, [allCollegesForExam, category, metrics.effectivePct, plus4Metrics.effectivePct]);

  const counts = useMemo(() => {
    const all = allCollegesForExam.map((item) => {
      const adjustedCutoff = Math.max(15, Number((item.cutoffPct * CATEGORY_MULT[category]).toFixed(1)));
      const diffPct = metrics.effectivePct - adjustedCutoff;
      if (diffPct >= 3) return "safe";
      if (diffPct >= -4) return "borderline";
      return "reach";
    });
    return {
      safe: all.filter((s) => s === "safe").length,
      borderline: all.filter((s) => s === "borderline").length,
      reach: all.filter((s) => s === "reach").length,
    };
  }, [allCollegesForExam, category, metrics.effectivePct]);

  const handleAddCustomCollege = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCollegeName.trim() || !newBranchName.trim()) return;
    const pctNum = Math.max(5, Math.min(99, Number(newCutoffPct) || 60));
    const entry: CollegeCutoff = {
      id: `custom-${Date.now()}`,
      examSlug: currentSpec.slug,
      college: newCollegeName.trim(),
      branch: newBranchName.trim(),
      cutoffPct: pctNum,
      location: newLocation.trim() || "Custom",
    };
    setCustomColleges((prev) => [entry, ...prev]);
    setNewCollegeName("");
    setNewBranchName("");
    setNewCutoffPct("65");
    setNewLocation("");
    setShowAddModal(false);
  };

  return (
    <div className="min-h-screen bg-[#050507] text-zinc-100 pb-20">
      <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        {/* Top Nav */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <Link
              href="/study-corner"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-zinc-300 transition hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Study Corner
            </Link>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                <Calculator className="h-5 w-5 text-emerald-400" />
                Mark-by-Mark Rank & College Predictor
              </h1>
              <p className="text-xs text-zinc-400">
                Adjust marks 1-by-1 to see live percentile, rank shifts, and branch cutoffs
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3.5 py-2 text-xs font-semibold text-black transition hover:bg-zinc-200"
          >
            <Plus className="h-4 w-4" />
            Add Custom College
          </button>
        </div>

        {/* Exam Selector Pills */}
        <div className="mt-5 flex gap-2 overflow-x-auto pb-2">
          {PREDICTOR_EXAMS.map((ex) => {
            const active = ex.slug === currentSpec.slug;
            return (
              <button
                key={ex.slug}
                type="button"
                onClick={() => setSelectedExam(ex.slug)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-white text-black font-semibold"
                    : "border border-white/10 bg-white/[0.03] text-zinc-300 hover:bg-white/10"
                }`}
              >
                {ex.name}
              </button>
            );
          })}
        </div>

        {/* Mark-by-Mark Controls + Live Metrics */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left 7 cols: Fine Mark Slider & Modifiers */}
          <div className="lg:col-span-7 rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                <Sliders className="h-4 w-4 text-emerald-400" />
                {currentSpec.name} Score ({currentSpec.maxMarks} Max)
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMarks(currentMarks - 4)}
                  className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-mono text-zinc-300 hover:bg-white/10"
                >
                  -4
                </button>
                <button
                  type="button"
                  onClick={() => setMarks(currentMarks - 1)}
                  className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-mono text-zinc-300 hover:bg-white/10"
                >
                  -1
                </button>
                <input
                  type="number"
                  min={0}
                  max={currentSpec.maxMarks}
                  value={currentMarks}
                  onChange={(e) => setMarks(Number(e.target.value))}
                  className="w-20 rounded-lg border border-white/20 bg-black/60 px-2.5 py-1 text-center font-mono text-base font-bold text-white outline-none focus:border-emerald-400"
                />
                <button
                  type="button"
                  onClick={() => setMarks(currentMarks + 1)}
                  className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-mono text-zinc-300 hover:bg-white/10"
                >
                  +1
                </button>
                <button
                  type="button"
                  onClick={() => setMarks(currentMarks + 4)}
                  className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-mono text-zinc-300 hover:bg-white/10"
                >
                  +4
                </button>
              </div>
            </div>

            <div>
              <input
                type="range"
                min={0}
                max={currentSpec.maxMarks}
                step={1}
                value={currentMarks}
                onChange={(e) => setMarks(Number(e.target.value))}
                className="h-2.5 w-full cursor-pointer accent-emerald-400"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-mono text-zinc-500">
                <span>0</span>
                <span>Raw: {metrics.rawPct.toFixed(1)}%</span>
                <span>{currentSpec.maxMarks}</span>
              </div>
            </div>

            {/* Shift, Category, Home State */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 pt-2 border-t border-white/10">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-1.5">
                  Shift Difficulty
                </label>
                <div className="grid grid-cols-3 gap-1 rounded-xl border border-white/10 bg-black/40 p-1">
                  {(["tough", "moderate", "easy"] as ShiftDifficulty[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setShift(s)}
                      className={`rounded-lg py-1.5 text-xs capitalize transition ${
                        shift === s
                          ? "bg-white text-black font-semibold"
                          : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-1.5">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CategoryKey)}
                  className="w-full rounded-xl border border-white/10 bg-black/60 px-3 py-2 text-xs text-white outline-none focus:border-white/30"
                >
                  <option value="GEN">General (CRL)</option>
                  <option value="EWS">Gen-EWS</option>
                  <option value="OBC">OBC-NCL</option>
                  <option value="SC">SC</option>
                  <option value="ST">ST</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-zinc-400 mb-1.5">
                  State Quota
                </label>
                <button
                  type="button"
                  onClick={() => setHomeState((v) => !v)}
                  className={`w-full rounded-xl border px-3 py-2 text-xs font-medium transition ${
                    homeState
                      ? "border-emerald-400/50 bg-emerald-500/15 text-emerald-300"
                      : "border-white/10 bg-black/40 text-zinc-300 hover:bg-white/5"
                  }`}
                >
                  {homeState ? "Home State (HS) Active" : "Other State (OS)"}
                </button>
              </div>
            </div>
          </div>

          {/* Right 5 cols: Live Predicted Output + +4 Marks Impact */}
          <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-white/[0.02] p-5 flex flex-col justify-between space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-black/40 p-3.5">
                <div className="text-[11px] text-zinc-400">Est. Percentile</div>
                <div className="mt-1 font-mono text-xl font-bold text-emerald-400">
                  {metrics.percentile.toFixed(3)}%
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/40 p-3.5">
                <div className="text-[11px] text-zinc-400">Est. All India Rank</div>
                <div className="mt-1 font-mono text-xl font-bold text-white">
                  #{metrics.air.toLocaleString()}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/40 p-3.5">
                <div className="text-[11px] text-zinc-400">Category Rank ({category})</div>
                <div className="mt-1 font-mono text-lg font-semibold text-sky-300">
                  #{metrics.categoryRank.toLocaleString()}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-black/40 p-3.5">
                <div className="text-[11px] text-zinc-400">Adjusted Score Index</div>
                <div className="mt-1 font-mono text-lg font-semibold text-amber-300">
                  {metrics.effectivePct.toFixed(1)}%
                </div>
              </div>
            </div>

            {/* +4 Marks Live Impact Banner */}
            <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/[0.06] p-3.5 text-xs">
              <div className="flex items-center justify-between font-semibold text-emerald-300">
                <span className="flex items-center gap-1.5">
                  <TrendingUp className="h-4 w-4" />
                  If you gain +4 Marks ({Math.min(currentSpec.maxMarks, currentMarks + 4)})
                </span>
                <span className="font-mono">
                  Rank ~#{plus4Metrics.air.toLocaleString()}
                </span>
              </div>
              <p className="mt-1 text-zinc-300">
                {newlyUnlockedWithPlus4.length > 0
                  ? `Unlocks: ${newlyUnlockedWithPlus4.slice(0, 2).join(", ")}`
                  : `Percentile rises from ${metrics.percentile.toFixed(2)}% to ${plus4Metrics.percentile.toFixed(2)}% (+${(plus4Metrics.percentile - metrics.percentile).toFixed(2)}).`}
              </p>
            </div>
          </div>
        </div>

        {/* College Filter & Search Row */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { key: "all", label: `All (${counts.safe + counts.borderline + counts.reach})` },
                { key: "safe", label: `Safe (${counts.safe})` },
                { key: "borderline", label: `Borderline (${counts.borderline})` },
                { key: "reach", label: `Reach (${counts.reach})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStatusFilter(tab.key)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  statusFilter === tab.key
                    ? "bg-emerald-400 text-black font-semibold"
                    : "border border-white/10 bg-white/[0.03] text-zinc-300 hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search college, branch, or city..."
            className="w-full sm:w-64 rounded-xl border border-white/15 bg-black/50 px-3.5 py-2 text-xs text-white placeholder-zinc-500 outline-none focus:border-white/35"
          />
        </div>

        {/* College Cards Grid */}
        <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
          {evaluatedColleges.map((col) => {
            const badgeStyle =
              col.status === "safe"
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                : col.status === "borderline"
                ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                : "border-rose-500/30 bg-rose-500/10 text-rose-300";

            return (
              <div
                key={col.id}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 flex flex-col justify-between gap-3 transition hover:border-white/20"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-white flex items-center gap-1.5">
                        <Building className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                        {col.college}
                      </h3>
                      <p className="mt-0.5 text-xs text-zinc-300">{col.branch}</p>
                    </div>
                    <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium capitalize ${badgeStyle}`}>
                      {col.status}
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] text-zinc-500">
                    {col.location} • Est. Cutoff: {col.adjustedCutoff}%
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-xs">
                  <span className="inline-flex items-center gap-1 text-zinc-400">
                    {col.status === "safe" ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    ) : col.status === "borderline" ? (
                      <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                    ) : (
                      <AlertCircle className="h-3.5 w-3.5 text-rose-400" />
                    )}
                    {col.diffPct >= 0 ? `+${col.diffPct}% margin` : `${col.diffPct}% gap`}
                  </span>
                  <span className="font-mono text-zinc-300">
                    {col.marksDelta <= 0
                      ? `${Math.abs(col.marksDelta)}m above`
                      : `${col.marksDelta}m needed`}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {evaluatedColleges.length === 0 && (
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-8 text-center text-sm text-zinc-400">
            No colleges match this filter right now. Try clearing search or switching status tabs.
          </div>
        )}
      </div>

      {/* Add Custom College Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleAddCustomCollege}
            className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0a0a0e] p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-white">Add Custom College</h2>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-zinc-400 mb-1">College Name</label>
                <input
                  type="text"
                  required
                  value={newCollegeName}
                  onChange={(e) => setNewCollegeName(e.target.value)}
                  placeholder="e.g., IIIT Hyderabad"
                  className="w-full rounded-xl border border-white/15 bg-black/60 px-3 py-2 text-white outline-none focus:border-white/35"
                />
              </div>
              <div>
                <label className="block text-zinc-400 mb-1">Branch</label>
                <input
                  type="text"
                  required
                  value={newBranchName}
                  onChange={(e) => setNewBranchName(e.target.value)}
                  placeholder="e.g., B.Tech CSE"
                  className="w-full rounded-xl border border-white/15 bg-black/60 px-3 py-2 text-white outline-none focus:border-white/35"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-400 mb-1">Cutoff Score %</label>
                  <input
                    type="number"
                    min={5}
                    max={99}
                    value={newCutoffPct}
                    onChange={(e) => setNewCutoffPct(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-black/60 px-3 py-2 text-white outline-none focus:border-white/35"
                  />
                </div>
                <div>
                  <label className="block text-zinc-400 mb-1">Location</label>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="City / State"
                    className="w-full rounded-xl border border-white/15 bg-black/60 px-3 py-2 text-white outline-none focus:border-white/35"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-xl border border-white/10 px-4 py-2 text-xs text-zinc-300 hover:bg-white/5"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-zinc-200"
              >
                Save College
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
