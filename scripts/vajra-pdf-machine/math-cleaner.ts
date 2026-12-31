import katex from "katex";

export interface MathValidationResult {
  text: string;
  repairedCount: number;
  failedExpressions: string[];
}

const KATEX_MACROS: Record<string, string> = {
  "\\ce": "\\mathrm{#1}",
  "\\degree": "^\\circ",
  "\\R": "\\mathbb{R}",
  "\\N": "\\mathbb{N}",
  "\\Z": "\\mathbb{Z}",
};

export function normalizeUnicodeSymbols(input: string): string {
  return input
    .replace(/\uFFFD/g, "")
    .replace(/\u0391/g, "A")
    .replace(/\u0392/g, "B")
    .replace(/\u0395/g, "E")
    .replace(/\u039C/g, "M")
    .replace(/\u039D/g, "N")
    .replace(/\u039F/g, "O")
    .replace(/\u03A1/g, "P")
    .replace(/\u03A4/g, "T")
    .replace(/\u03A7/g, "X")
    .replace(/\u2212|\u2013|\u2014/g, "-")
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201C|\u201D/g, '"')
    .replace(/\u00A0/g, " ")
    .replace(/\[4\s*marks?\]/gi, "");
}

function balanceBraces(expr: string): string {
  let depth = 0;
  let out = "";
  for (let i = 0; i < expr.length; i++) {
    const ch = expr[i];
    if (ch === "{") {
      depth++;
      out += ch;
    } else if (ch === "}") {
      if (depth > 0) {
        depth--;
        out += ch;
      }
    } else {
      out += ch;
    }
  }
  while (depth > 0) {
    out += "}";
    depth--;
  }
  return out;
}

function repairMathExpr(expr: string): string {
  let s = expr
    .replace(/\r?\n+/g, " ")
    .replace(/(^|[^\\])%/g, "$1\\%")
    .replace(/\\+\s*$/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  s = balanceBraces(s);
  return s;
}

// Wraps bare superscript/subscript tokens like x^{2}, 10^{-8}, H_{2}O into valid $...$ inline math
// while preserving any existing $...$ blocks untouched.
function wrapBareMathTokens(raw: string): string {
  const segments = raw.split(/(\$[^$\n]+\$)/g);
  return segments
    .map((seg) => {
      if (seg.startsWith("$") && seg.endsWith("$") && seg.length >= 2) {
        return seg;
      }
      // Match tokens containing ^{...} or _{...} (e.g., 10^{-8}, C_{6}H_{12}O_{3}, x^{2}+y^{2})
      let out = seg.replace(
        /(?<![A-Za-z0-9$\\])([A-Za-z0-9()[\]]+(?:[\^_]\{[^{}]+\}[A-Za-z0-9()[\]]*)+)/g,
        (match) => "$" + match + "$"
      );
      // Merge adjacent $a$ $b$ only when connected by an operator (+, -, =, *, /)
      out = out.replace(/\$\s*([+\-=/??])\s*\$/g, " $1 ");
      return out;
    })
    .join("");
}

export function formatAndValidateLatex(raw: string, isSolution = false): MathValidationResult {
  let text = normalizeUnicodeSymbols(raw);

  // Strip stray unbalanced single dollar signs on a line before wrapping
  text = text
    .split(/\r?\n/)
    .map((line) => {
      const cleanedLine = line.replace(/[ \t]{2,}/g, " ").trim();
      const dollarCount = (cleanedLine.match(/(?<!\\)\$/g) || []).length;
      if (dollarCount % 2 !== 0) {
        return cleanedLine.replace(/(?<!\\)\$/g, "");
      }
      return cleanedLine;
    })
    .join("\n");

  text = wrapBareMathTokens(text);

  if (isSolution) {
    text = text
      .replace(/\s*(Concept\s*:)/gi, "\n\n**Concept:**")
      .replace(/\s*(Step\s*\d+\s*:)/gi, "\n\n**$1**")
      .replace(/^\n+/, "");
  }

  let repairedCount = 0;
  const failedExpressions: string[] = [];

  // Validate every $...$ expression locally against real KaTeX
  const validated = text.replace(/\$([^$\n]+)\$/g, (_full, inner: string) => {
    const trimmed = inner.trim();
    if (!trimmed) return "";

    try {
      katex.renderToString(trimmed, {
        displayMode: false,
        throwOnError: true,
        strict: "ignore",
        macros: KATEX_MACROS,
      });
      return "$" + trimmed + "$";
    } catch {
      const repaired = repairMathExpr(trimmed);
      try {
        katex.renderToString(repaired, {
          displayMode: false,
          throwOnError: true,
          strict: "ignore",
          macros: KATEX_MACROS,
        });
        repairedCount++;
        return "$" + repaired + "$";
      } catch {
        failedExpressions.push(trimmed.slice(0, 80));
        // Fall back to clean readable text without broken raw $ delimiters
        return repaired.replace(/\\text\{([^{}]*)\}/g, "$1").replace(/[{}]/g, "");
      }
    }
  });

  const finalText = validated
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return { text: finalText, repairedCount, failedExpressions };
}
