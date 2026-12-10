"use client";

import React from "react";
import { Delete } from "lucide-react";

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
  placeholder = "Enter integer or decimal value",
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
    <div className="w-full max-w-xs space-y-3">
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
          className="w-full rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-3 text-lg font-mono font-semibold tracking-wider text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500 disabled:opacity-60"
        />
        {value && !disabled && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            Clear
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 p-3">
        {KEYS.flat().map((k) => (
          <button
            key={k}
            type="button"
            disabled={disabled}
            onClick={() => handleKey(k)}
            className="h-11 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-base font-semibold text-zinc-900 dark:text-zinc-100 shadow-sm hover:bg-amber-50 dark:hover:bg-zinc-700 active:scale-95 transition disabled:opacity-50"
          >
            {k}
          </button>
        ))}

        <button
          type="button"
          disabled={disabled}
          onClick={handleBackspace}
          className="col-span-2 h-11 flex items-center justify-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-800/90 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 active:scale-95 transition disabled:opacity-50"
        >
          <Delete className="w-4 h-4" />
          Backspace
        </button>

        <button
          type="button"
          disabled={disabled}
          onClick={handleClear}
          className="h-11 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/40 text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/50 active:scale-95 transition disabled:opacity-50"
        >
          Clear
        </button>
      </div>
    </div>
  );
}