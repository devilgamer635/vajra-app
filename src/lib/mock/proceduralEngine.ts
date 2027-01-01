// ===== [SECTION: LIB / mock_procedural_engine] =====
import type {
  MockDifficulty,
  MockOptionItem,
  MockQuestionItem,
  MockQuestionType,
} from "@/types/mock.types";

export interface ProceduralParams {
  subjectSlug: string;
  subjectName: string;
  chapterNames: string[];
  count: number;
  difficulty: "all" | MockDifficulty;
  preferNumerical?: boolean;
  excludeStems?: Set<string>;
}

interface GeneratedDraft {
  chapter_name: string;
  question_type: MockQuestionType;
  question_latex: string;
  options: MockOptionItem[];
  correct_answer: MockQuestionItem["correct_answer"];
  solution_latex: string;
  hint_latex: string;
  difficulty: MockDifficulty;
}

type DraftFactory = (preferredDifficulty: "all" | MockDifficulty) => GeneratedDraft;

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: readonly T[]): T {
  return arr[randInt(0, arr.length - 1)];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function buildMcq(
  correct: string,
  distractors: string[]
): { options: MockOptionItem[]; correct_answer: { value: string } } {
  const seen = new Set<string>([correct]);
  const pool: string[] = [correct];
  for (const d of distractors) {
    const clean = String(d).trim();
    if (clean && !seen.has(clean)) {
      seen.add(clean);
      pool.push(clean);
    }
    if (pool.length === 4) break;
  }
  let bump = 1;
  while (pool.length < 4) {
    const fallback = `${correct} (${bump})`;
    if (!seen.has(fallback)) {
      seen.add(fallback);
      pool.push(fallback);
    }
    bump++;
  }
  const keys = ["A", "B", "C", "D"];
  const shuffled = shuffle(pool);
  const options: MockOptionItem[] = shuffled.map((text, idx) => ({
    key: keys[idx],
    text,
  }));
  const correctKey = options.find((o) => o.text === correct)?.key ?? "A";
  return { options, correct_answer: { value: correctKey } };
}

function numericMcq(
  ans: number,
  alts: number[],
  unit = ""
): { options: MockOptionItem[]; correct_answer: { value: string } } {
  const fmt = (v: number) => (unit ? `${v} ${unit}` : `${v}`);
  const uniqueAlts: string[] = [];
  const used = new Set<number>([ans]);
  for (const a of alts) {
    if (!used.has(a) && Number.isFinite(a)) {
      used.add(a);
      uniqueAlts.push(fmt(a));
    }
  }
  let delta = Math.max(1, Math.round(Math.abs(ans) * 0.2));
  let guard = 0;
  while (uniqueAlts.length < 3 && guard < 20) {
    const candidate = ans + (guard % 2 === 0 ? delta : -delta);
    if (!used.has(candidate) && candidate >= (ans >= 0 ? 0 : -10000)) {
      used.add(candidate);
      uniqueAlts.push(fmt(candidate));
    }
    delta += Math.max(1, Math.floor(delta * 0.4));
    guard++;
  }
  return buildMcq(fmt(ans), uniqueAlts);
}

function pickDiff(
  preferred: "all" | MockDifficulty,
  base: MockDifficulty
): MockDifficulty {
  return preferred === "all" ? base : preferred;
}

const PHYSICS_FACTORIES: DraftFactory[] = [
  (d) => {
    const u = randInt(2, 14);
    const a = pick([2, 4, 6]);
    const t = randInt(2, 8);
    const s = u * t + (a / 2) * t * t;
    const mcq = numericMcq(s, [u * t + a * t * t, u * t, (a / 2) * t * t, s + u + a], "m");
    return {
      chapter_name: "Kinematics",
      question_type: "mcq",
      ...mcq,
      question_latex: `A particle starts with an initial velocity of $${u}\\text{ m/s}$ and moves with a uniform acceleration of $${a}\\text{ m/s}^2$. What is its displacement after $${t}\\text{ s}$?`,
      solution_latex: `Using $s = ut + \\frac{1}{2}at^2$: $s = (${u})(${t}) + \\frac{1}{2}(${a})(${t})^2 = ${u * t} + ${(a / 2) * t * t} = ${s}\\text{ m}$.`,
      hint_latex: "Apply the second equation of motion for constant acceleration.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const k = randInt(1, 5);
    const u = 20 * k;
    const H = 5 * k * k;
    const mcq = numericMcq(H, [10 * k * k, 20 * k * k, 4 * k * k, 5 * k * k + 10], "m");
    return {
      chapter_name: "Kinematics",
      question_type: "mcq",
      ...mcq,
      question_latex: `A projectile is launched from level ground with speed $${u}\\text{ m/s}$ at an angle of $30^\\circ$ to the horizontal. Taking $g = 10\\text{ m/s}^2$, find the maximum height reached.`,
      solution_latex: `$H = \\frac{u^2 \\sin^2 30^\\circ}{2g} = \\frac{${u}^2 \\times (1/4)}{20} = \\frac{${u * u}}{80} = ${H}\\text{ m}$.`,
      hint_latex: "Use the vertical velocity component $u_y = u\\sin\\theta$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const k = randInt(2, 9);
    const u = 10 * k;
    const R = 10 * k * k;
    const mcq = numericMcq(R, [5 * k * k, 20 * k * k, 10 * k, R + 20], "m");
    return {
      chapter_name: "Kinematics",
      question_type: "mcq",
      ...mcq,
      question_latex: `A ball is thrown at $45^\\circ$ with the horizontal at a speed of $${u}\\text{ m/s}$. Taking $g = 10\\text{ m/s}^2$, what is its horizontal range?`,
      solution_latex: `$R = \\frac{u^2 \\sin 2\\theta}{g} = \\frac{${u}^2 \\sin 90^\\circ}{10} = \\frac{${u * u}}{10} = ${R}\\text{ m}$.`,
      hint_latex: "Maximum horizontal range occurs at $\\theta = 45^\\circ$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const m = pick([2, 4, 5, 6, 8, 10]);
    const mu = pick([0.1, 0.2, 0.3, 0.4, 0.5]);
    const a = randInt(2, 8);
    const fk = Math.round(mu * m * 10);
    const F = fk + m * a;
    const mcq = numericMcq(a, [a + 1, Math.max(1, a - 1), Math.round(F / m), a + 2], "m/s^2");
    return {
      chapter_name: "Laws of Motion",
      question_type: "mcq",
      ...mcq,
      question_latex: `A block of mass $${m}\\text{ kg}$ rests on a horizontal floor with coefficient of kinetic friction $\\mu_k = ${mu}$. A horizontal force of $${F}\\text{ N}$ acts on it. Taking $g = 10\\text{ m/s}^2$, find its acceleration.`,
      solution_latex: `Kinetic friction $f_k = \\mu_k mg = ${mu} \\times ${m} \\times 10 = ${fk}\\text{ N}$. Net force $= ${F} - ${fk} = ${F - fk}\\text{ N}$. Hence $a = \\frac{${F - fk}}{${m}} = ${a}\\text{ m/s}^2$.`,
      hint_latex: "Subtract kinetic friction $\\mu_k mg$ from the applied force first.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const m = 2 * randInt(1, 6);
    const v = randInt(3, 15);
    const K = (m / 2) * v * v;
    const mcq = numericMcq(K, [m * v * v, m * v, Math.round(K / 2), K + m * v], "J");
    return {
      chapter_name: "Work, Energy and Power",
      question_type: "mcq",
      ...mcq,
      question_latex: `Calculate the kinetic energy of a body of mass $${m}\\text{ kg}$ moving with a speed of $${v}\\text{ m/s}$.`,
      solution_latex: `$K = \\frac{1}{2}mv^2 = \\frac{1}{2}(${m})(${v}^2) = ${K}\\text{ J}$.`,
      hint_latex: "Use the standard translational kinetic energy formula.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const t = pick([2, 4, 5, 10]);
    const m = t * randInt(4, 15);
    const h = randInt(5, 25);
    const P = (m / t) * 10 * h;
    const mcq = numericMcq(P, [m * 10 * h, Math.round(P / 2), P * 2, P + 100], "W");
    return {
      chapter_name: "Work, Energy and Power",
      question_type: "mcq",
      ...mcq,
      question_latex: `A motor lifts a $${m}\\text{ kg}$ load vertically through $${h}\\text{ m}$ in $${t}\\text{ s}$ at constant speed. Taking $g = 10\\text{ m/s}^2$, what average power is delivered?`,
      solution_latex: `$P = \\frac{mgh}{t} = \\frac{${m} \\times 10 \\times ${h}}{${t}} = ${P}\\text{ W}$.`,
      hint_latex: "Divide the gain in gravitational potential energy by time taken.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const m = 2 * randInt(1, 6);
    const r = randInt(1, 4);
    const alpha = randInt(2, 6);
    const I = (m / 2) * r * r;
    const tau = I * alpha;
    const mcq = numericMcq(tau, [m * r * r * alpha, (m / 2) * r * alpha, I + alpha, tau + m], "N m");
    return {
      chapter_name: "Rotational Motion",
      question_type: "mcq",
      ...mcq,
      question_latex: `A uniform solid disc of mass $${m}\\text{ kg}$ and radius $${r}\\text{ m}$ rotates about its central axis perpendicular to its plane with angular acceleration $${alpha}\\text{ rad/s}^2$. Find the net torque acting on it.`,
      solution_latex: `Moment of inertia of a solid disc: $I = \\frac{1}{2}mr^2 = \\frac{1}{2}(${m})(${r}^2) = ${I}\\text{ kg}\\cdot\\text{m}^2$. Torque $\\tau = I\\alpha = ${I} \\times ${alpha} = ${tau}\\text{ N}\\cdot\\text{m}$.`,
      hint_latex: "Recall $I = \\frac{1}{2}mR^2$ for a uniform solid disc.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const n = randInt(1, 4);
    const wFinal = randInt(5, 20);
    const wSurface = wFinal * (n + 1) * (n + 1);
    const mcq = numericMcq(
      wFinal,
      [Math.round(wSurface / (n + 1)), Math.round(wSurface / n), wFinal * 2, wFinal + 5],
      "N"
    );
    return {
      chapter_name: "Gravitation",
      question_type: "mcq",
      ...mcq,
      question_latex: `An object weighs $${wSurface}\\text{ N}$ on the surface of the Earth (radius $R$). What will be its weight at an altitude $h = ${n === 1 ? "R" : `${n}R`}$ above the Earth's surface?`,
      solution_latex: `$W' = \\frac{W}{(1 + h/R)^2} = \\frac{${wSurface}}{(1 + ${n})^2} = \\frac{${wSurface}}{${(n + 1) * (n + 1)}} = ${wFinal}\\text{ N}$.`,
      hint_latex: "Gravitational acceleration follows the inverse-square law from Earth's center.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const Q = randInt(4, 18) * 50;
    const W = randInt(1, Math.floor(Q / 50) - 1) * 50;
    const dU = Q - W;
    const mcq = numericMcq(dU, [Q + W, W - Q, dU + 50, Math.abs(dU - 100)], "J");
    return {
      chapter_name: "Thermodynamics",
      question_type: "mcq",
      ...mcq,
      question_latex: `An ideal gas absorbs $${Q}\\text{ J}$ of heat and performs $${W}\\text{ J}$ of work on its surroundings. What is the change in its internal energy $\\Delta U$?`,
      solution_latex: `By the first law of thermodynamics, $\\Delta U = Q - W = ${Q} - ${W} = ${dU}\\text{ J}$.`,
      hint_latex: "Use $\\Delta U = Q - W$ in the physics sign convention.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const e = pick([20, 25, 40, 50, 60, 75]);
    const th = randInt(4, 10) * 100;
    const tc = Math.round(th * (1 - e / 100));
    const mcq = numericMcq(e, [100 - e, e + 10, Math.max(5, e - 10), Math.round((tc / th) * 100)], "%");
    return {
      chapter_name: "Thermodynamics",
      question_type: "mcq",
      ...mcq,
      question_latex: `A reversible Carnot engine operates between a hot reservoir at $${th}\\text{ K}$ and a cold reservoir at $${tc}\\text{ K}$. What is its thermal efficiency?`,
      solution_latex: `$\\eta = \\left(1 - \\frac{T_C}{T_H}\\right) \\times 100\\% = \\left(1 - \\frac{${tc}}{${th}}\\right) \\times 100\\% = ${e}\\%$.`,
      hint_latex: "Temperatures are already given in Kelvin; compute $1 - T_C/T_H$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const m = randInt(1, 5);
    const w = randInt(2, 9);
    const k = m * w * w;
    const A = randInt(2, 10);
    const vmax = A * w;
    const mcq = numericMcq(vmax, [A * k, A * w * w, Math.round(vmax / 2), vmax + A], "cm/s");
    return {
      chapter_name: "Oscillations and Waves",
      question_type: "mcq",
      ...mcq,
      question_latex: `A block of mass $${m}\\text{ kg}$ attached to a spring of force constant $k = ${k}\\text{ N/m}$ executes SHM with amplitude $${A}\\text{ cm}$. What is its maximum speed?`,
      solution_latex: `$\\omega = \\sqrt{\\frac{k}{m}} = \\sqrt{\\frac{${k}}{${m}}} = ${w}\\text{ rad/s}$. Maximum speed $v_{\\max} = A\\omega = ${A} \\times ${w} = ${vmax}\\text{ cm/s}$.`,
      hint_latex: "Compute angular frequency $\\omega = \\sqrt{k/m}$ first.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const pairs: [number, number, number][] = [
      [6, 3, 2], [12, 4, 3], [12, 6, 4], [20, 5, 4], [15, 10, 6],
      [12, 12, 6], [18, 9, 6], [24, 8, 6], [20, 20, 10], [30, 15, 10], [24, 12, 8],
    ];
    const [b1, b2, beq] = pick(pairs);
    const s = randInt(1, 3);
    const c1 = b1 * s;
    const c2 = b2 * s;
    const ceq = beq * s;
    const mcq = numericMcq(ceq, [c1 + c2, Math.abs(c1 - c2), ceq + s, ceq * 2], "uF");
    return {
      chapter_name: "Electrostatics",
      question_type: "mcq",
      ...mcq,
      question_latex: `Two capacitors of capacitances $${c1}\\,\\mu\\text{F}$ and $${c2}\\,\\mu\\text{F}$ are connected in series. What is their equivalent capacitance?`,
      solution_latex: `$C_{\\text{eq}} = \\frac{C_1 C_2}{C_1 + C_2} = \\frac{${c1} \\times ${c2}}{${c1 + c2}} = ${ceq}\\,\\mu\\text{F}$.`,
      hint_latex: "For capacitors in series, reciprocals add: $1/C_{\\text{eq}} = 1/C_1 + 1/C_2$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const I = randInt(1, 6);
    const R = randInt(2, 12);
    const V = I * R;
    const P = I * I * R;
    const mcq = numericMcq(P, [V * R, I * R, Math.round(P / 2), P + V], "W");
    return {
      chapter_name: "Current Electricity",
      question_type: "mcq",
      ...mcq,
      question_latex: `A resistor of resistance $${R}\\,\\Omega$ is connected across a DC supply of $${V}\\text{ V}$. What is the electrical power dissipated in the resistor?`,
      solution_latex: `$P = \\frac{V^2}{R} = \\frac{${V}^2}{${R}} = ${P}\\text{ W}$ (equivalently $I = ${I}\\text{ A}$, $P = VI$).`,
      hint_latex: "Apply $P = V^2 / R$ or find current using Ohm's law first.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const q = randInt(1, 5);
    const v = randInt(2, 9);
    const B = randInt(1, 4);
    const F = 100 * q * v * B;
    const mcq = numericMcq(F, [10 * q * v * B, 1000 * q * v * B, F + 200, Math.round(F / 2)], "mN");
    return {
      chapter_name: "Moving Charges and Magnetism",
      question_type: "mcq",
      ...mcq,
      question_latex: `A charge of $${q}\\,\\mu\\text{C}$ enters a uniform magnetic field of $${B}\\text{ T}$ perpendicularly at speed $${v} \\times 10^5\\text{ m/s}$. Find the magnitude of the magnetic force on it.`,
      solution_latex: `$F = qvB\\sin 90^\\circ = (${q} \\times 10^{-6})(${v} \\times 10^5)(${B}) = ${q * v * B} \\times 10^{-1}\\text{ N} = ${F}\\text{ mN}$.`,
      hint_latex: "Convert $\\mu\\text{C}$ to $\\text{C}$ and express the final force in millinewtons ($1\\text{ N} = 1000\\text{ mN}$).",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const m = randInt(1, 5);
    const N = 100 * m;
    const k = randInt(2, 9);
    const emf = 2 * m * k;
    const phi = (0.01 * k).toFixed(2);
    const mcq = numericMcq(emf, [m * k, 4 * m * k, Math.round(emf / 2), emf + k], "V");
    return {
      chapter_name: "Electromagnetic Induction",
      question_type: "mcq",
      ...mcq,
      question_latex: `The magnetic flux linked with a coil of $${N}$ turns changes uniformly by $${phi}\\text{ Wb}$ in $0.5\\text{ s}$. What is the magnitude of the induced EMF?`,
      solution_latex: `$|\\mathcal{E}| = N\\left|\\frac{\\Delta\\Phi}{\\Delta t}\\right| = ${N} \\times \\frac{${phi}}{0.5} = ${emf}\\text{ V}$.`,
      hint_latex: "Use Faraday's law: $|\\mathcal{E}| = N|\\Delta\\Phi/\\Delta t|$.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const cases: [number, number, number][] = [
      [10, 15, 30], [10, 20, 20], [10, 30, 15],
      [12, 18, 36], [15, 20, 60], [15, 30, 30], [20, 30, 60],
    ];
    const [bf, bu, bv] = pick(cases);
    const s = randInt(1, 2);
    const f = bf * s;
    const u = bu * s;
    const v = bv * s;
    const mcq = numericMcq(v, [u, Math.round(v / 2), u + f, v + f], "cm");
    return {
      chapter_name: "Ray Optics",
      question_type: "mcq",
      ...mcq,
      question_latex: `An object is placed $${u}\\text{ cm}$ in front of a concave mirror of focal length $${f}\\text{ cm}$. At what distance in front of the mirror is the real image formed?`,
      solution_latex: `Using $\\frac{1}{f} = \\frac{1}{v} + \\frac{1}{u}$ with $f = -${f}\\text{ cm}$, $u = -${u}\\text{ cm}$: $\\frac{1}{v} = -\\frac{1}{${f}} + \\frac{1}{${u}} = -\\frac{1}{${v}}$, so the image forms at $${v}\\text{ cm}$ in front of the mirror.`,
      hint_latex: "Apply the mirror formula using the Cartesian sign convention.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const phi = randInt(2, 5);
    const v0 = randInt(1, 7);
    const E = phi + v0;
    const mcq = numericMcq(v0, [E + phi, E, phi, v0 + 2], "V");
    return {
      chapter_name: "Modern Physics",
      question_type: "mcq",
      ...mcq,
      question_latex: `Monochromatic radiation of photon energy $${E}\\text{ eV}$ illuminates a metal surface whose work function is $${phi}\\text{ eV}$. What is the stopping potential?`,
      solution_latex: `$eV_0 = E - \\phi = ${E} - ${phi} = ${v0}\\text{ eV}$, therefore $V_0 = ${v0}\\text{ V}$.`,
      hint_latex: "Apply Einstein's photoelectric equation: $K_{\\max} = eV_0 = h\\nu - \\phi$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const n = randInt(3, 8);
    const lines = (n * (n - 1)) / 2;
    const mcq = numericMcq(lines, [n * (n - 1), n - 1, lines + n, n * n], "");
    return {
      chapter_name: "Atoms and Nuclei",
      question_type: "mcq",
      ...mcq,
      question_latex: `A large sample of hydrogen atoms is excited to the $n = ${n}$ energy level. What is the maximum number of distinct spectral lines emitted as they return to the ground state?`,
      solution_latex: `Number of distinct transitions $= \\frac{n(n - 1)}{2} = \\frac{${n} \\times ${n - 1}}{2} = ${lines}$.`,
      hint_latex: "Every pair of energy levels up to $n$ corresponds to one emission line.",
      difficulty: pickDiff(d, "easy"),
    };
  },
];

const CHEMISTRY_FACTORIES: DraftFactory[] = [
  (d) => {
    const solutes = [
      { name: "NaOH", M: 40 },
      { name: "H_2SO_4", M: 98 },
      { name: "CaCO_3", M: 100 },
      { name: "\\text{urea (NH}_2\\text{CONH}_2\\text{)}", M: 60 },
      { name: "\\text{glucose (C}_6\\text{H}_{12}\\text{O}_6\\text{)}", M: 180 },
    ];
    const sol = pick(solutes);
    const moles = randInt(1, 5);
    const vol = pick([0.5, 1]);
    const mass = moles * sol.M;
    const molarity = Math.round(moles / vol);
    const mcq = numericMcq(molarity, [moles, molarity + 1, molarity + 2, Math.max(1, molarity - 1)], "M");
    return {
      chapter_name: "Mole Concept",
      question_type: "mcq",
      ...mcq,
      question_latex: `$${mass}\\text{ g}$ of $${sol.name}$ (molar mass $${sol.M}\\text{ g/mol}$) is dissolved in water to make $${vol}\\text{ L}$ of solution. What is the molarity of the solution?`,
      solution_latex: `Moles $= \\frac{${mass}}{${sol.M}} = ${moles}\\text{ mol}$. Molarity $= \\frac{${moles}}{${vol}} = ${molarity}\\text{ M}$.`,
      hint_latex: "Molarity equals moles of solute divided by volume of solution in litres.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const n = randInt(2, 6);
    const l = randInt(0, n - 1);
    const radial = n - l - 1;
    const subshellLabels = ["s", "p", "d", "f", "g", "h"];
    const label = `${n}${subshellLabels[l]}`;
    const mcq = numericMcq(radial, [l, n - 1, n - l, radial + 2]);
    return {
      chapter_name: "Atomic Structure",
      question_type: "mcq",
      ...mcq,
      question_latex: `How many radial (spherical) nodes are present in a $${label}$ orbital?`,
      solution_latex: `For $${label}$, $n = ${n}$ and $l = ${l}$. Radial nodes $= n - l - 1 = ${n} - ${l} - 1 = ${radial}$.`,
      hint_latex: "Radial nodes are given by $n - l - 1$, while angular nodes equal $l$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const n = randInt(2, 6);
    const total = 2 * n * n;
    const mcq = numericMcq(total, [n * n, 2 * n, total + 4, Math.max(2, total - 8)]);
    return {
      chapter_name: "Atomic Structure",
      question_type: "mcq",
      ...mcq,
      question_latex: `What is the maximum number of electrons that can be accommodated in the principal shell $n = ${n}$?`,
      solution_latex: `Maximum electrons in shell $n$ $= 2n^2 = 2(${n}^2) = ${total}$.`,
      hint_latex: "Each orbital holds at most 2 electrons and shell $n$ has $n^2$ orbitals.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const p1 = randInt(1, 5);
    let p2 = randInt(2, 6);
    if (p2 === p1) p2 = p1 + 1;
    const k = randInt(2, 6);
    const v1 = p2 * k;
    const v2 = p1 * k;
    const mcq = numericMcq(v2, [v1, Math.round((v1 * p2) / p1), v2 + k, Math.max(1, v2 - 2)], "L");
    return {
      chapter_name: "States of Matter",
      question_type: "mcq",
      ...mcq,
      question_latex: `At constant temperature, $${v1}\\text{ L}$ of an ideal gas at $${p1}\\text{ atm}$ is compressed/expanded to $${p2}\\text{ atm}$. What is its final volume?`,
      solution_latex: `By Boyle's law ($P_1V_1 = P_2V_2$), $V_2 = \\frac{${p1} \\times ${v1}}{${p2}} = ${v2}\\text{ L}$.`,
      hint_latex: "At constant $T$ and $n$, pressure and volume are inversely proportional.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const T = pick([300, 400, 500]);
    const dS = pick([-200, -100, 100, 200]);
    const dH = randInt(-20, -4) * 10;
    const tdS_kJ = (T * dS) / 1000;
    const dG = dH - tdS_kJ;
    const mcq = numericMcq(dG, [dH + tdS_kJ, -dG, dG + 40, dG - 20], "kJ/mol");
    return {
      chapter_name: "Thermodynamics",
      question_type: "mcq",
      ...mcq,
      question_latex: `For a chemical reaction at $${T}\\text{ K}$, $\\Delta H = ${dH}\\text{ kJ/mol}$ and $\\Delta S = ${dS}\\text{ J/(mol}\\cdot\\text{K)}$. Calculate $\\Delta G$.`,
      solution_latex: `$\\Delta G = \\Delta H - T\\Delta S = ${dH} - (${T})(${dS / 1000}) = ${dH} - (${tdS_kJ}) = ${dG}\\text{ kJ/mol}$.`,
      hint_latex: "Convert $\\Delta S$ from $\\text{J}$ to $\\text{kJ}$ before substituting into $\\Delta G = \\Delta H - T\\Delta S$.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const rxns = [
      { eq: "\\text{N}_2(g) + 3\\text{H}_2(g) \\rightleftharpoons 2\\text{NH}_3(g)", dn: -2 },
      { eq: "2\\text{SO}_2(g) + \\text{O}_2(g) \\rightleftharpoons 2\\text{SO}_3(g)", dn: -1 },
      { eq: "\\text{PCl}_5(g) \\rightleftharpoons \\text{PCl}_3(g) + \\text{Cl}_2(g)", dn: 1 },
      { eq: "\\text{H}_2(g) + \\text{I}_2(g) \\rightleftharpoons 2\\text{HI}(g)", dn: 0 },
      { eq: "2\\text{NH}_3(g) \\rightleftharpoons \\text{N}_2(g) + 3\\text{H}_2(g)", dn: 2 },
      { eq: "\\text{CaCO}_3(s) \\rightleftharpoons \\text{CaO}(s) + \\text{CO}_2(g)", dn: 1 },
    ];
    const r = pick(rxns);
    const mcq = numericMcq(r.dn, [-r.dn || 2, r.dn + 1, r.dn - 1, r.dn + 3]);
    return {
      chapter_name: "Chemical Equilibrium",
      question_type: "mcq",
      ...mcq,
      question_latex: `For the equilibrium $${r.eq}$, what is the value of $\\Delta n_g$ in the relation $K_p = K_c(RT)^{\\Delta n_g}$?`,
      solution_latex: `$\\Delta n_g = (\\text{moles of gaseous products}) - (\\text{moles of gaseous reactants}) = ${r.dn}$. (Solids are excluded.)`,
      hint_latex: "Count only gaseous stoichiometric coefficients on each side.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const isBase = Math.random() < 0.5;
    const p = randInt(1, 5);
    const ans = isBase ? 14 - p : p;
    const mcq = numericMcq(ans, [isBase ? p : 14 - p, ans + 1, Math.max(0, ans - 1), 7]);
    return {
      chapter_name: "Ionic Equilibrium",
      question_type: "mcq",
      ...mcq,
      question_latex: isBase
        ? `What is the pH of a strong base aqueous solution with $[\\text{OH}^-] = 10^{-${p}}\\text{ M}$ at $298\\text{ K}$?`
        : `What is the pH of a strong acid aqueous solution with $[\\text{H}^+] = 10^{-${p}}\\text{ M}$ at $298\\text{ K}$?`,
      solution_latex: isBase
        ? `$\\text{pOH} = -\\log(10^{-${p}}) = ${p}$, so $\\text{pH} = 14 - ${p} = ${ans}$.`
        : `$\\text{pH} = -\\log[\\text{H}^+] = -\\log(10^{-${p}}) = ${ans}$.`,
      hint_latex: isBase ? "At 298 K, $\\text{pH} + \\text{pOH} = 14$." : "Use $\\text{pH} = -\\log_{10}[\\text{H}^+]$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const items = [
      { cmp: "\\text{KMnO}_4", el: "Mn", ox: 7 },
      { cmp: "\\text{K}_2\\text{Cr}_2\\text{O}_7", el: "Cr", ox: 6 },
      { cmp: "\\text{H}_2\\text{SO}_4", el: "S", ox: 6 },
      { cmp: "\\text{HNO}_3", el: "N", ox: 5 },
      { cmp: "\\text{H}_3\\text{PO}_4", el: "P", ox: 5 },
      { cmp: "\\text{NaClO}_4", el: "Cl", ox: 7 },
      { cmp: "\\text{K}_2\\text{MnO}_4", el: "Mn", ox: 6 },
      { cmp: "\\text{HClO}_3", el: "Cl", ox: 5 },
      { cmp: "\\text{Fe}_2\\text{O}_3", el: "Fe", ox: 3 },
    ];
    const item = pick(items);
    const mcq = buildMcq(`+${item.ox}`, [
      `+${item.ox - 1}`,
      `+${Math.max(1, item.ox - 2)}`,
      `+${item.ox + 1}`,
      `-${item.ox}`,
    ]);
    return {
      chapter_name: "Redox Reactions",
      question_type: "mcq",
      ...mcq,
      question_latex: `What is the oxidation state of $\\text{${item.el}}$ in $${item.cmp}$?`,
      solution_latex: `Balancing the sum of oxidation states to zero with $\\text{O} = -2$, $\\text{H}/\\text{alkali metal} = +1$ gives $\\text{${item.el}} = +${item.ox}$.`,
      hint_latex: "Set the sum of all oxidation numbers in the neutral compound equal to 0.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const n = randInt(1, 5);
    const k = randInt(2, 10);
    const a0 = k * Math.pow(2, n);
    const tHalf = pick([5, 10, 15, 20, 30]);
    const totalT = n * tHalf;
    const mcq = numericMcq(k, [k * 2, Math.round(a0 / 2), Math.max(1, k - 1), a0 - k * n], "g");
    return {
      chapter_name: "Chemical Kinetics",
      question_type: "mcq",
      ...mcq,
      question_latex: `A first-order reaction has a half-life of $${tHalf}\\text{ min}$. Starting with $${a0}\\text{ g}$ of reactant, how much remains unreacted after $${totalT}\\text{ min}$?`,
      solution_latex: `Number of half-lives $n = \\frac{${totalT}}{${tHalf}} = ${n}$. Remaining mass $= \\frac{${a0}}{2^{${n}}} = ${k}\\text{ g}$.`,
      hint_latex: "After $n$ half-lives, a fraction $1/2^n$ of the initial reactant remains.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const ions = [
      { sym: "\\text{Ag}^+", name: "Ag", n: 1 },
      { sym: "\\text{Cu}^{2+}", name: "Cu", n: 2 },
      { sym: "\\text{Zn}^{2+}", name: "Zn", n: 2 },
      { sym: "\\text{Al}^{3+}", name: "Al", n: 3 },
    ];
    const ion = pick(ions);
    const k = randInt(1, 6);
    const Q = k * ion.n;
    const mcq = numericMcq(k, [Q, k * 2, Math.max(1, k - 1), Q + 1], "mol");
    return {
      chapter_name: "Electrochemistry",
      question_type: "mcq",
      ...mcq,
      question_latex: `How many moles of metallic $${ion.name}$ are deposited at the cathode when $${Q}\\text{ F}$ of charge is passed through molten/aqueous $${ion.sym}$? (Assume 100% current efficiency.)`,
      solution_latex: `Reduction of 1 mol of $${ion.sym}$ requires $${ion.n}\\text{ F}$. Moles deposited $= \\frac{${Q}}{${ion.n}} = ${k}\\text{ mol}$.`,
      hint_latex: "Divide the total Faradays passed by the charge number $n$ of the ion.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const complexes = [
      { f: "[\\text{Fe(CN)}_6]^{4-}", Z: 26, x: 2, cn: 6 },
      { f: "[\\text{Fe(CN)}_6]^{3-}", Z: 26, x: 3, cn: 6 },
      { f: "[\\text{Co(NH}_3)_6]^{3+}", Z: 27, x: 3, cn: 6 },
      { f: "[\\text{Ni(CO)}_4]", Z: 28, x: 0, cn: 4 },
      { f: "[\\text{Cu(NH}_3)_4]^{2+}", Z: 29, x: 2, cn: 4 },
      { f: "[\\text{Cr(CO)}_6]", Z: 24, x: 0, cn: 6 },
      { f: "[\\text{Fe(CO)}_5]", Z: 26, x: 0, cn: 5 },
    ];
    const c = pick(complexes);
    const ean = c.Z - c.x + 2 * c.cn;
    const mcq = numericMcq(ean, [ean - 2, ean + 2, ean - 1, ean + 1]);
    return {
      chapter_name: "Coordination Compounds",
      question_type: "mcq",
      ...mcq,
      question_latex: `Calculate the Effective Atomic Number (EAN) of the central metal atom/ion (atomic number $Z = ${c.Z}$) in $${c.f}$.`,
      solution_latex: `$\\text{EAN} = Z - (\\text{oxidation state}) + 2(\\text{CN}) = ${c.Z} - ${c.x} + 2(${c.cn}) = ${ean}$.`,
      hint_latex: "Each monodentate ligand donates one pair (2 electrons) to the metal.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const c = randInt(4, 12);
    const dbe = randInt(0, Math.min(5, c - 1));
    const h = 2 * (c + 1 - dbe);
    const mcq = numericMcq(dbe, [dbe + 1, Math.max(0, dbe - 1), dbe + 2, c - dbe]);
    return {
      chapter_name: "General Organic Chemistry",
      question_type: "mcq",
      ...mcq,
      question_latex: `What is the Degree of Unsaturation (Index of Hydrogen Deficiency / DBE) for a hydrocarbon with molecular formula $\\text{C}_{${c}}\\text{H}_{${h}}$?`,
      solution_latex: `$\\text{DBE} = C + 1 - \\frac{H}{2} = ${c} + 1 - \\frac{${h}}{2} = ${dbe}$.`,
      hint_latex: "Use the saturated alkane reference $\\text{C}_n\\text{H}_{2n+2}$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const shapes = [
      { mol: "\\text{CH}_4", shape: "Tetrahedral" },
      { mol: "\\text{BF}_3", shape: "Trigonal planar" },
      { mol: "\\text{PCl}_5", shape: "Trigonal bipyramidal" },
      { mol: "\\text{SF}_6", shape: "Octahedral" },
      { mol: "\\text{NH}_3", shape: "Trigonal pyramidal" },
      { mol: "\\text{XeF}_4", shape: "Square planar" },
      { mol: "\\text{XeF}_2", shape: "Linear" },
      { mol: "\\text{SF}_4", shape: "See-saw" },
    ];
    const target = pick(shapes);
    const others = shapes.filter((s) => s.shape !== target.shape).map((s) => s.shape);
    const mcq = buildMcq(target.shape, shuffle(others).slice(0, 3));
    return {
      chapter_name: "Chemical Bonding",
      question_type: "mcq",
      ...mcq,
      question_latex: `According to VSEPR theory, what is the molecular geometry of $${target.mol}$?`,
      solution_latex: `Counting bonding pairs and lone pairs around the central atom gives the molecular shape: **${target.shape}**.`,
      hint_latex: "Determine the steric number (bond pairs + lone pairs) around the central atom.",
      difficulty: pickDiff(d, "easy"),
    };
  },
];

const MATHS_FACTORIES: DraftFactory[] = [

  // === EXPANDED VERIFIED VECTOR ALGEBRA FACTORIES (VIRTUS_ENGINE_V2) ===
  (d) => {
    const a1 = randInt(-4, 5) || 2;
    const a2 = randInt(-4, 5) || -3;
    const a3 = randInt(-3, 4) || 1;
    const b1 = randInt(-4, 5) || 3;
    const b2 = randInt(-4, 5) || 2;
    const b3 = randInt(-3, 4) || -2;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const dot = a1 * b1 + a2 * b2 + a3 * b3;
    const fmtVec = (x: number, y: number, z: number) =>
      `${x}\\hat{i} ${y >= 0 ? "+" : "-"} ${Math.abs(y)}\\hat{j} ${z >= 0 ? "+" : "-"} ${Math.abs(z)}\\hat{k}`;
    const mcq = numericMcq(dot, [dot + 2, dot - 2, Math.abs(dot) + 4, a1 * b1 - a2 * b2 + a3 * b3]);
    return {
      chapter_name: "Vector Algebra",
      question_type: "mcq",
      ...mcq,
      question_latex: `If $\\vec{a} = ${fmtVec(a1, a2, a3)}$ and $\\vec{b} = ${fmtVec(b1, b2, b3)}$, find the scalar (dot) product $\\vec{a} \\cdot \\vec{b}$.`,
      solution_latex: `$\\vec{a} \\cdot \\vec{b} = (${a1})(${b1}) + (${a2})(${b2}) + (${a3})(${b3}) = ${a1 * b1} + (${a2 * b2}) + (${a3 * b3}) = ${dot}$.`,
      hint_latex: "Multiply corresponding $\\hat{i}, \\hat{j}, \\hat{k}$ components and sum them.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const lam = randInt(2, 9);
    const a1 = randInt(1, 5);
    const b2 = randInt(1, 5);
    const a3 = randInt(1, 4);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const c = a1 * lam + a3 * a3;
    // vec a = a1 i + (-b2) j + a3 k, vec b = lam i + x j + a3 k -> perpendicular if a1*lam - b2*x + a3^2 = 0
    // Choose x first so c is exact integer:
    const xAns = randInt(1, 8);
    const kTerm = b2 * xAns - a1 * lam;
    const mcq = numericMcq(xAns, [xAns + 1, xAns - 1, -xAns, xAns + 2]);
    return {
      chapter_name: "Vector Algebra",
      question_type: "mcq",
      ...mcq,
      question_latex: `For what value of $\\lambda$ are the vectors $\\vec{u} = ${a1}\\hat{i} - ${b2}\\hat{j} + ${kTerm >= 0 ? kTerm : `(${kTerm})`}\\hat{k}$ and $\\vec{v} = ${lam}\\hat{i} + \\lambda\\hat{j} + \\hat{k}$ mutually perpendicular?`,
      solution_latex: `Perpendicular vectors satisfy $\\vec{u} \\cdot \\vec{v} = 0 \\Rightarrow (${a1})(${lam}) - ${b2}\\lambda + (${kTerm})(1) = 0 \\Rightarrow ${b2}\\lambda = ${a1 * lam + kTerm} \\Rightarrow \\lambda = ${xAns}$.`,
      hint_latex: "Set the dot product $\\vec{u} \\cdot \\vec{v} = 0$ and solve for $\\lambda$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const magA = randInt(2, 8);
    const magB = randInt(2, 8);
    const cosVal = pick([
      { label: "60^\\circ", twoCos: 1 },
      { label: "120^\\circ", twoCos: -1 },
      { label: "90^\\circ", twoCos: 0 },
    ]);
    const sqSum = magA * magA + magB * magB + magA * magB * cosVal.twoCos;
    const mcq = numericMcq(sqSum, [
      magA * magA + magB * magB,
      magA * magA + magB * magB - magA * magB * cosVal.twoCos,
      (magA + magB) * (magA + magB),
      sqSum + magA,
    ]);
    return {
      chapter_name: "Vector Algebra",
      question_type: "mcq",
      ...mcq,
      question_latex: `Two vectors $\\vec{a}$ and $\\vec{b}$ have magnitudes $|\\vec{a}| = ${magA}$ and $|\\vec{b}| = ${magB}$ with an angle of ${cosVal.label}$ between them. Find the value of $|\\vec{a} + \\vec{b}|^2$.`,
      solution_latex: `$|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 + 2|\\vec{a}||\\vec{b}|\\cos(${cosVal.label}) = ${magA * magA} + ${magB * magB} + (${magA * magB * cosVal.twoCos}) = ${sqSum}$.`,
      hint_latex: "Expand $|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 + 2\\vec{a}\\cdot\\vec{b}$.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const triples = [
      [1, 2, 2, 3],
      [2, 3, 6, 7],
      [1, 4, 8, 9],
      [2, 6, 9, 11],
      [3, 4, 12, 13],
    ];
    const [b1, b2, b3, magB] = pick(triples);
    const k = randInt(1, 5);
    const a1 = k * b1 + randInt(0, 2);
    const a2 = k * b2 - randInt(0, 2);
    const a3 = k * b3;
    const dot = a1 * b1 + a2 * b2 + a3 * b3;
    // Choose a1,a2,a3 cleanly so dot is exact multiple of magB
    const projAns = randInt(2, 9);
    const targetDot = projAns * magB;
    const p2 = randInt(1, 4);
    const p3 = randInt(1, 3);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const rem = targetDot - p2 * b2 - p3 * b3;
    // Adjust using b1 = 1 or scale cleanly: use [1,2,2,3] or [1,4,8,9] so b1=1 always gives integer p1!
    const [ub1, ub2, ub3, umag] = pick([[1, 2, 2, 3], [1, 4, 8, 9]]);
    const exactDot = projAns * umag;
    const p1 = exactDot - p2 * ub2 - p3 * ub3;
    const mcq = numericMcq(projAns, [projAns + 1, projAns - 1, projAns * umag, projAns + 2]);
    return {
      chapter_name: "Vector Algebra",
      question_type: "mcq",
      ...mcq,
      question_latex: `Find the scalar projection of $\\vec{a} = ${p1}\\hat{i} + ${p2}\\hat{j} + ${p3}\\hat{k}$ on $\\vec{b} = ${ub1}\\hat{i} + ${ub2}\\hat{j} + ${ub3}\\hat{k}$.`,
      solution_latex: `$|\\vec{b}| = \\sqrt{${ub1}^2 + ${ub2}^2 + ${ub3}^2} = ${umag}$. Dot product $\\vec{a} \\cdot \\vec{b} = ${p1}(${ub1}) + ${p2}(${ub2}) + ${p3}(${ub3}) = ${exactDot}$. Scalar projection $= \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|} = \\frac{${exactDot}}{${umag}} = ${projAns}$.`,
      hint_latex: "Scalar projection of $\\vec{a}$ on $\\vec{b}$ is $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const a = randInt(2, 7);
    const b = randInt(2, 7);
    // Cross product of (a i + 0 j + 0 k) and (c i + b j + 0 k) -> magnitude = a*b, parallelogram area = a*b
    const c = randInt(-4, 5);
    const area = a * b;
    const mcq = numericMcq(area, [Math.round(area / 2), area * 2, area + a, Math.abs(a * c) + b], "sq. units");
    return {
      chapter_name: "Vector Algebra",
      question_type: "mcq",
      ...mcq,
      question_latex: `Find the area of the parallelogram whose adjacent sides are represented by $\\vec{a} = ${a}\\hat{i}$ and $\\vec{b} = ${c}\\hat{i} + ${b}\\hat{j}$.`,
      solution_latex: `$\\vec{a} \\times \\vec{b} = (${a}\\hat{i}) \\times (${c}\\hat{i} + ${b}\\hat{j}) = ${area}\\hat{k}$. Therefore, Area $= |\\vec{a} \\times \\vec{b}| = ${area}\\text{ sq. units}$.`,
      hint_latex: "Area of a parallelogram with adjacent sides $\\vec{a}, \\vec{b}$ is $|\\vec{a} \\times \\vec{b}|$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const p = randInt(2, 6);
    const q = randInt(2, 6);
    const r = randInt(1, 5);
    // Triangle with vertices O(0,0,0), A(2p, 0, 0), B(r, 2q, 0) -> Area = 1/2 * |OA x OB| = 2*p*q
    const area = 2 * p * q;
    const mcq = numericMcq(area, [4 * p * q, p * q, area + p, area + q], "sq. units");
    return {
      chapter_name: "Vector Algebra",
      question_type: "mcq",
      ...mcq,
      question_latex: `Find the area of $\\triangle OAB$ where $\\overrightarrow{OA} = ${2 * p}\\hat{i}$ and $\\overrightarrow{OB} = ${r}\\hat{i} + ${2 * q}\\hat{j}$.`,
      solution_latex: `$\\overrightarrow{OA} \\times \\overrightarrow{OB} = ${4 * p * q}\\hat{k}$. Area of triangle $= \\frac{1}{2}|\\overrightarrow{OA} \\times \\overrightarrow{OB}| = \\frac{1}{2}(${4 * p * q}) = ${area}\\text{ sq. units}$.`,
      hint_latex: "Use $\\text{Area} = \\frac{1}{2}|\\overrightarrow{OA} \\times \\overrightarrow{OB}|$.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const a = randInt(2, 6);
    const b = randInt(2, 6);
    const c = randInt(2, 5);
    const d1 = randInt(-3, 4);
    const d2 = randInt(-3, 4);
    // Scalar triple product [a i, d1 i + b j, d2 i + c k] = det [[a,0,0],[d1,b,0],[d2,0,c]] = a*b*c
    const vol = a * b * c;
    const mcq = numericMcq(vol, [vol + a, Math.max(1, vol - b), 2 * vol, a * b + c], "cubic units");
    return {
      chapter_name: "Vector Algebra",
      question_type: "mcq",
      ...mcq,
      question_latex: `Find the volume of the parallelepiped whose coterminous edges are $\\vec{a} = ${a}\\hat{i}$, $\\vec{b} = ${d1}\\hat{i} + ${b}\\hat{j}$, and $\\vec{c} = ${d2}\\hat{i} + ${c}\\hat{k}$.`,
      solution_latex: `Volume $= |[\\vec{a}\\,\\vec{b}\\,\\vec{c}]| = \\left|\\begin{vmatrix} ${a} & 0 & 0 \\\\ ${d1} & ${b} & 0 \\\\ ${d2} & 0 & ${c} \\end{vmatrix}\\right| = ${a} \\times ${b} \\times ${c} = ${vol}\\text{ cubic units}$.`,
      hint_latex: "Volume of a parallelepiped is $|\\vec{a} \\cdot (\\vec{b} \\times \\vec{c})|$.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    // Lagrange's identity: |a x b|^2 + (a.b)^2 = |a|^2 |b|^2
    const magA = randInt(3, 8);
    const magB = randInt(3, 7);
    const dotVal = randInt(2, magA * magB - 2);
    const crossSq = magA * magA * magB * magB - dotVal * dotVal;
    const mcq = numericMcq(crossSq, [
      magA * magA * magB * magB + dotVal * dotVal,
      magA * magB - dotVal,
      crossSq + 2 * dotVal,
      Math.max(1, crossSq - magA * magB),
    ]);
    return {
      chapter_name: "Vector Algebra",
      question_type: "mcq",
      ...mcq,
      question_latex: `If $|\\vec{a}| = ${magA}$, $|\\vec{b}| = ${magB}$, and $\\vec{a} \\cdot \\vec{b} = ${dotVal}$, find the value of $|\\vec{a} \\times \\vec{b}|^2$.`,
      solution_latex: `By Lagrange's identity, $|\\vec{a} \\times \\vec{b}|^2 = |\\vec{a}|^2|\\vec{b}|^2 - (\\vec{a}\\cdot\\vec{b})^2 = (${magA}^2)(${magB}^2) - ${dotVal}^2 = ${magA * magA * magB * magB} - ${dotVal * dotVal} = ${crossSq}$.`,
      hint_latex: "Use $|\\vec{a} \\times \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2$.",
      difficulty: pickDiff(d, "hard"),
    };
  },
  (d) => {
    // Coplanarity of vectors: [a, b, c] = 0
    const p = randInt(2, 6);
    const q = randInt(2, 5);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const lamAns = p + q;
    // u = i + j + k, v = p i + q j + lam k? Better: det [[1, 1, 1], [1, 2, 3], [p, q, lam]] = 0
    // Expand: 1*(2*lam - 3*q) - 1*(lam - 3*p) + 1*(q - 2*p) = lam + p - 2*q = 0 => lam = 2*q - p
    const qVal = randInt(4, 9);
    const pVal = randInt(1, qVal);
    const ans = 2 * qVal - pVal;
    const mcq = numericMcq(ans, [ans + 1, ans - 1, pVal + qVal, 2 * pVal - qVal]);
    return {
      chapter_name: "Vector Algebra",
      question_type: "mcq",
      ...mcq,
      question_latex: `If the vectors $\\hat{i} + \\hat{j} + \\hat{k}$, $\\hat{i} + 2\\hat{j} + 3\\hat{k}$, and ${pVal}\\hat{i} + ${qVal}\\hat{j} + \\lambda\\hat{k}$ are coplanar, find the value of $\\lambda$.`,
      solution_latex: `For coplanarity, $\\begin{vmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ ${pVal} & ${qVal} & \\lambda \\end{vmatrix} = 0 \\Rightarrow (2\\lambda - ${3 * qVal}) - (\\lambda - ${3 * pVal}) + (${qVal} - ${2 * pVal}) = 0 \\Rightarrow \\lambda = 2(${qVal}) - ${pVal} = ${ans}$.`,
      hint_latex: "Three vectors are coplanar if and only if their scalar triple product (determinant) equals zero.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    // Angle between (a + b) and (a - b) or |a - b|^2 given |a|, |b|, |a + b|
    const magA = randInt(3, 8);
    const magB = randInt(3, 8);
    const sumMag = randInt(Math.abs(magA - magB) + 1, magA + magB - 1);
    const diffSq = 2 * (magA * magA + magB * magB) - sumMag * sumMag;
    const mcq = numericMcq(diffSq, [
      magA * magA + magB * magB - sumMag * sumMag,
      diffSq + 4,
      Math.max(1, diffSq - 4),
      2 * (magA * magA + magB * magB),
    ]);
    return {
      chapter_name: "Vector Algebra",
      question_type: "mcq",
      ...mcq,
      question_latex: `If $|\\vec{a}| = ${magA}$, $|\\vec{b}| = ${magB}$, and $|\\vec{a} + \\vec{b}| = ${sumMag}$, find the value of $|\\vec{a} - \\vec{b}|^2$.`,
      solution_latex: `Using the parallelogram law $|\\vec{a} + \\vec{b}|^2 + |\\vec{a} - \\vec{b}|^2 = 2(|\\vec{a}|^2 + |\\vec{b}|^2)$: $|\\vec{a} - \\vec{b}|^2 = 2(${magA * magA} + ${magB * magB}) - ${sumMag * sumMag} = ${diffSq}$.`,
      hint_latex: "Apply the vector parallelogram identity $|\\vec{a}+\\vec{b}|^2 + |\\vec{a}-\\vec{b}|^2 = 2(|\\vec{a}|^2 + |\\vec{b}|^2)$.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    // Unit vector magnitude / squared norm of linear combination when a, b are perpendicular unit vectors
    const m = randInt(2, 6);
    const n = randInt(2, 6);
    const sq = m * m + n * n;
    const mcq = numericMcq(sq, [m + n, (m + n) * (m + n), Math.abs(m * m - n * n), sq + 2 * m * n]);
    return {
      chapter_name: "Vector Algebra",
      question_type: "mcq",
      ...mcq,
      question_latex: `If $\\hat{a}$ and $\\hat{b}$ are two mutually perpendicular unit vectors, find $| ${m}\\hat{a} - ${n}\\hat{b} |^2$.`,
      solution_latex: `Since $|\\hat{a}| = |\\hat{b}| = 1$ and $\\hat{a}\\cdot\\hat{b} = 0$, $|${m}\\hat{a} - ${n}\\hat{b}|^2 = ${m}^2(1) + ${n}^2(1) - 0 = ${m * m} + ${n * n} = ${sq}$.`,
      hint_latex: "Expand the squared norm and substitute $\\hat{a} \\cdot \\hat{b} = 0$.",
      difficulty: pickDiff(d, "easy"),
    };
  },

  (d) => {
    const b = randInt(4, 12);
    const c = randInt(1, Math.floor((b * b) / 4));
    const ans = b * b - 2 * c;
    const mcq = numericMcq(ans, [b * b + 2 * c, b * b - c, b - 2 * c, ans + 4]);
    return {
      chapter_name: "Quadratic Equations",
      question_type: "mcq",
      ...mcq,
      question_latex: `If $\\alpha$ and $\\beta$ are the roots of $x^2 - ${b}x + ${c} = 0$, find the value of $\\alpha^2 + \\beta^2$.`,
      solution_latex: `$\\alpha + \\beta = ${b}$ and $\\alpha\\beta = ${c}$. Thus $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = ${b * b} - ${2 * c} = ${ans}$.`,
      hint_latex: "Rewrite $\\alpha^2 + \\beta^2$ using Vieta's formulas.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const a = randInt(1, 5);
    const b = randInt(2, 10);
    const c = randInt(-6, 6);
    const D = b * b - 4 * a * c;
    const mcq = numericMcq(D, [b * b + 4 * a * c, b * b - 2 * a * c, D + 4 * a, D - 8]);
    const cStr = c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`;
    return {
      chapter_name: "Quadratic Equations",
      question_type: "mcq",
      ...mcq,
      question_latex: `Find the discriminant $D$ of the quadratic equation $${a === 1 ? "" : a}x^2 + ${b}x ${cStr} = 0$.`,
      solution_latex: `$D = b^2 - 4ac = (${b})^2 - 4(${a})(${c}) = ${b * b} - (${4 * a * c}) = ${D}$.`,
      hint_latex: "Compute $b^2 - 4ac$ carefully with the sign of $c$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const a = randInt(-5, 15);
    const diff = randInt(2, 9);
    const n = randInt(8, 22);
    const tn = a + (n - 1) * diff;
    const mcq = numericMcq(tn, [a + n * diff, a + (n - 2) * diff, tn + diff, tn - 3]);
    return {
      chapter_name: "Sequences and Series",
      question_type: "mcq",
      ...mcq,
      question_latex: `What is the $${n}\\text{th}$ term of an arithmetic progression with first term $a = ${a}$ and common difference $d = ${diff}$?`,
      solution_latex: `$T_n = a + (n - 1)d = ${a} + (${n - 1})(${diff}) = ${tn}$.`,
      hint_latex: "Apply the general term formula of an AP.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const a = randInt(1, 10);
    const diff = randInt(2, 7);
    const n = pick([8, 10, 12, 14, 16, 20]);
    const S = (n / 2) * (2 * a + (n - 1) * diff);
    const mcq = numericMcq(S, [n * (a + (n - 1) * diff), S + n, S - diff * n, (n / 2) * (a + (n - 1) * diff)]);
    return {
      chapter_name: "Sequences and Series",
      question_type: "mcq",
      ...mcq,
      question_latex: `Find the sum of the first $${n}$ terms of the AP whose first term is $${a}$ and common difference is $${diff}$.`,
      solution_latex: `$S_n = \\frac{n}{2}[2a + (n - 1)d] = ${n / 2}[${2 * a} + ${n - 1}(${diff})] = ${S}$.`,
      hint_latex: "Use $S_n = \\frac{n}{2}[2a + (n - 1)d]$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const a = randInt(-6, 9);
    const b = randInt(-5, 8);
    const c = randInt(-5, 8);
    const e = randInt(-6, 9);
    const det = a * e - b * c;
    const mcq = numericMcq(det, [a * e + b * c, b * c - a * e, det + 2, det - 4]);
    return {
      chapter_name: "Matrices and Determinants",
      question_type: "mcq",
      ...mcq,
      question_latex: `Evaluate the determinant $\\begin{vmatrix} ${a} & ${b} \\\\ ${c} & ${e} \\end{vmatrix}$.`,
      solution_latex: `$\\det = (${a})(${e}) - (${b})(${c}) = ${a * e} - (${b * c}) = ${det}$.`,
      hint_latex: "For a $2 \\times 2$ matrix, subtract the off-diagonal product from the main diagonal product.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const n = randInt(5, 10);
    const r = randInt(2, 4);
    const fact = (x: number): number => (x <= 1 ? 1 : x * fact(x - 1));
    const ans = Math.round(fact(n) / (fact(r) * fact(n - r)));
    const perm = Math.round(fact(n) / fact(n - r));
    const mcq = numericMcq(ans, [perm, ans + n, Math.max(1, ans - r), Math.round(ans / 2) || ans + 5]);
    return {
      chapter_name: "Permutations and Combinations",
      question_type: "mcq",
      ...mcq,
      question_latex: `In how many ways can a committee of $${r}$ students be selected from a group of $${n}$ students?`,
      solution_latex: `$\\binom{${n}}{${r}} = \\frac{${n}!}{${r}!(${n - r})!} = ${ans}$.`,
      hint_latex: "Order does not matter for a selection, so use combinations $^nC_r$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const n = randInt(4, 7);
    const k = randInt(2, 3);
    const a = randInt(2, 3);
    const fact = (x: number): number => (x <= 1 ? 1 : x * fact(x - 1));
    const nck = Math.round(fact(n) / (fact(k) * fact(n - k)));
    const ans = nck * Math.pow(a, k);
    const mcq = numericMcq(ans, [nck, Math.pow(a, k), ans + nck, ans * a]);
    return {
      chapter_name: "Binomial Theorem",
      question_type: "mcq",
      ...mcq,
      question_latex: `Find the coefficient of $x^{${k}}$ in the expansion of $(1 + ${a}x)^{${n}}$.`,
      solution_latex: `General term $T_{r+1} = \\binom{${n}}{r}(${a}x)^r$. Setting $r = ${k}$ gives $\\binom{${n}}{${k}} \\cdot ${a}^{${k}} = ${nck} \\times ${Math.pow(a, k)} = ${ans}$.`,
      hint_latex: "Remember to raise the numerical factor inside the bracket to the power $k$.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const triples: [number, number, number][] = [
      [3, 4, 5], [6, 8, 10], [5, 12, 13],
    ];
    const [A, B, denom] = pick(triples);
    const dist = randInt(2, 9);
    const c1 = randInt(1, 10);
    const c2 = c1 + denom * dist;
    const mcq = numericMcq(dist, [dist * 2, denom * dist, dist + 2, Math.max(1, dist - 1)]);
    return {
      chapter_name: "Straight Lines",
      question_type: "mcq",
      ...mcq,
      question_latex: `What is the perpendicular distance between the parallel lines $${A}x + ${B}y + ${c1} = 0$ and $${A}x + ${B}y + ${c2} = 0$?`,
      solution_latex: `$d = \\frac{|c_2 - c_1|}{\\sqrt{A^2 + B^2}} = \\frac{|${c2} - ${c1}|}{\\sqrt{${A}^2 + ${B}^2}} = \\frac{${denom * dist}}{${denom}} = ${dist}$.`,
      hint_latex: "Use the parallel lines distance formula with matching coefficients of $x$ and $y$.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const h = randInt(-4, 4);
    const k = randInt(-4, 4);
    const r = randInt(2, 9);
    const gTerm = -2 * h;
    const fTerm = -2 * k;
    const cVal = h * h + k * k - r * r;
    const gx = gTerm === 0 ? "" : gTerm > 0 ? `+ ${gTerm}x` : `- ${Math.abs(gTerm)}x`;
    const fy = fTerm === 0 ? "" : fTerm > 0 ? `+ ${fTerm}y` : `- ${Math.abs(fTerm)}y`;
    const cStr = cVal === 0 ? "" : cVal > 0 ? `+ ${cVal}` : `- ${Math.abs(cVal)}`;
    const mcq = numericMcq(r, [r * r, r + 2, Math.max(1, r - 1), r + 3]);
    return {
      chapter_name: "Circles",
      question_type: "mcq",
      ...mcq,
      question_latex: `Find the radius of the circle $x^2 + y^2 ${gx} ${fy} ${cStr} = 0$.`,
      solution_latex: `Completing the square gives $(x - (${h}))^2 + (y - (${k}))^2 = ${r * r}$, so the radius is $r = ${r}$.`,
      hint_latex: "Use $r = \\sqrt{g^2 + f^2 - c}$ from the general circle equation.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const a = randInt(2, 8);
    const cubic = Math.random() < 0.5;
    const ans = cubic ? 3 * a * a : 2 * a;
    const mcq = numericMcq(ans, [a * a, a, ans + a, Math.max(1, ans - 2)]);
    return {
      chapter_name: "Limits and Continuity",
      question_type: "mcq",
      ...mcq,
      question_latex: cubic
        ? `Evaluate $\\lim_{x \\to ${a}} \\frac{x^3 - ${a * a * a}}{x - ${a}}$.`
        : `Evaluate $\\lim_{x \\to ${a}} \\frac{x^2 - ${a * a}}{x - ${a}}$.`,
      solution_latex: cubic
        ? `Factoring $(x - ${a})(x^2 + ${a}x + ${a * a})$ or using $na^{n-1}$ gives $3(${a})^2 = ${ans}$.`
        : `Factoring $(x - ${a})(x + ${a})$ gives $\\lim_{x \\to ${a}}(x + ${a}) = ${ans}$.`,
      hint_latex: "Use $\\lim_{x \\to a} \\frac{x^n - a^n}{x - a} = n a^{n-1}$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const a = randInt(1, 3);
    const b = randInt(1, 5);
    const c = randInt(-4, 6);
    const x0 = randInt(1, 3);
    const ans = 3 * a * x0 * x0 + 2 * b * x0 + c;
    const cStr = c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`;
    const mcq = numericMcq(ans, [ans + 2, ans - 3, a * x0 * x0 * x0 + b * x0 * x0, 6 * a * x0 + 2 * b]);
    return {
      chapter_name: "Differentiation",
      question_type: "mcq",
      ...mcq,
      question_latex: `If $f(x) = ${a === 1 ? "" : a}x^3 + ${b}x^2 ${cStr}x + 7$, what is $f'(${x0})$?`,
      solution_latex: `$f'(x) = ${3 * a}x^2 + ${2 * b}x ${c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`}$. Substituting $x = ${x0}$ yields $${ans}$.`,
      hint_latex: "Differentiate term by term using the power rule before substituting $x$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const a = pick([3, 6, 9]);
    const c = pick([2, 4, 6, 8]);
    const b = randInt(1, 4);
    const ans = (a / 3) * b * b * b + (c / 2) * b * b;
    const mcq = numericMcq(ans, [a * b * b + c * b, ans + b * b, Math.max(1, ans - c), ans * 2]);
    return {
      chapter_name: "Definite Integration",
      question_type: "mcq",
      ...mcq,
      question_latex: `Evaluate the definite integral $\\int_0^{${b}} (${a}x^2 + ${c}x)\\,dx$.`,
      solution_latex: `$\\left[${a / 3}x^3 + ${c / 2}x^2\\right]_0^{${b}} = ${a / 3}(${b}^3) + ${c / 2}(${b}^2) = ${ans}$.`,
      hint_latex: "Find the antiderivative using $\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const x1 = randInt(-4, 5);
    const y1 = randInt(-4, 5);
    const z1 = randInt(-4, 5);
    const x2 = randInt(-4, 5);
    const y2 = randInt(-4, 5);
    const z2 = randInt(-4, 5);
    const dot = x1 * x2 + y1 * y2 + z1 * z2;
    const mcq = numericMcq(dot, [dot + 2, dot - 3, -dot || 4, dot + 5]);
    return {
      chapter_name: "Vector Algebra",
      question_type: "mcq",
      ...mcq,
      question_latex: `Find the dot product $\\vec{a} \\cdot \\vec{b}$ for $\\vec{a} = (${x1},\\, ${y1},\\, ${z1})$ and $\\vec{b} = (${x2},\\, ${y2},\\, ${z2})$.`,
      solution_latex: `$\\vec{a} \\cdot \\vec{b} = (${x1})(${x2}) + (${y1})(${y2}) + (${z1})(${z2}) = ${dot}$.`,
      hint_latex: "Multiply corresponding components and sum the three products.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const targetSum = randInt(4, 10);
    const fav = 6 - Math.abs(7 - targetSum);
    const g = gcd(fav, 36);
    const ansStr = `${fav / g}/${36 / g}`;
    const distractors = [
      `${fav + 1}/${36}`,
      `${Math.max(1, fav - 1)}/${36}`,
      `1/${Math.max(2, Math.round(36 / (fav + 1)))}`,
      `${Math.min(11, fav + 2)}/36`,
    ];
    const mcq = buildMcq(ansStr, distractors);
    return {
      chapter_name: "Probability",
      question_type: "mcq",
      ...mcq,
      question_latex: `Two fair six-sided dice are rolled simultaneously. What is the probability that the sum of the numbers shown is $${targetSum}$?`,
      solution_latex: `Total outcomes $= 36$. Favourable pairs summing to $${targetSum}$ $= ${fav}$. Probability $= \\frac{${fav}}{36} = \\frac{${fav / g}}{${36 / g}}$.`,
      hint_latex: "Count all ordered pairs $(i, j)$ with $1 \\le i, j \\le 6$ that sum to the target.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const pyth: [number, number, number][] = [
      [3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [7, 24, 25],
    ];
    const [a, b, r] = pick(pyth);
    const sa = Math.random() < 0.5 ? a : -a;
    const sb = Math.random() < 0.5 ? b : -b;
    const zStr = `${sa} ${sb >= 0 ? "+" : "-"} ${Math.abs(sb)}i`;
    const mcq = numericMcq(r, [a + b, r * r, Math.abs(a - b), r + 2]);
    return {
      chapter_name: "Complex Numbers",
      question_type: "mcq",
      ...mcq,
      question_latex: `What is the modulus $|z|$ of the complex number $z = ${zStr}$?`,
      solution_latex: `$|z| = \\sqrt{(${sa})^2 + (${sb})^2} = \\sqrt{${a * a + b * b}} = ${r}$.`,
      hint_latex: "For $z = x + iy$, $|z| = \\sqrt{x^2 + y^2}$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const b = pick([2, 3, 5]);
    const c = pick([2, 3, 5, 10]);
    const k = randInt(2, 5);
    const m = randInt(1, 4);
    const ans = k + m;
    const mcq = numericMcq(ans, [k * m, ans + 1, Math.max(1, ans - 1), ans + 2]);
    return {
      chapter_name: "Logarithms",
      question_type: "mcq",
      ...mcq,
      question_latex: `Evaluate $\\log_{${b}}(${Math.pow(b, k)}) + \\log_{${c}}(${Math.pow(c, m)})$.`,
      solution_latex: `$\\log_{${b}}(${b}^{${k}}) + \\log_{${c}}(${c}^{${m}}) = ${k} + ${m} = ${ans}$.`,
      hint_latex: "Rewrite each argument as a power of the logarithm's base.",
      difficulty: pickDiff(d, "easy"),
    };
  },
];

const APTITUDE_FACTORIES: DraftFactory[] = [
  (d) => {
    const a = randInt(2, 12);
    const diff = randInt(3, 9);
    const seq = [a, a + diff, a + 2 * diff, a + 3 * diff];
    const ans = a + 4 * diff;
    const mcq = numericMcq(ans, [ans + diff, ans - 1, ans + 2, seq[3] + 2 * diff]);
    return {
      chapter_name: "Logical Reasoning",
      question_type: "mcq",
      ...mcq,
      question_latex: `Find the next number in the series: $${seq.join(",\\; ")},\\; ?$`,
      solution_latex: `Each consecutive term increases by $${diff}$. Thus the next term is $${seq[3]} + ${diff} = ${ans}$.`,
      hint_latex: "Check the difference between adjacent terms.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const pairs: [number, number, number][] = [
      [6, 3, 2], [12, 4, 3], [12, 6, 4], [15, 10, 6], [20, 5, 4], [24, 8, 6], [30, 15, 10],
    ];
    const [a, b, ans] = pick(pairs);
    const mcq = numericMcq(ans, [Math.round((a + b) / 2), a - b, ans + 1, ans + 2], "days");
    return {
      chapter_name: "Quantitative Aptitude",
      question_type: "mcq",
      ...mcq,
      question_latex: `A can complete a task in $${a}$ days and B can complete it in $${b}$ days. Working together, in how many days will they finish it?`,
      solution_latex: `Combined rate $= \\frac{1}{${a}} + \\frac{1}{${b}} = \\frac{1}{${ans}}$ work/day, so they finish in $${ans}$ days.`,
      hint_latex: "Add their individual one-day work rates and take the reciprocal.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const k = randInt(2, 15);
    const P = k * 100;
    const R = randInt(4, 14);
    const T = randInt(2, 5);
    const si = k * R * T;
    const mcq = numericMcq(si, [si + 100, si * 2, Math.round(si / 2), k * (R + T)]);
    return {
      chapter_name: "Quantitative Aptitude",
      question_type: "mcq",
      ...mcq,
      question_latex: `Find the simple interest (in Rs.) on Rs. $${P}$ at $${R}\\%$ per annum for $${T}$ years.`,
      solution_latex: `$\\text{SI} = \\frac{P \\times R \\times T}{100} = \\frac{${P} \\times ${R} \\times ${T}}{100} = ${si}$.`,
      hint_latex: "Apply $\\text{SI} = PRT/100$.",
      difficulty: pickDiff(d, "easy"),
    };
  },
  (d) => {
    const H = randInt(1, 11);
    const M = pick([0, 20, 40]);
    const raw = Math.abs(30 * H - 5.5 * M);
    const ans = Math.round(Math.min(raw, 360 - raw));
    const mStr = M === 0 ? "00" : String(M);
    const mcq = numericMcq(ans, [ans + 15, Math.abs(ans - 15), 360 - ans, ans + 30], "deg");
    return {
      chapter_name: "Logical Reasoning",
      question_type: "mcq",
      ...mcq,
      question_latex: `What is the smaller angle between the hour and minute hands of an analog clock at $${H}:${mStr}$?`,
      solution_latex: `$\\theta = |30H - 5.5M| = |30(${H}) - 5.5(${M})| = ${raw}^\\circ$. Smaller angle $= ${ans}^\\circ$.`,
      hint_latex: "Use $\\theta = |30H - 5.5M|$ and subtract from $360^\\circ$ if greater than $180^\\circ$.",
      difficulty: pickDiff(d, "medium"),
    };
  },
  (d) => {
    const bank = [
      { q: "Choose the synonym of **PRAGMATIC**:", ans: "Practical", alts: ["Idealistic", "Reckless", "Ambiguous"] },
      { q: "Choose the antonym of **VERBOSE**:", ans: "Concise", alts: ["Wordy", "Tedious", "Elaborate"] },
      { q: "Choose the synonym of **METICULOUS**:", ans: "Careful", alts: ["Hasty", "Careless", "Indifferent"] },
      { q: "Choose the antonym of **MITIGATE**:", ans: "Aggravate", alts: ["Alleviate", "Soften", "Lessen"] },
      { q: "Choose the synonym of **UBIQUITOUS**:", ans: "Omnipresent", alts: ["Scarce", "Hidden", "Occasional"] },
      { q: "Choose the meaning of the idiom **'once in a blue moon'**:", ans: "Very rarely", alts: ["Every month", "By accident", "Without warning"] },
      { q: "Choose the grammatically correct sentence:", ans: "Neither of the students was present.", alts: ["Neither of the students were present.", "Neither of the student was present.", "Neither of students have present."] },
    ];
    const item = pick(bank);
    const mcq = buildMcq(item.ans, item.alts);
    return {
      chapter_name: "English Proficiency",
      question_type: "mcq",
      ...mcq,
      question_latex: item.q,
      solution_latex: `The best choice is **${item.ans}**.`,
      hint_latex: "Read the core meaning or subject-verb agreement rule carefully.",
      difficulty: pickDiff(d, "easy"),
    };
  },
];

function getFactoriesForSubject(slug: string): DraftFactory[] {
  const s = slug.toLowerCase();
  if (s.includes("phys")) return PHYSICS_FACTORIES;
  if (s.includes("chem")) return CHEMISTRY_FACTORIES;
  if (s.includes("math")) return MATHS_FACTORIES;
  if (s.includes("english") || s.includes("apt") || s.includes("lr") || s.includes("reason")) {
    return APTITUDE_FACTORIES;
  }
  return [...PHYSICS_FACTORIES, ...CHEMISTRY_FACTORIES, ...MATHS_FACTORIES];
}

function normChap(s: string): string {
  return String(s || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const CHAPTER_ALIASES: Record<string, string[]> = {
  "vector algebra": ["vector", "vectors", "vector algebra", "3d geometry", "three dimensional geometry"],
  "matrices and determinants": ["matrix", "matrices", "determinant", "determinants"],
  "sequences and series": ["sequence", "sequences", "series", "progression", "progressions", "ap gp"],
  "quadratic equations": ["quadratic", "complex numbers and quadratic"],
  "permutations and combinations": ["permutation", "permutations", "combination", "combinations", "pnc"],
  "binomial theorem": ["binomial"],
  "straight lines": ["straight line", "straight lines", "pair of straight lines"],
  "circles": ["circle", "circles", "conic", "conic sections"],
  "limits and continuity": ["limit", "limits", "continuity", "differentiability"],
  "differentiation": ["differentiation", "derivative", "derivatives", "application of derivatives", "aod"],
  "definite integration": ["integration", "integral", "integrals", "definite", "indefinite", "area under curves"],
  "probability": ["probability", "statistics"],
  "complex numbers": ["complex"],
  "kinematics": ["kinematics", "motion in a straight line", "motion in a plane", "motion in 1d", "motion in 2d"],
  "laws of motion": ["laws of motion", "newtons laws", "nlm", "friction"],
  "work energy and power": ["work", "energy", "power", "collision", "center of mass"],
  "rotational motion": ["rotation", "rotational", "torque", "moment of inertia"],
  "gravitation": ["gravitation", "gravity"],
  "thermodynamics": ["thermodynamics", "thermal", "heat", "kinetic theory", "ktg"],
  "oscillations and waves": ["oscillation", "oscillations", "shm", "waves", "sound"],
  "electrostatics": ["electrostatics", "electric charges", "electric potential", "capacitance", "capacitor"],
  "current electricity": ["current electricity", "circuits", "kirchhoff", "resistors"],
  "moving charges and magnetism": ["magnetism", "moving charges", "magnetic"],
  "electromagnetic induction": ["emi", "electromagnetic induction", "alternating current", "ac"],
  "ray optics": ["optics", "ray optics", "wave optics"],
  "modern physics": ["modern physics", "dual nature", "photoelectric", "semiconductors"],
  "atoms and nuclei": ["atoms", "nuclei", "nuclear", "radioactivity"],
  "mole concept": ["mole", "some basic concepts of chemistry", "stoichiometry"],
  "atomic structure": ["atomic structure", "structure of atom"],
  "states of matter": ["states of matter", "gaseous state", "solutions"],
  "chemical equilibrium": ["chemical equilibrium", "equilibrium"],
  "ionic equilibrium": ["ionic equilibrium", "acids", "bases", "ph"],
  "redox reactions": ["redox"],
  "chemical kinetics": ["kinetics", "chemical kinetics"],
  "electrochemistry": ["electrochemistry"],
  "coordination compounds": ["coordination"],
  "general organic chemistry": ["organic", "goc", "hydrocarbons", "haloalkanes", "alcohols", "aldehydes", "amines"],
  "chemical bonding": ["bonding", "chemical bonding", "molecular structure"],
};

function factoryMatchesRequestedChapters(factoryChapter: string, requestedChapters: string[]): boolean {
  if (!requestedChapters || requestedChapters.length === 0) return true;
  const fNorm = normChap(factoryChapter);
  const fTokens = new Set(fNorm.split(" ").filter((t) => t.length > 2));
  const fAliases = CHAPTER_ALIASES[fNorm] || [fNorm];

  for (const req of requestedChapters) {
    const rNorm = normChap(req);
    if (!rNorm) continue;
    if (fNorm === rNorm || fNorm.includes(rNorm) || rNorm.includes(fNorm)) return true;
    for (const al of fAliases) {
      if (rNorm === al || rNorm.includes(al) || al.includes(rNorm)) return true;
    }
    const rTokens = rNorm.split(" ").filter((t) => t.length > 3);
    if (rTokens.length > 0 && rTokens.some((t) => fTokens.has(t))) return true;
  }
  return false;
}

export function generateProceduralQuestions(params: ProceduralParams): MockQuestionItem[] {
  const { subjectSlug, subjectName, chapterNames, count, difficulty, excludeStems } = params;
  if (count <= 0) return [];

  const allFactories = getFactoriesForSubject(subjectSlug);
  if (allFactories.length === 0) return [];

  // Probe each factory's authentic chapter_name and filter STRICTLY when chapters are requested
  const probed = allFactories.map((factory) => ({
    factory,
    chapterName: factory(difficulty).chapter_name,
  }));

  let selectedPool = probed;
  const hasChapterFilter = Array.isArray(chapterNames) && chapterNames.length > 0;
  if (hasChapterFilter) {
    const strictlyMatched = probed.filter((p) =>
      factoryMatchesRequestedChapters(p.chapterName, chapterNames)
    );
    // Only use strictly matched factories if any exist ? NEVER silently mislabel unrelated chapters!
    if (strictlyMatched.length > 0) {
      selectedPool = strictlyMatched;
    } else {
      // No procedural template exists for this rare chapter: return empty rather than leaking wrong chapters
      return [];
    }
  }

  const orderedPool = shuffle(selectedPool);
  const results: MockQuestionItem[] = [];
  const seenPrompts = new Set<string>(excludeStems ? Array.from(excludeStems) : []);
  const currentYear = new Date().getFullYear();

  const maxAttempts = Math.max(count * 35, 180);
  let attempts = 0;

  while (results.length < count && attempts < maxAttempts) {
    const item = orderedPool[attempts % orderedPool.length];
    attempts++;

    const draft = item.factory(difficulty);
    const normalized = draft.question_latex
      .toLowerCase()
      .replace(/\s+/g, " ")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

    // Strict uniqueness: NEVER allow duplicate stems in the same mock test
    if (seenPrompts.has(normalized)) {
      continue;
    }
    seenPrompts.add(normalized);

    // Keep the authentic chapter name (matching user's selected chapter label when matched)
    const displayChap = hasChapterFilter
      ? chapterNames.find((c) => factoryMatchesRequestedChapters(draft.chapter_name, [c])) ??
        draft.chapter_name
      : draft.chapter_name;

    results.push({
      id: `local_${subjectSlug}_${currentYear}_${results.length}_${Math.random()
        .toString(36)
        .slice(2, 8)}`,
      subject_slug: subjectSlug,
      subject_name: subjectName,
      chapter_name: displayChap,
      question_type: draft.question_type,
      question_latex: draft.question_latex,
      options: draft.options,
      correct_answer: draft.correct_answer,
      solution_latex: draft.solution_latex,
      hint_latex: draft.hint_latex,
      difficulty: draft.difficulty,
      year: currentYear,
      shift: "VAJRA Smart Engine",
    });
  }

  return results;
}
// ===== [END SECTION] =====
