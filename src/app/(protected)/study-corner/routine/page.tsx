"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpenCheck,
  Brain,
  CheckCircle2,
  Clock,
  Coffee,
  Dumbbell,
  GripHorizontal,
  Moon,
  Plus,
  School,
  Sparkles,
  Sun,
  Trash2,
} from "lucide-react";
import { PlanConquerNav } from "@/components/plan-conquer/PlanNav";
import {
  ROUTINE_PRESETS,
  loadDailyRoutine,
  saveDailyRoutine,
} from "@/lib/plan-conquer/client";
import type { RoutineBlock, RoutineBlockType } from "@/lib/plan-conquer/types";

const HOUR_HEIGHT = 56; // px per hour (15m = 14px)
const TOTAL_HEIGHT = HOUR_HEIGHT * 24;

const BLOCK_STYLES: Record<
  RoutineBlockType,
  {
    label: string;
    bg: string;
    border: string;
    text: string;
    pill: string;
    bar: string;
    icon: typeof Moon;
  }
> = {
  sleep: {
    label: "Sleep Cycle",
    bg: "bg-slate-900/95",
    border: "border-slate-700",
    text: "text-slate-100",
    pill: "bg-slate-800/80 text-slate-200",
    bar: "bg-slate-500",
    icon: Moon,
  },
  wake_fresh: {
    label: "Wake Up & Fresh Up",
    bg: "bg-amber-500/15",
    border: "border-amber-400/40",
    text: "text-amber-200",
    pill: "bg-amber-500/20 text-amber-200",
    bar: "bg-amber-400",
    icon: Sun,
  },
  meals: {
    label: "Meals",
    bg: "bg-orange-500/15",
    border: "border-orange-400/40",
    text: "text-orange-200",
    pill: "bg-orange-500/20 text-orange-200",
    bar: "bg-orange-400",
    icon: Coffee,
  },
  school_coaching: {
    label: "School / Coaching",
    bg: "bg-sky-500/15",
    border: "border-sky-400/40",
    text: "text-sky-200",
    pill: "bg-sky-500/20 text-sky-200",
    bar: "bg-sky-500",
    icon: School,
  },
  deep_study: {
    label: "Deep Study Slot",
    bg: "bg-indigo-500/15",
    border: "border-indigo-400",
    text: "text-indigo-100",
    pill: "bg-indigo-500/20 text-indigo-200",
    bar: "bg-indigo-600",
    icon: Brain,
  },
  exercise_break: {
    label: "Exercise / Break",
    bg: "bg-emerald-500/15",
    border: "border-emerald-400/40",
    text: "text-emerald-200",
    pill: "bg-emerald-500/20 text-emerald-200",
    bar: "bg-emerald-500",
    icon: Dumbbell,
  },
  revision: {
    label: "Revision",
    bg: "bg-purple-500/15",
    border: "border-purple-400/40",
    text: "text-purple-900",
    pill: "bg-purple-500/20 text-purple-200",
    bar: "bg-purple-500",
    icon: BookOpenCheck,
  },
};

function formatTime(totalMinutes: number): string {
  const clamped = Math.max(0, Math.min(1440, Math.round(totalMinutes)));
  if (clamped === 1440) return "12:00 AM";
  const h24 = Math.floor(clamped / 60);
  const m = clamped % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

function formatHourLabel(hour: number): string {
  if (hour === 0) return "12 AM";
  if (hour < 12) return `${hour} AM`;
  if (hour === 12) return "12 PM";
  return `${hour - 12} PM`;
}

function minutesToTimeInput(mins: number): string {
  const clamped = Math.max(0, Math.min(1439, Math.round(mins)));
  const h = String(Math.floor(clamped / 60)).padStart(2, "0");
  const m = String(clamped % 60).padStart(2, "0");
  return `${h}:${m}`;
}

function timeInputToMinutes(val: string, allowMidnightEnd = false): number {
  const [hStr, mStr] = val.split(":");
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  const total = h * 60 + m;
  if (allowMidnightEnd && total === 0) return 1440;
  return Math.max(0, Math.min(1440, total));
}

function snap15(mins: number): number {
  return Math.round(mins / 15) * 15;
}

interface DragState {
  blockId: string;
  mode: "move" | "resize-top" | "resize-bottom";
  originY: number;
  origStart: number;
  origEnd: number;
}

export default function DailyRoutineTimetablePage() {
  const [presetName, setPresetName] = useState<string>("school_going");
  const [blocks, setBlocks] = useState<RoutineBlock[]>(ROUTINE_PRESETS.school_going.blocks);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saveNote, setSaveNote] = useState<string>("Synced");
  const [nowMinutes, setNowMinutes] = useState<number>(() => {
    const d = new Date();
    return d.getHours() * 60 + d.getMinutes();
  });

  // Add block form
  const [newType, setNewType] = useState<RoutineBlockType>("deep_study");
  const [newLabel, setNewLabel] = useState<string>("");
  const [newStart, setNewStart] = useState<string>("18:00");
  const [newEnd, setNewEnd] = useState<string>("19:30");

  const dragRef = useRef<DragState | null>(null);
  const blocksRef = useRef<RoutineBlock[]>(blocks);
  blocksRef.current = blocks;
  const presetRef = useRef<string>(presetName);
  presetRef.current = presetName;

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const rec = await loadDailyRoutine();
        if (!active) return;
        setPresetName(rec.preset_name);
        setBlocks(rec.blocks);
      } finally {
        if (active) setLoading(false);
      }
    })();

    const tick = setInterval(() => {
      const d = new Date();
      setNowMinutes(d.getHours() * 60 + d.getMinutes());
    }, 30_000);
    return () => {
      active = false;
      clearInterval(tick);
    };
  }, []);

  const persistRoutine = useCallback(async (nextBlocks: RoutineBlock[], nextPreset: string) => {
    setSaveNote("Saving...");
    await saveDailyRoutine({ preset_name: nextPreset, blocks: nextBlocks });
    setSaveNote("Saved to Cloud");
  }, []);

  // Drag-to-resize & drag-to-move pointer listeners
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag) return;
      const deltaY = e.clientY - drag.originY;
      const deltaMins = snap15((deltaY / HOUR_HEIGHT) * 60);

      setBlocks((prev) =>
        prev.map((b) => {
          if (b.id !== drag.blockId) return b;
          if (drag.mode === "resize-bottom") {
            const nextEnd = Math.max(drag.origStart + 15, Math.min(1440, drag.origEnd + deltaMins));
            return { ...b, endMinute: nextEnd };
          }
          if (drag.mode === "resize-top") {
            const nextStart = Math.max(0, Math.min(drag.origEnd - 15, drag.origStart + deltaMins));
            return { ...b, startMinute: nextStart };
          }
          const duration = drag.origEnd - drag.origStart;
          const nextStart = Math.max(0, Math.min(1440 - duration, drag.origStart + deltaMins));
          return { ...b, startMinute: nextStart, endMinute: nextStart + duration };
        })
      );
    };

    const onPointerUp = () => {
      if (!dragRef.current) return;
      dragRef.current = null;
      const sorted = [...blocksRef.current].sort((a, b) => a.startMinute - b.startMinute);
      setBlocks(sorted);
      setPresetName("custom");
      void persistRoutine(sorted, "custom");
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [persistRoutine]);

  const startDrag = (
    e: React.PointerEvent,
    block: RoutineBlock,
    mode: DragState["mode"]
  ) => {
    e.stopPropagation();
    setSelectedId(block.id);
    dragRef.current = {
      blockId: block.id,
      mode,
      originY: e.clientY,
      origStart: block.startMinute,
      origEnd: block.endMinute,
    };
  };

  const applyPreset = async (key: string) => {
    const preset = ROUTINE_PRESETS[key];
    if (!preset) return;
    const cloned = preset.blocks.map((b) => ({ ...b }));
    setPresetName(key);
    setBlocks(cloned);
    setSelectedId(null);
    await persistRoutine(cloned, key);
  };

  const handleAddBlock = async (e: React.FormEvent) => {
    e.preventDefault();
    const startM = timeInputToMinutes(newStart, false);
    const endM = timeInputToMinutes(newEnd, true);
    if (endM <= startM) return;

    const created: RoutineBlock = {
      id: `blk-${Date.now()}`,
      type: newType,
      label: newLabel.trim() || BLOCK_STYLES[newType].label,
      startMinute: snap15(startM),
      endMinute: Math.max(snap15(startM) + 15, snap15(endM)),
    };
    const next = [...blocks, created].sort((a, b) => a.startMinute - b.startMinute);
    setBlocks(next);
    setPresetName("custom");
    setSelectedId(created.id);
    setNewLabel("");
    await persistRoutine(next, "custom");
  };

  const updateSelectedBlock = async (patch: Partial<RoutineBlock>) => {
    if (!selectedId) return;
    const next = blocks
      .map((b) => (b.id === selectedId ? { ...b, ...patch } : b))
      .sort((a, b) => a.startMinute - b.startMinute);
    setBlocks(next);
    setPresetName("custom");
    await persistRoutine(next, "custom");
  };

  const deleteBlock = async (id: string) => {
    const next = blocks.filter((b) => b.id !== id);
    setBlocks(next);
    if (selectedId === id) setSelectedId(null);
    setPresetName("custom");
    await persistRoutine(next, "custom");
  };

  const activeBlock = useMemo(
    () => blocks.find((b) => nowMinutes >= b.startMinute && nowMinutes < b.endMinute) ?? null,
    [blocks, nowMinutes]
  );

  const selectedBlock = useMemo(
    () => blocks.find((b) => b.id === selectedId) ?? null,
    [blocks, selectedId]
  );

  const hourBreakdown = useMemo(() => {
    const mins: Record<RoutineBlockType, number> = {
      sleep: 0,
      wake_fresh: 0,
      meals: 0,
      school_coaching: 0,
      deep_study: 0,
      exercise_break: 0,
      revision: 0,
    };
    for (const b of blocks) {
      mins[b.type] += Math.max(0, b.endMinute - b.startMinute);
    }
    return {
      deepStudyHrs: Math.round((mins.deep_study / 60) * 10) / 10,
      revisionHrs: Math.round((mins.revision / 60) * 10) / 10,
      sleepHrs: Math.round((mins.sleep / 60) * 10) / 10,
      coachingHrs: Math.round((mins.school_coaching / 60) * 10) / 10,
      totalStudyHrs: Math.round(((mins.deep_study + mins.revision) / 60) * 10) / 10,
    };
  }, [blocks]);

  const indicatorTopPx = (nowMinutes / 60) * HOUR_HEIGHT;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Link
            href="/study-corner/plan-and-conquer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-400 hover:text-indigo-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Plan & Conquer</Link>
          <h1 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-white">
            24-Hour Daily Routine Builder
          </h1>
          <p className="mt-0.5 text-xs sm:text-sm text-slate-300">
            Architect your recurring lifestyle rhythm. Drag blocks to move or drag top/bottom edges to resize in 15-minute steps.
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1.5 text-xs font-semibold text-emerald-300">
          <CheckCircle2 className="h-3.5 w-3.5" /> {saveNote}
        </span>
      </div>

      <PlanConquerNav />

      {/* Live Current Activity Indicator Banner */}
      <div className="rounded-2xl border border-indigo-400/30 bg-gradient-to-r from-indigo-500/15 via-white to-sky-500/10 p-4 sm:p-5 shadow-sm flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
            <Clock className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-rose-500" />
            </span>
          </span>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-400">
              Live Now · {formatTime(nowMinutes)}
            </p>
            <p className="text-base sm:text-lg font-bold text-white">
              {activeBlock ? activeBlock.label : "Open / Unscheduled Slot"}
            </p>
            <p className="text-xs text-slate-300">
              {activeBlock
                ? `${formatTime(activeBlock.startMinute)} – ${formatTime(activeBlock.endMinute)} · ${
                    activeBlock.endMinute - nowMinutes
                  } mins left in this block`
                : "Add a block below to cover this time slot."}
            </p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
          <div className="rounded-xl border border-indigo-400/25 bg-[#0b1324] px-3 py-2">
            <p className="text-[10px] font-semibold text-slate-500">Study + Rev</p>
            <p className="text-base font-bold text-indigo-300">{hourBreakdown.totalStudyHrs}h</p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-[#0b1324] px-3 py-2">
            <p className="text-[10px] font-semibold text-slate-500">Sleep</p>
            <p className="text-base font-bold text-slate-100">{hourBreakdown.sleepHrs}h</p>
          </div>
          <div className="rounded-xl border border-sky-400/25 bg-[#0b1324] px-3 py-2">
            <p className="text-[10px] font-semibold text-slate-500">Coaching</p>
            <p className="text-base font-bold text-sky-300">{hourBreakdown.coachingHrs}h</p>
          </div>
        </div>
      </div>

      {/* Preset Templates */}
      <div className="grid gap-3 sm:grid-cols-3">
        {Object.entries(ROUTINE_PRESETS).map(([key, preset]) => {
          const active = presetName === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => applyPreset(key)}
              className={
                active
                  ? "text-left rounded-2xl border-2 border-indigo-600 bg-indigo-500/15 p-4 shadow-sm"
                  : "text-left rounded-2xl border border-slate-800 bg-[#0b1324] p-4 shadow-sm hover:border-indigo-400/50 hover:bg-slate-50/70"
              }
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-white">
                  <Sparkles className={`h-4 w-4 ${active ? "text-indigo-400" : "text-slate-400"}`} />
                  {preset.name}
                </span>
                {active && (
                  <span className="rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-bold text-white">
                    Active
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-300">{preset.subtitle}</p>
            </button>
          );
        })}
      </div>

      {/* Main Split: 24-Hour Interactive Grid + Block Editor */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* 24-Hour Grid */}
        <div className="lg:col-span-8 rounded-2xl border border-slate-800 bg-[#0b1324] p-4 shadow-sm">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-white">24-Hour Visual Lifestyle Timeline</h2>
            <span className="text-[11px] font-medium text-slate-500">
              Drag body to shift · Drag bottom/top grip to resize
            </span>
          </div>

          {loading ? (
            <div className="h-[520px] rounded-xl bg-slate-900/90 animate-pulse" />
          ) : (
            <div className="relative overflow-y-auto max-h-[680px] rounded-xl border border-slate-800 bg-[#070b14]/60 pr-2">
              <div className="relative" style={{ height: `${TOTAL_HEIGHT}px` }}>
                {/* Hour Gridlines */}
                {Array.from({ length: 24 }, (_, hour) => (
                  <div
                    key={hour}
                    className="absolute left-0 right-0 flex items-start border-t border-slate-200/80"
                    style={{ top: `${hour * HOUR_HEIGHT}px`, height: `${HOUR_HEIGHT}px` }}
                  >
                    <span className="w-14 shrink-0 px-2 pt-1 text-right text-[10px] font-semibold text-slate-400 select-none">
                      {formatHourLabel(hour)}
                    </span>
                    <div className="flex-1 h-full border-l border-slate-200/80" />
                  </div>
                ))}

                {/* Routine Blocks */}
                {blocks.map((block) => {
                  const style = BLOCK_STYLES[block.type] ?? BLOCK_STYLES.deep_study;
                  const Icon = style.icon;
                  const top = (block.startMinute / 60) * HOUR_HEIGHT;
                  const height = Math.max(20, ((block.endMinute - block.startMinute) / 60) * HOUR_HEIGHT);
                  const isSelected = selectedId === block.id;
                  const isLive = activeBlock?.id === block.id;
                  const durationMins = block.endMinute - block.startMinute;

                  return (
                    <div
                      key={block.id}
                      onClick={() => setSelectedId(block.id)}
                      onPointerDown={(e) => startDrag(e, block, "move")}
                      style={{ top: `${top + 1}px`, height: `${height - 2}px` }}
                      className={`absolute left-16 right-2 rounded-xl border px-3 py-1.5 select-none cursor-grab active:cursor-grabbing transition-shadow ${
                        style.bg
                      } ${style.border} ${
                        isSelected
                          ? "ring-2 ring-indigo-600 shadow-md z-20"
                          : isLive
                            ? "ring-2 ring-rose-500/70 shadow-sm z-10"
                            : "z-10 hover:shadow-sm"
                      }`}
                    >
                      {/* Top Resize Handle */}
                      <div
                        onPointerDown={(e) => startDrag(e, block, "resize-top")}
                        className="absolute left-3 right-3 top-0 h-2 cursor-ns-resize touch-none"
                        title="Drag to adjust start time"
                      />

                      <div className="flex items-start justify-between gap-2 h-full overflow-hidden">
                        <div className="min-w-0 flex items-center gap-2">
                          <Icon className={`h-3.5 w-3.5 shrink-0 ${style.text}`} />
                          <div className="min-w-0">
                            <p className={`text-xs font-bold truncate ${style.text}`}>{block.label}</p>
                            {height >= 36 && (
                              <p className="text-[10px] font-medium text-slate-300 truncate">
                                {formatTime(block.startMinute)} – {formatTime(block.endMinute)} ({durationMins}m)
                              </p>
                            )}
                          </div>
                        </div>
                        <span className={`hidden sm:inline-flex shrink-0 rounded-full px-2 py-0.5 text-[9px] font-bold ${style.pill}`}>
                          {style.label}
                        </span>
                      </div>

                      {/* Bottom Resize Handle */}
                      <div
                        onPointerDown={(e) => startDrag(e, block, "resize-bottom")}
                        className="absolute bottom-0 left-0 right-0 flex h-3 cursor-ns-resize items-center justify-center touch-none"
                        title="Drag to resize duration"
                      >
                        <GripHorizontal className="h-3 w-3 text-slate-400/80" />
                      </div>
                    </div>
                  );
                })}

                {/* Live Current Activity Indicator Line */}
                <div
                  className="pointer-events-none absolute left-0 right-0 z-30 flex items-center"
                  style={{ top: `${indicatorTopPx}px` }}
                >
                  <span className="w-14 pr-1.5 text-right text-[9px] font-extrabold text-rose-600">
                    NOW
                  </span>
                  <span className="h-2.5 w-2.5 -ml-1 rounded-full bg-rose-600 ring-2 ring-white shadow" />
                  <div className="h-0.5 flex-1 bg-rose-500 shadow-sm" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right Sidebar: Selected Block Inspector + Add Block */}
        <div className="lg:col-span-4 space-y-4">
          {selectedBlock && (
            <div className="rounded-2xl border border-indigo-400/30 bg-[#0b1324] p-4 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">Edit Selected Block</h3>
                <button
                  type="button"
                  onClick={() => deleteBlock(selectedBlock.id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-400/30 bg-rose-500/15 px-2.5 py-1 text-[11px] font-semibold text-rose-300 hover:bg-rose-500/25"
                >
                  <Trash2 className="h-3 w-3" /> Delete
                </button>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-500">Activity Label</label>
                <input
                  type="text"
                  value={selectedBlock.label}
                  onChange={(e) => void updateSelectedBlock({ label: e.target.value })}
                  className="w-full rounded-xl border border-slate-800 bg-[#070b14]/80 px-3 py-2 text-xs font-medium text-white focus:border-indigo-500 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-500">Block Category</label>
                <select
                  value={selectedBlock.type}
                  onChange={(e) =>
                    void updateSelectedBlock({ type: e.target.value as RoutineBlockType })
                  }
                  className="w-full rounded-xl border border-slate-800 bg-[#070b14]/80 px-3 py-2 text-xs font-medium text-white focus:border-indigo-500 focus:bg-white focus:outline-none"
                >
                  {(Object.keys(BLOCK_STYLES) as RoutineBlockType[]).map((t) => (
                    <option key={t} value={t}>
                      {BLOCK_STYLES[t].label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500">Start</label>
                  <input
                    type="time"
                    value={minutesToTimeInput(selectedBlock.startMinute)}
                    onChange={(e) => {
                      const s = snap15(timeInputToMinutes(e.target.value, false));
                      if (s < selectedBlock.endMinute) void updateSelectedBlock({ startMinute: s });
                    }}
                    className="w-full rounded-xl border border-slate-800 bg-[#070b14]/80 px-2.5 py-2 text-xs font-semibold text-white"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-semibold text-slate-500">End</label>
                  <input
                    type="time"
                    value={minutesToTimeInput(selectedBlock.endMinute === 1440 ? 0 : selectedBlock.endMinute)}
                    onChange={(e) => {
                      const end = snap15(timeInputToMinutes(e.target.value, true));
                      if (end > selectedBlock.startMinute) void updateSelectedBlock({ endMinute: end });
                    }}
                    className="w-full rounded-xl border border-slate-800 bg-[#070b14]/80 px-2.5 py-2 text-xs font-semibold text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Add New Lifestyle Block */}
          <form
            onSubmit={handleAddBlock}
            className="rounded-2xl border border-slate-800 bg-[#0b1324] p-4 shadow-sm space-y-3"
          >
            <h3 className="text-sm font-bold text-white">Add Routine Block</h3>
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-500">Block Type</label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as RoutineBlockType)}
                className="w-full rounded-xl border border-slate-800 bg-[#070b14]/80 px-3 py-2 text-xs font-medium text-white"
              >
                {(Object.keys(BLOCK_STYLES) as RoutineBlockType[]).map((t) => (
                  <option key={t} value={t}>
                    {BLOCK_STYLES[t].label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-500">Custom Title</label>
              <input
                type="text"
                value={newLabel}
                onChange={(e) => setNewLabel(e.target.value)}
                placeholder={BLOCK_STYLES[newType].label}
                className="w-full rounded-xl border border-slate-800 bg-[#070b14]/80 px-3 py-2 text-xs text-white"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-500">Start</label>
                <input
                  type="time"
                  value={newStart}
                  onChange={(e) => setNewStart(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-[#070b14]/80 px-2.5 py-2 text-xs font-semibold text-white"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-semibold text-slate-500">End</label>
                <input
                  type="time"
                  value={newEnd}
                  onChange={(e) => setNewEnd(e.target.value)}
                  className="w-full rounded-xl border border-slate-800 bg-[#070b14]/80 px-2.5 py-2 text-xs font-semibold text-white"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" /> Add to 24h Routine
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}