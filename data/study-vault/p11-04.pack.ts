import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "kinetic-theory-of-gases",
    overview: "Ideal gas equation, KTG pressure formula, RMS/average/most-probable speeds, degrees of freedom, equipartition of energy, specific heats & gas mixtures, mean free path, Dulong-Petit law, and van der Waals real gases.",
    flashcards: [
      fc(
        "Ideal Gas Equation & Boltzmann Constant",
        "Ideal Gas Laws",
        "Write all 3 standard forms of the ideal gas equation and state the exact values of $R$ and $k_B$.",
        "$PV = nRT$, $PV = Nk_B T$ ($P = n_v k_B T$), and $P = \\frac{\\rho RT}{M_0}$, where $R = 8.314\\,\\text{J/(mol}\\cdot\\text{K)} \\approx 2\\,\\text{cal/(mol}\\cdot\\text{K)}$ and $k_B = \\frac{R}{N_A} = 1.38 \\times 10^{-23}\\,\\text{J/K}$.",
        [
          "$M_0$ is molar mass in $\\text{kg/mol}$ in SI (e.g. $\\text{O}_2 \\to 0.032\\,\\text{kg/mol}$, NOT $32$!).",
          "Number density $n_v = \\frac{N}{V} = \\frac{P}{k_B T}$ depends ONLY on $P$ and $T$ (Avogadro's hypothesis).",
          "Ideal gas assumptions: point-size molecules (zero volume), zero intermolecular forces except during elastic collisions, random isotropic motion."
        ],
        {
          formulas: [f("Molar Form", "PV = nRT"), f("Density Form", "P = \\frac{\\rho RT}{M_0}"), f("Number Density", "P = n_v k_B T")],
          trap: "Plugging molar mass in $\\text{g/mol}$ (like $28$ for $\\text{N}_2$) instead of $\\text{kg/mol}$ ($0.028$) into SI formulas!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Constants"]
        }
      ),
      fc(
        "KTG Pressure & Translational KE Density",
        "Kinetic Theory Pressure",
        "Relate ideal gas pressure $P$ to RMS speed $v_{\\text{rms}}$ and translational kinetic energy per unit volume.",
        "$P = \\frac{1}{3}\\rho v_{\\text{rms}}^2 = \\frac{1}{3}\\frac{mN}{V}v_{\\text{rms}}^2 = \\frac{2}{3}\\left(\\frac{K_{\\text{trans}}}{V}\\right)$.",
        [
          "Remember $P = \\frac{2}{3}u_{\\text{trans}}$ holds for ALL ideal gases (monoatomic, diatomic, polyatomic), using ONLY translational KE — NOT total internal energy $U$!",
          "For monoatomic gas ($f=3$): $U = K_{\\text{trans}} \\implies P = \\frac{2}{3}\\frac{U}{V}$. For diatomic gas ($f=5$): $P = \\frac{2}{5}\\frac{U}{V}$. In general: $P = \\frac{2}{f}\\frac{U}{V} = (\\gamma - 1)\\frac{U}{V}$.",
          "Isotropic velocity components satisfy $\\langle v_x^2 \\rangle = \\langle v_y^2 \\rangle = \\langle v_z^2 \\rangle = \\frac{1}{3}v_{\\text{rms}}^2$."
        ],
        {
          formulas: [f("KTG Pressure", "P = \\frac{1}{3}\\rho v_{\\text{rms}}^2"), f("Pressure-Energy Link", "P = \\frac{2}{3}\\frac{K_{\\text{trans}}}{V} = (\\gamma - 1)\\frac{U}{V}")],
          trap: "Writing $P = \\frac{2}{3}\\frac{U}{V}$ for a diatomic gas — that misses rotational energy! Always use $P = \\frac{2}{3}\\frac{K_{\\text{trans}}}{V}$ or $P = (\\gamma - 1)\\frac{U}{V}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Trap"]
        }
      ),
      fc(
        "RMS, Average & Most Probable Speeds",
        "Molecular Speeds",
        "Write $v_{\\text{rms}}$, $v_{\\text{avg}}$, and $v_{\\text{mp}}$ in terms of $T$ and $M_0$, and give their exact order and ratio.",
        "$v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M_0}} = \\sqrt{\\frac{3P}{\\rho}}$, $v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M_0}}$, $v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M_0}}$. Order: $v_{\\text{rms}} > v_{\\text{avg}} > v_{\\text{mp}}$, ratio $\\sqrt{3} : \\sqrt{8/\\pi} : \\sqrt{2} \\approx 1.732 : 1.596 : 1.414$ ($1.225 : 1.128 : 1$).",
        [
          "At a given temperature $T$, speed depends ONLY on molar mass ($v \\propto \\sqrt{T/M_0}$) — completely independent of pressure or volume!",
          "Because hydrogen has the smallest $M_0$, $\\text{H}_2$ molecules move $4\\times$ faster than $\\text{O}_2$ molecules at the same temperature ($\\sqrt{32/2} = 4$).",
          "Remember $v_{\\text{rms}}$ is the root of mean square ($\\sqrt{\\frac{v_1^2 + \\dots + v_N^2}{N}}$) — never equal to average speed unless all speeds are identical!"
        ],
        {
          formulas: [f("RMS Speed", "v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M_0}} = \\sqrt{\\frac{3k_B T}{m}}"), f("Average Speed", "v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M_0}}"), f("Most Probable", "v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M_0}}")],
          trap: "Using $T$ in $^\\circ\\text{C}$ when doubling temperature (e.g., going from $27^\\circ\\text{C}$ to $54^\\circ\\text{C}$ is $300\\,\\text{K} \\to 327\\,\\text{K}$, NOT double $T$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Speeds", "High-Yield"]
        }
      ),
      fc(
        "Maxwell-Boltzmann Speed Distribution",
        "Molecular Speeds",
        "How does the Maxwell-Boltzmann $f(v)$ vs $v$ curve change when temperature $T$ increases or molar mass $M_0$ decreases?",
        "Higher $T$ (or smaller $M_0$) shifts the peak ($v_{\\text{mp}}$) to the RIGHT, LOWERS the peak height, and BROADENS the curve — while total area under the curve stays constant ($= 1$ or $N$).",
        [
          "Fraction of molecules with speed between $v$ and $v + dv$ is $dN/N = 4\\pi\\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2} v^2 e^{-mv^2/(2k_B T)} dv$.",
          "The curve is asymmetric (longer tail toward high speeds), which is why $v_{\\text{mp}} < v_{\\text{avg}} < v_{\\text{rms}}$.",
          "At $v = 0$ and $v \\to \\infty$, the distribution function $f(v) = 0$."
        ],
        {
          formulas: [f("Curve Area", "\\int_0^\\infty f(v)\\,dv = 1"), f("Peak Location", "v_{\\text{peak}} = v_{\\text{mp}} = \\sqrt{\\frac{2k_B T}{m}}")],
          trap: "Thinking the peak height rises when temperature increases — since total area $= 1$ is fixed, broadening MUST lower the peak!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Graphs", "Concept"]
        }
      ),
      fc(
        "Translational KE & Temperature Interpretation",
        "Kinetic Energy",
        "What is the average translational KE per molecule and per mole of ANY ideal gas at temperature $T$?",
        "$\\langle K_{\\text{trans}} \\rangle = \\frac{3}{2}k_B T$ per molecule and $\\frac{3}{2}RT$ per mole — strictly universal and INDEPENDENT of gas atomicity, mass, pressure, or volume!",
        [
          "Two different gases (e.g. $\\text{He}$ and $\\text{CO}_2$) at the same $T$ have the EXACT SAME average translational KE per molecule, even though their TOTAL internal energies differ!",
          "Zero translational KE occurs only at absolute zero ($T = 0\\,\\text{K}$).",
          "At $300\\,\\text{K}$, $k_B T \\approx 0.0259\\,\\text{eV} \\approx \\frac{1}{40}\\,\\text{eV}$ and $\\frac{3}{2}k_B T \\approx 0.039\\,\\text{eV}$."
        ],
        {
          formulas: [f("Per Molecule", "\\langle K_{\\text{trans}} \\rangle = \\frac{3}{2}k_B T"), f("Per Mole", "K_{\\text{trans,mol}} = \\frac{3}{2}RT")],
          trap: "Confusing translational KE ($\\frac{3}{2}k_B T$, same for all gases) with total thermal energy ($\\frac{f}{2}k_B T$, depends on $f$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "PYQ"]
        }
      ),
      fc(
        "Degrees of Freedom & Equipartition Theorem",
        "Equipartition of Energy",
        "State the Law of Equipartition of Energy and list degrees of freedom $f$ for mono-, di-, and polyatomic gases.",
        "Each active quadratic degree of freedom holds $\\frac{1}{2}k_B T$ per molecule ($\\frac{1}{2}RT$ per mole). Rigid room-$T$ values: Monoatomic $f = 3$; Diatomic / Linear polyatomic $f = 5$ ($3\\text{ trans} + 2\\text{ rot}$); Non-linear polyatomic $f = 6$ ($3\\text{ trans} + 3\\text{ rot}$).",
        [
          "Each active VIBRATIONAL mode contributes TWO degrees of freedom (1 kinetic + 1 potential $\\implies k_B T$ per vibrational mode!).",
          "At high temperatures where vibration activates: diatomic $f = 5 + 2 = 7$; linear $N$-atom molecule has $3N - 5$ vib modes; non-linear $N$-atom molecule has $3N - 6$ vib modes.",
          "Total internal energy of $n$ moles: $U = \\frac{f}{2}nRT$."
        ],
        {
          formulas: [f("Internal Energy", "U = \\frac{f}{2}nRT"), f("General f (with v vib modes)", "f = f_{\\text{trans}} + f_{\\text{rot}} + 2f_{\\text{vib}}")],
          trap: "Giving a linear triatomic gas like $\\text{CO}_2$ (rigid) $f = 6$ instead of $f = 5$ (rotation along the linear molecular axis has negligible inertia!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Equipartition", "Trap"]
        }
      ),
      fc(
        "Molar Specific Heats ($C_V, C_P, \\gamma$) Table",
        "Specific Heats",
        "Write $C_V$, $C_P$, and $\\gamma$ in terms of $f$, and list exact fractions for monoatomic, diatomic, and non-linear polyatomic gases.",
        "$C_V = \\frac{f}{2}R$, $C_P = \\left(\\frac{f}{2} + 1\\right)R$, $\\gamma = \\frac{C_P}{C_V} = 1 + \\frac{2}{f}$. Mono ($f=3$): $\\frac{3}{2}R, \\frac{5}{2}R, \\frac{5}{3}$ ($1.67$). Rigid Dia ($f=5$): $\\frac{5}{2}R, \\frac{7}{2}R, \\frac{7}{5}$ ($1.40$). Rigid Non-linear Poly ($f=6$): $3R, 4R, \\frac{4}{3}$ ($1.33$).",
        [
          "Vibrating diatomic ($f = 7$): $C_V = \\frac{7}{2}R$, $C_P = \\frac{9}{2}R$, $\\gamma = \\frac{9}{7} \\approx 1.29$.",
          "As molecular complexity ($f$) increases, $\\gamma$ DECREASES toward $1$ ($1 < \\gamma \\le 5/3$).",
          "Watch units: molar specific heat $C_P - C_V = R$ vs specific heat per unit MASS $c_P - c_V = \\frac{R}{M_0}$!"
        ],
        {
          formulas: [f("Specific Heats", "C_V = \\frac{f}{2}R,\\quad C_P = \\left(\\frac{f}{2}+1\\right)R"), f("Adiabatic Index", "\\gamma = 1 + \\frac{2}{f}"), f("Per-Mass Mayer", "c_P - c_V = \\frac{R}{M_0}")],
          trap: "Using $c_P - c_V = R$ when the problem specifies specific heat PER GRAM or PER KILOGRAM instead of per mole!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Table", "High-Yield"]
        }
      ),
      fc(
        "Gas Mixtures: $M_{\\text{mix}}, C_{V,\\text{mix}}, \\gamma_{\\text{mix}}$",
        "Gas Mixtures",
        "Write the exact formulas for effective molar mass, $C_V$, $f$, and $\\gamma$ of a non-reacting mixture of $n_1, n_2$ moles.",
        "$M_{\\text{mix}} = \\frac{n_1 M_1 + n_2 M_2}{n_1 + n_2}$, $C_{V,\\text{mix}} = \\frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2}$, $f_{\\text{mix}} = \\frac{n_1 f_1 + n_2 f_2}{n_1 + n_2}$, and $\\gamma_{\\text{mix}} = \\frac{n_1 C_{P1} + n_2 C_{P2}}{n_1 C_{V1} + n_2 C_{V2}}$ (or $\\frac{n_1 + n_2}{\\gamma_{\\text{mix}} - 1} = \\frac{n_1}{\\gamma_1 - 1} + \\frac{n_2}{\\gamma_2 - 1}$).",
        [
          "CRITICAL: $\\gamma_{\\text{mix}}$ is NOT the mole-weighted average $\\frac{n_1\\gamma_1 + n_2\\gamma_2}{n_1 + n_2}$!",
          "Quick check: $1\\,\\text{mol}$ monoatomic ($C_V = 1.5R$) + $1\\,\\text{mol}$ diatomic ($C_V = 2.5R$) $\\implies C_{V,\\text{mix}} = 2R, C_{P,\\text{mix}} = 3R \\implies \\gamma_{\\text{mix}} = \\frac{3}{2} = 1.5$ (whereas naive average gives $1.533$, wrong!).",
          "Always find $C_{V,\\text{mix}}$ first, add $R$ for $C_{P,\\text{mix}}$, then divide!"
        ],
        {
          formulas: [f("Mixture CV", "C_{V,\\text{mix}} = \\frac{n_1 C_{V1} + n_2 C_{V2}}{n_1 + n_2}"), f("Mixture Gamma", "\\frac{n_1 + n_2}{\\gamma_{\\text{mix}} - 1} = \\frac{n_1}{\\gamma_1 - 1} + \\frac{n_2}{\\gamma_2 - 1}")],
          trap: "Computing $\\gamma_{\\text{mix}} = \\frac{n_1\\gamma_1 + n_2\\gamma_2}{n_1 + n_2}$ directly (one of the most common JEE Main mistakes!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Mixtures", "Trap"]
        }
      ),
      fc(
        "Mean Free Path & Collision Frequency",
        "Mean Free Path",
        "Write the exact formula for mean free path $\\lambda$ and collision frequency $\\nu$, and state how $\\lambda$ scales with $P, V, T$.",
        "$\\lambda = \\frac{1}{\\sqrt{2}\\pi d^2 n_v} = \\frac{k_B T}{\\sqrt{2}\\pi d^2 P}$ ($d =$ molecular diameter, $n_v = N/V$); collision frequency $\\nu = \\frac{v_{\\text{avg}}}{\\lambda} = \\sqrt{2}\\pi d^2 n_v v_{\\text{avg}}$, mean relaxation time $\\tau = \\frac{1}{\\nu} = \\frac{\\lambda}{v_{\\text{avg}}}$.",
        [
          "Watch which variable is held fixed: at constant VOLUME ($n_v$ fixed), $\\lambda$ is INDEPENDENT of $T$! At constant PRESSURE, $\\lambda \\propto T$. At constant TEMPERATURE, $\\lambda \\propto \\frac{1}{P} \\propto V$.",
          "Because $\\lambda \\propto \\frac{1}{d^2}$ (cross-sectional area $\\pi d^2$), larger molecules have shorter mean free paths.",
          "If diameter $d$ is replaced by radius $r$, substitute $d = 2r \\implies \\lambda = \\frac{1}{4\\sqrt{2}\\pi r^2 n_v}$."
        ],
        {
          formulas: [f("Mean Free Path", "\\lambda = \\frac{1}{\\sqrt{2}\\pi d^2 n_v} = \\frac{k_B T}{\\sqrt{2}\\pi d^2 P}"), f("Collision Frequency", "\\nu = \\sqrt{2}\\pi d^2 n_v v_{\\text{avg}}")],
          trap: "Saying $\\lambda \\propto T$ inside a sealed rigid container — inside fixed volume $V$, $n_v = N/V$ is constant, so $\\lambda$ does NOT change with $T$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Mean Free Path", "High-Yield"]
        }
      ),
      fc(
        "Dulong-Petit Law & Solid Specific Heat",
        "Solids & Liquids",
        "Apply the equipartition theorem to a crystalline solid to derive the Dulong-Petit molar specific heat.",
        "Each atom oscillates in 3D as 3 independent harmonic oscillators (3 KE + 3 PE $= 6$ quadratic terms): $U = 3N_A k_B T = 3RT \\implies C = \\frac{dU}{dT} = 3R \\approx 24.94\\,\\text{J/(mol}\\cdot\\text{K)} \\approx 6\\,\\text{cal/(mol}\\cdot\\text{K)}$.",
        [
          "For solids and liquids, volume expansion is tiny so $C_P \\approx C_V \\approx 3R$.",
          "Water molecule ($\\text{H}_2\\text{O}$, 3 atoms) has molar heat capacity $\\approx 3 \\times 3R = 9R \\approx 75\\,\\text{J/(mol}\\cdot\\text{K)}$ ($18\\,\\text{g} \\times 4.186 = 75.3\\,\\text{J/(mol}\\cdot\\text{K)}$!).",
          "Dulong-Petit breaks down at very low temperatures (quantum freeze-out: $C \\to 0$ as $T \\to 0\\,\\text{K}$, Debye $T^3$ law)."
        ],
        {
          formulas: [f("Dulong-Petit", "C_{\\text{solid}} = 3R \\approx 25\\,\\text{J/(mol}\\cdot\\text{K)}")],
          trap: "Thinking a solid atom has only $3$ degrees of freedom (forgetting the $3$ harmonic potential energy terms!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["NCERT", "Equipartition"]
        }
      ),
      fc(
        "Stopped Moving Gas Container & Mixing Pressure",
        "KTG Applications",
        "A thermally insulated box of gas ($M_0, C_V$) moving at speed $v_0$ is suddenly stopped. Find $\\Delta T$. Also state Dalton's law.",
        "Bulk KE converts to internal energy: $\\frac{1}{2}(nM_0)v_0^2 = nC_V\\Delta T \\implies \\Delta T = \\frac{M_0 v_0^2}{2C_V} = \\frac{(\\gamma - 1)M_0 v_0^2}{2R}$. Dalton's law: $P_{\\text{total}} = \\sum P_i = \\frac{(n_1 + n_2 + \\dots)RT}{V}$.",
        [
          "Notice $\\Delta T$ is completely independent of the number of moles $n$!",
          "For a monoatomic gas ($C_V = 3R/2$): $\\Delta T = \\frac{M_0 v_0^2}{3R}$; for diatomic ($C_V = 5R/2$): $\\Delta T = \\frac{M_0 v_0^2}{5R}$.",
          "Connecting two rigid bulbs $(P_1, V_1, T_1)$ and $(P_2, V_2, T_2)$ at fixed final bulb temperatures $T_1', T_2'$: conserve total moles $\\frac{P_1 V_1}{T_1} + \\frac{P_2 V_2}{T_2} = P_f\\left(\\frac{V_1}{T_1'} + \\frac{V_2}{T_2'}\\right)$."
        ],
        {
          formulas: [f("Sudden Stop", "\\Delta T = \\frac{M_0 v_0^2}{2C_V}"), f("Two-Bulb Mole Balance", "\\frac{P_1 V_1}{T_1} + \\frac{P_2 V_2}{T_2} = P_f\\left(\\frac{V_1}{T_1'} + \\frac{V_2}{T_2'}\\right)")],
          trap: "Using $C_P$ instead of $C_V$ when a rigid insulated container of gas is suddenly stopped!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["PYQ", "Application"]
        }
      ),
      fc(
        "Real Gases & van der Waals Equation",
        "Real Gases",
        "Write the van der Waals equation, physical meaning & dimensions of $a$ and $b$, and when a real gas behaves ideally.",
        "$\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT$. Real gases approach ideal behavior at HIGH temperature and LOW pressure. $a$ accounts for intermolecular attraction ($[a] = [ML^5T^{-2}\\text{mol}^{-2}]$); $b$ accounts for finite molecular volume ($b = 4 N_A \\cdot \\frac{4}{3}\\pi r^3$, $[b] = [L^3\\text{mol}^{-1}]$).",
        [
          "Excluded volume $b$ equals FOUR times the actual volume of 1 mole of spherical molecules (NOT 1x or 8x!).",
          "Critical constants: $V_c = 3b$, $P_c = \\frac{a}{27b^2}$, $T_c = \\frac{8a}{27Rb}$, and critical compressibility $Z_c = \\frac{P_c V_c}{RT_c} = \\frac{3}{8}$.",
          "Boyle temperature (where real gas obeys $PV = nRT$ over widest low-P range): $T_B = \\frac{a}{Rb}$."
        ],
        {
          formulas: [f("van der Waals", "\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT"), f("Excluded Volume", "b = 4\\,N_A\\left(\\frac{4}{3}\\pi r^3\\right)")],
          trap: "Writing $b = V_{\\text{molecules}}$ instead of $4\\,V_{\\text{molecules}}$ (pair-collision center-to-center distance is $2r$, giving $8/2 = 4\\times$!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Real Gases", "Formula"]
        }
      )
    ],
    notes: [
      note(
        "Ideal Gas Laws, Pressure & Molecular Speeds",
        [
          "Ideal gas forms: $PV = nRT = Nk_B T$ and $P = \\frac{\\rho RT}{M_0}$ ($R = 8.314\\,\\text{J/(mol}\\cdot\\text{K)}$, $k_B = 1.38\\times 10^{-23}\\,\\text{J/K}$, $M_0$ in $\\text{kg/mol}$!).",
          "KTG pressure: $P = \\frac{1}{3}\\rho v_{\\text{rms}}^2 = \\frac{2}{3}\\frac{K_{\\text{trans}}}{V} = (\\gamma - 1)\\frac{U}{V}$.",
          "Three speeds: $v_{\\text{mp}} = \\sqrt{\\frac{2RT}{M_0}}$, $v_{\\text{avg}} = \\sqrt{\\frac{8RT}{\\pi M_0}}$, $v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M_0}}$; always $v_{\\text{rms}} > v_{\\text{avg}} > v_{\\text{mp}}$ ($1.225 : 1.128 : 1$).",
          "On Maxwell-Boltzmann $f(v)$ curve: raising $T$ shifts peak right, lowers peak height, and broadens curve while area $= 1$ remains fixed.",
          "Average translational KE is universal: $\\frac{3}{2}k_B T$ per molecule ($\\frac{3}{2}RT$ per mole), independent of gas nature."
        ],
        {
          highYield: true,
          values: [v("Speed Ratio", "v_mp : v_avg : v_rms = 1 : 1.128 : 1.225"), v("k_B T at 300 K", "~0.026 eV")],
          formulas: [f("Pressure", "P = \\frac{1}{3}\\rho v_{\\text{rms}}^2"), f("RMS Speed", "v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M_0}}")]
        }
      ),
      note(
        "Degrees of Freedom, Specific Heats & Mixtures",
        [
          "Equipartition: $\\frac{1}{2}k_B T$ per active quadratic DOF; total $U = \\frac{f}{2}nRT$; each vibrational mode contributes $2$ DOF (KE + PE).",
          "Room-$T$ rigid values: Mono ($f=3, \\gamma = 5/3$), Diatomic/Linear ($f=5, \\gamma = 7/5$), Non-linear polyatomic ($f=6, \\gamma = 4/3$).",
          "Specific heats: $C_V = \\frac{f}{2}R$, $C_P = (\\frac{f}{2}+1)R$, $\\gamma = 1 + \\frac{2}{f}$; per unit mass $c_P - c_V = R/M_0$.",
          "Gas mixture: $C_{V,\\text{mix}} = \\frac{\\sum n_i C_{Vi}}{\\sum n_i}$, $C_{P,\\text{mix}} = C_{V,\\text{mix}} + R$, and $\\frac{\\sum n_i}{\\gamma_{\\text{mix}} - 1} = \\sum \\frac{n_i}{\\gamma_i - 1}$.",
          "Dulong-Petit law for solids: $C \\approx 3R \\approx 25\\,\\text{J/(mol}\\cdot\\text{K)}$ ($6$ DOF per atom: 3 KE + 3 PE)."
        ],
        {
          highYield: true,
          values: [v("Gamma Values", "Mono 1.67, Dia 1.40, Poly 1.33"), v("Dulong-Petit", "C = 3R for solids")],
          formulas: [f("Gamma", "\\gamma = 1 + \\frac{2}{f}"), f("Mixture Gamma", "\\frac{n_1+n_2}{\\gamma_{\\text{mix}}-1} = \\frac{n_1}{\\gamma_1-1} + \\frac{n_2}{\\gamma_2-1}")]
        }
      ),
      note(
        "Mean Free Path, Connected Bulbs & Real Gases",
        [
          "Mean free path: $\\lambda = \\frac{1}{\\sqrt{2}\\pi d^2 n_v} = \\frac{k_B T}{\\sqrt{2}\\pi d^2 P}$; constant $V \\Rightarrow \\lambda$ independent of $T$; constant $P \\Rightarrow \\lambda \\propto T$; constant $T \\Rightarrow \\lambda \\propto 1/P$.",
          "Collision frequency $\\nu = \\frac{v_{\\text{avg}}}{\\lambda} = \\sqrt{2}\\pi d^2 n_v v_{\\text{avg}}$.",
          "Sudden stopping of moving insulated gas vessel: $\\Delta T = \\frac{M_0 v_0^2}{2C_V}$.",
          "Connected rigid bulbs: conserve total moles $\\sum \\frac{P_i V_i}{T_i} = \\text{const}$.",
          "van der Waals real gas: $(P + \\frac{an^2}{V^2})(V - nb) = nRT$; $b = 4\\times$ molecular volume; ideal behavior at high $T$ and low $P$."
        ],
        {
          highYield: true,
          values: [v("Constant-V Mean Free Path", "Independent of T"), v("van der Waals b", "4 x actual volume of 1 mole")],
          formulas: [f("Mean Free Path", "\\lambda = \\frac{k_B T}{\\sqrt{2}\\pi d^2 P}"), f("Sudden Stop", "\\Delta T = \\frac{M_0 v_0^2}{2C_V}")]
        }
      )
    ],
    mindMap: [
      branch("Gas Laws & Speeds", "Pressure, RMS & Maxwell distribution", [
        ["Ideal Gas & KTG P", "P = (1/3) rho v_rms^2 = (2/3) K_trans/V", "P = \\frac{1}{3}\\rho v_{\\text{rms}}^2", true],
        ["Three Speeds", "v_rms > v_avg > v_mp; depends on sqrt(T/M_0)", "v_{\\text{rms}} = \\sqrt{\\frac{3RT}{M_0}}", true],
        ["Translational KE", "(3/2) k_B T per molecule — universal!", "\\langle K_{\\text{trans}} \\rangle = \\frac{3}{2}k_B T", true]
      ]),
      branch("Equipartition & Specific Heats", "DOF, gamma & mixtures", [
        ["DOF & Energies", "Mono 3, Dia/Linear 5, Non-linear 6; vib adds 2", "U = \\frac{f}{2}nRT", true],
        ["Gamma & Mixtures", "gamma = 1 + 2/f; NEVER average gamma directly!", "\\frac{n_1+n_2}{\\gamma_{\\text{mix}}-1} = \\frac{n_1}{\\gamma_1-1} + \\frac{n_2}{\\gamma_2-1}", true],
        ["Dulong-Petit", "Solid atoms have 6 DOF => C = 3R", "C_{\\text{solid}} = 3R", false]
      ]),
      branch("Collisions & Real Gases", "Mean free path & van der Waals", [
        ["Mean Free Path", "Const V: independent of T; const P: ~ T", "\\lambda = \\frac{k_B T}{\\sqrt{2}\\pi d^2 P}", true],
        ["Real Gases", "Ideal at high T, low P; b = 4 V_mol", "\\left(P + \\frac{an^2}{V^2}\\right)(V - nb) = nRT", false]
      ])
    ]
  },

  {
    slug: "oscillations",
    overview: "SHM differential equation, kinematics, phasor timing shortcuts, energy & averages, spring-block & pulley-spring systems, simple/physical/torsional pendulums, U-tube & buoyancy SHM, superposition, and damped/forced oscillations.",
    flashcards: [
      fc(
        "SHM Equation, Velocity & Acceleration",
        "SHM Kinematics",
        "Write the defining SHM equation, displacement, velocity as a function of $x$, and phase differences between $x, v, a$.",
        "$\\frac{d^2 x}{dt^2} + \\omega^2 x = 0 \\implies a = -\\omega^2 x$; $x = A\\sin(\\omega t + \\phi)$, $v = \\pm\\omega\\sqrt{A^2 - x^2}$ ($v_{\\max} = \\omega A$ at $x=0$), $a_{\\max} = \\omega^2 A$ at $x = \\pm A$.",
        [
          "Phase lead: velocity leads displacement by $\\frac{\\pi}{2}$; acceleration leads velocity by $\\frac{\\pi}{2}$ and is $\\pi$ out of phase with $x$.",
          "Given speeds $v_1, v_2$ at positions $x_1, x_2$: $\\omega = \\sqrt{\\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}}$ and $A = \\sqrt{\\frac{v_1^2 x_2^2 - v_2^2 x_1^2}{v_1^2 - v_2^2}}$.",
          "Graphs: $v$-$x$ is an ellipse ($\\frac{x^2}{A^2} + \\frac{v^2}{(\\omega A)^2} = 1$); $a$-$x$ is a straight line with slope $-\\omega^2$."
        ],
        {
          formulas: [f("Velocity-Position", "v = \\omega\\sqrt{A^2 - x^2}"), f("Two-Point Omega", "\\omega = \\sqrt{\\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}}"), f("Max Values", "v_{\\max} = \\omega A,\\quad a_{\\max} = \\omega^2 A")],
          trap: "Thinking every periodic motion (like uniform circular motion or a bouncing ball) is SHM — SHM requires $a \\propto -x$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Formula"]
        }
      ),
      fc(
        "Phasor Circle Time-Interval Shortcuts",
        "SHM Kinematics",
        "Give the exact time taken in SHM to travel from $0 \\to A/2$, $A/2 \\to A$, $0 \\to A/\\sqrt{2}$, and $0 \\to \\sqrt{3}A/2$.",
        "$0 \\to \\frac{A}{2}$: $\\frac{T}{12}$ ($30^\\circ$); $\\frac{A}{2} \\to A$: $\\frac{T}{6}$ ($60^\\circ$); $0 \\to \\frac{A}{\\sqrt{2}}$: $\\frac{T}{8}$ ($45^\\circ$); $0 \\to \\frac{\\sqrt{3}A}{2}$: $\\frac{T}{6}$ ($60^\\circ$).",
        [
          "Rule: $\\Delta t = \\frac{\\Delta\\theta}{2\\pi}T$ on the reference phasor circle of radius $A$!",
          "Notice the particle spends TWICE as long in the outer half ($A/2 \\to A$, $T/6$) as in the inner half ($0 \\to A/2$, $T/12$) because it slows down near extremes!",
          "If two particles start from $x = 0$ and $x = A$ simultaneously, or meet at $x = A/2$ moving oppositely, just measure the angle between their phasors."
        ],
        {
          formulas: [f("Phasor Rule", "\\Delta t = \\frac{\\Delta\\theta}{2\\pi}T"), f("Key Fractions", "t_{0\\to A/2} = \\frac{T}{12},\\quad t_{A/2\\to A} = \\frac{T}{6}")],
          trap: "Assuming $0 \\to A/2$ takes $T/8$ (half of $T/4$) — speed is NOT constant in SHM!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortcut", "High-Yield"]
        }
      ),
      fc(
        "Energy in SHM, Frequency & Averages",
        "SHM Energy",
        "Write $K(x), U(x), E$, oscillation frequency of energy, and BOTH time-averages and space-averages of $K$ and $U$.",
        "$K = \\frac{1}{2}k(A^2 - x^2)$, $U = U_0 + \\frac{1}{2}kx^2$, $E = U_0 + \\frac{1}{2}kA^2$. Both $K$ and $U$ oscillate at TWICE the SHM frequency ($f_E = 2f$, period $T/2$)! For $U_0 = 0$: TIME averages $\\langle K \\rangle_t = \\langle U \\rangle_t = \\frac{1}{4}kA^2 = \\frac{E}{2}$; SPACE averages $\\langle U \\rangle_x = \\frac{E}{3}$, $\\langle K \\rangle_x = \\frac{2E}{3}$.",
        [
          "At $x = \\pm\\frac{A}{\\sqrt{2}}$, $K = U = \\frac{E}{2}$ (assuming $U_0 = 0$).",
          "At $x = \\pm\\frac{A}{2}$, $U = \\frac{E}{4}$ ($25\\%$) and $K = \\frac{3E}{4}$ ($75\\%$).",
          "Total mechanical energy $E = \\frac{1}{2}m\\omega^2 A^2$ is strictly constant (zero frequency!)."
        ],
        {
          formulas: [f("Energy Equations", "K = \\frac{1}{2}k(A^2-x^2),\\quad U = \\frac{1}{2}kx^2"), f("Time vs Space Averages", "\\langle K\\rangle_t = \\langle U\\rangle_t = \\frac{E}{2};\\quad \\langle K\\rangle_x = \\frac{2E}{3},\\; \\langle U\\rangle_x = \\frac{E}{3}")],
          trap: "Saying kinetic energy oscillates with the SAME frequency $f$ as displacement (since $\\sin^2(\\omega t) = \\frac{1 - \\cos 2\\omega t}{2}$, frequency is $2f$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Energy", "PYQ"]
        }
      ),
      fc(
        "Spring-Block Systems & Constant Forces",
        "Spring-Mass SHM",
        "Write the time period of a spring-block oscillator, series/parallel springs, cut springs, and the effect of gravity or a constant force.",
        "$T = 2\\pi\\sqrt{\\frac{m}{k}}$; series $\\frac{1}{k_{\\text{eq}}} = \\frac{1}{k_1} + \\frac{1}{k_2}$, parallel $k_{\\text{eq}} = k_1 + k_2$, cut spring $kL = \\text{const}$. Gravity, inclined plane, or ANY constant force $F_0$ shifts ONLY the mean position (by $F_0/k$) and leaves $T$ COMPLETELY UNCHANGED!",
        [
          "Two springs attached on opposite sides of one block on a smooth floor are in PARALLEL ($k_{\\text{eq}} = k_1 + k_2$) because pushing the block by $x$ compresses one by $x$ and stretches the other by $x$!",
          "In a vertical spring-block system, $T = 2\\pi\\sqrt{\\frac{m}{k}} = 2\\pi\\sqrt{\\frac{x_{\\text{eq}}}{g}}$ where $x_{\\text{eq}} = \\frac{mg}{k}$ is static extension.",
          "A vertical spring oscillator has the EXACT SAME period on the Moon or inside an accelerating lift!"
        ],
        {
          formulas: [f("Spring Period", "T = 2\\pi\\sqrt{\\frac{m}{k}}"), f("Static Extension Link", "T = 2\\pi\\sqrt{\\frac{x_{\\text{eq}}}{g}}")],
          trap: "Treating two springs on opposite sides of a single block as series instead of parallel ($k_1 + k_2$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Springs", "Trap"]
        }
      ),
      fc(
        "Two-Body, Massive Spring & Pulley-Spring SHM",
        "Advanced Spring SHM",
        "State the period formulas for (1) two free masses joined by a spring, (2) a spring of mass $m_s$, and (3) a pulley-spring system.",
        "(1) Reduced mass: $T = 2\\pi\\sqrt{\\frac{\\mu}{k}}$ with $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$ and $\\frac{A_1}{A_2} = \\frac{m_2}{m_1}$. (2) Massive spring: $T = 2\\pi\\sqrt{\\frac{m + m_s/3}{k}}$. (3) Pulley-spring: if block shifts $x$ and spring stretches $nx$, $k_{\\text{eff}} = n^2 k \\implies T = 2\\pi\\sqrt{\\frac{m}{n^2 k}}$.",
        [
          "Pulley-spring check: if a hanging block is attached to a movable pulley (ratio $n = 2$, spring stretches $2x$ when block drops $x$), $k_{\\text{eff}} = 4k$; if spring is on the movable pulley axle and block is on string ($n = 1/2$), $k_{\\text{eff}} = k/4$!",
          "For a block resting on top of an oscillating piston/platform (vertical SHM), it loses contact at the top iff $\\omega^2 A > g$ (max safe amplitude $A_{\\max} = g/\\omega^2$).",
          "For a block resting on a horizontally oscillating plank (friction $\\mu_s$), no-slip requires $\\omega^2 A \\le \\mu_s g$."
        ],
        {
          formulas: [f("Two-Body Spring", "T = 2\\pi\\sqrt{\\frac{m_1 m_2}{(m_1+m_2)k}}"), f("Massive Spring", "T = 2\\pi\\sqrt{\\frac{m + m_s/3}{k}}"), f("Pulley-Spring", "k_{\\text{eff}} = n^2 k")],
          trap: "Using $k_{\\text{eff}} = nk$ instead of $n^2 k$ in pulley-spring systems (energy scales as $(nx)^2 = n^2 x^2$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Springs", "JEE Main"]
        }
      ),
      fc(
        "Simple Pendulum & Effective Gravity",
        "Pendulums",
        "Write the simple pendulum period with $\\vec{g}_{\\text{eff}}$, large-amplitude correction, and the infinite-length Earth pendulum.",
        "$T = 2\\pi\\sqrt{\\frac{L}{g_{\\text{eff}}}}$ where $\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a}_{\\text{frame}}$ (or $\\vec{g} + \\frac{\\vec{F}_{\\text{const}}}{m}$). Very long pendulum ($L \\sim R_E$): $T = 2\\pi\\sqrt{\\frac{1}{g(1/L + 1/R_E)}}$.",
        [
          "Effective gravity cases: lift up $g + a$; lift down $g - a$; free fall $g_{\\text{eff}} = 0 \\implies T = \\infty$ (no oscillation); car accel $a$: $\\sqrt{g^2 + a^2}$; sliding down smooth incline $\\theta$: $g\\cos\\theta$; submerged in liquid ($\\sigma < \\rho$): $g(1 - \\sigma/\\rho)$.",
          "Infinite length ($L \\to \\infty$): $T = 2\\pi\\sqrt{\\frac{R_E}{g}} \\approx 84.6\\,\\text{min}$. For $L = R_E$: $T = 2\\pi\\sqrt{\\frac{R_E}{2g}} \\approx 59.8\\,\\text{min}$.",
          "Seconds pendulum: $T = 2\\,\\text{s}$ ($L = g/\\pi^2 \\approx 0.993\\,\\text{m}$ on Earth); large-angle correction $T \\approx T_0\\left(1 + \\frac{\\theta_0^2}{16}\\right)$."
        ],
        {
          formulas: [f("Effective Gravity", "T = 2\\pi\\sqrt{\\frac{L}{|\\vec{g} - \\vec{a}_f|}}"), f("Very Long Pendulum", "T = 2\\pi\\sqrt{\\frac{1}{g\\left(\\frac{1}{L} + \\frac{1}{R_E}\\right)}}")],
          trap: "Saying $T \\to \\infty$ as $L \\to \\infty$ on Earth — because gravity points radially to Earth's center, $T$ saturates at $84.6\\,\\text{min}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Pendulum", "High-Yield"]
        }
      ),
      fc(
        "Physical (Compound) & Torsional Pendulums",
        "Pendulums",
        "Write the time period of a physical pendulum, its minimum possible period, and the torsional pendulum formula.",
        "Physical pendulum: $T = 2\\pi\\sqrt{\\frac{I_{\\text{pivot}}}{mgd}} = 2\\pi\\sqrt{\\frac{K^2 + d^2}{gd}}$, with $L_{\\text{eq}} = d + \\frac{K^2}{d}$; minimum period $T_{\\min} = 2\\pi\\sqrt{\\frac{2K}{g}}$ occurs at $d = K$. Torsional pendulum: $T = 2\\pi\\sqrt{\\frac{I}{C}}$.",
        [
          "Common physical pendulums: uniform rod pivoted at end ($L_{\\text{eq}} = \\frac{2L}{3}$); ring pivoted at rim in-plane ($L_{\\text{eq}} = 2R$); disc pivoted at rim in-plane ($L_{\\text{eq}} = \\frac{3R}{2}$).",
          "Center of oscillation ($d_2 = K^2/d_1$) and pivot ($d_1$) are interchangeable and yield the exact same period $T$ ($L_{\\text{eq}} = d_1 + d_2$).",
          "Torsional pendulum period $2\\pi\\sqrt{I/C}$ is completely INDEPENDENT of gravity $g$ (works identically in space!)."
        ],
        {
          formulas: [f("Physical Pendulum", "T = 2\\pi\\sqrt{\\frac{I}{mgd}} = 2\\pi\\sqrt{\\frac{K^2 + d^2}{gd}}"), f("Min Period", "T_{\\min} = 2\\pi\\sqrt{\\frac{2K}{g}} \\; (d = K)"), f("Torsional", "T = 2\\pi\\sqrt{\\frac{I}{C}}")],
          trap: "Using $I_{\\text{cm}}$ instead of $I_{\\text{pivot}} = I_{\\text{cm}} + md^2$ in $T = 2\\pi\\sqrt{I/(mgd)}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Pendulum", "PYQ"]
        }
      ),
      fc(
        "U-Tube Liquid & Floating Body SHM",
        "Non-Spring SHM",
        "State the SHM time periods of a liquid column in a U-tube, a floating cylinder, and a sphere rolling in a curved bowl.",
        "U-tube (total liquid length $L$): $T = 2\\pi\\sqrt{\\frac{L}{2g}}$ (tilted arms $\\theta_1, \\theta_2$: $T = 2\\pi\\sqrt{\\frac{L}{g(\\sin\\theta_1 + \\sin\\theta_2)}}$). Floating cylinder (submerged depth $h$): $T = 2\\pi\\sqrt{\\frac{h}{g}}$. Pure rolling body ($r, \\beta$) in smooth bowl ($R$): $T = 2\\pi\\sqrt{\\frac{(1 + \\beta)(R - r)}{g}}$.",
        [
          "In a U-tube, pushing one arm down by $x$ creates a height difference of $2x$ between arms — that is where the factor $2g$ comes from!",
          "Both U-tube and floating cylinder periods are independent of cross-sectional area; U-tube period is also independent of liquid density.",
          "For a solid sphere ($\\beta = 2/5$) rolling at bottom of a bowl of radius $R$: $T = 2\\pi\\sqrt{\\frac{7(R - r)}{5g}}$."
        ],
        {
          formulas: [f("U-Tube", "T = 2\\pi\\sqrt{\\frac{L}{2g}}"), f("Floating Cylinder", "T = 2\\pi\\sqrt{\\frac{h}{g}}"), f("Rolling in Bowl", "T = 2\\pi\\sqrt{\\frac{(1 + \\beta)(R - r)}{g}}")],
          trap: "Forgetting the factor of $2$ in the U-tube denominator ($2\\pi\\sqrt{L/(2g)}$, NOT $2\\pi\\sqrt{L/g}$!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["SHM", "Formula"]
        }
      ),
      fc(
        "Superposition of SHMs & Lissajous Figures",
        "Superposition of SHMs",
        "Give the resultant of two collinear SHMs of equal $\\omega$, and the 2D paths of two perpendicular SHMs of equal $\\omega$.",
        "Collinear: $A = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos\\phi}$, $\\tan\\delta = \\frac{A_2\\sin\\phi}{A_1 + A_2\\cos\\phi}$ (same vector addition rule!). Perpendicular ($x = A_1\\sin\\omega t$, $y = A_2\\sin(\\omega t + \\phi)$): $\\phi = 0, \\pi \\to$ straight line; $\\phi = \\pi/2 \\to$ upright ellipse (circle if $A_1 = A_2$); other $\\phi \\to$ oblique ellipse.",
        [
          "For $y = a\\sin\\omega t + b\\cos\\omega t$: rewrite as $\\sqrt{a^2 + b^2}\\sin(\\omega t + \\tan^{-1}(b/a))$ (pure SHM!).",
          "Functions like $\\sin^2\\omega t = \\frac{1 - \\cos 2\\omega t}{2}$ ARE SHM (with frequency $2\\omega$ and shifted mean $1/2$), whereas $\\sin^3\\omega t$ and $\\sin\\omega t + \\sin 2\\omega t$ are periodic but NOT SHM!",
          "General perpendicular equation: $\\frac{x^2}{A_1^2} + \\frac{y^2}{A_2^2} - \\frac{2xy}{A_1 A_2}\\cos\\phi = \\sin^2\\phi$."
        ],
        {
          formulas: [f("Collinear Resultant", "A = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos\\phi}"), f("Lissajous (1:1)", "\\frac{x^2}{A_1^2} + \\frac{y^2}{A_2^2} - \\frac{2xy}{A_1 A_2}\\cos\\phi = \\sin^2\\phi")],
          trap: "Claiming $x = A\\sin^2(\\omega t)$ is NOT SHM — by double-angle identity it IS SHM with amplitude $A/2$ and angular frequency $2\\omega$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Superposition", "Trap"]
        }
      ),
      fc(
        "Damped Oscillations & Energy Decay",
        "Damped Oscillations",
        "Write the damped SHM equation ($F_d = -bv$), amplitude decay $A(t)$, energy decay $E(t)$, and damped frequency $\\omega'$.",
        "$m\\ddot{x} + b\\dot{x} + kx = 0 \\implies x(t) = A_0 e^{-bt/(2m)}\\cos(\\omega' t + \\phi)$, $\\omega' = \\sqrt{\\frac{k}{m} - \\frac{b^2}{4m^2}}$, and mechanical energy decays twice as fast: $E(t) = E_0 e^{-bt/m}$.",
        [
          "Notice the exponent factor difference: amplitude has $-\\frac{bt}{2m}$, while energy ($\\propto A^2$) has $-\\frac{bt}{m}$!",
          "If amplitude halves in time $t_1$, energy drops to $1/4$ in $t_1$ (and halves in $t_1 / 2$).",
          "Damping slightly REDUCES the oscillation frequency ($\\omega' < \\omega_0$) and slightly increases the period."
        ],
        {
          formulas: [f("Amplitude Decay", "A(t) = A_0 e^{-bt/(2m)}"), f("Energy Decay", "E(t) = E_0 e^{-bt/m}"), f("Damped Frequency", "\\omega' = \\sqrt{\\frac{k}{m} - \\frac{b^2}{4m^2}}")],
          trap: "Using $e^{-bt/(2m)}$ for energy decay instead of $e^{-bt/m}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Damped", "PYQ"]
        }
      ),
      fc(
        "Forced Oscillations & Resonance",
        "Forced Oscillations",
        "Write the steady-state amplitude of a driven damped oscillator ($F_0\\cos\\omega_d t$) and state the resonance condition.",
        "$A(\\omega_d) = \\frac{F_0}{\\sqrt{m^2(\\omega_0^2 - \\omega_d^2)^2 + b^2\\omega_d^2}}$; resonance (large peak amplitude) occurs when driving frequency $\\omega_d \\approx \\omega_0$ (for small damping, $A_{\\text{res}} \\approx \\frac{F_0}{b\\omega_0}$).",
        [
          "In steady state, the oscillator vibrates at the DRIVING frequency $\\omega_d$, NOT its natural frequency $\\omega_0$!",
          "Smaller damping $b$ produces a TALLER and SHARPER resonance peak (higher Quality Factor $Q = \\frac{m\\omega_0}{b}$).",
          "At $\\omega_d = \\omega_0$, driving force leads displacement by $\\frac{\\pi}{2}$ (so driving force is IN PHASE with velocity, delivering maximum power!)."
        ],
        {
          formulas: [f("Steady Amplitude", "A = \\frac{F_0}{\\sqrt{m^2(\\omega_0^2 - \\omega_d^2)^2 + b^2\\omega_d^2}}"), f("Quality Factor", "Q = \\frac{m\\omega_0}{b}")],
          trap: "Thinking a driven oscillator vibrates at its natural frequency $\\omega_0$ after transients die out — it always oscillates at $\\omega_d$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Resonance", "NCERT"]
        }
      ),
      fc(
        "Impulse & Mass-Drop / Pickup on SHM",
        "SHM Collisions",
        "A mass $m$ is dropped gently onto an oscillating block $M$ at (a) the MEAN position vs (b) the EXTREME position. How do $T$ and $A$ change?",
        "In BOTH cases, new period increases to $T' = 2\\pi\\sqrt{\\frac{M + m}{k}}$. Amplitude: (a) At MEAN position, momentum is conserved ($Mv_{\\max} = (M+m)v'_{\\max} \\implies A' = A\\sqrt{\\frac{M}{M+m}} < A$); (b) At EXTREME position ($v = 0$), spring energy $\\frac{1}{2}kA^2$ is unchanged, so $A' = A$!",
        [
          "Check why mean-position drop shrinks $A$: inelastic collision dissipates kinetic energy, lowering total $E = \\frac{1}{2}kA^2$.",
          "Check why extreme-position drop keeps $A$ constant: velocity is zero, so zero momentum/KE is lost — all energy is stored in the spring!",
          "Conversely, detaching mass $m$ smoothly at the extreme leaves $A$ unchanged, while detaching at the mean leaves $v_{\\max}$ unchanged (increasing $A$ if $M$ shrinks!)."
        ],
        {
          formulas: [f("Mean-Position Drop", "A' = A\\sqrt{\\frac{M}{M + m}}"), f("Extreme-Position Drop", "A' = A")],
          trap: "Assuming dropping a mass gently at the mean position leaves amplitude unchanged!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Collision", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "SHM Kinematics, Phasors & Energy",
        [
          "Equation: $a = -\\omega^2 x$; $x = A\\sin(\\omega t + \\phi)$, $v = \\omega\\sqrt{A^2 - x^2}$ ($v_{\\max} = \\omega A$), $a_{\\max} = \\omega^2 A$.",
          "Phase shifts: $v$ leads $x$ by $\\pi/2$; $a$ leads $v$ by $\\pi/2$ (opposite to $x$). Two-point formula: $\\omega = \\sqrt{\\frac{v_1^2 - v_2^2}{x_2^2 - x_1^2}}$.",
          "Phasor times: $0 \\to A/2$ is $T/12$; $A/2 \\to A$ is $T/6$; $0 \\to A/\\sqrt{2}$ is $T/8$; $0 \\to \\sqrt{3}A/2$ is $T/6$.",
          "Energy: $K = \\frac{1}{2}k(A^2 - x^2)$, $U = \\frac{1}{2}kx^2$, $E = \\frac{1}{2}kA^2$; both $K$ and $U$ oscillate at frequency $2f$ (period $T/2$).",
          "Averages ($U_0 = 0$): time averages $\\langle K \\rangle_t = \\langle U \\rangle_t = E/2$; space averages $\\langle U \\rangle_x = E/3, \\langle K \\rangle_x = 2E/3$."
        ],
        {
          highYield: true,
          values: [v("Energy Frequency", "2f (period T/2)"), v("0 -> A/2 vs A/2 -> A", "T/12 vs T/6")],
          formulas: [f("Velocity", "v = \\omega\\sqrt{A^2 - x^2}"), f("Energy", "E = \\frac{1}{2}m\\omega^2 A^2")]
        }
      ),
      note(
        "Spring-Block, Two-Body & Pulley-Spring Systems",
        [
          "Standard spring period $T = 2\\pi\\sqrt{m/k}$; constant external force or gravity ONLY shifts equilibrium position, never $T$.",
          "Series: $\\frac{1}{k_{\\text{eq}}} = \\sum \\frac{1}{k_i}$; Parallel (including springs on opposite sides of one block): $k_{\\text{eq}} = \\sum k_i$; cut spring $kL = \\text{const}$.",
          "Two free masses joined by spring $k$: $T = 2\\pi\\sqrt{\\mu/k}$ where $\\mu = \\frac{m_1 m_2}{m_1 + m_2}$, amplitude split $A_1/A_2 = m_2/m_1$.",
          "Massive spring ($m_s$): $T = 2\\pi\\sqrt{\\frac{m + m_s/3}{k}}$; Pulley-spring (spring stretches $nx$ for block shift $x$): $k_{\\text{eff}} = n^2 k$.",
          "Gentle mass addition ($m$ onto $M$): at mean $A' = A\\sqrt{\\frac{M}{M+m}}$; at extreme $A' = A$ (period $2\\pi\\sqrt{(M+m)/k}$ in both)."
        ],
        {
          highYield: true,
          values: [v("Massive Spring Factor", "m + m_s/3"), v("Pulley Spring Stiffness", "k_eff = n^2 k")],
          formulas: [f("Two-Body", "T = 2\\pi\\sqrt{\\frac{m_1 m_2}{(m_1+m_2)k}}"), f("Mean Mass Drop", "A' = A\\sqrt{\\frac{M}{M+m}}")]
        }
      ),
      note(
        "Simple, Physical, Torsional & Fluid Pendulums",
        [
          "Simple pendulum: $T = 2\\pi\\sqrt{L / g_{\\text{eff}}}$ with $\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a}_{\\text{frame}}$ (smooth incline $g\\cos\\theta$, submerged $g(1 - \\sigma/\\rho)$, free fall $T = \\infty$).",
          "Very long pendulum: $T = 2\\pi\\sqrt{\\frac{1}{g(1/L + 1/R_E)}}$ ($L \\to \\infty \\Rightarrow 84.6\\,\\text{min}$; $L = R_E \\Rightarrow 59.8\\,\\text{min}$); seconds pendulum $T = 2\\,\\text{s}$.",
          "Physical pendulum: $T = 2\\pi\\sqrt{\\frac{I}{mgd}} = 2\\pi\\sqrt{\\frac{K^2 + d^2}{gd}}$; $L_{\\text{eq}} = d + K^2/d$; minimum period $2\\pi\\sqrt{2K/g}$ at $d = K$.",
          "Torsional pendulum: $T = 2\\pi\\sqrt{I/C}$ (gravity-independent).",
          "U-tube liquid ($L$): $T = 2\\pi\\sqrt{\\frac{L}{2g}}$; floating cylinder (depth $h$): $T = 2\\pi\\sqrt{\\frac{h}{g}}$; rolling in bowl: $T = 2\\pi\\sqrt{\\frac{(1+\\beta)(R-r)}{g}}$."
        ],
        {
          highYield: true,
          values: [v("Infinite Pendulum T", "84.6 min"), v("Physical Min T", "At d = K")],
          formulas: [f("Physical Pendulum", "T = 2\\pi\\sqrt{\\frac{K^2 + d^2}{gd}}"), f("U-Tube", "T = 2\\pi\\sqrt{\\frac{L}{2g}}")]
        }
      ),
      note(
        "Superposition, Damping & Resonance",
        [
          "Collinear equal-$\\omega$ SHMs add like vectors: $A = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos\\phi}$; $x = A\\sin^2\\omega t$ IS SHM (frequency $2\\omega$).",
          "Perpendicular equal-$\\omega$ SHMs: $\\phi = 0, \\pi \\to$ line; $\\phi = \\pi/2 \\to$ upright ellipse (circle if $A_1 = A_2$); other $\\phi \\to$ tilted ellipse.",
          "Damped SHM ($F_d = -bv$): $A(t) = A_0 e^{-bt/(2m)}$, $E(t) = E_0 e^{-bt/m}$, $\\omega' = \\sqrt{\\frac{k}{m} - \\frac{b^2}{4m^2}}$.",
          "Forced oscillation ($F_0\\cos\\omega_d t$): steady frequency $= \\omega_d$, amplitude $A = \\frac{F_0}{\\sqrt{m^2(\\omega_0^2 - \\omega_d^2)^2 + b^2\\omega_d^2}}$; resonance peak at $\\omega_d \\approx \\omega_0$ gets sharper as $b$ drops."
        ],
        {
          highYield: true,
          values: [v("Damping Rate", "Energy decays 2x faster than amplitude"), v("Resonance Phase", "Force leads x by pi/2")],
          formulas: [f("Energy Decay", "E(t) = E_0 e^{-bt/m}"), f("Driven Amplitude", "A = \\frac{F_0}{\\sqrt{m^2(\\omega_0^2 - \\omega_d^2)^2 + b^2\\omega_d^2}}")]
        }
      )
    ],
    mindMap: [
      branch("SHM Kinematics & Energy", "Equation, phasors & energy averages", [
        ["Core Relations", "a = -w^2 x; v leads x by pi/2; v-x is ellipse", "v = \\omega\\sqrt{A^2 - x^2}", true],
        ["Phasor Timing", "0->A/2 is T/12; A/2->A is T/6", "\\Delta t = \\frac{\\Delta\\theta}{2\\pi}T", true],
        ["Energy & Averages", "K, U oscillate at 2f; time avg E/2, space avg 2E/3 & E/3", "E = \\frac{1}{2}kA^2", true]
      ]),
      branch("Spring Systems", "Standard, reduced mass & pulleys", [
        ["Series, Parallel & Cut", "Opposite springs = parallel; constant F shifts mean only", "T = 2\\pi\\sqrt{\\frac{m}{k}}", true],
        ["Two-Body & Massive", "Reduced mass mu; massive spring uses m + m_s/3", "T = 2\\pi\\sqrt{\\frac{\\mu}{k}}", true],
        ["Pulley & Mass Drop", "k_eff = n^2 k; mean drop shrinks A, extreme keeps A", "k_{\\text{eff}} = n^2 k", true]
      ]),
      branch("Pendulums & Fluids", "Simple, physical, torsional & U-tube", [
        ["Simple & Long", "g_eff = |g - a_f|; L -> inf gives 84.6 min", "T = 2\\pi\\sqrt{\\frac{L}{g_{\\text{eff}}}}", true],
        ["Physical & Torsional", "L_eq = d + K^2/d (min at d = K); torsion ignores g", "T = 2\\pi\\sqrt{\\frac{I}{mgd}}", true],
        ["U-Tube & Buoyancy", "U-tube T = 2 pi sqrt(L/(2g)); cylinder sqrt(h/g)", "T = 2\\pi\\sqrt{\\frac{L}{2g}}", false]
      ]),
      branch("Superposition & Damping", "Lissajous, decay & resonance", [
        ["Superposition", "Vector sum for collinear; Lissajous for perpendicular", "A = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos\\phi}", false],
        ["Damped & Forced", "A ~ e^(-bt/2m), E ~ e^(-bt/m); resonance at w_d ~ w_0", "E(t) = E_0 e^{-bt/m}", true]
      ])
    ]
  },

  {
    slug: "waves",
    overview: "Progressive wave equation, particle vs wave speed, string waves & hanging ropes, wave power/intensity, Laplace sound speed, sound pressure & decibels, interference, standing waves, organ pipes, resonance tube, beats, and Doppler effect.",
    flashcards: [
      fc(
        "Progressive Wave Equation & Direction",
        "Progressive Waves",
        "Write the harmonic traveling wave equation, wave parameters, and how to tell $+x$ vs $-x$ propagation instantly.",
        "$y(x,t) = A\\sin(\\omega t - kx + \\phi)$ travels along $+x$ (opposite signs for $\\omega t$ and $kx$); $A\\sin(\\omega t + kx + \\phi)$ travels along $-x$ (same signs). $k = \\frac{2\\pi}{\\lambda}$, $\\omega = 2\\pi f$, $v = f\\lambda = \\frac{\\omega}{k}$.",
        [
          "General wave differential equation: $\\frac{\\partial^2 y}{\\partial t^2} = v^2\\frac{\\partial^2 y}{\\partial x^2}$ (any smooth function $f(x \\mp vt)$ satisfies it!).",
          "Phase difference across space and time: $\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x = \\frac{2\\pi}{T}\\Delta t$.",
          "Speed $v$ depends ONLY on medium properties, frequency $f$ depends ONLY on the source, and wavelength $\\lambda = v/f$ changes when entering a new medium."
        ],
        {
          formulas: [f("Wave Equation", "\\frac{\\partial^2 y}{\\partial t^2} = v^2\\frac{\\partial^2 y}{\\partial x^2}"), f("Wave Speed", "v = f\\lambda = \\frac{\\omega}{k}"), f("Phase Link", "\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x")],
          trap: "Thinking $\\sin(kx - \\omega t)$ travels along $-x$ — $kx$ and $\\omega t$ STILL have opposite signs, so it travels along $+x$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Formula"]
        }
      ),
      fc(
        "Particle Velocity vs Wave Velocity & Slope",
        "Progressive Waves",
        "Relate particle velocity $v_p$ to wave velocity $v$ and string slope $\\frac{\\partial y}{\\partial x}$.",
        "For a wave traveling along $+x$: $v_p = \\frac{\\partial y}{\\partial t} = -v\\frac{\\partial y}{\\partial x}$ (for $-x$ wave: $+v\\frac{\\partial y}{\\partial x}$). Maximum particle speed $v_{p,\\max} = \\omega A$ and max acceleration $a_{p,\\max} = \\omega^2 A$.",
        [
          "Visual check for $+x$ wave: points on a downward-sloping front ($\\partial y/\\partial x < 0$) move UPWARD ($v_p > 0$); points on an upward-sloping back move DOWNWARD!",
          "In a progressive wave, KE and elastic PE of a tiny string element are EQUAL and IN PHASE — both peak together at the mean position ($y = 0$, steepest slope!) and both are ZERO at the crests/troughs ($y = \\pm A$, zero slope!).",
          "Never confuse particle speed ($v_p$, oscillates up/down) with constant wave propagation speed $v$!"
        ],
        {
          formulas: [f("Slope Relation (+x wave)", "v_p = -v\\frac{\\partial y}{\\partial x}"), f("Max Particle Speed", "v_{p,\\max} = \\omega A")],
          trap: "Saying elastic PE of a string element in a traveling wave is maximum at the crest — at the crest slope $\\partial y/\\partial x = 0$, so BOTH KE and PE are ZERO there!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Concept", "Trap"]
        }
      ),
      fc(
        "Transverse Wave on a String & Hanging Rope",
        "String Waves",
        "Write transverse wave speed on a stretched wire and the climb time of a pulse on a uniform hanging rope of length $L$.",
        "$v = \\sqrt{\\frac{T}{\\mu}} = \\sqrt{\\frac{\\sigma}{\\rho}}$ ($\\mu = m/L$, $\\sigma = T/A$). For a uniform hanging rope: $T(y) = \\mu g y \\implies v(y) = \\sqrt{gy}$, pulse accelerates upward at constant $a = \\frac{g}{2}$, climbing length $L$ in $t = 2\\sqrt{\\frac{L}{g}}$.",
        [
          "If a mass $M$ hangs from the bottom of a rope of mass $m$ and length $L$: $v(y) = \\sqrt{\\frac{M + (m/L)y}{m/L}g}$, climb time $t = 2\\sqrt{\\frac{L}{mg}}(\\sqrt{M + m} - \\sqrt{M})$.",
          "As a pulse travels UP a hanging rope, $T$ rises $\\implies v$ rises and wavelength $\\lambda = v/f$ INCREASES (frequency $f$ stays constant!).",
          "Thermal tension drop in a clamped wire cooled/heated: $T = YA\\alpha\\Delta\\theta \\implies v = \\sqrt{\\frac{Y\\alpha\\Delta\\theta}{\\rho}}$."
        ],
        {
          formulas: [f("String Speed", "v = \\sqrt{\\frac{T}{\\mu}} = \\sqrt{\\frac{\\sigma}{\\rho}}"), f("Hanging Rope Climb Time", "t = 2\\sqrt{\\frac{L}{g}}")],
          trap: "Using $t = \\sqrt{2L/g}$ for a pulse on a hanging rope — its upward acceleration is $g/2$ (not $g$), giving $t = 2\\sqrt{L/g}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["String Waves", "PYQ"]
        }
      ),
      fc(
        "Wave Power & Intensity Scaling",
        "Wave Energy",
        "Write average power transmitted along a string, 3D sound intensity, and how $I$ and $A$ scale with distance $r$.",
        "String average power: $P_{\\text{avg}} = \\frac{1}{2}\\mu\\omega^2 A^2 v = 2\\pi^2 f^2 A^2 \\mu v$. 3D wave intensity: $I = \\frac{P}{S} = \\frac{1}{2}\\rho\\omega^2 A^2 v = \\frac{\\Delta P_0^2}{2\\rho v}$.",
        [
          "Point (spherical) source: $I = \\frac{P}{4\\pi r^2} \\propto \\frac{1}{r^2}$ and amplitude $A \\propto \\frac{1}{r}$.",
          "Line (cylindrical) source: $I = \\frac{P}{2\\pi r L} \\propto \\frac{1}{r}$ and amplitude $A \\propto \\frac{1}{\\sqrt{r}}$.",
          "Plane wave: $I$ and $A$ stay constant with distance (in a non-absorbing medium)."
        ],
        {
          formulas: [f("String Power", "P_{\\text{avg}} = \\frac{1}{2}\\mu\\omega^2 A^2 v"), f("3D Intensity", "I = \\frac{1}{2}\\rho\\omega^2 A^2 v = \\frac{\\Delta P_0^2}{2\\rho v}")],
          trap: "Writing $A \\propto 1/r^2$ for a point source — INTENSITY falls as $1/r^2$, so AMPLITUDE falls as $1/r$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Energy", "Formula"]
        }
      ),
      fc(
        "Speed of Sound & Laplace's Correction",
        "Sound Waves",
        "Write sound speed in solids, fluids, and gases (Laplace correction), and state the effects of $P$, $T$, and humidity.",
        "Thin solid rod: $v = \\sqrt{\\frac{Y}{\\rho}}$; fluid: $v = \\sqrt{\\frac{B}{\\rho}}$; ideal gas (adiabatic): $v = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma RT}{M_0}}$. At constant $T$, $v$ is INDEPENDENT of pressure $P$; $v \\propto \\sqrt{T}$ ($\\approx +0.61\\,\\text{m/s per } ^\\circ\\text{C}$ near $0^\\circ\\text{C}$); $v$ INCREASES with humidity!",
        [
          "Newton assumed isothermal propagation ($B_T = P$, giving $\\sim 280\\,\\text{m/s}$ in air, $16\\%$ too low); Laplace corrected it to adiabatic ($B_S = \\gamma P$, giving $\\sim 331\\,\\text{m/s}$ at $0^\\circ\\text{C}$).",
          "Why sound travels FASTER in humid air: water vapor ($M = 18$) replaces heavier $\\text{N}_2$ ($28$) and $\\text{O}_2$ ($32$), lowering $\\rho$ and $M_{\\text{avg}}$!",
          "Speed ratio in an ideal gas: $\\frac{v_{\\text{sound}}}{v_{\\text{rms}}} = \\sqrt{\\frac{\\gamma}{3}}$ (always $< 1$)."
        ],
        {
          formulas: [f("Laplace Sound Speed", "v = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma RT}{M_0}}"), f("Sound vs RMS", "\\frac{v_{\\text{sound}}}{v_{\\text{rms}}} = \\sqrt{\\frac{\\gamma}{3}}")],
          trap: "Thinking sound travels slower in humid air because moist air feels 'heavier' — moist air is actually LESS dense than dry air at the same $P, T$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Sound", "High-Yield"]
        }
      ),
      fc(
        "Pressure vs Displacement Wave & Decibels",
        "Sound Waves",
        "Relate pressure amplitude $\\Delta P_0$ to displacement amplitude $s_0$, their phase difference, and the decibel scale.",
        "If $s = s_0\\sin(\\omega t - kx)$, then $\\Delta P = -B\\frac{\\partial s}{\\partial x} = \\Delta P_0\\cos(\\omega t - kx)$ (phase difference $\\frac{\\pi}{2}$!) with $\\Delta P_0 = B k s_0 = \\rho v \\omega s_0$. Sound level $\\beta = 10\\log_{10}\\left(\\frac{I}{I_0}\\right)$ where $I_0 = 10^{-12}\\,\\text{W/m}^2$.",
        [
          "Because of the $\\pi/2$ phase shift, a DISPLACEMENT NODE is a PRESSURE ANTINODE, and a DISPLACEMENT ANTINODE is a PRESSURE NODE!",
          "Change in dB: $\\Delta\\beta = 10\\log_{10}(I_2 / I_1) = 20\\log_{10}(A_2 / A_1)$.",
          "Useful anchors: $2\\times$ intensity $\\approx +3\\,\\text{dB}$; $10\\times$ intensity $= +10\\,\\text{dB}$; $100\\times$ intensity $= +20\\,\\text{dB}$."
        ],
        {
          formulas: [f("Pressure Amplitude", "\\Delta P_0 = B k s_0 = \\rho v \\omega s_0"), f("Decibel Level", "\\beta = 10\\log_{10}\\left(\\frac{I}{I_0}\\right)")],
          trap: "Adding decibels linearly (e.g. saying two $60\\,\\text{dB}$ speakers produce $120\\,\\text{dB}$ — doubling intensity gives $60 + 3 = 63\\,\\text{dB}$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Sound", "Trap"]
        }
      ),
      fc(
        "Reflection & Transmission at Boundaries",
        "Wave Boundaries",
        "State phase changes and amplitude ratios when a transverse wave on a string hits a fixed/denser or free/rarer boundary.",
        "Fixed/denser boundary ($v_2 < v_1$): reflected wave undergoes $\\pi$ phase reversal (inverts). Free/rarer boundary ($v_2 > v_1$): $0$ phase change (upright). Transmitted wave NEVER flips phase! $A_r = \\frac{v_2 - v_1}{v_2 + v_1}A_i$, $A_t = \\frac{2v_2}{v_2 + v_1}A_i$.",
        [
          "For sound waves hitting a RIGID wall: displacement wave flips by $\\pi$ (node at wall), while PRESSURE wave reflects WITHOUT phase flip (pressure antinode at wall)!",
          "At an OPEN pipe end: pressure wave flips by $\\pi$ (pressure node), while displacement reflects without flip (displacement antinode).",
          "Frequency $f$ NEVER changes upon reflection or transmission across any boundary."
        ],
        {
          formulas: [f("Reflected Amplitude", "A_r = \\frac{v_2 - v_1}{v_2 + v_1}A_i"), f("Transmitted Amplitude", "A_t = \\frac{2v_2}{v_2 + v_1}A_i")],
          trap: "Thinking a sound pressure wave inverts at a rigid wall — displacement inverts, pressure does NOT!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Reflection", "Concept"]
        }
      ),
      fc(
        "Interference of Coherent Waves",
        "Superposition",
        "Write resultant amplitude, resultant intensity, constructive/destructive conditions, and $I_{\\max}/I_{\\min}$ for coherent waves.",
        "$A = \\sqrt{A_1^2 + A_2^2 + 2A_1 A_2\\cos\\phi}$, $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$. Constructive: $\\phi = 2n\\pi$ ($\\Delta x = n\\lambda$). Destructive: $\\phi = (2n+1)\\pi$ ($\\Delta x = (n + 1/2)\\lambda$). $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2$.",
        [
          "For two equal coherent sources ($I_1 = I_2 = I_0$): $I = 4I_0\\cos^2(\\phi/2)$, so $I_{\\max} = 4I_0$ and $I_{\\min} = 0$.",
          "For INCOHERENT sources: interference term averages to zero $\\implies I_{\\text{avg}} = I_1 + I_2$ everywhere.",
          "Interference redistributes energy spatially without creating or destroying total energy ($I_{\\text{avg}} = I_1 + I_2$)."
        ],
        {
          formulas: [f("Resultant Intensity", "I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi"), f("Max/Min Ratio", "\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{A_1 + A_2}{A_1 - A_2}\\right)^2")],
          trap: "Using $I_{\\max} = 2I_0$ instead of $4I_0$ for two equal coherent waves!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Interference", "Formula"]
        }
      ),
      fc(
        "Standing Waves & String Harmonics",
        "Standing Waves",
        "Write the standing wave equation, node/antinode spacing, phase behavior, and string harmonics for both-ends-fixed vs one-end-free.",
        "$y(x,t) = 2A\\sin(kx)\\cos(\\omega t)$; node-to-node $= \\frac{\\lambda}{2}$, node-to-antinode $= \\frac{\\lambda}{4}$. Both ends fixed: $f_n = \\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}}$ ($n = 1, 2, 3, \\dots$ ALL harmonics). One end fixed/free: $f_n = \\frac{2n-1}{4L}\\sqrt{\\frac{T}{\\mu}}$ (ODD harmonics only).",
        [
          "No net energy is transmitted across a node in a pure standing wave.",
          "All particles within one loop (between two adjacent nodes) oscillate IN PHASE (reach max together); particles in adjacent loops are $\\pi$ out of phase.",
          "Watch terminology: $n^{\\text{th}}$ harmonic $= (n-1)^{\\text{th}}$ overtone for a string fixed at both ends (e.g., 2nd overtone $= 3^{\\text{rd}}$ harmonic $= 3f_1$!)."
        ],
        {
          formulas: [f("Standing Wave", "y = 2A\\sin(kx)\\cos(\\omega t)"), f("Fixed-Fixed String", "f_n = \\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}}")],
          trap: "Confusing '2nd overtone' with '2nd harmonic' — for fixed-fixed strings and open pipes, 2nd overtone is the 3rd harmonic ($3f_1$); for closed pipes, 2nd overtone is the 5th harmonic ($5f_1$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Standing Waves", "High-Yield"]
        }
      ),
      fc(
        "Organ Pipes: Open vs Closed & End Correction",
        "Organ Pipes",
        "Compare harmonics, overtones, and end corrections for open vs closed organ pipes of length $L$ and inner radius $r$.",
        "Open pipe: $f_n = \\frac{nv}{2(L + 2e)}$ ($n = 1,2,3,\\dots$, ALL harmonics; $k^{\\text{th}}$ overtone $= (k+1)f_1$). Closed pipe: $f_n = \\frac{(2n-1)v}{4(L + e)}$ ($n = 1,2,3,\\dots$, ODD harmonics $1:3:5$; $k^{\\text{th}}$ overtone $= (2k+1)f_1$). End correction $e \\approx 0.6 r$.",
        [
          "An open pipe produces richer musical quality than a closed pipe because it contains BOTH even and odd harmonics.",
          "If an open pipe of fundamental $f_0$ is suddenly closed at one end (ignoring $e$), its fundamental drops to HALF ($f_0/2$)! If dipped vertically halfway into water, the air column becomes a closed pipe of length $L/2$, so its fundamental stays UNCHANGED ($f_0$)!",
          "Because $v \\propto \\sqrt{T}$, organ pipe frequencies rise on a hot day."
        ],
        {
          formulas: [f("Open Pipe", "f_n = \\frac{nv}{2(L + 2e)}"), f("Closed Pipe", "f_n = \\frac{(2n-1)v}{4(L + e)}"), f("End Correction", "e \\approx 0.6 r")],
          trap: "Saying dipping an open pipe halfway into water doubles or halves its fundamental — $L$ halves AND it becomes closed, so $v/(4(L/2)) = v/(2L)$ stays IDENTICAL!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Organ Pipes", "PYQ"]
        }
      ),
      fc(
        "Resonance Air Column Tube Experiment",
        "Organ Pipes",
        "For a resonance tube vibrating with tuning fork $f$, how do you compute $\\lambda$, sound speed $v$, and end correction $e$ from the first two resonances $L_1, L_2$?",
        "$L_1 + e = \\frac{\\lambda}{4}$ and $L_2 + e = \\frac{3\\lambda}{4} \\implies \\lambda = 2(L_2 - L_1)$, $v = 2f(L_2 - L_1)$, and $e = \\frac{L_2 - 3L_1}{2}$.",
        [
          "Eliminating $e$ by subtracting $L_2 - L_1 = \\lambda/2$ gives an exact value of $v$ free of end-correction error!",
          "Because $e > 0$, notice $L_2$ is ALWAYS slightly GREATER than $3L_1$ ($L_2 = 3L_1 + 2e$).",
          "Third resonance occurs at $L_3 + e = \\frac{5\\lambda}{4}$, so $L_3 - L_2 = L_2 - L_1 = \\frac{\\lambda}{2}$."
        ],
        {
          formulas: [f("Sound Speed", "v = 2f(L_2 - L_1)"), f("End Correction", "e = \\frac{L_2 - 3L_1}{2}")],
          trap: "Assuming $L_2 = 3L_1$ strictly and forgetting end correction $e = (L_2 - 3L_1)/2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Experiment", "JEE Main"]
        }
      ),
      fc(
        "Beats & Waxing / Filing Tuning Forks",
        "Beats",
        "State the beat frequency formula and the foolproof waxing/filing rules to determine an unknown fork frequency $f_2$.",
        "$f_{\\text{beat}} = |f_1 - f_2|$ (number of maxima per second; audible when $\\le 10\\,\\text{Hz}$). Loading with WAX LOWERS a fork's frequency ($f \\downarrow$); FILING prongs RAISES its frequency ($f \\uparrow$).",
        [
          "Start with the two candidates: $f_2 = f_1 + b$ or $f_2 = f_1 - b$, then shift $f_2$ (down for wax, up for filing) and check whether $|f_1 - f_2'|$ increases or decreases!",
          "Watch the subtle trap: if waxing reduces $f_2$ PAST $f_1$ (crossing over), beats can stay equal or even increase — check the small-wax assumption unless exact beat counts cross!",
          "Time interval between consecutive maxima $= \\frac{1}{|f_1 - f_2|}$; between a maximum and the very next minimum $= \\frac{1}{2|f_1 - f_2|}$."
        ],
        {
          formulas: [f("Beat Frequency", "f_{\\text{beat}} = |f_1 - f_2|"), f("Beat Superposition", "y = 2A\\cos\\left(\\pi(f_1 - f_2)t\\right)\\sin\\left(\\pi(f_1 + f_2)t\\right)")],
          trap: "Giving $f_{\\text{beat}} = \\frac{|f_1 - f_2|}{2}$ by reading the cosine argument $\\pi(f_1 - f_2)t$ (intensity depends on $\\cos^2$, which peaks TWICE per cosine cycle!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Beats", "Trap"]
        }
      ),
      fc(
        "Doppler Effect: General Formula & Wind",
        "Doppler Effect",
        "Write the general Doppler frequency formula including medium wind velocity $w$, and explain the sign rule.",
        "$f' = f\\left(\\frac{v_{\\text{eff}} \\pm v_o}{v_{\\text{eff}} \\mp v_s}\\right)$ where $v_{\\text{eff}} = v + w$ (if wind blows from Source $\\to$ Observer) or $v - w$ (Observer $\\to$ Source). Use UPPER signs for approach ($f' \\uparrow$), LOWER signs for separation ($f' \\downarrow$).",
        [
          "Observer motion changes apparent wave speed while keeping $\\lambda$ UNCHANGED; source motion physically compresses/stretches wavelength $\\lambda' = \\frac{v \\mp v_s}{f}$!",
          "Therefore, approaching source at speed $u$ gives a HIGHER frequency than approaching observer at the same speed $u$: $\\frac{v}{v - u} > \\frac{v + u}{v}$!",
          "If wind blows with NO relative motion ($v_s = v_o = 0$), $v + w$ cancels in numerator and denominator $\\implies f' = f$ (wind alone causes ZERO Doppler shift!)."
        ],
        {
          formulas: [f("Doppler Formula", "f' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)"), f("Shifted Wavelength", "\\lambda' = \\frac{v \\mp v_s}{f}")],
          trap: "Assuming source moving at $u$ toward stationary observer gives the same shift as observer moving at $u$ toward stationary source (sound Doppler is ASYMMETRIC!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Doppler", "High-Yield"]
        }
      ),
      fc(
        "Doppler Wall Reflection & Oblique Motion",
        "Doppler Effect",
        "How do you find reflected frequency from a moving wall, beats heard by a car driving toward a wall, and oblique Doppler shift?",
        "Moving wall ($v_w$) approaching source ($v_s$): treat wall as observer ($f_w = f\\frac{v + v_w}{v - v_s}$), then as moving source ($f'' = f_w\\frac{v + v_o}{v - v_w}$). Car driving at $u$ toward stationary wall hears echo $f'' = f\\frac{v + u}{v - u}$ and beats $f_{\\text{beat}} = f\\frac{2u}{v - u}$. Oblique motion: use line-of-sight components $v_s\\cos\\theta_s$ and $v_o\\cos\\theta_o$.",
        [
          "At the exact instant of closest approach ($\\theta = 90^\\circ$, purely transverse motion), classical sound Doppler shift is ZERO ($f' = f$)! (Note: the sound heard at closest approach was emitted slightly EARLIER, when $\\theta < 90^\\circ$!).",
          "Mach cone (supersonic source $v_s > v$): half-angle $\\sin\\alpha = \\frac{v}{v_s} = \\frac{1}{\\text{Mach number}}$.",
          "Doppler formula holds only for subsonic speeds ($v_s < v$)."
        ],
        {
          formulas: [f("Car Echo from Wall", "f'' = f\\left(\\frac{v + u}{v - u}\\right)"), f("Oblique Doppler", "f' = f\\left(\\frac{v \\pm v_o\\cos\\theta_o}{v \\mp v_s\\cos\\theta_s}\\right)"), f("Mach Cone", "\\sin\\alpha = \\frac{v}{v_s}")],
          trap: "Using total speed $v_s$ instead of the component $v_s\\cos\\theta$ along the line joining source and observer!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Doppler", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "Progressive Waves, String Speed & Energy",
        [
          "Traveling wave: $y = A\\sin(\\omega t \\mp kx + \\phi)$ ($-$ for $+x$, $+$ for $-x$); $v = f\\lambda = \\omega/k$; $\\Delta\\phi = \\frac{2\\pi}{\\lambda}\\Delta x = \\frac{2\\pi}{T}\\Delta t$.",
          "Particle velocity ($+x$ wave): $v_p = -v\\frac{\\partial y}{\\partial x}$; max $v_p = \\omega A$, max $a_p = \\omega^2 A$. In progressive waves, KE and PE are equal and peak together at $y = 0$.",
          "String wave speed: $v = \\sqrt{T/\\mu} = \\sqrt{\\sigma/\\rho}$; pulse on hanging uniform rope ($L$) climbs with $a = g/2$ in time $t = 2\\sqrt{L/g}$.",
          "String average power: $P = \\frac{1}{2}\\mu\\omega^2 A^2 v$; 3D intensity $I = \\frac{1}{2}\\rho\\omega^2 A^2 v = \\frac{\\Delta P_0^2}{2\\rho v}$.",
          "Distance scaling: point source $I \\propto 1/r^2, A \\propto 1/r$; line source $I \\propto 1/r, A \\propto 1/\\sqrt{r}$."
        ],
        {
          highYield: true,
          values: [v("Hanging Rope Time", "t = 2 sqrt(L/g)"), v("Point Source A", "Proportional to 1/r (NOT 1/r^2)")],
          formulas: [f("Particle Speed", "v_p = -v\\frac{\\partial y}{\\partial x}"), f("String Power", "P = \\frac{1}{2}\\mu\\omega^2 A^2 v")]
        }
      ),
      note(
        "Sound Speed, Pressure Wave & Decibels",
        [
          "Sound speeds: solid rod $\\sqrt{Y/\\rho}$, fluid $\\sqrt{B/\\rho}$, ideal gas (Laplace adiabatic) $v = \\sqrt{\\frac{\\gamma P}{\\rho}} = \\sqrt{\\frac{\\gamma RT}{M_0}}$.",
          "Independent of $P$ at constant $T$; rises with $T$ ($\\propto \\sqrt{T}$) and rises with humidity (moist air has lower $M_{\\text{avg}}$).",
          "Pressure wave leads/lags displacement wave by $\\frac{\\pi}{2}$: $\\Delta P_0 = B k s_0 = \\rho v \\omega s_0$ (displacement node $=$ pressure antinode!).",
          "Sound level: $\\beta = 10\\log_{10}(I/I_0)$ ($I_0 = 10^{-12}\\,\\text{W/m}^2$); $\\Delta\\beta = 10\\log_{10}(I_2/I_1)$ ($2\\times I \\approx +3\\,\\text{dB}$, $10\\times I = +10\\,\\text{dB}$)."
        ],
        {
          highYield: true,
          values: [v("Air Speed at 0 C", "~331 m/s (+0.61 m/s per C)"), v("2x Intensity", "+3 dB")],
          formulas: [f("Laplace Speed", "v = \\sqrt{\\frac{\\gamma RT}{M_0}}"), f("Decibels", "\\beta = 10\\log_{10}\\left(\\frac{I}{I_0}\\right)")]
        }
      ),
      note(
        "Reflection, Interference & Standing Waves",
        [
          "Fixed/denser end inverts transverse pulse ($\\pi$ shift); free/rarer end gives $0$ shift; transmitted wave never flips phase; $f$ never changes.",
          "Coherent interference: $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$; equal sources give $I = 4I_0\\cos^2(\\phi/2)$; $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{A_1+A_2}{A_1-A_2}\\right)^2$.",
          "Standing wave: $y = 2A\\sin(kx)\\cos(\\omega t)$; node-to-node $= \\lambda/2$, node-to-antinode $= \\lambda/4$; all points in a loop vibrate in phase.",
          "Fixed-fixed string: $f_n = \\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}}$ ($n = 1,2,3,\\dots$, all harmonics; $k^{\\text{th}}$ overtone $= (k+1)f_1$)."
        ],
        {
          highYield: true,
          values: [v("Node-to-Node", "lambda / 2"), v("2 Equal Coherent Waves", "I_max = 4 I_0")],
          formulas: [f("Interference", "I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi"), f("String Harmonics", "f_n = \\frac{n}{2L}\\sqrt{\\frac{T}{\\mu}}")]
        }
      ),
      note(
        "Organ Pipes, Resonance Tube & Beats",
        [
          "Open pipe: $f_n = \\frac{nv}{2(L + 2e)}$ (all harmonics $1:2:3$); Closed pipe: $f_n = \\frac{(2n-1)v}{4(L + e)}$ (odd harmonics $1:3:5$); end correction $e \\approx 0.6 r$.",
          "Dipping an open pipe vertically halfway into water leaves its fundamental frequency UNCHANGED.",
          "Resonance tube: $v = 2f(L_2 - L_1)$ and $e = \\frac{L_2 - 3L_1}{2}$ ($L_2 > 3L_1$).",
          "Beats: $f_{\\text{beat}} = |f_1 - f_2|$ (audible $\\le 10\\,\\text{Hz}$); waxing a fork lowers $f$, filing prongs raises $f$."
        ],
        {
          highYield: true,
          values: [v("End Correction", "e ~ 0.6 r"), v("Wax vs File", "Wax lowers f; File raises f")],
          formulas: [f("Resonance Tube v", "v = 2f(L_2 - L_1)"), f("End Correction", "e = \\frac{L_2 - 3L_1}{2}")]
        }
      ),
      note(
        "Doppler Effect (Subsonic, Wind & Reflections)",
        [
          "General formula: $f' = f\\left(\\frac{v_{\\text{eff}} \\pm v_o}{v_{\\text{eff}} \\mp v_s}\\right)$ (upper = approach, lower = recede; $v_{\\text{eff}} = v \\pm w$ for wind).",
          "Sound Doppler is asymmetric: source approaching at $u$ shifts $f$ MORE than observer approaching at $u$; wind alone ($v_s = v_o = 0$) gives ZERO shift.",
          "Car at speed $u$ moving toward a stationary wall hears reflected echo $f'' = f\\frac{v + u}{v - u}$ and beats $f_{\\text{beat}} = f\\frac{2u}{v - u}$.",
          "Oblique motion: use line-of-sight components $v_s\\cos\\theta_s$ and $v_o\\cos\\theta_o$; classical transverse shift ($\\theta = 90^\\circ$) is zero."
        ],
        {
          highYield: true,
          values: [v("Wind Alone (v_s=v_o=0)", "Zero Doppler shift"), v("Mach Cone", "sin(alpha) = v / v_s")],
          formulas: [f("Doppler", "f' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)"), f("Wall Echo", "f'' = f\\left(\\frac{v + u}{v - u}\\right)")]
        }
      )
    ],
    mindMap: [
      branch("Progressive & String Waves", "Equation, speed & energy", [
        ["Wave Equation", "Opposite signs (+x), same signs (-x); v_p = -v dy/dx", "v = f\\lambda = \\frac{\\omega}{k}", true],
        ["String & Rope", "v = sqrt(T/mu); hanging rope climbs in 2 sqrt(L/g)", "t = 2\\sqrt{\\frac{L}{g}}", true],
        ["Power & Intensity", "P = (1/2) mu w^2 A^2 v; point source A ~ 1/r", "I = \\frac{1}{2}\\rho\\omega^2 A^2 v", false]
      ]),
      branch("Sound Waves", "Laplace speed, pressure & decibels", [
        ["Laplace Speed", "Adiabatic sqrt(gamma RT/M_0); faster in humid air", "v = \\sqrt{\\frac{\\gamma RT}{M_0}}", true],
        ["Pressure & dB", "pi/2 shift from displacement; 2x I = +3 dB", "\\beta = 10\\log_{10}\\left(\\frac{I}{I_0}\\right)", true]
      ]),
      branch("Standing Waves & Pipes", "Interference, harmonics & resonance tube", [
        ["Interference", "Constructive 2n pi, destructive (2n+1) pi", "I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi", true],
        ["String & Pipes", "Open/fixed-fixed = all harmonics; closed = odd only", "f_n = \\frac{nv}{2(L+2e)}", true],
        ["Resonance Tube", "Eliminates end error e = (L2 - 3L1)/2", "v = 2f(L_2 - L_1)", true]
      ]),
      branch("Beats & Doppler", "Superposition in time & moving sources", [
        ["Beats", "|f1 - f2|; wax lowers f, filing raises f", "f_{\\text{beat}} = |f_1 - f_2|", true],
        ["Doppler Effect", "Asymmetric; wind shifts v; wall acts as obs then src", "f' = f\\left(\\frac{v \\pm v_o}{v \\mp v_s}\\right)", true]
      ])
    ]
  }
];

export default PACK;