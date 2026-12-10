// ===== [SECTION: UI / KaTeXRenderer] =====
"use client";

import React, { Component, useMemo, type ReactNode } from "react";
import katex from "katex";

interface ErrorBoundaryProps {
  fallbackText: string;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class KaTeXErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <span className="font-mono text-sm text-vajra-ice/90">{this.props.fallbackText}</span>;
    }
    return this.props.children;
  }
}

function renderLatexSegment(expr: string, displayMode: boolean, key: string | number) {
  try {
    const html = katex.renderToString(expr, {
      displayMode,
      throwOnError: false,
      strict: "ignore",
      trust: false,
    });
    if (displayMode) {
      return (
        <div
          key={key}
          className="my-2 overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }
    return <span key={key} dangerouslySetInnerHTML={{ __html: html }} />;
  } catch {
    return (
      <code key={key} className="rounded bg-white/10 px-1 py-0.5 font-mono text-xs text-vajra-cyan">
        {displayMode ? `$$${expr}$$` : `$${expr}$`}
      </code>
    );
  }
}

function renderInlineNodes(raw: string, prefix: string): ReactNode[] {
  const tokenRegex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  const parts = raw.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;
    if (part.startsWith("$$") && part.endsWith("$$") && part.length > 4) {
      return renderLatexSegment(part.slice(2, -2), true, `${prefix}-${idx}`);
    }
    if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
      return renderLatexSegment(part.slice(1, -1), false, `${prefix}-${idx}`);
    }
    return part.split("\n").map((line, lineIdx, arr) => (
      <React.Fragment key={`${prefix}-${idx}-${lineIdx}`}>
        {line}
        {lineIdx < arr.length - 1 && <br />}
      </React.Fragment>
    ));
  });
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
      line.includes("|") && /^\|?[\s:-]+\|[\s|:-]+$/.test(nextLine);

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

interface KaTeXRendererProps {
  text: string;
  className?: string;
}

export function KaTeXRenderer({ text, className = "" }: KaTeXRendererProps) {
  const blocks = useMemo(() => parseBlocks(text || ""), [text]);
  if (!text) return null;

  return (
    <KaTeXErrorBoundary fallbackText={text}>
      <div className={`space-y-2.5 leading-relaxed break-words ${className}`}>
        {blocks.map((block, bIdx) => {
          if (block.type === "table") {
            return (
              <div
                key={bIdx}
                className="my-2 overflow-x-auto rounded-xl border border-white/10 bg-white/[0.03]"
              >
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-white/[0.06] text-vajra-ice">
                    <tr>
                      {block.headers.map((h, hIdx) => (
                        <th
                          key={hIdx}
                          className="border-b border-white/10 px-3.5 py-2.5 font-semibold"
                        >
                          {renderInlineNodes(h, `th-${bIdx}-${hIdx}`)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-white/[0.03]">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-3.5 py-2 text-vajra-ice/90">
                            {renderInlineNodes(cell, `td-${bIdx}-${rIdx}-${cIdx}`)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }

          return <div key={bIdx}>{renderInlineNodes(block.value, `txt-${bIdx}`)}</div>;
        })}
      </div>
    </KaTeXErrorBoundary>
  );
}
// ===== [END SECTION] =====