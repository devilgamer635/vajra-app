/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X, ZoomIn } from "lucide-react";

interface DiagramImageProps {
  src: string;
  alt?: string;
  compact?: boolean;
}

export function DiagramImage({ src, alt = "Question diagram", compact = false }: DiagramImageProps) {
  const [zoomed, setZoomed] = useState(false);
  const [mounted, setMounted] = useState(false);
  const lastClosedAtRef = useRef<number>(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  const openZoom = useCallback((e: React.MouseEvent | React.KeyboardEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (Date.now() - lastClosedAtRef.current < 250) return;
    setZoomed(true);
  }, []);

  const closeZoom = useCallback((e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    lastClosedAtRef.current = Date.now();
    setZoomed(false);
  }, []);

  useEffect(() => {
    if (!zoomed) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") {
        ev.preventDefault();
        lastClosedAtRef.current = Date.now();
        setZoomed(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [zoomed]);

  return (
    <>
      <span
        role="button"
        tabIndex={0}
        onClick={openZoom}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") openZoom(e);
        }}
        className={`group relative inline-flex cursor-zoom-in items-center justify-center rounded-xl bg-white p-2.5 border border-zinc-200 dark:border-zinc-700 shadow-sm hover:border-amber-500/60 transition focus:outline-none focus:ring-2 focus:ring-cyan-400/60 ${
          compact ? "max-h-36" : "max-h-72 my-3"
        }`}
        title="Click to zoom diagram"
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`object-contain rounded ${compact ? "max-h-28" : "max-h-64"} max-w-full`}
        />
        <span className="pointer-events-none absolute bottom-1.5 right-1.5 rounded-md bg-zinc-900/75 p-1 text-white opacity-0 group-hover:opacity-100 transition">
          <ZoomIn className="w-3.5 h-3.5" />
        </span>
      </span>

      {mounted &&
        zoomed &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={alt}
            onPointerDown={(e) => e.stopPropagation()}
            onMouseDown={(e) => e.stopPropagation()}
            onClick={closeZoom}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <div
              onPointerDown={(e) => e.stopPropagation()}
              onMouseDown={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[90vh] rounded-2xl bg-white p-4 shadow-2xl"
            >
              <button
                type="button"
                onPointerDown={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                onClick={closeZoom}
                className="absolute -top-3 -right-3 cursor-pointer rounded-full bg-zinc-900 text-white p-1.5 shadow-lg hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                aria-label="Close zoom"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={src}
                alt={alt}
                className="max-h-[82vh] max-w-full object-contain rounded"
              />
            </div>
          </div>,
          document.body
        )}
    </>
  );
}