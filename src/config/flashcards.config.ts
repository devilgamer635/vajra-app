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

const CHAPTER_DATA: Record<string, { formulas: string[]; points: string[]; traps: string[] }> = {
  // PHYSICS 11TH (15)
  "units-and-measurements": {
    formulas: ["Relative Error in Z = A^p B^q / C^r: ΔZ/Z = p(ΔA/A) + q(ΔB/B) + r(ΔC/C)", "Vernier LC = 1 MSD - 1 VSD; Screw Gauge LC = Pitch / Circular Scale Divisions"],
    points: ["Only quantities with identical dimensions can be added or subtracted.", "Trailing zeros after a decimal point are significant (e.g., 3.400 has 4 sig figs)."],
    traps: ["Percentage errors ALWAYS add even when dividing quantities (A/B).", "Subtract positive zero error and add negative zero error to observed reading."],
  },
  "motion-in-a-straight-line": {
    formulas: ["v = u + at; s = ut + ½at²; v² = u² + 2as; s_nth = u + a(2n - 1)/2", "Equal-distance average speed: v_avg = 2v₁v₂ / (v₁ + v₂)"],
    points: ["Slope of x-t gives velocity; slope of v-t gives acceleration; area under v-t gives displacement.", "Under gravity from rest, distances in successive equal intervals follow 1 : 3 : 5 : 7."],
    traps: ["Constant-a equations fail if a = f(t) or f(x); integrate dv/dt = a or v(dv/dx) = a.", "Split time interval at v = 0 before computing total distance travelled."],
  },
  "motion-in-a-plane": {
    formulas: ["Projectile: T = 2u sinθ / g; H = u² sin²θ / (2g); R = u² sin(2θ) / g", "Trajectory: y = x tanθ - g x² / (2u² cos²θ) = x tanθ (1 - x/R)"],
    points: ["Horizontal velocity u cosθ stays constant throughout flight; at peak, v = u cosθ.", "Complementary angles θ and (90° - θ) yield identical horizontal range R."],
    traps: ["Shortest river crossing time is d / v_br (aim perpendicular to bank), NOT zero drift."],
  },
  "laws-of-motion": {
    formulas: ["f_s(max) = μ_s N; f_k = μ_k N; Banked road v_max = √[Rg(μ + tanθ)/(1 - μ tanθ)]", "Pseudo force in accelerating frame: F_pseudo = -m a_frame"],
    points: ["Static friction adjusts itself up to μ_s N to prevent relative slipping.", "Inextensible string constraint: Σ (T · v) = 0 across connected blocks."],
    traps: ["Verify whether applied force exceeds μ_s N before assuming kinetic friction acts."],
  },
  "work-energy-and-power": {
    formulas: ["W_all = ΔK = K_f - K_i; F_cons = -dU/dx; Instantaneous Power P = F · v", "Vertical circle loop completion (string): v_bottom ≥ √(5gR), v_top ≥ √(gR)"],
    points: ["Work-Energy Theorem holds in both inertial and non-inertial frames (include pseudo work).", "Stable equilibrium: dU/dx = 0 and d²U/dx² > 0."],
    traps: ["A rigid rod needs only v_bottom ≥ √(4gR) to complete a vertical circle, unlike a string (√5gR)."],
  },
  "center-of-mass-and-collisions": {
    formulas: ["r_cm = Σ m_i r_i / Σ m_i; Restitution e = (v₂ - v₁) / (u₁ - u₂)", "1D elastic collision: v₁ = [(m₁ - m₂)/(m₁ + m₂)]u₁ + [2m₂/(m₁ + m₂)]u₂"],
    points: ["If F_ext = 0, v_cm remains constant even during explosions or internal collisions.", "Identical masses colliding elastically in 2D (one at rest) separate at 90°."],
    traps: ["Kinetic energy is conserved ONLY when e = 1; momentum along line of impact is conserved for all e."],
  },
  "rotational-motion": {
    formulas: ["I = I_cm + Md² (Parallel Axis); I_z = I_x + I_y (Perpendicular Axis for 2D lamina)", "Pure rolling incline acceleration: a = g sinθ / (1 + I_cm / mR²); L = Iω + m(r × v)"],
    points: ["In pure rolling on fixed ground, instantaneous contact velocity is zero and static friction does zero work.", "Angular momentum L is conserved about any axis where net external torque τ_ext = 0."],
    traps: ["Perpendicular Axis Theorem NEVER applies to 3D objects like spheres or cylinders."],
  },
  gravitation: {
    formulas: ["g(h) ≈ g(1 - 2h/R) for h ≪ R; g(d) = g(1 - d/R); v_esc = √(2GM/R) = √2 v_orb", "Kepler 3rd Law: T² ∝ r³; Total orbital energy E = -GMm / (2r)"],
    points: ["Inside a uniform spherical shell, gravitational field is 0 and potential is constant (-GM/R).", "Binding energy of an orbiting satellite equals +GMm / (2r)."],
    traps: ["Potential energy U = -GMm/r is negative; ΔU = mgh is valid only when h ≪ R."],
  },
  "mechanical-properties-of-solids": {
    formulas: ["Y = (F/A) / (ΔL/L); B = -ΔP / (ΔV/V); Elastic energy density u = ½ σ ε = σ² / (2Y)"],
    points: ["Elongation of a heavy hanging wire under self-weight: ΔL = MgL / (2AY).", "Thermal stress in a clamped rod: σ = Y α ΔT."],
    traps: ["Young modulus is a material constant—independent of wire length or cross-sectional area."],
  },
  "mechanical-properties-of-fluids": {
    formulas: ["Bernoulli: P + ½ρv² + ρgh = const; Efflux v = √(2gh); Terminal v_T = 2r²(ρ - σ)g / (9η)", "Excess pressure: Bubble ΔP = 4T/R; Drop ΔP = 2T/R; Capillary rise h = 2T cosθ / (ρgr)"],
    points: ["Continuity equation A₁v₁ = A₂v₂ holds for steady, incompressible fluid flow.", "Buoyant force acts upward through the center of gravity of displaced liquid."],
    traps: ["Soap bubbles have TWO liquid-air interfaces, giving ΔP = 4T/R instead of 2T/R."],
  },
  "thermal-properties-of-matter": {
    formulas: ["γ = 3α = (3/2)β; Conduction dQ/dt = kA ΔT / L; Stefan P = eσAT⁴; Wien λ_m T = b"],
    points: ["Thermal resistance R_th = L/(kA) combines in series/parallel like electrical resistors.", "Newton Law of Cooling: dT/dt ∝ (T - T₀) holds for small temperature excess."],
    traps: ["Always use Kelvin (T_C + 273.15) in Stefan-Boltzmann T⁴ and Wien Law equations."],
  },
  "thermodynamics-physics": {
    formulas: ["ΔQ = ΔU + ΔW; ΔU = n C_v ΔT (valid for ALL processes); W_adiabatic = nR(T₁ - T₂)/(γ - 1)", "Polytropic PV^x = const: C = C_v + R / (1 - x); Carnot η = 1 - T_sink / T_source"],
    points: ["Area inside a clockwise P-V cycle is positive work done by gas.", "Isothermal slope (-P/V) is shallower than adiabatic slope (-γP/V)."],
    traps: ["Carnot efficiency depends ONLY on sink and source Kelvin temperatures, never on working gas."],
  },
  "kinetic-theory-of-gases": {
    formulas: ["v_rms = √(3RT/M); v_avg = √(8RT/πM); v_mp = √(2RT/M); C_v = (f/2)R, γ = 1 + 2/f"],
    points: ["Degrees of freedom f: Monoatomic = 3, Diatomic = 5, Non-linear polyatomic = 6.", "Mean translational KE per molecule is (3/2)k_B T for every ideal gas."],
    traps: ["Speed ordering is always v_rms > v_avg > v_mp (1.732 : 1.596 : 1.414)."],
  },
  oscillations: {
    formulas: ["x = A sin(ωt + φ); a = -ω²x; v = ω√(A² - x²); T_spring = 2π√(m/k); T_pend = 2π√(L/g_eff)"],
    points: ["Total energy E = ½kA²; KE = PE at x = ±A/√2.", "Series springs: 1/k_eq = 1/k₁ + 1/k₂; Parallel springs: k_eq = k₁ + k₂."],
    traps: ["KE and PE oscillate at frequency 2f (twice the SHM displacement frequency f)."],
  },
  waves: {
    formulas: ["String v = √(T/μ); Gas v = √(γRT/M); Doppler f_obs = f [(v ± v_o) / (v ∓ v_s)]", "Open pipe: f_n = nv/(2L); Closed pipe (odd harmonics): f_n = (2n-1)v/(4L)"],
    points: ["Node-to-node = λ/2; node-to-antinode = λ/4; Beat frequency = |f₁ - f₂|.", "Closed organ pipe produces ONLY odd harmonics (1st, 3rd, 5th...)."],
    traps: ["In Doppler effect, use relative velocity components along the line joining source and observer."],
  },
  // PHYSICS 12TH (14)
  "electric-charges-and-fields": {
    formulas: ["F = kq₁q₂/r²; Gauss Φ = ∮ E·dA = q_in / ε₀; E_axial = 2kp/r³, E_eq = kp/r³"],
    points: ["Electrostatic field inside a conductor cavity (with no inner charge) is zero.", "Dipole torque τ = p × E; Potential energy U = -p · E."],
    traps: ["Gauss Law flux depends only on q_in, but E at any Gaussian point depends on ALL charges."],
  },
  "electrostatic-potential-and-capacitance": {
    formulas: ["C = ε₀A/d; Dielectric slab t: C = ε₀A / (d - t + t/K); U = ½CV² = Q²/(2C)"],
    points: ["E = -∇V (field points toward decreasing potential and is perpendicular to equipotentials).", "Battery connected → V constant; Battery disconnected → Q constant."],
    traps: ["Inserting a dielectric increases energy if battery stays connected (U ∝ C), but decreases U if disconnected (U ∝ 1/C)."],
  },
  "current-electricity": {
    formulas: ["I = n e A v_d; R = ρL/A; Discharging V = E - Ir; Wheatstone balance: P/Q = R/S"],
    points: ["Stretching a wire to n times length makes R_new = n²R (volume conserved).", "Ideal ammeter R = 0; ideal voltmeter R = ∞."],
    traps: ["During battery charging, terminal potential difference is V = E + Ir (> EMF)."],
  },
  "moving-charges-and-magnetism": {
    formulas: ["B_wire = μ₀I/(2πr); B_loop_center = μ₀I/(2R); B_solenoid = μ₀nI; F = q(v × B)", "Cyclotron r = mv/(qB); Time period T = 2πm/(qB) (independent of velocity)"],
    points: ["Magnetic force is always perpendicular to v, so it never changes speed or kinetic energy.", "Ammeter = galvanometer + low parallel shunt; Voltmeter = galvanometer + high series R."],
    traps: ["Parallel currents ATTRACT; antiparallel currents REPEL (opposite to static charges)."],
  },
  "magnetism-and-matter": {
    formulas: ["B = μ₀(H + M) = μ₀μ_r H; χ = μ_r - 1; Curie Law: χ = C / T"],
    points: ["Diamagnetic: χ < 0 (small, T-independent); Paramagnetic: χ > 0 (small); Ferromagnetic: χ ≫ 1.", "Net magnetic flux through any closed surface is always zero."],
    traps: ["Slicing a magnet along its axis halves pole strength m; slicing transversely keeps m same."],
  },
  "electromagnetic-induction": {
    formulas: ["ε = -dΦ_B/dt; Motional EMF ε = Blv; Rotating rod ε = ½BωL²; U_L = ½LI²"],
    points: ["Induced charge q_ind = ΔΦ / R is independent of how fast flux changes.", "Uncharged inductor acts as open circuit at t = 0+ and short circuit at t → ∞."],
    traps: ["Motional EMF ε = Blv requires B, l, and v to be mutually perpendicular."],
  },
  "alternating-current": {
    formulas: ["Z = √[R² + (X_L - X_C)²]; Resonance ω₀ = 1/√(LC); P_avg = V_rms I_rms cosφ, cosφ = R/Z"],
    points: ["At resonance, Z = R (minimum), current is maximum, and V_L cancels V_C.", "Pure L or C draws wattless current (cosφ = 0 → zero average power)."],
    traps: ["Always divide peak values V₀, I₀ by √2 before calculating V_rms, I_rms, or power."],
  },
  "electromagnetic-waves": {
    formulas: ["c = 1/√(μ₀ε₀) = E₀/B₀; I_avg = ½ε₀cE₀²; Radiation pressure = I/c (absorbed), 2I/c (reflected)"],
    points: ["Propagation direction is along E × B; E and B oscillate in phase.", "Wavelength order: Gamma < X-ray < UV < Visible < IR < Microwave < Radio."],
    traps: ["Inside a charging capacitor, displacement current I_d = ε₀ dΦ_E/dt equals wire conduction current."],
  },
  "ray-optics-and-optical-instruments": {
    formulas: ["Mirror: 1/v + 1/u = 1/f; Lens: 1/v - 1/u = 1/f = (μ - 1)(1/R₁ - 1/R₂); Prism: δ = i + e - A"],
    points: ["TIR requires denser-to-rarer incidence with angle i > sin⁻¹(n_rarer / n_denser).", "Equivalent focal length in contact: 1/f_eq = 1/f₁ + 1/f₂."],
    traps: ["Follow Cartesian sign convention strictly: distances measured against incident light are negative."],
  },
  "wave-optics": {
    formulas: ["YDSE β = λD/d; I_res = I₁ + I₂ + 2√(I₁I₂)cosφ; Brewster Law: μ = tan(i_p)"],
    points: ["Bright fringe: Δx = nλ; Dark fringe: Δx = (2n - 1)λ/2.", "Immersing YDSE in refractive index μ reduces fringe width to β/μ."],
    traps: ["Slit-width ratio w₁/w₂ equals intensity ratio I₁/I₂ = (a₁/a₂)², NOT amplitude ratio."],
  },
  "dual-nature-of-radiation-and-matter": {
    formulas: ["K_max = hν - φ₀ = eV₀; λ_dB = h/p = h/√(2mK) = 12.27 / √V Å (electrons)"],
    points: ["Stopping potential V₀ depends on frequency ν and work function φ₀, independent of intensity.", "Saturation photocurrent scales linearly with light intensity for ν > ν₀."],
    traps: ["Remember hc ≈ 1240 eV·nm for rapid wavelength-to-eV calculations."],
  },
  atoms: {
    formulas: ["r_n = 0.529 n²/Z Å; v_n = 2.18×10⁶ Z/n m/s; E_n = -13.6 Z²/n² eV; 1/λ = RZ²(1/n₁² - 1/n₂²)"],
    points: ["Lyman (n₁=1) is UV; Balmer (n₁=2) is Visible; Paschen/Brackett/Pfund are IR.", "K = -E_total and U = 2 E_total in Bohr orbits."],
    traps: ["Include Z² in energy and Rydberg formula for He⁺ (Z=2) and Li²⁺ (Z=3)."],
  },
  nuclei: {
    formulas: ["R = R₀ A^(1/3); N = N₀ e^(-λt) = N₀ (½)^(t / T_½); T_½ = 0.693 / λ; 1 u ≈ 931.5 MeV"],
    points: ["Nuclear density (~2.3 × 10¹⁷ kg/m³) is nearly constant for all nuclei.", "Q-value = (BE_products - BE_reactants) = (m_reactants - m_products)c²."],
    traps: ["Mean life τ = 1/λ = T_½ / 0.693 = 1.44 T_½ (longer than half-life)."],
  },
  "semiconductor-electronics": {
    formulas: ["n_e · n_h = n_i²; NAND = NOT(AND); NOR = NOT(OR); De Morgan: (A+B)_bar = A_bar · B_bar"],
    points: ["Zener diode regulates voltage in reverse breakdown region.", "p-type uses trivalent acceptor (B, Al, In); n-type uses pentavalent donor (P, As, Sb)."],
    traps: ["Check diode biasing polarity first: reverse-biased ideal diode blocks current completely."],
  },
  // CHEMISTRY 11TH (14)
  "some-basic-concepts-of-chemistry": {
    formulas: ["n = m/M = N/N_A = V_STP/22.4 L; Molarity M = n_solute / V_L; Molality m = n_solute / W_kg(solvent)", "M₁V₁ = M₂V₂ (dilution); M = (10 × %w/w × d) / M_solute"],
    points: ["Molality (m) and mole fraction (χ) are temperature-independent; Molarity (M) varies with T.", "Limiting reagent has the smallest ratio of (moles / stoichiometric coefficient)."],
    traps: ["At STP (1 bar, 273.15 K), 1 mole ideal gas occupies 22.7 L (or 22.4 L at 1 atm)."],
  },
  "structure-of-atom": {
    formulas: ["Δx · Δp ≥ h/(4π); Radial nodes = n - l - 1; Angular nodes = l; Total nodes = n - 1"],
    points: ["Aufbau order follows (n + l) rule; lower n fills first when (n + l) ties.", "Half-filled (d⁵) and fully-filled (d¹⁰) subshells gain extra exchange energy stability (Cr, Cu)."],
    traps: ["For transition metal cations (e.g. Fe²⁺), electrons are removed FIRST from 4s before 3d."],
  },
  "classification-of-elements-and-periodicity": {
    formulas: ["Z_eff = Z - σ (Slater Rules); Mulliken EN = (IE + EA) / 2"],
    points: ["Across a period: atomic radius decreases; IE and EN increase. Down a group: radius increases.", "Diagonal relationships: Li–Mg, Be–Al, B–Si."],
    traps: ["IE₁ order in Period 2: B < Be and O < N; Electron gain enthalpy magnitude: Cl > F and S > O."],
  },
  "chemical-bonding-and-molecular-structure": {
    formulas: ["Steric No. = ½(V + M - C + A); Bond Order = ½(N_b - N_a); % Ionic = 16|ΔEN| + 3.5(ΔEN)²"],
    points: ["MOT up to N₂ (≤14 e⁻): σ1s < σ*1s < σ2s < σ*2s < (π2p_x = π2p_y) < σ2p_z.", "From O₂ onward (>14 e⁻): σ2p_z lies BELOW (π2p_x = π2p_y)."],
    traps: ["O₂ and B₂ are paramagnetic (2 unpaired e⁻); CO, NO⁺, CN⁻ are isoelectronic with N₂ (BO = 3)."],
  },
  "chemical-thermodynamics": {
    formulas: ["ΔH = ΔU + Δn_g RT; ΔG = ΔH - TΔS; ΔG° = -RT ln K = -2.303 RT log K"],
    points: ["Spontaneous process at constant T, P requires ΔG < 0.", "ΔH_reaction = Σ BE(reactants) - Σ BE(products) = Σ ΔH_f°(products) - Σ ΔH_f°(reactants)."],
    traps: ["Δn_g counts ONLY gaseous products minus gaseous reactants—ignore solids and liquids."],
  },
  equilibrium: {
    formulas: ["K_p = K_c (RT)^Δn_g; pH = pK_a + log([Salt]/[Acid]); K_w = [H⁺][OH⁻] = 10⁻¹⁴ (25°C)"],
    points: ["Adding an inert gas at constant volume has NO effect on equilibrium position.", "Salt of weak acid + weak base: pH = 7 + ½(pK_a - pK_b) (concentration-independent)."],
    traps: ["For 10⁻⁸ M HCl, include water [H⁺] = 10⁻⁷ M → pH ≈ 6.98 (never 8!)."],
  },
  "redox-reactions": {
    formulas: ["Equivalent weight E = Molar mass / n-factor; N₁V₁ = N₂V₂; Normality = Molarity × n-factor"],
    points: ["KMnO₄ n-factor: 5 in acidic (Mn²⁺), 3 in neutral (MnO₂), 1 in strongly basic (MnO₄²⁻).", "K₂Cr₂O₇ in acidic medium always has n-factor = 6 (Cr₂O₇²⁻ → 2Cr³⁺)."],
    traps: ["In CrO₅ (butterfly peroxide), Cr oxidation state is +6 (four O at -1, one O at -2), NOT +10."],
  },
  "p-block-elements-11": {
    formulas: ["Boric acid: B(OH)₃ + H₂O ⇌ [B(OH)₄]⁻ + H⁺ (monobasic Lewis acid); Borax: Na₂[B₄O₅(OH)₄]·8H₂O"],
    points: ["Inert pair effect stabilizes +1 in Tl (Group 13) and +2 in Pb (Group 14).", "Diborane (B₂H₆) has four 2c-2e terminal B–H bonds and two 3c-2e banana B–H–B bridges."],
    traps: ["Boric acid is a monobasic Lewis acid (accepts OH⁻), NOT a proton donor."],
  },
  "organic-chemistry-basic-principles": {
    formulas: ["Hückel Aromaticity: Planar, cyclic, conjugated with (4n + 2) π electrons (2, 6, 10, 14...)"],
    points: ["Carbocation & radical stability: 3° > 2° > 1° > CH₃⁺ (stabilized by +I and hyperconjugation).", "Carbanion stability: CH₃⁻ > 1° > 2° > 3° (stabilized by -I and -M/-R groups)."],
    traps: ["Anti-aromatic systems (4n π electrons, planar cyclic) are LESS stable than open-chain analogs."],
  },
  hydrocarbons: {
    formulas: ["Markovnikov Addition: H⁺ adds to carbon with more H; Peroxide gives anti-Markovnikov ONLY with HBr"],
    points: ["Ozonolysis (O₃ / Zn-H₂O) cleaves C=C into aldehydes/ketones; oxidative O₃/H₂O₂ gives carboxylic acids.", "Terminal alkynes react with NaNH₂ or ammoniacal AgNO₃ (white ppt) / Cu₂Cl₂ (red ppt)."],
    traps: ["Peroxide effect (anti-Markovnikov) works ONLY for HBr—never for HCl or HI."],
  },
  "states-of-matter": {
    formulas: ["PV = nRT; van der Waals: (P + an²/V²)(V - nb) = nRT; Graham Diffusion: r₁/r₂ = √(M₂/M₁)"],
    points: ["Compressibility factor Z = PV/(nRT): Z = 1 (ideal), Z < 1 (attractive), Z > 1 (repulsive).", "Boyle temperature T_B = a / (Rb)."],
    traps: ["Higher van der Waals a means stronger intermolecular attraction and easier liquefaction (NH₃ > N₂)."],
  },
  hydrogen: {
    formulas: ["Volume strength of H₂O₂ = 11.2 × Molarity = 5.6 × Normality"],
    points: ["Temporary hardness removed by boiling or Clark method; permanent by washing soda/zeolite.", "H₂O₂ has an open-book non-planar structure and acts as both oxidizing and reducing agent."],
    traps: ["In H₂O₂, oxygen has oxidation state -1; disproportionates to H₂O + ½O₂."],
  },
  "s-block-elements": {
    formulas: ["Solvay Process: NaCl + NH₃ + CO₂ + H₂O → NaHCO₃↓ + NH₄Cl; 2NaHCO₃ → Na₂CO₃ + H₂O + CO₂"],
    points: ["Alkali metals in liquid NH₃ give deep blue paramagnetic solutions (ammoniated electrons).", "Thermal stability of carbonates & nitrates increases down Group 1 and Group 2."],
    traps: ["K₂CO₃ cannot be made by Solvay process because KHCO₃ is too soluble to precipitate."],
  },
  "environmental-chemistry": {
    formulas: ["Clean rainwater pH ≈ 5.6 (dissolved CO₂); Acid rain pH < 5.6 (H₂SO₄ & HNO₃)"],
    points: ["Classical smog is reducing (SO₂ + smoke); Photochemical smog is oxidizing (NO₂ + O₃ + PAN).", "BOD < 5 ppm indicates clean water; BOD > 17 ppm indicates heavily polluted water."],
    traps: ["Stratospheric O₃ protects from UV, whereas tropospheric O₃ is a harmful photochemical pollutant."],
  },
  // CHEMISTRY 12TH (16)
  solutions: {
    formulas: ["ΔT_b = i K_b m; ΔT_f = i K_f m; π = i C R T; i = 1 + (n - 1)α (dissociation)"],
    points: ["Positive deviation from Raoult Law (ethanol + acetone) forms minimum-boiling azeotrope.", "Negative deviation (HNO₃ + water, CHCl₃ + acetone) forms maximum-boiling azeotrope."],
    traps: ["For dimerization (e.g. benzoic acid in benzene), i = 1 - α/2 (i < 1)."],
  },
  electrochemistry: {
    formulas: ["E_cell = E°_cell - (0.0591 / n) log Q (at 298 K); ΔG° = -n F E°_cell; Λ°_m = ν₊λ°₊ + ν₋λ°₋"],
    points: ["At equilibrium, E_cell = 0 and Q = K_c → E°_cell = (0.0591 / n) log K_c.", "Dilution increases molar conductivity Λ_m sharply for weak electrolytes and gradually for strong ones."],
    traps: ["E°_cell is an intensive property—NEVER multiply E° by stoichiometric coefficients when balancing."],
  },
  "chemical-kinetics": {
    formulas: ["Zero order: [A] = [A]₀ - kt, t_½ = [A]₀/(2k); First order: k = (2.303/t) log([A]₀/[A]), t_½ = 0.693/k", "Arrhenius: k = A e^(-E_a / RT); log(k₂/k₁) = (E_a / 2.303 R)(1/T₁ - 1/T₂)"],
    points: ["First-order half-life is completely independent of initial concentration.", "Catalyst lowers E_a equally for forward and backward reactions without altering ΔH or K_eq."],
    traps: ["Order is experimentally determined and can be zero or fractional; molecularity is always a positive integer."],
  },
  "d-and-f-block-elements": {
    formulas: ["Spin-only magnetic moment: μ = √[n(n + 2)] BM (n = number of unpaired electrons)"],
    points: ["Lanthanoid contraction causes 4d and 5d series (e.g. Zr & Hf) to have nearly identical radii.", "Cr²⁺ is a strong reducing agent (d⁴ → half-filled t₂g³ in water); Mn³⁺ is strongly oxidizing (d⁴ → d⁵)."],
    traps: ["KMnO₄ is intensely purple due to Ligand-to-Metal Charge Transfer (LMCT), even though Mn⁷⁺ is d⁰."],
  },
  "coordination-compounds": {
    formulas: ["Octahedral CFSE = (-0.4 x + 0.6 y)Δ₀ + P; Δ_t ≈ (4/9)Δ₀"],
    points: ["Strong-field ligands (CO, CN⁻, en, NH₃) cause pairing (low spin); weak-field (I⁻, Br⁻, Cl⁻, F⁻, H₂O) give high spin.", "[Ma₂b₂] square planar shows 2 geometrical isomers; [M(AA)₂a₂] shows optical isomerism in cis form."],
    traps: ["Tetrahedral complexes [Ma₂b₂] NEVER show geometrical isomerism because all 4 positions are equidistant."],
  },
  "p-block-elements-12": {
    formulas: ["Ostwald: 4NH₃ + 5O₂ → 4NO + 6H₂O; Contact: 2SO₂ + O₂ ⇌ 2SO₃ (V₂O₅ catalyst)"],
    points: ["Bond dissociation enthalpy of halogens: Cl₂ > Br₂ > F₂ > I₂ (F₂ is weak due to lone-pair repulsion).", "Acidic strength of HF < HCl < HBr < HI; Thermal stability NH₃ > PH₃ > AsH₃ > SbH₃."],
    traps: ["XeF₄ is square planar (sp³d², 2 lone pairs); XeF₂ is linear (sp³d, 3 lone pairs)."],
  },
  "haloalkanes-and-haloarenes": {
    formulas: ["SN2 Rate ∝ [R–X][Nu⁻] (1° > 2° > 3°, Walden inversion); SN1 Rate ∝ [R–X] (3° > 2° > 1°, racemization)"],
    points: ["Polar aprotic solvents (DMSO, DMF, acetone) accelerate SN2; polar protic (H₂O, ROH) favor SN1.", "Aryl and vinyl halides resist SN1/SN2 due to partial C–X double bond character."],
    traps: ["AgCN gives isocyanide (R–NC) as major product; KCN gives cyanide (R–CN)."],
  },
  "alcohols-phenols-and-ethers": {
    formulas: ["Acidity: p-Nitrophenol > Phenol > H₂O > ROH > HC≡CH; Lucas Test: 3° (immediate) > 2° (5 min) > 1° (no turbidity)"],
    points: ["Reimer-Tiemann (CHCl₃ + NaOH) introduces –CHO ortho to phenol; Kolbe (CO₂ + NaOH) gives salicylic acid.", "Williamson ether synthesis requires a 1° alkyl halide with alkoxide (3° halide undergoes E2 elimination)."],
    traps: ["Anisole + HI gives Phenol + CH₃I (never iodobenzene + methanol, because Ar–O bond resists cleavage)."],
  },
  "aldehydes-ketones-and-carboxylic-acids": {
    formulas: ["Nucleophilic addition reactivity: HCHO > RCHO > R₂CO (steric & electronic effects)"],
    points: ["Tollens & Fehling tests oxidize aldehydes (aromatic aldehydes give Tollens +ve, Fehling -ve).", "Aldol condensation requires α-H; Cannizzaro disproportionation happens when NO α-H is present."],
    traps: ["Haloform test (I₂/NaOH) is positive for CH₃–C(=O)– and CH₃–CH(OH)– groups (including ethanol & acetaldehyde)."],
  },
  amines: {
    formulas: ["Gas-phase basicity: 3° > 2° > 1° > NH₃; Aqueous (Ethyl): 2° > 3° > 1° > NH₃; (Methyl): 2° > 1° > 3° > NH₃"],
    points: ["Carbylamine test (CHCl₃ + alc. KOH) gives foul-smelling isocyanide ONLY with 1° aliphatic/aromatic amines.", "Hinsberg reagent (PhSO₂Cl): 1° gives alkali-soluble sulfonamide; 2° gives insoluble; 3° no reaction."],
    traps: ["Gabriel phthalimide synthesis prepares ONLY 1° aliphatic amines—never aniline."],
  },
  biomolecules: {
    formulas: ["Sucrose (non-reducing) → Glucose + Fructose; Maltose (reducing) → 2 Glucose; Lactose → Galactose + Glucose"],
    points: ["All amino acids except Glycine are optically active and have L-configuration.", "DNA bases: A=T (2 H-bonds), G≡C (3 H-bonds); RNA replaces Thymine with Uracil."],
    traps: ["Sucrose is non-reducing because both anomeric carbons (C1 of glucose, C2 of fructose) are locked in glycosidic linkage."],
  },
  "principles-related-to-practical-chemistry": {
    formulas: ["Brown ring complex: [Fe(H₂O)₅(NO)]²⁺ (confirms NO₃⁻); Prussian blue: Fe₄[Fe(CN)₆]₃"],
    points: ["Group I cations (Pb²⁺, Ag⁺, Hg₂²⁺) precipitate as chlorides with dil. HCl; Group II as sulfides in acidic H₂S.", "Lassaigne extract converts covalent N, S, X into ionic NaCN, Na₂S, NaX."],
    traps: ["Chromyl chloride test (orange-red CrO₂Cl₂ vapors) is NOT given by covalent chlorides like AgCl, HgCl₂, PbCl₂."],
  },
  "solid-state": {
    formulas: ["Density ρ = (Z × M) / (a³ × N_A); Packing efficiency: SC = 52.4%, BCC = 68%, FCC/CCP = 74%"],
    points: ["In FCC with N atoms: Octahedral voids = N, Tetrahedral voids = 2N.", "Schottky defect lowers density (NaCl, KCl); Frenkel defect keeps density unchanged (AgCl, ZnS)."],
    traps: ["Nearest-neighbor distance: SC = a, BCC = (√3/2)a, FCC = a/√2."],
  },
  "surface-chemistry": {
    formulas: ["Freundlich Adsorption Isotherm: x/m = k P^(1/n) (n ≥ 1); log(x/m) = log k + (1/n) log P"],
    points: ["Hardy-Schulze Rule: Higher valency of flocculating ion → greater coagulating power (Al³⁺ > Ba²⁺ > Na⁺).", "Physisorption decreases with temperature; chemisorption first increases then decreases."],
    traps: ["Gold number is INVERSELY proportional to protective power of a lyophilic colloid."],
  },
  metallurgy: {
    formulas: ["Ellingham Diagram: ΔG° = ΔH° - TΔS° (below intersection temperature, lower metal reduces upper oxide)"],
    points: ["Froth flotation concentrates sulfide ores using pine oil (collector) and xanthates.", "Mond process refines Ni via Ni(CO)₄; van Arkel refines Zr/Ti via volatile iodides."],
    traps: ["Calcination heats carbonate/hydrated ores in limited air; Roasting heats sulfide ores in excess air."],
  },
  "polymers-and-everyday-life": {
    formulas: ["Nylon-6,6 = Hexamethylenediamine + Adipic acid; Nylon-6 = Caprolactam; Buna-S = 1,3-Butadiene + Styrene"],
    points: ["PHBV and Nylon-2-nylon-6 are biodegradable polymers.", "Aspirin (acetylsalicylic acid) acts as both analgesic and antipyretic, and prevents blood clotting."],
    traps: ["Bakelite and Melamine-formaldehyde are thermosetting cross-linked polymers (cannot be remelted)."],
  },
  // MATHEMATICS 11TH (15)
  "sets-relations-and-functions": {
    formulas: ["n(A ∪ B) = n(A) + n(B) - n(A ∩ B); Total relations from A(m) to B(n) = 2^(mn); Functions = n^m"],
    points: ["Reflexive: (a,a) ∈ R ∀ a; Symmetric: (a,b) ∈ R ⇒ (b,a) ∈ R; Transitive: (a,b),(b,c) ∈ R ⇒ (a,c) ∈ R.", "Even function: f(-x) = f(x); Odd function: f(-x) = -f(x)."],
    traps: ["Check domain restrictions (denominator ≠ 0, even root ≥ 0, log argument > 0) BEFORE simplifying expressions."],
  },
  "complex-numbers-and-quadratic-equations": {
    formulas: ["z = r(cosθ + i sinθ) = r e^(iθ); |z₁ + z₂| ≤ |z₁| + |z₂|; 1 + ω + ω² = 0, ω³ = 1", "Quadratic ax² + bx + c = 0: α + β = -b/a, αβ = c/a, D = b² - 4ac"],
    points: ["Rotation theorem: (z₃ - z₁)/(z₂ - z₁) = (|z₃ - z₁|/|z₂ - z₁|) e^(iα).", "For real coefficients, complex roots and irrational roots (a + √b) occur in conjugate pairs."],
    traps: ["Principal argument θ lies strictly in (-π, π]—adjust quadrant signs of Re(z) and Im(z)."],
  },
  "permutations-and-combinations": {
    formulas: ["ⁿP_r = n!/(n - r)!; ⁿC_r = n!/[r!(n - r)!]; Circular permutations = (n - 1)!", "Non-negative integer solutions of x₁ + x₂ + ... + x_r = n: ⁿ⁺ʳ⁻¹C_(r-1)"],
    points: ["Derangement D_n = n! [1 - 1/1! + 1/2! - ... + (-1)^n / n!] (D₃ = 2, D₄ = 9, D₅ = 44).", "Positive integer solutions (x_i ≥ 1) of sum = n: ⁿ⁻¹C_(r-1)."],
    traps: ["Divide by k! when distributing distinct items into k identical/unlabelled groups."],
  },
  "binomial-theorem": {
    formulas: ["T_(r+1) = ⁿC_r x^(n-r) y^r; Σ ⁿC_r = 2^n; Σ (-1)^r ⁿC_r = 0; Sum of odd/even coeffs = 2^(n-1)"],
    points: ["Greatest binomial coefficient is ⁿC_(n/2) (n even) or ⁿC_((n±1)/2) (n odd).", "To find term independent of x, equate net exponent of x in T_(r+1) to zero."],
    traps: ["General term is T_(r+1), NOT T_r—always shift index by 1 when finding the k-th term."],
  },
  "sequences-and-series": {
    formulas: ["AP: S_n = (n/2)[2a + (n-1)d]; GP: S_n = a(r^n - 1)/(r - 1), S_∞ = a/(1 - r) for |r| < 1", "AM ≥ GM ≥ HM (for positive real numbers); Σk² = n(n+1)(2n+1)/6, Σk³ = [n(n+1)/2]²"],
    points: ["Method of differences telescopes terms when T_n = V_n - V_(n-1).", "AGP sum uses multiplication by common ratio r followed by subtraction."],
    traps: ["AM ≥ GM holds ONLY when every term is strictly positive."],
  },
  "trigonometric-functions": {
    formulas: ["sin(A±B) = sinA cosB ± cosA sinB; cos(2θ) = 1 - 2sin²θ = 2cos²θ - 1; 1 + tan²θ = sec²θ", "General solutions: sinθ = sinα ⇒ θ = nπ + (-1)^n α; cosθ = cosα ⇒ θ = 2nπ ± α"],
    points: ["Range of a sinθ + b cosθ is [-√(a² + b²), +√(a² + b²)].", "Sine Rule: a/sinA = b/sinB = c/sinC = 2R."],
    traps: ["Discard extraneous roots that make tanθ, secθ, cotθ, or cosecθ undefined."],
  },
  "straight-lines": {
    formulas: ["Slope m = (y₂ - y₁)/(x₂ - x₁); Point-line distance d = |ax₁ + by₁ + c| / √(a² + b²)", "Angle between lines: tanθ = |(m₁ - m₂)/(1 + m₁m₂)|; Parallel lines distance = |c₁ - c₂|/√(a² + b²)"],
    points: ["Centroid G divides orthocenter H and circumcenter O in ratio 2 : 1 (HG : GO = 2 : 1).", "Family of lines passing through intersection of L₁ = 0 and L₂ = 0: L₁ + λL₂ = 0."],
    traps: ["Ensure coefficients of x and y are identical before applying |c₁ - c₂|/√(a² + b²) for parallel lines."],
  },
  circles: {
    formulas: ["x² + y² + 2gx + 2fy + c = 0: Center (-g, -f), Radius r = √(g² + f² - c)", "Tangent length from (x₁, y₁): L = √S₁; Radical axis of two circles: S₁ - S₂ = 0"],
    points: ["Condition for orthogonality of two circles: 2g₁g₂ + 2f₁f₂ = c₁ + c₂.", "Chord of contact from external point (x₁, y₁) has equation T = 0."],
    traps: ["Make coefficients of x² and y² equal to 1 before reading center (-g, -f) or taking S₁ - S₂ = 0."],
  },
  "conic-sections": {
    formulas: ["Parabola y² = 4ax: Focus (a,0), Directrix x = -a, Latus Rectum = 4a; Focal chord t₁t₂ = -1", "Ellipse x²/a² + y²/b² = 1 (a > b): b² = a²(1 - e²), LR = 2b²/a; Hyperbola: b² = a²(e² - 1)"],
    points: ["Slope form of tangent: Parabola y = mx + a/m; Ellipse y = mx ± √(a²m² + b²).", "Director circle of ellipse: x² + y² = a² + b²; of hyperbola: x² + y² = a² - b²."],
    traps: ["Check whether a > b (horizontal major axis) or b > a (vertical major axis) in ellipse equations."],
  },
  "limits-and-derivatives": {
    formulas: ["lim(x→0) sinx/x = 1; lim(x→0) (e^x - 1)/x = 1; lim(x→0) ln(1+x)/x = 1; lim(x→0) (1+x)^(1/x) = e", "1^∞ form: lim f(x)^g(x) = exp[ lim g(x)(f(x) - 1) ]"],
    points: ["L Hopital Rule applies ONLY to 0/0 and ∞/∞ indeterminate forms.", "Standard series expansions (sinx, cosx, e^x, ln(1+x)) solve multi-term 0/0 limits effortlessly."],
    traps: ["Verify that numerator and denominator actually approach 0 or ∞ before applying L Hopital Rule."],
  },
  statistics: {
    formulas: ["Variance σ² = (1/n) Σ(x_i - x_mean)² = [(1/n) Σx_i²] - x_mean²; Standard Deviation σ = √(Variance)"],
    points: ["Adding/subtracting a constant k shifts Mean by k, leaving Variance and SD unchanged.", "Multiplying every observation by k scales Mean by k, SD by |k|, and Variance by k²."],
    traps: ["Variance scales by k² (not k) when observations are multiplied by constant k."],
  },
  "probability-11": {
    formulas: ["P(A ∪ B) = P(A) + P(B) - P(A ∩ B); P(A_bar ∩ B_bar) = 1 - P(A ∪ B)"],
    points: ["Mutually exclusive events: P(A ∩ B) = 0; Independent events: P(A ∩ B) = P(A)P(B).", "Odds in favor = P(E) : P(E_bar); Odds against = P(E_bar) : P(E)."],
    traps: ["Mutually exclusive events with non-zero probabilities are NEVER independent."],
  },
  "linear-inequalities": {
    formulas: ["|x| ≤ a ⇔ -a ≤ x ≤ a; |x| ≥ a ⇔ x ≤ -a or x ≥ a (for a > 0)"],
    points: ["Wavy Curve Method: factorize numerator & denominator, plot critical points, alternate signs across odd-power roots.", "Even-power factors (x - c)²ⁿ do NOT flip sign across x = c."],
    traps: ["NEVER cross-multiply an inequality by an expression containing x whose sign is unknown."],
  },
  "mathematical-reasoning": {
    formulas: ["p ⇒ q ≡ ~p ∨ q; Contrapositive of (p ⇒ q) is (~q ⇒ ~p); Negation ~(p ⇒ q) ≡ p ∧ ~q"],
    points: ["A statement and its contrapositive are always logically equivalent.", "De Morgan Laws: ~(p ∧ q) ≡ ~p ∨ ~q and ~(p ∨ q) ≡ ~p ∧ ~q."],
    traps: ["Converse (q ⇒ p) and Inverse (~p ⇒ ~q) are NOT equivalent to the original implication (p ⇒ q)."],
  },
  "introduction-to-3d-geometry": {
    formulas: ["Distance = √[(x₂-x₁)² + (y₂-y₁)² + (z₂-z₁)²]; Section ratio m:n = ((mx₂+nx₁)/(m+n), ...)"],
    points: ["Centroid of triangle in 3D: ((x₁+x₂+x₃)/3, (y₁+y₂+y₃)/3, (z₁+z₂+z₃)/3).", "xy-plane divides segment joining (x₁,y₁,z₁) and (x₂,y₂,z₂) in ratio -z₁ : z₂."],
    traps: ["Negative division ratio indicates external division of the line segment."],
  },
  // MATHEMATICS 12TH (13)
  "relations-and-functions-12": {
    formulas: ["Bijective functions from set A(n) to set A(n) = n!; f⁻¹(f(x)) = x"],
    points: ["Strictly monotonic functions (f_prime(x) > 0 or < 0 throughout domain) are always one-one (injective).", "Onto (surjective) requires Range(f) = Codomain(f)."],
    traps: ["A function is invertible if and only if it is BOTH one-one and onto (bijective)."],
  },
  "inverse-trigonometric-functions": {
    formulas: ["sin⁻¹x + cos⁻¹x = π/2 (x ∈ [-1,1]); tan⁻¹x + cot⁻¹x = π/2 (x ∈ ℝ); sec⁻¹x + cosec⁻¹x = π/2", "tan⁻¹x + tan⁻¹y = tan⁻¹[(x + y)/(1 - xy)] when xy < 1"],
    points: ["Principal ranges: sin⁻¹x ∈ [-π/2, π/2], cos⁻¹x ∈ [0, π], tan⁻¹x ∈ (-π/2, π/2).", "sin⁻¹(-x) = -sin⁻¹x, whereas cos⁻¹(-x) = π - cos⁻¹x."],
    traps: ["When xy > 1 (x, y > 0), tan⁻¹x + tan⁻¹y = π + tan⁻¹[(x + y)/(1 - xy)] (add π!)."],
  },
  matrices: {
    formulas: ["A(adj A) = (adj A)A = |A|I_n; A⁻¹ = (adj A) / |A|; |adj A| = |A|^(n-1); (AB)⁻¹ = B⁻¹A⁻¹"],
    points: ["Every square matrix A can be uniquely written as ½(A + Aᵀ) [symmetric] + ½(A - Aᵀ) [skew-symmetric].", "Skew-symmetric matrix of odd order always has determinant zero."],
    traps: ["Matrix multiplication is NOT commutative (AB ≠ BA in general), so (A + B)² = A² + AB + BA + B²."],
  },
  determinants: {
    formulas: ["|kA| = k^n |A| (for n × n matrix); |A⁻¹| = 1/|A|; |adj(adj A)| = |A|^((n-1)²)"],
    points: ["Cramer Rule: Δ ≠ 0 ⇒ unique solution; Δ = 0 and Δ₁=Δ₂=Δ₃=0 ⇒ infinite or no solution.", "Homogeneous system AX = 0 has non-trivial solutions iff |A| = 0."],
    traps: ["Factoring a scalar k out of a 3 × 3 determinant multiplies outside by k³, not k."],
  },
  "continuity-and-differentiability": {
    formulas: ["Continuous at x = a ⇔ LHL = RHL = f(a); Differentiable at x = a ⇔ LHD = RHD (finite)"],
    points: ["Differentiability always implies continuity, but continuity does NOT imply differentiability (e.g. |x| at 0).", "Use logarithmic differentiation for variable-base variable-exponent functions y = [f(x)]^g(x)."],
    traps: ["Parametric second derivative d²y/dx² = (d/dt(dy/dx)) ÷ (dx/dt)—never divide d²y/dt² by d²x/dt²."],
  },
  "application-of-derivatives": {
    formulas: ["Tangent slope = dy/dx; Normal slope = -dx/dy; Local extremum: f_prime(c) = 0 (f_double_prime < 0 max, > 0 min)"],
    points: ["Rolle Theorem: f(a) = f(b) ⇒ ∃ c ∈ (a,b) with f_prime(c) = 0.", "Lagrange MVT: f_prime(c) = [f(b) - f(a)] / (b - a)."],
    traps: ["Always check endpoint values f(a) and f(b) alongside critical points when finding global max/min on [a, b]."],
  },
  "indefinite-integrals": {
    formulas: ["∫ u dv = uv - ∫ v du (ILATE order); ∫ e^x [f(x) + f_prime(x)] dx = e^x f(x) + C"],
    points: ["For ∫ dx / (ax² + bx + c), complete the square in the denominator.", "For rational functions with degree(N) ≥ degree(D), perform polynomial long division first."],
    traps: ["In ∫ dx / √(a² - x²) = sin⁻¹(x/a) + C, no 1/a factor precedes sin⁻¹, unlike (1/a)tan⁻¹(x/a)."],
  },
  "definite-integrals": {
    formulas: ["King Rule: ∫_a^b f(x) dx = ∫_a^b f(a + b - x) dx; Leibniz Rule: d/dx ∫_u(x)^v(x) f(t)dt = f(v)v_prime - f(u)u_prime"],
    points: ["∫_(-a)^a f(x) dx = 0 if f is odd, and 2 ∫_0^a f(x) dx if f is even.", "Limit of a sum: lim(n→∞) (1/n) Σ f(r/n) = ∫_0^1 f(x) dx."],
    traps: ["Split modulus |g(x)| and greatest integer [x] integrals at every point where the inside changes sign/integer."],
  },
  "application-of-integrals": {
    formulas: ["Area between y = f(x) and y = g(x) on [a, b]: A = ∫_a^b |f(x) - g(x)| dx"],
    points: ["Area of ellipse x²/a² + y²/b² = 1 is πab; area bounded by y² = 4ax and x² = 4by is (16/3)ab.", "Sketch curves and find exact intersection points first to choose dx vs dy strips."],
    traps: ["Area is always positive—take absolute value or integrate (upper curve - lower curve) on each sub-interval."],
  },
  "differential-equations": {
    formulas: ["Linear DE dy/dx + P(x)y = Q(x): IF = e^(∫ P dx), Solution: y · (IF) = ∫ Q · (IF) dx + C"],
    points: ["Order is highest derivative present; Degree is its exponent after clearing radicals/fractions in derivatives.", "Homogeneous DE dy/dx = f(y/x) solves via substitution y = vx."],
    traps: ["Rewrite dy/dx + Py = Q with coefficient of dy/dx equal to 1 BEFORE computing Integrating Factor."],
  },
  "vector-algebra": {
    formulas: ["a · b = |a||b|cosθ; |a × b| = |a||b|sinθ; [a b c] = a · (b × c); a × (b × c) = (a·c)b - (a·b)c"],
    points: ["Projection of a on b = (a · b) / |b|.", "Three vectors a, b, c are coplanar iff their scalar triple product [a b c] = 0."],
    traps: ["Vector cross product is anti-commutative: a × b = -(b × a)."],
  },
  "three-dimensional-geometry": {
    formulas: ["l² + m² + n² = 1; Skew lines shortest distance: d = |(a₂ - a₁) · (b₁ × b₂)| / |b₁ × b₂|", "Point (x₁,y₁,z₁) to plane Ax + By + Cz + D = 0: d = |Ax₁ + By₁ + Cz₁ + D| / √(A² + B² + C²)"],
    points: ["Angle θ between line (direction b) and plane (normal n): sinθ = |b · n| / (|b||n|).", "Parallel lines shortest distance: d = |(a₂ - a₁) × b| / |b|."],
    traps: ["Line-plane angle uses sinθ = |b·n|/(|b||n|), whereas plane-plane angle uses cosθ = |n₁·n₂|/(|n₁||n₂|)."],
  },
  "probability-12": {
    formulas: ["P(A|B) = P(A ∩ B)/P(B); Bayes: P(E_i|A) = [P(E_i)P(A|E_i)] / Σ P(E_j)P(A|E_j)", "Binomial Distribution: P(X = r) = ⁿC_r p^r q^(n-r), Mean = np, Variance = npq"],
    points: ["Total Probability Theorem partitions sample space into mutually exclusive exhaustive events E₁...E_n.", "Sum of all probabilities in any probability distribution equals 1."],
    traps: ["Distinguish P(A|B) from P(B|A) carefully when setting up Bayes Theorem."],
  },
};

function buildDeck(ch: ChapterSyllabusItem, subject: SubjectSlug): ChapterFlashcardDeck {
  const entry = CHAPTER_DATA[ch.slug] ?? {
    formulas: ["Core Syllabus Topics: " + ch.topics.join(" • ")],
    points: ["Key Areas: " + ch.topics.join(", ")],
    traps: ["Review standard sign conventions & boundary conditions in " + ch.name],
  };

  return {
    slug: ch.slug,
    name: ch.name,
    subject,
    class_level: ch.class_level,
    weightage_pct: ch.weightage_pct,
    cards: [
      { tag: "Core Formulas", front: ch.name + " — Essential Formulas & Equations", back: entry.formulas },
      { tag: "Key Concepts & Points", front: ch.name + " — High-Yield Revision Points", back: entry.points },
      { tag: "Exam Trap & Shortcut", front: ch.name + " — Common Mistakes & JEE Shortcuts", back: entry.traps },
    ],
  };
}

export const ALL_FLASHCARD_DECKS: Record<SubjectSlug, ChapterFlashcardDeck[]> = {
  physics: FULL_SYLLABUS.physics.map((ch) => buildDeck(ch, "physics")),
  chemistry: FULL_SYLLABUS.chemistry.map((ch) => buildDeck(ch, "chemistry")),
  mathematics: FULL_SYLLABUS.mathematics.map((ch) => buildDeck(ch, "mathematics")),
};
// ===== [END SECTION] =====