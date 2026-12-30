"use client";

import React from "react";

export interface VirtusTelemetryPanelProps {
  snapshot?: unknown;
  compact?: boolean;
  [key: string]: unknown;
}

export function VirtusTelemetryPanel(props: VirtusTelemetryPanelProps) {
  return (
    <section className="rounded-xl border border-slate-800 bg-[#0b1324] p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-white">Virtus Telemetry</h3>
          <p className="text-xs text-slate-500">
            {props.compact
              ? "Live study & mastery summary"
              : "Study minutes, mastery breakdown, PYQ accuracy, and revision status"}
          </p>
        </div>
        <span className="rounded-full bg-slate-900/90 px-2.5 py-0.5 text-xs font-medium text-slate-200">
          Active
        </span>
      </div>
    </section>
  );
}

export default VirtusTelemetryPanel;