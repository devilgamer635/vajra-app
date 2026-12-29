// ===== [SECTION: PYQ / ExamSelector] =====
"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  Award,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  Cpu,
  FlaskConical,
  GraduationCap,
  Info,
  Layers,
  Lock,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import type { Exam } from "@/types/database.types";

export interface ExamWithCount extends Exam {
  questionCount: number;
}

interface ExamSelectorProps {
  exams: ExamWithCount[];
}

interface ExamMetaInfo {
  body: string;
  mode: string;
  duration: string;
  marking: string;
  subjects: string;
  colleges: string;
  accent: string;
  iconKey: "atom" | "award" | "cpu" | "flask" | "compass" | "grad";
}

interface ComingSoonExam extends ExamMetaInfo {
  slug: string;
  name: string;
  shortName: string;
  category: "National" | "State" | "University";
  description: string;
}

const EXAM_INFO_MAP: Record<string, ExamMetaInfo> = {
  "jee-main": {
    body: "National Testing Agency (NTA)",
    mode: "Computer-Based Test (CBT)",
    duration: "3 Hours (75 Questions \u00B7 300 Marks)",
    marking: "+4 for correct, -1 for incorrect",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "NITs, IIITs, GFTIs & JEE Advanced qualifier",
    accent: "text-cyan-300 bg-cyan-500/10 border-cyan-400/35",
    iconKey: "atom",
  },
  "jee-advanced": {
    body: "Rotating IITs (JAB)",
    mode: "Computer-Based Test (Paper 1 & Paper 2)",
    duration: "6 Hours Total (3 Hrs each paper)",
    marking: "Varies by section (Single, Multi-correct, Numerical, Matrix)",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "All 23 IITs, IISc & IIST",
    accent: "text-indigo-300 bg-indigo-500/10 border-indigo-400/35",
    iconKey: "award",
  },
  bitsat: {
    body: "BITS Pilani",
    mode: "Online CBT (No fixed time per section)",
    duration: "3 Hours (130 Questions \u00B7 390 Marks + 12 Bonus)",
    marking: "+3 for correct, -1 for incorrect",
    subjects: "Physics, Chemistry, Mathematics, English & Logical Reasoning",
    colleges: "BITS Pilani, Goa & Hyderabad campuses",
    accent: "text-amber-300 bg-amber-500/10 border-amber-400/35",
    iconKey: "cpu",
  },
  viteee: {
    body: "Vellore Institute of Technology (VIT)",
    mode: "Online CBT",
    duration: "2 Hours 30 Mins (125 Questions)",
    marking: "+1 for correct, No negative marking",
    subjects: "Maths/Bio, Physics, Chemistry, Aptitude & English",
    colleges: "VIT Vellore, Chennai, AP & Bhopal",
    accent: "text-emerald-300 bg-emerald-500/10 border-emerald-400/35",
    iconKey: "compass",
  },
  "mht-cet": {
    body: "State Common Entrance Test Cell, Maharashtra",
    mode: "Online CBT",
    duration: "3 Hours (90m Phy+Chem, 90m Maths)",
    marking: "+1 (Phy/Chem), +2 (Maths) \u00B7 No negative marking",
    subjects: "Physics, Chemistry, Mathematics (80% Class 12, 20% Class 11)",
    colleges: "COEP, VJTI, SPIT, PICT & Maharashtra Govt/Private Colleges",
    accent: "text-sky-300 bg-sky-500/10 border-sky-400/35",
    iconKey: "flask",
  },
  "tg-eapcet": {
    body: "JNTUH on behalf of TGCHE",
    mode: "Online CBT",
    duration: "3 Hours (160 Questions \u00B7 160 Marks)",
    marking: "+1 for correct, No negative marking",
    subjects: "Mathematics (80), Physics (40), Chemistry (40)",
    colleges: "JNTU, OU, CBIT, VNR VJIET & Telangana Engineering Colleges",
    accent: "text-fuchsia-300 bg-fuchsia-500/10 border-fuchsia-400/35",
    iconKey: "grad",
  },
};

const COMING_SOON_EXAMS: ComingSoonExam[] = [
  {
    slug: "ap-eapcet",
    name: "AP EAPCET",
    shortName: "AP EAPCET",
    category: "State",
    description: "Andhra Pradesh Engineering, Agriculture & Pharmacy Common Entrance Test.",
    body: "JNTU Kakinada on behalf of APSCHE",
    mode: "Computer-Based Test (CBT)",
    duration: "~3 Hours (Check latest notification)",
    marking: "No negative marking (verify latest brochure)",
    subjects: "Mathematics, Physics, Chemistry",
    colleges: "JNTUK, JNTUA, AU & Andhra Pradesh Engineering Colleges",
    accent: "text-violet-300 bg-violet-500/10 border-violet-400/30",
    iconKey: "grad",
  },
  {
    slug: "kcet",
    name: "KCET",
    shortName: "KCET",
    category: "State",
    description: "Karnataka Common Entrance Test for engineering admissions across Karnataka.",
    body: "Karnataka Examinations Authority (KEA)",
    mode: "Offline / OMR-Based",
    duration: "Varies by subject paper",
    marking: "Typically no negative marking (verify latest brochure)",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "RVCE, BMSCE, MSRIT, UVCE & Karnataka Govt/Private Colleges",
    accent: "text-amber-300 bg-amber-500/10 border-amber-400/30",
    iconKey: "flask",
  },
  {
    slug: "comedk-uget",
    name: "COMEDK UGET",
    shortName: "COMEDK",
    category: "State",
    description: "Undergraduate entrance test for private engineering colleges in Karnataka.",
    body: "COMEDK Consortium",
    mode: "Computer-Based Test (CBT)",
    duration: "~3 Hours",
    marking: "Typically +1, no negative marking (verify latest brochure)",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "RVCE, BMSCE, MSRIT, DSCE, BIT & 150+ Karnataka Colleges",
    accent: "text-cyan-300 bg-cyan-500/10 border-cyan-400/30",
    iconKey: "cpu",
  },
  {
    slug: "wbjee",
    name: "WBJEE",
    shortName: "WBJEE",
    category: "State",
    description: "West Bengal Joint Entrance Examination for state engineering & tech institutes.",
    body: "WBJEEB",
    mode: "Offline / OMR-Based (Paper I & II)",
    duration: "~4 Hours Total",
    marking: "Category-wise marking (verify latest brochure)",
    subjects: "Mathematics, Physics, Chemistry",
    colleges: "Jadavpur University, KGEC, IEM, Heritage & WB Colleges",
    accent: "text-emerald-300 bg-emerald-500/10 border-emerald-400/30",
    iconKey: "atom",
  },
  {
    slug: "keam",
    name: "KEAM",
    shortName: "KEAM",
    category: "State",
    description: "Kerala Engineering Architecture Medical entrance exam.",
    body: "CEE Kerala",
    mode: "Computer-Based Test (CBT)",
    duration: "~3 Hours",
    marking: "Check latest official KEAM brochure",
    subjects: "Mathematics, Physics, Chemistry",
    colleges: "CET Trivandrum, GEC Thrissur, TKM & Kerala Colleges",
    accent: "text-teal-300 bg-teal-500/10 border-teal-400/30",
    iconKey: "compass",
  },
  {
    slug: "gujcet",
    name: "GUJCET",
    shortName: "GUJCET",
    category: "State",
    description: "Gujarat Common Entrance Test for engineering & pharmacy colleges.",
    body: "GSEB Gujarat",
    mode: "Offline / OMR-Based",
    duration: "~3 Hours",
    marking: "Check latest official GUJCET brochure",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "LDCE, DDIT, MSU Baroda & Gujarat Engineering Colleges",
    accent: "text-sky-300 bg-sky-500/10 border-sky-400/30",
    iconKey: "flask",
  },
  {
    slug: "srmjeee",
    name: "SRMJEEE",
    shortName: "SRMJEEE",
    category: "University",
    description: "SRM Joint Engineering Entrance Examination for SRM campuses.",
    body: "SRM Institute of Science and Technology",
    mode: "Online Remote-Proctored CBT",
    duration: "~2 Hours 30 Mins",
    marking: "Typically no negative marking (verify latest brochure)",
    subjects: "Physics, Chemistry, Mathematics, English & Aptitude",
    colleges: "SRM Kattankulathur, Ramapuram, Vadapalani, NCR & AP",
    accent: "text-blue-300 bg-blue-500/10 border-blue-400/30",
    iconKey: "cpu",
  },
  {
    slug: "met",
    name: "MET",
    shortName: "MET",
    category: "University",
    description: "Manipal Entrance Test for B.Tech programs across MAHE campuses.",
    body: "Manipal Academy of Higher Education (MAHE)",
    mode: "Computer-Based Test (CBT)",
    duration: "~2 Hours",
    marking: "Check latest official MET brochure",
    subjects: "Mathematics, Physics, Chemistry, English",
    colleges: "MIT Manipal, MIT Bengaluru & SMIT Sikkim",
    accent: "text-orange-300 bg-orange-500/10 border-orange-400/30",
    iconKey: "award",
  },
  {
    slug: "aeee",
    name: "AEEE",
    shortName: "AEEE",
    category: "University",
    description: "Amrita Engineering Entrance Examination for B.Tech admissions.",
    body: "Amrita Vishwa Vidyapeetham",
    mode: "Computer-Based Test (CBT)",
    duration: "~2 Hours 30 Mins",
    marking: "Check latest official AEEE brochure",
    subjects: "Mathematics, Physics, Chemistry, English",
    colleges: "Amrita Coimbatore, Amritapuri, Bengaluru, Chennai & Amaravati",
    accent: "text-rose-300 bg-rose-500/10 border-rose-400/30",
    iconKey: "atom",
  },
  {
    slug: "ugee",
    name: "UGEE",
    shortName: "UGEE",
    category: "University",
    description: "IIIT Hyderabad Dual-Degree Undergraduate Entrance Examination.",
    body: "IIIT Hyderabad",
    mode: "Computer-Based Test (SUPR + REAP)",
    duration: "~3 Hours",
    marking: "Check latest official IIIT-H brochure",
    subjects: "PCM Fundamentals, Linguistics & Analytical Reasoning",
    colleges: "IIIT Hyderabad (Dual-Degree Research Programs)",
    accent: "text-indigo-300 bg-indigo-500/10 border-indigo-400/30",
    iconKey: "award",
  },
  {
    slug: "kiitee",
    name: "KIITEE",
    shortName: "KIITEE",
    category: "University",
    description: "Kalinga Institute of Industrial Technology Entrance Examination.",
    body: "KIIT University",
    mode: "Computer-Based Test (CBT)",
    duration: "~2 Hours 30 Mins",
    marking: "Check latest official KIITEE brochure",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "KIIT University Bhubaneswar",
    accent: "text-lime-300 bg-lime-500/10 border-lime-400/30",
    iconKey: "compass",
  },
  {
    slug: "ojee",
    name: "OJEE",
    shortName: "OJEE",
    category: "State",
    description: "Odisha Joint Entrance Examination for state technical programs.",
    body: "OJEE Committee, Odisha",
    mode: "Computer-Based Test (CBT)",
    duration: "Varies by course",
    marking: "Check latest official OJEE brochure",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "Odisha State & Private Engineering Institutes",
    accent: "text-slate-300 bg-white/5 border-white/20",
    iconKey: "grad",
  },
  {
    slug: "cg-pet",
    name: "CG PET",
    shortName: "CG PET",
    category: "State",
    description: "Chhattisgarh Pre Engineering Test for state B.Tech admissions.",
    body: "CG Vyapam",
    mode: "Offline / OMR-Based",
    duration: "~3 Hours",
    marking: "Typically no negative marking (verify latest brochure)",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "Chhattisgarh Govt & Private Engineering Colleges",
    accent: "text-slate-300 bg-white/5 border-white/20",
    iconKey: "flask",
  },
  {
    slug: "assam-cee",
    name: "Assam CEE",
    shortName: "Assam CEE",
    category: "State",
    description: "Combined Entrance Examination for engineering colleges in Assam.",
    body: "ASTU Guwahati",
    mode: "Offline / OMR-Based",
    duration: "~3 Hours",
    marking: "Check latest official ASTU brochure",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "AEC Guwahati, JEC Jorhat & Assam Govt Engineering Colleges",
    accent: "text-slate-300 bg-white/5 border-white/20",
    iconKey: "grad",
  },
  {
    slug: "bcece",
    name: "BCECE",
    shortName: "BCECE",
    category: "State",
    description: "Bihar Combined Entrance Competitive Examination.",
    body: "BCECEB Bihar",
    mode: "Offline / OMR-Based",
    duration: "Subject-wise papers",
    marking: "Check latest official BCECEB brochure",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "Bihar State Engineering & Technical Colleges",
    accent: "text-slate-300 bg-white/5 border-white/20",
    iconKey: "grad",
  },
  {
    slug: "jcece",
    name: "JCECE",
    shortName: "JCECE",
    category: "State",
    description: "Jharkhand Combined Entrance Competitive Examination.",
    body: "JCECEB Jharkhand",
    mode: "Offline / OMR-Based",
    duration: "Subject-wise papers",
    marking: "Check latest official JCECEB brochure",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "BIT Sindri & Jharkhand State Colleges",
    accent: "text-slate-300 bg-white/5 border-white/20",
    iconKey: "grad",
  },
  {
    slug: "tjee",
    name: "TJEE",
    shortName: "TJEE",
    category: "State",
    description: "Tripura Joint Entrance Examination for engineering & allied programs.",
    body: "TBJEE",
    mode: "Offline / OMR-Based",
    duration: "Subject-wise shifts",
    marking: "Check latest official TBJEE brochure",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "Tripura Engineering Institutes",
    accent: "text-slate-300 bg-white/5 border-white/20",
    iconKey: "compass",
  },
  {
    slug: "hpcet",
    name: "HPCET",
    shortName: "HPCET",
    category: "State",
    description: "Himachal Pradesh Common Entrance Test for B.Tech programs.",
    body: "HPTU Hamirpur",
    mode: "Offline / OMR-Based",
    duration: "~3 Hours",
    marking: "Check latest official HPTU brochure",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "HPTU Affiliated Engineering Colleges",
    accent: "text-slate-300 bg-white/5 border-white/20",
    iconKey: "flask",
  },
  {
    slug: "iat",
    name: "IAT (IISER)",
    shortName: "IAT",
    category: "National",
    description: "IISER Aptitude Test for BS-MS & Engineering Science programs.",
    body: "IISER Admissions Board",
    mode: "Computer-Based Test (CBT)",
    duration: "~3 Hours",
    marking: "Check latest official IISER brochure",
    subjects: "Physics, Chemistry, Mathematics, Biology",
    colleges: "All 7 IISERs, IISc & IIT Madras BS programs (check eligibility)",
    accent: "text-cyan-300 bg-cyan-500/10 border-cyan-400/30",
    iconKey: "atom",
  },
  {
    slug: "nest",
    name: "NEST",
    shortName: "NEST",
    category: "National",
    description: "National Entrance Screening Test for integrated science programs.",
    body: "NISER Bhubaneswar & UM-DAE CEBS",
    mode: "Computer-Based Test (CBT)",
    duration: "~3 Hours 30 Mins",
    marking: "Check latest official NEST brochure",
    subjects: "Physics, Chemistry, Mathematics, Biology",
    colleges: "NISER Bhubaneswar & UM-DAE CEBS Mumbai",
    accent: "text-indigo-300 bg-indigo-500/10 border-indigo-400/30",
    iconKey: "atom",
  },
  {
    slug: "cuet-ug",
    name: "CUET UG",
    shortName: "CUET UG",
    category: "National",
    description: "Common University Entrance Test for B.Tech & science seats in central universities.",
    body: "National Testing Agency (NTA)",
    mode: "Computer-Based Test (CBT) / Hybrid",
    duration: "Varies by chosen domain subjects",
    marking: "Check latest official NTA brochure",
    subjects: "Physics, Chemistry, Mathematics, General Test, Language",
    colleges: "Central & Participating Universities offering B.Tech",
    accent: "text-sky-300 bg-sky-500/10 border-sky-400/30",
    iconKey: "award",
  },
  {
    slug: "imu-cet",
    name: "IMU CET",
    shortName: "IMU CET",
    category: "National",
    description: "Indian Maritime University Common Entrance Test for Marine Engineering.",
    body: "Indian Maritime University",
    mode: "Computer-Based Test (CBT)",
    duration: "~3 Hours",
    marking: "Check latest official IMU brochure",
    subjects: "Physics, Chemistry, Mathematics, English, Aptitude",
    colleges: "IMU Campuses & Affiliated Marine Institutes",
    accent: "text-cyan-300 bg-cyan-500/10 border-cyan-400/30",
    iconKey: "compass",
  },
  {
    slug: "isi-admission",
    name: "ISI Admission Test",
    shortName: "ISI",
    category: "National",
    description: "Entrance test for quantitative, statistical & mathematical degree programs.",
    body: "Indian Statistical Institute",
    mode: "Offline Written (Objective + Subjective)",
    duration: "~4 Hours (2 Papers)",
    marking: "Check latest official ISI brochure",
    subjects: "Mathematics (Objective & Proof/Subjective)",
    colleges: "ISI Kolkata, Bengaluru & Delhi",
    accent: "text-fuchsia-300 bg-fuchsia-500/10 border-fuchsia-400/30",
    iconKey: "award",
  },
  {
    slug: "cmi-entrance",
    name: "CMI Entrance",
    shortName: "CMI",
    category: "National",
    description: "Entrance test for B.Sc. (Hons) Mathematics & Computer Science.",
    body: "Chennai Mathematical Institute",
    mode: "Written Examination",
    duration: "~3 Hours",
    marking: "Check latest official CMI brochure",
    subjects: "Mathematics & Logical Problem Solving",
    colleges: "Chennai Mathematical Institute",
    accent: "text-violet-300 bg-violet-500/10 border-violet-400/30",
    iconKey: "award",
  },
  {
    slug: "cusat-cat",
    name: "CUSAT CAT",
    shortName: "CUSAT CAT",
    category: "University",
    description: "Cochin University of Science and Technology Common Admission Test.",
    body: "CUSAT Kerala",
    mode: "Computer-Based Test (CBT)",
    duration: "~3 Hours",
    marking: "Check latest official CUSAT brochure",
    subjects: "Mathematics, Physics, Chemistry",
    colleges: "CUSAT School of Engineering & Affiliated Units",
    accent: "text-teal-300 bg-teal-500/10 border-teal-400/30",
    iconKey: "cpu",
  },
  {
    slug: "lpunest",
    name: "LPUNEST",
    shortName: "LPUNEST",
    category: "University",
    description: "National Entrance and Scholarship Test for LPU engineering admissions.",
    body: "Lovely Professional University",
    mode: "Online / Test-Center CBT",
    duration: "~2 Hours 30 Mins",
    marking: "Check latest official LPU brochure",
    subjects: "Physics, Chemistry, Mathematics, English, Aptitude",
    colleges: "LPU Phagwara, Punjab",
    accent: "text-orange-300 bg-orange-500/10 border-orange-400/30",
    iconKey: "compass",
  },
  {
    slug: "upeseat",
    name: "UPESEAT",
    shortName: "UPESEAT",
    category: "University",
    description: "UPES Engineering Aptitude Test for specialized B.Tech tracks.",
    body: "UPES Dehradun",
    mode: "Online CBT",
    duration: "~2 Hours",
    marking: "Check latest official UPES brochure",
    subjects: "Physics, Chemistry, Mathematics, English",
    colleges: "UPES Dehradun",
    accent: "text-sky-300 bg-sky-500/10 border-sky-400/30",
    iconKey: "cpu",
  },
  {
    slug: "siteee",
    name: "SITEEE",
    shortName: "SITEEE",
    category: "University",
    description: "Symbiosis Institute of Technology Engineering Entrance Exam.",
    body: "Symbiosis International University",
    mode: "Computer-Based Test (CBT)",
    duration: "~1 Hour",
    marking: "Check latest official SIT brochure",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "SIT Pune, Nagpur, Hyderabad & Bengaluru",
    accent: "text-rose-300 bg-rose-500/10 border-rose-400/30",
    iconKey: "grad",
  },
  {
    slug: "nmims-cet",
    name: "NMIMS-CET",
    shortName: "NMIMS-CET",
    category: "University",
    description: "Entrance test for B.Tech and MBA Tech programs at NMIMS.",
    body: "SVKM's NMIMS",
    mode: "Computer-Based Test (CBT)",
    duration: "~2 Hours",
    marking: "Check latest official NMIMS brochure",
    subjects: "Physics, Chemistry, Mathematics, Logical Intelligence, Verbal",
    colleges: "NMIMS Mumbai, Shirpur, Navi Mumbai, Indore & Hyderabad",
    accent: "text-amber-300 bg-amber-500/10 border-amber-400/30",
    iconKey: "cpu",
  },
  {
    slug: "bvp-cet",
    name: "BVP CET",
    shortName: "BVP CET",
    category: "University",
    description: "Bharati Vidyapeeth Common Entrance Test for engineering admissions.",
    body: "Bharati Vidyapeeth Deemed University",
    mode: "Computer-Based Test (CBT)",
    duration: "~3 Hours",
    marking: "Check latest official BVP brochure",
    subjects: "Physics, Mathematics",
    colleges: "BVDU College of Engineering, Pune",
    accent: "text-blue-300 bg-blue-500/10 border-blue-400/30",
    iconKey: "flask",
  },
  {
    slug: "kleee",
    name: "KLEEE",
    shortName: "KLEEE",
    category: "University",
    description: "KL Engineering Entrance Examination for KL University campuses.",
    body: "KL Deemed to be University",
    mode: "Online / Offline Test",
    duration: "~3 Hours",
    marking: "Check latest official KLU brochure",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "KL University Vijayawada & Hyderabad",
    accent: "text-emerald-300 bg-emerald-500/10 border-emerald-400/30",
    iconKey: "grad",
  },
  {
    slug: "saat",
    name: "SAAT",
    shortName: "SAAT",
    category: "University",
    description: "Siksha 'O' Anusandhan Admission Test for engineering & tech courses.",
    body: "SOA Deemed to be University",
    mode: "Computer-Based Test (CBT)",
    duration: "~2 Hours",
    marking: "Check latest official SOA brochure",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "ITER, SOA Bhubaneswar",
    accent: "text-slate-300 bg-white/5 border-white/20",
    iconKey: "grad",
  },
  {
    slug: "ipu-cet",
    name: "IPU CET",
    shortName: "IPU CET",
    category: "University",
    description: "GGSIPU entrance test for select engineering & biotech programs.",
    body: "Guru Gobind Singh Indraprastha University",
    mode: "Computer-Based Test (CBT)",
    duration: "~2 Hours 30 Mins",
    marking: "Check latest official GGSIPU brochure",
    subjects: "Physics, Chemistry, Mathematics / Biology",
    colleges: "GGSIPU Main & Affiliated Institutes",
    accent: "text-slate-300 bg-white/5 border-white/20",
    iconKey: "compass",
  },
  {
    slug: "snucee",
    name: "SNUCEE",
    shortName: "SNUCEE",
    category: "University",
    description: "Shiv Nadar University Chennai Entrance Examination for B.Tech.",
    body: "Shiv Nadar University Chennai",
    mode: "Computer-Based Test (CBT)",
    duration: "~2 Hours",
    marking: "Check latest official SNUC brochure",
    subjects: "Physics, Chemistry, Mathematics, Aptitude",
    colleges: "Shiv Nadar University Chennai",
    accent: "text-slate-300 bg-white/5 border-white/20",
    iconKey: "cpu",
  },
  {
    slug: "vsat",
    name: "VSAT",
    shortName: "VSAT",
    category: "University",
    description: "Vignan's Scholastic Aptitude Test for B.Tech programs.",
    body: "Vignan's University (VFSTR)",
    mode: "Computer-Based Test (CBT)",
    duration: "~2 Hours 30 Mins",
    marking: "Check latest official Vignan brochure",
    subjects: "Physics, Chemistry, Mathematics, English & Aptitude",
    colleges: "VFSTR Guntur & Vignan Campuses",
    accent: "text-slate-300 bg-white/5 border-white/20",
    iconKey: "grad",
  },
];

type ModalExam =
  | { kind: "active"; exam: ExamWithCount; meta: ExamMetaInfo }
  | { kind: "soon"; exam: ComingSoonExam };

function getExamMeta(exam: Exam): ExamMetaInfo {
  const key = exam.slug.toLowerCase();
  if (EXAM_INFO_MAP[key]) return EXAM_INFO_MAP[key];
  if (key.includes("main")) return EXAM_INFO_MAP["jee-main"];
  if (key.includes("adv")) return EXAM_INFO_MAP["jee-advanced"];
  if (key.includes("bits")) return EXAM_INFO_MAP["bitsat"];
  if (key.includes("vit")) return EXAM_INFO_MAP["viteee"];
  if (key.includes("mht")) return EXAM_INFO_MAP["mht-cet"];
  if (key.includes("eapcet") || key.includes("eamcet")) return EXAM_INFO_MAP["tg-eapcet"];

  return {
    body: "Official Entrance Examination Authority",
    mode: "Computer-Based Test (CBT)",
    duration: "3 Hours",
    marking: "Standard Entrance Pattern",
    subjects: "Physics, Chemistry, Mathematics",
    colleges: "Top Engineering & Science Institutes",
    accent: "text-cyan-300 bg-cyan-500/10 border-cyan-400/35",
    iconKey: "grad",
  };
}

function ExamIcon({ iconKey, className }: { iconKey: ExamMetaInfo["iconKey"]; className?: string }) {
  switch (iconKey) {
    case "atom":
      return <Atom className={className} />;
    case "award":
      return <Award className={className} />;
    case "cpu":
      return <Cpu className={className} />;
    case "flask":
      return <FlaskConical className={className} />;
    case "compass":
      return <Compass className={className} />;
    default:
      return <GraduationCap className={className} />;
  }
}

export function ExamSelector({ exams }: ExamSelectorProps) {
  const [modalExam, setModalExam] = useState<ModalExam | null>(null);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "soon">("all");

  const activeKeys = useMemo(() => {
    const s = new Set<string>();
    for (const e of exams) {
      s.add(e.slug.toLowerCase());
      s.add(e.short_name.toLowerCase());
    }
    return s;
  }, [exams]);

  const comingSoonList = useMemo(
    () =>
      COMING_SOON_EXAMS.filter(
        (e) =>
          !activeKeys.has(e.slug.toLowerCase()) &&
          !activeKeys.has(e.shortName.toLowerCase())
      ),
    [activeKeys]
  );

  const normalizedQuery = query.trim().toLowerCase();

  const visibleActive = useMemo(() => {
    if (filter === "soon") return [];
    if (!normalizedQuery) return exams;
    return exams.filter(
      (e) =>
        e.name.toLowerCase().includes(normalizedQuery) ||
        e.short_name.toLowerCase().includes(normalizedQuery) ||
        (e.description ?? "").toLowerCase().includes(normalizedQuery)
    );
  }, [exams, filter, normalizedQuery]);

  const visibleSoon = useMemo(() => {
    if (filter === "active") return [];
    if (!normalizedQuery) return comingSoonList;
    return comingSoonList.filter(
      (e) =>
        e.name.toLowerCase().includes(normalizedQuery) ||
        e.shortName.toLowerCase().includes(normalizedQuery) ||
        e.category.toLowerCase().includes(normalizedQuery) ||
        e.body.toLowerCase().includes(normalizedQuery) ||
        e.description.toLowerCase().includes(normalizedQuery)
    );
  }, [comingSoonList, filter, normalizedQuery]);

  const totalCount = exams.length + comingSoonList.length;

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-12 pt-1">
      {/* Header */}
      <div className="space-y-4 border-b border-white/10 pb-5">
        <Link
          href="/home"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 hover:text-cyan-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
        </Link>

        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-cyan-300 mb-2">
              <Sparkles className="h-3 w-3" /> Solve. Analyze. Conquer.
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              PYQ Arena
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-zinc-400">
              Explore live question banks and upcoming engineering entrance exams across India.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-cyan-300">
              <Layers className="h-3.5 w-3.5" />
              {exams.length} Active
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-950 px-3 py-1.5 text-xs text-zinc-300">
              <Clock className="h-3.5 w-3.5 text-zinc-400" />
              {totalCount} Total
            </span>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search exams (JEE, KCET, WBJEE, COMEDK, SRMJEEE...)"
              className="w-full rounded-xl border border-white/10 bg-zinc-950 py-2 pl-9 pr-3 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:border-cyan-400/60 focus:outline-none transition"
            />
          </div>

          <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-zinc-950 p-1">
            {(
              [
                { id: "all", label: `All (${totalCount})` },
                { id: "active", label: `Active (${exams.length})` },
                { id: "soon", label: `Coming Soon (${comingSoonList.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition ${
                  filter === tab.id
                    ? "bg-white text-black shadow-sm"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Active Exams */}
      {visibleActive.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-cyan-400">
              Active Arenas
            </h2>
            <span className="text-[11px] text-zinc-500">
              {visibleActive.length} ready to practice
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {visibleActive.map((exam) => {
              const meta = getExamMeta(exam);
              return (
                <div
                  key={exam.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-zinc-950 p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:shadow-[0_0_24px_-8px_rgba(34,211,238,0.35)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${meta.accent}`}
                        >
                          <ExamIcon iconKey={meta.iconKey} className="h-5 w-5" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="truncate font-display text-base sm:text-lg font-bold text-white group-hover:text-cyan-200 transition-colors">
                            {exam.name}
                          </h3>
                          <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                            <Calendar className="h-3 w-3 text-zinc-500" /> Since {exam.started_year}
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setModalExam({ kind: "active", exam, meta })}
                        title={`View ${exam.name} exam details`}
                        aria-label={`View ${exam.name} exam details`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-black text-zinc-400 hover:border-cyan-400/50 hover:text-cyan-300 transition"
                      >
                        <Info className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="mt-3 text-xs text-zinc-400 leading-relaxed line-clamp-2">
                      {exam.description ??
                        `Chapter-wise and shift-wise ${exam.name} archive with solutions.`}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                    <span className="rounded-lg border border-white/10 bg-black px-2.5 py-1 font-mono text-[11px] font-semibold text-zinc-200">
                      {exam.questionCount.toLocaleString("en-IN")} PYQs
                    </span>

                    <Link
                      href={`/pyq/${exam.slug}`}
                      prefetch={true}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-black hover:bg-cyan-300 active:scale-95 transition"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Enter Arena
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Coming Soon Indian Engineering Exams */}
      {visibleSoon.length > 0 && (
        <section className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-zinc-400">
              All India Engineering Exams {"\u00B7"} Coming Soon
            </h2>
            <span className="text-[11px] text-zinc-500">
              {visibleSoon.length} exams queued
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {visibleSoon.map((exam) => (
              <div
                key={exam.slug}
                className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-black/90 p-4 sm:p-5 transition-all duration-200 hover:border-white/25 hover:bg-zinc-950/90"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border opacity-85 ${exam.accent}`}
                      >
                        <ExamIcon iconKey={exam.iconKey} className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-base font-bold text-zinc-100">
                          {exam.name}
                        </h3>
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                          {exam.category}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setModalExam({ kind: "soon", exam })}
                      title={`View ${exam.name} details`}
                      aria-label={`View ${exam.name} details`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-zinc-950 text-zinc-400 hover:border-white/30 hover:text-white transition"
                    >
                      <Info className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-3 text-xs text-zinc-400 leading-relaxed line-clamp-2">
                    {exam.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <span className="rounded-lg border border-amber-400/25 bg-amber-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                    Coming Soon
                  </span>

                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-950 px-3 py-1.5 text-xs font-medium text-zinc-500 cursor-not-allowed">
                    <Lock className="h-3 w-3" />
                    Queued
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {visibleActive.length === 0 && visibleSoon.length === 0 && (
        <div className="rounded-2xl border border-white/10 bg-zinc-950 p-8 text-center">
          <p className="text-sm text-zinc-400">
            No engineering exams matched &ldquo;{query}&rdquo;.
          </p>
        </div>
      )}

      {/* Exam Information Modal */}
      {modalExam && (
        <div
          onClick={() => setModalExam(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl border border-white/15 bg-zinc-950 p-5 shadow-2xl space-y-4"
          >
            {(() => {
              const title = modalExam.exam.name;
              const meta = modalExam.kind === "active" ? modalExam.meta : modalExam.exam;
              return (
                <>
                  <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3.5">
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${meta.accent}`}
                      >
                        <ExamIcon iconKey={meta.iconKey} className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-lg font-bold text-white">{title}</h3>
                          {modalExam.kind === "soon" && (
                            <span className="rounded-md border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-mono uppercase text-amber-300">
                              Coming Soon
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-zinc-400">{meta.body}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setModalExam(null)}
                      className="rounded-lg p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="rounded-xl border border-white/10 bg-black p-3">
                      <p className="text-[10px] uppercase tracking-wider text-zinc-500 flex items-center gap-1">
                        <Clock className="h-3 w-3 text-cyan-400" /> Duration &amp; Format
                      </p>
                      <p className="mt-1 font-medium text-zinc-100">{meta.duration}</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-black p-3">
                      <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                        Exam Mode
                      </p>
                      <p className="mt-1 font-medium text-zinc-100">{meta.mode}</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-black p-3 sm:col-span-2">
                      <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                        Marking Scheme
                      </p>
                      <p className="mt-1 font-medium text-zinc-100">{meta.marking}</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-black p-3 sm:col-span-2">
                      <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                        Subjects Covered
                      </p>
                      <p className="mt-1 font-medium text-zinc-100">{meta.subjects}</p>
                    </div>
                    <div className="rounded-xl border border-white/10 bg-black p-3 sm:col-span-2">
                      <p className="text-[10px] uppercase tracking-wider text-zinc-500">
                        Participating Institutes
                      </p>
                      <p className="mt-1 font-medium text-zinc-100">{meta.colleges}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setModalExam(null)}
                      className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-zinc-300 hover:bg-white/10 transition"
                    >
                      Close
                    </button>
                    {modalExam.kind === "active" ? (
                      <Link
                        href={`/pyq/${modalExam.exam.slug}`}
                        onClick={() => setModalExam(null)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-cyan-300 transition"
                      >
                        Open {modalExam.exam.short_name} Arena <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-2 text-xs font-semibold text-amber-300">
                        <Lock className="h-3.5 w-3.5" /> PYQ Bank Coming Soon
                      </span>
                    )}
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
// ===== [END SECTION] =====