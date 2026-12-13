"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Edit3,
  Clock,
} from "lucide-react";

interface CalendarEvent {
  id: string;
  date: string; // YYYY-MM-DD
  startTime: string;
  endTime: string;
  title: string;
  subject: "Physics" | "Chemistry" | "Mathematics" | "Mock Test" | "Revision";
  done: boolean;
}

const SUBJECT_STYLES: Record<CalendarEvent["subject"], string> = {
  Physics: "border-sky-500/40 bg-sky-500/15 text-sky-200",
  Chemistry: "border-emerald-500/40 bg-emerald-500/15 text-emerald-200",
  Mathematics: "border-indigo-500/40 bg-indigo-500/15 text-indigo-200",
  "Mock Test": "border-rose-500/40 bg-rose-500/15 text-rose-200",
  Revision: "border-amber-500/40 bg-amber-500/15 text-amber-200",
};

function toIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function ScheduleCalendarPage() {
  const [view, setView] = useState<"day" | "week" | "month" | "year">("week");
  const [cursorDate, setCursorDate] = useState<Date>(() => new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);

  // Create / Edit modal state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formDate, setFormDate] = useState<string>(() => toIsoDate(new Date()));
  const [formStart, setFormStart] = useState("07:00");
  const [formEnd, setFormEnd] = useState("09:00");
  const [formTitle, setFormTitle] = useState("");
  const [formSubject, setFormSubject] = useState<CalendarEvent["subject"]>("Physics");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("vajra_gcal_events_v1");
      if (raw) {
        setEvents(JSON.parse(raw));
      } else {
        const today = toIsoDate(new Date());
        const tmrw = toIsoDate(new Date(Date.now() + 86400000));
        setEvents([
          { id: "e1", date: today, startTime: "06:30", endTime: "08:30", title: "Electrodynamics PYQ Sprint (30 Qs)", subject: "Physics", done: false },
          { id: "e2", date: today, startTime: "16:00", endTime: "18:00", title: "Organic Mechanisms & NCERT Notes", subject: "Chemistry", done: false },
          { id: "e3", date: today, startTime: "20:00", endTime: "22:00", title: "Definite Integration Practice", subject: "Mathematics", done: false },
          { id: "e4", date: tmrw, startTime: "09:00", endTime: "12:00", title: "Full 3-Hour NTA Mock Test", subject: "Mock Test", done: false },
        ]);
      }
    } catch {}
  }, []);

  const persistEvents = (next: CalendarEvent[]) => {
    const sorted = [...next].sort((a, b) => `${a.date}T${a.startTime}`.localeCompare(`${b.date}T${b.startTime}`));
    setEvents(sorted);
    try { localStorage.setItem("vajra_gcal_events_v1", JSON.stringify(sorted)); } catch {}
  };

  const handleSaveEvent = () => {
    if (!formTitle.trim() || !formDate) return;
    if (editingId) {
      persistEvents(
        events.map((ev) =>
          ev.id === editingId
            ? { ...ev, date: formDate, startTime: formStart, endTime: formEnd, title: formTitle.trim(), subject: formSubject }
            : ev
        )
      );
      setEditingId(null);
    } else {
      persistEvents([
        ...events,
        {
          id: `ev_${Date.now()}`,
          date: formDate,
          startTime: formStart,
          endTime: formEnd,
          title: formTitle.trim(),
          subject: formSubject,
          done: false,
        },
      ]);
    }
    setFormTitle("");
  };

  const startEdit = (ev: CalendarEvent) => {
    setEditingId(ev.id);
    setFormDate(ev.date);
    setFormStart(ev.startTime);
    setFormEnd(ev.endTime);
    setFormTitle(ev.title);
    setFormSubject(ev.subject);
  };

  const stepCursor = (dir: -1 | 1) => {
    const d = new Date(cursorDate);
    if (view === "day") d.setDate(d.getDate() + dir);
    else if (view === "week") d.setDate(d.getDate() + dir * 7);
    else if (view === "month") d.setMonth(d.getMonth() + dir);
    else d.setFullYear(d.getFullYear() + dir);
    setCursorDate(d);
    setFormDate(toIsoDate(d));
  };

  const selectedIso = toIsoDate(cursorDate);

  const weekDays = useMemo(() => {
    const start = new Date(cursorDate);
    const dayOfWeek = start.getDay();
    start.setDate(start.getDate() - dayOfWeek);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      return d;
    });
  }, [cursorDate]);

  const monthGrid = useMemo(() => {
    const year = cursorDate.getFullYear();
    const month = cursorDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (Date | null)[] = Array(firstDay).fill(null);
    for (let day = 1; day <= daysInMonth; day++) {
      cells.push(new Date(year, month, day));
    }
    return cells;
  }, [cursorDate]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarEvent[]>();
    for (const ev of events) {
      const list = map.get(ev.date) ?? [];
      list.push(ev);
      map.set(ev.date, list);
    }
    return map;
  }, [events]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/study-corner" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition">
          <ArrowLeft className="h-4 w-4" /> Back to Study Corner
        </Link>
        <div className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0D1424] p-1">
          {(["day", "week", "month", "year"] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setView(v)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize transition ${
                view === v ? "bg-cyan-500 text-slate-950" : "text-slate-400 hover:text-white"
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <CalendarClock className="h-7 w-7 text-cyan-400" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">Study Planner &amp; Timetable</h1>
            <p className="text-sm text-slate-400">Plan, edit, and track your Day, Week, Month &amp; Year study blocks.</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              const now = new Date();
              setCursorDate(now);
              setFormDate(toIsoDate(now));
            }}
            className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 hover:border-cyan-400"
          >
            Today
          </button>
          <button type="button" onClick={() => stepCursor(-1)} className="rounded-xl border border-slate-800 bg-[#0D1424] p-2 text-slate-300 hover:text-white">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-[150px] text-center text-sm font-bold text-white">
            {view === "year"
              ? cursorDate.getFullYear()
              : cursorDate.toLocaleDateString("en-IN", { month: "long", year: "numeric", ...(view === "day" ? { day: "numeric" } : {}) })}
          </span>
          <button type="button" onClick={() => stepCursor(1)} className="rounded-xl border border-slate-800 bg-[#0D1424] p-2 text-slate-300 hover:text-white">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Quick Create / Edit Bar */}
      <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 grid gap-3 sm:grid-cols-12">
        <input
          type="date"
          value={formDate}
          onChange={(e) => setFormDate(e.target.value)}
          className="sm:col-span-2 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
        />
        <div className="sm:col-span-3 flex items-center gap-1.5">
          <input type="time" value={formStart} onChange={(e) => setFormStart(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-white" />
          <span className="text-slate-500 text-xs">to</span>
          <input type="time" value={formEnd} onChange={(e) => setFormEnd(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-900 px-2.5 py-2 text-xs text-white" />
        </div>
        <select
          value={formSubject}
          onChange={(e) => setFormSubject(e.target.value as CalendarEvent["subject"])}
          className="sm:col-span-2 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
        >
          <option>Physics</option>
          <option>Chemistry</option>
          <option>Mathematics</option>
          <option>Mock Test</option>
          <option>Revision</option>
        </select>
        <input
          value={formTitle}
          onChange={(e) => setFormTitle(e.target.value)}
          placeholder="Task or topic (e.g. Rotational Motion DPP + PYQs)"
          className="sm:col-span-3 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white"
        />
        <button
          type="button"
          onClick={handleSaveEvent}
          className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-500 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-cyan-400 transition"
        >
          <Plus className="h-4 w-4" /> {editingId ? "Update" : "Add Block"}
        </button>
      </div>

      {/* DAY VIEW */}
      {view === "day" && (
        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-5 space-y-3">
          <h2 className="text-sm font-bold text-cyan-300">
            Schedule for {cursorDate.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </h2>
          {(eventsByDate.get(selectedIso) ?? []).length === 0 ? (
            <p className="text-sm text-slate-400 py-6 text-center">No study blocks planned for this day yet. Add one above!</p>
          ) : (
            (eventsByDate.get(selectedIso) ?? []).map((ev) => (
              <div key={ev.id} className={`flex items-center justify-between gap-3 rounded-xl border p-4 ${SUBJECT_STYLES[ev.subject]}`}>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <Clock className="h-3.5 w-3.5" /> {ev.startTime} – {ev.endTime} · {ev.subject}
                  </div>
                  <p className={`text-sm font-semibold ${ev.done ? "line-through opacity-60" : "text-white"}`}>{ev.title}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => persistEvents(events.map((x) => (x.id === ev.id ? { ...x, done: !x.done } : x)))}>
                    {ev.done ? <CheckCircle2 className="h-5 w-5 text-emerald-400" /> : <Circle className="h-5 w-5" />}
                  </button>
                  <button type="button" onClick={() => startEdit(ev)} className="hover:text-white">
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => persistEvents(events.filter((x) => x.id !== ev.id))} className="text-rose-300 hover:text-rose-200">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* WEEK VIEW */}
      {view === "week" && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
          {weekDays.map((day) => {
            const iso = toIsoDate(day);
            const dayEvents = eventsByDate.get(iso) ?? [];
            const isSelected = iso === selectedIso;
            return (
              <div
                key={iso}
                onClick={() => { setCursorDate(day); setFormDate(iso); }}
                className={`cursor-pointer rounded-2xl border p-3.5 space-y-2.5 min-h-[220px] transition ${
                  isSelected ? "border-cyan-400/60 bg-[#101C33]" : "border-slate-800 bg-[#0D1424] hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold text-slate-400">{day.toLocaleDateString("en-IN", { weekday: "short" })}</span>
                  <span className={`text-sm font-extrabold ${isSelected ? "text-cyan-300" : "text-white"}`}>{day.getDate()}</span>
                </div>
                <div className="space-y-2">
                  {dayEvents.map((ev) => (
                    <div key={ev.id} className={`rounded-lg border p-2 text-[11px] space-y-1 ${SUBJECT_STYLES[ev.subject]}`}>
                      <div className="flex items-center justify-between font-bold">
                        <span>{ev.startTime}</span>
                        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                          <button type="button" onClick={() => persistEvents(events.map((x) => (x.id === ev.id ? { ...x, done: !x.done } : x)))}>
                            {ev.done ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> : <Circle className="h-3.5 w-3.5" />}
                          </button>
                          <button type="button" onClick={() => startEdit(ev)}><Edit3 className="h-3 w-3" /></button>
                          <button type="button" onClick={() => persistEvents(events.filter((x) => x.id !== ev.id))}><Trash2 className="h-3 w-3 text-rose-300" /></button>
                        </div>
                      </div>
                      <p className={`font-medium leading-snug ${ev.done ? "line-through opacity-60" : "text-white"}`}>{ev.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MONTH VIEW */}
      {view === "month" && (
        <div className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4">
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-400 pb-2">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => <div key={d}>{d}</div>)}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {monthGrid.map((cell, idx) => {
              if (!cell) return <div key={`empty_${idx}`} className="h-24 rounded-xl bg-slate-900/30" />;
              const iso = toIsoDate(cell);
              const list = eventsByDate.get(iso) ?? [];
              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => { setCursorDate(cell); setFormDate(iso); setView("day"); }}
                  className={`h-24 rounded-xl border p-2 text-left flex flex-col justify-between transition ${
                    iso === selectedIso ? "border-cyan-400 bg-cyan-500/10" : "border-slate-800 bg-slate-900/50 hover:border-slate-700"
                  }`}
                >
                  <span className="text-xs font-bold text-white">{cell.getDate()}</span>
                  <div className="space-y-0.5 overflow-hidden">
                    {list.slice(0, 2).map((ev) => (
                      <div key={ev.id} className="truncate rounded bg-cyan-500/20 px-1 py-0.5 text-[10px] text-cyan-200">
                        {ev.title}
                      </div>
                    ))}
                    {list.length > 2 && <p className="text-[10px] text-slate-400">+{list.length - 2} more</p>}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* YEAR VIEW */}
      {view === "year" && (
        <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 12 }, (_, mIdx) => {
            const monthDate = new Date(cursorDate.getFullYear(), mIdx, 1);
            const prefix = `${cursorDate.getFullYear()}-${String(mIdx + 1).padStart(2, "0")}`;
            const count = events.filter((e) => e.date.startsWith(prefix)).length;
            return (
              <button
                key={mIdx}
                type="button"
                onClick={() => { setCursorDate(monthDate); setView("month"); }}
                className="rounded-2xl border border-slate-800 bg-[#0D1424] p-4 text-left hover:border-cyan-400/50 transition space-y-2"
              >
                <p className="text-base font-bold text-white">{monthDate.toLocaleDateString("en-IN", { month: "long" })}</p>
                <p className="text-xs text-cyan-300">{count} scheduled block{count === 1 ? "" : "s"}</p>
                <p className="text-[11px] text-slate-500">Click to open month →</p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}