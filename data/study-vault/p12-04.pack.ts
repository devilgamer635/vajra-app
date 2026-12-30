import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "atoms",
    overview: "Rutherford scattering & impact parameter, Bohr's model & hydrogen-like scaling, reduced mass/positronium, orbital magnetism, hydrogen spectral series, atomic collisions, continuous & characteristic X-rays, and Moseley's law.",
    flashcards: [
      fc(
        "Rutherford Scattering & Distance of Closest Approach",
        "Rutherford Model",
        "Write the distance of closest approach $r_0$, impact parameter $b$, and angular scattering law for an $\\alpha$-particle hitting a nucleus $(Z)$.",
        "Head-on ($b = 0$, $\\theta = 180^\\circ$): $r_0 = \\frac{1}{4\\pi\\epsilon_0}\\frac{2Ze^2}{K_\\alpha}$ (sets upper bound on nuclear radius!). Impact parameter: $b = \\frac{1}{4\\pi\\epsilon_0}\\frac{Ze^2\\cot(\\theta/2)}{K_\\alpha}$. Scattered count: $N(\\theta) \\propto \\frac{1}{\\sin^4(\\theta/2)}$.",
        [
          "Remember $\\alpha$-particle carries charge $+2e$ (so $q_1 q_2 = 2Ze^2$); for a proton, replace $2Ze^2$ by $Ze^2$!",
          "Smaller impact parameter $b$ produces LARGER deflection angle $\\theta$; $b = 0$ gives exact $180^\\circ$ rebound.",
          "If the target nucleus is NOT infinitely heavy (free to recoil, mass $M$), conserve momentum at closest approach so both move at $v_{\\text{cm}}$: $r_0$ increases by factor $\\left(1 + \\frac{m_\\alpha}{M}\\right)$!"
        ],
        {
          formulas: [f("Closest Approach", "r_0 = \\frac{1}{4\\pi\\epsilon_0}\\frac{2Ze^2}{K_\\alpha}"), f("Impact Parameter", "b = \\frac{Ze^2\\cot(\\theta/2)}{4\\pi\\epsilon_0 K_\\alpha}"), f("Scattering Count", "N(\\theta) \\propto \\frac{1}{\\sin^4(\\theta/2)}")],
          trap: "Writing $Ze^2$ instead of $2Ze^2$ for an $\\alpha$-particle, or forgetting $N(\\theta) \\propto \\sin^{-4}(\\theta/2)$ uses HALF-angle $\\theta/2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Rutherford", "Formula"]
        }
      ),
      fc(
        "Bohr's Postulates & Exact Orbit Scaling",
        "Bohr Model",
        "Write Bohr's angular momentum quantization and exact formulas for radius $r_n$, speed $v_n$, and total energy $E_n$ of a hydrogen-like ion ($Z$).",
        "$L = mvr = \\frac{nh}{2\\pi}$; $r_n = 0.529\\,\\frac{n^2}{Z}\\,\\text{\\AA}$; $v_n = 2.18\\times 10^6\\,\\frac{Z}{n}\\,\\text{m/s} = \\frac{c}{137}\\frac{Z}{n}$; $E_n = -13.6\\,\\frac{Z^2}{n^2}\\,\\text{eV}$.",
        [
          "Strictly valid ONLY for SINGLE-electron species ($\\text{H}, \\text{He}^+, \\text{Li}^{2+}, \\text{Be}^{3+}$)!",
          "Fine-structure constant $\\alpha = \\frac{e^2}{2\\epsilon_0 h c} \\approx \\frac{1}{137}$, so ground-state H electron speed is $v_1 = \\frac{c}{137}$.",
          "Hydrogen energy ladder (memorize!): $E_1 = -13.6$, $E_2 = -3.40$, $E_3 = -1.51$, $E_4 = -0.85$, $E_5 = -0.54\\,\\text{eV}$."
        ],
        {
          formulas: [f("Radius", "r_n = 0.529\\,\\frac{n^2}{Z}\\,\\text{\\AA}"), f("Speed", "v_n = \\frac{c}{137}\\frac{Z}{n}"), f("Total Energy", "E_n = -13.6\\,\\frac{Z^2}{n^2}\\,\\text{eV}")],
          trap: "Applying Bohr's formula to neutral He ($2\\,e^-$) or $\\text{Li}^+$ ($2\\,e^-$) — it applies ONLY to 1-electron ions!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Bohr", "High-Yield"]
        }
      ),
      fc(
        "Bohr Energy Ratios & Orbital Magnetism",
        "Bohr Model",
        "State the exact $K : U : E$ ratio and the $n, Z$ scaling laws for $T_n, f_n, I_n, B_{\\text{center}},$ and orbital magnetic moment $\\mu_n$.",
        "$K_n = -E_n = +13.6\\frac{Z^2}{n^2}\\,\\text{eV}$, $U_n = 2E_n = -2K_n$ ($K : U : E = 1 : -2 : -1$). Time period $T_n \\propto \\frac{n^3}{Z^2}$; orbital current $I_n = ef_n \\propto \\frac{Z^2}{n^3}$; center field $B_n = \\frac{\\mu_0 I_n}{2r_n} \\propto \\frac{Z^3}{n^5}$; magnetic moment $\\mu_n = n\\frac{eh}{4\\pi m_e} = n\\mu_B \\propto n$ (INDEPENDENT of $Z$!).",
        [
          "As electron jumps to a HIGHER orbit ($n \\uparrow$): $r$ increases, $v$ DECREASES, $K$ DECREASES, while $U$ and total energy $E$ INCREASE (become less negative)!",
          "Notice the sharp $n^{-5}$ power law for magnetic field at the nucleus: $B_n \\propto \\frac{Z^3}{n^5}$ (favorite JEE Main MCQ!).",
          "Check $\\mu_n$: $\\mu_n = \\frac{e}{2m_e} L_n = \\frac{e}{2m_e}\\left(\\frac{nh}{2\\pi}\\right) = n\\mu_B$ — independent of $Z$!"
        ],
        {
          formulas: [f("Energy Ratio", "K_n = -E_n = -\\frac{U_n}{2}"), f("Nucleus Magnetic Field", "B_n \\propto \\frac{Z^3}{n^5}"), f("Orbital Dipole", "\\mu_n = n\\mu_B = n\\frac{eh}{4\\pi m_e}")],
          trap: "Thinking kinetic energy increases when an electron is excited to a higher orbit — $K$ DECREASES ($\\propto 1/n^2$) while $U$ and $E$ INCREASE!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Bohr", "PYQ"]
        }
      ),
      fc(
        "de Broglie Standing Wave & Reduced Mass (Positronium/Muonic)",
        "Bohr Extensions",
        "Connect Bohr's orbit to de Broglie wavelength and state how $r_n, E_n$ scale with reduced mass $\\mu$ (positronium & muonic H).",
        "Standing electron wave: $2\\pi r_n = n\\lambda_n \\implies \\lambda_n = \\frac{2\\pi r_n}{n} = n\\frac{\\lambda_1}{Z} \\propto \\frac{n}{Z}$. Reduced mass $\\mu = \\frac{m M}{m + M}$ gives $r_n \\propto \\frac{1}{\\mu}$ and $E_n \\propto \\mu$: Positronium ($e^- + e^+$, $\\mu = m_e/2$) has $r_1 = 2a_0$ and $E_1 = -6.8\\,\\text{eV}$; Muonic H ($m_\\mu \\approx 207 m_e$) has $r_1 \\approx a_0/186$ and $E_1 \\approx -2.53\\,\\text{keV}$!",
        [
          "Number of de Broglie waves fitting around the $n^{\\text{th}}$ Bohr orbit equals exactly $n$ (NOT $2n$!).",
          "For positronium, all spectral wavelengths are TWICE as long as in hydrogen ($\\lambda_{\\text{pos}} = 2\\lambda_{\\text{H}}$) because every energy gap is halved!",
          "General central potential $U(r) = kr^p$ scaling via Bohr quantization ($mvr = n\\hbar$ and $mv^2/r = dU/dr$): $r_n \\propto n^{\\frac{2}{p + 2}}$ and $E_n \\propto n^{\\frac{2p}{p + 2}}$ (check Coulomb $p = -1 \\Rightarrow r \\propto n^2, E \\propto n^{-2}$; harmonic $p = 2 \\Rightarrow r \\propto n^{1/2}, E \\propto n^1$; $\\ln r$ $p = 0 \\Rightarrow r \\propto n^1$!)."
        ],
        {
          formulas: [f("Standing Wave", "2\\pi r_n = n\\lambda_n"), f("Positronium", "\\mu = \\frac{m_e}{2} \\implies E_1 = -6.8\\,\\text{eV},\\; r_1 = 2a_0"), f("Power-Law U = kr^p", "r_n \\propto n^{\\frac{2}{p+2}}")],
          trap: "Writing $E_1 = -13.6\\,\\text{eV}$ for positronium without replacing $m_e$ by reduced mass $\\mu = m_e/2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["JEE Adv", "Shortcut"]
        }
      ),
      fc(
        "Hydrogen Spectral Series & Rydberg Formula",
        "Atomic Spectra",
        "Write the Rydberg formula, exact $R$ value, all 5 hydrogen series regions, and first-line vs series-limit transitions.",
        "$\\frac{1}{\\lambda} = RZ^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$ with $R = 1.097\\times 10^7\\,\\text{m}^{-1}$ ($\\frac{1}{R} \\approx 911.6\\,\\text{\\AA}$). Series ($n_1$): Lyman ($1$, UV), Balmer ($2$, Visible), Paschen ($3$, Near-IR), Brackett ($4$, IR), Pfund ($5$, Far-IR).",
        [
          "First line ($\\alpha$-line, LONGEST $\\lambda$, smallest $\\Delta E$): $n_2 = n_1 + 1 \\to n_1$ (Lyman-$\\alpha$: $1216\\,\\text{\\AA}$, $10.2\\,\\text{eV}$; Balmer $H_\\alpha$: $6563\\,\\text{\\AA}$, $1.89\\,\\text{eV}$).",
          "Series limit (SHORTEST $\\lambda$, largest $\\Delta E$): $n_2 = \\infty \\to n_1$ (Lyman limit: $912\\,\\text{\\AA}$, $13.6\\,\\text{eV}$; Balmer limit: $3646\\,\\text{\\AA}$, $3.4\\,\\text{eV}$).",
          "Ratio of longest to shortest wavelength in series $n_1$: $\\frac{\\lambda_{\\max}}{\\lambda_{\\min}} = \\frac{(n_1 + 1)^2}{2n_1 + 1}$ (Lyman: $4/3$; Balmer: $9/5$!)."
        ],
        {
          formulas: [f("Rydberg Formula", "\\frac{1}{\\lambda} = RZ^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)"), f("Series Ratio", "\\frac{\\lambda_{\\max}}{\\lambda_{\\min}} = \\frac{(n_1 + 1)^2}{2n_1 + 1}")],
          trap: "Confusing 'first line' ($n_1 + 1 \\to n_1$, LONGEST $\\lambda$) with 'series limit' ($\\infty \\to n_1$, SHORTEST $\\lambda$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Spectra", "High-Yield"]
        }
      ),
      fc(
        "Number of Spectral Lines (Sample vs Single Atom)",
        "Atomic Spectra",
        "Find the maximum number of distinct emission wavelengths for (a) a large gas sample vs (b) a SINGLE atom jumping from $n_2$ to $n_1$.",
        "Large sample ($n_2 \\to n_1$): $N = \\frac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}$ (for $n \\to 1$: $\\frac{n(n - 1)}{2}$). Single atom ($n_2 \\to n_1$): max $N = n_2 - n_1$ lines (min $1$ direct jump!).",
        [
          "Check $n = 4 \\to 1$: large sample emits $\\frac{4\\times 3}{2} = 6$ lines (3 Lyman + 2 Balmer + 1 Paschen), whereas a SINGLE atom emits at most $3$ photons ($4\\to 3\\to 2\\to 1$)!",
          "Absorption spectrum of cool hydrogen gas (atoms in $n = 1$) shows ONLY the Lyman series (dark lines at $10.2, 12.09, 12.75\\,\\text{eV}, \\dots$)!",
          "Every absorption photon energy must EXACTLY match an energy gap $\\Delta E$ (unless $E \\ge 13.6\\,\\text{eV}$, which ionizes with leftover KE!)."
        ],
        {
          formulas: [f("Gas Sample Lines", "N_{\\text{sample}} = \\frac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}"), f("Single Atom Max", "N_{\\text{single}} = n_2 - n_1")],
          trap: "Using $\\frac{n(n-1)}{2}$ when the question explicitly specifies ONE SINGLE hydrogen atom!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Spectra", "Trap"]
        }
      ),
      fc(
        "Excitation Potential, Ionization & Atomic Collisions",
        "Atomic Collisions",
        "Distinguish photon absorption vs electron bombardment, and find the minimum KE for two H-atoms to collide inelastically.",
        "Photon ($E < 13.6\\,\\text{eV}$) is absorbed ONLY if $E = \\Delta E$ exactly; a bombarding electron ($m_e \\ll m_H$) can transfer PART of its KE to excite H if $K_e \\ge 10.2\\,\\text{eV}$. For two identical H-atoms (one at rest), max convertible energy is $K_{\\text{rel}} = \\frac{1}{2}K_0$, so excitation ($10.2\\,\\text{eV}$) requires $K_0 \\ge 2 \\times 10.2 = 20.4\\,\\text{eV}$!",
        [
          "General head-on collision of projectile $m_1$ with stationary atom $m_2$: max internal energy available is $\\Delta K_{\\max} = \\frac{m_2}{m_1 + m_2}K_0$.",
          "Therefore, a neutron ($m_1 = m_2 = m_H$) hitting a stationary H-atom ALSO needs $K_n \\ge 20.4\\,\\text{eV}$ to excite $n=1\\to 2$ (and $27.2\\,\\text{eV}$ to ionize!).",
          "If $K_n < 20.4\\,\\text{eV}$ (e.g. $15\\,\\text{eV}$), the collision MUST be strictly ELASTIC (zero excitation possible!)."
        ],
        {
          formulas: [f("Available Excitation Energy", "\\Delta K_{\\max} = \\frac{m_2}{m_1 + m_2}K_0"), f("H-H Min Excitation", "K_{\\min} = 2\\Delta E = 20.4\\,\\text{eV}")],
          trap: "Claiming a $15\\,\\text{eV}$ neutron colliding with a stationary H-atom can excite it to $n = 2$ — only $7.5\\,\\text{eV} < 10.2\\,\\text{eV}$ is available in the C-frame!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Collisions", "JEE Adv"]
        }
      ),
      fc(
        "Continuous X-Rays (Bremsstrahlung) & Cutoff Wavelength",
        "X-Rays",
        "Explain continuous X-ray production, write the exact cutoff wavelength $\\lambda_{\\min}$, and state how $V$ and filament current $I_f$ affect the spectrum.",
        "Fast electrons decelerated by target nuclei emit continuous Bremsstrahlung X-rays. Shortest (cutoff) wavelength occurs when $100\\%$ of electron KE ($eV$) becomes one photon: $\\lambda_{\\min} = \\frac{hc}{eV} \\approx \\frac{12400}{V\\,(\\text{volts})}\\,\\text{\\AA}$.",
        [
          "$\\lambda_{\\min}$ depends STRICTLY on accelerating tube voltage $V$ — COMPLETELY INDEPENDENT of the target metal ($Z$) and filament current!",
          "Increasing tube voltage $V$: shifts $\\lambda_{\\min}$ LEFT (shorter, harder/more penetrating X-rays) AND increases total intensity; leaves characteristic peak wavelengths UNCHANGED!",
          "Increasing filament current $I_f$: boosts electron count $\\implies$ increases INTENSITY everywhere, leaving $\\lambda_{\\min}$ and characteristic peaks UNCHANGED!"
        ],
        {
          formulas: [f("Cutoff Wavelength", "\\lambda_{\\min} = \\frac{hc}{eV} \\approx \\frac{12400}{V}\\,\\text{\\AA}")],
          trap: "Thinking changing the target anode material shifts $\\lambda_{\\min}$, or thinking raising tube voltage $V$ shifts the $K_\\alpha$ characteristic wavelength!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["X-Rays", "High-Yield"]
        }
      ),
      fc(
        "Characteristic X-Rays & Moseley's Law",
        "X-Rays",
        "Write Moseley's law, the $K_\\alpha$ wavelength formula, and the exact relation connecting $K_\\alpha, K_\\beta,$ and $L_\\alpha$ lines.",
        "Moseley's Law: $\\sqrt{\\nu} = a(Z - b)$ (screening constant $b = 1$ for $K$-series, $b \\approx 7.4$ for $L$-series). For $K_\\alpha$ ($n=2\\to 1$): $\\frac{1}{\\lambda_{K_\\alpha}} = \\frac{3}{4}R(Z - 1)^2$. Energy triangle identity: $E(K_\\beta) = E(K_\\alpha) + E(L_\\alpha) \\implies \\frac{1}{\\lambda_{K_\\beta}} = \\frac{1}{\\lambda_{K_\\alpha}} + \\frac{1}{\\lambda_{L_\\alpha}}$ (and $\\nu_{K_\\beta} = \\nu_{K_\\alpha} + \\nu_{L_\\alpha}$!).",
        [
          "Characteristic X-rays appear ONLY when tube voltage exceeds the K-shell excitation threshold ($eV > E_K$, i.e. $\\lambda_{\\min} < \\lambda_{K,\\text{edge}}$).",
          "Order of wavelengths: $\\lambda_{\\min} < \\lambda_{K_\\beta} < \\lambda_{K_\\alpha} < \\lambda_{L_\\alpha}$ (remember $K_\\beta$ is MORE energetic and SHORTER wavelength than $K_\\alpha$!).",
          "Moseley's law proved that atomic number $Z$ (not atomic mass $A$) is the fundamental property ordering the Periodic Table!"
        ],
        {
          formulas: [f("Moseley's Law", "\\sqrt{\\nu} = a(Z - b)"), f("K-alpha Wavelength", "\\frac{1}{\\lambda_{K_\\alpha}} = \\frac{3}{4}R(Z - 1)^2"), f("Series Sum", "\\frac{1}{\\lambda_{K_\\beta}} = \\frac{1}{\\lambda_{K_\\alpha}} + \\frac{1}{\\lambda_{L_\\alpha}}")],
          trap: "Writing $\\lambda_{K_\\beta} = \\lambda_{K_\\alpha} + \\lambda_{L_\\alpha}$ instead of adding FREQUENCIES / RECIPROCAL WAVELENGTHS ($1/\\lambda_{K_\\beta} = 1/\\lambda_{K_\\alpha} + 1/\\lambda_{L_\\alpha}$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["X-Rays", "PYQ"]
        }
      ),
      fc(
        "X-Ray Tube Efficiency & Beer-Lambert Absorption",
        "X-Rays",
        "Write the fraction of electrical power converted to X-rays vs heat in a Coolidge tube, and the X-ray attenuation law.",
        "Over $99\\%$ of electron beam power $VI$ turns into HEAT at the tungsten anode (which needs cooling!); X-ray production efficiency is $\\eta \\approx 10^{-9} Z V$ ($< 1\\%$). Absorption through thickness $x$: $I = I_0 e^{-\\mu x}$, with half-value layer $x_{1/2} = \\frac{\\ln 2}{\\mu} = \\frac{0.693}{\\mu}$.",
        [
          "Total heat rate to remove from anode: $P_{\\text{heat}} \\approx V I$.",
          "Linear absorption coefficient $\\mu$ decreases sharply as X-ray energy increases (shorter $\\lambda \\implies$ smaller $\\mu \\implies$ deeper penetration, 'hard' X-rays).",
          "X-rays are EM waves: uncharged, undeflected by $\\vec{E}$ and $\\vec{B}$, diffracted by crystals (Bragg's law $2d\\sin\\theta = n\\lambda$)."
        ],
        {
          formulas: [f("Attenuation", "I = I_0 e^{-\\mu x}"), f("Half-Value Thickness", "x_{1/2} = \\frac{0.693}{\\mu}")],
          trap: "Thinking most of the input power $VI$ in an X-ray tube becomes X-rays — roughly $99\\%$ becomes heat!",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["X-Rays", "Formula"]
        }
      ),
      fc(
        "Bohr Atom Recoil & Equivalent Transitions",
        "Atomic Transitions",
        "Which transition in $\\text{He}^+$ ($Z=2$) or $\\text{Li}^{2+}$ ($Z=3$) emits the EXACT SAME wavelength as Lyman-$\\alpha$ ($2 \\to 1$) in Hydrogen?",
        "Since $\\frac{1}{\\lambda} = RZ^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$, multiplying BOTH $n_1, n_2$ by $Z$ keeps $\\frac{Z^2}{n^2}$ identical! Thus $2\\to 1$ in H ($Z=1$) matches $4\\to 2$ in $\\text{He}^+$ ($Z=2$) and $6\\to 3$ in $\\text{Li}^{2+}$ ($Z=3$)!",
        [
          "General rule: transition $(Zn_2 \\to Zn_1)$ in ion $Z$ has the EXACT SAME $\\Delta E$ and $\\lambda$ as $(n_2 \\to n_1)$ in Hydrogen!",
          "Recoil speed of a free stationary H-atom emitting a photon of energy $\\Delta E$: $v_{\\text{recoil}} = \\frac{\\Delta E}{m_H c}$ (for $2\\to 1$: $v \\approx 3.26\\,\\text{m/s}$).",
          "Exact photon energy after recoil: $E_{\\text{ph}} = \\Delta E - \\frac{(\\Delta E)^2}{2m_H c^2}$."
        ],
        {
          formulas: [f("Matching Transitions", "(Z n_2 \\to Z n_1)_Z \\equiv (n_2 \\to n_1)_{\\text{H}}"), f("Recoil Speed", "v_{\\text{rec}} = \\frac{\\Delta E}{M c}")],
          trap: "Comparing $2\\to 1$ in $\\text{He}^+$ with $2\\to 1$ in H — $\\text{He}^+$ has $Z^2 = 4\\times$ larger energy gap, so $4\\to 2$ matches H's $2\\to 1$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Spectra", "Shortcut"]
        }
      )
    ],
    notes: [
      note(
        "Rutherford Scattering & Bohr's Atomic Model",
        [
          "Rutherford $\\alpha$-scattering: closest approach $r_0 = \\frac{1}{4\\pi\\epsilon_0}\\frac{2Ze^2}{K_\\alpha}$, impact parameter $b = \\frac{Ze^2\\cot(\\theta/2)}{4\\pi\\epsilon_0 K_\\alpha}$, scattered count $N(\\theta) \\propto \\frac{1}{\\sin^4(\\theta/2)}$.",
          "Bohr model (1-electron species ONLY): $mvr = \\frac{nh}{2\\pi}$, $r_n = 0.529\\frac{n^2}{Z}\\,\\text{\\AA}$, $v_n = \\frac{c}{137}\\frac{Z}{n}$, $E_n = -13.6\\frac{Z^2}{n^2}\\,\\text{eV}$.",
          "Energy ratios: $K_n = -E_n = -U_n/2$ ($1 : -2 : -1$); H levels: $-13.6, -3.40, -1.51, -0.85, -0.54\\,\\text{eV}$.",
          "Orbital scaling: $T_n \\propto n^3/Z^2$, $I_n \\propto Z^2/n^3$, $B_{\\text{center}} \\propto Z^3/n^5$, $\\mu_n = n\\mu_B$ (independent of $Z$!).",
          "de Broglie standing wave $2\\pi r_n = n\\lambda_n$; reduced mass $\\mu$ (positronium $\\mu = m_e/2 \\implies r_1 = 2a_0, E_1 = -6.8\\,\\text{eV}$)."
        ],
        {
          highYield: true,
          values: [v("H Ground State", "r_1 = 0.529 A, E_1 = -13.6 eV"), v("B at Nucleus", "Proportional to Z^3 / n^5")],
          formulas: [f("Bohr Energy", "E_n = -13.6\\frac{Z^2}{n^2}\\,\\text{eV}"), f("Closest Approach", "r_0 = \\frac{2Ze^2}{4\\pi\\epsilon_0 K_\\alpha}")]
        }
      ),
      note(
        "Hydrogen Spectral Series & Atomic Collisions",
        [
          "Rydberg law: $\\frac{1}{\\lambda} = RZ^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$ ($R = 1.097\\times 10^7\\,\\text{m}^{-1}$, $1/R \\approx 912\\,\\text{\\AA}$).",
          "Series: Lyman ($1$, UV), Balmer ($2$, Visible), Paschen ($3$, IR), Brackett ($4$, IR), Pfund ($5$, IR); first line ($n_1+1\\to n_1$) = longest $\\lambda$, limit ($\\infty\\to n_1$) = shortest $\\lambda$.",
          "Line counts ($n_2 \\to n_1$): large gas sample $= \\frac{(n_2-n_1)(n_2-n_1+1)}{2}$; single atom max $= n_2 - n_1$; equivalent transition $(Zn_2\\to Zn_1)_Z \\equiv (n_2\\to n_1)_{\\text{H}}$.",
          "Inelastic collision of projectile $m_1$ with stationary atom $m_2$: max internal energy available is $\\frac{m_2}{m_1+m_2}K_0$ (H-H or n-H needs $20.4\\,\\text{eV}$ to excite $n=1\\to 2$!)."
        ],
        {
          highYield: true,
          values: [v("Lyman alpha / limit", "1216 A / 912 A"), v("Balmer H_alpha / limit", "6563 A / 3646 A")],
          formulas: [f("Rydberg", "\\frac{1}{\\lambda} = RZ^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)"), f("Sample Lines", "N = \\frac{n(n - 1)}{2}")]
        }
      ),
      note(
        "X-Rays: Continuous Spectrum & Moseley's Law",
        [
          "Continuous X-rays (Bremsstrahlung): cutoff $\\lambda_{\\min} = \\frac{hc}{eV} \\approx \\frac{12400}{V}\\,\\text{\\AA}$ depends ONLY on tube voltage $V$ (independent of target metal and filament current).",
          "Filament current controls intensity only; accelerating voltage $V$ controls $\\lambda_{\\min}$, hardness, and intensity (never shifts characteristic peaks!).",
          "Characteristic X-rays & Moseley's Law: $\\sqrt{\\nu} = a(Z - b)$; for $K_\\alpha$ ($b = 1$): $\\frac{1}{\\lambda_{K_\\alpha}} = \\frac{3}{4}R(Z - 1)^2$.",
          "Exact energy/wavelength triangle: $E(K_\\beta) = E(K_\\alpha) + E(L_\\alpha) \\implies \\frac{1}{\\lambda_{K_\\beta}} = \\frac{1}{\\lambda_{K_\\alpha}} + \\frac{1}{\\lambda_{L_\\alpha}}$.",
          "X-ray absorption: $I = I_0 e^{-\\mu x}$ with half-value thickness $x_{1/2} = \\frac{0.693}{\\mu}$."
        ],
        {
          highYield: true,
          values: [v("Cutoff Wavelength", "12400 / V(volts) Angstrom"), v("Wavelength Order", "lambda_min < K_beta < K_alpha < L_alpha")],
          formulas: [f("Moseley", "\\sqrt{\\nu} = a(Z - b)"), f("K-beta Identity", "\\frac{1}{\\lambda_{K_\\beta}} = \\frac{1}{\\lambda_{K_\\alpha}} + \\frac{1}{\\lambda_{L_\\alpha}}")]
        }
      )
    ],
    mindMap: [
      branch("Rutherford & Bohr", "Scattering, orbits & scaling laws", [
        ["Rutherford", "r_0 = 2Ze^2/(4 pi eps_0 K); N ~ 1/sin^4(theta/2)", "r_0 = \\frac{2Ze^2}{4\\pi\\epsilon_0 K_\\alpha}", true],
        ["Bohr Orbits", "r ~ n^2/Z, v ~ Z/n, E = -13.6 Z^2/n^2 eV", "E_n = -13.6\\frac{Z^2}{n^2}\\,\\text{eV}", true],
        ["Magnetism & Positronium", "B ~ Z^3/n^5, mu = n mu_B; positronium E/2, 2r", "B_n \\propto \\frac{Z^3}{n^5}", true]
      ]),
      branch("Spectra & Collisions", "Series, line counts & C-frame limits", [
        ["Hydrogen Series", "Lyman UV, Balmer Vis, Paschen/Brackett/Pfund IR", "\\frac{1}{\\lambda} = RZ^2\\left(\\frac{1}{n_1^2}-\\frac{1}{n_2^2}\\right)", true],
        ["Line Counts & Collisions", "Sample n(n-1)/2 vs single n-1; H-H needs 20.4 eV", "\\Delta K_{\\max} = \\frac{m_2}{m_1+m_2}K_0", true]
      ]),
      branch("X-Rays", "Bremsstrahlung & Moseley's law", [
        ["Cutoff Wavelength", "Depends ONLY on V (not target Z)", "\\lambda_{\\min} = \\frac{12400}{V}\\,\\text{\\AA}", true],
        ["Characteristic & Moseley", "sqrt(nu) = a(Z-b); 1/lambda_Kb = 1/lambda_Ka + 1/lambda_La", "\\frac{1}{\\lambda_{K_\\alpha}} = \\frac{3}{4}R(Z - 1)^2", true]
      ])
    ]
  },

  {
    slug: "nuclei",
    overview: "Nuclear radius & constant density, mass defect & binding energy curve, nuclear force, Q-value, alpha/beta/gamma decay kinematics, radioactive decay law, parallel/production/successive decay, fission, nuclear reactors, and fusion.",
    flashcards: [
      fc(
        "Nuclear Radius, Density & Nuclide Types",
        "Nuclear Composition",
        "Write the nuclear radius formula, nuclear density scaling with $A$, and define isotopes, isobars, isotones, and mirror nuclei.",
        "$R = R_0 A^{1/3}$ ($R_0 \\approx 1.2\\,\\text{fm} = 1.2\\times 10^{-15}\\,\\text{m}$); volume $V \\propto A \\implies$ nuclear density $\\rho \\approx 2.3\\times 10^{17}\\,\\text{kg/m}^3$ is CONSTANT (independent of $A$!). Isotopes: same $Z$; Isobars: same $A$; Isotones: same $N = A - Z$; Mirror nuclei: $Z_1 = N_2, N_1 = Z_2$.",
        [
          "Ratio of radii of two nuclei: $\\frac{R_1}{R_2} = \\left(\\frac{A_1}{A_2}\\right)^{1/3}$ (e.g., $^{27}\\text{Al}$ vs $^{64}\\text{Cu}$ gives $3 : 4$, while their densities are strictly $1 : 1$!).",
          "Surface area scales as $A^{2/3}$; volume scales linearly with $A$.",
          "Nuclear mass is roughly $A$ times nucleon mass, concentrated in a volume $\\sim 10^{-15}$ of the atom's volume."
        ],
        {
          formulas: [f("Nuclear Radius", "R = R_0 A^{1/3}"), f("Constant Density", "\\rho = \\frac{3m_p}{4\\pi R_0^3} \\approx 2.3\\times 10^{17}\\,\\text{kg/m}^3")],
          trap: "Scaling nuclear density with $A$ — density of ALL nuclei (from $^{12}\\text{C}$ to $^{238}\\text{U}$) is virtually identical ($1 : 1$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "NCERT"]
        }
      ),
      fc(
        "Mass Defect, Binding Energy & Packing Fraction",
        "Mass Defect & BE",
        "Write mass defect $\\Delta m$, binding energy $BE$, the $1\\,\\text{u}$ energy equivalent, and packing fraction.",
        "$1\\,\\text{u} \\equiv 931.5\\,\\text{MeV}/c^2$. $\\Delta m = [Zm_p + (A - Z)m_n - M_{\\text{nuc}}] = [Zm_{\\text{H}} + (A - Z)m_n - M_{\\text{atom}}]$; $BE = \\Delta m\\,(\\text{u}) \\times 931.5\\,\\text{MeV}$. Packing fraction $= \\frac{M - A}{A}$.",
        [
          "Higher Binding Energy PER NUCLEON ($BE/A$), NOT total $BE$, measures nuclear stability!",
          "Watch atomic vs nuclear masses: when using neutral ATOMIC masses ($M_{\\text{atom}}$), use hydrogen atom mass $m_{\\text{H}}$ (NOT bare proton $m_p$!) so the $Z$ electron masses cancel cleanly!",
          "Packing fraction is negative for tightly bound intermediate nuclei ($20 < A < 180$)."
        ],
        {
          formulas: [f("AMU Equivalent", "1\\,\\text{u} = 931.5\\,\\text{MeV}/c^2"), f("Binding Energy", "BE = [Zm_p + (A-Z)m_n - M_{\\text{nuc}}]c^2")],
          trap: "Judging stability by total $BE$ instead of $BE/A$ ($^{238}\\text{U}$ has higher total $BE$ than $^{56}\\text{Fe}$, yet $^{56}\\text{Fe}$ is far more stable because its $BE/A = 8.75\\,\\text{MeV}$ is higher!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Binding Energy", "Core"]
        }
      ),
      fc(
        "Binding Energy Curve & Nuclear Force Properties",
        "Binding Energy & Nuclear Force",
        "State the 4 key features of the $BE/A$ vs $A$ curve and the 5 defining properties of the strong nuclear force.",
        "$BE/A$ peaks at $^{56}\\text{Fe}$ ($8.75\\,\\text{MeV}$), stays nearly flat ($\\approx 8.5\\,\\text{MeV}$) across $30 < A < 170$ (proving SATURATION & SHORT RANGE!), shows sharp stability spikes at $^{4}\\text{He}, ^{12}\\text{C}, ^{16}\\text{O}$, and drops at both ends ($\\Rightarrow$ light nuclei FUSE, heavy nuclei FISSION!). Nuclear force: strongest, short-range ($< 2\\,\\text{fm}$), charge-independent ($n$-$n \\approx p$-$p \\approx n$-$p$), spin-dependent/non-central, attractive at $1$–$2\\,\\text{fm}$ and strongly repulsive below $0.8\\,\\text{fm}$.",
        [
          "Why $BE/A$ is nearly constant in the middle ($30 < A < 170$): each nucleon interacts only with its immediate neighbors (saturation!), rather than all $A - 1$ nucleons.",
          "Why $BE/A$ falls for heavy nuclei ($A > 170$): long-range proton-proton Coulomb repulsion grows as $Z^2$, beating short-range nuclear attraction!",
          "Because nuclear force is charge-independent, the nuclear force between two protons equals that between two neutrons at the same separation."
        ],
        {
          formulas: [f("Iron-56 Peak", "(BE/A)_{\\max} \\approx 8.75\\,\\text{MeV} \\; (^{56}\\text{Fe})")],
          trap: "Saying nuclear force is always attractive at all distances — below $\\sim 0.8\\,\\text{fm}$ it becomes STRONGLY REPULSIVE (preventing nuclear collapse!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["NCERT", "Concept"]
        }
      ),
      fc(
        "Q-Value of Nuclear Reactions",
        "Nuclear Reactions",
        "Write the Q-value formula in terms of (a) masses, (b) binding energies, and (c) kinetic energies, and state the threshold KE for endoergic reactions.",
        "$Q = (m_{\\text{reactants}} - m_{\\text{products}})c^2 = BE_{\\text{products}} - BE_{\\text{reactants}} = K_{\\text{products}} - K_{\\text{reactants}}$. $Q > 0$ = exoergic (releases energy); $Q < 0$ = endoergic (absorbs energy, requires projectile threshold $K_{\\text{th}} = |Q|\\left(1 + \\frac{m_{\\text{proj}}}{m_{\\text{target}}}\\right)$!).",
        [
          "MEMORY GUARD: Mass is (Reactants $-$ Products), while Binding Energy and Kinetic Energy are BOTH (Products $-$ Reactants)!",
          "Notice that a spontaneous decay ($A \\to B + C$) is possible ONLY if $Q > 0$ ($m_A > m_B + m_C$, i.e. $BE_B + BE_C > BE_A$).",
          "Why threshold $K_{\\text{th}} > |Q|$ for endoergic reactions: conservation of momentum locks part of the projectile's KE in COM motion!"
        ],
        {
          formulas: [f("Q-Value (Mass vs BE)", "Q = (m_R - m_P)c^2 = BE_P - BE_R = K_P - K_R"), f("Endoergic Threshold", "K_{\\text{th}} = |Q|\\left(1 + \\frac{m_1}{m_2}\\right)")],
          trap: "Computing $Q = BE_{\\text{reactants}} - BE_{\\text{products}}$ (wrong sign — more tightly bound products have LESS mass, releasing $+Q$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Q-Value", "Trap"]
        }
      ),
      fc(
        "Alpha, Beta & Gamma Decay Rules & Kinematics",
        "Radioactive Decay Modes",
        "Write the $(A, Z)$ shifts, Q-value atomic-mass conditions, and kinetic energy split for $\\alpha, \\beta^-, \\beta^+,$ and K-capture.",
        "$\\alpha$: $(A-4, Z-2)$, $K_\\alpha = \\frac{A - 4}{A}Q$, $K_Y = \\frac{4}{A}Q$ (discrete spectrum!). $\\beta^-$ ($n \\to p + e^- + \\bar{\\nu}$): $(A, Z+1)$, $Q = (M_X - M_Y)c^2$. $\\beta^+$ ($p \\to n + e^+ + \\nu$): $(A, Z-1)$, $Q = (M_X - M_Y - 2m_e)c^2$! K-capture ($p + e^- \\to n + \\nu$): $(A, Z-1)$, $Q = (M_X - M_Y)c^2$. $\\gamma$: $(A, Z)$ unchanged.",
        [
          "CRITICAL ATOMIC-MASS TRAP: In $\\beta^+$ decay using neutral ATOMIC masses, you MUST subtract $2m_e c^2 = 1.022\\,\\text{MeV}$ ($M_X > M_Y + 2m_e$), whereas in $\\beta^-$ and K-capture electron masses cancel exactly ($M_X > M_Y$)!",
          "Why $\\beta$ particles show a CONTINUOUS energy spectrum (up to $K_{\\max} = Q$): decay energy $Q$ is shared randomly between the $\\beta$-particle and the antineutrino/neutrino!",
          "Number of $\\alpha$ and $\\beta^-$ decays from $(A_1, Z_1) \\to (A_2, Z_2)$: $n_\\alpha = \\frac{A_1 - A_2}{4}$, then $n_{\\beta^-} = 2n_\\alpha - (Z_1 - Z_2)$."
        ],
        {
          formulas: [f("Alpha KE Split", "K_\\alpha = \\frac{A - 4}{A}Q,\\quad K_Y = \\frac{4}{A}Q"), f("Positron Decay Q (Atomic)", "Q_{\\beta^+} = (M_X - M_Y - 2m_e)c^2"), f("Decay Counts", "n_\\alpha = \\frac{\\Delta A}{4},\\; n_{\\beta^-} = 2n_\\alpha - \\Delta Z")],
          trap: "Forgetting the $-2m_e$ term in $\\beta^+$ decay when neutral atomic masses are given, or thinking $\\beta^-$ decay originates from orbital electrons (it comes from the NUCLEUS!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Decay Modes", "High-Yield"]
        }
      ),
      fc(
        "Radioactive Decay Law, Activity & Lifetimes",
        "Radioactive Decay Law",
        "Write $N(t)$, Activity $A(t)$, Half-life $T_{1/2}$, Mean life $\\tau$, and activity units.",
        "$N(t) = N_0 e^{-\\lambda t} = \\frac{N_0}{2^{t/T_{1/2}}}$; Activity $A = \\left|\\frac{dN}{dt}\\right| = \\lambda N = A_0 e^{-\\lambda t}$. $T_{1/2} = \\frac{\\ln 2}{\\lambda} = \\frac{0.693}{\\lambda}$, Mean life $\\tau = \\frac{1}{\\lambda} = \\frac{T_{1/2}}{\\ln 2} \\approx 1.44\\,T_{1/2}$. Units: $1\\,\\text{Bq} = 1\\,\\text{decay/s}$, $1\\,\\text{Ci} = 3.7\\times 10^{10}\\,\\text{Bq}$, $1\\,\\text{Rd} = 10^6\\,\\text{Bq}$.",
        [
          "Decay constant $\\lambda$ is strictly a nuclear property — COMPLETELY UNAFFECTED by temperature, pressure, chemical bonding, or electric/magnetic fields!",
          "Fraction surviving after $t = \\tau$: $\\frac{1}{e} \\approx 36.8\\%$ (fraction decayed $= 63.2\\%$).",
          "Probability that ONE specific nucleus decays in time $t$ is $1 - e^{-\\lambda t}$ (survives: $e^{-\\lambda t}$); time from $N_0/4 \\to N_0/8$ is STILL $1\\,T_{1/2}$ (memoryless!)."
        ],
        {
          formulas: [f("Decay Law", "N(t) = N_0 e^{-\\lambda t} = \\frac{N_0}{2^n}"), f("Half & Mean Life", "T_{1/2} = \\frac{\\ln 2}{\\lambda},\\quad \\tau = \\frac{1}{\\lambda} = 1.44\\,T_{1/2}")],
          trap: "Giving $N_{\\text{decayed}} = N_0 e^{-\\lambda t}$ instead of $N_0(1 - e^{-\\lambda t})$, or confusing Curie ($3.7\\times 10^{10}$) with Rutherford ($10^6$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Radioactivity", "High-Yield"]
        }
      ),
      fc(
        "Parallel (Simultaneous) Radioactive Decay",
        "Advanced Radioactivity",
        "A nucleus decays simultaneously via two independent channels with constants $\\lambda_1, \\lambda_2$ (half-lives $T_1, T_2$). Find $\\lambda_{\\text{eff}}$, $T_{\\text{eff}}$, and branching ratio.",
        "$\\lambda_{\\text{eff}} = \\lambda_1 + \\lambda_2 \\implies \\frac{1}{T_{\\text{eff}}} = \\frac{1}{T_1} + \\frac{1}{T_2} \\implies T_{\\text{eff}} = \\frac{T_1 T_2}{T_1 + T_2}$ and $\\frac{1}{\\tau_{\\text{eff}}} = \\frac{1}{\\tau_1} + \\frac{1}{\\tau_2}$. Branching ratio of daughters formed: $\\frac{N_1}{N_2} = \\frac{\\lambda_1}{\\lambda_2} = \\frac{T_2}{T_1}$.",
        [
          "Notice $T_{\\text{eff}}$ is ALWAYS SMALLER than both $T_1$ and $T_2$ (two exit channels empty the parent faster!).",
          "Fraction of parent nuclei decaying via channel 1 is $\\frac{\\lambda_1}{\\lambda_1 + \\lambda_2}$ at EVERY instant $t$.",
          "For a mixture of TWO DIFFERENT radioactive species $A$ and $B$: total activity is $A_{\\text{tot}}(t) = \\lambda_A N_{A0}e^{-\\lambda_A t} + \\lambda_B N_{B0}e^{-\\lambda_B t}$ (NOT a single exponential!)."
        ],
        {
          formulas: [f("Effective Decay", "\\lambda_{\\text{eff}} = \\lambda_1 + \\lambda_2,\\quad T_{\\text{eff}} = \\frac{T_1 T_2}{T_1 + T_2}"), f("Branch Ratio", "\\frac{N_1}{N_2} = \\frac{\\lambda_1}{\\lambda_2}")],
          trap: "Adding half-lives ($T_1 + T_2$) instead of reciprocals ($1/T_1 + 1/T_2$) for parallel decay channels!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Radioactivity", "PYQ"]
        }
      ),
      fc(
        "Production + Decay & Successive Decay ($A \\to B \\to C$)",
        "Advanced Radioactivity",
        "Write $N(t)$ when nuclei are produced at constant rate $R$ while decaying at $\\lambda$, and the peak condition for $A \\xrightarrow{\\lambda_1} B \\xrightarrow{\\lambda_2} C$.",
        "Constant production $R$: $\\frac{dN}{dt} = R - \\lambda N \\implies N(t) = \\frac{R}{\\lambda}(1 - e^{-\\lambda t})$, saturating at $N_{\\max} = \\frac{R}{\\lambda}$ (activity $\\to R$). Successive decay ($N_{B0} = 0$): $N_B(t) = \\frac{\\lambda_1 N_0}{\\lambda_2 - \\lambda_1}(e^{-\\lambda_1 t} - e^{-\\lambda_2 t})$; $N_B$ is MAXIMUM when $\\lambda_1 N_A = \\lambda_2 N_B$ (transient equilibrium!) at $t_m = \\frac{\\ln(\\lambda_1 / \\lambda_2)}{\\lambda_1 - \\lambda_2}$.",
        [
          "At secular equilibrium ($\\lambda_1 \\ll \\lambda_2$, parent much longer-lived than daughter): $\\lambda_1 N_A \\approx \\lambda_2 N_B \\implies \\frac{N_A}{N_B} = \\frac{T_{1/2,A}}{T_{1/2,B}}$ (activities become equal!).",
          "Notice production + decay has the EXACT same curve as RC charging ($1 - e^{-\\lambda t}$), reaching $N_{\\max}/2$ in exactly ONE half-life $T_{1/2}$!",
          "For carbon-14 dating: $t = \\frac{T_{1/2}}{\\ln 2}\\ln\\left(\\frac{A_0}{A}\\right)$ (with $T_{1/2} \\approx 5730\\,\\text{years}$)."
        ],
        {
          formulas: [f("Production + Decay", "N(t) = \\frac{R}{\\lambda}(1 - e^{-\\lambda t})"), f("Peak Daughter Time", "t_m = \\frac{\\ln(\\lambda_1 / \\lambda_2)}{\\lambda_1 - \\lambda_2}"), f("Equilibrium", "\\lambda_1 N_A = \\lambda_2 N_B")],
          trap: "Forgetting that $N_B$ reaches its maximum precisely when its formation rate ($\\lambda_1 N_A$) equals its decay rate ($\\lambda_2 N_B$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["JEE Adv", "Formula"]
        }
      ),
      fc(
        "Nuclear Fission & Thermal Reactors",
        "Fission & Reactors",
        "Summarize $^{235}\\text{U}$ thermal fission energy, reproduction factor $k$, and the roles of moderator, control rods, and coolant.",
        "$^{235}_{92}\\text{U} + ^1_0 n \\to \\text{fragments} + (2\\text{ to }3)\\,^1_0 n + \\sim 200\\,\\text{MeV}$ ($\\approx 0.85\\,\\text{MeV/nucleon}$). Reactor parts: Moderator ($\\text{D}_2\\text{O}$, graphite, $\\text{H}_2\\text{O}$ — slows fast neutrons to thermal energies $\\sim 0.025\\,\\text{eV}$ via elastic collisions); Control rods (Cadmium / Boron — absorb excess neutrons); Coolant (water / liquid Na — carries heat to turbines).",
        [
          "Multiplication factor $k$: $k = 1$ (critical, steady power), $k > 1$ (supercritical, exponential runaway), $k < 1$ (subcritical, shuts down).",
          "Power relation: $P = (\\text{fissions/sec}) \\times E_{\\text{fission}}$ ($1\\,\\text{W}$ needs $\\approx 3.125\\times 10^{10}$ fissions/sec at $200\\,\\text{MeV}$ each!).",
          "Why light nuclei ($\text{D}_2\text{O}$ / graphite) make the best moderators: elastic energy transfer $\\frac{4m_1 m_2}{(m_1+m_2)^2}$ is maximized when moderator nucleus mass is close to neutron mass, with low neutron absorption!"
        ],
        {
          formulas: [f("Reactor Power", "P = \\left(\\frac{dN_f}{dt}\\right) E_{\\text{fission}}"), f("Fission Energy", "E_{\\text{U-235}} \\approx 200\\,\\text{MeV}")],
          trap: "Confusing Moderator (SLOWS neutrons, e.g. heavy water/graphite) with Control Rods (ABSORBS neutrons, e.g. Cadmium/Boron)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Reactor", "NCERT"]
        }
      ),
      fc(
        "Nuclear Fusion & Solar Proton-Proton Cycle",
        "Nuclear Fusion",
        "Write the net solar fusion reaction, why fusion needs ultra-high $T$, and compare energy per event vs energy per kg for fission vs fusion.",
        "Net solar pp-cycle: $4\\,^1_1\\text{H} \\to \,^4_2\\text{He} + 2e^+ + 2\\nu + 26.7\\,\\text{MeV}$ ($\\approx 6.7\\,\\text{MeV/nucleon}$!). Fusion requires $T \\sim 10^7$–$10^8\\,\\text{K}$ (thermonuclear) to overcome Coulomb repulsion between positive nuclei.",
        [
          "Fission releases MORE energy per single reaction ($200\\,\\text{MeV} > 26.7\\,\\text{MeV}$), whereas Fusion releases ~7–8× MORE energy PER NUCLEON / PER KG ($6.7\\,\\text{MeV/u}$ vs $0.85\\,\\text{MeV/u}$)!",
          "D-T fusion ($^2\\text{H} + ^3\\text{H} \\to \,^4\\text{He} + n + 17.6\\,\\text{MeV}$) is the easiest terrestrial fusion reaction.",
          "Both fission AND fusion convert a tiny fraction of rest mass into kinetic/radiation energy by moving nuclei closer to the $^{56}\\text{Fe}$ binding-energy peak."
        ],
        {
          formulas: [f("Solar pp-Cycle", "4\\,^1_1\\text{H} \\to \\,^4_2\\text{He} + 2e^+ + 2\\nu + 26.7\\,\\text{MeV}")],
          trap: "Saying fission releases more energy per kilogram than fusion — fission wins per EVENT, fusion wins hugely per KILOGRAM!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Fusion", "NCERT"]
        }
      ),
      fc(
        "Decay Fraction & Multi-Half-Life Ratio Shortcuts",
        "Radioactivity Shortcuts",
        "Write the exact time formula between two surviving fractions (e.g. $2/3$ decayed vs $1/3$ decayed) and the small-time decay approximation.",
        "Time elapsed between remaining amounts $N_1$ and $N_2$: $\\Delta t = \\frac{T_{1/2}}{\\ln 2}\\ln\\left(\\frac{N_1}{N_2}\\right) = T_{1/2}\\log_2\\left(\\frac{N_1}{N_2}\\right)$. Notice: time from $1/3$ decayed ($2/3$ left) to $2/3$ decayed ($1/3$ left) is EXACTLY $1\\,T_{1/2}$ because $\\frac{2/3}{1/3} = 2$!",
        [
          "Similarly, time from $33\\%$ decayed ($67\\%$ left) to $67\\%$ decayed ($33\\%$ left) is $T_{1/2}$!",
          "Time from $20\\%$ decayed ($80\\%$ left) to $60\\%$ decayed ($40\\%$ left) is ALSO exactly $1\\,T_{1/2}$!",
          "Always convert 'fraction DECAYED' ($f_d$) to 'fraction REMAINING' ($1 - f_d$) before taking ratios!"
        ],
        {
          formulas: [f("Ratio Time", "\\Delta t = T_{1/2}\\log_2\\left(\\frac{N_{\\text{rem},1}}{N_{\\text{rem},2}}\\right)")],
          trap: "Taking the ratio of DECAYED fractions instead of REMAINING fractions ($1 - f_d$) — $20\\%$ to $60\\%$ decayed is $80\\% \\to 40\\%$ remaining, which is $1\\,T_{1/2}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortcut", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "Nuclear Size, Mass Defect & Binding Energy",
        [
          "Nuclear radius $R = R_0 A^{1/3}$ ($R_0 \\approx 1.2\\,\\text{fm}$); nuclear density $\\rho \\approx 2.3\\times 10^{17}\\,\\text{kg/m}^3$ is CONSTANT (independent of $A$!).",
          "$1\\,\\text{u} \\equiv 931.5\\,\\text{MeV}/c^2$; mass defect $\\Delta m = Zm_p + (A-Z)m_n - M_{\\text{nuc}}$; $BE = \\Delta m\\,c^2$.",
          "$BE/A$ peaks at $^{56}\\text{Fe}$ ($8.75\\,\\text{MeV}$), stays flat ($\\sim 8.5\\,\\text{MeV}$) for $30 < A < 170$ (saturation of short-range nuclear force).",
          "Nuclear force: strongest, short-range ($< 2\\,\\text{fm}$), charge-independent, attractive at $1$–$2\\,\\text{fm}$, strongly repulsive below $0.8\\,\\text{fm}$."
        ],
        {
          highYield: true,
          values: [v("1 amu", "931.5 MeV / c^2"), v("Nuclear Density", "Constant (~2.3 x 10^17 kg/m^3)")],
          formulas: [f("Radius", "R = R_0 A^{1/3}"), f("Binding Energy", "BE = \\Delta m\\,(\\text{u})\\times 931.5\\,\\text{MeV}")]
        }
      ),
      note(
        "Q-Value & Alpha/Beta/Gamma Decays",
        [
          "Reaction energy: $Q = (m_R - m_P)c^2 = BE_P - BE_R = K_P - K_R$; endoergic threshold $K_{\\text{th}} = |Q|(1 + m_1/m_2)$.",
          "$\\alpha$-decay ($A-4, Z-2$): discrete spectrum, $K_\\alpha = \\frac{A - 4}{A}Q$, $K_{\\text{daughter}} = \\frac{4}{A}Q$.",
          "$\\beta^-$ ($n \\to p + e^- + \\bar{\\nu}$, $Z+1$): continuous spectrum, $Q = (M_X - M_Y)c^2$.",
          "$\\beta^+$ ($p \\to n + e^+ + \\nu$, $Z-1$): requires atomic mass $M_X > M_Y + 2m_e$, $Q = (M_X - M_Y - 2m_e)c^2$; K-capture ($Z-1$) needs only $M_X > M_Y$."
        ],
        {
          highYield: true,
          values: [v("Beta+ Atomic Mass Shift", "Subtract 2 m_e c^2 = 1.022 MeV"), v("Decay Counts", "n_alpha = delta A / 4, n_beta = 2 n_alpha - delta Z")],
          formulas: [f("Q-Value", "Q = BE_P - BE_R = (m_R - m_P)c^2"), f("Alpha KE", "K_\\alpha = \\frac{A - 4}{A}Q")]
        }
      ),
      note(
        "Radioactive Decay Law, Parallel & Successive Decay",
        [
          "$N = N_0 e^{-\\lambda t} = N_0/2^n$, $A = \\lambda N = A_0 e^{-\\lambda t}$, $T_{1/2} = \\frac{0.693}{\\lambda}$, $\\tau = \\frac{1}{\\lambda} = 1.44\\,T_{1/2}$; $\\lambda$ is unaffected by $T, P,$ or chemistry.",
          "Activity units: $1\\,\\text{Ci} = 3.7\\times 10^{10}\\,\\text{Bq}$, $1\\,\\text{Rd} = 10^6\\,\\text{Bq}$; time between remaining fractions $\\Delta t = T_{1/2}\\log_2(N_1/N_2)$.",
          "Parallel channels: $\\lambda_{\\text{eff}} = \\lambda_1 + \\lambda_2$, $T_{\\text{eff}} = \\frac{T_1 T_2}{T_1 + T_2}$, daughter ratio $N_1/N_2 = \\lambda_1/\\lambda_2$.",
          "Constant production $R$: $N(t) = \\frac{R}{\\lambda}(1 - e^{-\\lambda t})$ ($N_{\\max} = R/\\lambda$). Successive $A\\to B\\to C$: $N_B$ peaks at $t_m = \\frac{\\ln(\\lambda_1/\\lambda_2)}{\\lambda_1 - \\lambda_2}$ where $\\lambda_1 N_A = \\lambda_2 N_B$."
        ],
        {
          highYield: true,
          values: [v("1 Curie", "3.7 x 10^10 Bq"), v("Mean vs Half Life", "tau = 1.44 T_1/2")],
          formulas: [f("Parallel Half-Life", "T_{\\text{eff}} = \\frac{T_1 T_2}{T_1 + T_2}"), f("Production + Decay", "N(t) = \\frac{R}{\\lambda}(1 - e^{-\\lambda t})")]
        }
      ),
      note(
        "Fission, Reactors & Fusion",
        [
          "$^{235}\\text{U}$ thermal fission releases $\\sim 200\\,\\text{MeV}$ ($0.85\\,\\text{MeV/u}$) plus $2$–$3$ fast neutrons.",
          "Reactor control: Moderator ($\\text{D}_2\\text{O}$, graphite) slows fast neutrons; Control rods (Cd, B) absorb excess neutrons to keep $k = 1$ (critical).",
          "Solar pp-cycle fusion: $4\\,^1\\text{H} \\to \,^4\\text{He} + 2e^+ + 2\\nu + 26.7\\,\\text{MeV}$ ($6.7\\,\\text{MeV/u}$ — far more energy per kg than fission!)."
        ],
        {
          highYield: true,
          values: [v("Moderator vs Control Rods", "D2O/Graphite slows; Cd/B absorbs"), v("Energy per kg", "Fusion >> Fission")],
          formulas: [f("Reactor Power", "P = \\left(\\frac{dN_f}{dt}\\right) E_{\\text{fission}}")]
        }
      )
    ],
    mindMap: [
      branch("Structure & Binding Energy", "Radius, density & nuclear force", [
        ["Size & Density", "R = R_0 A^(1/3); constant density for all A", "R = R_0 A^{1/3}", true],
        ["BE Curve & Force", "Fe-56 peak (8.75 MeV); short-range, saturated, repulsive <0.8 fm", "1\\,\\text{u} = 931.5\\,\\text{MeV}/c^2", true]
      ]),
      branch("Reactions & Decay Modes", "Q-value, alpha, beta & gamma", [
        ["Q-Value", "(m_R - m_P)c^2 = BE_P - BE_R; threshold |Q|(1+m1/m2)", "Q = BE_P - BE_R", true],
        ["Alpha & Beta", "K_alpha = (A-4)Q/A; beta+ subtracts 2m_e c^2", "K_\\alpha = \\frac{A-4}{A}Q", true]
      ]),
      branch("Radioactivity Kinetics", "Decay law, parallel & successive", [
        ["Decay Law", "N = N0 e^(-lambda t); tau = 1.44 T_1/2", "T_{1/2} = \\frac{\\ln 2}{\\lambda}", true],
        ["Parallel & Production", "T_eff = T1 T2/(T1+T2); N = (R/lambda)(1-e^(-lambda t))", "T_{\\text{eff}} = \\frac{T_1 T_2}{T_1 + T_2}", true]
      ]),
      branch("Fission & Fusion", "Reactors & stellar energy", [
        ["Fission Reactor", "200 MeV/event; D2O slows, Cd/B absorbs, k = 1", "P = \\frac{dN_f}{dt}E_f", true],
        ["Fusion", "26.7 MeV (4H -> He); wins per kg; needs 10^8 K", "", false]
      ])
    ]
  },

  {
    slug: "semiconductor-electronics",
    overview: "Energy bands, intrinsic/extrinsic semiconductors & mass action law, p-n junction & biasing, diode circuits, half/full-wave rectifiers, Zener voltage regulator, photodiode/LED/solar cell, BJT gains, and logic gates with De Morgan's laws.",
    flashcards: [
      fc(
        "Energy Bands & Temperature Effect on Conductivity",
        "Band Theory",
        "Compare band gaps ($E_g$) of conductors, semiconductors, and insulators, and state why heating lowers semiconductor resistance.",
        "Conductors: $E_g = 0$ (overlapping bands). Semiconductors: $E_g < 3\\,\\text{eV}$ (Ge $0.7\\,\\text{eV}$, Si $1.1\\,\\text{eV}$, GaAs $1.43\\,\\text{eV}$). Insulators: $E_g > 3\\,\\text{eV}$ (diamond $\\approx 5.4\\,\\text{eV}$). Heating semiconductors breaks covalent bonds exponentially ($n_i \\propto e^{-E_g/(2k_B T)}$), so $\\sigma$ RISES and $R$ FALLS ($\\alpha < 0$)!",
        [
          "At $T = 0\\,\\text{K}$, a pure (intrinsic) semiconductor has an empty conduction band and full valence band, behaving as a PERFECT INSULATOR!",
          "Because $E_g$ determines optical absorption threshold $\\lambda_{\\max} = \\frac{hc}{E_g}$, Si absorbs wavelengths $\\le 1127\\,\\text{nm}$.",
          "As $T$ rises in metals, $n$ stays constant while $\\tau$ falls $\\implies R$ rises; in semiconductors, exponential rise in $n$ overwhelms $\\tau$ drop $\\implies R$ falls."
        ],
        {
          formulas: [f("Semiconductor Band Gaps", "E_g(\\text{Ge}) = 0.7\\,\\text{eV},\\quad E_g(\\text{Si}) = 1.1\\,\\text{eV}")],
          trap: "Thinking a pure silicon crystal conducts at $0\\,\\text{K}$ — at absolute zero, intrinsic semiconductors are perfect insulators!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Bands", "NCERT"]
        }
      ),
      fc(
        "Intrinsic, Extrinsic Semiconductors & Mass Action Law",
        "Doping & Carriers",
        "Write conductivity $\\sigma$, the Mass Action Law, and compare n-type vs p-type doping (including net crystal charge!).",
        "Conductivity: $\\sigma = e(n_e\\mu_e + n_h\\mu_h)$ ($\\mu_e > \\mu_h$). Mass Action Law (thermal equilibrium): $n_e n_h = n_i^2$. n-type: pentavalent Group-15 donors (P, As, Sb) $\\Rightarrow n_e \\approx N_d \\gg n_h = n_i^2/N_d$. p-type: trivalent Group-13 acceptors (B, Al, In, Ga) $\\Rightarrow n_h \\approx N_a \\gg n_e = n_i^2/N_a$.",
        [
          "CRITICAL NCERT FACT: Both n-type AND p-type semiconductors are STRICTLY ELECTRICALLY NEUTRAL overall (each donor/acceptor atom is neutral before doping — mobile electrons balance fixed $+$ donor ions!)!",
          "Donor energy level sits just BELOW the conduction band ($\\sim 0.01$–$0.05\\,\\text{eV}$); acceptor energy level sits just ABOVE the valence band.",
          "Doping typically adds only $1$ impurity atom per $10^6$–$10^8$ host atoms, yet boosts conductivity by orders of magnitude."
        ],
        {
          formulas: [f("Mass Action Law", "n_e n_h = n_i^2"), f("Conductivity", "\\sigma = e(n_e\\mu_e + n_h\\mu_h)")],
          trap: "Saying an n-type semiconductor is negatively charged or a p-type is positively charged — BOTH are completely electrically neutral!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Doping", "Trap"]
        }
      ),
      fc(
        "p-n Junction Formation & Depletion Region",
        "p-n Junction",
        "Explain diffusion vs drift currents, barrier electric field direction, and how doping controls depletion width $W$.",
        "At junction formation: majority carriers DIFFUSE ($e^-$ n$\\to$p, holes p$\\to$n), uncovering immobile $+$ donor ions on the n-side and $-$ acceptor ions on the p-side! This builds an internal electric field pointing from **n to p** ($E \\sim V_B/W$) and barrier potential $V_B$ ($\\approx 0.7\\,\\text{V}$ Si, $0.3\\,\\text{V}$ Ge), driving minority DRIFT current until $I_{\\text{diff}} = I_{\\text{drift}}$ ($I_{\\text{net}} = 0$).",
        [
          "Heavier doping produces a NARROWER depletion layer ($W \\propto 1/\\sqrt{N}$) and stronger built-in electric field!",
          "Depletion region is depleted of FREE charge carriers (contains ONLY immobile ionized dopant atoms!).",
          "Built-in potential $V_B$ CANNOT drive current in an external wire shorted across an unbiased diode (contact potentials cancel around the closed loop!)."
        ],
        {
          formulas: [f("Barrier Electric Field", "E_{\\text{avg}} = \\frac{V_B}{W} \\; (\\text{directed } n \\to p)")],
          trap: "Saying the built-in electric field in a p-n junction points from p to n — p-side has negative acceptor ions and n-side has positive donor ions, so $\\vec{E}$ points from **n to p**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["p-n Junction", "Trap"]
        }
      ),
      fc(
        "Forward Bias vs Reverse Bias",
        "Diode Characteristics",
        "Compare barrier height, depletion width, dominant current carrier, and resistance in Forward Bias vs Reverse Bias.",
        "Forward Bias ($V_p > V_n$): barrier drops to $V_B - V$, depletion layer NARROWS, resistance is very LOW, large majority DIFFUSION current ($\text{mA}$) surges above knee voltage ($0.7\\,\\text{V}$ Si, $0.3\\,\\text{V}$ Ge). Reverse Bias ($V_p < V_n$): barrier rises to $V_B + V$, depletion layer WIDENS, resistance is huge ($\\text{M}\\Omega$), tiny minority DRIFT saturation current ($\\mu\\text{A}$/$\text{nA}$, $T$-dependent) flows until breakdown.",
        [
          "Dynamic (AC) resistance of a diode: $r_d = \\frac{\\Delta V}{\\Delta I}$ (evaluated from the slope of the $I$-$V$ curve, NOT $V/I$!).",
          "Ideal diode circuit model: Forward bias ($V_p > V_n$) $\\Rightarrow 0\\,\\Omega$ closed wire; Reverse bias ($V_p < V_n$) $\\Rightarrow \\infty\\,\\Omega$ open switch.",
          "Practical diode model in forward bias: replace diode with a constant $V_B$ battery opposing forward current (plus $r_d$ if given)."
        ],
        {
          formulas: [f("Dynamic Resistance", "r_d = \\frac{\\Delta V}{\\Delta I}"), f("Forward Current", "I = \\frac{V_{\\text{supply}} - V_B}{R}")],
          trap: "Checking only whether the p-side is connected to a positive voltage instead of checking $V_p > V_n$ (e.g. $V_p = +2\\,\\text{V}, V_n = +5\\,\\text{V}$ is REVERSE biased; $V_p = -2\\,\\text{V}, V_n = -5\\,\\text{V}$ is FORWARD biased!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Diode", "High-Yield"]
        }
      ),
      fc(
        "Half-Wave & Full-Wave Rectifiers",
        "Rectifiers",
        "Compare diode count, output ripple frequency, $V_{\\text{dc}}$, $V_{\\text{rms}}$, and max efficiency for Half-Wave vs Full-Wave rectifiers.",
        "Half-Wave (1 diode): output ripple freq $= f_{\\text{in}}$, $V_{\\text{dc}} = \\frac{V_0}{\\pi}$, $V_{\\text{rms}} = \\frac{V_0}{2}$, $\\eta_{\\max} = 40.6\\%$. Full-Wave (2 diodes center-tap OR 4 diodes bridge): output ripple freq $= 2f_{\\text{in}}$, $V_{\\text{dc}} = \\frac{2V_0}{\\pi}$, $V_{\\text{rms}} = \\frac{V_0}{\\sqrt{2}}$, $\\eta_{\\max} = 81.2\\%$.",
        [
          "For $50\\,\\text{Hz}$ AC input: HWR output fundamental ripple is $50\\,\\text{Hz}$, while FWR output fundamental ripple is $100\\,\\text{Hz}$!",
          "Shunt capacitor filter connected in PARALLEL with load $R_L$ smooths pulsating DC into steady DC (requires time constant $R_L C \\gg T$).",
          "Bridge FWR (4 diodes) eliminates the bulky center-tap transformer; during each half-cycle, TWO opposite diodes conduct in series."
        ],
        {
          formulas: [f("HWR Output", "V_{\\text{dc}} = \\frac{V_0}{\\pi},\\; f_{\\text{out}} = f_{\\text{in}}"), f("FWR Output", "V_{\\text{dc}} = \\frac{2V_0}{\\pi},\\; f_{\\text{out}} = 2f_{\\text{in}}")],
          trap: "Giving $f_{\\text{out}} = 50\\,\\text{Hz}$ for a full-wave rectifier fed by $50\\,\\text{Hz}$ mains — flipping the negative half-cycle upward DOUBLES the ripple frequency to $100\\,\\text{Hz}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Rectifiers", "PYQ"]
        }
      ),
      fc(
        "Zener Diode Voltage Regulator",
        "Zener Diode",
        "How does a Zener diode regulate voltage, and what are the exact equations & activation check for a Zener regulator circuit?",
        "Heavily doped p-n junction designed to work in REVERSE BREAKDOWN at constant voltage $V_Z$ ($I_Z$ changes sharply while $V_Z$ stays constant!). Circuit (series $R_s$, load $R_L$, input $V_{\\text{in}}$): FIRST check open-circuit divider $V_{\\text{open}} = V_{\\text{in}}\\frac{R_L}{R_s + R_L}$! If $V_{\\text{open}} \\ge V_Z$: Zener is ON $\\Rightarrow V_L = V_Z$, $I_s = \\frac{V_{\\text{in}} - V_Z}{R_s}$, $I_L = \\frac{V_Z}{R_L}$, and $I_Z = I_s - I_L$.",
        [
          "CRITICAL CHECK: If $V_{\\text{open}} = V_{\\text{in}}\\frac{R_L}{R_s + R_L} < V_Z$, the Zener NEVER breaks down ($I_Z = 0$, open circuit!) and $V_L = V_{\\text{open}}$!",
          "Zener power dissipation: $P_Z = V_Z I_Z \\le P_{Z,\\max}$ (maximum Zener current occurs when $V_{\\text{in}}$ is MAX and $R_L$ is MAX / open-circuit!).",
          "Zener breakdown ($V_Z < 5\\,\\text{V}$, heavy doping, quantum tunneling) has negative temp coeff; Avalanche breakdown ($V_Z > 6\\,\\text{V}$, impact ionization) has positive temp coeff."
        ],
        {
          formulas: [f("Activation Check", "V_{\\text{in}}\\frac{R_L}{R_s + R_L} \\ge V_Z"), f("Zener Current", "I_Z = \\frac{V_{\\text{in}} - V_Z}{R_s} - \\frac{V_Z}{R_L}")],
          trap: "Assuming the Zener is automatically ON just because $V_{\\text{in}} > V_Z$ — always check that the voltage divider $V_{\\text{in}} R_L / (R_s + R_L) \\ge V_Z$ first (if $I_Z$ comes out negative, Zener is OFF and $I_Z = 0$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Zener", "High-Yield"]
        }
      ),
      fc(
        "Photodiode, LED & Solar Cell",
        "Optoelectronic Devices",
        "Compare the biasing mode, $I$-$V$ quadrant, and working principle of Photodiode, LED, and Solar Cell.",
        "Photodiode: operated in **REVERSE BIAS** (3rd quadrant; reverse saturation current grows linearly with light intensity — fractional change in minority current is huge & easy to measure!). LED: heavily doped **FORWARD BIAS** (1st quadrant; emits photon $\\lambda = \\frac{hc}{E_g}$ via recombination, e.g. GaAsP). Solar Cell: **NO EXTERNAL BIAS** (4th quadrant; photogenerated $e^-$-hole pairs swept by built-in field create $V_{oc}$ and $I_{sc}$, optimal $E_g \\approx 1.0$–$1.8\\,\\text{eV}$ like Si, GaAs).",
        [
          "Photodiode detects light only when incident photon energy $h\\nu > E_g$ ($\\lambda < \\frac{hc}{E_g}$).",
          "Why Si and Ge are NOT used for visible LEDs: they are INDIRECT band-gap semiconductors (recombination releases heat/phonons instead of photons, and $E_g$ lies in IR anyway!).",
          "Solar cell $I$-$V$ curve lies strictly in the 4th quadrant (delivers power to load instead of consuming power!)."
        ],
        {
          formulas: [f("LED Wavelength", "\\lambda \\approx \\frac{hc}{E_g} = \\frac{1240}{E_g\\,(\\text{eV})}\\,\\text{nm}")],
          trap: "Saying a photodiode is operated in forward bias or a solar cell needs an external battery bias!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Optoelectronics", "NCERT"]
        }
      ),
      fc(
        "Basic & Universal Logic Gates",
        "Digital Electronics",
        "Write the Boolean expressions and truth-table fingerprints of NOT, AND, OR, NAND, NOR, XOR, and XNOR.",
        "NOT: $\\bar{A}$. AND: $A\\cdot B$ (1 iff all 1). OR: $A + B$ (0 iff all 0). NAND: $\\overline{A\\cdot B}$ (0 iff all 1). NOR: $\\overline{A + B}$ (1 iff all 0). XOR: $A\\oplus B = A\\bar{B} + \\bar{A}B$ (1 iff inputs DIFFER). XNOR: $\\overline{A\\oplus B} = AB + \\bar{A}\\bar{B}$ (1 iff inputs MATCH).",
        [
          "NAND and NOR are called **UNIVERSAL GATES** because ANY Boolean function or other gate can be constructed using ONLY NAND gates (or ONLY NOR gates)!",
          "Shorting both inputs of a NAND gate OR a NOR gate turns it into a **NOT** gate ($\\overline{A\\cdot A} = \\bar{A}$, $\\overline{A+A} = \\bar{A}$).",
          "Minimum universal gates to build others: NAND $\\to$ NOT (1), AND (2), OR (3), NOR (4), XOR (4)!"
        ],
        {
          formulas: [f("XOR & XNOR", "A\\oplus B = A\\bar{B} + \\bar{A}B,\\quad \\overline{A\\oplus B} = AB + \\bar{A}\\bar{B}")],
          trap: "Confusing XOR (outputs 1 when inputs are DIFFERENT) with XNOR (outputs 1 when inputs are EQUAL)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Logic Gates", "Core"]
        }
      ),
      fc(
        "De Morgan's Laws & Bubble-Pushing Gate Simplification",
        "Digital Electronics",
        "State De Morgan's two theorems and the instant bubble-pushing trick to decode multi-gate logic diagrams.",
        "$\\overline{A + B} = \\bar{A}\\cdot\\bar{B}$ and $\\overline{A\\cdot B} = \\bar{A} + \\bar{B}$ ('break the bar, change the sign!'). Bubble-pushing equivalences: **NOR = Bubbled-input AND**; **NAND = Bubbled-input OR**; two bubbles in series on the same wire CANCEL!",
        [
          "Classic JEE circuit 1: Two NOT gates feeding into a NAND gate $\\implies \\overline{\\bar{A}\\cdot\\bar{B}} = A + B$ (**OR gate**!).",
          "Classic JEE circuit 2: Two NOT gates feeding into a NOR gate $\\implies \\overline{\\bar{A} + \\bar{B}} = A\\cdot B$ (**AND gate**!).",
          "Fastest exam verification: ALWAYS test all 4 input pairs $(0,0), (0,1), (1,0), (1,1)$ on a suspicious logic diagram — takes 15 seconds and guarantees $100\\%$ accuracy!"
        ],
        {
          formulas: [f("De Morgan 1", "\\overline{A + B} = \\bar{A}\\cdot\\bar{B}"), f("De Morgan 2", "\\overline{A\\cdot B} = \\bar{A} + \\bar{B}")],
          trap: "Writing $\\overline{A\\cdot B} = \\bar{A}\\cdot\\bar{B}$ without flipping $\\cdot$ to $+$ when breaking the bar!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Logic Gates", "PYQ"]
        }
      ),
      fc(
        "Diode-Resistor Logic Circuits",
        "Digital Electronics",
        "How do you recognize a Diode OR gate vs a Diode AND gate from a circuit diagram?",
        "Diode OR gate: inputs connect to **p-sides (anodes)** of diodes, common **n-sides (cathodes)** go to output & grounded pull-down resistor $R$ (any high input forward-biases its diode and pulls $Y$ HIGH!). Diode AND gate: inputs connect to **n-sides (cathodes)** of diodes, common **p-sides (anodes)** go to output & pull-up resistor $R$ connected to $+V_{cc}$ (any low input forward-biases its diode and pulls $Y$ LOW!).",
        [
          "Quick check for ANY diode-resistor gate: test $(A,B) = (0,0), (0,1), (1,0), (1,1)$ with ideal diodes ($0\\,\\text{V}$ drop when forward biased)!",
          "Watch out for an LED/lamp in parallel with switches or diodes: if a forward-biased diode shorts the lamp, the lamp turns OFF (acting like a NOT/NOR/NAND behavior!).",
          "If a transistor (CE configuration) follows a diode gate, it INVERTS the output ($0 \\leftrightarrow 1$), turning OR $\\to$ NOR and AND $\\to$ NAND."
        ],
        {
          formulas: [f("Truth Test", "(A,B) \\in \\{(0,0),(0,1),(1,0),(1,1)\\}")],
          trap: "Guessing AND vs OR visually without checking which terminal is tied to $+V_{cc}$ vs Ground!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Logic Gates", "Circuits"]
        }
      ),
      fc(
        "BJT Transistor Currents & CE Amplifier Gains",
        "Transistors (Bonus PYQ)",
        "Write the emitter-base-collector current law, $\\alpha$-$\\beta$ conversion, and CE amplifier voltage & power gains.",
        "$I_E = I_B + I_C$ ($I_B \\ll I_C \\approx I_E$). Current gains: $\\alpha = \\frac{I_C}{I_E} < 1$, $\\beta = \\frac{I_C}{I_B} \\gg 1$, linked by $\\beta = \\frac{\\alpha}{1 - \\alpha}$ and $\\alpha = \\frac{\\beta}{1 + \\beta}$. Common-Emitter (CE) amplifier: $A_v = -\\beta\\frac{R_L}{R_i}$ ($180^\\circ$ phase shift!), power gain $A_p = \\beta A_v = \\beta^2\\frac{R_L}{R_i}$.",
        [
          "Active (amplifying) mode requires Emitter-Base junction FORWARD biased and Collector-Base junction REVERSE biased.",
          "Transconductance $g_m = \\frac{\\Delta I_C}{\\Delta V_{BE}} = \\frac{\\beta}{R_i}$, so $|A_v| = g_m R_L$.",
          "In a CE switch: cutoff ($I_B = 0, V_{\\text{out}} = V_{cc}$, OFF) vs saturation ($V_{\\text{out}} \\approx 0$, ON) gives a NOT gate!"
        ],
        {
          formulas: [f("Alpha-Beta Link", "\\beta = \\frac{\\alpha}{1 - \\alpha},\\quad \\alpha = \\frac{\\beta}{1 + \\beta}"), f("CE Voltage & Power Gain", "A_v = -\\beta\\frac{R_L}{R_i},\\quad A_p = \\beta^2\\frac{R_L}{R_i}")],
          trap: "Forgetting the $180^\\circ$ phase inversion between input and output in a Common-Emitter amplifier, or swapping $\\alpha$ and $\\beta$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Transistor", "Formula"]
        }
      )
    ],
    notes: [
      note(
        "Energy Bands, Doping & Mass Action Law",
        [
          "Band gaps: conductors $E_g = 0$; semiconductors Ge ($0.7\\,\\text{eV}$), Si ($1.1\\,\\text{eV}$), GaAs ($1.43\\,\\text{eV}$); insulators $> 3\\,\\text{eV}$. At $0\\,\\text{K}$, intrinsic semiconductor = perfect insulator.",
          "Heating semiconductors raises carrier density exponentially, so resistance DROPS ($\\alpha < 0$).",
          "Conductivity $\\sigma = e(n_e\\mu_e + n_h\\mu_h)$ ($\\mu_e > \\mu_h$); Mass Action Law $n_e n_h = n_i^2$.",
          "n-type (Group 15 donors P, As, Sb): $n_e \\approx N_d \\gg n_h$; p-type (Group 13 acceptors B, Al, In, Ga): $n_h \\approx N_a \\gg n_e$; BOTH are electrically NEUTRAL overall!"
        ],
        {
          highYield: true,
          values: [v("Si / Ge Band Gap", "1.1 eV / 0.7 eV"), v("Extrinsic Net Charge", "Strictly 0 (neutral!)")],
          formulas: [f("Mass Action", "n_e n_h = n_i^2"), f("Conductivity", "\\sigma = e(n_e\\mu_e + n_h\\mu_h)")]
        }
      ),
      note(
        "p-n Junction, Biasing & Rectifiers",
        [
          "Depletion layer holds immobile $+$ ions (n-side) and $-$ ions (p-side); internal field points **n $\\to$ p**; $V_B \\approx 0.7\\,\\text{V}$ (Si), $0.3\\,\\text{V}$ (Ge); heavier doping narrows $W$.",
          "Forward bias ($V_p > V_n$): barrier drops, $W$ narrows, low resistance, large majority diffusion current ($\\text{mA}$). Reverse bias ($V_p < V_n$): barrier rises, $W$ widens, tiny minority drift current ($\\mu\\text{A}$).",
          "Dynamic resistance $r_d = \\Delta V / \\Delta I$; ideal diode = short in FB, open in RB.",
          "Half-wave rectifier (1 diode): $f_{\\text{out}} = f_{\\text{in}}$, $V_{\\text{dc}} = V_0/\\pi$, $V_{\\text{rms}} = V_0/2$, $\\eta_{\\max} = 40.6\\%$.",
          "Full-wave rectifier (2 center-tap or 4 bridge): $f_{\\text{out}} = 2f_{\\text{in}}$, $V_{\\text{dc}} = 2V_0/\\pi$, $V_{\\text{rms}} = V_0/\\sqrt{2}$, $\\eta_{\\max} = 81.2\\%$."
        ],
        {
          highYield: true,
          values: [v("50 Hz HWR / FWR Ripple", "50 Hz / 100 Hz"), v("Barrier E Direction", "n-side to p-side")],
          formulas: [f("Dynamic R", "r_d = \\frac{\\Delta V}{\\Delta I}"), f("FWR DC Voltage", "V_{\\text{dc}} = \\frac{2V_0}{\\pi}")]
        }
      ),
      note(
        "Zener Regulator & Optoelectronic Diodes",
        [
          "Zener diode operates in REVERSE BREAKDOWN at constant $V_Z$. Check activation first: $V_{\\text{open}} = V_{\\text{in}}\\frac{R_L}{R_s + R_L} \\ge V_Z$!",
          "When ON: $V_L = V_Z$, $I_s = \\frac{V_{\\text{in}} - V_Z}{R_s}$, $I_L = \\frac{V_Z}{R_L}$, $I_Z = I_s - I_L$, $P_Z = V_Z I_Z$. If $V_{\\text{open}} < V_Z$, Zener is OFF ($I_Z = 0, V_L = V_{\\text{open}}$).",
          "Photodiode: REVERSE bias (3rd quadrant, current $\\propto$ light intensity). LED: FORWARD bias (1st quadrant, $\\lambda = hc/E_g$, direct-bandgap GaAsP). Solar cell: ZERO external bias (4th quadrant, $E_g \\approx 1$–$1.8\\,\\text{eV}$)."
        ],
        {
          highYield: true,
          values: [v("Photodiode / LED / Solar", "Reverse / Forward / Unbiased (4th quad)"), v("Zener OFF Condition", "V_in * R_L / (R_s + R_L) < V_Z")],
          formulas: [f("Zener Current", "I_Z = \\frac{V_{\\text{in}} - V_Z}{R_s} - \\frac{V_Z}{R_L}"), f("LED Wavelength", "\\lambda = \\frac{1240}{E_g\\,(\\text{eV})}\\,\\text{nm}")]
        }
      ),
      note(
        "Logic Gates, De Morgan's Laws & BJT Gains",
        [
          "Universal gates: NAND ($\\overline{A\\cdot B}$) and NOR ($\\overline{A+B}$); shorting inputs makes a NOT gate.",
          "XOR ($A\\bar{B} + \\bar{A}B$) = 1 when inputs differ; XNOR ($AB + \\bar{A}\\bar{B}$) = 1 when inputs match.",
          "De Morgan's Laws: $\\overline{A+B} = \\bar{A}\\cdot\\bar{B}$ (NOR = bubbled AND) and $\\overline{A\\cdot B} = \\bar{A}+\\bar{B}$ (NAND = bubbled OR). Always double-check circuits with all 4 input pairs!",
          "BJT (bonus): $I_E = I_B + I_C$, $\\beta = \\frac{\\alpha}{1-\\alpha}$, $\\alpha = \\frac{\\beta}{1+\\beta}$, CE amplifier $A_v = -\\beta\\frac{R_L}{R_i}$, $A_p = \\beta^2\\frac{R_L}{R_i}$."
        ],
        {
          highYield: true,
          values: [v("NOT+NOT -> NAND", "Equals OR gate"), v("NOT+NOT -> NOR", "Equals AND gate")],
          formulas: [f("De Morgan", "\\overline{A+B} = \\bar{A}\\cdot\\bar{B},\\quad \\overline{A\\cdot B} = \\bar{A}+\\bar{B}"), f("BJT Link", "\\beta = \\frac{\\alpha}{1 - \\alpha}")]
        }
      )
    ],
    mindMap: [
      branch("Bands & Doping", "Intrinsic, extrinsic & mass action", [
        ["Band Gaps", "Ge 0.7 eV, Si 1.1 eV; alpha < 0; insulator at 0 K", "E_g(\\text{Si}) = 1.1\\,\\text{eV}", true],
        ["Mass Action & Neutrality", "n_e n_h = n_i^2; n-type & p-type both neutral", "n_e n_h = n_i^2", true]
      ]),
      branch("p-n Junction & Rectifiers", "Biasing, HWR & FWR", [
        ["Junction & Bias", "Internal E points n->p; FB V_p > V_n, RB V_p < V_n", "r_d = \\frac{\\Delta V}{\\Delta I}", true],
        ["Rectifiers", "HWR f_in (V0/pi), FWR 2 f_in (2 V0/pi)", "V_{\\text{dc,FWR}} = \\frac{2V_0}{\\pi}", true]
      ]),
      branch("Zener & Optoelectronics", "Regulation, LED, photodiode & solar", [
        ["Zener Regulator", "Check divider >= V_Z first; I_Z = I_s - I_L", "I_Z = \\frac{V_{\\text{in}} - V_Z}{R_s} - \\frac{V_Z}{R_L}", true],
        ["Opto Diodes", "Photodiode (RB), LED (FB), Solar (unbiased 4th quad)", "\\lambda = \\frac{1240}{E_g}\\,\\text{nm}", true]
      ]),
      branch("Digital Logic & BJT", "Gates, De Morgan & gains", [
        ["De Morgan & Universal", "NAND/NOR universal; break bar, flip sign", "\\overline{A+B} = \\bar{A}\\cdot\\bar{B}", true],
        ["XOR & BJT", "XOR = diff, XNOR = same; beta = alpha/(1-alpha)", "\\beta = \\frac{\\alpha}{1 - \\alpha}", false]
      ])
    ]
  }
];

export default PACK;