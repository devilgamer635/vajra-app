"use client";

import React, { useMemo } from "react";
import katex from "katex";

interface RichMathRendererProps {
  content: string;
  className?: string;
}

function normalizeLatexText(raw: string): string {
  return raw
    // Convert \( ... \) and \[ ... \] to $...$ and $$...$$
    .replace(/\\\[([\s\S]+?)\\\]/g, (_, expr) => `$$${expr}$$`)
    .replace(/\\\(([\s\S]+?)\\\)/g, (_, expr) => `$${expr}$`)
    // Convert runs of \textunderscore into a clean fill-in-the-blank underline
    .replace(/(?:\\textunderscore\s*){2,}/g, '<span class="inline-block min-w-[3.5rem] border-b-2 border-slate-400 mx-1 align-baseline">&nbsp;</span>')
    .replace(/\\textunderscore/g, "_")
    // Clean escaped plain-text punctuation outside math
    .replace(/(?<!\\)\\%/g, "%")
    .replace(/(?<!\\)\\&/g, "&")
    .replace(/(?<!\\)\\_/g, "_");
}

function renderInlineMath(text: string): string {
  const normalized = normalizeLatexText(text);

  // Display math $$...$$
  let html = normalized.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) => {
    try {
      return katex.renderToString(expr.trim(), {
        displayMode: true,
        throwOnError: false,
      });
    } catch {
      return expr;
    }
  });

  // Inline math $...$
  html = html.replace(/(?<!\\)\$([^$\n]+?)(?<!\\)\$/g, (_, expr) => {
    try {
      return katex.renderToString(expr.trim(), {
        displayMode: false,
        throwOnError: false,
      });
    } catch {
      return expr;
    }
  });

  return html.replace(/\n/g, "<br />");
}

type Block =
  | { type: "text"; value: string }
  | { type: "table"; headers: string[]; rows: string[][] };

function parseBlocks(raw: string): Block[] {
  const lines = raw.split(/\r?\n/);
  const blocks: Block[] = [];
  let textBuf: string[] = [];
  let i = 0;

  const flushText = () => {
    const joined = textBuf.join("\n").trim();
    if (joined) blocks.push({ type: "text", value: joined });
    textBuf = [];
  };

  while (i < lines.length) {
    const line = lines[i].trim();
    const nextLine = lines[i + 1]?.trim() ?? "";

    const isTableStart =
      line.includes("|") &&
      /^\|?[\s:-]+\|[\s|:-]+$/.test(nextLine);

    if (isTableStart) {
      flushText();
      const splitRow = (r: string) =>
        r
          .replace(/^\|/, "")
          .replace(/\|$/, "")
          .split("|")
          .map((c) => c.trim());

      const headers = splitRow(line);
      i += 2;

      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes("|")) {
        rows.push(splitRow(lines[i].trim()));
        i++;
      }

      blocks.push({ type: "table", headers, rows });
    } else {
      textBuf.push(lines[i]);
      i++;
    }
  }

  flushText();
  return blocks;
}

export function RichMathRenderer({ content, className = "" }: RichMathRendererProps) {
  const blocks = useMemo(() => parseBlocks(content || ""), [content]);

  return (
    <div className={`space-y-3 leading-relaxed ${className}`}>
      {blocks.map((block, idx) => {
        if (block.type === "table") {
          return (
            <div
              key={idx}
              className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800 my-2"
            >
              <table className="w-full text-sm text-left border-collapse">
                <thead className="bg-zinc-100 dark:bg-zinc-800/80 text-zinc-900 dark:text-zinc-100">
                  <tr>
                    {block.headers.map((h, hIdx) => (
                      <th
                        key={hIdx}
                        className="px-3.5 py-2.5 font-semibold border-b border-zinc-200 dark:border-zinc-700"
                        dangerouslySetInnerHTML={{ __html: renderInlineMath(h) }}
                      />
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {block.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="bg-white dark:bg-zinc-900/50 hover:bg-zinc-50 dark:hover:bg-zinc-800/40"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className="px-3.5 py-2 text-zinc-800 dark:text-zinc-200"
                          dangerouslySetInnerHTML={{ __html: renderInlineMath(cell) }}
                        />
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }

        return (
          <div
            key={idx}
            dangerouslySetInnerHTML={{ __html: renderInlineMath(block.value) }}
          />
        );
      })}
    </div>
  );
}
