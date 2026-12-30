"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  BookMarked,
  BookOpenCheck,
  Building2,
  CalendarClock,
  CheckSquare,
  ChevronDown,
  Compass,
  Gem,
  Globe,
  GraduationCap,
  Layers,
  Menu,
  Network,
  Search,
  Sparkles,
  StickyNote,
  Target,
  Timer,
  X,
} from "lucide-react";

export interface TopBarProps {
  initialGems?: number;
  onOpenDrawer?: () => void;
  onOpenSearch?: () => void;
}

interface NavSubItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavGroup {
  key: "study-corner" | "plan-conquer" | "world";
  title: string;
  hubHref: string;
  items: NavSubItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    key: "study-corner",
    title: "Study Corner",
    hubHref: "/study-corner",
    items: [
      { label: "Flashcards", href: "/study-corner/flashcards", icon: Layers },
      { label: "Short Notes", href: "/study-corner/notes", icon: StickyNote },
      { label: "Mind Maps", href: "/study-corner/mind-maps", icon: Network },
      { label: "Mistake Log", href: "/study-corner/mistake-log", icon: AlertTriangle },
      { label: "NCERT", href: "/study-corner/ncert", icon: BookOpenCheck },
    ],
  },
  {
    key: "plan-conquer",
    title: "Plan & Conquer",
    hubHref: "/study-corner/plan-and-conquer",
    items: [
      { label: "Syllabus Tracker", href: "/study-corner/syllabus", icon: CheckSquare },
      { label: "Schedule", href: "/study-corner/schedule", icon: CalendarClock },
      { label: "24h Routine", href: "/study-corner/routine", icon: Sparkles },
      { label: "Focus Mode", href: "/study-corner/timer", icon: Timer },
    ],
  },
  {
    key: "world",
    title: "World",
    hubHref: "/study-corner/world",
    items: [
      { label: "Books", href: "/study-corner/books", icon: BookMarked },
      { label: "Faculty", href: "/study-corner/faculty", icon: GraduationCap },
      { label: "Mentors", href: "/study-corner/mentors", icon: Compass },
      { label: "Coaching", href: "/study-corner/coaching", icon: Building2 },
    ],
  },
];

export function TopBar({ initialGems = 0, onOpenDrawer, onOpenSearch }: TopBarProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    "study-corner": true,
    "plan-conquer": true,
    world: true,
  });

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const toggleGroup = (key: string) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleMenuClick = () => {
    if (onOpenDrawer) {
      onOpenDrawer();
    } else {
      setDrawerOpen(true);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#070b14]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleMenuClick}
              aria-label="Open navigation sidebar"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#0b1324] text-slate-200 hover:border-cyan-400/40 hover:text-white transition"
            >
              <Menu className="h-4 w-4" />
            </button>

            <Link href="/home" className="text-sm font-extrabold tracking-widest text-white">
              VIRTUS
            </Link>
          </div>

          <div className="flex items-center gap-2">
            {onOpenSearch && (
              <button
                type="button"
                onClick={onOpenSearch}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0b1324] px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-cyan-400/40 hover:text-white transition"
              >
                <Search className="h-3.5 w-3.5 text-cyan-400" />
                <span>Search</span>
              </button>
            )}
            <Link
              href="/pyq"
              className="hidden md:inline-flex items-center rounded-xl border border-white/10 bg-[#0b1324] px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-cyan-400/40 hover:text-white transition"
            >
              PYQ Arena
            </Link>
            <Link
              href="/mock"
              className="hidden md:inline-flex items-center rounded-xl border border-white/10 bg-[#0b1324] px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-cyan-400/40 hover:text-white transition"
            >
              Mock Arena
            </Link>
            <div className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3 py-1.5 text-xs font-semibold text-cyan-200">
              <Gem className="h-3.5 w-3.5 text-cyan-300" />
              <span>{initialGems}</span>
            </div>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />

          <aside className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col border-r border-white/10 bg-[#070b14] text-slate-100 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3.5">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-cyan-400" />
                <span className="text-sm font-bold tracking-wider text-white">VIRTUS NAV</span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation sidebar"
                className="rounded-lg border border-white/10 bg-[#0b1324] p-1.5 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-3">
              <div className="space-y-1">
                <Link
                  href="/home"
                  className={`flex items-center rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    pathname === "/home"
                      ? "bg-cyan-500/15 text-cyan-200 border border-cyan-400/30"
                      : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  Home Dashboard
                </Link>
                <Link
                  href="/pyq"
                  className={`flex items-center rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    pathname?.startsWith("/pyq")
                      ? "bg-cyan-500/15 text-cyan-200 border border-cyan-400/30"
                      : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  PYQ Arena
                </Link>
                <Link
                  href="/mock"
                  className={`flex items-center rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    pathname?.startsWith("/mock")
                      ? "bg-cyan-500/15 text-cyan-200 border border-cyan-400/30"
                      : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  Mock Arena
                </Link>
                <Link
                  href="/study-corner/predictors"
                  className={`flex items-center rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    pathname?.startsWith("/study-corner/predictors")
                      ? "bg-cyan-500/15 text-cyan-200 border border-cyan-400/30"
                      : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  Predictors
                </Link>
              </div>

              {NAV_GROUPS.map((group) => {
                const isOpen = !!expanded[group.key];
                return (
                  <div
                    key={group.key}
                    className="rounded-2xl border border-white/10 bg-[#0b1324]/90 overflow-hidden"
                  >
                    <div className="flex items-center justify-between px-3 py-2.5">
                      <Link
                        href={group.hubHref}
                        className="flex flex-1 items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-cyan-300 transition"
                      >
                        {group.key === "world" && <Globe className="h-3.5 w-3.5 text-cyan-400" />}
                        <span>{group.title}</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleGroup(group.key)}
                        aria-label={`Toggle ${group.title} dropdown`}
                        className="rounded-lg p-1 text-slate-400 hover:bg-white/[0.06] hover:text-white transition"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
                        />
                      </button>
                    </div>

                    {isOpen && (
                      <div className="border-t border-white/10 bg-[#070b14]/70 px-2 py-1.5 space-y-0.5">
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          const active = pathname === item.href;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              className={`flex items-center gap-2.5 rounded-xl px-2.5 py-2 text-xs font-medium transition ${
                                active
                                  ? "bg-cyan-500/15 text-cyan-200 border border-cyan-400/30"
                                  : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                              }`}
                            >
                              <Icon className="h-3.5 w-3.5 shrink-0 text-cyan-400/90" />
                              <span>{item.label}</span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="pt-2 border-t border-white/10 space-y-1">
                <Link
                  href="/connect"
                  className="block rounded-xl px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/[0.04] hover:text-white"
                >
                  Connect
                </Link>
                <Link
                  href="/settings"
                  className="block rounded-xl px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/[0.04] hover:text-white"
                >
                  Settings
                </Link>
                <Link
                  href="/about"
                  className="block rounded-xl px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/[0.04] hover:text-white"
                >
                  About Us
                </Link>
              </div>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
}

export default TopBar;
