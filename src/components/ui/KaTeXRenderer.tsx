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
      return (
        <span className="font-mono text-sm text-slate-200 break-words">
          {this.props.fallbackText}
        </span>
      );
    }
    return this.props.children;
  }
}

const KATEX_MACROS: Record<string, string> = {
  "\\ce": "\\mathrm{#1}",
  "\\degree": "^\\circ",
  "\\R": "\\mathbb{R}",
  "\\N": "\\mathbb{N}",
  "\\Z": "\\mathbb{Z}",
};

// Repairs common JSON escape corruptions (\r -> carriage return in \right, \rho, \rightarrow)
// and invalid \text{ ^\circ C } patterns before passing to KaTeX
function sanitizeLatexExpr(expr: string): string {
  return expr
    .replace(/\r(?=ight|ho|ightarrow|angle)/g, "\\r")
    .replace(/\x08(?=eta|inom|ar|egin|matrix)/g, "\\b")
    .replace(/\t(?=heta|imes|au|an|ext|o|riangle)/g, "\\t")
    .replace(/\f(?=rac|orall)/g, "\\f")
    .replace(/\\(cdot(?!(?:s|p)\b)|times|approx|equiv|propto|neq)(?=[A-Za-z])/g, "\\$1 ")
    .replace(/\\vec([A-Za-z])(?![A-Za-z])/g, "\\vec{$1}")
    .replace(/\\hat([A-Za-z])(?![A-Za-z])/g, "\\hat{$1}")
    .replace(/\\frac\{([^{}]+)\}([A-Za-z0-9])(?![A-Za-z0-9{])/g, "\\frac{$1}{$2}")
    .replace(/\\text\{\s*\^\\circ\s*([CFK]?)\s*\}/g, "^\\circ\\text{$1}")
    .replace(/\\text\{\s*[_\u2014\u2013\s-]*_{2,}[_\u2014\u2013\s-]*\s*\}/g, "\\underline{\\hspace{2.5em}}")
    .replace(/\bL{3,}(?=\s|\\|[^A-Za-z]|$)/g, "\\underline{\\hspace{2.5em}}")
    .trim();
}

function cleanPlainTextSegment(rawText: string): string {
  return rawText
    .replace(/\\\\\s*/g, "\n")
    .replace(/\\text\{\s*[_\s\u2013\u2014-]*_{2,}[_\s\u2013\u2014-]*\s*\}/g, "______")
    .replace(/\\(?:dots|ldots)(?=\s*(?:\\[,;:!]\s*)?(?:\\text\{|%|\u00b0|\u03bc|\u03a9|(?:m\/s|cm|mm|km|kg|Hz|eV|MeV|[mJsNAVWK])\b))/g, "______ ")
    .replace(/\\(?:dots|ldots)/g, "...")
    .replace(/\\text\{\s*\^\\circ\s*([CFK]?)\s*\}/g, "\u00b0$1")
    .replace(/\\text\{([^{}]*)\}/g, "$1")
    .replace(/\\[,;:!]/g, " ")
    .replace(/\\%/g, "%")
    .replace(/\\mu\b/g, "\u03bc")
    .replace(/\\Omega\b/g, "\u03a9")
    .replace(/\\alpha\b/g, "\u03b1")
    .replace(/\\beta\b/g, "\u03b2")
    .replace(/\\gamma\b/g, "\u03b3")
    .replace(/\\theta\b/g, "\u03b8")
    .replace(/\\lambda\b/g, "\u03bb")
    .replace(/\\pi\b/g, "\u03c0")
    .replace(/\\times\b/g, "\u00d7")
    .replace(/\\pm\b/g, "\u00b1")
    .replace(/\\approx\b/g, "\u2248")
    .replace(/\\leq?\b/g, "\u2264")
    .replace(/\\geq?\b/g, "\u2265")
    .replace(/\\neq\b/g, "\u2260")
    .replace(/\\infty\b/g, "\u221e")
    .replace(/\\degree\b/g, "\u00b0")
    .replace(/\\circ\b/g, "\u00b0")
    .replace(/\\epsilon\b/g, "\u03b5")
    .replace(/\\varepsilon\b/g, "\u03b5")
    .replace(/\\sigma\b/g, "\u03c3")
    .replace(/\\rho\b/g, "\u03c1")
    .replace(/\\omega\b/g, "\u03c9")
    .replace(/\\Delta\b/g, "\u0394")
    .replace(/\\delta\b/g, "\u03b4")
    .replace(/\\phi\b/g, "\u03c6")
    .replace(/\\cdot\b/g, "\u00b7")
    .replace(/\\rightarrow\b|\\to\b/g, "\u2192")
    .replace(/\\Rightarrow\b/g, "\u21d2")
    .replace(/\bL{3,}(?=\s|[.,;:!?)%$\u03bc\u03a9\u00b0]|(?:m\/s|cm|mm|km|kg|Hz|eV|MeV)\b|$)/g, "______");
}

function renderLatexSegment(
  expr: string,
  displayMode: boolean,
  key: string | number
) {
  const cleaned = sanitizeLatexExpr(expr);
  if (!cleaned) return null;

  try {
    const html = katex.renderToString(cleaned, {
      displayMode,
      throwOnError: false,
      errorColor: "#cbd5e1",
      strict: "ignore",
      trust: false,
      macros: KATEX_MACROS,
    });

    if (displayMode) {
      return (
        <div
          key={key}
          className="my-2 max-w-full overflow-x-auto py-0.5"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      );
    }

    // Standard inline span so fractions like h/2pi expand naturally without tiny scrollbars
    return (
      <span
        key={key}
        className="katex-inline"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  } catch {
    return (
      <code
        key={key}
        className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-xs text-sky-300 break-words"
      >
        {cleaned}
      </code>
    );
  }
}

function renderMathOnly(raw: string, prefix: string): ReactNode[] {
  const tokenRegex =
    /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$[^$\n]+?\$)/g;
  const parts = raw.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    if (part.startsWith("$") && part.endsWith("$") && part.length > 4) {
      return renderLatexSegment(part.slice(2, -2), true, `${prefix}-${idx}`);
    }
    if (part.startsWith("\\[") && part.endsWith("\\]") && part.length > 4) {
      return renderLatexSegment(part.slice(2, -2), true, `${prefix}-${idx}`);
    }
    if (part.startsWith("\\(") && part.endsWith("\\)") && part.length > 4) {
      return renderLatexSegment(part.slice(2, -2), false, `${prefix}-${idx}`);
    }
    if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
      return renderLatexSegment(part.slice(1, -1), false, `${prefix}-${idx}`);
    }

    const withLineBreaks = cleanPlainTextSegment(part).replace(/\*\*/g, "");
    return withLineBreaks.split("\n").map((line, lineIdx, arr) => (
      <React.Fragment key={`${prefix}-${idx}-${lineIdx}`}>
        {line}
        {lineIdx < arr.length - 1 && <br />}
      </React.Fragment>
    ));
  });
}

function renderMarkdownAndMath(raw: string, prefix: string): ReactNode[] {
  // Split **bold**, `code`, and *italic* segments first so **math** renders bold without raw asterisks
  const mdRegex = /(\*\*[^\n*][\s\S]*?\*\*|`[^`\n]+`)/g;
  const segs = raw.split(mdRegex);

  return segs.map((seg, sIdx) => {
    if (!seg) return null;
    if (seg.startsWith("**") && seg.endsWith("**") && seg.length > 4) {
      return (
        <strong key={`${prefix}-b-${sIdx}`} className="font-semibold text-white">
          {renderMathOnly(seg.slice(2, -2), `${prefix}-b-${sIdx}`)}
        </strong>
      );
    }
    if (seg.startsWith("`") && seg.endsWith("`") && seg.length > 2) {
      return (
        <code
          key={`${prefix}-c-${sIdx}`}
          className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.9em] text-cyan-200"
        >
          {seg.slice(1, -1)}
        </code>
      );
    }
    return (
      <React.Fragment key={`${prefix}-t-${sIdx}`}>
        {renderMathOnly(seg, `${prefix}-t-${sIdx}`)}
      </React.Fragment>
    );
  });
}

function renderInlineNodes(raw: string, prefix: string): ReactNode[] {
  return renderMarkdownAndMath(raw, prefix);
}

function splitTableRow(row: string): string[] {
  const trimmed = row.replace(/^\|/, "").replace(/\|$/, "");
  const cells: string[] = [];
  let buf = "";
  let inMath = false;

  for (let i = 0; i < trimmed.length; i++) {
    const ch = trimmed[i];
    if (ch === "$" && trimmed[i - 1] !== "\\") {
      inMath = !inMath;
      buf += ch;
    } else if (ch === "|" && !inMath) {
      cells.push(buf.trim());
      buf = "";
    } else {
      buf += ch;
    }
  }
  cells.push(buf.trim());
  return cells;
}

type Block =
  | { type: "text"; value: string }
  | { type: "table"; headers: string[]; rows: string[][] };

function parseBlocks(raw: string): Block[] {
  // Only turn literal "\n" into newline when NOT followed by letters like \nabla, \nu, \neq
  const normalized = raw.replace(/\\n(?![a-zA-Z])/g, "\n");
  const lines = normalized.split(/\r?\n/);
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
      const headers = splitTableRow(line);
      i += 2;

      const rows: string[][] = [];
      while (i < lines.length && lines[i].trim().includes("|")) {
        rows.push(splitTableRow(lines[i].trim()));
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
      <div className={`min-w-0 max-w-full space-y-2.5 leading-relaxed break-words ${className}`}>
        {blocks.map((block, bIdx) => {
          if (block.type === "table") {
            return (
              <div
                key={bIdx}
                className="my-2 max-w-full overflow-x-auto rounded-xl border border-slate-700/80 bg-black/60"
              >
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead className="bg-zinc-950/90 text-slate-100">
                    <tr>
                      {block.headers.map((h, hIdx) => (
                        <th
                          key={hIdx}
                          className="border-b border-slate-700/80 px-3 py-2 font-semibold whitespace-nowrap"
                        >
                          {renderInlineNodes(h, `th-${bIdx}-${hIdx}`)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-white/[0.02]">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-3 py-2 text-slate-200">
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

          return (
            <div key={bIdx} className="min-w-0 break-words">
              {renderInlineNodes(block.value, `txt-${bIdx}`)}
            </div>
          );
        })}
      </div>
    </KaTeXErrorBoundary>
  );
}
// ===== [END SECTION] =====