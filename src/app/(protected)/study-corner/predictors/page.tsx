// ===== [SECTION: APP / study-corner / predictors / page] =====
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookmarkPlus,
  Building,
  Calculator,
  CheckCircle2,
  GitCompare,
  Info,
  MapPin,
  Plus,
  Search,
  ShieldCheck,
  Sliders,
  Sparkles,
  Trash2,
  TrendingUp,
  Users,
  X,
} from "lucide-react";

type ExamCurveKey = "jee-main" | "jee-advanced" | "bitsat" | "moderate" | "speed";
type ShiftDifficulty = "tough" | "moderate" | "easy";
type CategoryKey = "GEN" | "EWS" | "OBC" | "SC" | "ST";
type BaselineYear = "2024" | "2025" | "2026" | "2027";
type ModelId = "ensemble" | "empirical" | "logistic" | "normal" | "power";
type TierFilter = "all" | "safe" | "target" | "reach";

interface CollegeCutoff {
  id: string;
  examSlug: string;
  college: string;
  branch: string;
  cutoffPct: number; // GEN All-India Gender-Neutral closing score %
  location: string;
  state: string;
  supportsHomeState?: boolean;
  supportsFemalePool?: boolean;
  isCustom?: boolean;
}

interface ExamPredictorSpec {
  slug: string;
  name: string;
  maxMarks: number;
  defaultMarks: number;
  totalCandidates: number;
  curveKey: ExamCurveKey;
  hasNegativeMarking: boolean;
  supportsCategory: boolean;
  supportsHomeState: boolean;
  supportsFemalePool: boolean;
  counselingNote: string;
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
  homeStateQuota: boolean;
  femalePool: boolean;
  pwdQuota: boolean;
  percentile: number;
  crlRank: number;
  effectiveRank: number;
  safeCount: number;
  modelId: ModelId;
}

const CUSTOM_STORAGE_KEY = "vajra_custom_predictor_colleges_v1";
const SCENARIO_STORAGE_KEY = "virtus_predictor_scenarios_v2";

const HOME_STATES = [
  "Auto Match (Show HS Benefit)",
  "Telangana",
  "Andhra Pradesh",
  "Maharashtra",
  "Tamil Nadu",
  "Karnataka",
  "Uttar Pradesh",
  "Delhi",
  "Rajasthan",
  "West Bengal",
  "Kerala",
  "Gujarat",
  "Uttarakhand",
] as const;

// Realistic category closing score multipliers relative to GEN-Open
const CATEGORY_CUTOFF_MULT: Record<CategoryKey, number> = {
  GEN: 1.0,
  EWS: 0.935,
  OBC: 0.915,
  SC: 0.74,
  ST: 0.65,
};

// Realistic category rank density ratios vs CRL
const CATEGORY_RANK_RATIO: Record<CategoryKey, number> = {
  GEN: 1.0,
  EWS: 0.135,
  OBC: 0.275,
  SC: 0.068,
  ST: 0.024,
};

// Effective closing-rank expansion multipliers for counseling quotas
const CATEGORY_CLOSING_MULT: Record<CategoryKey, number> = {
  GEN: 1.0,
  EWS: 1.52,
  OBC: 1.72,
  SC: 4.8,
  ST: 8.5,
};

// Shift difficulty & year drift in % of max marks (tapered smoothly to 0 at 0% and 100%)
const SHIFT_CUTOFF_OFFSET: Record<ShiftDifficulty, number> = {
  tough: -5.8,
  moderate: 0,
  easy: 5.8,
};

const YEAR_CUTOFF_DRIFT: Record<BaselineYear, number> = {
  "2024": -1.4,
  "2025": -0.5,
  "2026": 0.4,
  "2027": 1.1,
};

const PREDICTOR_EXAMS: ExamPredictorSpec[] = [
  {
    slug: "jee-main",
    name: "JEE Main",
    maxMarks: 300,
    defaultMarks: 188,
    totalCandidates: 1585000,
    curveKey: "jee-main",
    hasNegativeMarking: true,
    supportsCategory: true,
    supportsHomeState: true,
    supportsFemalePool: true,
    counselingNote: "JoSAA / CSAB (50% NIT Home State + 20% Female Supernumerary + Category/PwD)",
  },
  {
    slug: "jee-advanced",
    name: "JEE Advanced",
    maxMarks: 360,
    defaultMarks: 145,
    totalCandidates: 192000,
    curveKey: "jee-advanced",
    hasNegativeMarking: true,
    supportsCategory: true,
    supportsHomeState: false,
    supportsFemalePool: true,
    counselingNote: "JoSAA IIT Seats (All-India Quota + 20% Female Supernumerary + Category/PwD)",
  },
  {
    slug: "bitsat",
    name: "BITSAT",
    maxMarks: 390,
    defaultMarks: 280,
    totalCandidates: 325000,
    curveKey: "bitsat",
    hasNegativeMarking: true,
    supportsCategory: false,
    supportsHomeState: false,
    supportsFemalePool: false,
    counselingNote: "Pure Merit Admission (No Category, Home State, or Gender Reservation)",
  },
  {
    slug: "tg-eapcet",
    name: "TG EAPCET",
    maxMarks: 160,
    defaultMarks: 95,
    totalCandidates: 250000,
    curveKey: "speed",
    hasNegativeMarking: false,
    supportsCategory: true,
    supportsHomeState: true,
    supportsFemalePool: true,
    counselingNote: "TG EAPCET Counseling (Local Area + 33% Women Horizontal + Category)",
  },
  {
    slug: "ap-eapcet",
    name: "AP EAPCET",
    maxMarks: 160,
    defaultMarks: 95,
    totalCandidates: 260000,
    curveKey: "speed",
    hasNegativeMarking: false,
    supportsCategory: true,
    supportsHomeState: true,
    supportsFemalePool: true,
    counselingNote: "AP EAPCET Counseling (AU/SVU Local Quota + 33% Women + Category)",
  },
  {
    slug: "mht-cet",
    name: "MHT CET",
    maxMarks: 200,
    defaultMarks: 135,
    totalCandidates: 380000,
    curveKey: "speed",
    hasNegativeMarking: false,
    supportsCategory: true,
    supportsHomeState: true,
    supportsFemalePool: true,
    counselingNote: "CAP Rounds (Maharashtra Domicile + 30% Ladies Reservation + Category)",
  },
  {
    slug: "viteee",
    name: "VITEEE",
    maxMarks: 125,
    defaultMarks: 82,
    totalCandidates: 220000,
    curveKey: "speed",
    hasNegativeMarking: false,
    supportsCategory: false,
    supportsHomeState: false,
    supportsFemalePool: false,
    counselingNote: "VIT Merit Rank & Fee Categories (Cat 1\u20135)",
  },
  {
    slug: "srmjeee",
    name: "SRMJEEE",
    maxMarks: 125,
    defaultMarks: 80,
    totalCandidates: 150000,
    curveKey: "speed",
    hasNegativeMarking: false,
    supportsCategory: false,
    supportsHomeState: false,
    supportsFemalePool: false,
    counselingNote: "SRMIST Merit Counseling across KTR, Ramapuram & AP Campuses",
  },
  {
    slug: "aeee",
    name: "AEEE (Amrita)",
    maxMarks: 300,
    defaultMarks: 170,
    totalCandidates: 90000,
    curveKey: "moderate",
    hasNegativeMarking: true,
    supportsCategory: false,
    supportsHomeState: true,
    supportsFemalePool: false,
    counselingNote: "CSAP Slab Counseling (Home State Slab Advantage Available)",
  },
  {
    slug: "met",
    name: "MET (Manipal)",
    maxMarks: 240,
    defaultMarks: 140,
    totalCandidates: 85000,
    curveKey: "moderate",
    hasNegativeMarking: true,
    supportsCategory: false,
    supportsHomeState: false,
    supportsFemalePool: false,
    counselingNote: "MAHE Merit Rank (MET Score + 12th Board Weightage)",
  },
  {
    slug: "comedk",
    name: "COMEDK UGET",
    maxMarks: 180,
    defaultMarks: 112,
    totalCandidates: 115000,
    curveKey: "moderate",
    hasNegativeMarking: false,
    supportsCategory: false,
    supportsHomeState: false,
    supportsFemalePool: false,
    counselingNote: "All-India Private Karnataka Engineering Merit Pool",
  },
  {
    slug: "kcet",
    name: "KCET",
    maxMarks: 180,
    defaultMarks: 118,
    totalCandidates: 240000,
    curveKey: "speed",
    hasNegativeMarking: false,
    supportsCategory: true,
    supportsHomeState: true,
    supportsFemalePool: true,
    counselingNote: "KEA Counseling (Karnataka Domicile + Category & Rural/Women Quotas)",
  },
  {
    slug: "wbjee",
    name: "WBJEE",
    maxMarks: 200,
    defaultMarks: 105,
    totalCandidates: 125000,
    curveKey: "moderate",
    hasNegativeMarking: true,
    supportsCategory: true,
    supportsHomeState: true,
    supportsFemalePool: true,
    counselingNote: "WBJEEB Counseling (90% WB Domicile at Jadavpur Univ + Category)",
  },
  {
    slug: "ugee",
    name: "IIIT-H UGEE",
    maxMarks: 150,
    defaultMarks: 92,
    totalCandidates: 35000,
    curveKey: "jee-advanced",
    hasNegativeMarking: true,
    supportsCategory: false,
    supportsHomeState: false,
    supportsFemalePool: true,
    counselingNote: "SUPR + REAP Cutoffs followed by Interview (Diversity Pool Supported)",
  },
  {
    slug: "keam",
    name: "KEAM",
    maxMarks: 480,
    defaultMarks: 280,
    totalCandidates: 110000,
    curveKey: "moderate",
    hasNegativeMarking: true,
    supportsCategory: true,
    supportsHomeState: true,
    supportsFemalePool: false,
    counselingNote: "CEE Kerala Engineering Rank & State Merit Quotas",
  },
  {
    slug: "gujcet",
    name: "GUJCET",
    maxMarks: 120,
    defaultMarks: 82,
    totalCandidates: 130000,
    curveKey: "speed",
    hasNegativeMarking: true,
    supportsCategory: true,
    supportsHomeState: true,
    supportsFemalePool: true,
    counselingNote: "ACPC Gujarat Counseling (Gujarat State Quota + Category)",
  },
  {
    slug: "kiitee",
    name: "KIITEE",
    maxMarks: 480,
    defaultMarks: 270,
    totalCandidates: 95000,
    curveKey: "speed",
    hasNegativeMarking: true,
    supportsCategory: false,
    supportsHomeState: false,
    supportsFemalePool: false,
    counselingNote: "KIIT University Merit Counseling",
  },
  {
    slug: "gitam-gat",
    name: "GITAM GAT",
    maxMarks: 200,
    defaultMarks: 132,
    totalCandidates: 75000,
    curveKey: "speed",
    hasNegativeMarking: false,
    supportsCategory: false,
    supportsHomeState: false,
    supportsFemalePool: false,
    counselingNote: "GITAM Merit Rank & Scholarship Slabs (100% / 75% / 50% / 25% Tuition Waiver across Vizag, Hyderabad & Bengaluru)",
  },
];

// Calibrated historical score-% -> percentile knots (exact 100% -> 100.000%ile)
const ANCHOR_CURVES: Record<ExamCurveKey, Array<[number, number]>> = {
  "jee-main": [
    [0, 10.5],
    [10.0, 48.0],
    [16.67, 68.5],
    [23.33, 81.2],
    [30.0, 88.8],
    [36.0, 93.15],
    [43.33, 96.05],
    [50.0, 97.55],
    [56.67, 98.48],
    [62.67, 99.02],
    [66.67, 99.32],
    [73.33, 99.65],
    [80.0, 99.85],
    [86.67, 99.945],
    [93.33, 99.986],
    [96.67, 99.996],
    [98.67, 99.999],
    [100.0, 100.0],
  ],
  "jee-advanced": [
    [0, 1.5],
    [12.0, 38.0],
    [20.0, 66.0],
    [28.0, 83.5],
    [33.3, 90.2],
    [40.0, 95.2],
    [46.0, 97.4],
    [55.0, 98.95],
    [65.0, 99.62],
    [75.0, 99.88],
    [85.0, 99.975],
    [93.0, 99.996],
    [100.0, 100.0],
  ],
  bitsat: [
    [0, 1.0],
    [25.0, 32.0],
    [40.0, 61.0],
    [52.0, 79.0],
    [62.0, 89.2],
    [68.0, 93.8],
    [75.0, 97.2],
    [81.0, 98.95],
    [86.0, 99.62],
    [91.0, 99.89],
    [96.0, 99.985],
    [100.0, 100.0],
  ],
  moderate: [
    [0, 4.0],
    [15.0, 44.0],
    [28.0, 72.5],
    [40.0, 87.5],
    [52.0, 94.8],
    [62.0, 97.9],
    [72.0, 99.25],
    [82.0, 99.80],
    [90.0, 99.95],
    [96.0, 99.994],
    [100.0, 100.0],
  ],
  speed: [
    [0, 1.0],
    [25.0, 34.0],
    [40.0, 62.0],
    [52.0, 79.5],
    [62.0, 89.8],
    [70.0, 95.1],
    [78.0, 98.0],
    [86.0, 99.32],
    [92.0, 99.82],
    [97.0, 99.975],
    [100.0, 100.0],
  ],
};

// Independently calibrated parameters for Logistic, Normal CDF, and Power-Tail per exam curve
const CURVE_PARAMS: Record<
  ExamCurveKey,
  { muLog: number; scaleLog: number; muNorm: number; sigmaNorm: number; gamma: number }
> = {
  "jee-main": { muLog: 18.2, scaleLog: 9.8, muNorm: 14.5, sigmaNorm: 21.0, gamma: 4.75 },
  "jee-advanced": { muLog: 14.0, scaleLog: 8.8, muNorm: 12.0, sigmaNorm: 17.8, gamma: 5.75 },
  bitsat: { muLog: 33.5, scaleLog: 11.4, muNorm: 32.5, sigmaNorm: 20.8, gamma: 2.95 },
  moderate: { muLog: 21.5, scaleLog: 10.6, muNorm: 19.5, sigmaNorm: 21.2, gamma: 4.0 },
  speed: { muLog: 33.8, scaleLog: 11.8, muNorm: 32.5, sigmaNorm: 21.2, gamma: 2.9 },
};

const COLLEGE_DATABASE: CollegeCutoff[] = [
  // JEE Main (NITs, IIITs, DTU/NSUT)
  { id: "nitt-cse", examSlug: "jee-main", college: "NIT Trichy", branch: "Computer Science (CSE)", cutoffPct: 76.5, location: "Tiruchirappalli, TN", state: "Tamil Nadu", supportsHomeState: true, supportsFemalePool: true },
  { id: "nitk-cse", examSlug: "jee-main", college: "NIT Surathkal", branch: "Computer Science (CSE)", cutoffPct: 74.5, location: "Mangaluru, KA", state: "Karnataka", supportsHomeState: true, supportsFemalePool: true },
  { id: "nitw-cse", examSlug: "jee-main", college: "NIT Warangal", branch: "Computer Science (CSE)", cutoffPct: 73.0, location: "Warangal, TS", state: "Telangana", supportsHomeState: true, supportsFemalePool: true },
  { id: "nitt-ece", examSlug: "jee-main", college: "NIT Trichy", branch: "Electronics & Comm. (ECE)", cutoffPct: 68.5, location: "Tiruchirappalli, TN", state: "Tamil Nadu", supportsHomeState: true, supportsFemalePool: true },
  { id: "iiita-it", examSlug: "jee-main", college: "IIIT Allahabad", branch: "Information Technology (IT)", cutoffPct: 67.5, location: "Prayagraj, UP", state: "Uttar Pradesh", supportsHomeState: false, supportsFemalePool: true },
  { id: "mnnit-cse", examSlug: "jee-main", college: "MNNIT Allahabad", branch: "Computer Science (CSE)", cutoffPct: 67.0, location: "Prayagraj, UP", state: "Uttar Pradesh", supportsHomeState: true, supportsFemalePool: true },
  { id: "nitw-ece", examSlug: "jee-main", college: "NIT Warangal", branch: "Electronics & Comm. (ECE)", cutoffPct: 65.5, location: "Warangal, TS", state: "Telangana", supportsHomeState: true, supportsFemalePool: true },
  { id: "mnit-cse", examSlug: "jee-main", college: "MNIT Jaipur", branch: "Computer Science (CSE)", cutoffPct: 64.5, location: "Jaipur, RJ", state: "Rajasthan", supportsHomeState: true, supportsFemalePool: true },
  { id: "dtu-cse", examSlug: "jee-main", college: "DTU Delhi", branch: "Computer Engineering", cutoffPct: 63.0, location: "New Delhi", state: "Delhi", supportsHomeState: true, supportsFemalePool: true },
  { id: "nitc-cse", examSlug: "jee-main", college: "NIT Calicut", branch: "Computer Science (CSE)", cutoffPct: 64.0, location: "Kozhikode, KL", state: "Kerala", supportsHomeState: true, supportsFemalePool: true },
  { id: "vnit-cse", examSlug: "jee-main", college: "VNIT Nagpur", branch: "Computer Science (CSE)", cutoffPct: 62.5, location: "Nagpur, MH", state: "Maharashtra", supportsHomeState: true, supportsFemalePool: true },
  { id: "nitw-eee", examSlug: "jee-main", college: "NIT Warangal", branch: "Electrical & Electronics (EEE)", cutoffPct: 58.0, location: "Warangal, TS", state: "Telangana", supportsHomeState: true, supportsFemalePool: true },
  { id: "vnit-ece", examSlug: "jee-main", college: "VNIT Nagpur", branch: "Electronics & Comm. (ECE)", cutoffPct: 56.5, location: "Nagpur, MH", state: "Maharashtra", supportsHomeState: true, supportsFemalePool: true },
  { id: "svnit-ece", examSlug: "jee-main", college: "SVNIT Surat", branch: "Electronics & Comm. (ECE)", cutoffPct: 54.0, location: "Surat, GJ", state: "Gujarat", supportsHomeState: true, supportsFemalePool: true },
  { id: "nit-dgp-ece", examSlug: "jee-main", college: "NIT Durgapur", branch: "Electronics & Comm. (ECE)", cutoffPct: 52.5, location: "Durgapur, WB", state: "West Bengal", supportsHomeState: true, supportsFemalePool: true },
  { id: "nitc-mech", examSlug: "jee-main", college: "NIT Calicut", branch: "Mechanical Engineering", cutoffPct: 50.0, location: "Kozhikode, KL", state: "Kerala", supportsHomeState: true, supportsFemalePool: true },
  { id: "nit-ap-cse", examSlug: "jee-main", college: "NIT Andhra Pradesh", branch: "Computer Science (CSE)", cutoffPct: 51.5, location: "Tadepalligudem, AP", state: "Andhra Pradesh", supportsHomeState: true, supportsFemalePool: true },

  // JEE Advanced
  { id: "iitb-cse", examSlug: "jee-advanced", college: "IIT Bombay", branch: "Computer Science (CSE)", cutoffPct: 79.0, location: "Mumbai, MH", state: "Maharashtra", supportsFemalePool: true },
  { id: "iitd-cse", examSlug: "jee-advanced", college: "IIT Delhi", branch: "Computer Science (CSE)", cutoffPct: 75.5, location: "New Delhi", state: "Delhi", supportsFemalePool: true },
  { id: "iitm-cse", examSlug: "jee-advanced", college: "IIT Madras", branch: "Computer Science (CSE)", cutoffPct: 73.5, location: "Chennai, TN", state: "Tamil Nadu", supportsFemalePool: true },
  { id: "iitd-mnc", examSlug: "jee-advanced", college: "IIT Delhi", branch: "Mathematics & Computing", cutoffPct: 68.0, location: "New Delhi", state: "Delhi", supportsFemalePool: true },
  { id: "iith-cse", examSlug: "jee-advanced", college: "IIT Hyderabad", branch: "Computer Science (CSE)", cutoffPct: 63.5, location: "Hyderabad, TS", state: "Telangana", supportsFemalePool: true },
  { id: "iith-ai", examSlug: "jee-advanced", college: "IIT Hyderabad", branch: "Artificial Intelligence", cutoffPct: 59.5, location: "Hyderabad, TS", state: "Telangana", supportsFemalePool: true },
  { id: "iitm-ee", examSlug: "jee-advanced", college: "IIT Madras", branch: "Electrical Engineering", cutoffPct: 56.0, location: "Chennai, TN", state: "Tamil Nadu", supportsFemalePool: true },
  { id: "iitkgp-ece", examSlug: "jee-advanced", college: "IIT Kharagpur", branch: "Electronics & ECE", cutoffPct: 53.0, location: "Kharagpur, WB", state: "West Bengal", supportsFemalePool: true },
  { id: "iitk-mech", examSlug: "jee-advanced", college: "IIT Kanpur", branch: "Mechanical Engineering", cutoffPct: 45.5, location: "Kanpur, UP", state: "Uttar Pradesh", supportsFemalePool: true },
  { id: "iitr-civil", examSlug: "jee-advanced", college: "IIT Roorkee", branch: "Civil Engineering", cutoffPct: 37.5, location: "Roorkee, UK", state: "Uttarakhand", supportsFemalePool: true },

  // BITSAT
  { id: "bits-pilani-cse", examSlug: "bitsat", college: "BITS Pilani", branch: "B.E. Computer Science", cutoffPct: 85.2, location: "Pilani, RJ", state: "Rajasthan" },
  { id: "bits-pilani-ece", examSlug: "bitsat", college: "BITS Pilani", branch: "B.E. Electronics & Comm.", cutoffPct: 80.5, location: "Pilani, RJ", state: "Rajasthan" },
  { id: "bits-goa-cse", examSlug: "bitsat", college: "BITS Goa", branch: "B.E. Computer Science", cutoffPct: 77.2, location: "Goa", state: "Goa" },
  { id: "bits-hyd-cse", examSlug: "bitsat", college: "BITS Hyderabad", branch: "B.E. Computer Science", cutoffPct: 75.8, location: "Hyderabad, TS", state: "Telangana" },
  { id: "bits-goa-ece", examSlug: "bitsat", college: "BITS Goa", branch: "B.E. Electronics & Comm.", cutoffPct: 70.5, location: "Goa", state: "Goa" },
  { id: "bits-hyd-msc", examSlug: "bitsat", college: "BITS Hyderabad", branch: "M.Sc. Economics Dual", cutoffPct: 67.2, location: "Hyderabad, TS", state: "Telangana" },

  // TG EAPCET
  { id: "jntuh-cse", examSlug: "tg-eapcet", college: "JNTUH College of Engg", branch: "Computer Science (CSE)", cutoffPct: 70.0, location: "Hyderabad", state: "Telangana", supportsHomeState: true, supportsFemalePool: true },
  { id: "ouce-cse", examSlug: "tg-eapcet", college: "Osmania Univ (OUCE)", branch: "Computer Science (CSE)", cutoffPct: 68.0, location: "Hyderabad", state: "Telangana", supportsHomeState: true, supportsFemalePool: true },
  { id: "cbit-cse", examSlug: "tg-eapcet", college: "CBIT Hyderabad", branch: "Computer Science (CSE)", cutoffPct: 65.0, location: "Hyderabad", state: "Telangana", supportsHomeState: true, supportsFemalePool: true },
  { id: "vnr-cse", examSlug: "tg-eapcet", college: "VNR VJIET Hyderabad", branch: "CSE / AI & ML", cutoffPct: 60.0, location: "Hyderabad", state: "Telangana", supportsHomeState: true, supportsFemalePool: true },
  { id: "vasavi-it", examSlug: "tg-eapcet", college: "Vasavi College of Engg", branch: "Information Technology", cutoffPct: 56.0, location: "Hyderabad", state: "Telangana", supportsHomeState: true, supportsFemalePool: true },
  { id: "griet-ece", examSlug: "tg-eapcet", college: "GRIET Hyderabad", branch: "ECE / Data Science", cutoffPct: 49.0, location: "Hyderabad", state: "Telangana", supportsHomeState: true, supportsFemalePool: true },

  // AP EAPCET
  { id: "au-vizag-cse", examSlug: "ap-eapcet", college: "Andhra Univ (AUE)", branch: "Computer Science (CSE)", cutoffPct: 68.0, location: "Visakhapatnam", state: "Andhra Pradesh", supportsHomeState: true, supportsFemalePool: true },
  { id: "jntuk-cse", examSlug: "ap-eapcet", college: "JNTUK Kakinada", branch: "Computer Science (CSE)", cutoffPct: 65.0, location: "Kakinada", state: "Andhra Pradesh", supportsHomeState: true, supportsFemalePool: true },
  { id: "svu-cse", examSlug: "ap-eapcet", college: "SVU Tirupati", branch: "Computer Science (CSE)", cutoffPct: 62.0, location: "Tirupati", state: "Andhra Pradesh", supportsHomeState: true, supportsFemalePool: true },
  { id: "vr-siddhartha-cse", examSlug: "ap-eapcet", college: "VR Siddhartha Engg", branch: "CSE / AI & DS", cutoffPct: 58.0, location: "Vijayawada", state: "Andhra Pradesh", supportsHomeState: true, supportsFemalePool: true },
  { id: "gvp-ece", examSlug: "ap-eapcet", college: "Gayatri Vidya Parishad", branch: "Electronics & Comm.", cutoffPct: 53.0, location: "Visakhapatnam", state: "Andhra Pradesh", supportsHomeState: true, supportsFemalePool: true },

  // MHT CET
  { id: "coep-cse", examSlug: "mht-cet", college: "COEP Tech Univ", branch: "Computer Engineering", cutoffPct: 86.0, location: "Pune", state: "Maharashtra", supportsHomeState: true, supportsFemalePool: true },
  { id: "vjti-cse", examSlug: "mht-cet", college: "VJTI Mumbai", branch: "Computer Engineering", cutoffPct: 85.0, location: "Mumbai", state: "Maharashtra", supportsHomeState: true, supportsFemalePool: true },
  { id: "spit-cse", examSlug: "mht-cet", college: "SPIT Mumbai", branch: "Computer Science (CSE)", cutoffPct: 78.0, location: "Mumbai", state: "Maharashtra", supportsHomeState: true, supportsFemalePool: true },
  { id: "pict-it", examSlug: "mht-cet", college: "PICT Pune", branch: "Information Technology", cutoffPct: 74.0, location: "Pune", state: "Maharashtra", supportsHomeState: true, supportsFemalePool: true },
  { id: "walchand-ece", examSlug: "mht-cet", college: "Walchand Sangli", branch: "Electronics & Comm.", cutoffPct: 64.0, location: "Sangli, MH", state: "Maharashtra", supportsHomeState: true, supportsFemalePool: true },

  // VITEEE / SRMJEEE / AEEE / MET / COMEDK / KCET / WBJEE / UGEE / KEAM / GUJCET / KIITEE
  { id: "vit-v-cse", examSlug: "viteee", college: "VIT Vellore", branch: "CSE (Cat 1\u20132 Target)", cutoffPct: 76.0, location: "Vellore, TN", state: "Tamil Nadu" },
  { id: "vit-v-ece", examSlug: "viteee", college: "VIT Vellore", branch: "ECE / AI Track", cutoffPct: 66.0, location: "Vellore, TN", state: "Tamil Nadu" },
  { id: "vit-c-cse", examSlug: "viteee", college: "VIT Chennai", branch: "Computer Science (CSE)", cutoffPct: 64.0, location: "Chennai, TN", state: "Tamil Nadu" },
  { id: "srm-ktr-cse", examSlug: "srmjeee", college: "SRM Kattankulathur", branch: "CSE (Core)", cutoffPct: 72.0, location: "Chennai, TN", state: "Tamil Nadu" },
  { id: "srm-ktr-ece", examSlug: "srmjeee", college: "SRM Kattankulathur", branch: "ECE", cutoffPct: 60.0, location: "Chennai, TN", state: "Tamil Nadu" },
  { id: "aeee-cbe-cse", examSlug: "aeee", college: "Amrita Coimbatore", branch: "Computer Science (CSE)", cutoffPct: 72.0, location: "Coimbatore, TN", state: "Tamil Nadu", supportsHomeState: true },
  { id: "aeee-blr-cse", examSlug: "aeee", college: "Amrita Bengaluru", branch: "Computer Science (CSE)", cutoffPct: 64.0, location: "Bengaluru, KA", state: "Karnataka", supportsHomeState: true },
  { id: "mit-mpl-cse", examSlug: "met", college: "MIT Manipal", branch: "Computer Science (CSE)", cutoffPct: 73.0, location: "Manipal, KA", state: "Karnataka" },
  { id: "mit-mpl-ece", examSlug: "met", college: "MIT Manipal", branch: "Electronics & Comm.", cutoffPct: 60.0, location: "Manipal, KA", state: "Karnataka" },
  { id: "rvce-cse", examSlug: "comedk", college: "RVCE Bengaluru", branch: "Computer Science (CSE)", cutoffPct: 78.0, location: "Bengaluru, KA", state: "Karnataka" },
  { id: "bmsce-cse", examSlug: "comedk", college: "BMSCE Bengaluru", branch: "Computer Science (CSE)", cutoffPct: 70.0, location: "Bengaluru, KA", state: "Karnataka" },
  { id: "msrit-ise", examSlug: "comedk", college: "MSRIT Bengaluru", branch: "Information Science", cutoffPct: 67.0, location: "Bengaluru, KA", state: "Karnataka" },
  { id: "kcet-rvce-cse", examSlug: "kcet", college: "RVCE Bengaluru", branch: "Computer Science (CSE)", cutoffPct: 82.0, location: "Bengaluru, KA", state: "Karnataka", supportsHomeState: true, supportsFemalePool: true },
  { id: "kcet-pes-cse", examSlug: "kcet", college: "PES University", branch: "Computer Science (CSE)", cutoffPct: 76.0, location: "Bengaluru, KA", state: "Karnataka", supportsHomeState: true, supportsFemalePool: true },
  { id: "ju-cse", examSlug: "wbjee", college: "Jadavpur University", branch: "Computer Science (CSE)", cutoffPct: 72.0, location: "Kolkata, WB", state: "West Bengal", supportsHomeState: true, supportsFemalePool: true },
  { id: "ju-etce", examSlug: "wbjee", college: "Jadavpur University", branch: "Electronics & Telecomm.", cutoffPct: 64.0, location: "Kolkata, WB", state: "West Bengal", supportsHomeState: true, supportsFemalePool: true },
  { id: "iiith-csd", examSlug: "ugee", college: "IIIT Hyderabad", branch: "B.Tech + MS (CSD)", cutoffPct: 72.0, location: "Hyderabad, TS", state: "Telangana", supportsFemalePool: true },
  { id: "iiith-ecd", examSlug: "ugee", college: "IIIT Hyderabad", branch: "B.Tech + MS (ECD)", cutoffPct: 65.0, location: "Hyderabad, TS", state: "Telangana", supportsFemalePool: true },
  { id: "cet-tvm-cse", examSlug: "keam", college: "CET Trivandrum", branch: "Computer Science (CSE)", cutoffPct: 74.0, location: "Thiruvananthapuram, KL", state: "Kerala", supportsHomeState: true },
  { id: "daiict-ict", examSlug: "gujcet", college: "DA-IICT Gandhinagar", branch: "ICT / MnC", cutoffPct: 82.0, location: "Gandhinagar, GJ", state: "Gujarat", supportsHomeState: true, supportsFemalePool: true },
  { id: "nirma-cse", examSlug: "gujcet", college: "Nirma University", branch: "Computer Science (CSE)", cutoffPct: 74.0, location: "Ahmedabad, GJ", state: "Gujarat", supportsHomeState: true, supportsFemalePool: true },
  { id: "kiit-cse", examSlug: "kiitee", college: "KIIT Bhubaneswar", branch: "Computer Science (CSE)", cutoffPct: 68.0, location: "Bhubaneswar, OD", state: "Odisha" },
  { id: "gitam-vzg-cse", examSlug: "gitam-gat", college: "GITAM Visakhapatnam", branch: "CSE (Core / AI & ML)", cutoffPct: 68.0, location: "Visakhapatnam, AP", state: "Andhra Pradesh" },
  { id: "gitam-hyd-cse", examSlug: "gitam-gat", college: "GITAM Hyderabad", branch: "Computer Science (CSE)", cutoffPct: 65.0, location: "Hyderabad, TS", state: "Telangana" },
  { id: "gitam-blr-cse", examSlug: "gitam-gat", college: "GITAM Bengaluru", branch: "Computer Science (CSE)", cutoffPct: 60.0, location: "Bengaluru, KA", state: "Karnataka" },
  { id: "gitam-hyd-ece", examSlug: "gitam-gat", college: "GITAM Hyderabad", branch: "Electronics & Comm. (ECE)", cutoffPct: 52.0, location: "Hyderabad, TS", state: "Telangana" },
];

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function normalCdf(z: number): number {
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

function interpolateAnchor(pct: number, curveKey: ExamCurveKey): number {
  const knots = ANCHOR_CURVES[curveKey];
  if (pct <= knots[0][0]) return knots[0][1];
  if (pct >= knots[knots.length - 1][0]) return knots[knots.length - 1][1];
  for (let i = 1; i < knots.length; i++) {
    const [x0, y0] = knots[i - 1];
    const [x1, y1] = knots[i];
    if (pct <= x1) {
      const t = (pct - x0) / (x1 - x0);
      return y0 + t * (y1 - y0);
    }
  }
  return 100.0;
}

function percentileToRank(percentile: number, totalCandidates: number): number {
  if (percentile >= 99.9999) return 1;
  const raw = Math.round(totalCandidates * (1 - percentile / 100));
  return Math.max(1, Math.min(totalCandidates, raw));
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

  // Exact boundary guarantee: full marks = 100.000%ile / AIR 1 across every single model
  if (rawPct >= 99.999) {
    const perfectModels: ModelOutput[] = [
      { id: "empirical", name: "Empirical Anchor Curve", shortName: "Empirical", color: "#22d3ee", weight: 0.4, description: "Piecewise interpolation across verified historical score-percentile knots.", percentile: 100, rank: 1 },
      { id: "logistic", name: "Logistic S-Curve Model", shortName: "Logistic", color: "#818cf8", weight: 0.2, description: "Calibrated sigmoidal CDF capturing dense mid-band score clustering.", percentile: 100, rank: 1 },
      { id: "normal", name: "Gaussian Normal Model", shortName: "Normal CDF", color: "#34d399", weight: 0.2, description: "Normalized score distribution tuned for upper-tail compression.", percentile: 100, rank: 1 },
      { id: "power", name: "Power-Tail Competition", shortName: "Power-Tail", color: "#f59e0b", weight: 0.2, description: "Power-law competition model calibrated for top-1% crowding.", percentile: 100, rank: 1 },
    ];
    return {
      models: perfectModels,
      ensemblePct: 100,
      ensembleRank: 1,
      optRank: 1,
      consRank: 1,
      minPct: 100,
      maxPct: 100,
    };
  }

  // Smooth sine taper: shift & year drift peak in mid-band and converge cleanly to 0 at 0% and 100%
  const taper = Math.sin(Math.PI * (rawPct / 100));
  const effPct = clamp(
    rawPct - (SHIFT_CUTOFF_OFFSET[shift] + YEAR_CUTOFF_DRIFT[year]) * taper,
    0,
    100
  );
  const params = CURVE_PARAMS[spec.curveKey];

  // 1. Empirical Anchor
  const empiricalPct = clamp(interpolateAnchor(effPct, spec.curveKey), 0.5, 100);

  // 2. Normalized Logistic S-Curve (strictly hits 100 at effPct=100)
  const rawLog = (x: number) => 1 / (1 + Math.exp(-(x - params.muLog) / params.scaleLog));
  const logMax = rawLog(100);
  const logisticPct = clamp((rawLog(effPct) / logMax) * 100, 0.5, 100);

  // 3. Normalized Gaussian Normal CDF (strictly hits 100 at effPct=100)
  const normMax = normalCdf((100 - params.muNorm) / params.sigmaNorm);
  const normalPct = clamp((normalCdf((effPct - params.muNorm) / params.sigmaNorm) / normMax) * 100, 0.5, 100);

  // 4. Power-Tail Competition Model (strictly hits 100 at effPct=100)
  const powerPct = clamp(100 * (1 - Math.pow(1 - effPct / 100, params.gamma)), 0.5, 100);

  const models: ModelOutput[] = [
    {
      id: "empirical",
      name: "Empirical Anchor Curve",
      shortName: "Empirical",
      color: "#22d3ee",
      weight: 0.4,
      description: "Piecewise interpolation across verified historical score-percentile knots.",
      percentile: empiricalPct,
      rank: percentileToRank(empiricalPct, spec.totalCandidates),
    },
    {
      id: "logistic",
      name: "Logistic S-Curve Model",
      shortName: "Logistic",
      color: "#818cf8",
      weight: 0.2,
      description: "Calibrated sigmoidal CDF capturing dense mid-band score clustering.",
      percentile: logisticPct,
      rank: percentileToRank(logisticPct, spec.totalCandidates),
    },
    {
      id: "normal",
      name: "Gaussian Normal Model",
      shortName: "Normal CDF",
      color: "#34d399",
      weight: 0.2,
      description: "Normalized score distribution tuned for upper-tail compression.",
      percentile: normalPct,
      rank: percentileToRank(normalPct, spec.totalCandidates),
    },
    {
      id: "power",
      name: "Power-Tail Competition",
      shortName: "Power-Tail",
      color: "#f59e0b",
      weight: 0.2,
      description: "Power-law competition model calibrated for top-1% crowding.",
      percentile: powerPct,
      rank: percentileToRank(powerPct, spec.totalCandidates),
    },
  ];

  const ensemblePct = clamp(
    models.reduce((acc, m) => acc + m.percentile * m.weight, 0),
    0.5,
    100
  );
  const minPct = Math.min(...models.map((m) => m.percentile));
  const maxPct = Math.max(...models.map((m) => m.percentile));

  return {
    models,
    ensemblePct,
    ensembleRank: percentileToRank(ensemblePct, spec.totalCandidates),
    optRank: percentileToRank(maxPct, spec.totalCandidates),
    consRank: percentileToRank(minPct, spec.totalCandidates),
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

function formatPercentile(p: number): string {
  if (p >= 99.999) return "100.00";
  if (p >= 99.9) return p.toFixed(3);
  return p.toFixed(2);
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
  const [baselineYear, setBaselineYear] = useState<BaselineYear>("2027");
  const [activeModel, setActiveModel] = useState<ModelId>("ensemble");
  const [homeStateQuota, setHomeStateQuota] = useState<boolean>(false);
  const [selectedHomeState, setSelectedHomeState] = useState<string>(HOME_STATES[0]);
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
          setCustomColleges(parsed.map((c) => ({ ...c, isCustom: true, state: c.state || c.location || "Other" })));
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
    if (next) {
      setMarks(next.defaultMarks);
      if (!next.supportsCategory) setCategory("GEN");
      if (!next.supportsHomeState) setHomeStateQuota(false);
      if (!next.supportsFemalePool) setFemalePool(false);
    }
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

  // Dynamic Quota & Counseling Advantage Engine (immediately responds to Category, Female, Home State, PwD)
  const quotaMetrics = useMemo(() => {
    const activeCat: CategoryKey = spec.supportsCategory ? category : "GEN";
    const activeHS = spec.supportsHomeState && homeStateQuota;
    const activeFemale = spec.supportsFemalePool && femalePool;
    const activePwd = spec.supportsCategory && pwdQuota;

    const catRatio = CATEGORY_RANK_RATIO[activeCat] * (activePwd ? 0.035 : 1);
    const estCatRank = activeMetrics.rank <= 1 ? 1 : Math.max(1, Math.round(activeMetrics.rank * catRatio));
    const optCatRank = result.optRank <= 1 ? 1 : Math.max(1, Math.round(result.optRank * catRatio));
    const consCatRank = Math.max(estCatRank, Math.round(result.consRank * catRatio));

    // Effective seat-allotment advantage multiplier (how much further your CRL stretches in counseling)
    let seatBoostFactor = 1.0;
    const activeTags: string[] = [];

    if (activeCat !== "GEN") {
      seatBoostFactor *= CATEGORY_CLOSING_MULT[activeCat];
      activeTags.push(`${activeCat} Quota`);
    }
    if (activeHS) {
      seatBoostFactor *= 1.45;
      activeTags.push(
        selectedHomeState === HOME_STATES[0] ? "Home State (50%)" : `HS: ${selectedHomeState}`
      );
    }
    if (activeFemale) {
      seatBoostFactor *= 1.62;
      activeTags.push("Female Pool (20%)");
    }
    if (activePwd) {
      seatBoostFactor *= 6.5;
      activeTags.push("PwD (5%)");
    }

    const effectiveCounselingRank =
      activeMetrics.rank <= 1
        ? 1
        : Math.max(1, Math.round(activeMetrics.rank / Math.pow(seatBoostFactor, 0.72)));

    const label =
      activeCat === "GEN" && !activePwd
        ? activeFemale || activeHS
          ? "Effective Seat Rank"
          : "CRL (Open)"
        : `${activeCat}${activePwd ? "-PwD" : ""} Rank`;

    return {
      activeCat,
      activeHS,
      activeFemale,
      activePwd,
      hasAnyQuota: activeTags.length > 0,
      activeTags,
      label,
      estCatRank,
      optCatRank,
      consCatRank,
      effectiveCounselingRank,
      seatBoostFactor,
    };
  }, [
    spec,
    category,
    homeStateQuota,
    selectedHomeState,
    femalePool,
    pwdQuota,
    activeMetrics.rank,
    result.optRank,
    result.consRank,
  ]);

  const nextMilestone = useMemo(() => {
    const targets = [85, 90, 95, 97, 98, 99, 99.5, 99.9, 100];
    const nextT = targets.find((t) => t > activeMetrics.percentile + 0.01);
    if (!nextT) return null;
    const needed = marksForTargetPct(nextT, spec, shift, baselineYear, activeModel);
    return { targetPct: nextT, neededMarks: needed, delta: Math.max(0, needed - marks) };
  }, [activeMetrics.percentile, spec, shift, baselineYear, activeModel, marks]);

  const chartData = useMemo(() => {
    const W = 640;
    const H = 240;
    const padL = 44;
    const padR = 16;
    const padT = 16;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const steps = 30;

    const toX = (m: number) => padL + (m / spec.maxMarks) * plotW;
    const toY = (pct: number) => padT + (1 - pct / 100) * plotH;

    const samplePoints = Array.from({ length: steps + 1 }, (_, i) => {
      const m = Math.round((spec.maxMarks * i) / steps);
      return { m, r: computeAllModels(m, spec, shift, baselineYear) };
    });

    const lines = [
      { id: "empirical", color: "#22d3ee", pts: samplePoints.map((s) => `${toX(s.m).toFixed(1)},${toY(s.r.models[0].percentile).toFixed(1)}`).join(" ") },
      { id: "logistic", color: "#818cf8", pts: samplePoints.map((s) => `${toX(s.m).toFixed(1)},${toY(s.r.models[1].percentile).toFixed(1)}`).join(" ") },
      { id: "normal", color: "#34d399", pts: samplePoints.map((s) => `${toX(s.m).toFixed(1)},${toY(s.r.models[2].percentile).toFixed(1)}`).join(" ") },
      { id: "power", color: "#f59e0b", pts: samplePoints.map((s) => `${toX(s.m).toFixed(1)},${toY(s.r.models[3].percentile).toFixed(1)}`).join(" ") },
      { id: "ensemble", color: "#ffffff", pts: samplePoints.map((s) => `${toX(s.m).toFixed(1)},${toY(s.r.ensemblePct).toFixed(1)}`).join(" ") },
    ];

    return { W, H, padL, padR, padT, padB, plotW, plotH, lines, markerX: toX(marks), markerY: toY(activeMetrics.percentile) };
  }, [spec, shift, baselineYear, marks, activeMetrics.percentile]);

  const yearlyTrends = useMemo(() => {
    const milestones = [90, 95, 98, 99, 99.5];
    const years: BaselineYear[] = ["2024", "2025", "2026"];
    return milestones.map((pct) => ({
      pct,
      byYear: years.map((yr) => ({
        yr,
        marks: marksForTargetPct(pct, spec, shift, yr, activeModel),
      })),
    }));
  }, [spec, shift, activeModel]);

  // Quota-aware College & Closing Rank Predictions
  const colleges = useMemo(() => {
    const combined = [...COLLEGE_DATABASE, ...customColleges].filter(
      (c) => c.examSlug === spec.slug
    );
    const safeBand = Math.max(4, Math.round(spec.maxMarks * 0.025));
    const targetBand = Math.max(4, Math.round(spec.maxMarks * 0.025));

    return combined
      .map((c) => {
        const appliedQuotas: string[] = [];

        const catMult = spec.supportsCategory ? CATEGORY_CUTOFF_MULT[quotaMetrics.activeCat] : 1.0;
        if (quotaMetrics.activeCat !== "GEN") appliedQuotas.push(quotaMetrics.activeCat);

        const hsMatches =
          quotaMetrics.activeHS &&
          Boolean(c.supportsHomeState) &&
          (selectedHomeState === HOME_STATES[0] || c.state.toLowerCase() === selectedHomeState.toLowerCase());
        const hsAdj = hsMatches ? -4.2 : 0;
        if (hsMatches) appliedQuotas.push("HS");

        const femMatches = quotaMetrics.activeFemale && Boolean(c.supportsFemalePool);
        const femAdj = femMatches ? -4.8 : 0;
        if (femMatches) appliedQuotas.push("Female");

        const pwdAdj = quotaMetrics.activePwd ? -18.5 : 0;
        if (quotaMetrics.activePwd) appliedQuotas.push("PwD");

        const taper = Math.sin(Math.PI * (c.cutoffPct / 100));
        const shiftYearAdj = (SHIFT_CUTOFF_OFFSET[shift] + YEAR_CUTOFF_DRIFT[baselineYear]) * taper;

        const effCutoffPct = clamp(
          c.cutoffPct * catMult + hsAdj + femAdj + pwdAdj + shiftYearAdj,
          12,
          98
        );
        const cutoffMarks = Math.round((effCutoffPct / 100) * spec.maxMarks);
        const cutoffModel = computeAllModels(cutoffMarks, spec, shift, baselineYear);
        const closingCrlRank = cutoffModel.ensembleRank;
        const margin = marks - cutoffMarks;

        const status: "safe" | "target" | "reach" =
          margin >= safeBand ? "safe" : margin >= -targetBand ? "target" : "reach";

        return {
          ...c,
          effCutoffPct,
          cutoffMarks,
          closingCrlRank,
          margin,
          status,
          appliedQuotas,
        };
      })
      .sort((a, b) => b.cutoffMarks - a.cutoffMarks);
  }, [customColleges, spec, quotaMetrics, selectedHomeState, shift, baselineYear, marks]);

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
      category: quotaMetrics.activeCat,
      year: baselineYear,
      homeStateQuota: quotaMetrics.activeHS,
      femalePool: quotaMetrics.activeFemale,
      pwdQuota: quotaMetrics.activePwd,
      percentile: Number(activeMetrics.percentile.toFixed(2)),
      crlRank: activeMetrics.rank,
      effectiveRank: quotaMetrics.effectiveCounselingRank,
      safeCount: tierCounts.safe,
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
      state: newLocation.trim() || "Other",
      cutoffPct: Math.round(cutoffPct * 10) / 10,
      supportsHomeState: true,
      supportsFemalePool: true,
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
    <div className="mx-auto max-w-6xl px-3 sm:px-6 py-5 sm:py-7 space-y-6 pb-16">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1.5">
          <Link
            href="/home"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Dashboard</Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Multi-Model Predictors
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/35 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-300">
              <Sparkles className="h-3 w-3" /> Calibrated 4-Model Ensemble
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            High-precision score-to-percentile, CRL + Category rank, and quota-sensitive Safe / Target / Reach college predictor across 18 exams (2024\u20132027 calibrated).
          </p>
        </div>

        <button
          type="button"
          onClick={handleSaveScenario}
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#0b1324] px-3.5 py-2 text-xs font-semibold text-white hover:border-cyan-400/50 hover:bg-[#101c35] transition"
        >
          <BookmarkPlus className="h-4 w-4 text-cyan-400" /> Save Scenario
        </button>
      </div>

      {/* Counseling context bar */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-[#0b1324]/80 px-4 py-3 text-xs text-slate-300">
        <Info className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
        <p>
          <strong className="text-white">{spec.name} Counseling Basis:</strong> {spec.counselingNote}. All 4 statistical models converge strictly at full score ({spec.maxMarks}/{spec.maxMarks} \u2192 100.00%ile / AIR 1) and adjust dynamically for shift difficulty and reservation rules.
        </p>
      </div>

      {/* Top Grid: Parameters + Active Model Live Output */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: Controls Panel */}
        <section className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#0b1324] p-5 space-y-5 shadow-xl">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-cyan-300">
              <Sliders className="h-4 w-4" /> Parameters
            </h2>
            <span className="font-mono text-[11px] text-slate-400">
              Pool: ~{spec.totalCandidates.toLocaleString("en-IN")}
            </span>
          </div>

          {/* Exam Selector */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
              Exam
            </label>
            <select
              value={selectedSlug}
              onChange={(e) => handleSelectExam(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-[#070b14] px-3.5 py-2.5 text-sm font-semibold text-white focus:border-cyan-400 focus:outline-none"
            >
              {PREDICTOR_EXAMS.map((ex) => (
                <option key={ex.slug} value={ex.slug} className="bg-[#070b14] text-white">
                  {ex.name} (Max {ex.maxMarks})
                </option>
              ))}
            </select>
          </div>

          {/* Shift Difficulty & Year Baseline */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Shift Difficulty
              </label>
              <select
                value={shift}
                onChange={(e) => setShift(e.target.value as ShiftDifficulty)}
                className="w-full rounded-xl border border-white/15 bg-[#070b14] px-3 py-2 text-xs font-semibold text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="tough" className="bg-[#070b14]">Tough Shift</option>
                <option value="moderate" className="bg-[#070b14]">Moderate Shift</option>
                <option value="easy" className="bg-[#070b14]">Easy Shift</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
                Trend Baseline
              </label>
              <select
                value={baselineYear}
                onChange={(e) => setBaselineYear(e.target.value as BaselineYear)}
                className="w-full rounded-xl border border-white/15 bg-[#070b14] px-3 py-2 text-xs font-semibold text-white focus:border-cyan-400 focus:outline-none"
              >
                <option value="2024" className="bg-[#070b14]">2024 Actual</option>
                <option value="2025" className="bg-[#070b14]">2025 Actual</option>
                <option value="2026" className="bg-[#070b14]">2026 Actual</option>
                <option value="2027" className="bg-[#070b14]">2027 Projected</option>
              </select>
            </div>
          </div>

          {/* Expected Score Slider + Direct Numeric Input */}
          <div className="rounded-xl border border-white/10 bg-[#070b14] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Expected / Mock Score
              </span>
              <div className="flex items-center gap-1.5">
                <input
                  type="number"
                  min={0}
                  max={spec.maxMarks}
                  value={marks}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setMarks(Number.isFinite(v) ? clamp(Math.round(v), 0, spec.maxMarks) : 0);
                  }}
                  className="w-20 rounded-lg border border-cyan-400/40 bg-[#0b1324] px-2.5 py-1 text-right font-mono text-sm font-bold text-cyan-300 focus:border-cyan-400 focus:outline-none"
                />
                <span className="font-mono text-xs text-slate-400">/ {spec.maxMarks}</span>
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
            <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span>0</span>
              <span className="text-cyan-300 font-semibold">{scorePct}% score</span>
              <span>{spec.maxMarks}</span>
            </div>
          </div>

          {/* Category Buttons (Fixed High-Contrast Active State) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                Category
              </span>
              {!spec.supportsCategory && (
                <span className="text-[10px] text-amber-300">Pure merit exam</span>
              )}
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {(["GEN", "EWS", "OBC", "SC", "ST"] as CategoryKey[]).map((cat) => {
                const active = quotaMetrics.activeCat === cat;
                const disabled = !spec.supportsCategory && cat !== "GEN";
                return (
                  <button
                    key={cat}
                    type="button"
                    disabled={disabled}
                    onClick={() => setCategory(cat)}
                    className={`rounded-xl border py-2 text-xs font-bold transition ${
                      active
                        ? "border-cyan-400 bg-cyan-500/20 text-cyan-200 shadow-[0_0_14px_-4px_rgba(34,211,238,0.65)]"
                        : "border-white/10 bg-[#070b14] text-slate-300 hover:border-white/25 hover:text-white"
                    } disabled:opacity-35 disabled:cursor-not-allowed`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quota Toggles: Home State, Female Pool, PwD */}
          <div className="space-y-2.5">
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                disabled={!spec.supportsHomeState}
                onClick={() => setHomeStateQuota((v) => !v)}
                className={`rounded-xl border px-2 py-2.5 text-[11px] font-bold transition ${
                  quotaMetrics.activeHS
                    ? "border-emerald-400 bg-emerald-500/20 text-emerald-200 shadow-[0_0_12px_-4px_rgba(52,211,153,0.6)]"
                    : "border-white/10 bg-[#070b14] text-slate-300 hover:border-white/25 hover:text-white"
                } disabled:opacity-35 disabled:cursor-not-allowed`}
              >
                Home State: {quotaMetrics.activeHS ? "ON" : "OFF"}
              </button>

              <button
                type="button"
                disabled={!spec.supportsFemalePool}
                onClick={() => setFemalePool((v) => !v)}
                className={`rounded-xl border px-2 py-2.5 text-[11px] font-bold transition ${
                  quotaMetrics.activeFemale
                    ? "border-pink-400 bg-pink-500/20 text-pink-200 shadow-[0_0_12px_-4px_rgba(244,114,182,0.6)]"
                    : "border-white/10 bg-[#070b14] text-slate-300 hover:border-white/25 hover:text-white"
                } disabled:opacity-35 disabled:cursor-not-allowed`}
              >
                Female Pool: {quotaMetrics.activeFemale ? "ON" : "OFF"}
              </button>

              <button
                type="button"
                disabled={!spec.supportsCategory}
                onClick={() => setPwdQuota((v) => !v)}
                className={`rounded-xl border px-2 py-2.5 text-[11px] font-bold transition ${
                  quotaMetrics.activePwd
                    ? "border-violet-400 bg-violet-500/20 text-violet-200 shadow-[0_0_12px_-4px_rgba(167,139,250,0.6)]"
                    : "border-white/10 bg-[#070b14] text-slate-300 hover:border-white/25 hover:text-white"
                } disabled:opacity-35 disabled:cursor-not-allowed`}
              >
                PwD Quota: {quotaMetrics.activePwd ? "ON" : "OFF"}
              </button>
            </div>

            {quotaMetrics.activeHS && (
              <div className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-3 space-y-1.5">
                <label className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-200">
                  <MapPin className="h-3.5 w-3.5" /> Select Your Home State (50% State Quota)
                </label>
                <select
                  value={selectedHomeState}
                  onChange={(e) => setSelectedHomeState(e.target.value)}
                  className="w-full rounded-lg border border-emerald-400/30 bg-[#070b14] px-3 py-1.5 text-xs font-medium text-white focus:border-emerald-400 focus:outline-none"
                >
                  {HOME_STATES.map((st) => (
                    <option key={st} value={st} className="bg-[#070b14]">
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </section>

        {/* Right: Active Model Summary + 4 Individual Model Cards */}
        <section className="lg:col-span-7 space-y-4">
          <div className="rounded-2xl border border-cyan-400/35 bg-gradient-to-br from-[#0b1529] via-[#0b1324] to-[#081020] p-5 shadow-xl space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Calculator className="h-4 w-4 text-cyan-400" />
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-300">
                  Active Model: {activeMetrics.label}
                </span>
              </div>
              {activeModel !== "ensemble" && (
                <button
                  type="button"
                  onClick={() => setActiveModel("ensemble")}
                  className="rounded-lg border border-cyan-400/35 bg-cyan-500/15 px-2.5 py-1 text-[11px] font-semibold text-cyan-200 hover:bg-cyan-500/25"
                >
                  Reset to Ensemble
                </button>
              )}
            </div>

            {/* Primary Live Readout Grid */}
            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-white/10 bg-[#070b14]/90 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Est. Percentile
                </p>
                <p className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold text-white">
                  {formatPercentile(activeMetrics.percentile)}
                  <span className="text-sm font-bold text-cyan-400">%ile</span>
                </p>
                <p className="mt-1 font-mono text-[10px] text-slate-400">
                  Spread: {formatPercentile(result.minPct)} ? {formatPercentile(result.maxPct)}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#070b14]/90 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {quotaMetrics.activeCat !== "GEN" || quotaMetrics.activePwd
                    ? quotaMetrics.label
                    : "Estimated CRL AIR"}
                </p>
                <p className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold text-cyan-300">
                  {quotaMetrics.activeCat !== "GEN" || quotaMetrics.activePwd
                    ? `~${quotaMetrics.estCatRank.toLocaleString("en-IN")}`
                    : activeMetrics.rank === 1
                    ? "AIR 1"
                    : `~${activeMetrics.rank.toLocaleString("en-IN")}`}
                </p>
                <p className="mt-1 font-mono text-[10px] text-slate-400">
                  {quotaMetrics.activeCat !== "GEN" || quotaMetrics.activePwd
                    ? `CRL: ${activeMetrics.rank === 1 ? "AIR 1" : "~" + activeMetrics.rank.toLocaleString("en-IN")}`
                    : `Band: ${result.optRank.toLocaleString("en-IN")} ? ${result.consRank.toLocaleString("en-IN")}`}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#070b14]/90 p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  {nextMilestone ? "Next Milestone" : "Peak Band"}
                </p>
                {nextMilestone ? (
                  <>
                    <p className="mt-1 font-mono text-2xl sm:text-3xl font-extrabold text-emerald-300">
                      +{nextMilestone.delta}
                      <span className="ml-1 text-xs font-semibold text-slate-300">marks</span>
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-slate-400">
                      ~{nextMilestone.neededMarks} for {nextMilestone.targetPct}%ile
                    </p>
                  </>
                ) : (
                  <>
                    <p className="mt-1 font-mono text-2xl font-extrabold text-amber-300">Top AIR 1</p>
                    <p className="mt-1 font-mono text-[10px] text-slate-400">Maximum Score Achieved</p>
                  </>
                )}
              </div>
            </div>

            {/* Live Quota & Counseling $1 - $2 updates immediately when Category/HS/Female/PwD changes */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#070b14]/85 px-3.5 py-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                <span className="font-semibold text-slate-300">Active Quotas:</span>
                {quotaMetrics.hasAnyQuota ? (
                  quotaMetrics.activeTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-cyan-400/35 bg-cyan-500/15 px-2 py-0.5 font-mono text-[10px] font-bold text-cyan-200"
                    >
                      {tag}
                    </span>
                  ))
                ) : (
                  <span className="font-mono text-[11px] text-slate-400">GEN · All-India · Gender-Neutral</span>
                )}
              </div>

              <div className="flex items-center gap-3 font-mono text-[11px]">
                {quotaMetrics.hasAnyQuota && (
                  <span className="text-emerald-300 font-bold">
                    Effective Seat Rank: ~{quotaMetrics.effectiveCounselingRank.toLocaleString("en-IN")}
                  </span>
                )}
                <span className="text-slate-300">
                  <strong className="text-emerald-300">{tierCounts.safe}</strong> Safe ?{" "}
                  <strong className="text-amber-300">{tierCounts.target}</strong> Target ?{" "}
                  <strong className="text-rose-300">{tierCounts.reach}</strong> Reach
                </span>
              </div>
            </div>
          </div>

          {/* 4 Selectable Model Cards */}
          <div className="grid gap-3 sm:grid-cols-2">
            {result.models.map((m) => {
              const isSelected = activeModel === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveModel(isSelected ? "ensemble" : m.id)}
                  className={`rounded-2xl border p-4 text-left transition ${
                    isSelected
                      ? "border-cyan-400 bg-cyan-500/10 shadow-[0_0_20px_-8px_rgba(34,211,238,0.55)]"
                      : "border-slate-800 bg-[#0b1324] hover:border-slate-600"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-white">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: m.color }} />
                      {m.name}
                    </span>
                    <span className="rounded-md border border-white/10 bg-[#070b14] px-2 py-0.5 font-mono text-[10px] text-slate-300">
                      {Math.round(m.weight * 100)}% wt
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-baseline justify-between gap-2">
                    <span className="font-mono text-xl font-extrabold text-white">
                      {formatPercentile(m.percentile)}%
                    </span>
                    <span className="font-mono text-xs font-semibold text-cyan-300">
                      {m.rank === 1 ? "AIR 1" : `AIR ~${m.rank.toLocaleString("en-IN")}`}
                    </span>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">{m.description}</p>
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Multi-Model Curve Chart + Multi-Year Trend Table */}
      <div id="trends" className="grid gap-5 lg:grid-cols-12">
        <section className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#0b1324] p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-sm font-bold text-white">
                <TrendingUp className="h-4 w-4 text-cyan-400" /> Score-to-Percentile Convergence Curves
              </h2>
              <p className="text-[11px] text-slate-400">
                All 4 independent curves plotted across 0?{spec.maxMarks} marks ({shift} shift, {baselineYear}).
              </p>
            </div>
            <div className="flex flex-wrap gap-2 text-[10px] font-mono">
              {result.models.map((m) => (
                <span key={m.id} className="inline-flex items-center gap-1 text-slate-300">
                  <span className="h-2 w-2 rounded-full" style={{ backgroundColor: m.color }} />
                  {m.shortName}
                </span>
              ))}
              <span className="inline-flex items-center gap-1 text-white font-bold">
                <span className="h-2 w-2 rounded-full bg-white" /> Ensemble
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <svg viewBox={`0 0 ${chartData.W} ${chartData.H}`} className="w-full h-auto min-w-[460px]">
              {[0, 25, 50, 75, 100].map((pct) => {
                const y = chartData.padT + (1 - pct / 100) * chartData.plotH;
                return (
                  <g key={pct}>
                    <line
                      x1={chartData.padL}
                      y1={y}
                      x2={chartData.W - chartData.padR}
                      y2={y}
                      stroke="rgba(148,163,184,0.14)"
                      strokeDasharray="3 3"
                    />
                    <text x={chartData.padL - 8} y={y + 3} textAnchor="end" fontSize="10" fill="#94a3b8">
                      {pct}%
                    </text>
                  </g>
                );
              })}

              {chartData.lines.map((line) => (
                <polyline
                  key={line.id}
                  fill="none"
                  stroke={line.color}
                  strokeWidth={line.id === "ensemble" ? 2.5 : 1.5}
                  strokeOpacity={line.id === "ensemble" ? 1 : 0.7}
                  points={line.pts}
                />
              ))}

              <line
                x1={chartData.markerX}
                y1={chartData.padT}
                x2={chartData.markerX}
                y2={chartData.H - chartData.padB}
                stroke="#22d3ee"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />
              <circle cx={chartData.markerX} cy={chartData.markerY} r="5.5" fill="#22d3ee" stroke="#070b14" strokeWidth="2" />
              <text
                x={Math.min(chartData.W - 75, Math.max(chartData.padL + 6, chartData.markerX + 8))}
                y={Math.max(24, chartData.markerY - 8)}
                fontSize="10"
                fontWeight="700"
                fill="#e2e8f0"
              >
                {marks}m ? {formatPercentile(activeMetrics.percentile)}%
              </text>
            </svg>
          </div>
        </section>

        <section className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#0b1324] p-5 space-y-3">
          <div>
            <h2 className="flex items-center gap-2 text-sm font-bold text-white">
              <GitCompare className="h-4 w-4 text-indigo-400" /> Marks Required by Percentile
            </h2>
            <p className="text-[11px] text-slate-400">
              Year-over-year marks benchmark ({shift} shift ? {activeMetrics.label}).
            </p>
          </div>

          <div className="overflow-hidden rounded-xl border border-white/10">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#070b14] font-mono text-[10px] uppercase text-slate-400">
                <tr>
                  <th className="px-3 py-2.5">Target %ile</th>
                  <th className="px-3 py-2.5 text-right">2024</th>
                  <th className="px-3 py-2.5 text-right">2025</th>
                  <th className="px-3 py-2.5 text-right text-cyan-300">2026 Proj.</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 font-mono">
                {yearlyTrends.map((row) => (
                  <tr key={row.pct} className="hover:bg-white/[0.02]">
                    <td className="px-3 py-2.5 font-bold text-white">{row.pct}%ile</td>
                    {row.byYear.map((cell) => (
                      <td
                        key={cell.yr}
                        className={`px-3 py-2.5 text-right ${
                          cell.yr === baselineYear ? "font-bold text-cyan-300" : "text-slate-300"
                        }`}
                      >
                        {cell.marks}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Saved Scenarios Comparison */}
      {scenarios.length > 0 && (
        <section className="rounded-2xl border border-slate-800 bg-[#0b1324] p-5 space-y-3">
          <h2 className="text-sm font-bold text-white">Saved Scenarios ({scenarios.length}/4)</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {scenarios.map((s) => (
              <div
                key={s.id}
                className="rounded-xl border border-white/10 bg-[#070b14] p-3.5 space-y-1.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-xs font-bold text-white">{s.label}</p>
                  <button
                    type="button"
                    onClick={() => handleDeleteScenario(s.id)}
                    className="text-slate-500 hover:text-rose-400"
                    aria-label="Delete scenario"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="font-mono text-sm font-bold text-cyan-300">
                  {s.percentile}$1 · $2 ~{s.crlRank.toLocaleString("en-IN")}
                </p>
                <p className="text-[10px] text-slate-400">
                  {s.category} ? {s.shift} ? {s.year}
                  {s.homeStateQuota ? " ? HS" : ""}
                  {s.femalePool ? " ? Female" : ""}
                  {s.pwdQuota ? " ? PwD" : ""}
                </p>
                <p className="font-mono text-[10px] text-emerald-300">
                  {s.safeCount} $1 · $2 Rank ~{s.effectiveRank.toLocaleString("en-IN")}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Safe / Target / Reach College Table */}
      <section id="table" className="rounded-2xl border border-slate-800 bg-[#0b1324] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-base font-bold text-white">
              <Building className="h-4 w-4 text-cyan-400" /> Safe / Target / Reach Colleges ({spec.name})
            </h2>
            <p className="text-xs text-slate-400">
              Cutoffs dynamically adjusted for {quotaMetrics.activeCat}
              {quotaMetrics.activeHS ? ` ? Home State (${selectedHomeState})` : ""}
              {quotaMetrics.activeFemale ? " ? Female Supernumerary" : ""}
              {quotaMetrics.activePwd ? " ? PwD" : ""}.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/35 bg-cyan-500/15 px-3 py-2 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 transition"
          >
            <Plus className="h-3.5 w-3.5" /> Add Custom College
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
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
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  tierFilter === t.id
                    ? "border-cyan-400 bg-cyan-500/20 text-cyan-200"
                    : "border-white/10 bg-[#070b14] text-slate-300 hover:text-white"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={collegeSearch}
              onChange={(e) => setCollegeSearch(e.target.value)}
              placeholder="Search college, branch, city..."
              className="w-full rounded-xl border border-white/10 bg-[#070b14] pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#070b14] font-mono text-[10px] uppercase text-slate-400">
              <tr>
                <th className="px-4 py-3">Institute &amp; Branch</th>
                <th className="px-3 py-3 text-right">Est. Cutoff Marks</th>
                <th className="px-3 py-3 text-right">Est. Closing CRL</th>
                <th className="px-3 py-3 text-right">Your Margin</th>
                <th className="px-4 py-3 text-right">Chance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {visibleColleges.map((c) => (
                <tr key={c.id} className="hover:bg-white/[0.025] transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{c.college}</span>
                      {c.appliedQuotas.map((qTag) => (
                        <span
                          key={qTag}
                          className="rounded border border-emerald-400/30 bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-200"
                        >
                          {qTag}
                        </span>
                      ))}
                      {c.isCustom && (
                        <button
                          type="button"
                          onClick={() => handleRemoveCustomCollege(c.id)}
                          className="text-slate-500 hover:text-rose-400"
                          title="Remove custom college"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400">
                      {c.branch} ? {c.location}
                    </p>
                  </td>
                  <td className="px-3 py-3 text-right font-mono font-bold text-slate-200">
                    {c.cutoffMarks} / {spec.maxMarks}
                  </td>
                  <td className="px-3 py-3 text-right font-mono text-slate-300">
                    ~{c.closingCrlRank.toLocaleString("en-IN")}
                  </td>
                  <td
                    className={`px-3 py-3 text-right font-mono font-bold ${
                      c.margin >= 0 ? "text-emerald-300" : "text-rose-300"
                    }`}
                  >
                    {c.margin >= 0 ? `+${c.margin}` : c.margin}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                        c.status === "safe"
                          ? "border-emerald-400/35 bg-emerald-500/15 text-emerald-300"
                          : c.status === "target"
                          ? "border-amber-400/35 bg-amber-500/15 text-amber-300"
                          : "border-rose-400/35 bg-rose-500/15 text-rose-300"
                      }`}
                    >
                      {c.status === "safe" && <CheckCircle2 className="h-3 w-3" />}
                      {c.status === "target" && <ShieldCheck className="h-3 w-3" />}
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
              {visibleColleges.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                    No institutes match this filter. Try switching to All or clearing search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Add Custom College Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <form
            onSubmit={handleAddCollege}
            className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0b1324] p-5 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white">Add Custom Institute ({spec.name})</h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-lg border border-white/10 p-1 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                required
                placeholder="College Name (e.g. IIIT Bangalore)"
                value={newCollege}
                onChange={(e) => setNewCollege(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#070b14] px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
              />
              <input
                type="text"
                required
                placeholder="Branch (e.g. iMTech CSE)"
                value={newBranch}
                onChange={(e) => setNewBranch(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#070b14] px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
              />
              <input
                type="text"
                placeholder="State / City (e.g. Karnataka)"
                value={newLocation}
                onChange={(e) => setNewLocation(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#070b14] px-3 py-2 text-xs text-white focus:border-cyan-400 focus:outline-none"
              />
              <input
                type="number"
                required
                min={1}
                max={spec.maxMarks}
                placeholder={`GEN Closing Marks (out of ${spec.maxMarks})`}
                value={newCutoffMarks}
                onChange={(e) => setNewCutoffMarks(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#070b14] px-3 py-2 text-xs font-mono text-white focus:border-cyan-400 focus:outline-none"
              />
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="rounded-xl border border-white/10 bg-[#070b14] px-4 py-2 text-xs text-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-cyan-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400"
              >
                Save Institute
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
// ===== [END SECTION] =====
