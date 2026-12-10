// ===== [SECTION: APP / protected / study-corner / faculty / page] =====
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, GraduationCap, Award, MonitorPlay, BookOpen } from "lucide-react";

type SubjectKey = "Physics" | "Chemistry" | "Mathematics";

interface FacultyProfile {
  name: string;
  qualification: string;
  platform: string;
  specialization: string;
  achievements: string;
}

const FACULTY_DIRECTORY: Record<SubjectKey, FacultyProfile[]> = {
  Physics: [
    {
      name: "Ashish Arora Sir",
      qualification: "B.Tech, Senior Physics Educator & Author (Physics Galaxy)",
      platform: "Physics Galaxy (YouTube) / Allen Digital",
      specialization: "JEE Main & Advanced Mechanics, Electrodynamics & Olympiad Physics",
      achievements:
        "Mentored multiple AIR-1 and Top-10 rankers in JEE Advanced & IPhO; known for visual derivations and NCERT checklists.",
    },
    {
      name: "Amit Bijarnia Sir (ABJ Sir)",
      qualification: "B.Tech, IIT Delhi",
      platform: "Competishun (Mohit Tyagi YouTube & App)",
      specialization: "Complete Class 11 & 12 JEE Main + Advanced Theory & Illustrations",
      achievements:
        "Renowned for structured board-style derivations covering every JEE Advanced concept from basics to Olympiad level.",
    },
    {
      name: "Nitin Sachan Sir",
      qualification: "B.Tech, IIT Madras",
      platform: "INSPIRE / Unacademy / Independent",
      specialization: "Advanced Mechanics, Rotational Dynamics & Multi-Concept Problems",
      achievements:
        "Celebrated among Top-500 JEE Advanced aspirants for deep calculus-based physics problem solving.",
    },
    {
      name: "Rajwant Singh Sir",
      qualification: "B.Tech, IIT (ISM) Dhanbad",
      platform: "Physics Wallah (PW)",
      specialization: "JEE Main & Advanced Concept Building & Problem Practice",
      achievements:
        "Helped hundreds of thousands of students build strong FBD visualization and PYQ accuracy.",
    },
  ],
  Chemistry: [
    {
      name: "Alok Kumar Sir (ALK Sir)",
      qualification: "B.Tech, IIT Delhi",
      platform: "Competishun (Mohit Tyagi YouTube & App)",
      specialization: "Physical & Inorganic Chemistry (JEE Main & Advanced)",
      achievements:
        "Known for complete coverage of Inorganic reactions, Qualitative Analysis, and rigorous Physical Chemistry.",
    },
    {
      name: "Neeraj Saini Sir (NS Sir)",
      qualification: "M.Sc. Chemistry, Senior Organic Educator",
      platform: "Competishun (Mohit Tyagi YouTube & App)",
      specialization: "Organic Chemistry Reaction Mechanisms, Stereochemistry & Synthesis",
      achievements:
        "Builds Organic Chemistry from pure electronic effects and intermediate stability rather than rote memorization.",
    },
    {
      name: "Sakshi Vora Ma'am",
      qualification: "B.Tech, IIT Roorkee",
      platform: "Vora Classes (YouTube & App)",
      specialization: "NCERT Line-by-Line Inorganic, Physical & Rapid Revision One-Shots",
      achievements:
        "Famous for crisp NCERT decoding, periodic table mnemonics, and high-yield JEE Main revision series.",
    },
    {
      name: "Pankaj Sijairya Sir",
      qualification: "Senior Chemistry Educator",
      platform: "Physics Wallah (PW) / Pankaj Sir Chemistry",
      specialization: "Organic & Physical Chemistry Shortcuts & PYQ Mastery",
      achievements:
        "Widely followed for structured reaction flowcharts, named-reaction summaries, and rapid numerical tricks.",
    },
  ],
  Mathematics: [
    {
      name: "Mohit Tyagi Sir",
      qualification: "B.Tech, IIT Delhi",
      platform: "Competishun (YouTube & App)",
      specialization: "Calculus, Algebra, Coordinate Geometry & Vectors (JEE Main + Adv)",
      achievements:
        "Pioneer of free full-length JEE Advanced mathematics lectures on YouTube; mentored numerous Top-100 AIRs.",
    },
    {
      name: "Nishant Vora Sir",
      qualification: "B.Tech, IIT Patna",
      platform: "Vora Classes (YouTube & App)",
      specialization: "Calculus, Coordinate Geometry & JEE Main High-Speed Problem Solving",
      achievements:
        "Known for turning lengthy JEE Main algebra and calculus problems into fast graphical and substitution approaches.",
    },
    {
      name: "Gavesh Bhardwaj Sir (GB Sir)",
      qualification: "B.Tech, Senior Kota Mathematics Mentor",
      platform: "Motion / Apni Kaksha / Etoos",
      specialization: "Integral Calculus, Conic Sections & Combinatorics",
      achievements:
        "Over 18+ years of Kota classroom mentorship with multiple Top-50 JEE Advanced rankers.",
    },
    {
      name: "Sachin Jakhar Sir",
      qualification: "B.Tech, NIT Kurukshetra",
      platform: "Physics Wallah (PW)",
      specialization: "Differential Calculus, Matrices & 3D Vector Geometry",
      achievements:
        "Renowned for step-by-step question selection strategy and pattern recognition across recent NTA JEE Main shifts.",
    },
  ],
};

export default function DedicatedFacultyPage() {
  const [subject, setSubject] = useState<SubjectKey>("Physics");

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-14 pt-1">
      <div className="border-b border-slate-800 pb-5 space-y-3">
        <Link
          href="/study-corner"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-sky-400 transition"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Study Corner
        </Link>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Best Online Faculty Directory
            </h1>
            <p className="text-xs sm:text-sm text-slate-400">
              Subject-wise guide to top JEE educators, qualifications, platforms &amp; achievements
            </p>
          </div>

          <div className="flex gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] p-1">
            {(["Physics", "Chemistry", "Mathematics"] as SubjectKey[]).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSubject(sub)}
                className={
                  subject === sub
                    ? "rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-slate-950"
                    : "rounded-lg px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white"
                }
              >
                {sub}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FACULTY_DIRECTORY[subject].map((teacher) => (
          <article
            key={teacher.name}
            className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-3.5"
          >
            <div>
              <h2 className="font-display text-lg font-bold text-white">{teacher.name}</h2>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-sky-300">
                <GraduationCap className="h-3.5 w-3.5 shrink-0" />
                {teacher.qualification}
              </p>
            </div>

            <div className="space-y-2 text-xs">
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2 flex items-center gap-2 text-slate-200">
                <MonitorPlay className="h-3.5 w-3.5 text-indigo-400 shrink-0" />
                <span>
                  <strong className="text-slate-400">Platform:</strong> {teacher.platform}
                </span>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2 flex items-center gap-2 text-slate-200">
                <BookOpen className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                <span>
                  <strong className="text-slate-400">Focus:</strong> {teacher.specialization}
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-slate-300 pt-1">
              <Award className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <p>{teacher.achievements}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
// ===== [END SECTION] =====
