"use client";

import React, { useMemo, useState } from "react";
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
} from "lucide-react";

interface CollegeCutoff {
  id: string;
  examSlug: string;
  college: string;
  branch: string;
  cutoffPct: number; // minimum score % needed in moderate shift
  location: string;
}

interface ExamPredictorSpec {
  slug: string;
  name: string;
  maxMarks: number;
  defaultMarks: number;
  totalCandidates: number;
}

const PREDICTOR_EXAMS: ExamPredictorSpec[] = [
  { slug: "jee-main", name: "JEE Main", maxMarks: 300, defaultMarks: 175, totalCandidates: 1400000 },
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
  { id: "au-cse", examSlug: "ap-eapcet", college: "Andhra University (AUCE)", branch: "Computer Science (CSE)", cutoffPct: 66, location: "Visakhapatnam" },
  { id: "jntuk-cse", examSlug: "ap-eapcet", college: "JNTU Kakinada (UCEK)", branch: "Computer Science (CSE)", cutoffPct: 63, location: "Kakinada" },
  { id: "svu-cse", examSlug: "ap-eapcet", college: "SVU College of Engg", branch: "Computer Science (CSE)", cutoffPct: 59, location: "Tirupati" },
  { id: "vrsec-cse", examSlug: "ap-eapcet", college: "VR Siddhartha (SAHE)", branch: "CSE / AI & DS", cutoffPct: 55, location: "Vijayawada" },
  { id: "gvp-it", examSlug: "ap-eapcet", college: "Gayatri Vidya Parishad", branch: "Information Technology", cutoffPct: 51, location: "Visakhapatnam" },
  { id: "vitap-cse", examSlug: "ap-eapcet", college: "VIT-AP (Convener Quota)", branch: "Computer Science (CSE)", cutoffPct: 57, location: "Amaravati" },
  // MHT CET (6)
  { id: "coep-cse", examSlug: "mht-cet", college: "COEP Technological Univ", branch: "Computer Engineering", cutoffPct: 85, location: "Pune" },
  { id: "vjti-cse", examSlug: "mht-cet", college: "VJTI Mumbai", branch: "Computer Engineering", cutoffPct: 84, location: "Mumbai" },
  { id: "spit-cse", examSlug: "mht-cet", college: "SPIT Mumbai", branch: "Computer Engineering", cutoffPct: 80, location: "Mumbai" },
  { id: "pict-cse", examSlug: "mht-cet", college: "PICT Pune", branch: "Computer Engineering", cutoffPct: 79, location: "Pune" },
  { id: "walchand-it", examSlug: "mht-cet", college: "Walchand College Sangli", branch: "Information Technology", cutoffPct: 73, location: "Sangli" },
  { id: "vitp-entc", examSlug: "mht-cet", college: "VIT Pune", branch: "AI & Data Science", cutoffPct: 70, location: "Pune" },
  // VITEEE (5)
  { id: "vit-vellore-cse", examSlug: "viteee", college: "VIT Vellore (Cat 1)", branch: "CSE Core", cutoffPct: 78, location: "Tamil Nadu" },
  { id: "vit-vellore-spec", examSlug: "viteee", college: "VIT Vellore (Cat 2)", branch: "CSE (AI & ML / Data Sci)", cutoffPct: 70, location: "Tamil Nadu" },
  { id: "vit-vellore-ece", examSlug: "viteee", college: "VIT Vellore (Cat 1–2)", branch: "Electronics & Comm.", cutoffPct: 62, location: "Tamil Nadu" },
  { id: "vit-chennai-cse", examSlug: "viteee", college: "VIT Chennai (Cat 1–2)", branch: "CSE Core", cutoffPct: 64, location: "Tamil Nadu" },
  { id: "vit-ap-bhopal", examSlug: "viteee", college: "VIT-AP / VIT Bhopal (Cat 1)", branch: "Computer Science (CSE)", cutoffPct: 52, location: "AP / MP" },
  // SRMJEEE (5)
  { id: "srm-ktr-cse", examSlug: "srmjeee", college: "SRM Kattankulathur", branch: "CSE Core", cutoffPct: 72, location: "Chennai" },
  { id: "srm-ktr-ai", examSlug: "srmjeee", college: "SRM Kattankulathur", branch: "CSE (AI & ML)", cutoffPct: 66, location: "Chennai" },
  { id: "srm-ktr-ece", examSlug: "srmjeee", college: "SRM Kattankulathur", branch: "Electronics & Comm.", cutoffPct: 55, location: "Chennai" },
  { id: "srm-rmp-cse", examSlug: "srmjeee", college: "SRM Ramapuram", branch: "Computer Science (CSE)", cutoffPct: 58, location: "Chennai" },
  { id: "srm-ap-cse", examSlug: "srmjeee", college: "SRM University AP", branch: "Computer Science (CSE)", cutoffPct: 54, location: "Amaravati" },
  // AEEE (5)
  { id: "amrita-cbe-cse", examSlug: "aeee", college: "Amrita Coimbatore (Slab 1)", branch: "Computer Science (CSE)", cutoffPct: 72, location: "Tamil Nadu" },
  { id: "amrita-cbe-ai", examSlug: "aeee", college: "Amrita Coimbatore (Slab 2)", branch: "AI & Data Science", cutoffPct: 62, location: "Tamil Nadu" },
  { id: "amrita-blr-cse", examSlug: "aeee", college: "Amrita Bengaluru (Slab 1–2)", branch: "Computer Science (CSE)", cutoffPct: 64, location: "Karnataka" },
  { id: "amrita-amp-cse", examSlug: "aeee", college: "Amrita Amritapuri (Slab 1–2)", branch: "Computer Science (CSE)", cutoffPct: 58, location: "Kerala" },
  { id: "amrita-chn-ece", examSlug: "aeee", college: "Amrita Chennai", branch: "ECE / Cyber Security", cutoffPct: 48, location: "Tamil Nadu" },
  // MET (5)
  { id: "mit-manipal-cse", examSlug: "met", college: "MIT Manipal (Main)", branch: "Computer Science (CSE)", cutoffPct: 72, location: "Karnataka" },
  { id: "mit-manipal-ai", examSlug: "met", college: "MIT Manipal (Main)", branch: "CSE (AI & ML / FinTech)", cutoffPct: 66, location: "Karnataka" },
  { id: "mit-manipal-ece", examSlug: "met", college: "MIT Manipal (Main)", branch: "Electronics & Comm.", cutoffPct: 56, location: "Karnataka" },
  { id: "mit-blr-cse", examSlug: "met", college: "MIT Bengaluru", branch: "Computer Science (CSE)", cutoffPct: 58, location: "Bengaluru" },
  { id: "muj-cse", examSlug: "met", college: "Manipal Univ Jaipur (MUJ)", branch: "Computer Science (CSE)", cutoffPct: 45, location: "Jaipur" },
  // COMEDK (5)
  { id: "rvce-cse", examSlug: "comedk", college: "RV College of Engg (RVCE)", branch: "Computer Science (CSE)", cutoffPct: 77, location: "Bengaluru" },
  { id: "bmsce-cse", examSlug: "comedk", college: "BMS College of Engg", branch: "Computer Science (CSE)", cutoffPct: 70, location: "Bengaluru" },
  { id: "msrit-ise", examSlug: "comedk", college: "MS Ramaiah (MSRIT)", branch: "Information Science (ISE)", cutoffPct: 68, location: "Bengaluru" },
  { id: "dsce-cse", examSlug: "comedk", college: "Dayananda Sagar (DSCE)", branch: "Computer Science (CSE)", cutoffPct: 60, location: "Bengaluru" },
  { id: "nie-ece", examSlug: "comedk", college: "NIE Mysuru", branch: "CSE / ECE", cutoffPct: 53, location: "Mysuru" },
  // KCET (5)
  { id: "rvce-kcet", examSlug: "kcet", college: "RVCE Bengaluru", branch: "Computer Science (CSE)", cutoffPct: 80, location: "Bengaluru" },
  { id: "pes-kcet", examSlug: "kcet", college: "PES University (Ring Road)", branch: "Computer Science (CSE)", cutoffPct: 76, location: "Bengaluru" },
  { id: "bms-kcet", examSlug: "kcet", college: "BMSCE Bengaluru", branch: "CSE / ISE", cutoffPct: 73, location: "Bengaluru" },
  { id: "msrit-kcet", examSlug: "kcet", college: "MSRIT Bengaluru", branch: "CSE / AI & ML", cutoffPct: 71, location: "Bengaluru" },
  { id: "uvce-kcet", examSlug: "kcet", college: "UVCE Bengaluru", branch: "Computer Science (CSE)", cutoffPct: 65, location: "Bengaluru" },
  // WBJEE (5)
  { id: "ju-cse", examSlug: "wbjee", college: "Jadavpur University", branch: "Computer Science (CSE)", cutoffPct: 76, location: "Kolkata" },
  { id: "ju-it", examSlug: "wbjee", college: "Jadavpur University", branch: "IT / Electronics (ETCE)", cutoffPct: 68, location: "Kolkata" },
  { id: "ju-ee", examSlug: "wbjee", college: "Jadavpur University", branch: "Electrical / Mechanical", cutoffPct: 58, location: "Kolkata" },
  { id: "cu-cse", examSlug: "wbjee", college: "Calcutta University", branch: "Computer Science (CSE)", cutoffPct: 54, location: "Kolkata" },
  { id: "iem-cse", examSlug: "wbjee", college: "IEM / Heritage Kolkata", branch: "Computer Science (CSE)", cutoffPct: 46, location: "Kolkata" },
  // IIIT-H UGEE (5)
  { id: "iiith-csd", examSlug: "ugee", college: "IIIT Hyderabad", branch: "B.Tech CSE + MS (CSD)", cutoffPct: 72, location: "Hyderabad" },
  { id: "iiith-ecd", examSlug: "ugee", college: "IIIT Hyderabad", branch: "B.Tech ECE + MS (ECD)", cutoffPct: 67, location: "Hyderabad" },
  { id: "iiith-cnd", examSlug: "ugee", college: "IIIT Hyderabad", branch: "Computational Natural Sci (CND)", cutoffPct: 63, location: "Hyderabad" },
  { id: "iiith-cld", examSlug: "ugee", college: "IIIT Hyderabad", branch: "Computational Linguistics (CLD)", cutoffPct: 61, location: "Hyderabad" },
  { id: "iiith-chd", examSlug: "ugee", college: "IIIT Hyderabad", branch: "Computing & Human Sci (CHD)", cutoffPct: 58, location: "Hyderabad" },
  // KEAM (5)
  { id: "cet-tvm-cse", examSlug: "keam", college: "CET Trivandrum", branch: "Computer Science (CSE)", cutoffPct: 76, location: "Thiruvananthapuram" },
  { id: "cet-tvm-ece", examSlug: "keam", college: "CET Trivandrum", branch: "Electronics & Comm.", cutoffPct: 68, location: "Thiruvananthapuram" },
  { id: "tkm-cse", examSlug: "keam", college: "TKM College of Engg", branch: "Computer Science (CSE)", cutoffPct: 66, location: "Kollam" },
  { id: "mec-cse", examSlug: "keam", college: "Govt. Model Engg College", branch: "Computer Science (CSE)", cutoffPct: 70, location: "Kochi" },
  { id: "gect-cse", examSlug: "keam", college: "GEC Thrissur", branch: "Computer Science (CSE)", cutoffPct: 64, location: "Thrissur" },
  // GUJCET (5)
  { id: "daiict-ict", examSlug: "gujcet", college: "DA-IICT Gandhinagar", branch: "ICT / MnC", cutoffPct: 78, location: "Gandhinagar" },
  { id: "nirma-cse", examSlug: "gujcet", college: "Nirma University", branch: "Computer Science (CSE)", cutoffPct: 72, location: "Ahmedabad" },
  { id: "ldce-cse", examSlug: "gujcet", college: "LD College of Engg", branch: "Computer Engineering", cutoffPct: 66, location: "Ahmedabad" },
  { id: "msu-cse", examSlug: "gujcet", college: "MSU Baroda", branch: "Computer Science (CSE)", cutoffPct: 64, location: "Vadodara" },
  { id: "pdeu-cse", examSlug: "gujcet", college: "PDEU Gandhinagar", branch: "Computer Engineering", cutoffPct: 58, location: "Gandhinagar" },
  // KIITEE (5)
  { id: "kiit-cse", examSlug: "kiitee", college: "KIIT Bhubaneswar", branch: "CSE Core", cutoffPct: 64, location: "Odisha" },
  { id: "kiit-csce", examSlug: "kiitee", college: "KIIT Bhubaneswar", branch: "CSCE / CSSE", cutoffPct: 58, location: "Odisha" },
  { id: "kiit-it", examSlug: "kiitee", college: "KIIT Bhubaneswar", branch: "Information Technology", cutoffPct: 54, location: "Odisha" },
  { id: "kiit-ece", examSlug: "kiitee", college: "KIIT Bhubaneswar", branch: "Electronics & Comm.", cutoffPct: 48, location: "Odisha" },
  { id: "kiit-mech", examSlug: "kiitee", college: "KIIT Bhubaneswar", branch: "Mechanical / Aerospace", cutoffPct: 40, location: "Odisha" },
];

export default function PredictorsPage() {
  const [selectedExamSlug, setSelectedExamSlug] = useState<string>("jee-main");
  const exam = useMemo(
    () => PREDICTOR_EXAMS.find((e) => e.slug === selectedExamSlug) ?? PREDICTOR_EXAMS[0],
    [selectedExamSlug]
  );

  const [marks, setMarks] = useState<number>(exam.defaultMarks);
  const [difficulty, setDifficulty] = useState<"easy" | "moderate" | "tough">("moderate");
  const [watchlistIds, setWatchlistIds] = useState<string[]>([
    "nitw-cse",
    "nitw-ece",
    "nitt-cse",
    "iiita-it",
  ]);
  const [collegeToAdd, setCollegeToAdd] = useState<string>("");

  const handleSelectExam = (slug: string) => {
    setSelectedExamSlug(slug);
    const nextExam = PREDICTOR_EXAMS.find((e) => e.slug === slug) ?? PREDICTOR_EXAMS[0];
    setMarks(nextExam.defaultMarks);
    const defaults = COLLEGE_DATABASE.filter((c) => c.examSlug === slug).slice(0, 4).map((c) => c.id);
    setWatchlistIds(defaults);
    setCollegeToAdd("");
  };

  // Difficulty shift adjustment (+5% boost on tough shift, -5% on easy shift)
  const diffOffset = difficulty === "tough" ? 5.5 : difficulty === "easy" ? -5.0 : 0;

  const prediction = useMemo(() => {
    const rawPct = (marks / exam.maxMarks) * 100;
    const effectivePct = Math.max(0, Math.min(100, rawPct + diffOffset));

    // Smooth non-linear percentile curve calibrated for competitive exams
    let percentile = 50;
    if (effectivePct >= 82) percentile = 99.9 + (effectivePct - 82) * 0.005;
    else if (effectivePct >= 70) percentile = 99.3 + ((effectivePct - 70) / 12) * 0.6;
    else if (effectivePct >= 55) percentile = 97.6 + ((effectivePct - 55) / 15) * 1.7;
    else if (effectivePct >= 40) percentile = 93.2 + ((effectivePct - 40) / 15) * 4.4;
    else if (effectivePct >= 25) percentile = 82.0 + ((effectivePct - 25) / 15) * 11.2;
    else percentile = Math.max(10, (effectivePct / 25) * 82.0);

    percentile = Math.min(99.99, Math.max(5, percentile));
    const estRank = Math.max(1, Math.round(((100 - percentile) / 100) * exam.totalCandidates));

    return {
      rawPct: rawPct.toFixed(1),
      effectivePct,
      percentile: percentile.toFixed(2),
      estRank,
    };
  }, [marks, exam, diffOffset]);

  const examColleges = useMemo(
    () => COLLEGE_DATABASE.filter((c) => c.examSlug === exam.slug),
    [exam.slug]
  );

  const activeWatchlist = useMemo(
    () => examColleges.filter((c) => watchlistIds.includes(c.id)),
    [examColleges, watchlistIds]
  );

  const availableToAdd = useMemo(
    () => examColleges.filter((c) => !watchlistIds.includes(c.id)),
    [examColleges, watchlistIds]
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/study-corner" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition">
          <ArrowLeft className="h-4 w-4" /> Back to Study Corner
        </Link>
        <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-semibold text-violet-300">
          17 Engineering Exams Supported
        </span>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-3">
          <Calculator className="h-7 w-7 text-violet-400" />
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Interactive College, Branch &amp; Rank Predictor
          </h1>
        </div>
        <p className="text-sm text-slate-400">
          Pick any entrance exam, adjust your marks slider &amp; paper difficulty, and customize your target colleges (like NIT Warangal) to watch admission probabilities update live.
        </p>
      </div>

      {/* Exam Selector Pills */}
      <div className="flex flex-wrap gap-1.5">
        {PREDICTOR_EXAMS.map((ex) => (
          <button
            key={ex.slug}
            type="button"
            onClick={() => handleSelectExam(ex.slug)}
            className={`rounded-xl px-3 py-1.5 text-xs font-bold transition border ${
              selectedExamSlug === ex.slug
                ? "border-violet-400/60 bg-violet-500/20 text-violet-200"
                : "border-slate-800 bg-[#0D1424] text-slate-400 hover:text-white"
            }`}
          >
            {ex.name}
          </button>
        ))}
      </div>

      {/* Main Slider & Difficulty Panel */}
      <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-violet-400 flex items-center gap-1.5">
              <Sliders className="h-3.5 w-3.5" /> {exam.name} Score Simulator
            </p>
            <div className="flex items-baseline gap-3">
              <span className="text-3xl sm:text-4xl font-extrabold text-white">{marks}</span>
              <span className="text-sm text-slate-400">/ {exam.maxMarks} marks ({prediction.rawPct}%)</span>
            </div>
          </div>

          {/* Paper Difficulty Toggle */}
          <div className="space-y-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Shift / Paper Difficulty</p>
            <div className="flex gap-1.5">
              {(
                [
                  { key: "easy", label: "Easy Shift" },
                  { key: "moderate", label: "Moderate" },
                  { key: "tough", label: "Tough Shift" },
                ] as const
              ).map((d) => (
                <button
                  key={d.key}
                  type="button"
                  onClick={() => setDifficulty(d.key)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold border transition ${
                    difficulty === d.key
                      ? "border-sky-400/50 bg-sky-500/20 text-sky-200"
                      : "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={exam.maxMarks}
          step={1}
          value={marks}
          onChange={(e) => setMarks(Number(e.target.value))}
          className="w-full h-2.5 rounded-lg accent-violet-500 cursor-pointer"
        />

        {/* Live Metrics */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs text-slate-400">Predicted Percentile</p>
            <p className="text-2xl sm:text-3xl font-extrabold text-emerald-400 mt-1">{prediction.percentile} %ile</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs text-slate-400">Estimated All-India / State Rank</p>
            <p className="text-2xl sm:text-3xl font-extrabold text-sky-400 mt-1">
              ~{prediction.estRank.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs text-slate-400">Difficulty Normalization</p>
            <p className="text-sm font-semibold text-white mt-2">
              {difficulty === "tough"
                ? "+5.5% Tough-Shift Percentile Boost"
                : difficulty === "easy"
                ? "-5.0% Easy-Shift Inflation Factor"
                : "Standard Baseline Curve"}
            </p>
          </div>
        </div>
      </div>

      {/* Custom College & Branch Watchlist */}
      <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Building className="h-5 w-5 text-sky-400" /> Target College &amp; Branch Watchlist ({exam.name})
            </h2>
            <p className="text-xs text-slate-400">
              Add or remove colleges below—every mark change on the slider dynamically updates your admission probability.
            </p>
          </div>

          {availableToAdd.length > 0 && (
            <div className="flex items-center gap-2">
              <select
                value={collegeToAdd}
                onChange={(e) => setCollegeToAdd(e.target.value)}
                className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
              >
                <option value="">+ Select college &amp; branch to add...</option>
                {availableToAdd.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.college} — {c.branch}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => {
                  if (!collegeToAdd) return;
                  setWatchlistIds((prev) => [...prev, collegeToAdd]);
                  setCollegeToAdd("");
                }}
                className="inline-flex items-center gap-1 rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-sky-400 transition"
              >
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {activeWatchlist.map((col) => {
            const delta = prediction.effectivePct - col.cutoffPct;
            const status =
              delta >= 3
                ? { label: "High Chance (Safe)", badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30", icon: CheckCircle2 }
                : delta >= -3
                ? { label: "Borderline / Competitive", badge: "bg-amber-500/15 text-amber-300 border-amber-500/30", icon: Sparkles }
                : { label: `Need ~${Math.ceil(((col.cutoffPct - prediction.effectivePct) / 100) * exam.maxMarks)} more marks`, badge: "bg-rose-500/15 text-rose-300 border-rose-500/30", icon: AlertCircle };
            const StatusIcon = status.icon;
            const targetMarks = Math.round((col.cutoffPct / 100) * exam.maxMarks);

            return (
              <div key={col.id} className="relative rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-2">
                <button
                  type="button"
                  onClick={() => setWatchlistIds((prev) => prev.filter((id) => id !== col.id))}
                  aria-label="Remove college"
                  className="absolute right-3 top-3 rounded-lg p-1 text-slate-500 hover:bg-slate-800 hover:text-rose-300"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
                <div className="pr-6">
                  <h3 className="text-sm font-bold text-white">{col.college}</h3>
                  <p className="text-xs text-indigo-300 font-medium">{col.branch} · {col.location}</p>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${status.badge}`}>
                    <StatusIcon className="h-3 w-3" /> {status.label}
                  </span>
                  <span className="text-[11px] text-slate-400">Est. Cutoff: ~{targetMarks} marks</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}