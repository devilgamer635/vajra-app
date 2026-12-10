// ===== [SECTION: CONFIG / flashcards.config] =====
import { FULL_SYLLABUS, type SubjectSlug, type ChapterSyllabusItem } from "./syllabus.config";

export interface ChapterFlashcardDeck {
  slug: string;
  name: string;
  subject: SubjectSlug;
  class_level: "11th" | "12th";
  weightage_pct: number;
  cards: {
    tag: "Core Formulas" | "Key Concepts & Points" | "Exam Trap & Shortcut";
    front: string;
    back: string[];
  }[];
}

const CHAPTER_SPECIFIC_NOTES: Record<
  string,
  { formulas: string[]; points: string[]; traps: string[] }
> = {
  "units-and-measurements": {
    formulas: [
      "Relative Error in Z = A^p B^q / C^r: ΔZ/Z = p(ΔA/A) + q(ΔB/B) + r(ΔC/C)",
      "Vernier Least Count (LC) = 1 MSD - 1 VSD; Screw Gauge LC = Pitch / No. of circular divisions",
    ],
    points: [
      "Only quantities with identical dimensions can be added or subtracted.",
      "Trailing zeros after a decimal point are significant (e.g., 2.400 has 4 significant figures).",
    ],
    traps: [
      "Always add percentage errors even when dividing quantities (A/B).",
      "Check zero error sign carefully in Vernier Calipers and Screw Gauge readings.",
    ],
  },
  "motion-in-a-straight-line": {
    formulas: [
      "v = u + at;  s = ut + ½at²;  v² = u² + 2as;  s_nth = u + a(2n - 1)/2",
      "Average speed for equal distances: v_avg = 2v₁v₂ / (v₁ + v₂)",
    ],
    points: [
      "Slope of x-t graph gives instantaneous velocity; slope of v-t graph gives acceleration.",
      "Area under v-t graph gives displacement; area of |v|-t gives total distance.",
    ],
    traps: [
      "Constant acceleration equations fail when acceleration depends on t or x—use dv/dt = v(dv/dx) instead.",
      "Check if velocity reverses direction before computing distance in a time interval.",
    ],
  },
  "motion-in-a-plane": {
    formulas: [
      "Projectile: T = 2u sinθ / g;  H = u² sin²θ / (2g);  R = u² sin(2θ) / g",
      "Trajectory: y = x tanθ - g x² / (2u² cos²θ) = x tanθ (1 - x/R)",
    ],
    points: [
      "Horizontal velocity u cosθ remains constant throughout projectile flight (ignoring air drag).",
      "Range is identical for complementary angles θ and (90° - θ).",
    ],
    traps: [
      "Shortest river-crossing time is d / v_br (swim perpendicular to bank), whereas zero drift requires sinθ = v_r / v_br.",
    ],
  },
  "laws-of-motion": {
    formulas: [
      "f_max = μ_s N;  f_k = μ_k N;  Max speed on banked road: v_max = √[Rg(μ + tanθ)/(1 - μ tanθ)]",
      "Pseudo force in non-inertial frame: F_pseudo = -m a_frame",
    ],
    points: [
      "Static friction is self-adjusting up to μ_s N and acts opposite to impending relative motion.",
      "String tension constraint: Σ (T · v) = 0 across inextensible massless strings.",
    ],
    traps: [
      "Do not substitute f = μ_s N blindly—first check if applied force exceeds limiting friction.",
    ],
  },
  "work-energy-and-power": {
    formulas: [
      "W_all = ΔK = K_f - K_i;  F_conservative = -dU/dx;  Instantaneous Power P = F · v",
      "Vertical circle min speed at bottom to complete loop: v_bottom = √(5gR), v_top = √(gR)",
    ],
    points: [
      "Work-Energy Theorem holds in both inertial and non-inertial frames (include pseudo-force work).",
      "Stable equilibrium occurs at potential energy minima (dU/dx = 0 and d²U/dx² > 0).",
    ],
    traps: [
      "String goes slack at top if v_bottom < √(5gR), whereas a rigid rod only needs √(4gR) to reach top.",
    ],
  },
  "center-of-mass-and-collisions": {
    formulas: [
      "r_cm = Σ m_i r_i / Σ m_i;  e = (v₂ - v₁) / (u₁ - u₂)",
      "After 1D elastic collision: v₁ = [(m₁ - m₂)/(m₁ + m₂)]u₁ + [2m₂/(m₁ + m₂)]u₂",
    ],
    points: [
      "If external net force is zero, velocity of center of mass stays constant.",
      "In 2D elastic collision of identical masses (one at rest), particles scatter at 90°.",
    ],
    traps: [
      "Momentum is conserved along the common normal & tangent during collision, but kinetic energy is conserved ONLY when e = 1.",
    ],
  },
  "rotational-motion": {
    formulas: [
      "I = I_cm + Md² (Parallel Axis);  I_z = I_x + I_y (Perpendicular Axis for planar bodies)",
      "Rolling acceleration on incline: a = g sinθ / (1 + I / mR²);  L = Iω + m(r × v)",
    ],
    points: [
      "For pure rolling on a stationary surface, v_cm = ωR and friction does zero net work.",
      "Angular momentum is conserved about any axis where net external torque is zero.",
    ],
    traps: [
      "Perpendicular Axis Theorem applies strictly to flat 2D laminae, never 3D spheres or cylinders.",
    ],
  },
  gravitation: {
    formulas: [
      "g(h) = g(1 - 2h/R) for h ≪ R;  g(d) = g(1 - d/R);  v_escape = √(2GM/R) = √2 v_orbital",
      "Kepler's 3rd Law: T² ∝ r³;  Total satellite energy E = -GMm / (2r)",
    ],
    points: [
      "Gravitational field inside a uniform spherical shell is zero; potential is constant (-GM/R).",
      "Binding energy of an orbiting satellite equals +GMm / (2r).",
    ],
    traps: [
      "Watch signs in potential energy: U = -GMm/r is always negative; ΔU = mgh holds only near Earth's surface.",
    ],
  },
  "mechanical-properties-of-solids": {
    formulas: [
      "Y = (F/A) / (ΔL/L);  B = -ΔP / (ΔV/V);  Elastic Energy Density u = ½ × Stress × Strain = σ² / (2Y)",
    ],
    points: [
      "Elongation of a hanging heavy wire under its own weight: ΔL = MgL / (2AY).",
      "Thermal stress when clamped between rigid walls: σ = Y α ΔT.",
    ],
    traps: [
      "Young's modulus depends only on material and temperature—never on wire length or radius.",
    ],
  },
  "mechanical-properties-of-fluids": {
    formulas: [
      "Bernoulli: P + ½ρv² + ρgh = constant;  Efflux speed v = √(2gh);  Terminal velocity v_T = 2r²(ρ - σ)g / (9η)",
      "Excess pressure: Soap bubble ΔP = 4T/R;  Liquid drop ΔP = 2T/R;  Capillary rise h = 2T cosθ / (ρgr)",
    ],
    points: [
      "Continuity equation A₁v₁ = A₂v₂ applies to steady incompressible fluid flow.",
      "Buoyant force equals weight of displaced fluid and acts through the center of buoyancy.",
    ],
    traps: [
      "Soap bubbles have TWO air-liquid surfaces, giving 4T/R instead of 2T/R.",
    ],
  },
  "thermal-properties-of-matter": {
    formulas: [
      "γ = 3α = (3/2)β;  Conduction: dQ/dt = kA ΔT / L;  Stefan's Law: P = eσAT⁴;  Wien's Law: λ_m T = b",
    ],
    points: [
      "Thermal resistance R_th = L / (kA) adds in series just like electrical resistors.",
      "Newton's Law of Cooling: dT/dt ∝ (T - T₀) holds for small temperature differences.",
    ],
    traps: [
      "In Newton's cooling problems, always use average body temperature (T₁ + T₂)/2 - T₀ in calculations.",
    ],
  },
  "thermodynamics-physics": {
    formulas: [
      "First Law: ΔQ = ΔU + ΔW;  ΔU = n C_v ΔT (valid for ALL processes of an ideal gas)",
      "Adiabatic: PV^γ = const;  W_adiabatic = nR(T₁ - T₂)/(γ - 1);  Carnot η = 1 - T_sink / T_source",
    ],
    points: [
      "Molar heat capacity in polytropic process PV^x = const: C = C_v + R / (1 - x).",
      "Work done equals area enclosed inside a cyclic P-V loop (+ve clockwise, -ve anticlockwise).",
    ],
    traps: [
      "Temperatures in Carnot efficiency η = 1 - T₂/T₁ MUST be in Kelvin, never Celsius.",
    ],
  },
  "kinetic-theory-of-gases": {
    formulas: [
      "v_rms = √(3RT/M);  v_avg = √(8RT/πM);  v_mp = √(2RT/M);  C_v = (f/2)R,  C_p = C_v + R,  γ = 1 + 2/f",
    ],
    points: [
      "Degrees of freedom f: Monoatomic = 3, Diatomic (room temp) = 5, Non-linear polyatomic = 6.",
      "Average translational kinetic energy per molecule is (3/2)k_B T regardless of gas atomicity.",
    ],
    traps: [
      "v_rms > v_avg > v_mp always (ratio ≈ 1.73 : 1.60 : 1.41).",
    ],
  },
  oscillations: {
    formulas: [
      "x = A sin(ωt + φ);  a = -ω²x;  v = ω√(A² - x²);  T_spring = 2π√(m/k);  T_pendulum = 2π√(L/g_eff)",
    ],
    points: [
      "Total mechanical energy E = ½kA² is constant; KE = PE when x = ±A / √2.",
      "Springs in series: 1/k_eq = 1/k₁ + 1/k₂; Springs in parallel: k_eq = k₁ + k₂.",
    ],
    traps: [
      "Frequency of KE and PE oscillation is 2f (twice the SHM displacement frequency f).",
    ],
  },
  waves: {
    formulas: [
      "String speed v = √(T/μ);  Sound in gas v = √(γRT/M);  Doppler: f' = f [(v ± v_o) / (v ∓ v_s)]",
      "Open pipe harmonics: f_n = nv/(2L);  Closed pipe (odd harmonics only): f_n = (2n-1)v/(4L)",
    ],
    points: [
      "Distance between adjacent nodes or antinodes is λ/2; node to antinode is λ/4.",
      "Beat frequency f_beat = |f₁ - f₂|.",
    ],
    traps: [
      "In Doppler formula, numerator signs follow observer motion toward/away from source; denominator signs are opposite.",
    ],
  },
  "electric-charges-and-fields": {
    formulas: [
      "F = kq₁q₂/r²;  Gauss's Law: Φ = ∮ E·dA = q_in / ε₀;  E_dipole(axial) = 2kp/r³,  E_dipole(eq) = kp/r³",
    ],
    points: [
      "Electric field inside a conductor in electrostatic equilibrium is always zero.",
      "Torque on dipole τ = p × E; Potential energy U = -p · E.",
    ],
    traps: [
      "Gauss's Law flux depends ONLY on enclosed charge, though E on the surface depends on all charges.",
    ],
  },
  "electrostatic-potential-and-capacitance": {
    formulas: [
      "C = ε₀A/d;  With dielectric slab t: C = ε₀A / (d - t + t/K);  U = ½CV² = Q²/(2C)",
    ],
    points: [
      "Electric field points in the direction of steepest decrease of potential: E = -∇V.",
      "Battery connected → V stays constant; Battery disconnected → Q stays constant.",
    ],
    traps: [
      "Inserting a dielectric increases stored energy if battery stays connected, but decreases energy if disconnected.",
    ],
  },
  "current-electricity": {
    formulas: [
      "I = n e A v_d;  R = ρL/A;  V = E - Ir (discharging);  Wheatstone balance: P/Q = R/S",
    ],
    points: [
      "Stretching a wire to n times its length increases resistance by n² (since volume stays constant).",
      "Ideal ammeter has zero resistance; ideal voltmeter has infinite resistance.",
    ],
    traps: [
      "When a cell is being CHARGED, terminal voltage is V = E + Ir (greater than EMF E).",
    ],
  },
  "moving-charges-and-magnetism": {
    formulas: [
      "B_wire = μ₀I/(2πr);  B_center_loop = μ₀I/(2R);  B_solenoid = μ₀nI;  F = q(v × B) + qE",
      "Cyclotron radius r = mv/(qB);  Time period T = 2πm/(qB) (independent of speed)",
    ],
    points: [
      "Magnetic force does zero work on a moving charge because F ⊥ v always.",
      "Convert galvanometer to ammeter with low shunt in parallel; to voltmeter with high R in series.",
    ],
    traps: [
      "Parallel currents ATTRACT each other; antiparallel currents REPEL.",
    ],
  },
  "magnetism-and-matter": {
    formulas: [
      "B = μ₀(H + M) = μ₀μ_r H;  χ = μ_r - 1;  Curie's Law (Paramagnetic): χ = C / T",
    ],
    points: [
      "Diamagnetic: χ < 0 (small, temp-independent); Paramagnetic: χ > 0 (small); Ferromagnetic: χ ≫ 1.",
      "Magnetic field lines always form closed continuous loops (∇ · B = 0).",
    ],
    traps: [
      "Cutting a bar magnet along its length halves pole strength m; cutting transversely keeps m unchanged.",
    ],
  },
  "electromagnetic-induction": {
    formulas: [
      "ε = -dΦ_B/dt;  Motional EMF ε = B l v;  Rotating rod ε = ½ B ω L²;  U_inductor = ½ L I²",
    ],
    points: [
      "Lenz's Law opposes the cause producing the flux change (conservation of energy).",
      "At t = 0+, an uncharged inductor acts as an open circuit; at t → ∞, as a zero-resistance wire.",
    ],
    traps: [
      "Motional EMF ε = Blv requires B, l, and v to be mutually perpendicular.",
    ],
  },
  "alternating-current": {
    formulas: [
      "Z = √[R² + (X_L - X_C)²];  Resonance ω₀ = 1/√(LC);  P_avg = V_rms I_rms cosφ,  cosφ = R/Z",
    ],
    points: [
      "At resonance, impedance is minimum (Z = R), current is maximum, and power factor cosφ = 1.",
      "Pure inductor or pure capacitor consumes zero average power (wattless current).",
    ],
    traps: [
      "Always convert peak values V₀, I₀ to RMS (V₀/√2, I₀/√2) before computing average power.",
    ],
  },
  "electromagnetic-waves": {
    formulas: [
      "c = 1/√(μ₀ε₀) = E₀/B₀;  I_avg = ½ ε₀ c E₀²;  Radiation pressure: I/c (absorbed), 2I/c (reflected)",
    ],
    points: [
      "Direction of wave propagation is along E × B.",
      "Order of increasing wavelength: Gamma < X-ray < UV < Visible < IR < Microwave < Radio.",
    ],
    traps: [
      "Displacement current I_d = ε₀ dΦ_E/dt equals conduction current inside a charging capacitor.",
    ],
  },
  "ray-optics-and-optical-instruments": {
    formulas: [
      "Mirror: 1/v + 1/u = 1/f;  Lens: 1/v - 1/u = 1/f = (μ - 1)(1/R₁ - 1/R₂);  Prism: δ = i + e - A",
    ],
    points: [
      "TIR occurs when light travels from denser to rarer medium with angle of incidence i > sin⁻¹(1/μ).",
      "Power of lenses in contact: P = P₁ + P₂ (in Diopters when f is in meters).",
    ],
    traps: [
      "Apply Cartesian sign convention strictly: light travels left-to-right; distances opposite to light are negative.",
    ],
  },
  "wave-optics": {
    formulas: [
      "YDSE Fringe width β = λD/d;  I_res = I₁ + I₂ + 2√(I₁I₂)cosφ;  Brewster's Law: μ = tan(i_p)",
    ],
    points: [
      "Bright fringe: Δx = nλ; Dark fringe: Δx = (2n - 1)λ/2.",
      "Submerging YDSE in liquid of refractive index μ shrinks fringe width to β/μ.",
    ],
    traps: [
      "Slit-width ratio w₁/w₂ equals intensity ratio I₁/I₂ = (a₁/a₂)², NOT amplitude ratio a₁/a₂.",
    ],
  },
  "dual-nature-of-radiation-and-matter": {
    formulas: [
      "K_max = hν - φ₀ = eV₀;  λ_deBroglie = h/p = h/√(2mK) = 12.27 / √V Å (for electrons)",
    ],
    points: [
      "Stopping potential V₀ depends on frequency ν and work function φ₀, NOT on light intensity.",
      "Photoelectric current is directly proportional to incident light intensity (above threshold).",
    ],
    traps: [
      "Use hc ≈ 1240 eV·nm for instant wavelength-to-energy conversions in eV.",
    ],
  },
  atoms: {
    formulas: [
      "r_n = 0.529 n² / Z Å;  v_n = 2.18 × 10⁶ Z / n m/s;  E_n = -13.6 Z² / n² eV",
      "1/λ = R Z² (1/n₁² - 1/n₂²);  Max spectral lines from level n = n(n - 1)/2",
    ],
    points: [
      "Lyman series lies in UV; Balmer in Visible; Paschen/Brackett/Pfund in Infrared.",
      "Kinetic energy K = -E_total; Potential energy U = 2 E_total.",
    ],
    traps: [
      "Don't forget the Z² factor in energy and 1/λ for hydrogen-like ions (He⁺, Li²⁺).",
    ],
  },
  nuclei: {
    formulas: [
      "R = R₀ A^(1/3);  N = N₀ e^(-λt) = N₀ (½)^(t / T_½);  T_½ = ln(2) / λ = 0.693 / λ",
    ],
    points: [
      "Nuclear density is constant (~2.3 × 10¹⁷ kg/m³) and independent of mass number A.",
      "1 u ≈ 931.5 MeV of binding energy.",
    ],
    traps: [
      "Activity A = λN decays exponentially just like N; Q-value = (BE_products - BE_reactants).",
    ],
  },
  "semiconductor-electronics": {
    formulas: [
      "n_e · n_h = n_i² (Mass Action Law);  NAND = NOT(AND);  NOR = NOT(OR)",
    ],
    points: [
      "Zener diode operates in reverse breakdown as a voltage regulator.",
      "p-type: trivalent acceptor impurities (holes majority); n-type: pentavalent donor impurities (electrons majority).",
    ],
    traps: [
      "Ideal forward-biased diode acts as short circuit (0 V); reverse-biased acts as open circuit.",
    ],
  },
};

function buildCardsForChapter(ch: ChapterSyllabusItem, subject: SubjectSlug): ChapterFlashcardDeck {
  const custom = CHAPTER_SPECIFIC_NOTES[ch.slug];
  const topicList = ch.topics.join(" • ");

  const formulas = custom?.formulas ?? [
    `Key Syllabus Pillars: ${topicList}`,
    `Weightage Focus (${ch.weightage_pct}%): Master standard definitions, limiting cases & dimensional checks across ${ch.topics[0]}.`,
  ];

  const points = custom?.points ?? [
    `Core Areas: ${topicList}.`,
    `Revise all standard graphs, exceptions, and sign conventions in ${ch.name} before attempting timed PYQs.`,
  ];

  const traps = custom?.traps ?? [
    `Check units, boundary conditions, and exception cases in ${ch.topics[ch.topics.length - 1] || ch.name}.`,
    `Solve at least 15 recent NTA PYQs from ${ch.name} to lock in speed.`,
  ];

  return {
    slug: ch.slug,
    name: ch.name,
    subject,
    class_level: ch.class_level,
    weightage_pct: ch.weightage_pct,
    cards: [
      { tag: "Core Formulas", front: `${ch.name} — Essential Formulas & Relations`, back: formulas },
      { tag: "Key Concepts & Points", front: `${ch.name} — High-Yield Revision Points`, back: points },
      { tag: "Exam Trap & Shortcut", front: `${ch.name} — Common Mistakes & Shortcuts`, back: traps },
    ],
  };
}

export const ALL_FLASHCARD_DECKS: Record<SubjectSlug, ChapterFlashcardDeck[]> = {
  physics: FULL_SYLLABUS.physics.map((ch) => buildCardsForChapter(ch, "physics")),
  chemistry: FULL_SYLLABUS.chemistry.map((ch) => buildCardsForChapter(ch, "chemistry")),
  mathematics: FULL_SYLLABUS.mathematics.map((ch) => buildCardsForChapter(ch, "mathematics")),
};
// ===== [END SECTION] =====
