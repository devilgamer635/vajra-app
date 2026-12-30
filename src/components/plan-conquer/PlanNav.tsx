"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck2, Clock, LayoutGrid, Target, Timer } from "lucide-react";

const TABS = [
  { href: "/study-corner/syllabus", label: "Syllabus Tracker", icon: Target },
  { href: "/study-corner/schedule", label: "Study Schedule", icon: CalendarCheck2 },
  { href: "/study-corner/routine", label: "24h Routine", icon: Clock },
  { href: "/study-corner/timer", label: "Focus Studio", icon: Timer },
];

export function PlanConquerNav() {
  const pathname = usePathname();

  return (
    <div className="rounded-2xl border border-slate-800/90 bg-[#0b1324]/95 p-2 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href="/study-corner/plan-and-conquer" className="flex items-center gap-2 px-2 py-1 group">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/15 text-cyan-300 shadow-sm">
            <LayoutGrid className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-bold tracking-tight text-white group-hover:text-cyan-300 transition">
              Plan &amp; Conquer
            </p>
            <p className="text-[10px] font-medium text-slate-400">Unified Productivity Suite</p>
          </div>
        </Link>
        <nav className="flex flex-wrap items-center gap-1.5">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = pathname === tab.href || pathname?.startsWith(tab.href + "/");
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={
                  active
                    ? "inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/40 bg-cyan-500/20 px-3 py-2 text-xs font-semibold text-cyan-200 shadow-sm"
                    : "inline-flex items-center gap-1.5 rounded-xl border border-transparent px-3 py-2 text-xs font-medium text-slate-300 hover:border-slate-700 hover:bg-slate-800/70 hover:text-white transition"
                }
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
