// ===== [SECTION: UI / KaTeXRenderer] =====
"use client";

import React, { Component, type ReactNode } from "react";
import katex from "katex";

interface ErrorBoundaryProps {
  fallbackText: string;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/** Prevents any single malformed LaTeX string from crashing the screen */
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

function renderLatexSegment(expr: string, displayMode: boolean, key: number) {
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

interface KaTeXRendererProps {
  text: string;
  className?: string;
}

/**
 * Parses mixed plain text, inline math ($...$), and block math ($$...$$)
 * cleanly with zero LaTeX crashes.
 */
export function KaTeXRenderer({ text, className = "" }: KaTeXRendererProps) {
  if (!text) return null;

  const tokenRegex = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g;
  const parts = text.split(tokenRegex);

  return (
    <KaTeXErrorBoundary fallbackText={text}>
      <div className={`leading-relaxed break-words ${className}`}>
        {parts.map((part, idx) => {
          if (!part) return null;
          if (part.startsWith("$$") && part.endsWith("$$") && part.length > 4) {
            return renderLatexSegment(part.slice(2, -2), true, idx);
          }
          if (part.startsWith("$") && part.endsWith("$") && part.length > 2) {
            return renderLatexSegment(part.slice(1, -1), false, idx);
          }
          // Preserve line breaks in plain text segments
          return part.split("\n").map((line, lineIdx, arr) => (
            <React.Fragment key={`${idx}-${lineIdx}`}>
              {line}
              {lineIdx < arr.length - 1 && <br />}
            </React.Fragment>
          ));
        })}
      </div>
    </KaTeXErrorBoundary>
  );
}
// ===== [END SECTION] =====