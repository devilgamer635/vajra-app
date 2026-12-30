// ===== [SECTION: LAYOUT / AppShell] =====
"use client";

import React, { Suspense, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { TopBar } from "./TopBar";
import { NavDrawer } from "./NavDrawer";
import { GemBurstOverlay, emitGemCredit } from "./GemBurstOverlay";
import { GlobalSearch } from "@/components/ui/GlobalSearch";
import { TopProgressBar } from "@/components/ui/TopProgressBar";
import { AppTourModal } from "@/components/tour/AppTourModal";
import { CelebrationOverlay } from "@/components/ui/CelebrationOverlay";
import { triggerCelebration } from "@/lib/study-vault/client";
import type { Profile } from "@/types/database.types";

interface AppShellProps {
  profile: Profile | null;
  children: React.ReactNode;
}

export function AppShell({ profile, children }: AppShellProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeExamLocked, setActiveExamLocked] = useState(false);

  const isMockSessionRoute = /^\/mock\/[^/]+$/.test(pathname);
  const isFocusTimer = pathname === "/study-corner/timer";

  // Listen to MockTestPlayer live exam lock events (so completed MockResultView stays unlocked)
  useEffect(() => {
    if (!isMockSessionRoute) {
      setActiveExamLocked(false);
      return;
    }
    setActiveExamLocked(document.documentElement.dataset.virtusExamLive === "1");
    const onLockChange = (e: Event) => {
      const locked = Boolean((e as CustomEvent<{ locked?: boolean }>).detail?.locked);
      setActiveExamLocked(locked);
      if (locked) {
        setDrawerOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("VIRTUS:exam-lock", onLockChange);
    return () => window.removeEventListener("VIRTUS:exam-lock", onLockChange);
  }, [isMockSessionRoute]);

  const isNavLocked = activeExamLocked || isFocusTimer;

  useEffect(() => {
    if (!profile) return;
    const timer = setInterval(async () => {
      if (document.visibilityState !== "visible") return;
      try {
        const res = await fetch("/api/gems/credit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "study_time_10m" }),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.awarded > 0) {
            emitGemCredit(data);
            triggerCelebration({
              title: "Study Gems Earned!",
              subtitle: "Consistent study session bonus",
              type: "gems",
              gems: Number(data.awarded),
            });
          }
        }
      } catch {
        // Silent retry next interval
      }
    }, 10 * 60 * 1000);

    return () => clearInterval(timer);
  }, [profile]);

  return (
    <div className="min-h-[100dvh] flex flex-col overflow-x-clip">
      <Suspense fallback={null}>
        <TopProgressBar />
      </Suspense>

      <TopBar
        initialGems={profile?.vajra_gems_balance ?? 0}
        isExamLocked={activeExamLocked}
        onOpenDrawer={() => {
          if (!isNavLocked) setDrawerOpen(true);
        }}
        onOpenSearch={() => {
          if (!isNavLocked) setSearchOpen(true);
        }}
      />

      {!isNavLocked && (
        <>
          <NavDrawer
            open={drawerOpen}
            onClose={() => setDrawerOpen(false)}
            profile={profile}
          />
          <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
        </>
      )}

      <GemBurstOverlay />
      {!activeExamLocked && <AppTourModal />}

      <main className="flex-1 w-full mx-auto max-w-7xl px-3 sm:px-6 py-5 sm:py-7 safe-bottom">
        {children}
      </main>
      <CelebrationOverlay />
    </div>
  );
}
// ===== [END SECTION] =====
