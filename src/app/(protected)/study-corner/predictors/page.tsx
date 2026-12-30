// ===== [SECTION: APP / study-corner / predictors / page] =====
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  BookmarkPlus,
  Building,
  Calculator,
  CheckCircle2,
  GitCompare,
  Info,
  Plus,
  Search,
  Sliders,
  Sparkles,
  Trash2,
  TrendingUp,
  X,
} from "lucide-react";

type ExamProfileKey = "hard" | "moderate" | "speed";
type ShiftDifficulty = "tough" | "moderate" | "easy";
type CategoryKey = "GEN" | "EWS" | "OBC" | "SC" | "ST";
type BaselineYear = "2024" | "2025" | "2026";
type ModelId = "ensemble" | "empirical" | "logistic" | "normal" | "power";
type TierFilter = "all" | "safe" | "target" | "reach";

interface CollegeCutoff {
  id: string;
  examSlug: string;
  college: string;
  branch: string;
  cutoffPct: number;
  location: string;
  isCustom?: boolean;
}

interface ExamPredictorSpec {
  slug: string;
  name: string;
  maxMarks: number;
  defaultMarks: number;
  totalCandidates: number;
  profile: ExamProfileKey;
}

interface ModelOutput {
  id: Exclude<ModelId, "ensemble">;
  name: string;
  shortName: string;
  color: string;
  weight: number;
  description: string;
  percentile: number;
  rank: number;
}

interface SavedScenario {
  id: string;
  label: string;
  examSlug: string;
  examName: string;
  marks: number;
  maxMarks: number;
  shift: ShiftDifficulty;
  category: CategoryKey;
  year: BaselineYear;
  percentile: number;
  rank: number;
  modelId: ModelId;
}

const CUSTOM_STORAGE_KEY = "vajra_custom_predictor_colleges_v1";
const SCENARIO_STORAGE_KEY = "virtus_predictor_scenarios_v1";

const CATEGORY_MULT: Record<CategoryKey, number> = {
  GEN: 1.0,
  EWS: 0.88,
  OBC: 0.85,
  SC: 0.65,
  ST: 0.56,
};

const CATEGORY_RANK_RATIO: Record<CategoryKey, number> = {
  GEN: 1.0,
  EWS: 0.135,
  OBC: 0.34,
  SC: 0.105,
  ST: 0.042,
};

const SHIFT_CUTOFF_OFFSET: Record<ShiftDifficulty, number> = {
  tough: -3.2,
  moderate: 0,
  easy: 3.2,
};

const YEAR_CUTOFF_DRIFT: Record<BaselineYear, number> = {
  "2024": -1.4,
  "2025": 0,
  "2026": 1.1,
};

const PREDICTOR_EXAMS: ExamPredictorSpec[] = [
  { slug: "jee-main", name: "JEE Main", maxMarks: 300, defaultMarks: 175, totalCandidates: 1538468, profile: "moderate" },
  { slug: "jee-advanced", name: "JEE Advanced", maxMarks: 360, defaultMarks: 145, totalCandidates: 185000, profile: "hard" },
  { slug: "bitsat", name: "BITSAT", maxMarks: 390, defaultMarks: 265, totalCandidates: 300000, profile: "speed" },
  { slug: "tg-eapcet", name: "TG EAPCET", maxMarks: 160, defaultMarks: 95, totalCandidates: 250000, profile: "speed" },
  { slug: "ap-eapcet", name: "AP EAPCET", maxMarks: 160, defaultMarks: 95, totalCandidates: 260000, profile: "speed" },
  { slug: "mht-cet", name: "MHT CET", maxMarks: 200, defaultMarks: 135, totalCandidates: 380000, profile: "speed" },
  { slug: "viteee", name: "VITEEE", maxMarks: 125, defaultMarks: 82, totalCandidates: 220000, profile: "speed" },
  { slug: "srmjeee", name: "SRMJEEE", maxMarks: 125, defaultMarks: 80, totalCandidates: 150000, profile: "speed" },
  { slug: "aeee", name: "AEEE (Amrita)", maxMarks: 300, defaultMarks: 170, totalCandidates: 90000, profile: "moderate" },
  { slug: "met", name: "MET (Manipal)", maxMarks: 240, defaultMarks: 140, totalCandidates: 85000, profile: "moderate" },
  { slug: "comedk", name: "COMEDK UGET", maxMarks: 180, defaultMarks: 112, totalCandidates: 115000, profile: "moderate" },
  { slug: "kcet", name: "KCET", maxMarks: 180, defaultMarks: 118, totalCandidates: 240000, profile: "speed" },
  { slug: "wbjee", name: "WBJEE", maxMarks: 200, defaultMarks: 105, totalCandidates: 125000, profile: "moderate" },
  { slug: "ugee", name: "IIIT-H UGEE", maxMarks: 150, defaultMarks: 92, totalCandidates: 35000, profile: "hard" },
  { slug: "keam", name: "KEAM", maxMarks: 480, defaultMarks: 280, totalCandidates: 110000, profile: "moderate" },
  { slug: "gujcet", name: "GUJCET", maxMarks: 120, defaultMarks: 82, totalCandidates: 130000, profile: "speed" },
  { slug: "kiitee", name: "KIITEE", maxMarks: 480, defaultMarks: 270, totalCandidates: 95000, profile: "speed" },
];

const ANCHOR_CURVES: Record<ExamProfileKey, Array<[number, number]>> = {
  hard: [
    [0, 0.5],
    [10, 58.0],
    [20, 76.0],
    [30, 86.5],
    [40, 92.8],
    [50, 96.4],
    [60, 98.4],
    [70, 99.35],
    [82, 99.85],
    [100, 99.99],
  ],
  moderate: [
    [0, 0.5],
    [15, 42.0],
    [25, 62.0],
    [35, 78.0],
    [45, 89.0],
    [55, 95.0],
    [62, 97.5],
    [70, 99.0],
    [80, 99.65],
    [90, 99.92],
    [100, 99.99],
  ],
  speed: [
    [0, 0.5],
    [25, 40.0],
    [40, 64.0],
    [52, 80.0],
    [62, 89.5],
    [70, 95.0],
    [78, 98.0],
    [85, 99.2],
    [92, 99.78],
    [100, 99.99],
  ],
};

const PROFILE_PARAMS: Record<
  ExamProfileKey,
  { muLog: number; scaleLog: number; muNorm: number; sigmaNorm: number; gamma: number }
> = {
  hard: { muLog: 14, scaleLog: 12, muNorm: 19, sigmaNorm: 17, gamma: 4.6 },
  moderate: { muLog: 24, scaleLog: 12.2, muNorm: 25, sigmaNorm: 19, gamma: 3.2 },
  speed: { muLog: 30, scaleLog: 13, muNorm: 33, sigmaNorm: 20, gamma: 2.5 },
};

const COLLEGE_DATABASE: CollegeCutoff[] = [
  // JEE Main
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
  // JEE Advanced
  { id: "iitb-cse", examSlug: "jee-advanced", college: "IIT Bombay", branch: "Computer Science (CSE)", cutoffPct: 76, location: "Maharashtra" },
  { id: "iitd-cse", examSlug: "jee-advanced", college: "IIT Delhi", branch: "Computer Science (CSE)", cutoffPct: 73, location: "Delhi" },
  { id: "iitd-mnc", examSlug: "jee-advanced", college: "IIT Delhi", branch: "Mathematics & Computing", cutoffPct: 67, location: "Delhi" },
  { id: "iith-ai", examSlug: "jee-advanced", college: "IIT Hyderabad", branch: "Artificial Intelligence", cutoffPct: 60, location: "Telangana" },
  { id: "iitm-ee", examSlug: "jee-advanced", college: "IIT Madras", branch: "Electrical Engineering", cutoffPct: 56, location: "Tamil Nadu" },
  { id: "iitkgp-ece", examSlug: "jee-advanced", college: "IIT Kharagpur", branch: "Electronics & ECE", cutoffPct: 52, location: "West Bengal" },
  { id: "iitk-mech", examSlug: "jee-advanced", college: "IIT Kanpur", branch: "Mechanical Engineering", cutoffPct: 44, location: "Uttar Pradesh" },
  { id: "iitr-civil", examSlug: "jee-advanced", college: "IIT Roorkee", branch: "Civil Engineering", cutoffPct: 36, location: "Uttarakhand" },
  // BITSAT
  { id: "bits-pilani-cse", examSlug: "bitsat", college: "BITS Pilani", branch: "B.E. Computer Science", cutoffPct: 84, location: "Rajasthan" },
  { id: "bits-pilani-ece", examSlug: "bitsat", college: "BITS Pilani", branch: "B.E. Electronics & Comm.", cutoffPct: 77, location: "Rajasthan" },
  { id: "bits-goa-cse", examSlug: "bitsat", college: "BITS Goa", branch: "B.E. Computer Science", cutoffPct: 76, location: "Goa" },
  { id: "bits-hyd-cse", examSlug: "bitsat", college: "BITS Hyderabad", branch: "B.E. Computer Science", cutoffPct: 74, location: "Telangana" },
  { id: "bits-goa-ece", examSlug: "bitsat", college: "BITS Goa", branch: "B.E. Electronics & Comm.", cutoffPct: 71, location: "Goa" },
  { id: "bits-hyd-msc", examSlug: "bitsat", college: "BITS Hyderabad", branch: "M.Sc. Economics Dual", cutoffPct: 61, location: "Telangana" },
  // TG EAPCET
  { id: "jntuh-cse", examSlug: "tg-eapcet", college: "JNTUH College of Engg", branch: "Computer Science (CSE)", cutoffPct: 70, location: "Hyderabad" },
  { id: "ouce-cse", examSlug: "tg-eapcet", college: "Osmania Univ (OUCE)", branch: "Computer Science (CSE)", cutoffPct: 68, location: "Hyderabad" },
  { id: "cbit-cse", examSlug: "tg-eapcet", college: "CBIT Hyderabad", branch: "Computer Science (CSE)", cutoffPct: 65, location: "Hyderabad" },
  { id: "vnr-cse", examSlug: "tg-eapcet", college: "VNR VJIET Hyderabad", branch: "CSE / AI & ML", cutoffPct: 60, location: "Hyderabad" },
  { id: "vasavi-it", examSlug: "tg-eapcet", college: "Vasavi College of Engg", branch: "Information Technology", cutoffPct: 56, location: "Hyderabad" },
  { id: "griet-ece", examSlug: "tg-eapcet", college: "GRIET Hyderabad", branch: "ECE / Data Science", cutoffPct: 49, location: "Hyderabad" },
  // AP EAPCET
  { id: "au-vizag-cse", examSlug: "ap-eapcet", college: "Andhra Univ (AUE)", branch: "Computer Science (CSE)", cutoffPct: 68, location: "Visakhapatnam" },
  { id: "jntuk-cse", examSlug: "ap-eapcet", college: "JNTUK Kakinada", branch: "Computer Science (CSE)", cutoffPct: 65, location: "Kakinada" },
  { id: "svu-cse", examSlug: "ap-eapcet", college: "SVU Tirupati", branch: "Computer Science (CSE)", cutoffPct: 62, location: "Tirupati" },
  { id: "vr-siddhartha-cse", examSlug: "ap-eapcet", college: "VR Siddhartha Engg", branch: "CSE / AI & DS", cutoffPct: 58, location: "Vijayawada" },
  { id: "gvp-ece", examSlug: "ap-eapcet", college: "Gayatri Vidya Parishad", branch: "Electronics & Comm.", cutoffPct: 53, location: "Visakhapatnam" },
  { id: "vignans-it", examSlug: "ap-eapcet", college: "Vignan's Lara", branch: "Information Technology", cutoffPct: 47, location: "Guntur" },
  // MHT CET
  { id: "coep-cse", examSlug: "mht-cet", college: "COEP Tech Univ", branch: "Computer Engineering", cutoffPct: 86, location: "Pune" },
  { id: "vjti-cse", examSlug: "mht-cet", college: "VJTI Mumbai", branch: "Computer Engineering", cutoffPct: 85, location: "Mumbai" },
  { id: "spit-cse", examSlug: "mht-cet", college: "SPIT Mumbai", branch: "Computer Science (CSE)", cutoffPct: 78, location: "Mumbai" },
  { id: "pict-it", examSlug: "mht-cet", college: "PICT Pune", branch: "Information Technology", cutoffPct: 74, location: "Pune" },
  { id: "walchand-ece", examSlug: "mht-cet", college: "Walchand Sangli", branch: "Electronics & Comm.", cutoffPct: 64, location: "Maharashtra" },
  // VITEEE
  { id: "vit-v-cse", examSlug: "viteee", college: "VIT Vellore", branch: "CSE (Cat 1–2 Target)", cutoffPct: 76, location: "Tamil Nadu" },
  { id: "vit-v-ece", examSlug: "viteee", college: "VIT Vellore", branch: "ECE / AI Track", cutoffPct: 66, location: "Tamil Nadu" },
  { id: "vit-c-cse", examSlug: "viteee", college: "VIT Chennai", branch: "Computer Science (CSE)", cutoffPct: 64, location: "Tamil Nadu" },
  { id: "vit-ap-cse", examSlug: "viteee", college: "VIT-AP Amaravati", branch: "CSE (Core)", cutoffPct: 54, location: "Andhra Pradesh" },
  // SRMJEEE
  { id: "srm-ktr-cse", examSlug: "srmjeee", college: "SRM Kattankulathur", branch: "CSE (Core)", cutoffPct: 72, location: "Tamil Nadu" },
  { id: "srm-ktr-ece", examSlug: "srmjeee", college: "SRM Kattankulathur", branch: "ECE", cutoffPct: 60, location: "Tamil Nadu" },
  { id: "srm-rmp-cse", examSlug: "srmjeee", college: "SRM Ramapuram", branch: "CSE / AI", cutoffPct: 56, location: "Tamil Nadu" },
  { id: "srm-ap-cse", examSlug: "srmjeee", college: "SRM University AP", branch: "Computer Science (CSE)", cutoffPct: 52, location: "Andhra Pradesh" },
  // AEEE
  { id: "aeee-cbe-cse", examSlug: "aeee", college: "Amrita Coimbatore", branch: "Computer Science (CSE)", cutoffPct: 72, location: "Tamil Nadu" },
  { id: "aeee-blr-cse", examSlug: "aeee", college: "Amrita Bengaluru", branch: "Computer Science (CSE)", cutoffPct: 64, location: "Karnataka" },
  { id: "aeee-amp-ece", examSlug: "aeee", college: "Amrita Amritapuri", branch: "Electronics & Comm.", cutoffPct: 54, location: "Kerala" },
  // MET
  { id: "met-m-cse", examSlug: "met", college: "MIT Manipal", branch: "Computer Science (CSE)", cutoffPct: 75, location: "Karnataka" },
  { id: "met-m-ece", examSlug: "met", college: "MIT Manipal", branch: "Electronics & Comm.", cutoffPct: 63, location: "Karnataka" },
  { id: "met-blr-cse", examSlug: "met", college: "MIT Bengaluru", branch: "CSE / IT", cutoffPct: 59, location: "Karnataka" },
  // COMEDK
  { id: "comedk-rvce-cse", examSlug: "comedk", college: "RVCE Bengaluru", branch: "Computer Science (CSE)", cutoffPct: 78, location: "Bengaluru" },
  { id: "comedk-bmsce-cse", examSlug: "comedk", college: "BMSCE Bengaluru", branch: "Computer Science (CSE)", cutoffPct: 70, location: "Bengaluru" },
  { id: "comedk-msrit-ise", examSlug: "comedk", college: "MSRIT Bengaluru", branch: "Information Science (ISE)", cutoffPct: 66, location: "Bengaluru" },
  { id: "comedk-dsce-ece", examSlug: "comedk", college: "DSCE Bengaluru", branch: "Electronics & Comm.", cutoffPct: 55, location: "Bengaluru" },
  // KCET
  { id: "kcet-rvce-cse", examSlug: "kcet", college: "RVCE Bengaluru", branch: "Computer Science (CSE)", cutoffPct: 84, location: "Bengaluru" },
  { id: "kcet-bmsce-cse", examSlug: "kcet", college: "BMSCE Bengaluru", branch: "Computer Science (CSE)", cutoffPct: 76, location: "Bengaluru" },
  { id: "kcet-msrit-ise", examSlug: "kcet", college: "MSRIT Bengaluru", branch: "Information Science", cutoffPct: 71, location: "Bengaluru" },
  { id: "kcet-uvce-ece", examSlug: "kcet", college: "UVCE Bengaluru", branch: "Electronics & Comm.", cutoffPct: 63, location: "Bengaluru" },
  // WBJEE
  { id: "wbjee-ju-cse", examSlug: "wbjee", college: "Jadavpur University", branch: "Computer Science (CSE)", cutoffPct: 74, location: "Kolkata" },
  { id: "wbjee-ju-etce", examSlug: "wbjee", college: "Jadavpur University", branch: "ETCE", cutoffPct: 64, location: "Kolkata" },
  { id: "wbjee-kgec-cse", examSlug: "wbjee", college: "KGEC Kalyani", branch: "Computer Science (CSE)", cutoffPct: 54, location: "West Bengal" },
  { id: "wbjee-iem-cse", examSlug: "wbjee", college: "IEM Kolkata", branch: "Computer Science (CSE)", cutoffPct: 48, location: "Kolkata" },
  // UGEE
  { id: "ugee-iiith-csd", examSlug: "ugee", college: "IIIT Hyderabad", branch: "B.Tech + MS (CSE Dual)", cutoffPct: 72, location: "Hyderabad" },
  { id: "ugee-iiith-ecd", examSlug: "ugee", college: "IIIT Hyderabad", branch: "B.Tech + MS (ECE Dual)", cutoffPct: 65, location: "Hyderabad" },
  { id: "ugee-iiith-cld", examSlug: "ugee", college: "IIIT Hyderabad", branch: "Comp. Linguistics Dual", cutoffPct: 58, location: "Hyderabad" },
  // KEAM
  { id: "keam-cet-cse", examSlug: "keam", college: "CET Trivandrum", branch: "Computer Science (CSE)", cutoffPct: 78, location: "Kerala" },
  { id: "keam-gect-cse", examSlug: "keam", college: "GEC Thrissur", branch: "Computer Science (CSE)", cutoffPct: 71, location: "Kerala" },
  { id: "keam-tkm-ece", examSlug: "keam", college: "TKM College of Engg", branch: "Electronics & Comm.", cutoffPct: 60, location: "Kerala" },
  // GUJCET
  { id: "gujcet-ldce-ce", examSlug: "gujcet", college: "LDCE Ahmedabad", branch: "Computer Engineering", cutoffPct: 79, location: "Gujarat" },
  { id: "gujcet-msu-cse", examSlug: "gujcet", college: "MSU Baroda", branch: "Computer Science (CSE)", cutoffPct: 72, location: "Gujarat" },
  { id: "gujcet-ddit-it", examSlug: "gujcet", college: "DDIT Nadiad", branch: "Information Technology", cutoffPct: 65, location: "Gujarat" },
  // KIITEE
  { id: "kiit-cse", examSlug: "kiitee", college: "KIIT Bhubaneswar", branch: "Computer Science (CSE)", cutoffPct: 68, location: "Odisha" },
  { id: "kiit-it", examSlug: "kiitee", college: "KIIT Bhubaneswar", branch: "Information Technology", cutoffPct: 58, location: "Odisha" },
  { id: "kiit-ece", examSlug: "kiitee", college: "KIIT Bhubaneswar", branch: "Electronics & Comm.", cutoffPct: 50, location: "Odisha" },
];

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function normalCdf(z: number): number {
  // Abramowitz & Stegun approximation for Phi(z)
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t) *
      Math.exp(-x * x);
  return 0.5 * (1 + sign * y);
}

function interpolateAnchor(pct: number, profile: ExamProfileKey): number {
  const knots = ANCHOR_CURVES[profile];
  if (pct <= knots[0][0]) return knots[0][1];
  for (let i = 1; i < knots.length; i++) {
    const [x0, y0] = knots[i - 1];
    const [x1, y1] = knots[i];
    if (pct <= x1) {
      const t = (pct - x0) / (x1 - x0);
      return y0 + t * (y1 - y0);
    }
  }
  return knots[knots.length - 1][1];
}

function computeAllModels(
  marks: number,
  spec: ExamPredictorSpec,
  shift: ShiftDifficulty,
  year: BaselineYear
): {
  models: ModelOutput[];
  ensemblePct: number;
  ensembleRank: number;
  optRank: number;
  consRank: number;
  minPct: number;
  maxPct: number;
} {
  const rawPct = spec.maxMarks > 0 ? clamp((marks / spec.maxMarks) * 100, 0, 100) : 0;
  // Tough shift lowers cutoff -> raises effective score percentile; easy shift lowers it.
  const effPct = clamp(rawPct - SHIFT_CUTOFF_OFFSET[shift] - YEAR_CUTOFF_DRIFT[year], 0, 100);
  const params = PROFILE_PARAMS[spec.profile];

  const toRank = (p: number) =>
    Math.max(1, Math.min(spec.totalCandidates, Math.round(spec.totalCandidates * (1 - p / 100))));

  const empiricalPct = clamp(interpolateAnchor(effPct, spec.profile), 0.5, 99.99);
  const logisticPct = clamp(
    99.99 / (1 + Math.exp(-(effPct - params.muLog) / params.scaleLog)),
    0.5,
    99.99
  );
  const normalPct = clamp(
    normalCdf((effPct - params.muNorm) / params.sigmaNorm) * 99.99,
    0.5,
    99.99
  );
  const powerPct = clamp(
    99.99 * (1 - Math.pow(1 - effPct / 100, params.gamma)),
    0.5,
    99.99
  );

  const models: ModelOutput[] = [
    {
      id: "empirical",
      name: "Empirical Anchor Curve",
      shortName: "Empirical",
      color: "#22d3ee",
      weight: 0.35,
      description: "Piecewise interpolation across historical score-percentile knots.",
      percentile: empiricalPct,
      rank: toRank(empiricalPct),
    },
    {
      id: "logistic",
      name: "Logistic S-Curve Model",
      shortName: "Logistic",
      color: "#818cf8",
      weight: 0.2,
      description: "Smooth sigmoidal CDF capturing dense mid-band score clustering.",
      percentile: logisticPct,
      rank: toRank(logisticPct),
    },
    {
      id: "normal",
      name: "Gaussian Normal Model",
      shortName: "Normal CDF",
      color: "#34d399",
      weight: 0.2,
      description: "Shifted normal score distribution reflecting upper-tail compression.",
      percentile: normalPct,
      rank: toRank(normalPct),
    },
    {
      id: "power",
      name: "Power-Tail Competition",
      shortName: "Power-Tail",
      color: "#f59e0b",
      weight: 0.25,
      description: "Power-law curve tuned for high-score crowding in top percentiles.",
      percentile: powerPct,
      rank: toRank(powerPct),
    },
  ];

  const ensemblePct = clamp(
    models.reduce((acc, m) => acc + m.percentile * m.weight, 0),
    0.5,
    99.99
  );
  const minPct = Math.min(...models.map((m) => m.percentile));
  const maxPct = Math.max(...models.map((m) => m.percentile));

  return {
    models,
    ensemblePct,
    ensembleRank: toRank(ensemblePct),
    optRank: toRank(maxPct),
    consRank: toRank(minPct),
    minPct,
    maxPct,
  };
}

function marksForTargetPct(
  targetPct: number,
  spec: ExamPredictorSpec,
  shift: ShiftDifficulty,
  year: BaselineYear,
  modelId: ModelId
): number {
  for (let m = 0; m <= spec.maxMarks; m++) {
    const res = computeAllModels(m, spec, shift, year);
    const val =
      modelId === "ensemble"
        ? res.ensemblePct
        : res.models.find((x) => x.id === modelId)?.percentile ?? res.ensemblePct;
    if (val >= targetPct) return m;
  }
  return spec.maxMarks;
}

export default function MultiModelPredictorsPage() {
  const [selectedSlug, setSelectedSlug] = useState<string>("jee-main");
  const spec = useMemo(
    () => PREDICTOR_EXAMS.find((e) => e.slug === selectedSlug) ?? PREDICTOR_EXAMS[0],
    [selectedSlug]
  );

  const [marks, setMarks] = useState<number>(spec.defaultMarks);
  const [shift, setShift] = useState<ShiftDifficulty>("moderate");
  const [category, setCategory] = useState<CategoryKey>("GEN");
  const [baselineYear, setBaselineYear] = useState<BaselineYear>("2026");
  const [activeModel, setActiveModel] = useState<ModelId>("ensemble");
  const [homeStateQuota, setHomeStateQuota] = useState<boolean>(false);
  const [femalePool, setFemalePool] = useState<boolean>(false);
  const [pwdQuota, setPwdQuota] = useState<boolean>(false);

  const [tierFilter, setTierFilter] = useState<TierFilter>("all");
  const [collegeSearch, setCollegeSearch] = useState<string>("");

  const [customColleges, setCustomColleges] = useState<CollegeCutoff[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCollege, setNewCollege] = useState("");
  const [newBranch, setNewBranch] = useState("");
  const [newLocation, setNewLocation] = useState("");
  const [newCutoffMarks, setNewCutoffMarks] = useState("");

  const [scenarios, setScenarios] = useState<SavedScenario[]>([]);

  useEffect(() => {
    try {
      const rawCustom = localStorage.getItem(CUSTOM_STORAGE_KEY);
      if (rawCustom) {
        const parsed = JSON.parse(rawCustom);
        if (Array.isArray(parsed)) {
          setCustomColleges(parsed.map((c) => ({ ...c, isCustom: true })));
        }
      }
      const rawScen = localStorage.getItem(SCENARIO_STORAGE_KEY);
      if (rawScen) {
        const parsed = JSON.parse(rawScen);
        if (Array.isArray(parsed)) setScenarios(parsed);
      }
    } catch {}
  }, []);

  const handleSelectExam = (slug: string) => {
    const next = PREDICTOR_EXAMS.find((e) => e.slug === slug);
    setSelectedSlug(slug);
    if (next) setMarks(next.defaultMarks);
  };

  const result = useMemo(
    () => computeAllModels(marks, spec, shift, baselineYear),
    [marks, spec, shift, baselineYear]
  );

  const activeMetrics = useMemo(() => {
    if (activeModel === "ensemble") {
      return {
        label: "Weighted Ensemble",
        percentile: result.ensemblePct,
        rank: result.ensembleRank,
      };
    }
    const found = result.models.find((m) => m.id === activeModel) ?? result.models[0];
    return {
      label: found.name,
      percentile: found.percentile,
      rank: found.rank,
    };
  }, [activeModel, result]);

  const categoryRankMetrics = useMemo(() => {
    const ratio = CATEGORY_RANK_RATIO[category] * (pwdQuota ? 0.08 : 1);
    const estCatRank = Math.max(1, Math.round(activeMetrics.rank * ratio));
    const optCatRank = Math.max(1, Math.round(result.optRank * ratio));
    const consCatRank = Math.max(estCatRank, Math.round(result.consRank * ratio));
    const label =
      category === "GEN" && !pwdQuota
        ? "CRL (Open)"
        : `${category}${pwdQuota ? "-PwD" : ""} Rank`;
    return {
      isReserved: category !== "GEN" || pwdQuota,
      label,
      estCatRank,
      optCatRank,
      consCatRank,
    };
  }, [activeMetrics.rank, result.optRank, result.consRank, category, pwdQuota]);

  // Next milestone marks delta
  const nextMilestone = useMemo(() => {
    const targets = [80, 85, 90, 95, 97, 98, 99, 99.5];
    const nextT = targets.find((t) => t > activeMetrics.percentile + 0.05);
    if (!nextT) return null;
    const needed = marksForTargetPct(nextT, spec, shift, baselineYear, activeModel);
    return { targetPct: nextT, neededMarks: needed, delta: Math.max(0, needed - marks) };
  }, [activeMetrics.percentile, spec, shift, baselineYear, activeModel, marks]);

  // Multi-model SVG chart paths
  const chartData = useMemo(() => {
    const W = 640;
    const H = 240;
    const padL = 42;
    const padR = 16;
    const padT = 16;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const steps = 28;

    const toX = (m: number) => padL + (m / spec.maxMarks) * plotW;
    const toY = (pct: number) => padT + (1 - pct / 100) * plotH;

    const samplePoints = Array.from({ length: steps + 1 }, (_, i) => {
      const m = Math.round((spec.maxMarks * i) / steps);
      return { m, r: computeAllModels(m, spec, shift, baselineYear) };
    });

    const lines = [
      {
        id: "empirical",
        color: "#22d3ee",
        pts: samplePoints.map((s) => `${toX(s.m).toFixed(1)},${toY(s.r.models[0].percentile).toFixed(1)}`).join(" "),
      },
      {
        id: "logistic",
        color: "#818cf8",
        pts: samplePoints.map((s) => `${toX(s.m).toFixed(1)},${toY(s.r.models[1].percentile).toFixed(1)}`).join(" "),
      },
      {
        id: "normal",
        color: "#34d399",
        pts: samplePoints.map((s) => `${toX(s.m).toFixed(1)},${toY(s.r.models[2].percentile).toFixed(1)}`).join(" "),
      },
      {
        id: "power",
        color: "#f59e0b",
        pts: samplePoints.map((s) => `${toX(s.m).toFixed(1)},${toY(s.r.models[3].percentile).toFixed(1)}`).join(" "),
      },
      {
        id: "ensemble",
        color: "#ffffff",
        pts: samplePoints.map((s) => `${toX(s.m).toFixed(1)},${toY(s.r.ensemblePct).toFixed(1)}`).join(" "),
      },
    ];

    return {
      W,
      H,
      padL,
      padR,
      padT,
      padB,
      plotW,
      plotH,
      lines,
      markerX: toX(marks),
      markerY: toY(activeMetrics.percentile),
    };
  }, [spec, shift, baselineYear, marks, activeMetrics.percentile]);

  // Multi-year trend milestones
  const yearlyTrends = useMemo(() => {
    const milestones = [90, 95, 97, 99];
    const years: BaselineYear[] = ["2024", "2025", "2026"];
    return milestones.map((pct) => ({
      pct,
      byYear: years.map((yr) => ({
        yr,
        marks: marksForTargetPct(pct, spec, shift, yr, activeModel),
      })),
    }));
  }, [spec, shift, activeModel]);

  // College predictions
  const colleges = useMemo(() => {
    const combined = [...COLLEGE_DATABASE, ...customColleges].filter(
      (c) => c.examSlug === spec.slug
    );
    const quotaAdj = homeStateQuota ? -3.0 : 0;
    const genderAdj = femalePool ? -3.5 : 0;
    const pwdAdj = pwdQuota ? -14.0 : 0;
    const safeBand = Math.max(4, Math.round(spec.maxMarks * 0.03));
    const targetBand = Math.max(4, Math.round(spec.maxMarks * 0.025));

    return combined
      .map((c) => {
        const effCutoffPct = clamp(
          c.cutoffPct * CATEGORY_MULT[category] +
            quotaAdj +
            genderAdj +
            pwdAdj +
            SHIFT_CUTOFF_OFFSET[shift] +
            YEAR_CUTOFF_DRIFT[baselineYear],
          10,
          96
        );
        const cutoffMarks = Math.round((effCutoffPct / 100) * spec.maxMarks);
        const margin = marks - cutoffMarks;
        const status: "safe" | "target" | "reach" =
          margin >= safeBand ? "safe" : margin >= -targetBand ? "target" : "reach";
        return { ...c, effCutoffPct, cutoffMarks, margin, status };
      })
      .sort((a, b) => b.cutoffMarks - a.cutoffMarks);
  }, [customColleges, spec, category, homeStateQuota, femalePool, pwdQuota, shift, baselineYear, marks]);

  const tierCounts = useMemo(() => {
    let safe = 0;
    let target = 0;
    let reach = 0;
    for (const c of colleges) {
      if (c.status === "safe") safe++;
      else if (c.status === "target") target++;
      else reach++;
    }
    return { safe, target, reach, total: colleges.length };
  }, [colleges]);

  const visibleColleges = useMemo(() => {
    const q = collegeSearch.trim().toLowerCase();
    return colleges.filter((c) => {
      if (tierFilter !== "all" && c.status !== tierFilter) return false;
      if (
        q &&
        !c.college.toLowerCase().includes(q) &&
        !c.branch.toLowerCase().includes(q) &&
        !c.location.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [colleges, tierFilter, collegeSearch]);

  const handleSaveScenario = () => {
    const entry: SavedScenario = {
      id: "sc_" + Date.now(),
      label: `${spec.name} (${marks}/${spec.maxMarks})`,
      examSlug: spec.slug,
      examName: spec.name,
      marks,
      maxMarks: spec.maxMarks,
      shift,
      category,
      year: baselineYear,
      percentile: Number(activeMetrics.percentile.toFixed(2)),
      rank: activeMetrics.rank,
      modelId: activeModel,
    };
    const next = [entry, ...scenarios].slice(0, 4);
    setScenarios(next);
    try {
      localStorage.setItem(SCENARIO_STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };

  const handleDeleteScenario = (id: string) => {
    const next = scenarios.filter((s) => s.id !== id);
    setScenarios(next);
    try {
      localStorage.setItem(SCENARIO_STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };

  const handleAddCollege = (e: React.FormEvent) => {
    e.preventDefault();
    const numericMarks = Number(newCutoffMarks);
    if (!newCollege.trim() || !newBranch.trim() || !Number.isFinite(numericMarks)) return;
    const cutoffPct = clamp((numericMarks / spec.maxMarks) * 100, 10, 99);
    const entry: CollegeCutoff = {
      id: "custom_" + Date.now(),
      examSlug: spec.slug,
      college: newCollege.trim(),
      branch: newBranch.trim(),
      location: newLocation.trim() || "Custom Entry",
      cutoffPct: Math.round(cutoffPct * 10) / 10,
      isCustom: true,
    };
    const next = [...customColleges, entry];
    setCustomColleges(next);
    try {
      localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(next));
    } catch {}
    setNewCollege("");
    setNewBranch("");
    setNewLocation("");
    setNewCutoffMarks("");
    setShowAddModal(false);
  };

  const handleRemoveCustomCollege = (id: string) => {
    const next = customColleges.filter((c) => c.id !== id);
    setCustomColleges(next);
    try {
      localStorage.setItem(CUSTOM_STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };

  const scorePct = spec.maxMarks > 0 ? ((marks / spec.maxMarks) * 100).toFixed(1) : "0.0";

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-200 pb-5">
        <div className="space-y-1.5">
          <Link
            href="/study-corner"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-cyan-400 transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Corner
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Multi-Model Predictors
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-cyan-300">
              <Sparkles className="h-3 w-3" /> 4-Model Ensemble
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            Compare estimated ranks, percentiles, and Safe / Target / Reach colleges across 4 independent curves and {PREDICTOR_EXAMS.length} exams.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSaveScenario}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-900 hover:border-cyan-400/50 hover:text-cyan-200 transition"
        >
          <BookmarkPlus className="h-3.5 w-3.5 text-cyan-400" />
          Save Scenario
        </button>
      </div>

      {/* Modeled Estimate Callout */}
      <div className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-white/90 px-4 py-2.5 text-[11px] text-slate-600">
        <Info className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
        <span>
          Outputs below are approximate modeled estimates tuned to typical historical patterns and assumptions (candidate pool, shift difficulty, category, and quota adjustments vary each year and differ from official counseling cutoffs).
        </span>
      </div>

      {/* Exam Controls + Active Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Input Sliders & Filters */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
              <Sliders className="h-3.5 w-3.5" /> Parameters
            </span>
            <span className="text-[11px] font-mono text-slate-500">
              Pool: ~{spec.totalCandidates.toLocaleString("en-IN")}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1 sm:col-span-2">
              <label className="text-[11px] font-mono uppercase text-slate-600">Exam</label>
              <select
                value={selectedSlug}
                onChange={(e) => handleSelectExam(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 focus:border-cyan-400/60 focus:outline-none"
              >
                {PREDICTOR_EXAMS.map((ex) => (
                  <option key={ex.slug} value={ex.slug}>
                    {ex.name} (Max {ex.maxMarks})
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-slate-600">Shift Difficulty</label>
              <select
                value={shift}
                onChange={(e) => setShift(e.target.value as ShiftDifficulty)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-cyan-400/60 focus:outline-none"
              >
                <option value="tough">Tough Shift</option>
                <option value="moderate">Moderate Shift</option>
                <option value="easy">Easy Shift</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-slate-600">Trend Baseline</label>
              <select
                value={baselineYear}
                onChange={(e) => setBaselineYear(e.target.value as BaselineYear)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-cyan-400/60 focus:outline-none"
              >
                <option value="2024">2024 Baseline</option>
                <option value="2025">2025 Baseline</option>
                <option value="2026">2026 Projected</option>
              </select>
            </div>
          </div>

          {/* Marks Slider */}
          <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <label className="text-[11px] font-mono uppercase text-slate-600">
                Expected / Mock Score
              </label>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min={0}
                  max={spec.maxMarks}
                  value={marks}
                  onChange={(e) =>
                    setMarks(clamp(Number(e.target.value) || 0, 0, spec.maxMarks))
                  }
                  className="w-16 rounded-lg border border-slate-200 bg-white px-2 py-1 text-right font-mono text-sm font-bold text-cyan-300 focus:border-cyan-400 focus:outline-none"
                />
                <span className="font-mono text-xs text-slate-500">/ {spec.maxMarks}</span>
              </div>
            </div>
            <input
              type="range"
              min={0}
              max={spec.maxMarks}
              value={marks}
              onChange={(e) => setMarks(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
              <span>0</span>
              <span className="text-slate-700">{scorePct}% score</span>
              <span>{spec.maxMarks}</span>
            </div>
          </div>

          {/* Category + Quota */}
          <div className="space-y-2">
            <label className="text-[11px] font-mono uppercase text-slate-600">Category</label>
            <div className="grid grid-cols-5 gap-1">
              {(["GEN", "EWS", "OBC", "SC", "ST"] as CategoryKey[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg border py-1.5 text-[11px] font-mono font-semibold transition ${
                    category === cat
                      ? "border-cyan-400 bg-white text-black"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            <button
              type="button"
              onClick={() => setHomeStateQuota((v) => !v)}
              className={`rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition ${
                homeStateQuota
                  ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-200"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900"
              }`}
            >
              Home State: {homeStateQuota ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              onClick={() => setFemalePool((v) => !v)}
              className={`rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition ${
                femalePool
                  ? "border-fuchsia-400/50 bg-fuchsia-500/15 text-fuchsia-200"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900"
              }`}
            >
              Female Pool: {femalePool ? "ON" : "OFF"}
            </button>
            <button
              type="button"
              onClick={() => setPwdQuota((v) => !v)}
              className={`rounded-xl border px-2.5 py-2 text-[11px] font-semibold transition ${
                pwdQuota
                  ? "border-amber-400/50 bg-amber-500/15 text-amber-200"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:text-slate-900"
              }`}
            >
              PwD Quota: {pwdQuota ? "ON" : "OFF"}
            </button>
          </div>
        </div>

        {/* Right: Hero Readouts & 4-Model Selector Cards */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="rounded-2xl border border-cyan-400/35 bg-white p-5 shadow-[0_0_32px_-12px_rgba(34,211,238,0.3)] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-slate-600">
                <Calculator className="h-3.5 w-3.5 text-cyan-400" />
                Active Model: <span className="text-slate-900">{activeMetrics.label}</span>
              </span>
              {activeModel !== "ensemble" && (
                <button
                  type="button"
                  onClick={() => setActiveModel("ensemble")}
                  className="text-[11px] font-semibold text-cyan-300 hover:underline"
                >
                  Reset to Ensemble
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  Est. Percentile
                </p>
                <p className="mt-1 font-mono text-3xl font-bold text-slate-900">
                  ~{activeMetrics.percentile.toFixed(2)}
                  <span className="text-base text-cyan-400">%ile</span>
                </p>
                <p className="mt-1 text-[10px] font-mono text-slate-500">
                  Spread: {result.minPct.toFixed(1)} &ndash; {result.maxPct.toFixed(1)}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  Est. AIR Range
                </p>
                <p className="mt-1 font-mono text-2xl sm:text-3xl font-bold text-cyan-300">
                  ~{activeMetrics.rank.toLocaleString("en-IN")}
                </p>
                <p className="mt-1 text-[10px] font-mono text-slate-500">
                  CRL: {result.optRank.toLocaleString("en-IN")} &ndash; {result.consRank.toLocaleString("en-IN")}
                </p>
                {categoryRankMetrics.isReserved && (
                  <p className="mt-1.5 inline-flex items-center rounded-md border border-amber-400/35 bg-amber-500/10 px-2 py-0.5 text-[10px] font-mono font-semibold text-amber-300">
                    {categoryRankMetrics.label}: ~{categoryRankMetrics.estCatRank.toLocaleString("en-IN")}
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                  Next Milestone
                </p>
                {nextMilestone ? (
                  <>
                    <p className="mt-1 font-mono text-2xl font-bold text-emerald-300">
                      +{nextMilestone.delta} <span className="text-xs text-slate-600">marks</span>
                    </p>
                    <p className="mt-1 text-[10px] font-mono text-slate-500">
                      ~{nextMilestone.neededMarks} for {nextMilestone.targetPct}%ile
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mt-1 font-mono text-xl font-bold text-emerald-300">Top Band</p>
                    <p className="mt-1 text-[10px] font-mono text-slate-500">Above 99.5%ile est.</p>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* 4 Models Comparison Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {result.models.map((m) => {
              const selected = activeModel === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveModel(selected ? "ensemble" : m.id)}
                  className={`text-left rounded-2xl border p-4 transition ${
                    selected
                      ? "border-cyan-400/60 bg-indigo-50/60 shadow-[0_0_20px_-8px_rgba(34,211,238,0.4)]"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-900">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: m.color }}
                      />
                      {m.name}
                    </span>
                    <span className="rounded bg-slate-50 border border-slate-200 px-1.5 py-0.5 font-mono text-[10px] text-slate-600">
                      {Math.round(m.weight * 100)}% wt
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-lg font-bold text-slate-900">
                      ~{m.percentile.toFixed(2)}%
                    </span>
                    <span className="font-mono text-xs text-slate-700">
                      AIR ~{m.rank.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] text-slate-500 leading-snug">
                    {m.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Saved Scenarios Comparison */}
      {scenarios.length > 0 && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-slate-700">
              <GitCompare className="h-3.5 w-3.5 text-cyan-400" />
              Saved Scenarios ({scenarios.length}/4)
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {scenarios.map((sc) => (
              <div
                key={sc.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between gap-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-slate-900">{sc.examName}</p>
                    <p className="text-[10px] font-mono text-slate-500">
                      {sc.marks}/{sc.maxMarks} {"\u00B7"} {sc.shift} {"\u00B7"} {sc.category}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteScenario(sc.id)}
                    aria-label="Delete scenario"
                    className="text-slate-500 hover:text-rose-400"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="flex items-baseline justify-between font-mono">
                  <span className="text-sm font-bold text-cyan-300">~{sc.percentile.toFixed(2)}%</span>
                  <span className="text-[11px] text-slate-600">~{sc.rank.toLocaleString("en-IN")}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Multi-Model Curve & Recent Year Trends (#trends) */}
      <section
        id="trends"
        className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 space-y-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <h2 className="inline-flex items-center gap-2 font-display text-lg font-bold text-slate-900">
              <TrendingUp className="h-4 w-4 text-cyan-400" />
              Multi-Model Curve &amp; Recent Year Trends
            </h2>
            <p className="text-xs text-slate-600">
              Visual spread across all 4 mathematical models for {spec.name} ({shift} shift, {baselineYear} baseline).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono">
            <span className="inline-flex items-center gap-1.5 text-slate-900">
              <span className="h-0.5 w-4 bg-white inline-block" /> Ensemble
            </span>
            {result.models.map((m) => (
              <span key={m.id} className="inline-flex items-center gap-1.5 text-slate-700">
                <span
                  className="h-0.5 w-3 inline-block"
                  style={{ backgroundColor: m.color }}
                />
                {m.shortName}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          {/* Pure SVG Chart */}
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-slate-50 p-3 overflow-x-auto">
            <svg
              viewBox={`0 0 ${chartData.W} ${chartData.H}`}
              className="w-full min-w-[460px] h-auto"
              role="img"
              aria-label="Multi-model percentile curve chart"
            >
              {[0, 25, 50, 75, 100].map((pct) => {
                const y = chartData.padT + (1 - pct / 100) * chartData.plotH;
                return (
                  <g key={pct}>
                    <line
                      x1={chartData.padL}
                      x2={chartData.W - chartData.padR}
                      y1={y}
                      y2={y}
                      stroke="rgba(255,255,255,0.08)"
                      strokeWidth="1"
                    />
                    <text
                      x={chartData.padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      fill="#71717a"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {pct}%
                    </text>
                  </g>
                );
              })}

              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const mVal = Math.round(spec.maxMarks * frac);
                const x = chartData.padL + frac * chartData.plotW;
                return (
                  <text
                    key={frac}
                    x={x}
                    y={chartData.H - 8}
                    textAnchor="middle"
                    fill="#71717a"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    {mVal}
                  </text>
                );
              })}

              {chartData.lines.map((line) => (
                <polyline
                  key={line.id}
                  fill="none"
                  stroke={line.color}
                  strokeWidth={line.id === "ensemble" ? 2.6 : 1.5}
                  strokeOpacity={
                    activeModel === "ensemble" || activeModel === line.id ? 0.95 : 0.25
                  }
                  strokeDasharray={line.id === "ensemble" ? undefined : "4 2"}
                  points={line.pts}
                />
              ))}

              {/* Active score marker */}
              <line
                x1={chartData.markerX}
                x2={chartData.markerX}
                y1={chartData.padT}
                y2={chartData.H - chartData.padB}
                stroke="rgba(34,211,238,0.45)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
              <circle
                cx={chartData.markerX}
                cy={chartData.markerY}
                r="5"
                fill="#22d3ee"
                stroke="#000000"
                strokeWidth="2"
              />
            </svg>
          </div>

          {/* Multi-year trend milestones table */}
          <div className="lg:col-span-5 space-y-2">
            <p className="text-[11px] font-mono uppercase tracking-wider text-slate-600">
              Approx Marks for Key Milestones ({activeMetrics.label})
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-[10px] font-mono uppercase text-slate-500">
                    <th className="px-3 py-2.5">Target</th>
                    <th className="px-3 py-2.5">2024</th>
                    <th className="px-3 py-2.5">2025</th>
                    <th className="px-3 py-2.5 text-cyan-300">2026 Proj.</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 font-mono">
                  {yearlyTrends.map((row) => (
                    <tr key={row.pct} className="hover:bg-white/[0.03]">
                      <td className="px-3 py-2.5 font-semibold text-slate-900">
                        {row.pct}%ile
                      </td>
                      {row.byYear.map((cell) => (
                        <td
                          key={cell.yr}
                          className={`px-3 py-2.5 ${
                            cell.yr === baselineYear
                              ? "text-cyan-300 font-bold"
                              : "text-slate-600"
                          }`}
                        >
                          ~{cell.marks}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-[10px] text-slate-500">
              Shifts assume gradual year-over-year competition drift across recent sessions.
            </p>
          </div>
        </div>
      </section>

      {/* Safe / Target / Reach College Table (#table) */}
      <section
        id="table"
        className="scroll-mt-20 rounded-2xl border border-slate-200 bg-white p-5 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
          <div>
            <h2 className="inline-flex items-center gap-2 font-display text-lg font-bold text-slate-900">
              <Building className="h-4 w-4 text-cyan-400" />
              Safe / Target / Reach Colleges
            </h2>
            <p className="text-xs text-slate-600">
              {spec.name} {"\u00B7"} {category}
              {homeStateQuota ? " + Home State" : ""}
              {femalePool ? " + Female Pool" : ""}{pwdQuota ? " + PwD" : ""} {"\u00B7"} Typical approximate closing marks shown.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-black hover:bg-cyan-300 transition"
          >
            <Plus className="h-3.5 w-3.5" />
            Add College
          </button>
        </div>

        {/* Tier Filter & Search */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={collegeSearch}
              onChange={(e) => setCollegeSearch(e.target.value)}
              placeholder="Filter by college, branch (CSE, ECE, AI...), or location..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs sm:text-sm text-slate-900 placeholder:text-slate-500 focus:border-cyan-400/60 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
            {(
              [
                { id: "all", label: `All (${tierCounts.total})` },
                { id: "safe", label: `Safe (${tierCounts.safe})` },
                { id: "target", label: `Target (${tierCounts.target})` },
                { id: "reach", label: `Reach (${tierCounts.reach})` },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTierFilter(t.id)}
                className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
                  tierFilter === t.id
                    ? "bg-white text-black"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-[10px] font-mono uppercase tracking-wider text-slate-500">
                <th className="px-4 py-3">College</th>
                <th className="px-4 py-3">Branch</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3 text-right">Est. Cutoff</th>
                <th className="px-4 py-3 text-right">Margin</th>
                <th className="px-4 py-3 text-right">Status</th>
                <th className="px-3 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {visibleColleges.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-xs text-slate-500">
                    No colleges matched your filter. Try changing tier or adding a custom entry.
                  </td>
                </tr>
              ) : (
                visibleColleges.map((c) => (
                  <tr key={c.id} className="hover:bg-white/[0.03] transition">
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      {c.college}
                      {c.isCustom && (
                        <span className="ml-2 rounded border border-slate-200 bg-white/5 px-1.5 py-0.5 text-[9px] font-mono uppercase text-slate-600">
                          Custom
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{c.branch}</td>
                    <td className="px-4 py-3 text-slate-500 text-xs">{c.location}</td>
                    <td className="px-4 py-3 text-right font-mono text-zinc-200">
                      ~{c.cutoffMarks}
                    </td>
                    <td
                      className={`px-4 py-3 text-right font-mono font-semibold ${
                        c.margin >= 0 ? "text-emerald-300" : "text-rose-300"
                      }`}
                    >
                      {c.margin >= 0 ? `+${c.margin}` : c.margin}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {c.status === "safe" && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-mono font-semibold text-emerald-300">
                          <CheckCircle2 className="h-3 w-3" /> Safe
                        </span>
                      )}
                      {c.status === "target" && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 text-[10px] font-mono font-semibold text-amber-300">
                          <AlertCircle className="h-3 w-3" /> Target
                        </span>
                      )}
                      {c.status === "reach" && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-rose-400/35 bg-rose-500/15 px-2.5 py-0.5 text-[10px] font-mono font-semibold text-rose-300">
                          Reach
                        </span>
                      )}
                    </td>
                    <td className="px-3 py-3 text-right">
                      {c.isCustom && (
                        <button
                          type="button"
                          onClick={() => handleRemoveCustomCollege(c.id)}
                          aria-label={`Remove ${c.college}`}
                          className="rounded-lg p-1 text-slate-500 hover:bg-rose-500/15 hover:text-rose-300 transition"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add Custom College Modal */}
      {showAddModal && (
        <div
          onClick={() => setShowAddModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-50/85 p-4 backdrop-blur-sm"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAddCollege}
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="font-display text-base font-bold text-slate-900">
                Add Custom Target ({spec.name})
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-lg p-1 text-slate-600 hover:bg-white/10 hover:text-slate-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3">
              <input
                type="text"
                required
                value={newCollege}
                onChange={(e) => setNewCollege(e.target.value)}
                placeholder="College name (e.g., IIIT Hyderabad)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-cyan-400/60 focus:outline-none"
              />
              <input
                type="text"
                required
                value={newBranch}
                onChange={(e) => setNewBranch(e.target.value)}
                placeholder="Branch (e.g., Computer Science)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-cyan-400/60 focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder="City / State"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-900 focus:border-cyan-400/60 focus:outline-none"
                />
                <input
                  type="number"
                  required
                  min={1}
                  max={spec.maxMarks}
                  value={newCutoffMarks}
                  onChange={(e) => setNewCutoffMarks(e.target.value)}
                  placeholder={`Cutoff / ${spec.maxMarks}`}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm font-mono text-slate-900 focus:border-cyan-400/60 focus:outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-white/10 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-white px-5 py-2 text-xs font-semibold text-black hover:bg-cyan-300 transition"
              >
                Add Entry
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
// ===== [END SECTION] =====