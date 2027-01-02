import { createAdminClient } from "@/lib/supabase/admin";

interface ConceptEntry {
  id: string;
  subject: "Physics" | "Chemistry" | "Mathematics";
  title: string;
  keywords: string[];
  summary: string;
  formulas: string[];
  steps: string[];
  trap: string;
}

const PCM_KNOWLEDGE: ConceptEntry[] = [
  {
    id: "incline-friction",
    subject: "Physics",
    title: "Block on a Rough Inclined Plane (Friction & Minimum Angle)",
    keywords: ["incline", "inclined plane", "rough incline", "friction", "angle of repose", "slide down"],
    summary: "Resolve weight $mg$ parallel ($mg\\sin\\theta$) and perpendicular ($mg\\cos\\theta$) to the inclined plane.",
    formulas: [
      "Normal reaction: $N = mg\\cos\\theta$",
      "Maximum static friction: $f_{s,\\max} = \\mu_s N = \\mu_s mg\\cos\\theta$",
      "Condition to start sliding (angle of repose): $mg\\sin\\theta > \\mu_s mg\\cos\\theta \\implies \\tan\\theta_{\\min} = \\mu_s \\implies \\theta_{\\min} = \\tan^{-1}(\\mu_s)$",
      "Downward acceleration once sliding: $a = g(\\sin\\theta - \\mu_k \\cos\\theta)$",
    ],
    steps: [
      "Draw the FBD along the incline: driving force down the slope is $mg\\sin\\theta$ and friction up the slope is $f$.",
      "Balance forces perpendicular to the incline: $N = mg\\cos\\theta$.",
      "Set $mg\\sin\\theta = \\mu_s mg\\cos\\theta$ to find the threshold angle $\\theta_{\\min} = \\tan^{-1}(\\mu_s)$.",
      "For $\\theta > \\theta_{\\min}$, apply $F_{\\text{net}} = ma \\implies a = g(\\sin\\theta - \\mu_k\\cos\\theta)$.",
    ],
    trap: "If $\\theta < \\tan^{-1}(\\mu_s)$, the block does NOT accelerate upward—friction adjusts to $f = mg\\sin\\theta$ and $a = 0$.",
  },
  {
    id: "sn1-sn2",
    subject: "Chemistry",
    title: "SN1 vs SN2 Nucleophilic Substitution Reactions",
    keywords: ["sn1", "sn2", "nucleophilic substitution", "walden", "racemisation", "racemization", "polar protic", "polar aprotic"],
    summary: "Compare unimolecular carbocation pathway ($\\text{S}_N1$) vs concerted backside-attack pathway ($\\text{S}_N2$).",
    formulas: [
      "$\\text{S}_N1$ Rate: $r = k[\\text{R-X}]$ (1st order, two-step via planar $sp^2$ carbocation)",
      "$\\text{S}_N2$ Rate: $r = k[\\text{R-X}][\\text{Nu}^-]$ (2nd order, single concerted transition state)",
      "$\\text{S}_N1$ Reactivity: $3^\\circ > 2^\\circ > 1^\\circ > \\text{CH}_3\\text{X}$ (allylic & benzylic fastest)",
      "$\\text{S}_N2$ Reactivity: $\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ \\gg 3^\\circ$ (steric hindrance dominates)",
    ],
    steps: [
      "Stereochemistry: $\\text{S}_N1$ gives racemisation (slight excess of inversion due to ion-pair shielding); $\\text{S}_N2$ gives 100% Walden inversion.",
      "Solvent Rule: Polar protic solvents ($\\text{H}_2\\text{O}, \\text{ROH}, \\text{AcOH}$) stabilise carbocations and favour $\\text{S}_N1$; polar aprotic solvents (DMSO, DMF, acetone, $\\text{CH}_3\\text{CN}$) leave $\\text{Nu}^-$ unsolvated and strongly favour $\\text{S}_N2$.",
      "Nucleophile: Weak/neutral nucleophiles favour $\\text{S}_N1$; strong anionic nucleophiles ($\\text{CN}^-, \\text{I}^-, \\text{RO}^-$) favour $\\text{S}_N2$.",
      "Rearrangement: Hydride/methyl 1,2-shifts happen in $\\text{S}_N1$, NEVER in $\\text{S}_N2$.",
    ],
    trap: "Bridgehead halides (e.g. 1-bromobicyclo[2.2.1]heptane) undergo NEITHER $\\text{S}_N1$ (cannot flatten) nor $\\text{S}_N2$ (no backside access).",
  },
  {
    id: "rotational-motion",
    subject: "Physics",
    title: "Rotational Motion, Torque & Pure Rolling",
    keywords: ["rotational", "rotation", "moment of inertia", "torque", "rolling", "angular momentum", "parallel axis", "perpendicular axis"],
    summary: "Rotational dynamics mirrors linear mechanics via $m \\to I$, $v \\to \\omega$, $F \\to \\tau$, and $p \\to L$.",
    formulas: [
      "Parallel Axis Theorem: $I = I_{\\text{cm}} + Md^2$ | Perpendicular Axis (2D lamina): $I_z = I_x + I_y$",
      "Torque & Angular Momentum: $\\vec{\\tau} = \\vec{r} \\times \\vec{F} = I\\vec{\\alpha}$, $\\vec{L} = I\\vec{\\omega}$",
      "Pure Rolling on Incline: $a = \\dfrac{g\\sin\\theta}{1 + I/(MR^2)}$, $\\mu_{\\min} = \\dfrac{\\tan\\theta}{1 + MR^2/I}$",
      "Total KE in Rolling: $K = \\dfrac{1}{2}Mv_{\\text{cm}}^2\\left(1 + \\dfrac{k^2}{R^2}\\right)$",
    ],
    steps: [
      "Memorise $k^2/R^2$: Ring ($1$), Hollow Sphere ($2/3$), Solid Cylinder/Disc ($1/2$), Solid Sphere ($2/5$).",
      "Smaller $k^2/R^2$ wins the race down an incline (Solid Sphere arrives first, Ring arrives last).",
      "Check external torque about the contact point or COM before conserving $L = I\\omega$.",
    ],
    trap: "Perpendicular axis theorem ONLY works for planar (2D) bodies—never apply it to spheres or cylinders.",
  },
  {
    id: "electrostatics",
    subject: "Physics",
    title: "Electrostatics, Coulomb's Law & Gauss's Law",
    keywords: ["electrostatics", "coulomb", "gauss", "electric field", "electric potential", "dipole", "flux"],
    summary: "Relate point-charge forces, symmetric field distributions via Gauss's law, and conservative potentials.",
    formulas: [
      "Coulomb's Law: $F = \\dfrac{1}{4\\pi\\varepsilon_0 K}\\dfrac{|q_1 q_2|}{r^2}$, where $k = 9 \\times 10^9\\,\\text{N}\\cdot\\text{m}^2/\\text{C}^2$",
      "Gauss's Law: $\\oint \\vec{E}\\cdot d\\vec{A} = \\dfrac{q_{\\text{in}}}{\\varepsilon_0}$",
      "Field-Potential Relation: $\\vec{E} = -\\nabla V$ ($E_x = -\\partial V/\\partial x$)",
      "Dipole Field: $E_{\\text{axial}} = \\dfrac{2kp}{r^3}$, $E_{\\text{eq}} = \\dfrac{kp}{r^3}$, $\\vec{\\tau} = \\vec{p}\\times\\vec{E}$, $U = -\\vec{p}\\cdot\\vec{E}$",
    ],
    steps: [
      "For symmetrical charge distributions (sphere, cylinder, infinite sheet), choose a matching Gaussian surface.",
      "Inside a hollow conductor in electrostatic equilibrium, $E_{\\text{in}} = 0$ and $V$ is constant equal to surface potential.",
      "Work done by external agent slowly moving $q$: $W_{\\text{ext}} = q(V_f - V_i)$.",
    ],
    trap: "Flux through a closed surface depends ONLY on $q_{\\text{in}}$, whereas $\\vec{E}$ on the surface depends on BOTH inside and outside charges.",
  },
  {
    id: "capacitors",
    subject: "Physics",
    title: "Capacitors, Dielectrics & RC Circuits",
    keywords: ["capacitor", "capacitance", "dielectric", "rc circuit", "time constant", "charging"],
    summary: "Track whether the battery stays connected ($V$ constant) or disconnected ($Q$ constant) when inserting a dielectric.",
    formulas: [
      "Parallel Plate: $C = \\dfrac{\\varepsilon_0 A}{d - t + t/K}$",
      "Energy Stored: $U = \\dfrac{1}{2}CV^2 = \\dfrac{Q^2}{2C} = \\dfrac{1}{2}QV$",
      "RC Charging: $q(t) = CV_0(1 - e^{-t/RC})$, $\\tau = RC$ ($63.2\\%$ at $t=\\tau$)",
      "Heat Lost in Charge Sharing: $H = \\dfrac{1}{2}\\dfrac{C_1 C_2}{C_1 + C_2}(V_1 - V_2)^2$",
    ],
    steps: [
      "Battery disconnected ($Q$ const): inserting dielectric $K$ makes $C \\to KC$, $V \\to V/K$, $U \\to U/K$.",
      "Battery connected ($V$ const): inserting dielectric $K$ makes $C \\to KC$, $Q \\to KQ$, $U \\to KU$.",
      "At $t = 0$ an uncharged capacitor acts as a short circuit; at $t \\to \\infty$ it acts as an open circuit.",
    ],
    trap: "When calculating heat lost in a circuit, always use $H = W_{\\text{battery}} - \\Delta U_{\\text{capacitor}}$, not just $\\Delta U$.",
  },
  {
    id: "projectile-kinematics",
    subject: "Physics",
    title: "Kinematics & Projectile Motion",
    keywords: ["projectile", "kinematics", "range", "max height", "time of flight", "trajectory", "relative velocity"],
    summary: "Treat horizontal motion ($a_x = 0$) and vertical motion ($a_y = -g$) independently.",
    formulas: [
      "Time of Flight: $T = \\dfrac{2u\\sin\\theta}{g}$ | Max Height: $H = \\dfrac{u^2\\sin^2\\theta}{2g}$",
      "Horizontal Range: $R = \\dfrac{u^2\\sin 2\\theta}{g}$ (Max at $\\theta = 45^\\circ$, equal ranges for $\\theta$ and $90^\\circ - \\theta$)",
      "Equation of Trajectory: $y = x\\tan\\theta - \\dfrac{gx^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\dfrac{x}{R}\\right)$",
    ],
    steps: [
      "Split initial velocity into $u_x = u\\cos\\theta$ (constant) and $u_y = u\\sin\\theta$.",
      "At the highest point, $v_y = 0$, speed is minimum ($u\\cos\\theta$), and radius of curvature is $r = u^2\\cos^2\\theta / g$.",
      "Use the $R = 4H\\cot\\theta$ shortcut whenever questions relate $H$ and $R$.",
    ],
    trap: "For two projectiles launched simultaneously, their relative acceleration is ZERO—so one appears to move in a straight line as seen from the other.",
  },
  {
    id: "optics",
    subject: "Physics",
    title: "Ray & Wave Optics (Lens, Mirror, YDSE)",
    keywords: ["optics", "lens", "mirror", "refraction", "snell", "ydse", "interference", "diffraction", "prism", "focal length"],
    summary: "Apply Cartesian sign conventions consistently (incident light direction is positive).",
    formulas: [
      "Mirror: $\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}$, $m = -\\dfrac{v}{u}$ | Lens: $\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}$, $m = \\dfrac{v}{u}$",
      "Lens Maker: $\\dfrac{1}{f} = \\left(\\dfrac{\\mu_2}{\\mu_1} - 1\\right)\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right)$",
      "YDSE Fringe Width: $\\beta = \\dfrac{\\lambda D}{d}$ | Slab Shift: $\\Delta y = \\dfrac{D}{d}(\\mu - 1)t$",
    ],
    steps: [
      "Always mark the pole/optical centre as origin and incident ray direction as $+x$.",
      "For prism minimum deviation: $i = e$, $r_1 = r_2 = A/2$, and $\\mu = \\dfrac{\\sin((A+\\delta_m)/2)}{\\sin(A/2)}$.",
      "In YDSE, inserting a thin glass slab shifts the entire fringe pattern toward the slab's slit without changing $\\beta$.",
    ],
    trap: "A convex lens immersed in a liquid with $\\mu_{\\text{liquid}} > \\mu_{\\text{lens}}$ flips focal sign and behaves as a diverging lens.",
  },
  {
    id: "modern-physics",
    subject: "Physics",
    title: "Modern Physics (Photoelectric, Bohr, Radioactivity)",
    keywords: ["modern physics", "photoelectric", "bohr", "de broglie", "radioactive", "half life", "binding energy", "nuclear"],
    summary: "High-yield JEE scoring chapter relying on $hc = 12400\\,\\text{eV}\\cdot\\text{\\AA}$ shortcuts.",
    formulas: [
      "Einstein Photoelectric: $K_{\\max} = eV_s = \\dfrac{hc}{\\lambda} - \\phi_0$",
      "Bohr Model: $r_n = 0.529\\dfrac{n^2}{Z}\\,\\text{\\AA}$, $E_n = -13.6\\dfrac{Z^2}{n^2}\\,\\text{eV}$, $v_n = \\dfrac{c}{137}\\dfrac{Z}{n}$",
      "de Broglie Wavelength: $\\lambda = \\dfrac{h}{p} = \\dfrac{12.27}{\\sqrt{V}}\\,\\text{\\AA}$ (for electrons)",
      "Radioactivity: $N = N_0 e^{-\\lambda t}$, $T_{1/2} = \\dfrac{\\ln 2}{\\lambda} = \\dfrac{0.693}{\\lambda}$",
    ],
    steps: [
      "Use $E(\\text{eV}) = 12400 / \\lambda(\\text{\\AA})$ or $1240 / \\lambda(\\text{nm})$ to avoid messy $h$ and $c$ arithmetic.",
      "Stopping potential $V_s$ depends ONLY on frequency $\\nu$; saturation photocurrent depends ONLY on intensity.",
      "Number of spectral lines from level $n_2$ to $n_1$ is $\\dfrac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}$.",
    ],
    trap: "In radioactive decay with parallel channels $\\lambda_1, \\lambda_2$, effective constant is $\\lambda_{\\text{eff}} = \\lambda_1 + \\lambda_2$, so $1/T_{\\text{eff}} = 1/T_1 + 1/T_2$.",
  },
  {
    id: "thermodynamics-chem-phys",
    subject: "Physics",
    title: "Thermodynamics, KTG & Heat Processes",
    keywords: ["thermodynamics", "isothermal", "adiabatic", "isobaric", "isochoric", "carnot", "entropy", "enthalpy", "gibbs", "ktg"],
    summary: "Watch the sign convention difference between Physics ($\\Delta Q = \\Delta U + W$) and Chemistry ($\\Delta U = q + w$).",
    formulas: [
      "Physics 1st Law: $Q = \\Delta U + W$, where $\\Delta U = nC_V\\Delta T$ (always for ideal gas)",
      "Isothermal Work: $W = nRT\\ln\\dfrac{V_2}{V_1}$ | Adiabatic: $PV^\\gamma = \\text{const}$, $W = \\dfrac{nR(T_1 - T_2)}{\\gamma - 1}$",
      "Carnot Efficiency: $\\eta = 1 - \\dfrac{T_L}{T_H}$ | Gibbs Free Energy: $\\Delta G = \\Delta H - T\\Delta S$",
    ],
    steps: [
      "Identify degrees of freedom $f$: monatomic ($3$, $\\gamma=5/3$), diatomic ($5$, $\\gamma=7/5$), nonlinear polyatomic ($6$, $\\gamma=4/3$).",
      "Use $C_V = fR/2$ and Mayer's relation $C_P - C_V = R$.",
      "For spontaneity in Chemistry at constant $T, P$: $\\Delta G < 0$.",
    ],
    trap: "In free expansion of an ideal gas into vacuum, $W = 0$, $Q = 0$, so $\\Delta U = 0$ and $T$ stays constant—even though the process is irreversible!",
  },
  {
    id: "chemical-bonding-mot",
    subject: "Chemistry",
    title: "Chemical Bonding, VSEPR & Molecular Orbital Theory",
    keywords: ["bonding", "vsepr", "hybridization", "hybridisation", "bond order", "mot", "molecular orbital", "dipole moment", "paramagnetic"],
    summary: "Predict geometry via steric number (VSEPR) and bond order/magnetism via MO electron count.",
    formulas: [
      "Steric Number: $SN = \\dfrac{1}{2}(V + M - C + A)$ ($2 \\to sp$, $3 \\to sp^2$, $4 \\to sp^3$, $5 \\to sp^3d$, $6 \\to sp^3d^2$)",
      "Bond Order (MOT): $\\text{BO} = \\dfrac{N_b - N_a}{2}$",
      "Quick BO Ladder (total $e^-$): $14 \\to 3.0$, $13/15 \\to 2.5$, $12/16 \\to 2.0$, $11/17 \\to 1.5$, $10/18 \\to 1.0$",
    ],
    steps: [
      "Count valence electrons and determine steric number + lone pairs for shape (e.g., $\\text{XeF}_4$ has $SN=6$, 2 LP $\\to$ square planar).",
      "For $\\le 14 e^-$ ($\\text{B}_2, \\text{C}_2, \\text{N}_2$), $s$-$p$ mixing pushes $\\sigma_{2p_z}$ ABOVE $\\pi_{2p_x}, \\pi_{2p_y}$.",
      "Higher bond order $\\implies$ shorter bond length and higher bond dissociation energy.",
    ],
    trap: "$\\text{B}_2$ ($10 e^-$) and $\\text{O}_2$ ($16 e^-$) are PARAMAGNETIC with 2 unpaired electrons, while $\\text{C}_2$ ($12 e^-$) is DIAMAGNETIC with two $\\pi$ bonds.",
  },
  {
    id: "ionic-equilibrium",
    subject: "Chemistry",
    title: "Ionic & Chemical Equilibrium, pH & Buffers",
    keywords: ["equilibrium", "ph", "poh", "buffer", "ksp", "solubility", "le chatelier", "henderson", "hydrolysis"],
    summary: "Calculate pH of strong/weak acids, buffers, and sparingly soluble salts cleanly.",
    formulas: [
      "Weak Acid ($\\alpha \\ll 1$): $[\\text{H}^+] = \\sqrt{K_a C}$, $\\text{pH} = \\dfrac{1}{2}(\\text{p}K_a - \\log C)$",
      "Acidic Buffer (Henderson): $\\text{pH} = \\text{p}K_a + \\log\\dfrac{[\\text{Salt}]}{[\\text{Acid}]}$",
      "Solubility Product ($A_x B_y$): $K_{sp} = x^x y^y S^{x+y}$ | $K_p = K_c (RT)^{\\Delta n_g}$",
    ],
    steps: [
      "For very dilute strong acids (e.g., $10^{-8}\\,\\text{M HCl}$), include water's $[\\text{H}^+] = 10^{-7}\\,\\text{M}$ so $\\text{pH} \\approx 6.96$ (never $> 7$).",
      "Check $Q_{sp}$ vs $K_{sp}$: precipitation occurs strictly when $Q_{sp} > K_{sp}$.",
      "Common ion effect suppresses dissociation of weak electrolytes and decreases salt solubility.",
    ],
    trap: "$K_p$ and $K_c$ depend ONLY on temperature—changing pressure or adding a catalyst never alters the equilibrium constant.",
  },
  {
    id: "coordination-dblock",
    subject: "Chemistry",
    title: "Coordination Compounds (CFT) & d/f-Block Exceptions",
    keywords: ["coordination", "cft", "crystal field", "ligand", "spectrochemical", "d block", "f block", "lanthanoid", "isomerism"],
    summary: "Master spectrochemical series, CFSE, spin-only magnetic moment, and NCERT d-block exceptions.",
    formulas: [
      "Spin-Only Magnetic Moment: $\\mu = \\sqrt{n(n+2)}\\,\\text{BM}$ ($n$ = unpaired electrons)",
      "Octahedral CFSE: $(-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o$ | Tetrahedral: $\\Delta_t = \\dfrac{4}{9}\\Delta_o$",
      "Key Strong-Field Ligands: $\\text{CO} > \\text{CN}^- > \\text{en} > \\text{NH}_3$ (cause pairing for $d^4$–$d^7$)",
    ],
    steps: [
      "Find metal oxidation state and $d^n$ configuration first.",
      "For $3d$ metals, check ligand strength (strong $\\to$ low spin, weak $\\to$ high spin); for $4d/5d$ metals, almost ALL complexes are low spin.",
      "Remember key NCERT $3d$ exception: Copper ($\\text{Cu}$) is the ONLY $3d$ metal with positive $E^\\circ(\\text{M}^{2+}/\\text{M}) = +0.34\\,\\text{V}$.",
    ],
    trap: "$[\\text{Ni(CO)}_4]$ is tetrahedral & diamagnetic ($sp^3$, $d^{10}$), $[\\text{Ni(CN)}_4]^{2-}$ is square planar & diamagnetic ($dsp^2$), and $[\\text{NiCl}_4]^{2-}$ is tetrahedral & paramagnetic ($sp^3$).",
  },
  {
    id: "calculus-integration",
    subject: "Mathematics",
    title: "Calculus: Limits, Derivatives & Definite Integration",
    keywords: ["calculus", "integral", "integration", "derivative", "differentiation", "limit", "king property", "leibniz", "lhopital"],
    summary: "In JEE Maths, 70% of definite integrals collapse in 2 lines using King's Property or symmetry.",
    formulas: [
      "King's Property: $\\displaystyle\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$",
      "Newton-Leibniz Rule: $\\dfrac{d}{dx}\\int_{g(x)}^{h(x)} f(t)\\,dt = f(h(x))h'(x) - f(g(x))g'(x)$",
      "Standard Limits: $\\lim_{x\\to 0}\\dfrac{\\sin x}{x}=1$, $\\lim_{x\\to 0}(1+x)^{1/x}=e$, $\\lim_{x\\to 0}\\dfrac{e^x-1}{x}=1$",
    ],
    steps: [
      "For $\\int_a^b f(x)\\,dx$, immediately test replacing $x \\to a+b-x$ and adding $I + I = 2I$.",
      "For $1^\\infty$ limits $\\lim f(x)^{g(x)}$, directly compute $e^{\\lim (f(x)-1)g(x)}$.",
      "For $\\int_{-a}^a f(x)\\,dx$, split into odd ($0$) and even ($2\\int_0^a$) parts.",
    ],
    trap: "Check continuity before applying L'Hopital's rule, and remember $\\int_{-a}^a$ symmetry requires identical magnitude limits.",
  },
  {
    id: "vectors-3d",
    subject: "Mathematics",
    title: "Vectors & 3D Geometry (Skew Lines, Planes, Projections)",
    keywords: ["vector", "3d geometry", "skew lines", "shortest distance", "dot product", "cross product", "plane", "coplanar", "projection"],
    summary: "One of the highest-ROI JEE Main chapters—almost every question reduces to dot/cross formulas.",
    formulas: [
      "Projection of $\\vec{a}$ on $\\vec{b}$: $\\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|}$ | Angle: $\\cos\\theta = \\dfrac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}$",
      "Shortest Distance (Skew Lines): $d = \\dfrac{|(\\vec{a}_2 - \\vec{a}_1)\\cdot(\\vec{b}_1 \\times \\vec{b}_2)|}{|\\vec{b}_1 \\times \\vec{b}_2|}$",
      "Vector Triple Product: $\\vec{a}\\times(\\vec{b}\\times\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$",
    ],
    steps: [
      "For perpendicularity, set $\\vec{a}\\cdot\\vec{b} = 0$; for collinearity, check proportional components.",
      "For coplanarity of 3 vectors, set the scalar triple product $[\\vec{a}\\,\\vec{b}\\,\\vec{c}] = \\det = 0$.",
      "Foot of perpendicular $(x,y,z)$ from $(x_1,y_1,z_1)$ to plane $ax+by+cz+d=0$: $\\dfrac{x-x_1}{a} = \\dfrac{y-y_1}{b} = \\dfrac{z-z_1}{c} = -\\dfrac{ax_1+by_1+cz_1+d}{a^2+b^2+c^2}$.",
    ],
    trap: "If $\\vec{b}_1 \\parallel \\vec{b}_2$, the skew-line formula gives $0/0$—use parallel line distance $d = \\dfrac{|(\\vec{a}_2-\\vec{a}_1)\\times\\vec{b}|}{|\\vec{b}|}$ instead.",
  },
  {
    id: "conic-sections",
    subject: "Mathematics",
    title: "Conic Sections (Circle, Parabola, Ellipse, Hyperbola)",
    keywords: ["conic", "parabola", "ellipse", "hyperbola", "circle", "tangent", "normal", "eccentricity", "latus rectum", "focal chord"],
    summary: "Use parametric coordinates and $T=0$ / $T^2 = SS_1$ templates to solve conic questions rapidly.",
    formulas: [
      "Parabola $y^2 = 4ax$: Parametric $(at^2, 2at)$, Slope tangent $y = mx + \\dfrac{a}{m}$, Focal chord $t_1 t_2 = -1$",
      "Ellipse $\\dfrac{x^2}{a^2} + \\dfrac{y^2}{b^2} = 1$: $e = \\sqrt{1 - b^2/a^2}$, Tangent $y = mx \\pm \\sqrt{a^2 m^2 + b^2}$",
      "Hyperbola $\\dfrac{x^2}{a^2} - \\dfrac{y^2}{b^2} = 1$: $e = \\sqrt{1 + b^2/a^2}$, Tangent $y = mx \\pm \\sqrt{a^2 m^2 - b^2}$",
    ],
    steps: [
      "For tangent at point $(x_1, y_1)$, apply $T = 0$ ($x^2 \\to xx_1$, $y^2 \\to yy_1$, $2x \\to x+x_1$).",
      "For chord with given midpoint $(x_1, y_1)$, immediately write $T = S_1$.",
      "For director circle (locus of perpendicular tangents): $x^2+y^2 = 2r^2$ (circle), $x^2+y^2 = a^2+b^2$ (ellipse), $x^2+y^2 = a^2-b^2$ (hyperbola).",
    ],
    trap: "Tangents at ends of a focal chord of a parabola ALWAYS intersect at $90^\\circ$ right on the directrix $x = -a$.",
  },
  {
    id: "matrices-probability",
    subject: "Mathematics",
    title: "Matrices, Determinants & Probability (Bayes)",
    keywords: ["matrix", "matrices", "determinant", "adjoint", "inverse", "cayley", "probability", "bayes", "binomial", "pnc", "permutation", "combination"],
    summary: "Use determinant adjoint identities and Bayes tree diagrams to avoid lengthy expansions.",
    formulas: [
      "Adjoint Identities ($n\\times n$): $|\\text{adj}(A)| = |A|^{n-1}$, $|\\text{adj}(\\text{adj}(A))| = |A|^{(n-1)^2}$, $|kA| = k^n |A|$",
      "Cayley-Hamilton: Every square matrix satisfies its own characteristic equation $|A - \\lambda I| = 0$",
      "Bayes Theorem: $P(E_i|A) = \\dfrac{P(E_i)P(A|E_i)}{\\sum_j P(E_j)P(A|E_j)}$",
    ],
    steps: [
      "For system $AX = B$: unique solution if $|A| \\ne 0$; if $|A| = 0$, check $(\\text{adj}\\,A)B = 0$ (infinite/consistent) vs $\\ne 0$ (no solution).",
      "For skew-symmetric matrix of odd order, $\\det(A) = 0$ automatically.",
      "In Binomial distribution, mean $= np$, variance $= npq$, and $P(X=r) = \\binom{n}{r}p^r q^{n-r}$.",
    ],
    trap: "Matrix multiplication is non-commutative: $(AB)^{-1} = B^{-1}A^{-1}$ and $(AB)^T = B^T A^T$ (reversal law!).",
  },
];

// --- Safe Recursive-Descent Math Evaluator (zero eval / Function) ---
function safeEvalArithmetic(exprRaw: string): number | null {
  const s = exprRaw
    .replace(/\s+/g, "")
    .replace(/\bpi\b/gi, String(Math.PI))
    .replace(/(?<![a-zA-Z])e(?![a-zA-Z0-9])/g, String(Math.E));

  if (!s || s.length > 90 || !/^[0-9a-zA-Z.+\-*/^()!]+$/.test(s)) return null;
  let pos = 0;

  const peek = () => s[pos] || "";
  const eat = (ch: string) => {
    if (s[pos] === ch) {
      pos++;
      return true;
    }
    return false;
  };

  function parseExpr(): number {
    let val = parseTerm();
    while (peek() === "+" || peek() === "-") {
      const op = s[pos++];
      const rhs = parseTerm();
      val = op === "+" ? val + rhs : val - rhs;
    }
    return val;
  }

  function parseTerm(): number {
    let val = parsePower();
    while (peek() === "*" || peek() === "/") {
      const op = s[pos++];
      const rhs = parsePower();
      val = op === "*" ? val * rhs : val / rhs;
    }
    return val;
  }

  function parsePower(): number {
    let base = parseUnary();
    if (eat("^")) {
      const exp = parsePower();
      base = Math.pow(base, exp);
    }
    return base;
  }

  function parseUnary(): number {
    if (eat("+")) return parseUnary();
    if (eat("-")) return -parseUnary();
    return parsePostfix();
  }

  function parsePostfix(): number {
    let val = parsePrimary();
    while (eat("!")) {
      if (val < 0 || val > 170 || !Number.isInteger(val)) return NaN;
      let f = 1;
      for (let i = 2; i <= val; i++) f *= i;
      val = f;
    }
    return val;
  }

  function parsePrimary(): number {
    if (eat("(")) {
      const v = parseExpr();
      if (!eat(")")) return NaN;
      return v;
    }
    const fnMatch = s.slice(pos).match(/^(sqrt|sin|cos|tan|log10|log|ln|abs)\(/i);
    if (fnMatch) {
      const fn = fnMatch[1].toLowerCase();
      pos += fnMatch[0].length;
      const arg = parseExpr();
      if (!eat(")")) return NaN;
      if (fn === "sqrt") return Math.sqrt(arg);
      if (fn === "abs") return Math.abs(arg);
      if (fn === "ln") return Math.log(arg);
      if (fn === "log" || fn === "log10") return Math.log10(arg);
      // Assume radians unless clearly common degree angles in JEE prompts? Use radians for standard math
      if (fn === "sin") return Math.sin(arg);
      if (fn === "cos") return Math.cos(arg);
      if (fn === "tan") return Math.tan(arg);
    }
    const numMatch = s.slice(pos).match(/^\d+(?:\.\d+)?/);
    if (numMatch) {
      pos += numMatch[0].length;
      return Number(numMatch[0]);
    }
    return NaN;
  }

  const res = parseExpr();
  if (pos !== s.length || !Number.isFinite(res)) return null;
  return res;
}

function fmtNum(n: number): string {
  if (Number.isInteger(n)) return String(n);
  return Number(n.toFixed(4)).toString();
}

// --- Symbolic & Formula Solvers ---
function trySymbolicSolve(prompt: string): string | null {
  const clean = prompt.trim();

  // 1. Quadratic Equation Solver: ax^2 + bx + c = 0
  const quadMatch = clean
    .replace(/\s+/g, "")
    .match(/([+-]?\d*(?:\.\d+)?)x\^2([+-]\d*(?:\.\d+)?)?x?([+-]\d+(?:\.\d+)?)?=0/i);
  if (quadMatch && /x\^2/i.test(clean)) {
    const parseCoeff = (s: string | undefined, defOne: boolean) => {
      if (!s) return 0;
      if (s === "+" || s === "") return defOne ? 1 : 0;
      if (s === "-") return -1;
      return Number(s);
    };
    const eqNorm = clean.replace(/\s+/g, "").replace(/=0$/i, "");
    const aM = eqNorm.match(/([+-]?\d*(?:\.\d+)?)x\^2/i);
    const rest1 = eqNorm.replace(/([+-]?\d*(?:\.\d+)?)x\^2/i, "");
    const bM = rest1.match(/([+-]?\d*(?:\.\d+)?)x(?![\^])/i);
    const rest2 = rest1.replace(/([+-]?\d*(?:\.\d+)?)x(?![\^])/i, "");
    const a = parseCoeff(aM?.[1], true);
    const b = bM ? parseCoeff(bM[1], true) : 0;
    const c = rest2 ? Number(rest2) : 0;
    if (a !== 0 && Number.isFinite(a) && Number.isFinite(b) && Number.isFinite(c)) {
      const D = b * b - 4 * a * c;
      const sumR = -b / a;
      const prodR = c / a;
      let rootLines = "";
      if (D > 0) {
        const r1 = (-b + Math.sqrt(D)) / (2 * a);
        const r2 = (-b - Math.sqrt(D)) / (2 * a);
        rootLines = `Two distinct real roots:\n$$x_1 = ${fmtNum(r1)}, \\quad x_2 = ${fmtNum(r2)}$$`;
      } else if (D === 0) {
        const r = -b / (2 * a);
        rootLines = `Repeated real root:\n$$x_1 = x_2 = ${fmtNum(r)}$$`;
      } else {
        const realP = -b / (2 * a);
        const imagP = Math.sqrt(-D) / (2 * a);
        rootLines = `Complex conjugate roots:\n$$x = ${fmtNum(realP)} \\pm ${fmtNum(imagP)}i$$`;
      }
      return [
        "**Quadratic Equation Step-by-Step Solution**",
        `1. **Identify coefficients:** $a = ${fmtNum(a)}$, $b = ${fmtNum(b)}$, $c = ${fmtNum(c)}$.`,
        `2. **Discriminant:** $\\Delta = b^2 - 4ac = (${fmtNum(b)})^2 - 4(${fmtNum(a)})(${fmtNum(c)}) = ${fmtNum(D)}$.`,
        `3. **Roots:** ${rootLines}`,
        `4. **Vieta Check:** Sum $\\alpha + \\beta = -b/a = ${fmtNum(sumR)}$, Product $\\alpha\\beta = c/a = ${fmtNum(prodR)}$.`,
      ].join("\n\n");
    }
  }

  // 2. Combinations nCr / Permutations nPr
  const combMatch = clean.match(/\b(\d{1,3})\s*([CP])\s*(\d{1,3})\b/);
  if (combMatch) {
    const n = Number(combMatch[1]);
    const op = combMatch[2];
    const r = Number(combMatch[3]);
    if (r <= n && n <= 30) {
      const fact = (k: number) => {
        let p = 1;
        for (let i = 2; i <= k; i++) p *= i;
        return p;
      };
      const ans = op === "C" ? Math.round(fact(n) / (fact(r) * fact(n - r))) : Math.round(fact(n) / fact(n - r));
      const formula = op === "C" ? `\\binom{${n}}{${r}} = \\dfrac{${n}!}{${r}!(${n}-${r})!}` : `^{${n}}P_{${r}} = \\dfrac{${n}!}{(${n}-${r})!}`;
      return [
        `**Combinatorics Solver ($${op === "C" ? "nCr" : "nPr"}$)**`,
        `$$${formula} = ${ans.toLocaleString("en-IN")}$$`,
      ].join("\n\n");
    }
  }

  // 3. pH Solver: e.g., "pH of 0.001 M HCl" or "pH of 0.01 M NaOH"
  const phMatch = clean.match(/\bph\b.*?(\d+(?:\.\d+)?(?:e[+-]?\d+)?|10\^[-+]?\d+)\s*m?\s*(hcl|hno3|h2so4|naoh|koh)?/i);
  if (phMatch) {
    const rawC = phMatch[1];
    let conc = rawC.startsWith("10^") ? Math.pow(10, Number(rawC.slice(3))) : Number(rawC);
    const species = (phMatch[2] || "hcl").toLowerCase();
    if (Number.isFinite(conc) && conc > 0 && conc <= 10) {
      if (species === "h2so4") conc = conc * 2;
      const isBase = species === "naoh" || species === "koh";
      const val = -Math.log10(conc);
      const ph = isBase ? 14 - val : val;
      return [
        "**Ionic Equilibrium pH Solver**",
        `1. Effective concentration from ${species.toUpperCase()}: $${isBase ? "[\\text{OH}^-]" : "[\\text{H}^+]"} = ${conc}\\,\\text{M}$.`,
        isBase
          ? `2. $\\text{pOH} = -\\log_{10}(${conc}) = ${fmtNum(val)} \\implies \\text{pH} = 14 - ${fmtNum(val)} = ${fmtNum(ph)}$.`
          : `2. $\\text{pH} = -\\log_{10}(${conc}) = ${fmtNum(ph)}$.`,
        "**Exam Trap:** If strong acid concentration is $\\le 10^{-7}\\,\\text{M}$, add water auto-ionisation ($10^{-7}\\,\\text{M}$) so pH stays slightly below $7$.",
      ].join("\n\n");
    }
  }

  // 4. Polynomial Derivative: "derivative of 3x^3 - 2x^2 + 5x - 7"
  const derivMatch = clean.match(/(?:derivative|differentiate|d\/dx)\s+(?:of\s+)?([0-9x\s+\-^]+)/i);
  if (derivMatch) {
    const poly = derivMatch[1].replace(/\s+/g, "");
    const terms = poly.match(/[+-]?[^+-]+/g) || [];
    const out: string[] = [];
    for (const t of terms) {
      const m = t.match(/^([+-]?\d*)x(?:\^(\d+))?$/i);
      if (!m) continue;
      const coeff = m[1] === "" || m[1] === "+" ? 1 : m[1] === "-" ? -1 : Number(m[1]);
      const pow = m[2] ? Number(m[2]) : 1;
      const nc = coeff * pow;
      const np = pow - 1;
      if (nc === 0) continue;
      const sign = out.length > 0 && nc > 0 ? "+" : "";
      if (np === 0) out.push(`${sign}${nc}`);
      else if (np === 1) out.push(`${sign}${nc === 1 ? "" : nc === -1 ? "-" : nc}x`);
      else out.push(`${sign}${nc === 1 ? "" : nc === -1 ? "-" : nc}x^{${np}}`);
    }
    if (out.length > 0) {
      return [
        "**Power-Rule Differentiation**",
        `Using $\\dfrac{d}{dx}(x^n) = nx^{n-1}$:`,
        `$$\\dfrac{d}{dx}\\left(${poly}\\right) = ${out.join(" ")}$$`,
      ].join("\n\n");
    }
  }

  // 5. Direct Arithmetic / Scientific Calculation
  const calcCandidate = clean.replace(/^(?:calculate|compute|evaluate|solve|what is|find)\s+/i, "").replace(/[?]+$/, "").trim();
  if (/[\d]/.test(calcCandidate) && /[+\-*/^!]|sqrt|sin|cos|tan|log|ln/i.test(calcCandidate)) {
    const val = safeEvalArithmetic(calcCandidate);
    if (val !== null) {
      return [
        "**Direct Calculation Result**",
        `$$${calcCandidate} = ${fmtNum(val)}$$`,
        "Need a full chapter derivation around this value? Tell me the Physics/Chemistry/Maths topic and given variables.",
      ].join("\n\n");
    }
  }

  return null;
}

// --- Study Plan / Revision Block Builder ---
function tryBuildStudyPlan(prompt: string): string | null {
  if (!/\b(plan|schedule|revision block|timetable|strategy|how to revise|study block|hours?)\b/i.test(prompt)) {
    return null;
  }
  const durMatch = prompt.match(/(\d+(?:\.\d+)?)\s*(?:-|\s)?(hour|hr|hrs|hours|min|mins|minutes)/i);
  const mins = durMatch
    ? durMatch[2].toLowerCase().startsWith("h")
      ? Math.round(Number(durMatch[1]) * 60)
      : Math.round(Number(durMatch[1]))
    : 120;
  const clampedMins = Math.max(30, Math.min(360, mins));

  // Detect topic
  const topicMatch = prompt.match(/(?:for|on|of)\s+([A-Za-z0-9\s&-]{3,42})/i);
  const topicName = topicMatch ? topicMatch[1].replace(/[?.!]+$/, "").trim() : "your target PCM chapter";

  const b1 = Math.round(clampedMins * 0.2);
  const b2 = Math.round(clampedMins * 0.45);
  const b3 = Math.round(clampedMins * 0.25);

  return [
    `**${clampedMins}-Minute High-ROI Revision Plan for ${topicName}**`,
    `- **0–${b1} min (Formula & Trap Scan):** Open **Short Notes + Mind Map** for ${topicName}. Write every core equation and sign convention on blank paper from memory (active recall, no passive reading).`,
    `- **${b1}–${b1 + b2} min (Timed PYQ Sprint):** Solve 12–18 JEE Main/BITSAT PYQs from the last 5 years in **PYQ Arena** (~2.5 min/question max). Mark any question where you hesitate > 90s.`,
    `- **${b1 + b2}–${b1 + b2 + b3} min (Error Autopsy & Mistake SRS):** Log every wrong or guessed question into **Mistake Log** tagged as *Concept / Formula / Silly* and redo each one immediately without looking at the solution.`,
    `- **${b1 + b2 + b3}–${clampedMins} min (Flashcard Lock-In):** Run **Flashcards Vault** (Gold Important filter) to seal key constants and exam traps before finishing.`,
    "Want me to list the top formulas and common traps for this chapter right now?",
  ].join("\n\n");
}

function tokenize(text: string): string[] {
  const stop = new Set([
    "the", "and", "for", "with", "that", "this", "from", "what", "when", "where",
    "which", "find", "solve", "explain", "help", "please", "compare", "between",
    "into", "about", "does", "have", "give", "tell", "how", "why", "your", "their",
  ]);
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3 && !stop.has(w));
}

// --- Live Supabase PYQ RAG (Zero External API Keys) ---
async function queryLivePyqDatabase(prompt: string): Promise<string | null> {
  try {
    const tokens = tokenize(prompt).slice(0, 5);
    if (tokens.length < 2) return null;
    const admin = createAdminClient();
    const orFilter = tokens.map((t) => `question_latex.ilike.%${t}%`).join(",");
    const { data, error } = await admin
      .from("questions")
      .select("question_latex, solution_latex, hint_latex, correct_answer, year, shift")
      .or(orFilter)
      .limit(12);

    if (error || !data || data.length === 0) return null;

    let bestRow: (typeof data)[number] | null = null;
    let bestScore = 0;
    const qSet = new Set(tokens);
    for (const row of data) {
      const hay = String(row.question_latex || "").toLowerCase();
      let hits = 0;
      for (const tok of qSet) {
        if (hay.includes(tok)) hits++;
      }
      const ratio = hits / qSet.size;
      if (ratio > bestScore) {
        bestScore = ratio;
        bestRow = row;
      }
    }

    if (bestRow && bestScore >= 0.65 && bestRow.solution_latex) {
      const ansObj = bestRow.correct_answer as { value?: string; numeric?: number } | null;
      const ansStr = ansObj?.value
        ? `Option (${ansObj.value})`
        : typeof ansObj?.numeric === "number"
        ? String(ansObj.numeric)
        : "See verified steps";
      const tag = bestRow.shift || (bestRow.year ? `PYQ ${bestRow.year}` : "VAJRA PYQ Vault");
      return [
        `**Matched Verified PYQ (${tag})**`,
        `> ${String(bestRow.question_latex || "").slice(0, 320)}`,
        `**Verified Answer:** ${ansStr}`,
        `**Step-by-Step Solution:**\n${String(bestRow.solution_latex).slice(0, 1400)}`,
      ].join("\n\n");
    }
    return null;
  } catch {
    return null;
  }
}

function matchConceptBrain(prompt: string): ConceptEntry | null {
  const lower = prompt.toLowerCase();
  const tokens = new Set(tokenize(prompt));
  let best: ConceptEntry | null = null;
  let bestScore = 0;

  for (const entry of PCM_KNOWLEDGE) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (lower.includes(kw)) {
        score += kw.includes(" ") ? 4 : 2;
      }
    }
    for (const t of tokens) {
      if (entry.title.toLowerCase().includes(t)) score += 1.5;
    }
    if (score > bestScore) {
      bestScore = score;
      best = entry;
    }
  }
  return bestScore >= 2 ? best : null;
}

export async function generateLocalStrikeReply(params: {
  prompt: string;
  guidedMode?: boolean;
  liveQuestionContext?: string;
}): Promise<{ text: string; provider: string }> {
  const prompt = params.prompt.trim();

  // 1. If a live PYQ context was injected from PYQ Arena, answer straight from it
  if (params.liveQuestionContext) {
    return {
      text: [
        "**Strike AI Guided Walkthrough (VAJRA Verified PYQ):**",
        params.liveQuestionContext,
        "**Quick Study Check:** Re-verify units, sign conventions, and limiting cases ($\\theta \\to 0$ or $x \\to \\infty$) to avoid negative marking.",
      ].join("\n\n"),
      provider: "vajra_local_rag",
    };
  }

  // 2. Revision / Study Plan generator
  const plan = tryBuildStudyPlan(prompt);
  if (plan) {
    const matched = matchConceptBrain(prompt);
    const combined = matched
      ? `${plan}\n\n---\n\n**Key Formulas for ${matched.title}:**\n` +
        matched.formulas.map((f) => `- ${f}`).join("\n") +
        `\n\n**Exam Trap:** ${matched.trap}`
      : plan;
    return { text: combined, provider: "vajra_local_planner" };
  }

  // 3. Deterministic Math / Physics / Chemistry Symbolic Solver
  const solved = trySymbolicSolve(prompt);
  if (solved) {
    return { text: solved, provider: "vajra_symbolic_solver" };
  }

  // 4. Live Supabase PYQ Database RAG
  const pyqHit = await queryLivePyqDatabase(prompt);
  if (pyqHit) {
    return { text: pyqHit, provider: "vajra_pyq_rag" };
  }

  // 5. Built-In High-Yield PCM Concept & Formula Brain
  const concept = matchConceptBrain(prompt);
  if (concept) {
    const body = [
      `**${concept.title}** *(${concept.subject})*`,
      concept.summary,
      "**Core Formulas & Laws:**\n" + concept.formulas.map((f) => `- ${f}`).join("\n"),
      params.guidedMode !== false
        ? "**Step-by-Step Approach:**\n" + concept.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")
        : "",
      `**JEE Exam Trap:** ${concept.trap}`,
    ]
      .filter(Boolean)
      .join("\n\n");
    return { text: body, provider: "vajra_pcm_brain" };
  }

  // 6. Structured Guided Problem-Solving Blueprint (never errors out, 100% API-key-free)
  const lower = prompt.toLowerCase();
  const domain =
    /\b(react|acid|base|mole|bond|orbital|organic|alkane|alkene|phenol|aniline|buffer|ph)\b/.test(lower)
      ? "Chemistry"
      : /\b(integral|derivative|matrix|vector|conic|parabola|ellipse|limit|probab|quadratic|series|trig)\b/.test(lower)
      ? "Mathematics"
      : "Physics";

  return {
    text: [
      `**Strike AI Local PCM Framework (${domain})**`,
      `I parsed your doubt: *"${prompt.slice(0, 160)}${prompt.length > 160 ? "..." : ""}"*`,
      "**How to crack this step-by-step:**",
      "1. **List Givens & Target:** Write all numerical values in SI units and state the exact unknown variable.",
      "2. **Pick the Governing Law:** Match the chapter principle (conservation law, rate/equilibrium expression, or algebraic identity) before plugging numbers.",
      "3. **Try Exact Symbolic Input:** I can directly compute equations like `2x^2 - 5x + 3 = 0`, `derivative of 3x^3 - 4x + 1`, `pH of 0.001 M HCl`, `10C3`, or break down any JEE chapter (e.g., *Rotational Motion*, *SN1 vs SN2*, *Electrostatics*, *Optics*, *Vectors & 3D*, *Conics*, *Modern Physics*).",
      "**Tip:** Open **Study Corner \\u2192 Mastery Hub** for 9 interactive canvas labs and chapter cheat sheets.",
    ].join("\n\n"),
    provider: "vajra_local_framework",
  };
}
