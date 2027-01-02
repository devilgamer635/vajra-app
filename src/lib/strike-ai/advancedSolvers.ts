export interface AdvancedSolverResult {
  text: string;
  provider: string;
}

function fmtNum(n: number): string {
  if (!Number.isFinite(n)) return String(n);
  if (Math.abs(n - Math.round(n)) < 1e-9) return String(Math.round(n));
  return Number(n.toFixed(4)).toString();
}

// 1. 2x2 and 3x3 Matrix Determinant Solver: e.g. "det [[1,2],[3,4]]"
function tryDeterminantSolver(prompt: string): AdvancedSolverResult | null {
  if (!/\b(det|determinant|matrix)\b/i.test(prompt)) return null;
  const rows: number[][] = [];
  const rowRegex = /\[\s*(-?\d+(?:\.\d+)?(?:\s*,\s*-?\d+(?:\.\d+)?)+)\s*\]/g;
  let m: RegExpExecArray | null;
  while ((m = rowRegex.exec(prompt)) !== null) {
    const nums = m[1].split(",").map((s) => Number(s.trim()));
    if (nums.every((n) => Number.isFinite(n))) rows.push(nums);
  }

  if (rows.length === 2 && rows.every((r) => r.length === 2)) {
    const [[a, b], [c, d]] = rows;
    const det = a * d - b * c;
    const text = [
      "**2x2 Matrix Determinant — Symbolic Solution**",
      "",
      `$$A = \\begin{vmatrix} ${fmtNum(a)} & ${fmtNum(b)} \\\\ ${fmtNum(c)} & ${fmtNum(d)} \\end{vmatrix}$$`,
      "",
      "**Step-by-Step:**",
      `1. Apply $|A| = ad - bc$.`,
      `2. $|A| = (${fmtNum(a)})(${fmtNum(d)}) - (${fmtNum(b)})(${fmtNum(c)}) = ${fmtNum(a * d)} - (${fmtNum(b * c)}) = \\mathbf{${fmtNum(det)}}$.`,
      "",
      `**Final Answer:** $|A| = ${fmtNum(det)}$`,
      det === 0
        ? "**Exam Note:** Since $|A| = 0$, matrix $A$ is **singular** (non-invertible)."
        : `**Exam Note:** Since $|A| \\neq 0$, $A^{-1}$ exists and $|\\text{adj}(A)| = |A|^{2-1} = ${fmtNum(det)}$.`,
    ].join("\n");
    return { text, provider: "vajra_symbolic_determinant" };
  }

  if (rows.length === 3 && rows.every((r) => r.length === 3)) {
    const [[a, b, c], [d, e, f], [g, h, i]] = rows;
    const c1 = e * i - f * h;
    const c2 = d * i - f * g;
    const c3 = d * h - e * g;
    const det = a * c1 - b * c2 + c * c3;
    const text = [
      "**3x3 Matrix Determinant — Cofactor Expansion**",
      "",
      `$$|A| = \\begin{vmatrix} ${fmtNum(a)} & ${fmtNum(b)} & ${fmtNum(c)} \\\\ ${fmtNum(d)} & ${fmtNum(e)} & ${fmtNum(f)} \\\\ ${fmtNum(g)} & ${fmtNum(h)} & ${fmtNum(i)} \\end{vmatrix}$$`,
      "",
      "**Step-by-Step (Expanding along Row 1):**",
      `1. First minor: $(${fmtNum(e)})(${fmtNum(i)}) - (${fmtNum(f)})(${fmtNum(h)}) = ${fmtNum(c1)}$`,
      `2. Second minor: $(${fmtNum(d)})(${fmtNum(i)}) - (${fmtNum(f)})(${fmtNum(g)}) = ${fmtNum(c2)}$`,
      `3. Third minor: $(${fmtNum(d)})(${fmtNum(h)}) - (${fmtNum(e)})(${fmtNum(g)}) = ${fmtNum(c3)}$`,
      `4. $|A| = (${fmtNum(a)})(${fmtNum(c1)}) - (${fmtNum(b)})(${fmtNum(c2)}) + (${fmtNum(c)})(${fmtNum(c3)}) = ${fmtNum(a * c1)} - (${fmtNum(b * c2)}) + (${fmtNum(c * c3)}) = \\mathbf{${fmtNum(det)}}$`,
      "",
      `**Final Answer:** $|A| = ${fmtNum(det)}$`,
      `**JEE Shortcut:** $|\\text{adj}(A)| = |A|^{3-1} = ${fmtNum(det * det)}$ and $|kA| = k^3|A|$.`,
    ].join("\n");
    return { text, provider: "vajra_symbolic_determinant" };
  }

  return null;
}

// 2. 3D Vector Dot Product, Cross Product, Magnitude & Angle Solver
function tryVectorSolver(prompt: string): AdvancedSolverResult | null {
  if (!/\b(vector|dot|cross|angle|projection)\b/i.test(prompt)) return null;
  const tuples: number[][] = [];
  const tupRegex = /\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)(?:\s*,\s*(-?\d+(?:\.\d+)?))?\s*\)/g;
  let m: RegExpExecArray | null;
  while ((m = tupRegex.exec(prompt)) !== null) {
    tuples.push([Number(m[1]), Number(m[2]), m[3] !== undefined ? Number(m[3]) : 0]);
  }
  if (tuples.length < 2) return null;

  const [a1, a2, a3] = tuples[0];
  const [b1, b2, b3] = tuples[1];
  const dot = a1 * b1 + a2 * b2 + a3 * b3;
  const cx = a2 * b3 - a3 * b2;
  const cy = a3 * b1 - a1 * b3;
  const cz = a1 * b2 - a2 * b1;
  const magA = Math.sqrt(a1 * a1 + a2 * a2 + a3 * a3);
  const magB = Math.sqrt(b1 * b1 + b2 * b2 + b3 * b3);
  const magCross = Math.sqrt(cx * cx + cy * cy + cz * cz);
  const cosTheta = magA > 0 && magB > 0 ? Math.max(-1, Math.min(1, dot / (magA * magB))) : 0;
  const angleDeg = (Math.acos(cosTheta) * 180) / Math.PI;
  const projAonB = magB > 0 ? dot / magB : 0;

  const fmtVec = (x: number, y: number, z: number) =>
    `${fmtNum(x)}\\hat{i} ${y >= 0 ? "+" : "-"} ${fmtNum(Math.abs(y))}\\hat{j} ${z >= 0 ? "+" : "-"} ${fmtNum(Math.abs(z))}\\hat{k}`;

  const text = [
    "**Vector Algebra — Complete Symbolic Evaluation**",
    "",
    `Given $\\vec{A} = ${fmtVec(a1, a2, a3)}$ and $\\vec{B} = ${fmtVec(b1, b2, b3)}$:`,
    "",
    `1. **Magnitudes:** $|\\vec{A}| = \\sqrt{${fmtNum(a1 * a1 + a2 * a2 + a3 * a3)}} \\approx ${fmtNum(magA)}$, $|\\vec{B}| = \\sqrt{${fmtNum(b1 * b1 + b2 * b2 + b3 * b3)}} \\approx ${fmtNum(magB)}$`,
    `2. **Dot Product:** $\\vec{A} \\cdot \\vec{B} = (${fmtNum(a1)})(${fmtNum(b1)}) + (${fmtNum(a2)})(${fmtNum(b2)}) + (${fmtNum(a3)})(${fmtNum(b3)}) = \\mathbf{${fmtNum(dot)}}$`,
    `3. **Cross Product:** $\\vec{A} \\times \\vec{B} = \\mathbf{${fmtVec(cx, cy, cz)}}$ with $|\\vec{A} \\times \\vec{B}| \\approx ${fmtNum(magCross)}$`,
    `4. **Angle Between Vectors:** $\\cos\\theta = \\dfrac{${fmtNum(dot)}}{${fmtNum(magA * magB)}} \\approx ${fmtNum(cosTheta)} \\implies \\theta \\approx \\mathbf{${fmtNum(angleDeg)}^\\circ}$`,
    `5. **Scalar Projection of $\\vec{A}$ on $\\vec{B}$:** $\\dfrac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|} \\approx \\mathbf{${fmtNum(projAonB)}}$`,
    "",
    dot === 0
      ? "**Key Insight:** $\\vec{A} \\cdot \\vec{B} = 0$, so $\\vec{A} \\perp \\vec{B}$ (orthogonal vectors)."
      : `**Key Insight:** Area of parallelogram formed by $\\vec{A}, \\vec{B}$ is $|\\vec{A}\\times\\vec{B}| \\approx ${fmtNum(magCross)}$ sq. units.`,
  ].join("\n");

  return { text, provider: "vajra_symbolic_vectors" };
}

// 3. Kinematics SUVAT Solver: e.g. "u=10, a=2, t=5 find v and s"
function trySuvatSolver(prompt: string): AdvancedSolverResult | null {
  const vars: Partial<Record<"u" | "v" | "a" | "t" | "s", number>> = {};
  const varRe = /\b([uvats])\s*=\s*(-?\d+(?:\.\d+)?)\b/gi;
  let m: RegExpExecArray | null;
  while ((m = varRe.exec(prompt)) !== null) {
    const k = m[1].toLowerCase() as "u" | "v" | "a" | "t" | "s";
    vars[k] = Number(m[2]);
  }
  const keys = Object.keys(vars);
  if (keys.length < 3) return null;
  if (!/\b(kinematics|suvat|velocity|accel|displacement|distance|find|motion|car|body|particle)\b/i.test(prompt) && keys.length < 3) {
    return null;
  }

  const u = vars.u;
  let { v, a, t, s } = vars;
  const steps: string[] = [];

  if (u !== undefined && a !== undefined && t !== undefined) {
    if (v === undefined) {
      v = u + a * t;
      steps.push(`$v = u + at = ${fmtNum(u)} + (${fmtNum(a)})(${fmtNum(t)}) = \\mathbf{${fmtNum(v)}\\,\\text{m/s}}$`);
    }
    if (s === undefined) {
      s = u * t + 0.5 * a * t * t;
      steps.push(`$s = ut + \\dfrac{1}{2}at^2 = (${fmtNum(u)})(${fmtNum(t)}) + \\dfrac{1}{2}(${fmtNum(a)})(${fmtNum(t)})^2 = \\mathbf{${fmtNum(s)}\\,\\text{m}}$`);
    }
  } else if (u !== undefined && v !== undefined && a !== undefined && a !== 0) {
    if (t === undefined) {
      t = (v - u) / a;
      steps.push(`$t = \\dfrac{v - u}{a} = \\dfrac{${fmtNum(v)} - ${fmtNum(u)}}{${fmtNum(a)}} = \\mathbf{${fmtNum(t)}\\,\\text{s}}$`);
    }
    if (s === undefined) {
      s = (v * v - u * u) / (2 * a);
      steps.push(`$s = \\dfrac{v^2 - u^2}{2a} = \\dfrac{${fmtNum(v * v)} - ${fmtNum(u * u)}}{${fmtNum(2 * a)}} = \\mathbf{${fmtNum(s)}\\,\\text{m}}$`);
    }
  } else if (u !== undefined && v !== undefined && t !== undefined && t !== 0) {
    if (a === undefined) {
      a = (v - u) / t;
      steps.push(`$a = \\dfrac{v - u}{t} = \\mathbf{${fmtNum(a)}\\,\\text{m/s}^2}$`);
    }
    if (s === undefined) {
      s = ((u + v) / 2) * t;
      steps.push(`$s = \\dfrac{u + v}{2}\\cdot t = \\mathbf{${fmtNum(s)}\\,\\text{m}}$`);
    }
  }

  if (steps.length === 0) return null;

  const text = [
    "**1D Kinematics (SUVAT) — Exact Step-by-Step Solver**",
    "",
    "**Equations Applied:**",
    ...steps.map((st, i) => `${i + 1}. ${st}`),
    "",
    `**Summary:** $u = ${fmtNum(u ?? 0)}\\,\\text{m/s}$, $v = ${fmtNum(v ?? 0)}\\,\\text{m/s}$, $a = ${fmtNum(a ?? 0)}\\,\\text{m/s}^2$, $t = ${fmtNum(t ?? 0)}\\,\\text{s}$, $s = ${fmtNum(s ?? 0)}\\,\\text{m}$`,
    "**Exam Trap:** Remember SUVAT equations ONLY hold for **constant acceleration**; if $a = a(t)$, integrate $dv = a\\,dt$.",
  ].join("\n");

  return { text, provider: "vajra_symbolic_kinematics" };
}

// 4. Series / Parallel Resistors & Capacitors Calculator
function tryCircuitSolver(prompt: string): AdvancedSolverResult | null {
  const isRes = /\b(resistor|resistors|resistance|ohm|ohms)\b/i.test(prompt);
  const isCap = /\b(capacitor|capacitors|capacitance|farad|uf|microfarad)\b/i.test(prompt);
  const isSeries = /\bseries\b/i.test(prompt);
  const isParallel = /\bparallel\b/i.test(prompt);
  if ((!isRes && !isCap) || (!isSeries && !isParallel)) return null;

  const nums = (prompt.match(/\d+(?:\.\d+)?/g) || [])
    .map(Number)
    .filter((n) => Number.isFinite(n) && n > 0);
  if (nums.length < 2 || nums.length > 10) return null;

  const directSum = nums.reduce((acc, x) => acc + x, 0);
  const recipSum = nums.reduce((acc, x) => acc + 1 / x, 0);
  const harmEq = recipSum > 0 ? 1 / recipSum : 0;

  // Resistors: series = sum, parallel = harmonic; Capacitors: opposite!
  const useSum = (isRes && isSeries) || (isCap && isParallel);
  const eq = useSum ? directSum : harmEq;
  const symbol = isRes ? "R" : "C";
  const unit = isRes ? "\\Omega" : "\\mu\\text{F}";
  const modeName = isSeries ? "Series" : "Parallel";

  const formulaLine = useSum
    ? `$$${symbol}_{\\text{eq}} = ${nums.map(fmtNum).join(" + ")} = \\mathbf{${fmtNum(eq)}\\,${unit}}$$`
    : `$$\\dfrac{1}{${symbol}_{\\text{eq}}} = ${nums.map((n) => `\\dfrac{1}{${fmtNum(n)}}`).join(" + ")} = ${fmtNum(recipSum)} \\implies ${symbol}_{\\text{eq}} = \\mathbf{${fmtNum(eq)}\\,${unit}}$$`;

  const text = [
    `**Equivalent ${isRes ? "Resistance" : "Capacitance"} (${modeName} Combination)**`,
    "",
    formulaLine,
    "",
    `**Final Answer:** $${symbol}_{\\text{eq}} = ${fmtNum(eq)}\\,${unit}$`,
    isRes
      ? "**Exam Tip:** In parallel, $R_{\\text{eq}}$ is ALWAYS smaller than the smallest individual resistor ($< " + fmtNum(Math.min(...nums)) + "\\,\\Omega$)."
      : "**Exam Tip:** Capacitors combine OPPOSITE to resistors—parallel adds directly, series adds reciprocally!",
  ].join("\n");

  return { text, provider: "vajra_symbolic_circuits" };
}

// 5. Chemistry Molarity Dilution Solver (M1*V1 = M2*V2)
function tryDilutionSolver(prompt: string): AdvancedSolverResult | null {
  if (!/\b(dilution|molarity|m1|v1|m2|v2)\b/i.test(prompt)) return null;
  const getVal = (name: string) => {
    const m = prompt.match(new RegExp(`\\b${name}\\s*=\\s*(\\d+(?:\\.\\d+)?)`, "i"));
    return m ? Number(m[1]) : undefined;
  };
  const m1 = getVal("m1");
  const v1 = getVal("v1");
  const m2 = getVal("m2");
  const v2 = getVal("v2");
  const provided = [m1, v1, m2, v2].filter((x) => x !== undefined).length;
  if (provided !== 3) return null;

  let solveLine = "";
  let finalAns = "";
  if (m2 === undefined && m1 !== undefined && v1 !== undefined && v2 !== undefined && v2 > 0) {
    const ans = (m1 * v1) / v2;
    solveLine = `$M_2 = \\dfrac{M_1 V_1}{V_2} = \\dfrac{${fmtNum(m1)} \\times ${fmtNum(v1)}}{${fmtNum(v2)}} = \\mathbf{${fmtNum(ans)}\\,\\text{M}}$`;
    finalAns = `$M_2 = ${fmtNum(ans)}\\,\\text{M}$`;
  } else if (v2 === undefined && m1 !== undefined && v1 !== undefined && m2 !== undefined && m2 > 0) {
    const ans = (m1 * v1) / m2;
    solveLine = `$V_2 = \\dfrac{M_1 V_1}{M_2} = \\dfrac{${fmtNum(m1)} \\times ${fmtNum(v1)}}{${fmtNum(m2)}} = \\mathbf{${fmtNum(ans)}\\,\\text{mL}}$ (Water to add: $${fmtNum(Math.max(0, ans - v1))}\\,\\text{mL}$)`;
    finalAns = `$V_2 = ${fmtNum(ans)}\\,\\text{mL}$`;
  } else if (m1 === undefined && m2 !== undefined && v2 !== undefined && v1 !== undefined && v1 > 0) {
    const ans = (m2 * v2) / v1;
    solveLine = `$M_1 = \\dfrac{M_2 V_2}{V_1} = \\mathbf{${fmtNum(ans)}\\,\\text{M}}$`;
    finalAns = `$M_1 = ${fmtNum(ans)}\\,\\text{M}$`;
  } else if (v1 === undefined && m2 !== undefined && v2 !== undefined && m1 !== undefined && m1 > 0) {
    const ans = (m2 * v2) / m1;
    solveLine = `$V_1 = \\dfrac{M_2 V_2}{M_1} = \\mathbf{${fmtNum(ans)}\\,\\text{mL}}$`;
    finalAns = `$V_1 = ${fmtNum(ans)}\\,\\text{mL}$`;
  } else {
    return null;
  }

  return {
    text: [
      "**Molarity Dilution Equation ($M_1 V_1 = M_2 V_2$)**",
      "",
      "Moles of solute stay conserved upon adding pure solvent:",
      `1. ${solveLine}`,
      "",
      `**Final Answer:** ${finalAns}`,
      "**JEE Trap:** Questions often ask for **volume of water added** ($V_{\\text{water}} = V_2 - V_1$), not total final volume $V_2$!",
    ].join("\n"),
    provider: "vajra_symbolic_chemistry",
  };
}

// 6. 2D/3D Coordinate Distance, Midpoint & Line Equation Solver
function tryCoordinateSolver(prompt: string): AdvancedSolverResult | null {
  if (!/\b(distance|midpoint|slope|line through|points?)\b/i.test(prompt)) return null;
  if (/\b(vector|dot|cross)\b/i.test(prompt)) return null;
  const pts: number[][] = [];
  const ptRe = /\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)(?:\s*,\s*(-?\d+(?:\.\d+)?))?\s*\)/g;
  let m: RegExpExecArray | null;
  while ((m = ptRe.exec(prompt)) !== null) {
    pts.push(m[3] !== undefined ? [Number(m[1]), Number(m[2]), Number(m[3])] : [Number(m[1]), Number(m[2])]);
  }
  if (pts.length < 2) return null;

  const is3D = pts[0].length === 3 || pts[1].length === 3;
  const [x1, y1, z1 = 0] = pts[0];
  const [x2, y2, z2 = 0] = pts[1];
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dz = z2 - z1;
  const d2 = dx * dx + dy * dy + dz * dz;
  const dist = Math.sqrt(d2);

  if (is3D) {
    return {
      text: [
        "**3D Coordinate Geometry — Exact Evaluation**",
        "",
        `Points $P(${fmtNum(x1)}, ${fmtNum(y1)}, ${fmtNum(z1)})$ and $Q(${fmtNum(x2)}, ${fmtNum(y2)}, ${fmtNum(z2)})$:`,
        `1. **Distance:** $PQ = \\sqrt{(${fmtNum(dx)})^2 + (${fmtNum(dy)})^2 + (${fmtNum(dz)})^2} = \\sqrt{${fmtNum(d2)}} \\approx \\mathbf{${fmtNum(dist)}}$`,
        `2. **Midpoint:** $M = \\left(${fmtNum((x1 + x2) / 2)},\\; ${fmtNum((y1 + y2) / 2)},\\; ${fmtNum((z1 + z2) / 2)}\\right)$`,
        `3. **Direction Ratios:** $\\langle ${fmtNum(dx)},\\; ${fmtNum(dy)},\\; ${fmtNum(dz)} \\rangle$`,
      ].join("\n"),
      provider: "vajra_symbolic_geometry",
    };
  }

  const slopeStr = dx === 0 ? "\\text{undefined (vertical line } x = " + fmtNum(x1) + ")" : fmtNum(dy / dx);
  const lineEq =
    dx === 0
      ? `$x = ${fmtNum(x1)}$`
      : `$y = ${fmtNum(dy / dx)}x ${y1 - (dy / dx) * x1 >= 0 ? "+" : "-"} ${fmtNum(Math.abs(y1 - (dy / dx) * x1))}$`;

  return {
    text: [
      "**2D Coordinate Geometry — Exact Evaluation**",
      "",
      `Points $A(${fmtNum(x1)}, ${fmtNum(y1)})$ and $B(${fmtNum(x2)}, ${fmtNum(y2)})$:`,
      `1. **Distance:** $AB = \\sqrt{(${fmtNum(dx)})^2 + (${fmtNum(dy)})^2} = \\sqrt{${fmtNum(d2)}} \\approx \\mathbf{${fmtNum(dist)}}$`,
      `2. **Midpoint:** $M = \\left(${fmtNum((x1 + x2) / 2)},\\; ${fmtNum((y1 + y2) / 2)}\\right)$`,
      `3. **Slope:** $m = ${slopeStr}$`,
      `4. **Equation of Line $AB$:** ${lineEq}`,
    ].join("\n"),
    provider: "vajra_symbolic_geometry",
  };
}

export function tryAdvancedPcmSolver(prompt: string): AdvancedSolverResult | null {
  return (
    tryDeterminantSolver(prompt) ||
    tryVectorSolver(prompt) ||
    trySuvatSolver(prompt) ||
    tryCircuitSolver(prompt) ||
    tryDilutionSolver(prompt) ||
    tryCoordinateSolver(prompt)
  );
}
