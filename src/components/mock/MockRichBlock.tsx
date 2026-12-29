"use client";
import React from "react";

interface Props {
  diagramSvg?: string | null;
  dataTable?: { headers: string[]; rows: string[][] } | null;
}

export function MockRichBlock({ diagramSvg, dataTable }: Props) {
  if (!diagramSvg && !dataTable) return null;
  return (
    <div className="my-3 space-y-3">
      {dataTable && dataTable.headers.length > 0 && (
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-black/60">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="border-b border-white/10 bg-white/5 text-cyan-300 font-mono">
              <tr>
                {dataTable.headers.map((h, i) => (
                  <th key={i} className="px-3 py-2 font-semibold whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-zinc-200">
              {dataTable.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-white/[0.03]">
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-3 py-2 whitespace-nowrap">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {diagramSvg && (
        <div
          className="flex justify-center rounded-xl border border-white/10 bg-white/[0.03] p-3 [&_svg]:max-w-full [&_svg]:h-auto"
          dangerouslySetInnerHTML={{ __html: diagramSvg }}
        />
      )}
    </div>
  );
}