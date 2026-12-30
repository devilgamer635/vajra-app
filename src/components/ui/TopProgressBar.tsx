// ===== [SECTION: UI / TopProgressBar] =====
"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function TopProgressBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [completing, setCompleting] = useState(false);

  const trickleRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const fadeRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isRunningRef = useRef(false);

  const clearTimers = useCallback(() => {
    if (trickleRef.current) {
      clearInterval(trickleRef.current);
      trickleRef.current = null;
    }
    if (fadeRef.current) {
      clearTimeout(fadeRef.current);
      fadeRef.current = null;
    }
    if (safetyRef.current) {
      clearTimeout(safetyRef.current);
      safetyRef.current = null;
    }
  }, []);

  const finishProgress = useCallback(() => {
    if (!isRunningRef.current) return;
    isRunningRef.current = false;
    clearTimers();
    setProgress(100);
    setCompleting(true);
    fadeRef.current = setTimeout(() => {
      setVisible(false);
      setCompleting(false);
      setProgress(0);
    }, 320);
  }, [clearTimers]);

  const startProgress = useCallback(() => {
    clearTimers();
    isRunningRef.current = true;
    setCompleting(false);
    setVisible(true);
    setProgress(14);

    // Smoothly advance with asymptotic ease-out toward 88%
    trickleRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 88) return prev;
        const step = Math.max(0.8, (90 - prev) * 0.16);
        return Math.min(88, prev + step);
      });
    }, 110);

    // Safety cap so it never hangs if navigation is aborted
    safetyRef.current = setTimeout(() => {
      finishProgress();
    }, 8500);
  }, [clearTimers, finishProgress]);

  // Complete smoothly whenever route settles
  useEffect(() => {
    finishProgress();
  }, [pathname, searchParams, finishProgress]);

  // Trigger on internal anchor clicks + programmatic router.push (history.pushState)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("http") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download")
      ) {
        return;
      }
      const cleanHref = href.split("#")[0];
      if (cleanHref && cleanHref !== pathname) {
        startProgress();
      }
    };

    const origPushState = window.history.pushState.bind(window.history);
    window.history.pushState = function (...args: Parameters<History["pushState"]>) {
      const nextUrl = typeof args[2] === "string" ? args[2] : "";
      if (nextUrl && nextUrl.split("#")[0] !== window.location.pathname) {
        startProgress();
      }
      return origPushState(...args);
    };

    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.history.pushState = origPushState;
      clearTimers();
    };
  }, [pathname, startProgress, clearTimers]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed top-0 left-0 right-0 z-[120] h-[3px] pointer-events-none transition-opacity duration-300 ${
        completing ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="h-full w-full bg-cyan-500/10 backdrop-blur-[1px]">
        <div
          className="relative h-full bg-gradient-to-r from-sky-500 via-cyan-300 to-indigo-400 shadow-[0_0_12px_rgba(34,211,238,0.85)] transition-[width] duration-200 ease-out"
          style={{ width: `${progress}%` }}
        >
          <span className="absolute right-0 top-1/2 h-2 w-12 -translate-y-1/2 rounded-full bg-cyan-200/90 blur-[3px]" />
        </div>
      </div>
    </div>
  );
}
// ===== [END SECTION] =====
