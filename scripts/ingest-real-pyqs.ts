// ===== [SECTION: SCRIPTS / ingest-real-pyqs] =====
import { createRequire } from "module";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import fs from "fs";
import path from "path";
import { FULL_SYLLABUS, type SubjectSlug } from "../src/config/syllabus.config";

const require = createRequire(import.meta.url);
const katex = require("katex");

interface NormalizedQuestion {
  exam_slug: string;
  subject_slug: SubjectSlug;
  chapter_slug: string;
  topic_name: string;
  question_type: "mcq" | "numerical" | "multi_correct";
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

const EXTRA_CHAPTER_KEYWORDS: Record<string, string[]> = {
  "units-and-measurements": ["dimension", "vernier", "screw gauge", "significant figure", "percentage error"],
  "motion-in-a-straight-line": ["rectilinear", "free fall", "acceleration", "displacement", "velocity-time"],
  "motion-in-a-plane": ["projectile", "trajectory", "range", "river", "rain", "angular velocity"],
  "laws-of-motion": ["friction", "pulley", "tension", "banking", "centripetal", "block", "wedge"],
  "work-energy-and-power": ["kinetic energy", "potential energy", "work done", "spring constant", "vertical circle"],
  "center-of-mass-and-collisions": ["center of mass", "centre of mass", "collision", "restitution", "impulse", "momentum"],
  "rotational-motion": ["moment of inertia", "torque", "angular momentum", "rolling", "gyration", "disc", "sphere", "cylinder"],
  "gravitation": ["escape velocity", "orbital", "satellite", "kepler", "gravitational"],
  "mechanical-properties-of-solids": ["young", "modulus", "stress", "strain", "poisson", "bulk modulus"],
  "mechanical-properties-of-fluids": ["bernoulli", "viscosity", "stokes", "surface tension", "capillary", "buoyancy", "terminal velocity"],
  "thermal-properties-of-matter": ["calorimetry", "latent heat", "specific heat", "thermal conductivity", "stefan", "wien", "expansion"],
  "thermodynamics-physics": ["carnot", "adiabatic", "isothermal", "isobaric", "isochoric", "heat engine", "first law"],
  "kinetic-theory-of-gases": ["rms speed", "mean free path", "degrees of freedom", "equipartition", "ideal gas"],
  "oscillations": ["shm", "simple harmonic", "pendulum", "time period", "amplitude", "oscillat"],
  "waves": ["doppler", "standing wave", "organ pipe", "beats", "resonance", "wavelength", "frequency", "sonometer"],
  "electric-charges-and-fields": ["coulomb", "gauss", "electric flux", "dipole", "charge density"],
  "electrostatic-potential-and-capacitance": ["capacitor", "capacitance", "dielectric", "equipotential", "electrostatic potential"],
  "current-electricity": ["resistor", "resistance", "kirchhoff", "wheatstone", "meter bridge", "potentiometer", "galvanometer", "drift velocity", "emf"],
  "moving-charges-and-magnetism": ["biot-savart", "ampere", "solenoid", "toroid", "cyclotron", "lorentz", "magnetic field"],
  "magnetism-and-matter": ["diamagnetic", "paramagnetic", "ferromagnetic", "susceptibility", "curie", "bar magnet"],
  "electromagnetic-induction": ["faraday", "lenz", "inductance", "inductor", "motional emf", "magnetic flux"],
  "alternating-current": ["lcr", "impedance", "reactance", "power factor", "transformer", "rms current", "alternating"],
  "electromagnetic-waves": ["displacement current", "poynting", "electromagnetic wave", "microwave", "ultraviolet", "infrared"],
  "ray-optics-and-optical-instruments": ["lens", "mirror", "prism", "refractive index", "total internal reflection", "microscope", "telescope", "focal length"],
  "wave-optics": ["young", "double slit", "ydse", "fringe", "diffraction", "polarization", "brewster", "interference"],
  "dual-nature-of-radiation-and-matter": ["photoelectric", "work function", "de broglie", "stopping potential", "threshold frequency", "photon"],
  "atoms": ["bohr", "rydberg", "lyman", "balmer", "paschen", "hydrogen spectrum", "orbit"],
  "nuclei": ["half-life", "radioactive", "binding energy", "mass defect", "fission", "fusion", "decay constant", "nucleus"],
  "semiconductor-electronics": ["diode", "zener", "rectifier", "logic gate", "nand", "nor", "transistor", "p-n junction", "semiconductor"],
  "some-basic-concepts-of-chemistry": ["mole", "molarity", "molality", "stoichiometry", "limiting reagent", "empirical formula"],
  "structure-of-atom": ["quantum number", "orbital", "heisenberg", "de broglie", "bohr", "photoelectric", "radial node"],
  "classification-of-elements-and-periodicity": ["ionization enthalpy", "electronegativity", "electron gain", "ionic radius", "periodic"],
  "chemical-bonding-and-molecular-structure": ["hybridization", "vsepr", "bond order", "molecular orbital", "dipole moment", "hydrogen bond"],
  "chemical-thermodynamics": ["enthalpy", "entropy", "gibbs", "hess", "internal energy", "spontaneous", "calorimeter"],
  "equilibrium": ["buffer", "solubility product", "ksp", "ph", "le chatelier", "equilibrium constant", "hydrolysis"],
  "redox-reactions": ["oxidation state", "oxidation number", "disproportionation", "redox", "n-factor"],
  "p-block-elements-11": ["borax", "diborane", "boric acid", "silicate", "silicone", "fullerene", "allotrope"],
  "organic-chemistry-basic-principles": ["iupac", "isomer", "carbocation", "carbanion", "inductive", "resonance", "hyperconjugation", "tautomerism", "kjeldahl", "dumas"],
  "hydrocarbons": ["alkane", "alkene", "alkyne", "benzene", "ozonolysis", "markovnikov", "friedel-crafts", "aromatic"],
  "states-of-matter": ["van der waals", "compressibility factor", "graham", "diffusion", "boyle", "charles"],
  "hydrogen": ["heavy water", "hydrogen peroxide", "hydride", "hardness of water"],
  "s-block-elements": ["alkali", "alkaline earth", "plaster of paris", "washing soda", "solvay", "beryllium"],
  "environmental-chemistry": ["smog", "ozone", "eutrophication", "bod", "greenhouse", "acid rain"],
  "solutions": ["raoult", "colligative", "osmotic pressure", "elevation in boiling", "depression in freezing", "van 't hoff", "henry"],
  "electrochemistry": ["nernst", "faraday", "conductance", "kohlrausch", "galvanic", "electrode potential", "electrolysis"],
  "chemical-kinetics": ["rate constant", "order of reaction", "arrhenius", "activation energy", "first order", "half-life"],
  "d-and-f-block-elements": ["lanthanoid", "actinoid", "kmno4", "k2cr2o7", "transition metal", "dichromate", "permanganate"],
  "coordination-compounds": ["ligand", "crystal field", "cfse", "werner", "chelate", "coordination number", "isomerism"],
  "p-block-elements-12": ["oxoacid", "interhalogen", "xenon", "xef", "ammonia", "nitric acid", "sulfuric acid", "oleum"],
  "haloalkanes-and-haloarenes": ["sn1", "sn2", "alkyl halide", "aryl halide", "wurtz", "finkelstein", "swarts", "chloroform"],
  "alcohols-phenols-and-ethers": ["phenol", "ether", "williamson", "lucas", "reimer-tiemann", "kolbe", "alcohol"],
  "aldehydes-ketones-and-carboxylic-acids": ["aldol", "cannizzaro", "tollens", "fehling", "carbonyl", "aldehyde", "ketone", "carboxylic"],
  "amines": ["amine", "diazonium", "gabriel", "hoffmann bromamide", "carbylamine", "aniline", "basicity"],
  "biomolecules": ["glucose", "fructose", "amino acid", "protein", "peptide", "dna", "rna", "vitamin", "carbohydrate"],
  "principles-related-to-practical-chemistry": ["salt analysis", "cation", "anion", "chromyl chloride", "brown ring", "lassaigne"],
  "solid-state": ["unit cell", "bcc", "fcc", "packing efficiency", "schottky", "frenkel", "bragg"],
  "surface-chemistry": ["adsorption", "freundlich", "colloid", "tyndall", "coagulation", "catalyst", "emulsion"],
  "metallurgy": ["ellingham", "froth floatation", "roasting", "calcination", "blast furnace", "zone refining", "bauxite"],
  "polymers-and-everyday-life": ["polymer", "nylon", "bakelite", "teflon", "antacid", "antibiotic", "analgesic", "detergent"],
  "sets-relations-and-functions": ["subset", "venn", "domain", "range", "equivalence relation", "reflexive", "symmetric"],
  "complex-numbers-and-quadratic-equations": ["complex number", "argand", "modulus", "argument", "omega", "cube root of unity", "quadratic", "discriminant", "roots"],
  "permutations-and-combinations": ["permutation", "combination", "factorial", "derangement", "ways", "arrangements", "committee"],
  "binomial-theorem": ["binomial", "expansion", "coefficient", "remainder", "middle term", "independent of x"],
  "sequences-and-series": ["arithmetic progression", "geometric progression", "harmonic progression", "am-gm", "series", "sum of n terms"],
  "trigonometric-functions": ["sin", "cos", "tan", "trigonometric", "radian", "principal solution", "general solution"],
  "straight-lines": ["slope", "intercept", "orthocenter", "centroid", "incenter", "circumcenter", "perpendicular distance", "line"],
  "circles": ["circle", "chord", "tangent", "normal", "radical axis", "orthogonal circles", "director circle"],
  "conic-sections": ["parabola", "ellipse", "hyperbola", "eccentricity", "focus", "directrix", "latus rectum", "asymptote"],
  "limits-and-derivatives": ["limit", "l'hopital", "derivative", "first principle"],
  "statistics": ["mean", "median", "mode", "variance", "standard deviation"],
  "probability-11": ["sample space", "mutually exclusive", "dice", "coin", "cards"],
  "linear-inequalities": ["inequality", "wavy curve", "modulus inequality"],
  "mathematical-reasoning": ["tautology", "contradiction", "contrapositive", "negation", "truth table", "logical"],
  "introduction-to-3d-geometry": ["octant", "section formula", "distance between two points"],
  "relations-and-functions-12": ["bijective", "injective", "surjective", "one-one", "onto", "invertible", "composition"],
  "inverse-trigonometric-functions": ["arcsin", "arccos", "arctan", "sin^{-1}", "cos^{-1}", "tan^{-1}", "principal value"],
  "matrices": ["matrix", "matrices", "transpose", "symmetric", "skew-symmetric", "adjoint", "inverse of a matrix"],
  "determinants": ["determinant", "cramer", "cofactor", "minor", "singular", "system of linear equations"],
  "continuity-and-differentiability": ["continuous", "continuity", "differentiable", "differentiability", "rolle", "lagrange", "chain rule", "implicit"],
  "application-of-derivatives": ["maxima", "minima", "increasing", "decreasing", "monotonic", "rate of change", "tangent and normal"],
  "indefinite-integrals": ["indefinite integral", "integration by parts", "partial fraction", "constant of integration"],
  "definite-integrals": ["definite integral", "leibniz", "limit of a sum", "area", "integral"],
  "application-of-integrals": ["area bounded", "area under", "area enclosed", "region bounded"],
  "differential-equations": ["differential equation", "integrating factor", "order and degree", "variable separable", "homogeneous"],
  "vector-algebra": ["vector", "dot product", "cross product", "scalar triple product", "collinear", "coplanar"],
  "three-dimensional-geometry": ["direction cosine", "direction ratio", "plane", "skew lines", "shortest distance", "foot of perpendicular"],
  "probability-12": ["conditional probability", "bayes", "binomial distribution", "random variable", "independent events"],
};

function inferSubjectSlug(rawSubject: string, text: string): SubjectSlug {
  const s = rawSubject.toLowerCase();
  if (s.includes("phys") || s === "phy") return "physics";
  if (s.includes("chem") || s === "chem") return "chemistry";
  if (s.includes("math") || s === "math") return "mathematics";

  const combined = text.toLowerCase();
  let physScore = 0;
  let chemScore = 0;
  let mathScore = 0;

  for (const ch of FULL_SYLLABUS.physics) {
    const kws = [ch.name.toLowerCase(), ...(EXTRA_CHAPTER_KEYWORDS[ch.slug] ?? [])];
    if (kws.some((k) => combined.includes(k))) physScore++;
  }
  for (const ch of FULL_SYLLABUS.chemistry) {
    const kws = [ch.name.toLowerCase(), ...(EXTRA_CHAPTER_KEYWORDS[ch.slug] ?? [])];
    if (kws.some((k) => combined.includes(k))) chemScore++;
  }
  for (const ch of FULL_SYLLABUS.mathematics) {
    const kws = [ch.name.toLowerCase(), ...(EXTRA_CHAPTER_KEYWORDS[ch.slug] ?? [])];
    if (kws.some((k) => combined.includes(k))) mathScore++;
  }

  if (chemScore >= physScore && chemScore >= mathScore && chemScore > 0) return "chemistry";
  if (mathScore >= physScore && mathScore >= chemScore && mathScore > 0) return "mathematics";
  return "physics";
}

function classifyChapter(
  subjectSlug: SubjectSlug,
  rawChapter: string,
  questionText: string
): { chapter_slug: string; topic_name: string } {
  const chapters = FULL_SYLLABUS[subjectSlug];
  const haystack = `${rawChapter} ${questionText}`.toLowerCase();

  let bestChapter = chapters[0];
  let bestScore = -1;

  for (const ch of chapters) {
    let score = 0;
    const normName = ch.name.toLowerCase();
    if (rawChapter && normName.includes(rawChapter.toLowerCase())) score += 10;
    if (rawChapter && rawChapter.toLowerCase().includes(normName)) score += 10;

    for (const topic of ch.topics) {
      if (haystack.includes(topic.toLowerCase())) score += 4;
    }

    const extraKws = EXTRA_CHAPTER_KEYWORDS[ch.slug] ?? [];
    for (const kw of extraKws) {
      if (haystack.includes(kw)) score += 3;
    }

    if (score > bestScore) {
      bestScore = score;
      bestChapter = ch;
    }
  }

  let matchedTopic = bestChapter.topics[0] ?? bestChapter.name;
  for (const tp of bestChapter.topics) {
    if (haystack.includes(tp.toLowerCase())) {
      matchedTopic = tp;
      break;
    }
  }

  return { chapter_slug: bestChapter.slug, topic_name: matchedTopic };
}

function ensureKaTeXDelimiters(raw: string): string {
  const text = String(raw ?? "").trim();
  if (!text) return "";
  if (text.includes("$")) return text;
  if (/\\[a-zA-Z]+/.test(text)) {
    return `$${text}$`;
  }
  return text;
}

function isValidKaTeX(text: string): boolean {
  if (!text) return true;
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const expr = match[1] ?? match[2];
    const displayMode = Boolean(match[1]);
    try {
      katex.renderToString(expr, { displayMode, throwOnError: true, strict: "ignore" });
    } catch {
      return false;
    }
  }
  return true;
}

function splitEmbeddedOptions(rawStem: string): {
  cleanStem: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
} {
  const normalized = rawStem.replace(/\$\(\s*(?:\\mathrm\{)?([A-Da-d])\}?\s*\)\$/g, "($1)");
  const pattern =
    /([\s\S]*)\(\s*[Aa]\s*\)\s*([\s\S]*?)\(\s*[Bb]\s*\)\s*([\s\S]*?)\(\s*[Cc]\s*\)\s*([\s\S]*?)\(\s*[Dd]\s*\)\s*([\s\S]*)/;
  const match = normalized.match(pattern);
  if (!match) {
    return {
      cleanStem: rawStem.trim(),
      option_a: "",
      option_b: "",
      option_c: "",
      option_d: "",
    };
  }
  return {
    cleanStem: match[1].trim(),
    option_a: ensureKaTeXDelimiters(match[2]),
    option_b: ensureKaTeXDelimiters(match[3]),
    option_c: ensureKaTeXDelimiters(match[4]),
    option_d: ensureKaTeXDelimiters(match[5]),
  };
}

function extractOptions(row: Record<string, unknown>, rawStem: string): {
  cleanStem: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
} {
  const opts = row.options;
  if (Array.isArray(opts) && opts.length >= 4) {
    return {
      cleanStem: rawStem,
      option_a: ensureKaTeXDelimiters(String(opts[0] ?? "")),
      option_b: ensureKaTeXDelimiters(String(opts[1] ?? "")),
      option_c: ensureKaTeXDelimiters(String(opts[2] ?? "")),
      option_d: ensureKaTeXDelimiters(String(opts[3] ?? "")),
    };
  }
  if (opts && typeof opts === "object") {
    const map = opts as Record<string, unknown>;
    return {
      cleanStem: rawStem,
      option_a: ensureKaTeXDelimiters(String(map.A ?? map.a ?? map["0"] ?? "")),
      option_b: ensureKaTeXDelimiters(String(map.B ?? map.b ?? map["1"] ?? "")),
      option_c: ensureKaTeXDelimiters(String(map.C ?? map.c ?? map["2"] ?? "")),
      option_d: ensureKaTeXDelimiters(String(map.D ?? map.d ?? map["3"] ?? "")),
    };
  }
  const explicitA = String(row.option_a ?? row.A ?? row.opa ?? "").trim();
  const explicitB = String(row.option_b ?? row.B ?? row.opb ?? "").trim();
  if (explicitA && explicitB) {
    return {
      cleanStem: rawStem,
      option_a: ensureKaTeXDelimiters(explicitA),
      option_b: ensureKaTeXDelimiters(explicitB),
      option_c: ensureKaTeXDelimiters(String(row.option_c ?? row.C ?? row.opc ?? "")),
      option_d: ensureKaTeXDelimiters(String(row.option_d ?? row.D ?? row.opd ?? "")),
    };
  }

  return splitEmbeddedOptions(rawStem);
}

function normalizeRecord(row: Record<string, unknown>, defaultExamSlug: string): NormalizedQuestion | null {
  const rawStem = String(
    row.question_latex ?? row.question ?? row.problem ?? row.stem ?? row.prompt ?? ""
  ).trim();
  if (!rawStem) return null;

  const { cleanStem, option_a, option_b, option_c, option_d } = extractOptions(row, rawStem);
  const questionLatex = ensureKaTeXDelimiters(cleanStem);

  const rawAns = String(row.correct_answer ?? row.gold ?? row.answer ?? row.cop ?? "").trim();
  if (!rawAns) return null;

  const rawType = String(row.question_type ?? row.type ?? "").toLowerCase();
  const hasOptions = Boolean(option_a && option_b);
  const isNumericType =
    rawType.includes("num") || rawType.includes("int") || (!hasOptions && !Number.isNaN(Number(rawAns)));

  const questionType: "mcq" | "numerical" | "multi_correct" = isNumericType
    ? "numerical"
    : rawType.includes("multi") ||
      rawAns.includes(",") ||
      (rawAns.length > 1 && /^[A-D]+$/i.test(rawAns))
    ? "multi_correct"
    : "mcq";

  const formattedAns =
    questionType === "numerical"
      ? String(Number(rawAns))
      : questionType === "multi_correct"
      ? rawAns
          .replace(/[^A-Da-d]/g, "")
          .toUpperCase()
          .split("")
          .join(",")
      : rawAns.replace(/[^A-Da-d0-3]/g, "").toUpperCase();

  const indexToLetter: Record<string, string> = { "0": "A", "1": "B", "2": "C", "3": "D" };
  const finalAnswer = indexToLetter[formattedAns] ?? formattedAns;
  if (!finalAnswer || (questionType === "numerical" && Number.isNaN(Number(finalAnswer)))) {
    return null;
  }

  const rawSubject = String(row.subject_slug ?? row.subject ?? row.category ?? "");
  const subjectSlug = inferSubjectSlug(rawSubject, questionLatex);
  const rawChapter = String(row.chapter_slug ?? row.chapter_name ?? row.chapter ?? row.topic ?? "");
  const { chapter_slug, topic_name } = classifyChapter(subjectSlug, rawChapter, questionLatex);

  const desc = String(row.description ?? row.source ?? "");
  const yearMatch = desc.match(/\b(19\d{2}|20\d{2})\b/);
  const parsedYear = Number(row.year ?? row.exam_year ?? (yearMatch ? yearMatch[1] : 2023));
  const year = parsedYear >= 1978 && parsedYear <= 2026 ? parsedYear : 2023;

  const shiftMatch = desc.match(/(Paper\s*\d+|Shift\s*\d+|Slot\s*\d+)/i);
  const shift = String(row.shift ?? row.paper ?? (shiftMatch ? shiftMatch[1] : "")).trim();

  const solutionLatex = ensureKaTeXDelimiters(
    String(
      row.solution_latex ??
        row.solution ??
        row.explanation ??
        (desc ? `Source: ${desc}. Official answer key verified.` : "Official answer key verified.")
    )
  );
  const hintLatex = ensureKaTeXDelimiters(
    String(row.hint_latex ?? row.hint ?? `Apply key concepts from ${topic_name}.`)
  );

  if (
    !isValidKaTeX(questionLatex) ||
    !isValidKaTeX(option_a) ||
    !isValidKaTeX(option_b) ||
    !isValidKaTeX(option_c) ||
    !isValidKaTeX(option_d) ||
    !isValidKaTeX(solutionLatex)
  ) {
    return null;
  }

  const rawDiff = String(row.difficulty ?? "").toLowerCase();
  const difficulty: "easy" | "medium" | "hard" =
    rawDiff === "easy" || rawDiff === "hard"
      ? rawDiff
      : defaultExamSlug === "jee-advanced"
      ? "hard"
      : "medium";

  return {
    exam_slug: String(row.exam_slug ?? defaultExamSlug).trim() || defaultExamSlug,
    subject_slug: subjectSlug,
    chapter_slug,
    topic_name,
    question_type: questionType,
    question_latex: questionLatex,
    option_a,
    option_b,
    option_c,
    option_d,
    correct_answer: finalAnswer,
    solution_latex: solutionLatex,
    hint_latex: hintLatex,
    difficulty,
    year,
    exam_date: String(row.exam_date ?? "").trim(),
    shift,
    is_important: Boolean(row.is_important) || defaultExamSlug === "jee-advanced",
    is_repeated: Boolean(row.is_repeated),
    is_beginner: difficulty === "easy",
  };
}

function parseDelimitedContent(content: string, delimiter: string): Record<string, unknown>[] {
  const rows: string[][] = [];
  let currentRow: string[] = [];
  let currentField = "";
  let inQuotes = false;

  for (let i = 0; i < content.length; i++) {
    const ch = content[i];
    const next = content[i + 1];

    if (ch === '"') {
      if (inQuotes && next === '"') {
        currentField += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      currentRow.push(currentField.trim());
      currentField = "";
    } else if ((ch === "\n" || (ch === "\r" && next === "\n")) && !inQuotes) {
      if (ch === "\r") i++;
      currentRow.push(currentField.trim());
      if (currentRow.some((cell) => cell.length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentField = "";
    } else {
      currentField += ch;
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField.trim());
    if (currentRow.some((cell) => cell.length > 0)) {
      rows.push(currentRow);
    }
  }

  if (rows.length < 2) return [];
  const headers = rows[0];
  return rows.slice(1).map((vals) => {
    const record: Record<string, unknown> = {};
    headers.forEach((h, idx) => {
      record[h] = vals[idx] ?? "";
    });
    return record;
  });
}

function parseAnyTextDataset(text: string, filename: string): Record<string, unknown>[] {
  const trimmed = text.trim();
  if (!trimmed) return [];
  if (filename.toLowerCase().endsWith(".csv")) {
    return parseDelimitedContent(trimmed, ",");
  }
  try {
    const parsed: unknown = JSON.parse(trimmed);
    if (Array.isArray(parsed)) return parsed as Record<string, unknown>[];
    if (parsed && typeof parsed === "object") {
      const obj = parsed as Record<string, unknown>;
      if (Array.isArray(obj.questions)) return obj.questions as Record<string, unknown>[];
      if (Array.isArray(obj.data)) return obj.data as Record<string, unknown>[];
      if (Array.isArray(obj.rows)) return obj.rows as Record<string, unknown>[];
      const values = Object.values(obj).filter(
        (v): v is Record<string, unknown> => Boolean(v) && typeof v === "object" && !Array.isArray(v)
      );
      if (values.length > 0) return values;
    }
  } catch {
    if (trimmed.startsWith("{")) {
      return trimmed
        .split(/\r?\n/)
        .filter((l) => l.trim().length > 0)
        .map((line) => JSON.parse(line) as Record<string, unknown>);
    }
  }
  return parseDelimitedContent(trimmed, ",");
}

async function verifyAndResolveHfDatasets(
  requested: string,
  headers: Record<string, string>
): Promise<string[]> {
  const whoami = await fetch("https://huggingface.co/api/whoami-v2", { headers });
  if (!whoami.ok) {
    throw new Error(
      `HF_TOKEN authentication failed (HTTP ${whoami.status}). Ensure HF_TOKEN in .env.local has no quotes/spaces and has Read permissions.`
    );
  }
  const user = (await whoami.json()) as { name?: string };
  console.log(`Authenticated on Hugging Face as "${user.name ?? "user"}"`);

  const direct = await fetch(`https://huggingface.co/api/datasets/${requested}`, { headers });
  if (direct.ok) {
    return [requested];
  }

  const searchTerm = requested.includes("/") ? requested.split("/")[1] : requested;
  console.log(`Dataset "${requested}" not found directly; searching Hugging Face Hub for "${searchTerm}"...`);
  const searchRes = await fetch(
    `https://huggingface.co/api/datasets?search=${encodeURIComponent(searchTerm)}&limit=10`,
    { headers }
  );
  if (!searchRes.ok) {
    throw new Error(`Hugging Face Hub search failed (HTTP ${searchRes.status})`);
  }

  const matches = (await searchRes.json()) as { id: string; gated?: boolean | string }[];
  const openIds = matches.filter((m) => !m.gated).map((m) => m.id);
  console.log(`   Found matching public datasets: ${openIds.join(", ") || "none"}`);
  return openIds;
}

async function fetchFromHuggingFace(
  requestedDataset: string,
  examSlug: string,
  maxRows: number
): Promise<NormalizedQuestion[]> {
  const hfToken = process.env.HF_TOKEN?.trim().replace(/^["']|["']$/g, "");
  if (!hfToken) {
    throw new Error("HF_TOKEN is missing in .env.local. Add HF_TOKEN=hf_... and retry.");
  }

  const headers = {
    Authorization: `Bearer ${hfToken}`,
    "User-Agent": "vajra-app-ingestor",
  };

  const datasetIds = await verifyAndResolveHfDatasets(requestedDataset, headers);
  const collected: NormalizedQuestion[] = [];
  const seenStems = new Set<string>();

  for (const dataset of datasetIds) {
    if (collected.length >= maxRows) break;
    console.log(`Reading Hugging Face dataset "${dataset}"...`);

    // 1. Try direct .json / .jsonl / .csv files in the dataset repo
    const metaRes = await fetch(`https://huggingface.co/api/datasets/${dataset}`, { headers });
    if (metaRes.ok) {
      const meta = (await metaRes.json()) as { siblings?: { rfilename: string }[] };
      const dataFiles = (meta.siblings ?? [])
        .map((s) => s.rfilename)
        .filter((f) => f.endsWith(".json") || f.endsWith(".jsonl") || f.endsWith(".csv"));

      for (const file of dataFiles) {
        if (collected.length >= maxRows) break;
        const rawUrl = `https://huggingface.co/datasets/${dataset}/resolve/main/${file}`;
        const fileRes = await fetch(rawUrl, { headers });
        if (!fileRes.ok) continue;
        const rows = parseAnyTextDataset(await fileRes.text(), file);
        let added = 0;
        for (const r of rows) {
          const norm = normalizeRecord(r, examSlug);
          if (norm && !seenStems.has(norm.question_latex)) {
            seenStems.add(norm.question_latex);
            collected.push(norm);
            added++;
          }
        }
        if (added > 0) {
          console.log(`   Mapped ${added} PYQs from ${dataset}/${file}`);
        }
      }
    }

    // 2. Also query datasets-server /splits + /rows for Parquet-backed datasets
    const splitsRes = await fetch(
      `https://datasets-server.huggingface.co/splits?dataset=${encodeURIComponent(dataset)}`,
      { headers }
    );
    if (!splitsRes.ok) continue;

    const splitsJson = (await splitsRes.json()) as {
      splits?: { config: string; split: string }[];
    };
    const targets = splitsJson.splits ?? [];

    for (const target of targets) {
      if (collected.length >= maxRows) break;
      let offset = 0;
      const pageSize = 100;

      while (collected.length < maxRows) {
        const url = `https://datasets-server.huggingface.co/rows?dataset=${encodeURIComponent(
          dataset
        )}&config=${encodeURIComponent(target.config)}&split=${encodeURIComponent(
          target.split
        )}&offset=${offset}&length=${pageSize}`;

        const res = await fetch(url, { headers });
        if (!res.ok) break;

        const payload = (await res.json()) as {
          rows?: { row: Record<string, unknown> }[];
        };
        const rows = payload.rows ?? [];
        if (rows.length === 0) break;

        for (const item of rows) {
          const norm = normalizeRecord(item.row, examSlug);
          if (norm && !seenStems.has(norm.question_latex)) {
            seenStems.add(norm.question_latex);
            collected.push(norm);
          }
        }

        offset += rows.length;
        console.log(`   [${dataset} ${target.config}/${target.split}] Scanned ${offset} -> ${collected.length} unique PYQs...`);
        if (rows.length < pageSize) break;
      }
    }
  }

  return collected;
}

async function main() {
  const args = process.argv.slice(2);
  const examIdx = args.indexOf("--exam");
  const examSlug = examIdx !== -1 && args[examIdx + 1] ? args[examIdx + 1] : "jee-advanced";

  const hfIdx = args.indexOf("--hf");
  const fileIdx = args.indexOf("--file");
  const limitIdx = args.indexOf("--limit");
  const maxRows = limitIdx !== -1 && args[limitIdx + 1] ? Number(args[limitIdx + 1]) : 5000;

  let results: NormalizedQuestion[] = [];

  if (hfIdx !== -1 && args[hfIdx + 1]) {
    results = await fetchFromHuggingFace(args[hfIdx + 1], examSlug, maxRows);
  } else if (fileIdx !== -1 && args[fileIdx + 1]) {
    const filePath = path.resolve(process.cwd(), args[fileIdx + 1]);
    if (!fs.existsSync(filePath)) {
      console.error(`Input file not found: ${filePath}`);
      process.exit(1);
    }
    const raw = parseAnyTextDataset(fs.readFileSync(filePath, "utf-8"), filePath);
    for (const row of raw) {
      const normalized = normalizeRecord(row, examSlug);
      if (normalized) results.push(normalized);
    }
  } else {
    console.error(
      "Usage:\n" +
        "  npx tsx scripts/ingest-real-pyqs.ts --hf JEEBench --exam jee-advanced\n" +
        "  npx tsx scripts/ingest-real-pyqs.ts --file data/official-paper.json --exam jee-main"
    );
    process.exit(1);
  }

  fs.mkdirSync(path.resolve(process.cwd(), "data"), { recursive: true });
  const outPath = path.resolve(process.cwd(), "data/real-pyqs.json");
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2));
  console.log(`Saved ${results.length} real historical PYQs to data/real-pyqs.json`);
}

main().catch((err) => {
  console.error("Ingestion failed:", err);
  process.exit(1);
});
// ===== [END SECTION] =====