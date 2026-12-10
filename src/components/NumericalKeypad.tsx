// ===== [SECTION: UI / NumericalKeypad] =====
"use client";

import React from "react";
import { Delete } from "lucide-react";
import { cn } from "@/lib/utils";

interface NumericalKeypadProps {
  value: string;
  onChange: (next: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

const KEYS = [
  ["7", "8", "9"],
  ["4", "5", "6"],
  ["1", "2", "3"],
  ["-", "0", "."],
];

export function NumericalKeypad({
  value,
  onChange,
  disabled = false,
  placeholder = "Enter value",
}: NumericalKeypadProps) {
  const handleKey = (key: string) => {
    if (disabled) return;
    if (key === "-") {
      onChange(value.startsWith("-") ? value.slice(1) : `-${value}`);
      return;
    }
    if (key === "." && value.includes(".")) return;
    if (value.length >= 12) return;
    onChange(value + key);
  };

  const handleBackspace = () => {
    if (disabled || !value) return;
    onChange(value.slice(0, -1));
  };

  const handleClear = () => {
    if (disabled) return;
    onChange("");
  };

  return (
    <div className="mx-auto w-full max-w-xs space-y-2">
      <div className="relative">
        <input
          type="text"
          inputMode="decimal"
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          onChange={(e) => {
            const cleaned = e.target.value.replace(/[^0-9.\-]/g, "");
            onChange(cleaned);
          }}
          className="w-full rounded-xl border border-slate-700 bg-slate-950/90 px-3.5 py-2 text-center text-base font-mono font-semibold tracking-wider text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none disabled:opacity-60"
        />
        {value && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[11px] font-medium text-slate-400 hover:text-white transition"
          >
            Clear
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-slate-800 bg-slate-950/75 p-2">
        {KEYS.flat().map((k) => (
          <button
            key={k}
            type="button"
            disabled={disabled}
            onClick={() => handleKey(k)}
            className={cn(
              "h-9 rounded-lg border border-slate-800 bg-slate-900 text-sm font-mono font-semibold text-white hover:border-sky-400/50 hover:bg-slate-800 active:scale-95 transition disabled:opacity-40"
            )}
          >
            {k}
          </button>
        ))}

        <button
          type="button"
          disabled={disabled}
          onClick={handleBackspace}
          className="col-span-2 h-9 flex items-center justify-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 text-xs font-medium text-slate-200 hover:border-slate-700 hover:bg-slate-800 active:scale-95 transition disabled:opacity-40"
        >
          <Delete className="w-3.5 h-3.5" />
          Backspace
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={handleClear}
          className="h-9 rounded-lg border border-red-500/30 bg-red-500/10 text-xs font-semibold text-red-300 hover:bg-red-500/20 active:scale-95 transition disabled:opacity-40"
        >
          Clear
        </button>
      </div>
    </div>
  );
}
// ===== [END SECTION] =====
