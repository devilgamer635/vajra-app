// ===== [SECTION: LAYOUT / NavDrawer] =====
"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  BookOpenCheck,
  Swords,
  Sparkles,
  Library,
  Users,
  Info,
  Home,
  LogOut,
  ChevronRight,
} from "lucide-react";
import { VajraLogo } from "@/components/ui/VajraLogo";
import { DiamondBadge } from "@/components/ui/DiamondBadge";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";
import type { Profile } from "@/types/database.types";

interface NavDrawerProps {
  open: boolean;
  onClose: () => void;
  profile: Profile | null;
}

const NAV_MODULES = [
  { href: "/home", label: "Home Dashboard", tag: "Core", icon: Home },
  { href: "/pyq", label: "PYQ Hub", tag: "Flagship", icon: BookOpenCheck },
  { href: "/mock", label: "Mock Arena", tag: "Live NTA", icon: Swords },
  { href: "/practice", label: "Practice Arena", tag: "Soon", icon: Sparkles },
  { href: "/strike-ai", label: "Strike AI", tag: "Soon", icon: Sparkles },
  { href: "/study-corner", label: "Study Corner", tag: "Soon", icon: Library },
  { href: "/connect", label: "Connect", tag: "Soon", icon: Users },
  { href: "/about", label: "About Us", tag: "Info", icon: Info },
];

export function NavDrawer({ open, onClose, profile }: NavDrawerProps) {
  const pathname = usePathname();
  const router = useRouter();

  // Close drawer on Esc key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const handleLogout = async () => {
    onClose();
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/auth");
    router.refresh();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Dimmed, blurred backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            aria-hidden="true"
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md"
          />

          {/* Slide-in Drawer (supports swipe-left to dismiss) */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="VAJRA Navigation Menu"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 34 }}
            drag="x"
            dragConstraints={{ left: -240, right: 0 }}
            dragElastic={0.1}
            onDragEnd={(_, info) => {
              if (info.offset.x < -75) onClose();
            }}
            className="fixed inset-y-0 left-0 z-50 flex w-[84vw] max-w-[320px] flex-col border-r border-vajra-ice/15 bg-[#070B19]/95 backdrop-blur-2xl safe-top safe-bottom"
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <VajraLogo size="sm" />
              <button
                onClick={onClose}
                aria-label="Close navigation drawer"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 hover:border-vajra-cyan/50 hover:text-white transition"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Student Mini Profile Card */}
            {profile && (
              <div className="mx-4 mt-4 rounded-2xl vajra-glass vajra-prism-border p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="truncate font-display text-sm font-bold text-white">
                    {profile.full_name}
                  </p>
                  <DiamondBadge tierId={profile.current_tier_id} size="sm" />
                </div>
                <p className="mt-1 font-mono text-xs text-vajra-cyan">
                  {profile.user_code} · {profile.student_class}
                </p>
              </div>
            )}

            {/* Self-Contained Module Links */}
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5">
              {NAV_MODULES.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.href ||
                  (item.href !== "/home" && pathname.startsWith(item.href));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "group flex items-center justify-between rounded-2xl px-3.5 py-3 text-sm font-medium transition-all",
                      active
                        ? "bg-gradient-to-r from-vajra-cyan/20 via-vajra-blue/15 to-vajra-violet/20 text-white vajra-prism-border shadow-neon-cyan"
                        : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
                    )}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={cn(
                          "h-4 w-4 transition-colors",
                          active ? "text-vajra-cyan" : "text-slate-400 group-hover:text-vajra-cyan"
                        )}
                      />
                      <span>{item.label}</span>
                    </span>

                    <span className="flex items-center gap-1.5">
                      {item.tag === "Soon" && (
                        <span className="rounded-full bg-vajra-violet/20 px-2 py-0.5 text-[10px] font-semibold text-vajra-violet">
                          Soon
                        </span>
                      )}
                      <ChevronRight className="h-3.5 w-3.5 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Logout + "Made in India ♥" Footer */}
            <div className="border-t border-white/10 p-4 space-y-3">
              <button
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-2 rounded-2xl border border-red-500/30 bg-red-500/10 py-2.5 text-xs font-semibold text-red-200 hover:bg-red-500/20 transition"
              >
                <LogOut className="h-3.5 w-3.5" />
                Log Out
              </button>

              <p className="text-center text-xs tracking-wide text-slate-400">
                Made in India{" "}
                <span
                  aria-label="love"
                  className="inline-block text-vajra-pink drop-shadow-[0_0_8px_rgba(255,61,203,0.9)] animate-pulse"
                >
                  ♥
                </span>
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
// ===== [END SECTION] =====