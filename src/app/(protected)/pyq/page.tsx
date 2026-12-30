"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, ChevronRight, Clock, Sparkles } from "lucide-react";

interface ExamItem {
  slug: string;
  name: string;
  fullName: string;
  available?: boolean;
}

const AVAILABLE_EXAMS: ExamItem[] = [
  { slug: "jee-main", name: "JEE Main", fullName: "Joint Entrance Examination (Main) ? NITs, IIITs & GFTIs", available: true },
  { slug: "jee-advanced", name: "JEE Advanced", fullName: "Joint Entrance Examination (Advanced) ? IITs", available: true },
];

const YET_TO_COME_EXAMS: ExamItem[] = [
  { slug: "bitsat", name: "BITSAT", fullName: "Birla Institute of Technology & Science Admission Test" },
  { slug: "viteee", name: "VITEEE", fullName: "VIT Engineering Entrance Examination" },
  { slug: "srmjeee", name: "SRMJEEE", fullName: "SRM Joint Engineering Entrance Examination" },
  { slug: "met", name: "MET (Manipal)", fullName: "Manipal Entrance Test for B.Tech" },
  { slug: "comedk-uget", name: "COMEDK UGET", fullName: "Consortium of Medical, Engineering and Dental Colleges of Karnataka" },
  { slug: "mht-cet", name: "MHT CET", fullName: "Maharashtra Common Entrance Test (Engineering)" },
  { slug: "wbjee", name: "WBJEE", fullName: "West Bengal Joint Entrance Examination" },
  { slug: "kcet", name: "KCET", fullName: "Karnataka Common Entrance Test" },
  { slug: "tg-eapcet", name: "TG EAPCET", fullName: "Telangana Engineering, Agriculture & Pharmacy CET" },
  { slug: "ap-eapcet", name: "AP EAPCET", fullName: "Andhra Pradesh Engineering, Agriculture & Pharmacy CET" },
  { slug: "keam", name: "KEAM", fullName: "Kerala Engineering, Architecture & Medical Entrance" },
  { slug: "gujcet", name: "GUJCET", fullName: "Gujarat Common Entrance Test" },
  { slug: "ojee", name: "OJEE", fullName: "Odisha Joint Entrance Examination" },
  { slug: "upsee-uptac", name: "UPTAC / AKTU", fullName: "Uttar Pradesh Technical Admission Counselling" },
  { slug: "mpecet", name: "MPECP / MP BE", fullName: "Madhya Pradesh B.Tech Admissions" },
  { slug: "reap-rtu", name: "REAP", fullName: "Rajasthan Engineering Admission Process" },
  { slug: "hstes", name: "HSTES", fullName: "Haryana State Technical Education Society B.Tech" },
  { slug: "bput-odisha", name: "BPUT / JEE Main", fullName: "Biju Patnaik University of Technology Engineering" },
  { slug: "punjab-ptu", name: "PTU / IKG PTU", fullName: "I.K. Gujral Punjab Technical University B.Tech" },
  { slug: "cg-pet", name: "CG PET", fullName: "Chhattisgarh Pre-Engineering Test" },
  { slug: "jcece", name: "JCECE", fullName: "Jharkhand Combined Entrance Competitive Examination" },
  { slug: "bcece", name: "BCECE", fullName: "Bihar Combined Entrance Competitive Examination" },
  { slug: "kiitee", name: "KIITEE", fullName: "Kalinga Institute of Industrial Technology Entrance Exam" },
  { slug: "amrita-aeee", name: "AEEE (Amrita)", fullName: "Amrita Entrance Examination ? Engineering" },
  { slug: "pessat-pes", name: "PESSAT / PES", fullName: "PES University Engineering Entrance" },
  { slug: "cusat-cat", name: "CUSAT CAT", fullName: "Cochin University of Science and Technology Common Admission Test" },
  { slug: "ipucet-ggsipu", name: "IPU CET", fullName: "Guru Gobind Singh Indraprastha University CET" },
  { slug: "mu-oet", name: "MU-OET", fullName: "Maharaja Agrasen / University Engineering Entrance" },
  { slug: "cucet-cu", name: "CUCET", fullName: "Chandigarh University Common Entrance Test" },
  { slug: "lpu-nest", name: "LPUNEST", fullName: "Lovely Professional University National Entrance & Scholarship Test" },
  { slug: "snu-snusat", name: "SNUSAT", fullName: "Shiv Nadar University Scholastic Aptitude Test" },
  { slug: "bennet-bu", name: "BU Entrance", fullName: "Bennett University B.Tech Admissions" },
  { slug: "thapar-tiet", name: "TIET / JEE", fullName: "Thapar Institute of Engineering & Technology" },
  { slug: "nirma-nu", name: "Nirma B.Tech", fullName: "Nirma University B.Tech Admissions" },
  { slug: "daiict-dhiru", name: "DAIICT (DA-IICT)", fullName: "Dhirubhai Ambani Institute of ICT" },
  { slug: "iiith-ugee", name: "IIIT-H UGEE", fullName: "IIIT Hyderabad Undergraduate Entrance Examination" },
  { slug: "iiitd-jac", name: "IIIT-D / JAC Delhi", fullName: "IIIT Delhi & JAC Delhi B.Tech Admissions" },
  { slug: "isi-bmath-bstat", name: "ISI Entrance", fullName: "Indian Statistical Institute Undergraduate Entrance" },
  { slug: "cmi-entrance", name: "CMI Entrance", fullName: "Chennai Mathematical Institute Entrance Exam" },
  { slug: "nest-um-dae", name: "NEST", fullName: "National Entrance Screening Test (UM-DAE CEBS / NISER)" },
  { slug: "iat-iiser", name: "IISER IAT", fullName: "IISER Aptitude Test (BS-MS / B.Tech)" },
];

function PyqHubContent() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-8">
      <div>
        <Link href="/home" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white mb-2">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
        </Link>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-cyan-400" /> Previous Year Questions (PYQs)
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          All Indian engineering entrance exams ? available archives and upcoming rollouts.
        </p>
      </div>

      {/* Exams Available */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-emerald-400" />
          <h2 className="text-lg font-bold text-white">Exams Available</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {AVAILABLE_EXAMS.map((ex) => (
            <Link
              key={ex.slug}
              href={`/pyq/${ex.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-cyan-400/35 bg-[#0b1324] p-5 hover:border-cyan-400 hover:bg-[#101a30] transition"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                    Available Now
                  </span>
                  <ChevronRight className="h-4 w-4 text-cyan-300 group-hover:translate-x-0.5 transition" />
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition">
                  {ex.name}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {ex.fullName}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Yet to Come */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-amber-400" />
          <h2 className="text-lg font-bold text-white">Yet to Come</h2>
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-slate-400">
            {YET_TO_COME_EXAMS.length} Exams
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {YET_TO_COME_EXAMS.map((ex) => (
            <div
              key={ex.slug}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b1324]/80 p-4 opacity-85"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300">
                    Yet to Come
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white">{ex.name}</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed">{ex.fullName}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default function PyqPage() {
  return (
    <Suspense fallback={<div className="p-6 text-sm text-slate-400">Loading PYQs...</div>}>
      <PyqHubContent />
    </Suspense>
  );
}
