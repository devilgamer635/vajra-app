// Unified LaTeX repair & smart inline-math delimiter engine (Pure ASCII source)

const SHORT_MATH_WORDS = new Set([
  "sin", "cos", "tan", "cot", "sec", "csc", "arcsin", "arccos", "arctan",
  "sinh", "cosh", "tanh", "log", "ln", "exp", "lim", "max", "min", "det",
  "mod", "sgn", "arg", "Re", "Im", "ne", "dx", "dy", "dz", "dt", "dr",
  "dm", "dV", "dq", "dE", "dB", "dA", "dS", "dT", "dQ", "dW", "dU", "dp",
  "pH", "pOH", "pKa", "pKb", "eV", "MeV", "keV", "GeV", "Hz", "kHz", "MHz",
  "cm", "mm", "km", "kg", "mg", "mol", "atm", "bar", "nm", "pm", "mL",
  "kJ", "mA", "mV", "kV", "kW", "MW", "Pa", "kPa", "rad", "deg",
]);

const SUB_TEXT_WORDS = new Set([
  "med", "vac", "net", "max", "min", "avg", "rms", "eff", "ext", "int",
  "sys", "surr", "tot", "total", "eq", "sp", "cell", "anode", "cathode",
  "crit", "th", "esc", "orb", "rel", "app", "obs", "src", "obj", "img",
  "in", "out", "air", "water", "glass", "liq", "gas", "sol", "sat", "vap",
  "boil", "freez", "fus", "sub", "ion", "hyd", "comb", "form", "neut",
  "dil", "mix", "rev", "irrev", "iso", "adi", "cyc", "rot", "trans", "cm",
]);

const HAS_MATH_CHAR_RE = /[\\_^=\u00b1\u00d7\u00f7\u00b7\u2264\u2265\u2260\u2248\u221d\u221e\u2192\u21d2\u2194\u2202\u2211\u222b\u03b1-\u03c9\u0391-\u03a9\u00b0]/;
const EXCLUDE_ENGLISH_RE = /[\\_^{}=+\-*/<>|\u00b1\u00d7\u00f7\u00b7\u2264\u2265\u2260\u2248\u221d\u221e\u2192\u21d2\u2194\u2202\u2211\u222b\u03b1-\u03c9\u0391-\u03a9\u00b0]/;

export function repairRawLatex(raw: string): string {
  if (!raw) return "";
  let s = raw
    .replace(/\uFFFD/g, "")
    .replace(/\r(?=ight|ho|ightarrow|angle)/g, "\\r")
    .replace(/\x08(?=eta|inom|ar|egin|matrix)/g, "\\b")
    .replace(/\t(?=heta|imes|au|an|ext|o|riangle)/g, "\\t")
    .replace(/\f(?=rac|orall)/g, "\\f")
    .replace(/([A-Za-z0-9)])\s+\?\s+([A-Za-z0-9(])/g, "$1 \\to $2")
    .replace(/\s{2,}/g, " ")
    .trim();

  // Repair glued LaTeX commands (e.g. \cdotm -> \cdot m, \vecF -> \vec{F}, \frack -> \frac{k})
  s = s.replace(
    /\\(cdot|times|pm|mp|approx|equiv|propto|leq|le|geq|ge|neq|to|rightarrow|Rightarrow|leftarrow|leftrightarrow|in|subset|cup|cap)(?=[A-Za-z])/g,
    "\\$1 "
  );
  s = s.replace(/\\vec([A-Za-z])(?![A-Za-z])/g, "\\vec{$1}");
  s = s.replace(/\\hat([A-Za-z])(?![A-Za-z])/g, "\\hat{$1}");
  s = s.replace(/\\bar([A-Za-z])(?![A-Za-z])/g, "\\bar{$1}");
  s = s.replace(/\\frac\{([^{}]+)\}([A-Za-z0-9])(?![A-Za-z0-9{])/g, "\\frac{$1}{$2}");
  s = s.replace(/\\frac([A-Za-z0-9])\{([^{}]+)\}/g, "\\frac{$1}{$2}");
  s = s.replace(/\\frac([A-Za-z0-9])\s+([A-Za-z0-9_\\^{}\s]+?)\{([^{}]+)\}/g, "\\frac{$1 $2}{$3}");

  // Fix unbraced multi-char exponents like 10^-19 or e^-kt -> 10^{-19}, e^{-kt}
  s = s.replace(/\^(-?\d{2,}|-[A-Za-z0-9]+)/g, "^{$1}");

  // Fix unbraced common subscripts like F_med, F_vac, F_12 -> F_{\mathrm{med}}, F_{12}
  s = s.replace(/_([A-Za-z]{2,})\b/g, (full, word: string) => {
    if (SUB_TEXT_WORDS.has(word.toLowerCase())) {
      return `_{\\mathrm{${word}}}`;
    }
    return word.length <= 4 ? `_{${word}}` : full;
  });
  s = s.replace(/_(\d{2,})\b/g, "_{$1}");

  // Clean stray spaces inside \, unit markers
  s = s.replace(/\\,\s*([A-Za-z]+)\b/g, "\\,\\mathrm{$1}");
  return s;
}

function splitBraceAwareTokens(input: string): string[] {
  const tokens: string[] = [];
  let cur = "";
  let depth = 0;
  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    if (ch === "{") depth++;
    else if (ch === "}" && depth > 0) depth--;

    if (/\s/.test(ch) && depth === 0) {
      if (cur) {
        tokens.push(cur);
        cur = "";
      }
    } else {
      cur += ch;
    }
  }
  if (cur) tokens.push(cur);
  return tokens;
}

function isPureEnglishWord(tok: string): boolean {
  const core = tok.replace(/^[\(\["']+|[\)\],.;:!?"']+$/g, "");
  if (!core) return false;
  if (SHORT_MATH_WORDS.has(core)) return false;
  if (EXCLUDE_ENGLISH_RE.test(core)) return false;
  if (/^[A-Za-z]{2,}(?:['\u2019-][A-Za-z]+)*$/.test(core)) return true;
  if (core === "a" || core === "I" || core === "&") return true;
  return false;
}

function isDefiniteMathToken(tok: string): boolean {
  if (HAS_MATH_CHAR_RE.test(tok)) return true;
  if (/^[+\-*/<>|]$/.test(tok)) return true;
  if (/^\(?[A-Za-z0-9]+\/[A-Za-z0-9()]+\)?[,.;:]?$/.test(tok) && !/^(and|or|to|in|on|of|by)\//i.test(tok)) {
    return true;
  }
  return false;
}

function isBridgeMathToken(tok: string): boolean {
  if (isPureEnglishWord(tok)) return false;
  const core = tok.replace(/^[\(\[]+|[\)\],.;:]+$/g, "");
  if (!core) return false;
  if (SHORT_MATH_WORDS.has(core)) return true;
  if (/^[+-]?\d+(?:\.\d+)?$/.test(core)) return true;
  if (/^[A-Za-z]$/.test(core)) return true;
  if (/^[A-Za-z]\([A-Za-z0-9,+\-*/\s]+\)$/.test(core)) return true;
  return false;
}

function countBalancedParens(s: string): number {
  let bal = 0;
  for (const ch of s) {
    if (ch === "(") bal++;
    else if (ch === ")") bal--;
  }
  return bal;
}

function wrapMathSpan(rawSpan: string): string {
  let lead = "";
  let trail = "";
  let body = rawSpan;

  const trailMatch = body.match(/([,.;:!?]+)$/);
  if (trailMatch) {
    trail = trailMatch[1] + trail;
    body = body.slice(0, -trailMatch[1].length);
  }

  while (body.startsWith("(") && countBalancedParens(body) > 0) {
    lead += "(";
    body = body.slice(1);
  }
  while (body.endsWith(")") && countBalancedParens(body) < 0) {
    trail = ")" + trail;
    body = body.slice(0, -1);
  }

  const trailMatch2 = body.match(/([,.;:!?]+)$/);
  if (trailMatch2) {
    trail = trailMatch2[1] + trail;
    body = body.slice(0, -trailMatch2[1].length);
  }

  if (!body.trim()) return rawSpan;

  const mathBody = body
    .replace(/\u00b1/g, "\\pm ")
    .replace(/\u00d7/g, "\\times ")
    .replace(/\u00b7/g, "\\cdot ")
    .replace(/\u00f7/g, "\\div ")
    .replace(/\u2264/g, "\\le ")
    .replace(/\u2265/g, "\\ge ")
    .replace(/\u2260/g, "\\neq ")
    .replace(/\u2248/g, "\\approx ")
    .replace(/\u221d/g, "\\propto ")
    .replace(/\u221e/g, "\\infty ")
    .replace(/\u2192/g, "\\to ")
    .replace(/\u21d2/g, "\\Rightarrow ")
    .replace(/\u2194/g, "\\leftrightarrow ")
    .replace(/\u00b0/g, "^\\circ ")
    .replace(/\u03c0/g, "\\pi ")
    .replace(/\u03b8/g, "\\theta ")
    .replace(/\u03bb/g, "\\lambda ")
    .replace(/\u03bc/g, "\\mu ")
    .replace(/\u03c3/g, "\\sigma ")
    .replace(/\u03c1/g, "\\rho ")
    .replace(/\u03c9/g, "\\omega ")
    .replace(/\u03a9/g, "\\Omega ")
    .replace(/\u0394/g, "\\Delta ")
    .replace(/\u03b5/g, "\\varepsilon ")
    .replace(/\u03b1/g, "\\alpha ")
    .replace(/\u03b2/g, "\\beta ")
    .replace(/\u03b3/g, "\\gamma ")
    .replace(/\u03c6/g, "\\phi ");

  return `${lead}$${mathBody.trim()}$${trail}`;
}

export function toSmartMath(raw: string | null | undefined, forceMath = false): string {
  const cleaned = repairRawLatex(raw || "");
  if (!cleaned) return "";

  if (cleaned.includes("$")) {
    return cleaned.replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (full, disp, inl) => {
      if (disp !== undefined) return `$$${repairRawLatex(disp)}$$`;
      if (inl !== undefined) return `$${repairRawLatex(inl)}$`;
      return full;
    });
  }

  if (forceMath) {
    const colonIdx = cleaned.indexOf(":");
    if (colonIdx > 0 && colonIdx < 32) {
      const lhs = cleaned.slice(0, colonIdx).trim();
      const rhs = cleaned.slice(colonIdx + 1).trim();
      if (/^[A-Za-z][A-Za-z\s/-]+$/.test(lhs) && rhs) {
        return `${lhs}: ${wrapMathSpan(rhs)}`;
      }
    }
    const toks = splitBraceAwareTokens(cleaned);
    const englishCount = toks.filter(isPureEnglishWord).length;
    if (englishCount <= 3) {
      return wrapMathSpan(cleaned);
    }
  }

  if (!HAS_MATH_CHAR_RE.test(cleaned)) {
    return cleaned;
  }

  const tokens = splitBraceAwareTokens(cleaned);
  const mathFlags = tokens.map((t) => isDefiniteMathToken(t));

  for (let pass = 0; pass < 3; pass++) {
    for (let i = 0; i < tokens.length; i++) {
      if (mathFlags[i]) continue;
      if (!isBridgeMathToken(tokens[i])) continue;
      const leftIsMath = i > 0 && mathFlags[i - 1] && !/[,.;:!?]$/.test(tokens[i - 1]);
      const rightIsMath = i + 1 < tokens.length && mathFlags[i + 1] && !/[,.;:!?]$/.test(tokens[i]);
      if (leftIsMath || rightIsMath) {
        mathFlags[i] = true;
      }
    }
  }

  const out: string[] = [];
  let i = 0;
  while (i < tokens.length) {
    if (!mathFlags[i]) {
      out.push(tokens[i]);
      i++;
      continue;
    }
    const run: string[] = [];
    while (i < tokens.length && mathFlags[i]) {
      run.push(tokens[i]);
      const endsClause = /[,.;:!?]$/.test(tokens[i]);
      i++;
      if (endsClause) break;
    }
    out.push(wrapMathSpan(run.join(" ")));
  }

  return out.join(" ");
}
