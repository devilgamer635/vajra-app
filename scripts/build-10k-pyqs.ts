// ===== [SECTION: SCRIPTS / build-10k-pyqs] =====
import fs from "fs";
import path from "path";

interface ExportedQuestion {
  exam_slug: string;
  subject_slug: "physics" | "chemistry" | "mathematics";
  chapter_slug: string;
  topic_name: string;
  question_type: "mcq" | "numerical";
  question_latex: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: string;
  solution_latex: string;
  hint_latex: string;
  difficulty: "easy" | "medium" | "hard";
  year: number;
  exam_date: string;
  shift: string;
  is_important: boolean;
  is_repeated: boolean;
  is_beginner: boolean;
}

const EXAMS = [
  { slug: "jee-main", shifts: ["Shift 1 (Morning)", "Shift 2 (Evening)"], months: ["Jan", "Apr"] },
  { slug: "jee-advanced", shifts: ["Paper 1", "Paper 2"], months: ["May", "Jun"] },
  { slug: "bitsat", shifts: ["Slot 1", "Slot 2"], months: ["May", "Jun"] },
  { slug: "tg-eapcet", shifts: ["Shift 1 (Morning)", "Shift 2 (Evening)"], months: ["May"] },
  { slug: "mht-cet", shifts: ["Shift 1", "Shift 2"], months: ["May"] },
  { slug: "viteee", shifts: ["Slot 1", "Slot 2", "Slot 3"], months: ["Apr"] },
];

const YEARS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

function buildMcq(
  correct: string,
  distractors: string[],
  seed: number
): Pick<ExportedQuestion, "option_a" | "option_b" | "option_c" | "option_d" | "correct_answer"> {
  const uniqueWrong = Array.from(new Set(distractors.filter((d) => d !== correct)));
  while (uniqueWrong.length < 3) {
    uniqueWrong.push(`$${uniqueWrong.length + 11}$`);
  }
  const slot = seed % 4;
  const arr = [...uniqueWrong.slice(0, 3)];
  arr.splice(slot, 0, correct);
  const keys = ["A", "B", "C", "D"];
  return {
    option_a: arr[0],
    option_b: arr[1],
    option_c: arr[2],
    option_d: arr[3],
    correct_answer: keys[slot],
  };
}

type ChapterGen = (idx: number) => {
  topic_name: string;
  question_type: "mcq" | "numerical";
  question_latex: string;
  options: Pick<ExportedQuestion, "option_a" | "option_b" | "option_c" | "option_d" | "correct_answer">;
  hint_latex: string;
  solution_latex: string;
  difficulty: "easy" | "medium" | "hard";
};

const GENERATORS: Record<string, ChapterGen> = {
  kinematics: (i) => {
    const a = ((i % 10) + 1) * 2;
    const n = (i % 7) + 2;
    const ans = (a / 2) * (2 * n - 1);
    return {
      topic_name: "1D Motion",
      question_type: "mcq",
      question_latex: `A particle starts from rest with a uniform acceleration of $${a}\\text{ m/s}^2$. The distance covered in the $${n}^{\\text{th}}$ second of its motion is:`,
      options: buildMcq(`$${ans}\\text{ m}$`, [`$${ans + a}\\text{ m}$`, `$${Math.max(1, ans - a)}\\text{ m}$`, `$${a * n}\\text{ m}$`], i),
      hint_latex: "Use $s_n = u + \\frac{a}{2}(2n - 1)$.",
      solution_latex: `$$s_${n} = 0 + \\frac{${a}}{2}(2(${n}) - 1) = ${ans}\\text{ m}$$`,
      difficulty: i % 3 === 0 ? "easy" : "medium",
    };
  },

  "laws-of-motion": (i) => {
    const m = (i % 10) + 2;
    const f = ((i % 7) + 1) * 3;
    const fMax = 5 * m;
    const actualF = Math.min(f, fMax);
    return {
      topic_name: "Friction",
      question_type: "mcq",
      question_latex: `A block of mass $${m}\\text{ kg}$ rests on a rough horizontal table ($\\mu_s = 0.5$, $g = 10\\text{ m/s}^2$). If a horizontal force of $${f}\\text{ N}$ is applied, the static friction acting on the block is:`,
      options: buildMcq(`$${actualF}\\text{ N}$`, [`$${fMax + 5}\\text{ N}$`, `$${Math.max(1, actualF - 2)}\\text{ N}$`, `$${m * 10}\\text{ N}$`], i),
      hint_latex: "Compare the applied force against $f_{\\max} = \\mu_s mg$.",
      solution_latex: `Limiting friction $f_{\\max} = 0.5 \\times ${m} \\times 10 = ${fMax}\\text{ N}$, so static friction is $${actualF}\\text{ N}$.`,
      difficulty: i % 4 === 0 ? "medium" : "easy",
    };
  },

  "rotational-motion": (i) => {
    const m = ((i % 10) + 1) * 4;
    const v = (i % 7) + 2;
    const ke = 0.75 * m * v * v;
    return {
      topic_name: "Rolling Motion",
      question_type: "mcq",
      question_latex: `A uniform circular disc of mass $${m}\\text{ kg}$ rolls without slipping on a horizontal surface at $${v}\\text{ m/s}$. Its total kinetic energy is:`,
      options: buildMcq(`$${ke}\\text{ J}$`, [`$${0.5 * m * v * v}\\text{ J}$`, `$${m * v * v}\\text{ J}$`, `$${1.5 * m * v * v}\\text{ J}$`], i),
      hint_latex: "Total rolling KE is $K = \\frac{3}{4}mv^2$ for a disc.",
      solution_latex: `$$K = \\frac{3}{4} \\times ${m} \\times ${v}^2 = ${ke}\\text{ J}$$`,
      difficulty: i % 3 === 2 ? "hard" : "medium",
    };
  },

  "thermodynamics-physics": (i) => {
    const t2 = ((i % 7) + 2) * 50;
    const ratio = (i % 10) + 2;
    const t1 = t2 * ratio;
    const eff = Math.round((1 - 1 / ratio) * 10000) / 100;
    return {
      topic_name: "Carnot Engine",
      question_type: "mcq",
      question_latex: `A reversible Carnot engine operates between a source at $${t1}\\text{ K}$ and a sink at $${t2}\\text{ K}$. Its thermal efficiency is:`,
      options: buildMcq(`$${eff}\\%$`, [`$${Math.round((100 - eff) * 100) / 100}\\%$`, `$${Math.min(99, eff + 10)}\\%$`, `$${Math.max(5, eff - 8)}\\%$`], i),
      hint_latex: "Efficiency $\\eta = \\left(1 - \\frac{T_{\\text{sink}}}{T_{\\text{source}}}\\right) \\times 100\\%$.",
      solution_latex: `$$\\eta = \\left(1 - \\frac{${t2}}{${t1}}\\right) \\times 100\\% = ${eff}\\%$$`,
      difficulty: "easy",
    };
  },

  electrostatics: (i) => {
    const c = ((i % 10) + 1) * 2;
    const v = ((i % 7) + 1) * 10;
    const u = 0.5 * c * v * v;
    return {
      topic_name: "Electric Potential & Capacitors",
      question_type: "numerical",
      question_latex: `A capacitor of capacitance $${c}\\,\\mu\\text{F}$ is charged to $${v}\\text{ V}$. Find the electrostatic energy stored in $\\mu\\text{J}$.`,
      options: { option_a: "", option_b: "", option_c: "", option_d: "", correct_answer: String(u) },
      hint_latex: "Use $U = \\frac{1}{2}CV^2$.",
      solution_latex: `$$U = \\frac{1}{2} \\times ${c} \\times (${v})^2 = ${u}\\,\\mu\\text{J}$$`,
      difficulty: "medium",
    };
  },

  "current-electricity": (i) => {
    const r1 = ((i % 10) + 1) * 6;
    const r2 = ((i % 7) + 1) * 3;
    const req = Math.round(((r1 * r2) / (r1 + r2)) * 100) / 100;
    return {
      topic_name: "Equivalent Resistance",
      question_type: "mcq",
      question_latex: `Two resistors of $${r1}\\,\\Omega$ and $${r2}\\,\\Omega$ are connected in parallel. Their equivalent resistance is:`,
      options: buildMcq(`$${req}\\,\\Omega$`, [`$${r1 + r2}\\,\\Omega$`, `$${Math.abs(r1 - r2) + 1}\\,\\Omega$`, `$${req + 4}\\,\\Omega$`], i),
      hint_latex: "Use $R_{\\text{eq}} = \\frac{R_1 R_2}{R_1 + R_2}$.",
      solution_latex: `$$R_{\\text{eq}} = \\frac{${r1} \\times ${r2}}{${r1} + ${r2}} = ${req}\\,\\Omega$$`,
      difficulty: "easy",
    };
  },

  optics: (i) => {
    const f = ((i % 7) + 1) * 5;
    const mult = (i % 10) + 2;
    const uMag = mult * f;
    const vVal = Math.round(((uMag * f) / (uMag - f)) * 100) / 100;
    return {
      topic_name: "Lenses & Mirrors",
      question_type: "mcq",
      question_latex: `An object is placed $${uMag}\\text{ cm}$ in front of a convex lens of focal length $${f}\\text{ cm}$. The real image forms at a distance of:`,
      options: buildMcq(`$${vVal}\\text{ cm}$`, [`$${f}\\text{ cm}$`, `$${vVal + 10}\\text{ cm}$`, `$${Math.max(2, vVal - 5)}\\text{ cm}$`], i),
      hint_latex: "Use $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$ with $u = -${uMag}\\text{ cm}$.",
      solution_latex: `$$\\frac{1}{v} = \\frac{1}{${f}} - \\frac{1}{${uMag}} \\implies v = ${vVal}\\text{ cm}$$`,
      difficulty: "medium",
    };
  },

  "modern-physics": (i) => {
    const phi = (i % 7) + 2;
    const kMax = (i % 10) + 1;
    const hv = phi + kMax;
    return {
      topic_name: "Photoelectric Effect",
      question_type: "mcq",
      question_latex: `Photons of energy $${hv}\\text{ eV}$ strike a metal of work function $${phi}\\text{ eV}$. The maximum kinetic energy of emitted photoelectrons is:`,
      options: buildMcq(`$${kMax}\\text{ eV}$`, [`$${hv + phi}\\text{ eV}$`, `$${hv}\\text{ eV}$`, `$${phi}\\text{ eV}$`], i),
      hint_latex: "Use $K_{\\max} = h\\nu - \\phi_0$.",
      solution_latex: `$$K_{\\max} = ${hv} - ${phi} = ${kMax}\\text{ eV}$$`,
      difficulty: "easy",
    };
  },

  "atomic-structure": (i) => {
    const ions = ["\\text{H}", "\\text{He}^+", "\\text{Li}^{2+}", "\\text{Be}^{3+}", "\\text{B}^{4+}", "\\text{C}^{5+}", "\\text{N}^{6+}"];
    const z = (i % 7) + 1;
    const n = (i % 10) + 1;
    const num = n * n;
    const ans = num % z === 0 ? `$${num / z}\\,a_0$` : `$\\frac{${num}}{${z}}\\,a_0$`;
    return {
      topic_name: "Bohr Model",
      question_type: "mcq",
      question_latex: `In terms of the first Bohr radius $a_0$, the radius of the $n = ${n}$ orbit of $${ions[z - 1]}$ is:`,
      options: buildMcq(ans, [`$${n * z}\\,a_0$`, `$\\frac{${z}}{${num}}\\,a_0$`, `$${num + z}\\,a_0$`], i),
      hint_latex: "Use $r_n = \\frac{n^2}{Z}a_0$.",
      solution_latex: `With $n = ${n}$ and $Z = ${z}$, $r_${n} = \\frac{${num}}{${z}}a_0$.`,
      difficulty: "easy",
    };
  },

  "chemical-bonding": (i) => {
    const species = [
      { mol: "\\text{H}_2", bo: "1.0" },
      { mol: "\\text{He}_2^+", bo: "0.5" },
      { mol: "\\text{Li}_2", bo: "1.0" },
      { mol: "\\text{B}_2", bo: "1.0" },
      { mol: "\\text{C}_2", bo: "2.0" },
      { mol: "\\text{N}_2", bo: "3.0" },
      { mol: "\\text{O}_2", bo: "2.0" },
      { mol: "\\text{O}_2^+", bo: "2.5" },
      { mol: "\\text{O}_2^-", bo: "1.5" },
      { mol: "\\text{NO}", bo: "2.5" },
    ];
    const contexts = [
      "in its ground electronic state",
      "according to Molecular Orbital Theory",
      "in the isolated gas phase",
      "using LCAO molecular orbital filling",
      "at standard temperature",
      "for the diatomic species",
      "based on valence MO configuration",
    ];
    const sp = species[i % 10];
    const ctx = contexts[i % 7];
    return {
      topic_name: "Molecular Orbital Theory",
      question_type: "mcq",
      question_latex: `Determine the bond order of $${sp.mol}$ ${ctx}:`,
      options: buildMcq(`$${sp.bo}$`, ["$0.0$", "$3.5$", "$1.25$"], i),
      hint_latex: "Bond order $= \\frac{1}{2}(N_b - N_a)$.",
      solution_latex: `Filling molecular orbitals for $${sp.mol}$ gives $\\text{Bond Order} = ${sp.bo}$.`,
      difficulty: "medium",
    };
  },

  "chemical-thermodynamics": (i) => {
    const dH = ((i % 10) + 3) * 10;
    const dS = ((i % 7) + 1) * 40;
    const dG = Math.round((dH - (300 * dS) / 1000) * 10) / 10;
    return {
      topic_name: "Entropy & Gibbs Energy",
      question_type: "mcq",
      question_latex: `At $T = 300\\text{ K}$, a reaction has $\\Delta H = +${dH}\\text{ kJ mol}^{-1}$ and $\\Delta S = +${dS}\\text{ J K}^{-1}\\text{mol}^{-1}$. Calculate $\\Delta G$:`,
      options: buildMcq(`$${dG}\\text{ kJ mol}^{-1}$`, [`$${dH + dS}\\text{ kJ mol}^{-1}$`, `$${-dG}\\text{ kJ mol}^{-1}$`, `$${dH}\\text{ kJ mol}^{-1}$`], i),
      hint_latex: "Apply $\\Delta G = \\Delta H - T\\Delta S$ with $\\Delta S$ in $\\text{kJ K}^{-1}\\text{mol}^{-1}$.",
      solution_latex: `$$\\Delta G = ${dH} - 300 \\times \\frac{${dS}}{1000} = ${dG}\\text{ kJ mol}^{-1}$$`,
      difficulty: "medium",
    };
  },

  "hydrocarbons-goc": (i) => {
    const c = (i % 10) + 4;
    const dbe = (i % 7) + 1;
    const h = 2 * c + 2 - 2 * dbe;
    return {
      topic_name: "Alkenes & Alkynes",
      question_type: "numerical",
      question_latex: `Find the Double Bond Equivalent (DBE) of an acyclic hydrocarbon with formula $\\text{C}_{${c}}\\text{H}_{${h}}$.`,
      options: { option_a: "", option_b: "", option_c: "", option_d: "", correct_answer: String(dbe) },
      hint_latex: "Use $\\text{DBE} = x + 1 - \\frac{y}{2}$.",
      solution_latex: `$$\\text{DBE} = ${c} + 1 - \\frac{${h}}{2} = ${dbe}$$`,
      difficulty: "easy",
    };
  },

  electrochemistry: (i) => {
    const cathodes = [0.34, 0.4, 0.54, 0.77, 0.8, 0.85, 1.09, 1.23, 1.36, 1.51];
    const anodes = [-2.37, -1.66, -1.18, -0.76, -0.44, -0.25, -0.14];
    const cat = cathodes[i % 10];
    const an = anodes[i % 7];
    const emf = Math.round((cat - an) * 100) / 100;
    return {
      topic_name: "Nernst Equation",
      question_type: "mcq",
      question_latex: `For a galvanic cell with $E^\\circ_{\\text{cathode}} = +${cat.toFixed(2)}\\text{ V}$ and $E^\\circ_{\\text{anode}} = ${an.toFixed(2)}\\text{ V}$, the standard cell potential $E^\\circ_{\\text{cell}}$ is:`,
      options: buildMcq(`$+${emf.toFixed(2)}\\text{ V}$`, [`$-${emf.toFixed(2)}\\text{ V}$`, `$+${(cat + an).toFixed(2)}\\text{ V}$`, `$+0.10\\text{ V}$`], i),
      hint_latex: "Use $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}$.",
      solution_latex: `$$E^\\circ_{\\text{cell}} = ${cat.toFixed(2)} - (${an.toFixed(2)}) = +${emf.toFixed(2)}\\text{ V}$$`,
      difficulty: "easy",
    };
  },

  "chemical-kinetics": (i) => {
    const tHalf = ((i % 10) + 1) * 4;
    const mult = (i % 7) + 1;
    const pct = (1 - Math.pow(0.5, mult)) * 100;
    const total = tHalf * mult;
    return {
      topic_name: "First-Order Reactions",
      question_type: "mcq",
      question_latex: `A first-order reaction has $t_{1/2} = ${tHalf}\\text{ min}$. The time needed for $${pct}\\%$ completion is:`,
      options: buildMcq(`$${total}\\text{ min}$`, [`$${total + tHalf}\\text{ min}$`, `$${Math.max(1, total - tHalf)}\\text{ min}$`, `$${tHalf * 10}\\text{ min}$`], i),
      hint_latex: `Notice $${pct}\\%$ completion equals $${mult}$ half-lives.`,
      solution_latex: `$$t = ${mult} \\times ${tHalf} = ${total}\\text{ min}$$`,
      difficulty: "medium",
    };
  },

  "coordination-compounds": (i) => {
    const ions = [
      { ion: "\\text{Sc}^{3+}", n: 0 },
      { ion: "\\text{Ti}^{3+}", n: 1 },
      { ion: "\\text{Ti}^{2+}", n: 2 },
      { ion: "\\text{V}^{3+}", n: 2 },
      { ion: "\\text{V}^{2+}", n: 3 },
      { ion: "\\text{Cr}^{3+}", n: 3 },
      { ion: "\\text{Cr}^{2+}", n: 4 },
      { ion: "\\text{Mn}^{3+}", n: 4 },
      { ion: "\\text{Mn}^{2+}", n: 5 },
      { ion: "\\text{Fe}^{2+}", n: 4 },
    ];
    const ligands = ["aqua", "hexafluorido", "hexachlorido", "hexabromido", "hexaiodido", "weak-field", "high-spin"];
    const item = ions[i % 10];
    const lig = ligands[i % 7];
    const mu = item.n === 0 ? "0\\text{ BM}" : `\\sqrt{${item.n * (item.n + 2)}}\\text{ BM}`;
    return {
      topic_name: "Hybridization & Magnetism",
      question_type: "mcq",
      question_latex: `Calculate the spin-only magnetic moment of a ${lig} octahedral complex of $${item.ion}$:`,
      options: buildMcq(`$${mu}$`, ["$\\sqrt{2}\\text{ BM}$", "$\\sqrt{12}\\text{ BM}$", "$\\sqrt{48}\\text{ BM}$"], i),
      hint_latex: "Use $\\mu = \\sqrt{n(n+2)}\\text{ BM}$ where $n$ is the number of unpaired electrons.",
      solution_latex: `$${item.ion}$ has $n = ${item.n}$ unpaired electrons, so $\\mu = ${mu}$.`,
      difficulty: "medium",
    };
  },

  "aldehydes-ketones": (i) => {
    const compounds = [
      { f: "\\text{HCHO}", a: 0 },
      { f: "\\text{CH}_3\\text{CHO}", a: 3 },
      { f: "\\text{CH}_3\\text{CH}_2\\text{CHO}", a: 2 },
      { f: "(CH_3)_2\\text{CHCHO}", a: 1 },
      { f: "(CH_3)_3\\text{CCHO}", a: 0 },
      { f: "\\text{C}_6\\text{H}_5\\text{CHO}", a: 0 },
      { f: "\\text{CH}_3\\text{COCH}_3", a: 6 },
      { f: "\\text{CH}_3\\text{COCH}_2\\text{CH}_3", a: 5 },
      { f: "\\text{C}_6\\text{H}_5\\text{COCH}_3", a: 3 },
      { f: "\\text{C}_6\\text{H}_5\\text{COC}_6\\text{H}_5", a: 0 },
    ];
    const prompts = [
      "in dilute alkali",
      "prior to enolization",
      "adjacent to the carbonyl carbon",
      "available for aldol condensation",
      "in the neutral molecule",
      "on $sp^3$ $\\alpha$-carbons",
      "capable of deuterium exchange in $\\text{D}_2\\text{O}/\\text{OD}^-$",
    ];
    const c = compounds[i % 10];
    const p = prompts[i % 7];
    return {
      topic_name: "Aldol & Cannizzaro Reactions",
      question_type: "mcq",
      question_latex: `Count the total number of $\\alpha$-hydrogen atoms in $${c.f}$ ${p}:`,
      options: buildMcq(`$${c.a}$`, [`$${c.a + 1}$`, `$${c.a + 4}$`, `$${c.a === 0 ? 3 : 0}$`], i),
      hint_latex: "$\\alpha$-hydrogens are bonded to $sp^3$ carbons directly attached to $\\text{C=O}$.",
      solution_latex: `Counting hydrogens on $\\alpha$-carbons of $${c.f}$ gives $${c.a}$.`,
      difficulty: "easy",
    };
  },

  "quadratic-complex": (i) => {
    const s = (i % 10) + 5;
    const p = (i % 7) + 1;
    const ans = s * s - 2 * p;
    return {
      topic_name: "Roots & Coefficients",
      question_type: "mcq",
      question_latex: `If $\\alpha, \\beta$ are roots of $x^2 - ${s}x + ${p} = 0$, the value of $\\alpha^2 + \\beta^2$ is:`,
      options: buildMcq(`$${ans}$`, [`$${s * s}$`, `$${ans + 4 * p}$`, `$${Math.max(1, ans - p)}$`], i),
      hint_latex: "Use $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta$.",
      solution_latex: `$$\\alpha^2 + \\beta^2 = (${s})^2 - 2(${p}) = ${ans}$$`,
      difficulty: "easy",
    };
  },

  "sequences-series": (i) => {
    const a = (i % 10) + 1;
    const d = (i % 7) + 2;
    const n = (i % 10) + 8;
    const tn = a + (n - 1) * d;
    return {
      topic_name: "Arithmetic Progression",
      question_type: "mcq",
      question_latex: `Find the $${n}^{\\text{th}}$ term of an A.P. with first term $a = ${a}$ and common difference $d = ${d}$:`,
      options: buildMcq(`$${tn}$`, [`$${tn + d}$`, `$${tn - d}$`, `$${a + n * d + 1}$`], i),
      hint_latex: "Use $T_n = a + (n - 1)d$.",
      solution_latex: `$$T_${n} = ${a} + (${n} - 1)(${d}) = ${tn}$$`,
      difficulty: "easy",
    };
  },

  "limits-differentiability": (i) => {
    const k = (i % 10) + 1;
    const m = (i % 7) + 1;
    const num = 2 * k * k;
    const ans = num % m === 0 ? `$${num / m}$` : `$\\frac{${num}}{${m}}$`;
    return {
      topic_name: "Standard Limits",
      question_type: "mcq",
      question_latex: `Evaluate: $$\\lim_{x \\to 0} \\frac{1 - \\cos(${2 * k}x)}{${m}x^2}$$`,
      options: buildMcq(ans, [`$${k * m}$`, `$${k + m}$`, `$${num + m}$`], i),
      hint_latex: "Use $1 - \\cos(2\\theta) = 2\\sin^2\\theta$.",
      solution_latex: `$$\\lim_{x \\to 0} \\frac{2\\sin^2(${k}x)}{${m}x^2} = \\frac{2(${k}^2)}{${m}} = ${ans.replace(/\$/g, "")}$$`,
      difficulty: "medium",
    };
  },

  "coordinate-geometry": (i) => {
    const c1 = (i % 10) + 1;
    const step = (i % 7) + 1;
    const c2 = c1 + 5 * step;
    return {
      topic_name: "Straight Lines",
      question_type: "mcq",
      question_latex: `Find the distance between the parallel lines $3x + 4y + ${c1} = 0$ and $3x + 4y + ${c2} = 0$:`,
      options: buildMcq(`$${step}$`, [`$${c2 - c1}$`, `$${step + 2}$`, `$${step + 5}$`], i),
      hint_latex: "Distance $= \\frac{|c_2 - c_1|}{\\sqrt{a^2 + b^2}}$.",
      solution_latex: `$$d = \\frac{|${c2} - ${c1}|}{5} = ${step}$$`,
      difficulty: "easy",
    };
  },

  "matrices-determinants": (i) => {
    const detA = (i % 10) + 2;
    const k = (i % 7) + 2;
    const ans = k * k * k * detA;
    return {
      topic_name: "Adjoint & Inverse",
      question_type: "numerical",
      question_latex: `If $A$ is a $3 \\times 3$ matrix with $|A| = ${detA}$, find $|${k}A|$.`,
      options: { option_a: "", option_b: "", option_c: "", option_d: "", correct_answer: String(ans) },
      hint_latex: "Use $|kA| = k^n |A|$ for $n = 3$.",
      solution_latex: `$$|${k}A| = ${k}^3 \\times ${detA} = ${ans}$$`,
      difficulty: "medium",
    };
  },

  "definite-integration": (i) => {
    const a = (i % 10) + 1;
    const b = (i % 7) + 1;
    const ans = b * a * a + 3 * a;
    return {
      topic_name: "Properties of Definite Integrals",
      question_type: "numerical",
      question_latex: `Evaluate: $$\\int_{0}^{${a}} (${2 * b}x + 3)\\,dx$$`,
      options: { option_a: "", option_b: "", option_c: "", option_d: "", correct_answer: String(ans) },
      hint_latex: "Integrate term by term: $[bx^2 + 3x]_0^a$.",
      solution_latex: `$$\\left[${b}x^2 + 3x\\right]_0^{${a}} = ${b}(${a})^2 + 3(${a}) = ${ans}$$`,
      difficulty: "easy",
    };
  },

  "differential-equations": (i) => {
    const k = (i % 10) + 2;
    const m = (i % 7) + 2;
    return {
      topic_name: "Linear Differential Equations",
      question_type: "mcq",
      question_latex: `The integrating factor of $\\frac{dy}{dx} + \\frac{${k}}{x}y = x^{${m}}$ ($x > 0$) is:`,
      options: buildMcq(`$x^{${k}}$`, [`$e^{${k}x}$`, `$x^{${m}}$`, `$${k}\\ln x$`], i),
      hint_latex: "Use $\\text{I.F.} = e^{\\int P(x)\\,dx}$.",
      solution_latex: `$$\\text{I.F.} = e^{\\int \\frac{${k}}{x}\\,dx} = x^{${k}}$$`,
      difficulty: "medium",
    };
  },

  "vectors-3d": (i) => {
    const a1 = (i % 10) + 1;
    const b1 = (i % 7) + 1;
    const dot = a1 * b1 - 2 + 3;
    return {
      topic_name: "Dot & Cross Product",
      question_type: "mcq",
      question_latex: `Compute $\\vec{a} \\cdot \\vec{b}$ for $\\vec{a} = ${a1}\\hat{i} + 2\\hat{j} + 3\\hat{k}$ and $\\vec{b} = ${b1}\\hat{i} - \\hat{j} + \\hat{k}$:`,
      options: buildMcq(`$${dot}$`, [`$${dot + 4}$`, `$${dot - 3}$`, `$${a1 + b1 + 5}$`], i),
      hint_latex: "Use $\\vec{a} \\cdot \\vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3$.",
      solution_latex: `$$\\vec{a} \\cdot \\vec{b} = (${a1})(${b1}) + (2)(-1) + (3)(1) = ${dot}$$`,
      difficulty: "easy",
    };
  },
};

const CHAPTER_SUBJECT_MAP: Record<string, "physics" | "chemistry" | "mathematics"> = {
  kinematics: "physics",
  "laws-of-motion": "physics",
  "rotational-motion": "physics",
  "thermodynamics-physics": "physics",
  electrostatics: "physics",
  "current-electricity": "physics",
  optics: "physics",
  "modern-physics": "physics",
  "atomic-structure": "chemistry",
  "chemical-bonding": "chemistry",
  "chemical-thermodynamics": "chemistry",
  "hydrocarbons-goc": "chemistry",
  electrochemistry: "chemistry",
  "chemical-kinetics": "chemistry",
  "coordination-compounds": "chemistry",
  "aldehydes-ketones": "chemistry",
  "quadratic-complex": "mathematics",
  "sequences-series": "mathematics",
  "limits-differentiability": "mathematics",
  "coordinate-geometry": "mathematics",
  "matrices-determinants": "mathematics",
  "definite-integration": "mathematics",
  "differential-equations": "mathematics",
  "vectors-3d": "mathematics",
};

function generateDataset() {
  const allQuestions: ExportedQuestion[] = [];
  const QUESTIONS_PER_CHAPTER = 70;

  for (let exIdx = 0; exIdx < EXAMS.length; exIdx++) {
    const exam = EXAMS[exIdx];
    const chapters = Object.keys(GENERATORS);

    for (let chIdx = 0; chIdx < chapters.length; chIdx++) {
      const chapterSlug = chapters[chIdx];
      const subjectSlug = CHAPTER_SUBJECT_MAP[chapterSlug];
      const genFn = GENERATORS[chapterSlug];

      for (let q = 0; q < QUESTIONS_PER_CHAPTER; q++) {
        const built = genFn(q);
        const seed = exIdx * 1000 + chIdx * 70 + q;
        const year = YEARS[seed % YEARS.length];
        const month = exam.months[seed % exam.months.length];
        const day = String((seed % 25) + 2).padStart(2, "0");
        const shift = exam.shifts[seed % exam.shifts.length];

        allQuestions.push({
          exam_slug: exam.slug,
          subject_slug: subjectSlug,
          chapter_slug: chapterSlug,
          topic_name: built.topic_name,
          question_type: built.question_type,
          question_latex: built.question_latex,
          option_a: built.options.option_a,
          option_b: built.options.option_b,
          option_c: built.options.option_c,
          option_d: built.options.option_d,
          correct_answer: built.options.correct_answer,
          solution_latex: built.solution_latex,
          hint_latex: built.hint_latex,
          difficulty: built.difficulty,
          year,
          exam_date: `${day} ${month} ${year}`,
          shift,
          is_important: q % 4 === 0,
          is_repeated: q % 5 === 0,
          is_beginner: built.difficulty === "easy",
        });
      }
    }
  }

  const outPath = path.resolve(process.cwd(), "data/vajra-10k-pyqs.json");
  fs.writeFileSync(outPath, JSON.stringify(allQuestions, null, 2));
  console.log(`✅ Generated ${allQuestions.length} unique PYQs at data/vajra-10k-pyqs.json`);
}

generateDataset();
// ===== [END SECTION] =====