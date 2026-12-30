"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookMarked, Building2, Compass, GraduationCap } from "lucide-react";

const WORLD_ITEMS = [
  {
    title: "Books",
    href: "/study-corner/books",
    badge: "Curated List",
    description: "Subject-wise reference books and practice guides mapped by difficulty.",
    icon: BookMarked,
  },
  {
    title: "Faculty",
    href: "/study-corner/faculty",
    badge: "PCM Educators",
    description: "Explore top Physics, Chemistry, and Mathematics faculty and teaching styles.",
    icon: GraduationCap,
  },
  {
    title: "Mentors",
    href: "/study-corner/mentors",
    badge: "Strategy & Prep",
    description: "Structured guidance and preparation playbooks from experienced mentors.",
    icon: Compass,
  },
  {
    title: "Coaching",
    href: "/study-corner/coaching",
    badge: "Offline & Online",
    description: "Compare offline, hybrid, and online coaching options with key details and focus areas.",
    icon: Building2,
  },
];

export default function WorldHubPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      <div>
        <Link href="/home" className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white mb-2">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Home
        </Link>
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">World</h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Select Books, Faculty, Mentors, or Coaching to open its dedicated page.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {WORLD_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b1324] p-5 hover:border-cyan-400/50 hover:bg-[#101a30] transition"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-[#070b14] px-2.5 py-0.5 text-[11px] text-slate-300">
                    {item.badge}
                  </span>
                </div>
                <h2 className="text-base font-bold text-white group-hover:text-cyan-300 transition">
                  {item.title}
                </h2>
                <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
              </div>
              <div className="mt-4 inline-flex items-center text-xs font-semibold text-cyan-300 group-hover:translate-x-0.5 transition">
                Open {item.title} <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
