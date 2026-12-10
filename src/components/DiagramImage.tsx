"use client";

import React, { useState } from "react";
import { X, ZoomIn } from "lucide-react";

interface DiagramImageProps {
  src: string;
  alt?: string;
  compact?: boolean;
}

export function DiagramImage({ src, alt = "Question diagram", compact = false }: DiagramImageProps) {
  const [zoomed, setZoomed] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setZoomed(true);
        }}
        className={`group relative inline-flex items-center justify-center rounded-xl bg-white p-2.5 border border-zinc-200 dark:border-zinc-700 shadow-sm hover:border-amber-500/60 transition ${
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
        <span className="absolute bottom-1.5 right-1.5 rounded-md bg-zinc-900/75 p-1 text-white opacity-0 group-hover:opacity-100 transition">
          <ZoomIn className="w-3.5 h-3.5" />
        </span>
      </button>

      {zoomed && (
        <div
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl max-h-[90vh] rounded-2xl bg-white p-4 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setZoomed(false)}
              className="absolute -top-3 -right-3 rounded-full bg-zinc-900 text-white p-1.5 shadow-lg hover:bg-zinc-700"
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
        </div>
      )}
    </>
  );
}