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


function rescueJsonLatexEscapes(s: string): string {
  return s
    // Rescue \t eaten into literal tab before LaTeX commands
    .replace(/\t(ext|imes|o\b|heta|au|an\b|extrm|extbf|riangle|op\b)/g, "\\t$1")
    // Rescue \r eaten into literal carriage return before LaTeX commands
    .replace(/\r(ight|ho\b|angle|m\b)/g, "\\r$1")
    // Rescue \f eaten into literal form-feed before \frac
    .replace(/\f(rac|orall)/g, "\\f$1")
    // Rescue \b eaten into literal backspace before \begin, \beta, \bar, \binom, \boxed
    .replace(/\x08(egin|eta|ar|inom|oxed|ig|oldsymbol|ullet)/g, "\\b$1")
    // Fix literal "\n" text if model double-escaped newlines
    .replace(/\\n(?![a-zA-Z])/g, "\n");
}

export function normalizeUnicodeSymbols(input: string): string {
  return rescueJsonLatexEscapes(input)
    // TeX cmex large delimiters & control characters
    .replace(/\u0000|\u0010|\u0012/g, "(")
    .replace(/\u0001|\u0011|\u0013/g, ")")
    .replace(/\u0002|\u0018/g, "[")
    .replace(/\u0003|\u0019/g, "]")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\uFFFD]/g, "")
    // Greek uppercase lookalikes used as option letters
    .replace(/\u0391/g, "A")
    .replace(/\u0392/g, "B")
    .replace(/\u0395/g, "E")
    .replace(/\u039C/g, "M")
    .replace(/\u039D/g, "N")
    .replace(/\u039F/g, "O")
    .replace(/\u03A1/g, "P")
    .replace(/\u03A4/g, "T")
    .replace(/\u03A7/g, "X")
    // Normalize dashes, quotes, reversible arrows & operators
    .replace(/-?\u21BD-*\u21C0-?|\u21CC/g, " \u21CC ")
    .replace(/\u2212|\u2013|\u2014/g, "-")
    .replace(/\u2018|\u2019/g, "'")
    .replace(/\u201C|\u201D/g, '"')
    .replace(/\u00A0/g, " ")
    .replace(/\[4\s*marks?\]/gi, "")
    .replace(/(?:\\_){2,}/g, "______");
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

// Convert unicode math symbols inside $...$ into pure KaTeX commands
function unicodeToLatexMath(expr: string): string {
  return expr
    .replace(/\u2192/g, "\\to ")
    .replace(/\u21D2/g, "\\Rightarrow ")
    .replace(/\u21CC/g, "\\rightleftharpoons ")
    .replace(/\u221E/g, "\\infty ")
    .replace(/\u2264|\u2A7D/g, "\\le ")
    .replace(/\u2265|\u2A7E/g, "\\ge ")
    .replace(/\u2260/g, "\\neq ")
    .replace(/\u00D7/g, "\\times ")
    .replace(/\u00B1/g, "\\pm ")
    .replace(/\u2248|\u2243/g, "\\approx ")
    .replace(/\u2208/g, "\\in ")
    .replace(/\u03B1/g, "\\alpha ")
    .replace(/\u03B2/g, "\\beta ")
    .replace(/\u03B3/g, "\\gamma ")
    .replace(/\u03B4/g, "\\delta ")
    .replace(/\u0394|\u2206/g, "\\Delta ")
    .replace(/\u03B5|\u03F5/g, "\\epsilon ")
    .replace(/\u03B8/g, "\\theta ")
    .replace(/\u03BB/g, "\\lambda ")
    .replace(/\u03BC/g, "\\mu ")
    .replace(/\u03BD/g, "\\nu ")
    .replace(/\u03C0/g, "\\pi ")
    .replace(/\u03C1/g, "\\rho ")
    .replace(/\u03C3/g, "\\sigma ")
    .replace(/\u03C9/g, "\\omega ")
    .replace(/\u03A9/g, "\\Omega ")
    .replace(/\u03C6|\u03D5/g, "\\phi ")
    .replace(/\u00B0/g, "^\\circ ")
    .replace(/\u2296/g, "^\\circ ");
}

// Wraps bare LaTeX commands (\frac{...}{...}) and ^{...} / _{...} expressions cleanly into $...$
function wrapBareMathTokens(raw: string): string {
  const segments = raw.split(/(\$[^$\n]+\$)/g);
  return segments
    .map((seg) => {
      if (seg.startsWith("$") && seg.endsWith("$") && seg.length >= 2) {
        return seg;
      }
      // 1. Wrap \frac{...}{...}
      let out = seg.replace(/\\frac\{[^{}]+\}\{[^{}]+\}/g, (m) => "$" + m + "$");
      // 2. Wrap tokens containing ^{...} or _{...} (e.g. x^{2}, 10^{-8}, [Cu(NH_{3})_{4}]^{2+})
      out = out.replace(
        /(?<![A-Za-z0-9$\\])([A-Za-z0-9()[\]]*(?:[\^_]\{[^{}]+\}[A-Za-z0-9()[\]]*)+)/g,
        (match) => {
          // Guard against pure leading _ or ^ without base
          const cleaned = match.replace(/^([\^_])/, "{}$1");
          return "$" + cleaned + "$";
        }
      );
      // Merge adjacent $...$ separated only by simple math operators
      out = out.replace(/\$\s*([+\-=,/??])\s*\$/g, " $1 ");
      return out;
    })
    .join("");
}

function cleanOutsideMathLineBreaks(raw: string): string {
  return raw
    .split(/(\$[^$\n]+\$)/g)
    .map((seg) => (seg.startsWith("$") && seg.endsWith("$") ? seg : seg.replace(/\s*\\\\\s*/g, "\n")))
    .join("");
}

export function formatAndValidateLatex(raw: string, isSolution = false): MathValidationResult {
  let text = cleanOutsideMathLineBreaks(normalizeUnicodeSymbols(raw));

  // Strip stray unbalanced dollar signs on any line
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
      .replace(/\s*(Concept\s*:)/gi, "\n\nConcept:")
      .replace(/\s*(Step\s*\d+\s*:)/gi, "\n\n$1")
      .replace(/^\n+/, "");
  }

  let repairedCount = 0;
  const failedExpressions: string[] = [];

  const validated = text.replace(/\$([^$\n]+)\$/g, (_full, inner: string) => {
    const converted = unicodeToLatexMath(inner.trim());
    if (!converted) return "";

    try {
      katex.renderToString(converted, {
        displayMode: false,
        throwOnError: true,
        strict: "ignore",
        macros: KATEX_MACROS,
      });
      return "$" + converted + "$";
    } catch {
      const repaired = repairMathExpr(converted);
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
        failedExpressions.push(converted.slice(0, 80));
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
