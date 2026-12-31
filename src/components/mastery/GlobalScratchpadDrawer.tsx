"use client";

import React, { useEffect, useRef, useState } from "react";
import { Eraser, PenTool, StickyNote, Trash2, X } from "lucide-react";

interface GlobalScratchpadDrawerProps {
  open: boolean;
  onClose: () => void;
}

const NOTES_KEY = "vajra_global_scratch_notes";

export function GlobalScratchpadDrawer({ open, onClose }: GlobalScratchpadDrawerProps) {
  const [tab, setTab] = useState<"draw" | "notes">("draw");
  const [tool, setTool] = useState<"pen" | "eraser">("pen");
  const [penColor, setPenColor] = useState("#38bdf8");
  const [notes, setNotes] = useState("");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const initializedRef = useRef(false);

  useEffect(() => {
    try {
      setNotes(localStorage.getItem(NOTES_KEY) || "");
    } catch {}
  }, []);

  useEffect(() => {
    if (!open || tab !== "draw") return;
    const canvas = canvasRef.current;
    if (!canvas || initializedRef.current) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      canvas.width = rect.width;
      canvas.height = rect.height;
      initializedRef.current = true;
    }
  }, [open, tab]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    drawingRef.current = true;
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (tool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 18;
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = penColor;
      ctx.lineWidth = 2.4;
    }
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const updateNotes = (val: string) => {
    setNotes(val);
    try { localStorage.setItem(NOTES_KEY, val); } catch {}
  };

  return (
    <aside
      aria-label="Global Scratchpad"
      className={`fixed top-0 right-0 z-50 flex h-dvh w-full sm:w-[420px] flex-col border-l border-slate-800 bg-[#0b1122] shadow-2xl transition-transform duration-300 ease-out ${
        open ? "translate-x-0" : "translate-x-full pointer-events-none"
      }`}
    >
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
        <div className="flex items-center gap-2 text-sm font-bold text-white">
          <PenTool className="h-4 w-4 text-sky-400" />
          <span>VAJRA Rough Scratchpad</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTab("draw")}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${tab === "draw" ? "bg-sky-500 text-slate-950" : "bg-slate-800 text-slate-300"}`}
          >
            Draw
          </button>
          <button
            type="button"
            onClick={() => setTab("notes")}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold ${tab === "notes" ? "bg-sky-500 text-slate-950" : "bg-slate-800 text-slate-300"}`}
          >
            <StickyNote className="h-3 w-3" /> Notes
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close scratchpad"
            className="ml-1 rounded-lg bg-slate-800 p-1.5 text-slate-300 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {tab === "draw" ? (
        <div className="flex flex-1 flex-col gap-2.5 p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setTool("pen")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${tool === "pen" ? "bg-sky-500/20 text-sky-300 border border-sky-400/40" : "bg-slate-800 text-slate-300"}`}
              >
                <PenTool className="h-3.5 w-3.5" /> Pen
              </button>
              <button
                type="button"
                onClick={() => setTool("eraser")}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold ${tool === "eraser" ? "bg-amber-500/20 text-amber-300 border border-amber-400/40" : "bg-slate-800 text-slate-300"}`}
              >
                <Eraser className="h-3.5 w-3.5" /> Eraser
              </button>
              <div className="ml-1 flex items-center gap-1">
                {["#38bdf8", "#a855f7", "#22c55e", "#f59e0b", "#f43f5e"].map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => { setPenColor(col); setTool("pen"); }}
                    aria-label={"Color " + col}
                    className={`h-5 w-5 rounded-full border-2 ${penColor === col && tool === "pen" ? "border-white scale-110" : "border-transparent"}`}
                    style={{ backgroundColor: col }}
                  />
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={clearCanvas}
              className="inline-flex items-center gap-1 rounded-lg bg-rose-500/15 px-2.5 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/25"
            >
              <Trash2 className="h-3.5 w-3.5" /> Clear
            </button>
          </div>
          <canvas
            ref={canvasRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="flex-1 w-full rounded-xl border border-slate-800 bg-[#070b17] cursor-crosshair touch-none"
          />
        </div>
      ) : (
        <div className="flex flex-1 flex-col p-3">
          <textarea
            value={notes}
            onChange={(e) => updateNotes(e.target.value)}
            placeholder="Write rough equations, intermediate steps, formula derivations, or exam reminders..."
            className="flex-1 w-full resize-none rounded-xl border border-slate-800 bg-[#070b17] p-3.5 font-mono text-xs text-slate-100 placeholder-slate-500 outline-none focus:border-sky-400"
          />
        </div>
      )}
    </aside>
  );
}
