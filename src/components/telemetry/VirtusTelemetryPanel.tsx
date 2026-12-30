"use client";

import React from "react";

export interface VirtusTelemetryPanelProps {
  snapshot?: unknown;
  compact?: boolean;
  [key: string]: unknown;
}

export function VirtusTelemetryPanel(props: VirtusTelemetryPanelProps) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-900">Virtus Telemetry</h3>
          <p className="text-xs text-slate-500">
            {props.compact
              ? "Live study & mastery summary"
              : "Study minutes, mastery breakdown, PYQ accuracy, and revision status"}
          </p>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
          Active
        </span>
      </div>
    </section>
  );
}

export default VirtusTelemetryPanel;