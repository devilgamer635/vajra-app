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
    <div className="rounded-2xl border border-slate-200/90 bg-white/95 p-2 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 px-2 py-1">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-sm">
            <LayoutGrid className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-bold tracking-tight text-slate-900">Plan &amp; Conquer</p>
            <p className="text-[10px] font-medium text-slate-500">Unified Productivity Suite</p>
          </div>
        </div>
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
                    ? "inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white shadow-sm"
                    : "inline-flex items-center gap-1.5 rounded-xl border border-transparent px-3 py-2 text-xs font-medium text-slate-600 hover:border-slate-200 hover:bg-slate-50 hover:text-slate-900"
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