import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "chemical-thermodynamics",
    overview: "System types, intensive/extensive properties, IUPAC First Law, reversible/irreversible work, enthalpy & delta n_g, Kirchhoff's law, standard enthalpies (formation, combustion, neutralization, bond), Hess's law, entropy, Gibbs energy & spontaneity, and Joule-Thomson effect.",
    flashcards: [
      fc(
        "Extensive vs Intensive Properties & State Functions",
        "Basic Terminology",
        "Distinguish extensive vs intensive properties and state the universal rule for ratios of extensive properties.",
        "Extensive (depend on matter amount, additive): mass, $V$, $n$, $U$, $H$, $S$, $G$, heat capacity $C$. Intensive (independent of amount, non-additive): $T$, $P$, density, refractive index, viscosity, surface tension, specific/molar heat capacity ($s, C_m$), molar volume, $E^\\circ_{\\text{cell}}$, pH. Ratio of ANY two extensive properties is ALWAYS **intensive**!",
        [
          "Open system exchanges matter & energy; Closed system exchanges energy only; Isolated system exchanges neither (e.g. thermos flask).",
          "State functions ($P, V, T, U, H, S, G$) depend ONLY on initial and final states ($\\oint dX = 0$); Path functions ($q, w$) depend on the path.",
          "Tip: test by splitting a uniform system in half — if the property stays unchanged, it is INTENSIVE!"
        ],
        {
          formulas: [f("Ratio Rule", "\\frac{\\text{Extensive}}{\\text{Extensive}} = \\text{Intensive}")],
          trap: "Calling Heat Capacity ($C$, extensive!) intensive, or calling Molar Heat Capacity ($C_m$) or Electrode Potential ($E^\\circ$) extensive!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "NCERT"]
        }
      ),
      fc(
        "First Law (IUPAC Chemistry Sign Convention)",
        "First Law",
        "Write the IUPAC Chemistry First Law and pressure-volume work formula, highlighting how signs differ from Physics.",
        "$\\Delta U = q + w$, where $q > 0$ is heat absorbed BY the system and $w = -\\int P_{\\text{ext}}\\,dV$ is work done **ON** the system! Thus Expansion ($\\Delta V > 0$) gives $w < 0$, and Compression ($\\Delta V < 0$) gives $w > 0$.",
        [
          "Watch units: $1\\,\\text{L}\\cdot\\text{atm} = 101.325\\,\\text{J}$; $1\\,\\text{L}\\cdot\\text{bar} = 100\\,\\text{J}$; $1\\,\\text{cal} = 4.184\\,\\text{J}$.",
          "For an ideal gas in ANY process, internal energy depends ONLY on temperature: $\\Delta U = n C_{V,m}\\Delta T$ (so $\\Delta U = 0$ for isothermal ideal gas!).",
          "In a cyclic process, $\\Delta U = 0 \\implies q = -w$."
        ],
        {
          formulas: [f("IUPAC 1st Law", "\\Delta U = q + w"), f("PV Work (Chem)", "w = -\\int_{V_1}^{V_2} P_{\\text{ext}}\\,dV")],
          trap: "Forgetting the minus sign in $w = -P_{\\text{ext}}\\Delta V$ or mixing Physics ($\\Delta U = q - w$) with Chemistry ($\\Delta U = q + w$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Sign Convention", "Core"]
        }
      ),
      fc(
        "Reversible vs Irreversible Isothermal Work",
        "Thermodynamic Processes",
        "Write reversible and irreversible isothermal work formulas for an ideal gas and compare $|w_{\\text{rev}}|$ vs $|w_{\\text{irrev}}|$ in expansion and compression.",
        "Reversible isothermal: $w_{\\text{rev}} = -2.303\\,nRT\\log_{10}\\left(\\frac{V_2}{V_1}\\right) = -2.303\\,nRT\\log_{10}\\left(\\frac{P_1}{P_2}\\right)$ ($q = -w$). Irreversible against constant $P_{\\text{ext}}$: $w_{\\text{irrev}} = -P_{\\text{ext}}(V_2 - V_1)$. In EXPANSION: $|w_{\\text{rev}}| > |w_{\\text{irrev}}|$ (max work done by gas!). In COMPRESSION: $|w_{\\text{irrev}}| > |w_{\\text{rev}}|$ (more work needed irreversibly!).",
        [
          "In free expansion into vacuum ($P_{\\text{ext}} = 0$): $w = 0$, $q = 0$, $\\Delta U = 0$, $\\Delta H = 0$, and $\\Delta T = 0$ for an ideal gas!",
          "For irreversible adiabatic expansion against constant $P_{\\text{ext}}$: DO NOT use $TV^{\\gamma - 1} = \\text{const}$! Instead equate $\\Delta U = w$: $n C_{V,m}(T_2 - T_1) = -P_{\\text{ext}}(V_2 - V_1) = -P_{\\text{ext}}nR\\left(\\frac{T_2}{P_2} - \\frac{T_1}{P_1}\\right)$!",
          "Comparing final $T$ after expanding from $(P_1, V_1)$ to same $P_2$: $T_{\\text{irrev,ad}} > T_{\\text{rev,ad}}$ (less work done by gas irreversibly $\\implies$ less cooling!)."
        ],
        {
          formulas: [f("Reversible Isothermal", "w_{\\text{rev}} = -2.303\\,nRT\\log_{10}\\frac{V_2}{V_1}"), f("Irreversible Adiabatic", "nC_V(T_2 - T_1) = -P_{\\text{ext}}(V_2 - V_1)")],
          trap: "Using $PV^\\gamma = \\text{const}$ or $TV^{\\gamma-1} = \\text{const}$ for an IRREVERSIBLE adiabatic process (valid strictly for REVERSIBLE adiabatic!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Work", "High-Yield"]
        }
      ),
      fc(
        "Enthalpy ($\\Delta H$), $\\Delta U$ Link & Kirchhoff's Law",
        "Enthalpy",
        "Define enthalpy $H$, relate $\\Delta H$ and $\\Delta U$ for chemical reactions, and write Kirchhoff's equation.",
        "$H = U + PV$; at constant $P$, $q_P = \\Delta H$ (at constant $V$, $q_V = \\Delta U$). For reactions involving ideal gases at constant $T$: $\\Delta H = \\Delta U + \\Delta n_g RT$, where $\\Delta n_g = \\sum n_{\\text{gaseous products}} - \\sum n_{\\text{gaseous reactants}}$ (IGNORE solids and liquids!). Kirchhoff's equation: $\\Delta H_{T_2} - \\Delta H_{T_1} = \\Delta C_P (T_2 - T_1)$.",
        [
          "Watch unit consistency in $\\Delta H = \\Delta U + \\Delta n_g RT$: if $\\Delta U$ is in **kJ**, use $R = 8.314\\times 10^{-3}\\,\\text{kJ/(mol}\\cdot\\text{K)}$ (don't add J to kJ!)!",
          "For reactions involving ONLY solids/liquids (or $\\Delta n_g = 0$, e.g. $\\text{H}_2(g) + \\text{I}_2(g) \\to 2\\text{HI}(g)$): $\\Delta H = \\Delta U$!",
          "Bomb calorimeter operates at constant VOLUME, so it measures $q_V = \\Delta U$ directly!"
        ],
        {
          formulas: [f("Enthalpy-Energy Link", "\\Delta H = \\Delta U + \\Delta n_g RT"), f("Kirchhoff's Law", "\\Delta H_{T_2} - \\Delta H_{T_1} = \\Delta C_P(T_2 - T_1)")],
          trap: "Including liquid $\\text{H}_2\\text{O}(l)$ or solid $\\text{C}(s)$ when counting $\\Delta n_g$, or adding $\\Delta n_g RT$ in Joules directly to $\\Delta U$ in kJ!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Enthalpy", "Trap"]
        }
      ),
      fc(
        "Standard Enthalpy of Formation & Reference States",
        "Thermochemistry",
        "Define $\\Delta_f H^\circ$, list the zero-enthalpy standard reference states, and write $\\Delta_r H^\circ$ from $\\Delta_f H^\circ$.",
        "$\\Delta_f H^\\circ$ is enthalpy change when **$1\\,\\text{mol}$** of compound forms from its constituent elements in their most stable reference states at $298\\,\\text{K}, 1\\,\\text{bar}$. $\\Delta_r H^\\circ = \\sum \\nu_p \\Delta_f H^\\circ(\\text{products}) - \\sum \\nu_r \\Delta_f H^\\circ(\\text{reactants})$.",
        [
          "Elements with $\\Delta_f H^\\circ = 0$: **$\text{C(graphite)}$** (NOT diamond!), **$\text{S(rhombic)}$** (NOT monoclinic!), **$\text{P(white)}$** (IUPAC convention, even though red/black P is more stable!), $\\text{Br}_2(l)$, $\\text{I}_2(s)$, $\\text{O}_2(g)$, $\\text{H}_2(g)$.",
          "Notice: $\\text{CaO}(s) + \\text{CO}_2(g) \\to \\text{CaCO}_3(s)$ is NOT $\\Delta_f H^\\circ(\\text{CaCO}_3)$ because reactants are compounds, not elements!",
          "For combustion enthalpies, the formula REVERSES: $\\Delta_r H^\\circ = \\sum \\Delta_c H^\\circ(\\text{reactants}) - \\sum \\Delta_c H^\\circ(\\text{products})$!"
        ],
        {
          formulas: [f("From Formation", "\\Delta_r H^\\circ = \\sum \\Delta_f H^\\circ_P - \\sum \\Delta_f H^\\circ_R"), f("From Combustion", "\\Delta_r H^\\circ = \\sum \\Delta_c H^\\circ_R - \\sum \\Delta_c H^\\circ_P")],
          trap: "Assuming $\\Delta_f H^\\circ(\\text{C, diamond}) = 0$ or $\\Delta_f H^\\circ(\\text{P, red}) = 0$ — standard zero references are **graphite**, **rhombic S**, and **white P**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Thermochemistry", "PYQ"]
        }
      ),
      fc(
        "Enthalpy of Neutralization & HF Exception",
        "Thermochemistry",
        "State the standard enthalpy of neutralization of a strong acid + strong base, why weak acids release less heat, and the famous $\\text{HF}$ exception.",
        "Strong acid + Strong base (forming $1\\,\\text{mol H}_2\\text{O}$): $\\Delta H_{\\text{neut}}^\\circ = -57.1\\,\\text{kJ/mol} = -13.7\\,\\text{kcal/mol}$ (simply $\\text{H}^+ + \\text{OH}^- \\to \\text{H}_2\\text{O}$). Weak acid or weak base: $|\\Delta H_{\\text{neut}}| < 57.1\\,\\text{kJ/mol}$ because part of the heat is consumed in ionizing the weak electrolyte ($\\Delta H_{\\text{neut}} = -57.1 + \\Delta H_{\\text{ion}}$).",
        [
          "FAMOUS EXCEPTION: **$\text{HF} + \text{NaOH}$** has $\\Delta H_{\\text{neut}} \\approx -68.6\\,\\text{kJ/mol}$ (MORE exothermic than $-57.1\\,\\text{kJ/mol}$!) despite $\\text{HF}$ being a weak acid, because the tiny $\\text{F}^-$ ion has a MASSIVE exothermic hydration enthalpy!",
          "Watch stoichiometry: neutralizing $1\\,\\text{mol H}_2\\text{SO}_4$ with $2\\,\\text{mol NaOH}$ forms $2\\,\\text{mol H}_2\\text{O}$, releasing $2 \\times 57.1 = 114.2\\,\\text{kJ}$ (still $-57.1\\,\\text{kJ}$ per equivalent!).",
          "Enthalpy of ionization of a weak acid: $\\Delta H_{\\text{ion}} = 57.1 - |\\Delta H_{\\text{neut}}|$."
        ],
        {
          formulas: [f("SA + SB Neutralization", "\\Delta H_{\\text{neut}}^\\circ = -57.1\\,\\text{kJ/mol} = -13.7\\,\\text{kcal/mol}"), f("Weak Acid/Base", "\\Delta H_{\\text{neut}} = -57.1 + \\Delta H_{\\text{ion}}")],
          trap: "Claiming ALL weak acids release less than $57.1\\,\\text{kJ/mol}$ on neutralization — $\\text{HF}$ releases $\\sim 68.6\\,\\text{kJ/mol}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Neutralization", "Trap"]
        }
      ),
      fc(
        "Bond Enthalpy, Hess's Law & Resonance Energy",
        "Bond Enthalpy",
        "Write $\\Delta_r H$ from bond dissociation enthalpies (noting the phase requirement!) and the resonance energy formula.",
        "For **GASEOUS** reactants and products ONLY: $\\Delta_r H = \\sum BE(\\text{bonds broken / reactants}) - \\sum BE(\\text{bonds formed / products})$. Hess's Law: total $\\Delta H$ is path-independent (identical for 1-step or multi-step routes). Resonance Energy: $RE = \\Delta_r H_{\\text{exp}} - \\Delta_r H_{\\text{calc}}$ (using $\\Delta_f H$ or $\\Delta H_{\\text{hydrogenation}}$; magnitude $= |\\Delta H_{\\text{calc}} - \\Delta H_{\\text{exp}}|$).",
        [
          "PHASE TRAP: If a reactant is SOLID (like $\\text{C}(s)$) or LIQUID (like $\\text{H}_2\\text{O}(l), \\text{Br}_2(l)$), you MUST add $\\Delta H_{\\text{sub}}$ or $\\Delta H_{\\text{vap}}$ to convert everything to GAS before applying bond enthalpies!",
          "Mean bond enthalpy of $\\text{C-H}$ in $\\text{CH}_4$ is $\\frac{1}{4}\\Delta_a H(\\text{CH}_4)$ (average of 4 unequal stepwise bond cleavages).",
          "Born-Haber cycle applies Hess's Law to ionic solids: $\\Delta_f H^\\circ = \\Delta_{\\text{sub}}H + IE + \\frac{1}{2}\\Delta_{\\text{bond}}H + \\Delta_{eg}H - U_{\\text{lattice}}$ (watch sign of lattice enthalpy $U$!)."
        ],
        {
          formulas: [f("Bond Enthalpy (Gas)", "\\Delta_r H = \\sum BE_{\\text{reactants}} - \\sum BE_{\\text{products}}"), f("Resonance Energy", "|RE| = |\\Delta H_{\\text{hydro,calc}}| - |\\Delta H_{\\text{hydro,obs}}|")],
          trap: "Using Products $-$ Reactants for bond enthalpies (bond enthalpies are Reactants $-$ Products!) or ignoring $\\Delta H_{\\text{vap}}$ when $\\text{H}_2\\text{O}(l)$ is formed!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Bond Enthalpy", "High-Yield"]
        }
      ),
      fc(
        "Entropy ($\\Delta S$) for Phase Change, Gases & Mixing",
        "Entropy",
        "Write $\\Delta S$ for phase transitions, Trouton's rule, ideal gas processes, and isothermal mixing of ideal gases.",
        "Phase transition: $\\Delta S_{\\text{fus}} = \\frac{\\Delta H_{\\text{fus}}}{T_m}$, $\\Delta S_{\\text{vap}} = \\frac{\\Delta H_{\\text{vap}}}{T_b}$ (Trouton's rule: $\\Delta S_{\\text{vap}} \\approx 88\\,\\text{J/(mol}\\cdot\\text{K)}$ for non-associated liquids!). Ideal gas: $\\Delta S = nC_V\\ln\\frac{T_2}{T_1} + nR\\ln\\frac{V_2}{V_1} = nC_P\\ln\\frac{T_2}{T_1} - nR\\ln\\frac{P_2}{P_1}$. Ideal gas mixing: $\\Delta S_{\\text{mix}} = -R\\sum n_i\\ln X_i > 0$.",
        [
          "Total entropy criterion for spontaneity: $\\Delta S_{\\text{total}} = \\Delta S_{\\text{sys}} + \\Delta S_{\\text{surr}} > 0$ (where $\\Delta S_{\\text{surr}} = \\frac{-\\Delta H_{\\text{sys}}}{T}$ at constant $T, P$).",
          "Third Law of Thermodynamics: entropy of a perfectly crystalline pure solid approaches ZERO at $0\\,\\text{K}$ (exceptions with residual entropy: $\\text{CO}, \\text{NO}, \\text{N}_2\\text{O}, \\text{H}_2\\text{O}$ ice!).",
          "Water ($\\text{H}_2\\text{O}$) and $\\text{HF}$ deviate ABOVE Trouton's $88\\,\\text{J/(mol}\\cdot\\text{K)}$ ($\approx 109$ for water) due to liquid-phase H-bonding!"
        ],
        {
          formulas: [f("Ideal Gas Entropy", "\\Delta S = 2.303\\,nC_P\\log\\frac{T_2}{T_1} - 2.303\\,nR\\log\\frac{P_2}{P_1}"), f("Mixing Entropy", "\\Delta S_{\\text{mix}} = -R\\sum n_i\\ln X_i")],
          trap: "Using $\\Delta S = \\frac{q_{\\text{irrev}}}{T}$ instead of $\\frac{q_{\\text{rev}}}{T}$ (always compute $\\Delta S$ along a REVERSIBLE path between the same two states!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Entropy", "Formula"]
        }
      ),
      fc(
        "Gibbs Free Energy & Spontaneity Matrix",
        "Gibbs Free Energy",
        "Write the Gibbs-Helmholtz equation, the 4 spontaneity cases of $(\\Delta H, \\Delta S)$, and the crossover temperature $T_e$.",
        "$\\Delta G = \\Delta H - T\\Delta S$ (constant $T, P$: $\\Delta G < 0$ spontaneous, $\\Delta G = 0$ equilibrium, $\\Delta G > 0$ non-spontaneous). 1) $\\Delta H < 0, \\Delta S > 0$: spontaneous at ALL $T$. 2) $\\Delta H > 0, \\Delta S < 0$: non-spontaneous at ALL $T$. 3) $\\Delta H < 0, \\Delta S < 0$: spontaneous at **LOW $T$** ($T < \\frac{\\Delta H}{\\Delta S}$). 4) $\\Delta H > 0, \\Delta S > 0$: spontaneous at **HIGH $T$** ($T > \\frac{\\Delta H}{\\Delta S}$).",
        [
          "Unit watch: $\\Delta H$ is usually given in **kJ/mol** while $\\Delta S$ is in **J/(mol$\\cdot$K)** — ALWAYS convert both to Joules (or kJ) before computing $T_e = \\frac{\\Delta H}{\\Delta S}$!",
          "Physical meaning of $-\\Delta G$: equals the MAXIMUM useful **non-PV** (e.g. electrical) work extractable at constant $T, P$: $-\\Delta G = w_{\\text{useful,max}} = nFE_{\\text{cell}}$.",
          "Pressure dependence of $G$ for ideal gas at constant $T$: $\\Delta G = nRT\\ln\\left(\\frac{P_2}{P_1}\\right)$."
        ],
        {
          formulas: [f("Gibbs Equation", "\\Delta G = \\Delta H - T\\Delta S"), f("Crossover Temp", "T_e = \\frac{\\Delta H}{\\Delta S}")],
          trap: "Dividing $\\Delta H$ (in kJ) directly by $\\Delta S$ (in J/K) without multiplying $\\Delta H$ by $1000$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Gibbs", "High-Yield"]
        }
      ),
      fc(
        "Gibbs Free Energy & Equilibrium Constant ($K$)",
        "Chemical Thermodynamics",
        "Relate $\\Delta G$, $\\Delta G^\\circ$, reaction quotient $Q$, and equilibrium constant $K$.",
        "$\\Delta G = \\Delta G^\\circ + RT\\ln Q$. At equilibrium, $Q = K$ and $\\Delta G = 0$, giving $\\Delta G^\\circ = -RT\\ln K = -2.303\\,RT\\log_{10} K$ (so $K = e^{-\\Delta G^\\circ/(RT)}$).",
        [
          "CRITICAL DISTINCTION: Spontaneity in a given mixture is decided by **$\\Delta G$** (NOT $\\Delta G^\\circ$!). Even if $\\Delta G^\\circ > 0$ ($K < 1$), a reaction proceeds forward whenever $Q < K$ ($\\Delta G < 0$)!",
          "$\\Delta G^\\circ < 0 \\iff K > 1$; $\\Delta G^\\circ = 0 \\iff K = 1$; $\\Delta G^\\circ > 0 \\iff K < 1$.",
          "Combining $\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ = -RT\\ln K$ gives $\\ln K = -\\frac{\\Delta H^\\circ}{RT} + \\frac{\\Delta S^\\circ}{R}$ (straight line on $\\ln K$ vs $1/T$ with slope $-\\Delta H^\\circ/R$!)."
        ],
        {
          formulas: [f("Reaction Gibbs", "\\Delta G = \\Delta G^\\circ + RT\\ln Q"), f("Equilibrium Link", "\\Delta G^\\circ = -2.303\\,RT\\log_{10} K")],
          trap: "Setting $\\Delta G^\\circ = 0$ at equilibrium — $\\Delta G = 0$ at equilibrium, whereas $\\Delta G^\\circ = -RT\\ln K$ is zero ONLY when $K = 1$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Equilibrium", "Trap"]
        }
      ),
      fc(
        "Joule-Thomson Effect & Inversion Temperature",
        "Real Gas Thermodynamics",
        "State what stays constant in Joule-Thomson throttling, define $\\mu_{JT}$, and explain why $\\text{H}_2$ and $\\text{He}$ warm up at room temperature.",
        "Throttling through a porous plug is strictly **ISENTHALPIC** ($\\Delta H = 0$, irreversible!). Joule-Thomson coefficient $\\mu_{JT} = \\left(\\frac{\\partial T}{\\partial P}\\right)_H$: $\\mu_{JT} > 0 \\Rightarrow$ COOLING on expansion; $\\mu_{JT} < 0 \\Rightarrow$ HEATING; $\\mu_{JT} = 0$ for an ideal gas! Inversion temperature $T_i = \\frac{2a}{Rb} = 2T_B$: gas cools on expansion ONLY when $T < T_i$.",
        [
          "At room temperature ($298\\,\\text{K}$), $\\text{H}_2$ ($T_i \\approx 193\\,\\text{K}$) and $\\text{He}$ ($T_i \\approx 40\\,\\text{K}$) have $T > T_i$ ($\\mu_{JT} < 0$), so they WARM UP on expansion (must be pre-cooled below $T_i$ before liquefaction!).",
          "Most other gases ($\\text{N}_2, \\text{O}_2, \\text{CO}_2$) have $T_i > 298\\,\\text{K}$, so they COOL on expansion at room temperature.",
          "Remember $T_i = \\frac{2a}{Rb} = 2T_B = \\frac{27}{4}T_c = 6.75\\,T_c$."
        ],
        {
          formulas: [f("JT Coefficient", "\\mu_{JT} = \\left(\\frac{\\partial T}{\\partial P}\\right)_H"), f("Inversion Temp", "T_i = \\frac{2a}{Rb} = 2T_B")],
          trap: "Calling Joule-Thomson expansion adiabatic-reversible or isothermal — it is strictly **ISOENTHALPIC** ($\\Delta H = 0$ and irreversible)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Real Gases", "Formula"]
        }
      )
    ],
    notes: [
      note(
        "First Law (IUPAC), Work & Enthalpy",
        [
          "Extensive properties depend on mass ($V, U, H, S, G, C$); intensive properties do not ($T, P, d, C_m, E^\\circ, \\text{pH}$); Extensive/Extensive = Intensive.",
          "IUPAC First Law: $\\Delta U = q + w$ with $w = -\\int P_{\\text{ext}}\\,dV$ (expansion $w < 0$, compression $w > 0$); $1\\,\\text{L}\\cdot\\text{atm} = 101.3\\,\\text{J}$, $1\\,\\text{L}\\cdot\\text{bar} = 100\\,\\text{J}$.",
          "Reversible isothermal ideal gas: $w_{\\text{rev}} = -2.303\\,nRT\\log(V_2/V_1)$; irreversible adiabatic uses $nC_V(T_2 - T_1) = -P_{\\text{ext}}(V_2 - V_1)$ (never $TV^{\\gamma-1} = \\text{const}$!).",
          "Enthalpy link: $\\Delta H = \\Delta U + \\Delta n_g RT$ (count GASES only!); Kirchhoff's law: $\\Delta H_{T_2} - \\Delta H_{T_1} = \\Delta C_P(T_2 - T_1)$."
        ],
        {
          highYield: true,
          values: [v("Chem Work Sign", "-P_ext delta V (negative on expansion)"), v("Bomb Calorimeter", "Measures q_V = delta U")],
          formulas: [f("First Law", "\\Delta U = q + w"), f("Enthalpy", "\\Delta H = \\Delta U + \\Delta n_g RT")]
        }
      ),
      note(
        "Thermochemistry: Formation, Neutralization & Bond Enthalpy",
        [
          "Zero $\\Delta_f H^\\circ$ references: $\\text{C(graphite)}$, $\\text{S(rhombic)}$, $\\text{P(white)}$, $\\text{Br}_2(l)$, $\\text{I}_2(s)$.",
          "From formation: $\\Delta_r H^\\circ = \\sum \\Delta_f H^\\circ_P - \\sum \\Delta_f H^\\circ_R$; from combustion OR bond enthalpies (gases only!): $\\sum R - \\sum P$!",
          "Strong acid + Strong base neutralization $= -57.1\\,\\text{kJ/mol}$ ($-13.7\\,\\text{kcal/mol}$); weak acid/base releases less ($-57.1 + \\Delta H_{\\text{ion}}$), EXCEPT **$\\text{HF} + \\text{NaOH} \\approx -68.6\\,\\text{kJ/mol}$** (high $\\text{F}^-$ hydration!).",
          "Hess's law allows algebraic addition of reactions and powers the Born-Haber cycle."
        ],
        {
          highYield: true,
          values: [v("SA + SB Neutralization", "-57.1 kJ/mol (-13.7 kcal/mol)"), v("HF Neutralization", "-68.6 kJ/mol (Exception!)")],
          formulas: [f("Bond Enthalpy", "\\Delta_r H = \\sum BE_R - \\sum BE_P"), f("Formation", "\\Delta_r H^\\circ = \\sum \\Delta_f H^\\circ_P - \\sum \\Delta_f H^\\circ_R")]
        }
      ),
      note(
        "Entropy, Gibbs Energy & Equilibrium",
        [
          "Phase change $\\Delta S = \\Delta H / T$; Trouton's rule $\\Delta S_{\\text{vap}} \\approx 88\\,\\text{J/(mol}\\cdot\\text{K)}$; ideal gas $\\Delta S = nC_V\\ln(T_2/T_1) + nR\\ln(V_2/V_1)$; mixing $\\Delta S_{\\text{mix}} = -R\\sum n_i\\ln X_i > 0$.",
          "Gibbs equation: $\\Delta G = \\Delta H - T\\Delta S$ (watch kJ vs J!). Spontaneity: $(-H, +S)$ always; $(+H, -S)$ never; $(-H, -S)$ low $T$; $(+H, +S)$ high $T$ (crossover $T_e = \\Delta H / \\Delta S$).",
          "$\\Delta G = \\Delta G^\\circ + RT\\ln Q$; at equilibrium $\\Delta G = 0 \\implies \\Delta G^\\circ = -2.303\\,RT\\log_{10} K$; max useful non-PV work $= -\\Delta G$.",
          "Joule-Thomson throttling is isenthalpic ($\\Delta H = 0$); cools iff $T < T_i = \\frac{2a}{Rb}$ ($\\text{H}_2, \\text{He}$ warm at $298\\,\\text{K}$!)."
        ],
        {
          highYield: true,
          values: [v("At Equilibrium", "delta G = 0 (NOT delta G deg = 0!)"), v("H2 & He at 298 K", "Warm on JT expansion (T > T_i)")],
          formulas: [f("Gibbs-Equilibrium", "\\Delta G^\\circ = -2.303\\,RT\\log_{10} K"), f("Inversion Temp", "T_i = \\frac{2a}{Rb}")]
        }
      )
    ],
    mindMap: [
      branch("First Law & Work", "IUPAC signs, processes & enthalpy", [
        ["IUPAC 1st Law", "dU = q + w; w = -P_ext dV (neg on expansion)", "\\Delta U = q + w", true],
        ["Rev vs Irrev", "Expansion |w_rev| > |w_irrev|; irrev ad != PV^gamma", "w_{\\text{rev}} = -2.303 nRT\\log\\frac{V_2}{V_1}", true],
        ["Enthalpy & Kirchhoff", "dH = dU + dn_g RT (gases only!)", "\\Delta H = \\Delta U + \\Delta n_g RT", true]
      ]),
      branch("Thermochemistry", "Formation, neutralization & bond enthalpy", [
        ["Reference States", "C(graphite), S(rhombic), P(white) = 0", "\\Delta_r H^\\circ = \\sum \\Delta_f H^\\circ_P - \\sum \\Delta_f H^\\circ_R", true],
        ["Neutralization & Bond", "SA+SB -57.1 kJ; HF -68.6 kJ; BE = R - P (gases)", "\\Delta_r H = \\sum BE_R - \\sum BE_P", true]
      ]),
      branch("Entropy, Gibbs & JT", "Spontaneity, K & throttling", [
        ["Entropy", "Phase dH/T; Trouton 88 J/mol K; mixing > 0", "\\Delta S_{\\text{mix}} = -R\\sum n_i\\ln X_i", true],
        ["Gibbs & K", "dG = dH - T dS; dG deg = -RT ln K; JT is dH = 0", "\\Delta G^\\circ = -2.303 RT\\log_{10} K", true]
      ])
    ]
  },

  {
    slug: "equilibrium",
    overview: "Equilibrium constants Kp/Kc/Kx, reaction algebra, vapour density dissociation, van't Hoff & Le Chatelier's principle, acid-base theories, Kw temperature dependence, Ostwald dilution & pH edge cases, salt hydrolysis, buffers, indicators, and Ksp solubility equilibria.",
    flashcards: [
      fc(
        "Equilibrium Constants ($K_p, K_c, K_x$) & Algebra",
        "Chemical Equilibrium",
        "Relate $K_p, K_c, K_x$, and state how $K$ transforms when an equation is reversed, multiplied by $n$, or added.",
        "$K_p = K_c(RT)^{\\Delta n_g}$ and $K_p = K_x P^{\\Delta n_g}$ (omit pure solids and pure liquids from $K$ expressions!). Manipulations: Reverse $\\to 1/K$; Multiply by $n \\to K^n$; Add reactions $\\to K_1 \\times K_2$; Subtract $\\to K_1 / K_2$.",
        [
          "Value of $R$ in $K_p = K_c(RT)^{\\Delta n_g}$: use **$0.0821\\,\\text{L}\\cdot\\text{atm/(mol}\\cdot\\text{K)}$** if $P$ is in atm, or **$0.08314\\,\\text{L}\\cdot\\text{bar/(mol}\\cdot\\text{K)}$** if $P$ is in bar!",
          "Equilibrium constant $K$ depends ONLY on **temperature** (and stoichiometry) — NEVER on initial concentrations, pressure, volume, or catalyst!",
          "Reaction direction: $Q < K \\Rightarrow$ shifts FORWARD; $Q = K \\Rightarrow$ equilibrium; $Q > K \\Rightarrow$ shifts BACKWARD."
        ],
        {
          formulas: [f("Kp-Kc Link", "K_p = K_c(RT)^{\\Delta n_g} = K_x P^{\\Delta n_g}"), f("Algebra", "\\text{Rev}: K^{-1},\\; \\times n: K^n,\\; \\text{Add}: K_1 K_2")],
          trap: "Using $R = 8.314$ instead of $0.0821$ when $K_p$ is in atm and $K_c$ is in mol/L, or including pure solid $\\text{CaCO}_3(s)$ inside $K_p$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Formula"]
        }
      ),
      fc(
        "Degree of Dissociation ($\\alpha$) from Vapour Density",
        "Chemical Equilibrium",
        "Write the exact formula relating degree of dissociation $\\alpha$ to theoretical ($D$) and observed ($d$) vapour densities for $A(g) \\rightleftharpoons nB(g)$.",
        "$\\alpha = \\frac{D - d}{(n - 1)d} = \\frac{M_{\\text{theo}} - M_{\\text{obs}}}{(n - 1)M_{\\text{obs}}}$, where $n$ is total moles of gaseous products formed from $1\\,\\text{mol}$ of reactant.",
        [
          "Check classic cases: $\\text{PCl}_5 \\rightleftharpoons \\text{PCl}_3 + \\text{Cl}_2$ ($n = 2 \\implies \\alpha = \\frac{D - d}{d}$); $\\text{N}_2\\text{O}_4 \\rightleftharpoons 2\\text{NO}_2$ ($n = 2$); $2\\text{NH}_3 \\rightleftharpoons \\text{N}_2 + 3\\text{H}_2$ ($1\\,\\text{mol} \\to 2\\,\\text{mol}$, so $n = 2$, NOT $4$!).",
          "Always normalize the equation to **$1\\,\\text{mol}$ of dissociating reactant** before reading off $n$!",
          "For $\\text{PCl}_5 \\rightleftharpoons \\text{PCl}_3 + \\text{Cl}_2$ at total pressure $P$: $K_p = \\frac{\\alpha^2 P}{1 - \\alpha^2}$; for $\\text{N}_2\\text{O}_4 \\rightleftharpoons 2\\text{NO}_2$: $K_p = \\frac{4\\alpha^2 P}{1 - \\alpha^2}$!"
        ],
        {
          formulas: [f("VD Dissociation", "\\alpha = \\frac{D - d}{(n - 1)d}"), f("PCl5 & N2O4 Kp", "K_{p,\\text{PCl}_5} = \\frac{\\alpha^2 P}{1 - \\alpha^2},\\; K_{p,\\text{N}_2\\text{O}_4} = \\frac{4\\alpha^2 P}{1 - \\alpha^2}")],
          trap: "Plugging $n = 4$ instead of $n = 2$ for $2\\text{NH}_3 \\rightleftharpoons \\text{N}_2 + 3\\text{H}_2$ (must divide by 2 so reactant coefficient is 1: $\\text{NH}_3 \\rightleftharpoons \\frac{1}{2}\\text{N}_2 + \\frac{3}{2}\\text{H}_2 \\implies n = 2$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Dissociation", "PYQ"]
        }
      ),
      fc(
        "van't Hoff Equation & Le Chatelier's Principle",
        "Le Chatelier & Temperature",
        "Write the van't Hoff equation and state the exact effect of $T, P,$ catalyst, and inert gas addition at constant $V$ vs constant $P$.",
        "$\\log_{10}\\frac{K_2}{K_1} = \\frac{\\Delta H^\\circ}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$. Raising $T$ shifts toward the ENDOTHERMIC side ($K$ increases if $\\Delta H > 0$, DECREASES if $\\Delta H < 0$!). Raising $P$ (lowering $V$) shifts toward FEWER gaseous moles. **Inert gas**: at constant **$V$** $\\Rightarrow$ **NO SHIFT**; at constant **$P$** $\\Rightarrow$ volume expands $\\Rightarrow$ shifts toward **MORE gaseous moles**!",
        [
          "Adding a catalyst speeds up forward and reverse rates EQUALLY — reaches equilibrium FASTER with ZERO change in $K$ or equilibrium composition!",
          "Adding more pure SOLID reactant/product (e.g. $\\text{CaCO}_3(s)$) causes ZERO shift in equilibrium!",
          "Physical equilibria: raising $P$ lowers ice melting point ($V_{\\text{water}} < V_{\\text{ice}}$) and raises water boiling point ($V_{\\text{steam}} > V_{\\text{water}}$)."
        ],
        {
          formulas: [f("van't Hoff", "\\log_{10}\\frac{K_2}{K_1} = \\frac{\\Delta H^\\circ}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)")],
          trap: "Thinking inert gas at constant VOLUME shifts equilibrium because total pressure rises — individual partial pressures & molar concentrations remain UNCHANGED!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Le Chatelier", "High-Yield"]
        }
      ),
      fc(
        "Acid-Base Theories & Conjugate Strength",
        "Ionic Equilibrium Basics",
        "Compare Arrhenius, Bronsted-Lowry, and Lewis definitions, and relate $K_a$ and $K_b$ of a conjugate acid-base pair.",
        "Arrhenius: $\\text{H}^+ / \\text{OH}^-$ in water. Bronsted-Lowry: proton ($\\text{H}^+$) donor / acceptor (conjugate pair differs by ONE $\\text{H}^+$). Lewis: electron-pair acceptor (acid: $\\text{BF}_3, \\text{AlCl}_3, \\text{Fe}^{3+}, \\text{CO}_2$) / donor (base: $\\text{NH}_3, \\text{H}_2\\text{O}, \\text{CN}^-$). Conjugate pair link: $K_a \\cdot K_b = K_w$ ($pK_a + pK_b = pK_w = 14$ at $25^\\circ\\text{C}$).",
        [
          "Stronger acid $\\implies$ WEAKER conjugate base (e.g. $\\text{HCl}$ strong $\\Rightarrow \\text{Cl}^-$ ultra-weak base; $\\text{CH}_4$ ultra-weak acid $\\Rightarrow \\text{CH}_3^-$ super-strong base!).",
          "Amphiprotic species can both donate and accept $\\text{H}^+$: $\\text{H}_2\\text{O}, \\text{HCO}_3^-, \\text{HSO}_4^-, \\text{H}_2\\text{PO}_4^-, \\text{HPO}_4^{2-}$.",
          "Note: every Bronsted base is a Lewis base, but NOT every Lewis acid (e.g. $\\text{BF}_3$) is a Bronsted acid!"
        ],
        {
          formulas: [f("Conjugate Link", "K_a \\cdot K_b = K_w,\\quad pK_a + pK_b = 14\\;(25^\\circ\\text{C})")],
          trap: "Writing $K_{a1} \\cdot K_{b1} = K_w$ for $\\text{H}_2\\text{CO}_3$ and $\\text{CO}_3^{2-}$ — they differ by TWO protons! Conjugate pairs are $(\\text{H}_2\\text{CO}_3, \\text{HCO}_3^-)$ and $(\\text{HCO}_3^-, \\text{CO}_3^{2-})$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Acid-Base", "NCERT"]
        }
      ),
      fc(
        "Auto-Ionization of Water & Temperature Effect on pH",
        "pH Scale",
        "How does $K_w$ and the pH of NEUTRAL pure water change when temperature increases above $25^\\circ\\text{C}$?",
        "$\\text{H}_2\\text{O} \\rightleftharpoons \\text{H}^+ + \\text{OH}^-$ is **ENDOTHERMIC** ($\\Delta H = +57.1\\,\\text{kJ/mol}$), so raising $T$ INCREASES $K_w$, lowers $pK_w$, and **LOWERS neutral pH ($\\text{pH} = \\text{pOH} = \\frac{1}{2}pK_w < 7$)** — yet the water remains strictly NEUTRAL ($[\\text{H}^+] = [\\text{OH}^-]$)!",
        [
          "At $25^\\circ\\text{C}$: $K_w = 10^{-14}$, neutral $\\text{pH} = 7.0$, $\\text{pH} + \\text{pOH} = 14$.",
          "At $90^\\circ\\text{C}$: $K_w \\approx 10^{-12}$, so neutral water has $\\text{pH} = 6.0$ (and a solution with $\\text{pH} = 7.0$ at $90^\\circ\\text{C}$ is ALKALINE!).",
          "Water's dissociation constant $K_a(\\text{H}_2\\text{O}) = \\frac{K_w}{55.55} = 1.8\\times 10^{-16}$ ($pK_a = 15.74$) at $25^\\circ\\text{C}$."
        ],
        {
          formulas: [f("Neutral Condition", "[\\text{H}^+] = [\\text{OH}^-] = \\sqrt{K_w},\\quad \\text{pH}_{\\text{neutral}} = \\frac{1}{2}pK_w")],
          trap: "Saying pure water at $80^\\circ\\text{C}$ becomes acidic because its $\\text{pH} < 7$ — neutrality is defined by $[\\text{H}^+] = [\\text{OH}^-]$, NOT $\\text{pH} = 7$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["pH", "Trap"]
        }
      ),
      fc(
        "Ostwald's Dilution Law & Very Dilute Strong Acids",
        "pH Calculations",
        "Write Ostwald's dilution law for weak acids/bases, and state how to find pH of $10^{-8}\\,\\text{M HCl}$.",
        "Weak acid ($c, K_a$): $K_a = \\frac{c\\alpha^2}{1 - \\alpha}$; if $\\alpha < 0.05$ ($K_a / c < 2.5\\times 10^{-3}$), $\\alpha = \\sqrt{\\frac{K_a}{c}}$, $[\\text{H}^+] = \\sqrt{K_a c}$, $\\text{pH} = \\frac{1}{2}(pK_a - \\log c)$. For **$10^{-8}\\,\\text{M HCl}$**, include water's $\\text{H}^+$: $[\\text{H}^+] = \\frac{c + \\sqrt{c^2 + 4K_w}}{2} \\approx 1.05\\times 10^{-7}\\,\\text{M} \\implies \\mathbf{\\text{pH} \\approx 6.98}$ (NEVER $8$!)!",
        [
          "Common dilution check: diluting a weak acid $100\\times$ increases $\\alpha$ by $10\\times$ ($\\alpha \\propto 1/\\sqrt{c}$) and increases pH by only **$+1$ unit** (whereas diluting a strong acid $100\\times$ increases pH by $+2$ units!).",
          "Mixing two weak acids $(c_1, K_{a1})$ and $(c_2, K_{a2})$ with common ion suppression: $[\\text{H}^+] = \\sqrt{K_{a1}c_1 + K_{a2}c_2}$ (provided $\\alpha_1, \\alpha_2 \\ll 1$).",
          "For a weak acid + strong acid mixture ($c_s$): strong acid suppresses weak acid ionization, so $[\\text{H}^+] \\approx c_s$ and $\\alpha_{\\text{weak}} = \\frac{K_a}{c_s}$."
        ],
        {
          formulas: [f("Ostwald Weak Acid", "[\\text{H}^+] = \\sqrt{K_a c},\\quad \\text{pH} = \\frac{1}{2}(pK_a - \\log c)"), f("Very Dilute Strong Acid", "[\\text{H}^+] = \\frac{c + \\sqrt{c^2 + 4K_w}}{2}"), f("Two Weak Acids", "[\\text{H}^+] = \\sqrt{K_{a1}c_1 + K_{a2}c_2}")],
          trap: "Giving $\\text{pH} = 8$ for $10^{-8}\\,\\text{M HCl}$ (an acid in water can NEVER have $\\text{pH} > 7$ at $25^\\circ\\text{C}$!) or ignoring the quadratic when $K_a / c$ is not tiny!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["pH", "High-Yield"]
        }
      ),
      fc(
        "Polyprotic Acids & Amphiprotic Salt pH",
        "Polyprotic Acids",
        "How do you calculate $[\\text{H}^+]$ and secondary anion concentration $[\\text{A}^{2-}]$ for a weak diprotic acid $\\text{H}_2\\text{A}$, and the pH of an amphiprotic salt like $\\text{NaHCO}_3$?",
        "For weak diprotic acid ($K_{a1} \\gg K_{a2}$, e.g. $\\text{H}_2\\text{S}, \\text{H}_2\\text{CO}_3$): $[\\text{H}^+] \\approx [\\text{HA}^-] \\approx \\sqrt{K_{a1}c}$, and remarkably **$[\\text{A}^{2-}] \\approx K_{a2}$** (independent of $c$!). For an amphiprotic salt ($\\text{NaHA}$, e.g. $\\text{NaHCO}_3, \\text{NaH}_2\\text{PO}_4$): $\\mathbf{\\text{pH} = \\frac{pK_{a1} + pK_{a2}}{2}}$ (independent of $c$!).",
        [
          "Check $\\text{Na}_2\\text{HPO}_4$: its bracketing dissociations are $K_{a2}$ and $K_{a3}$, so $\\text{pH} = \\frac{pK_{a2} + pK_{a3}}{2}$!",
          "In $\\text{H}_2\\text{S}$ saturated water ($0.1\\,\\text{M}$), adding strong acid $\\text{HCl}$ suppresses $[\\text{S}^{2-}]$ sharply via $[\\text{S}^{2-}] = \\frac{K_{a1}K_{a2}[\\text{H}_2\\text{S}]}{[\\text{H}^+]^2}$ (principle of Group II vs Group IV qualitative cation separation!).",
          "Why $K_{a1} > K_{a2} > K_{a3}$: removing a positive $\\text{H}^+$ from an already negatively charged anion is electrostatically much harder!"
        ],
        {
          formulas: [f("Diprotic Anion", "[\\text{A}^{2-}] \\approx K_{a2}"), f("Amphiprotic Salt pH", "\\text{pH}(\\text{NaHA}) = \\frac{pK_{a1} + pK_{a2}}{2}")],
          trap: "Using $pK_{a1}$ and $pK_{a2}$ for $\\text{Na}_2\\text{HPO}_4$ instead of $pK_{a2}$ and $pK_{a3}$ (always pick the two $pK_a$'s on EITHER side of the amphiprotic ion!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Polyprotic", "Shortcut"]
        }
      ),
      fc(
        "Salt Hydrolysis: All 4 Salt Types",
        "Salt Hydrolysis",
        "State $K_h$, degree of hydrolysis $h$, and exact pH formula for all 4 types of salts ($25^\\circ\\text{C}$).",
        "1) **SA + SB** ($\\text{NaCl}$): no hydrolysis, $\\text{pH} = 7$. 2) **WA + SB** ($\\text{CH}_3\\text{COONa}$, anionic, basic): $K_h = \\frac{K_w}{K_a}$, $h = \\sqrt{\\frac{K_w}{K_a c}}$, $\\text{pH} = 7 + \\frac{1}{2}(pK_a + \\log c)$. 3) **SA + WB** ($\\text{NH}_4\\text{Cl}$, cationic, acidic): $K_h = \\frac{K_w}{K_b}$, $h = \\sqrt{\\frac{K_w}{K_b c}}$, $\\text{pH} = 7 - \\frac{1}{2}(pK_b + \\log c)$. 4) **WA + WB** ($\\text{CH}_3\\text{COONH}_4$): $K_h = \\frac{K_w}{K_a K_b}$, $h = \\sqrt{K_h}$ (independent of $c$!), $\\text{pH} = 7 + \\frac{1}{2}(pK_a - pK_b)$ (INDEPENDENT of $c$!).",
        [
          "Memory check for signs: WA+SB is BASIC $\\Rightarrow$ PLUS sign ($7 + \\dots$); SA+WB is ACIDIC $\\Rightarrow$ MINUS sign ($7 - \\dots$); WA+WB depends ONLY on $pK_a - pK_b$ (neutral if $K_a = K_b$, e.g. $\\text{CH}_3\\text{COONH}_4$ has $\\text{pH} \\approx 7$!).",
          "Remember $c$ in hydrolysis formulas is the molar concentration of the HYDROLYZING ION (e.g. for $0.1\\,\\text{M (NH}_4)_2\\text{SO}_4$, $[\\text{NH}_4^+] = 0.2\\,\\text{M}$!).",
          "Hydrolysis is the exact reverse of neutralization, so $h$ increases on heating (endothermic!) and increases on dilution (except WA+WB where $h$ is dilution-independent!)."
        ],
        {
          formulas: [f("WA + SB", "\\text{pH} = 7 + \\frac{1}{2}(pK_a + \\log c)"), f("SA + WB", "\\text{pH} = 7 - \\frac{1}{2}(pK_b + \\log c)"), f("WA + WB", "\\text{pH} = 7 + \\frac{1}{2}(pK_a - pK_b)")],
          trap: "Using salt molarity instead of the actual hydrolyzing ion molarity (missing factor $2$ in $\\text{Ba(OAc)}_2$ or $(\\text{NH}_4)_2\\text{SO}_4$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Hydrolysis", "High-Yield"]
        }
      ),
      fc(
        "Buffer Solutions & Henderson-Hasselbalch Equation",
        "Buffer Solutions",
        "Write Henderson-Hasselbalch equations for acidic and basic buffers, effective buffer range, and maximum buffer capacity condition.",
        "Acidic buffer (WA + its salt with SB): $\\text{pH} = pK_a + \\log_{10}\\frac{[\\text{Conjugate Base / Salt}]}{[\\text{Acid}]}$. Basic buffer (WB + its salt with SA): $\\text{pOH} = pK_b + \\log_{10}\\frac{[\\text{Conjugate Acid / Salt}]}{[\\text{Base}]}$. Effective range: $pK_a \\pm 1$ (ratio $1/10$ to $10$). **Maximum buffer capacity** occurs when $[\\text{Salt}] = [\\text{Acid}]$ ($\\text{pH} = pK_a$)!",
        [
          "Watch how buffers are formed IN SITU (classic JEE setup!): mixing EXCESS weak acid ($n_a$) with LIMITING strong base ($n_b < n_a$) leaves $(n_a - n_b)$ moles of weak acid and creates $n_b$ moles of conjugate salt $\\implies \\text{pH} = pK_a + \\log\\frac{n_b}{n_a - n_b}$!",
          "Diluting an ideal buffer with water does NOT change its pH (volumes cancel in $[\\text{Salt}]/[\\text{Acid}]$), though it lowers buffer capacity!",
          "Buffer capacity $\\beta = \\frac{dn_{\\text{acid/base}}}{d(\\text{pH})} = 2.303\\frac{ab}{a + b}$ (maximized at $a = b$ for fixed total $a + b$)."
        ],
        {
          formulas: [f("Acidic Buffer", "\\text{pH} = pK_a + \\log_{10}\\frac{[\\text{Salt}]}{[\\text{Acid}]}"), f("Basic Buffer", "\\text{pOH} = pK_b + \\log_{10}\\frac{[\\text{Salt}]}{[\\text{Base}]}")],
          trap: "Using $V$ concentrations blindly without first neutralizing strong base against excess weak acid (always do a limiting-reagent mole table FIRST!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Buffers", "High-Yield"]
        }
      ),
      fc(
        "Acid-Base Titrations & Indicator Selection",
        "Indicators & Titrations",
        "Write the indicator color-change range and select the right indicator for all 4 titration types.",
        "Indicator ($\\text{HIn}$): $\\text{pH} = pK_{\\text{In}} + \\log\\frac{[\\text{In}^-]}{[\\text{HIn}]}$, visible transition range $pK_{\\text{In}} \\pm 1$. **Methyl orange** ($3.1$–$4.4$, red $\\to$ yellow); **Phenolphthalein** ($8.3$–$10.0$, colorless $\\to$ pink). 1) SA vs SB: BOTH work. 2) WA vs SB (basic eq. pt. $> 7$): **Phenolphthalein ONLY**. 3) SA vs WB (acidic eq. pt. $< 7$): **Methyl orange ONLY**. 4) WA vs WB: NO sharp pH jump — NEITHER works!",
        [
          "At the HALF-EQUIVALENCE point of titrating a weak acid with strong base: $[\\text{Acid}] = [\\text{Salt}] \\implies \\mathbf{\\text{pH} = pK_a}$!",
          "At the EQUIVALENCE point of WA + SB: solution is pure salt (WA+SB), so use salt hydrolysis $\\text{pH} = 7 + \\frac{1}{2}(pK_a + \\log c_{\\text{salt}})$!",
          "Indicator must sit INSIDE the steep vertical pH jump around the equivalence point."
        ],
        {
          formulas: [f("Indicator Range", "\\text{pH} = pK_{\\text{In}} \\pm 1"), f("Half-Equivalence", "\\text{pH}_{1/2} = pK_a")],
          trap: "Using phenolphthalein for $\\text{HCl} + \\text{NH}_4\\text{OH}$ (equivalence pH $\\sim 5.2$ is far below phenolphthalein's $8.3$–$10$ range!) or methyl orange for $\\text{CH}_3\\text{COOH} + \\text{NaOH}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Indicators", "PYQ"]
        }
      ),
      fc(
        "Solubility Product ($K_{sp}$), Precipitation & Common Ion",
        "Solubility Equilibria",
        "Write the general $K_{sp}$ vs molar solubility $s$ formula for $A_x B_y$, precipitation criterion, and common-ion solubility.",
        "For $A_x B_y(s) \\rightleftharpoons x A^{y+} + y B^{x-}$: **$K_{sp} = x^x y^y s^{x + y}$** ($AB: s^2$; $AB_2/A_2B: 4s^3$; $AB_3/A_3B: 27s^4$; $A_2B_3/A_3B_2: 108s^5$!). Precipitation occurs iff ionic product **$Q_{sp} > K_{sp}$** ($Q_{sp} = K_{sp}$ saturated, $Q_{sp} < K_{sp}$ unsaturated).",
        [
          "CRITICAL COMPARISON TRAP: You can compare solubilities directly from $K_{sp}$ ONLY for salts of the **SAME stoichiometry type**! Always solve for $s$ when comparing different types (e.g. $\\text{AgCl}$ $s = \\sqrt{K_{sp}}$ vs $\\text{Ag}_2\\text{CrO}_4$ $s = (K_{sp}/4)^{1/3}$!).",
          "Common ion effect: adding $c\\,\\text{M}$ of $\\text{NaCl}$ to $\\text{AgCl}$ suppresses solubility to $s' \\approx \\frac{K_{sp}}{c} \\ll \\sqrt{K_{sp}}$ ($K_{sp}$ itself stays UNCHANGED at constant $T$!).",
          "Wait: when mixing two equal volumes of solutions to check precipitation, ALWAYS HALVE both initial concentrations before computing $Q_{sp}$!"
        ],
        {
          formulas: [f("General Ksp", "K_{sp} = x^x y^y s^{x+y}"), f("Common Ion (AB)", "s' \\approx \\frac{K_{sp}}{c_{\\text{common}}}")],
          trap: "Comparing $K_{sp}$ values directly between an $AB$ salt and an $A_2B$ salt without computing molar solubility $s$, or forgetting to dilute concentrations when mixing two solutions!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ksp", "High-Yield"]
        }
      ),
      fc(
        "Simultaneous Solubility & Complex/Acid Effect on $K_{sp}$",
        "Advanced Ksp",
        "How do you compute simultaneous solubility of two sparingly soluble salts sharing a common ion (e.g. $\\text{AgCl}$ & $\\text{AgBr}$), and how do pH / ligands affect solubility?",
        "For $AB$ ($K_{sp1}$, solubility $s_1$) and $AC$ ($K_{sp2}$, solubility $s_2$) sharing $A^+$: $[A^+] = s_1 + s_2$, $K_{sp1} = s_1(s_1 + s_2)$, $K_{sp2} = s_2(s_1 + s_2) \\implies$ adding gives $s_1 + s_2 = \\sqrt{K_{sp1} + K_{sp2}}$ and $\\frac{s_1}{s_2} = \\frac{K_{sp1}}{K_{sp2}}$!",
        [
          "Therefore $s_1 = \\frac{K_{sp1}}{\\sqrt{K_{sp1} + K_{sp2}}}$ and $s_2 = \\frac{K_{sp2}}{\\sqrt{K_{sp1} + K_{sp2}}}$ (exact, no approximations needed!).",
          "Acid effect: salts of WEAK acids (like $\\text{CaCO}_3, \\text{CaC}_2\\text{O}_4, \\text{Ag}_2\\text{S}, \\text{CH}_3\\text{COOAg}$) become MUCH MORE soluble in acidic medium ($\\text{H}^+$ consumes the anion!); salts of STRONG acids ($\\text{AgCl}, \\text{BaSO}_4$) are unaffected by pH!",
          "Complex formation (e.g. $\\text{AgCl}$ in aqueous $\\text{NH}_3$ forming $[\\text{Ag(NH}_3)_2]^+$) consumes $\\text{Ag}^+$ and DRAMATICALLY increases solubility ($K_{\\text{net}} = K_{sp} \\cdot K_f$)."
        ],
        {
          formulas: [f("Simultaneous AB + AC", "s_1 = \\frac{K_{sp1}}{\\sqrt{K_{sp1} + K_{sp2}}},\\quad \\frac{s_1}{s_2} = \\frac{K_{sp1}}{K_{sp2}}")],
          trap: "Assuming acidic medium increases the solubility of $\\text{AgCl}$ — $\\text{Cl}^-$ is the conjugate base of strong $\\text{HCl}$, so $\\text{H}^+$ does NOT pull $\\text{Cl}^-$ out of solution!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ksp", "JEE Adv"]
        }
      )
    ],
    notes: [
      note(
        "Chemical Equilibrium, Dissociation & Le Chatelier",
        [
          "$K_p = K_c(RT)^{\\Delta n_g} = K_x P^{\\Delta n_g}$ ($R = 0.0821\\,\\text{L}\\cdot\\text{atm/(mol}\\cdot\\text{K)}$); omit pure solids/liquids; $K$ depends ONLY on $T$.",
          "Equation algebra: reverse $\\to K^{-1}$; $\\times n \\to K^n$; add $\\to K_1 K_2$.",
          "Vapour density dissociation (normalized to $1\\,\\text{mol}$ reactant $\\to n\\,\\text{mol}$ gas): $\\alpha = \\frac{D - d}{(n - 1)d}$.",
          "van't Hoff: $\\log\\frac{K_2}{K_1} = \\frac{\\Delta H^\\circ}{2.303 R}(\\frac{1}{T_1} - \\frac{1}{T_2})$ (heating favors endothermic side).",
          "Inert gas addition: constant $V \\Rightarrow$ NO shift; constant $P \\Rightarrow$ shifts toward MORE gaseous moles. Catalyst does NOT shift equilibrium."
        ],
        {
          highYield: true,
          values: [v("Inert Gas (Const V / Const P)", "No shift / Shifts to more gas moles"), v("Catalyst Effect on K", "None (only faster rate)")],
          formulas: [f("Kp-Kc", "K_p = K_c(RT)^{\\Delta n_g}"), f("VD Dissociation", "\\alpha = \\frac{D - d}{(n - 1)d}")]
        }
      ),
      note(
        "Acids, Bases, Water Kw & pH Formulas",
        [
          "Conjugate pair (differs by $1\\,\\text{H}^+$): $K_a \\cdot K_b = K_w$; $K_w$ rises with $T$, so hot neutral water has $\\text{pH} = \\frac{1}{2}pK_w < 7$ (still neutral!).",
          "Weak acid (Ostwald): $\\alpha = \\sqrt{K_a/c}$, $[\\text{H}^+] = \\sqrt{K_a c}$, $\\text{pH} = \\frac{1}{2}(pK_a - \\log c)$; two weak acids $[\\text{H}^+] = \\sqrt{K_{a1}c_1 + K_{a2}c_2}$.",
          "Very dilute strong acid ($10^{-8}\\,\\text{M HCl}$): include water's $\\text{H}^+$ via $[\\text{H}^+] = \\frac{c + \\sqrt{c^2 + 4K_w}}{2} \\implies \\text{pH} \\approx 6.98$.",
          "Weak diprotic acid ($\\text{H}_2\\text{A}$): $[\\text{A}^{2-}] \\approx K_{a2}$; amphiprotic salt ($\\text{NaHA}$): $\\text{pH} = \\frac{pK_{a1} + pK_{a2}}{2}$."
        ],
        {
          highYield: true,
          values: [v("10^-8 M HCl pH", "~6.98 (NEVER 8!)"), v("NaHCO3 pH", "(pKa1 + pKa2) / 2")],
          formulas: [f("Weak Acid pH", "\\text{pH} = \\frac{1}{2}(pK_a - \\log c)"), f("Diprotic Salt", "\\text{pH}(\\text{NaHA}) = \\frac{pK_{a1} + pK_{a2}}{2}")]
        }
      ),
      note(
        "Salt Hydrolysis, Buffers & Indicators",
        [
          "Hydrolysis pH ($25^\\circ\\text{C}$): SA+SB $= 7$; WA+SB $= 7 + \\frac{1}{2}(pK_a + \\log c)$; SA+WB $= 7 - \\frac{1}{2}(pK_b + \\log c)$; WA+WB $= 7 + \\frac{1}{2}(pK_a - pK_b)$ (independent of $c$!).",
          "Henderson-Hasselbalch: acidic buffer $\\text{pH} = pK_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}$; basic buffer $\\text{pOH} = pK_b + \\log\\frac{[\\text{Salt}]}{[\\text{Base}]}$.",
          "Buffer range $= pK_a \\pm 1$; maximum buffer capacity at $[\\text{Salt}] = [\\text{Acid}]$ ($\\text{pH} = pK_a$); dilution leaves ideal buffer pH unchanged.",
          "Indicators: Phenolphthalein ($8.3$–$10$, use for WA+SB & SA+SB); Methyl orange ($3.1$–$4.4$, use for SA+WB & SA+SB); neither works for WA+WB."
        ],
        {
          highYield: true,
          values: [v("Max Buffer Capacity", "[Salt] = [Acid] => pH = pKa"), v("WA + SB Indicator", "Phenolphthalein ONLY")],
          formulas: [f("Buffer pH", "\\text{pH} = pK_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}"), f("WA+WB Salt", "\\text{pH} = 7 + \\frac{1}{2}(pK_a - pK_b)")]
        }
      ),
      note(
        "Solubility Product (Ksp) & Common Ion",
        [
          "$A_x B_y(s)$: $K_{sp} = x^x y^y s^{x+y}$ ($AB: s^2$, $AB_2: 4s^3$, $AB_3: 27s^4$, $A_2B_3: 108s^5$); precipitates iff $Q_{sp} > K_{sp}$ (halve concentrations on equal-volume mixing!).",
          "Never compare raw $K_{sp}$ across different stoichiometry types — compute $s$ first.",
          "Common ion ($c$): $s' \\approx K_{sp}/c$ (for $AB$); simultaneous $AB + AC$: $s_1 = \\frac{K_{sp1}}{\\sqrt{K_{sp1} + K_{sp2}}}$, $s_1/s_2 = K_{sp1}/K_{sp2}$.",
          "Acid increases solubility of weak-acid salts ($\\text{CaCO}_3, \\text{Ag}_2\\text{S}$) but NOT strong-acid salts ($\\text{AgCl}$); complexation ($\\text{NH}_3 + \\text{AgCl}$) boosts solubility."
        ],
        {
          highYield: true,
          values: [v("Precipitation Test", "Q_sp > K_sp"), v("A2B3 Formula", "K_sp = 108 s^5")],
          formulas: [f("General Ksp", "K_{sp} = x^x y^y s^{x+y}"), f("Simultaneous", "s_1 = \\frac{K_{sp1}}{\\sqrt{K_{sp1} + K_{sp2}}}")]
        }
      )
    ],
    mindMap: [
      branch("Chemical Equilibrium", "Kp/Kc, dissociation & Le Chatelier", [
        ["Kp, Kc & Algebra", "K_p = K_c(RT)^dn_g; depends ONLY on T", "K_p = K_c(RT)^{\\Delta n_g}", true],
        ["VD & van't Hoff", "alpha = (D-d)/((n-1)d); endo rises with T", "\\alpha = \\frac{D - d}{(n - 1)d}", true],
        ["Inert Gas", "Const V: no shift; Const P: more gas moles", "", true]
      ]),
      branch("Acids, Bases & pH", "Kw, Ostwald & polyprotic", [
        ["Water & Dilute HCl", "Hot neutral pH < 7; 10^-8 M HCl is ~6.98", "\\text{pH}_{\\text{neut}} = \\frac{1}{2}pK_w", true],
        ["Ostwald & Diprotic", "pH = (pKa - log c)/2; NaHA = (pKa1 + pKa2)/2", "\\text{pH} = \\frac{pK_{a1} + pK_{a2}}{2}", true]
      ]),
      branch("Hydrolysis & Buffers", "4 salts, Henderson & indicators", [
        ["Salt Hydrolysis", "WA+SB basic, SA+WB acidic, WA+WB c-independent", "\\text{pH} = 7 + \\frac{1}{2}(pK_a - pK_b)", true],
        ["Buffers & Indicators", "pH = pKa + log(S/A); Phth for WA+SB, MO for SA+WB", "\\text{pH} = pK_a + \\log\\frac{[\\text{Salt}]}{[\\text{Acid}]}", true]
      ]),
      branch("Solubility (Ksp)", "Precipitation, common ion & simultaneous", [
        ["Ksp & Precipitation", "x^x y^y s^(x+y); precipitates if Q_sp > K_sp", "K_{sp} = x^x y^y s^{x+y}", true],
        ["Simultaneous & pH", "s1/s2 = Ksp1/Ksp2; acid dissolves weak-acid salts", "s_1 = \\frac{K_{sp1}}{\\sqrt{K_{sp1}+K_{sp2}}}", true]
      ])
    ]
  },

  {
    slug: "redox-reactions",
    overview: "Oxidation number rules & paradoxical structures, redox classification & disproportionation, balancing in acidic/basic media, n-factor mastery (simple, intramolecular, disproportionation), classic oxidants/reductants, titrations (back, double-indicator, iodometric), and electrochemical series.",
    flashcards: [
      fc(
        "Oxidation Number Rules & Paradoxical Structures",
        "Oxidation Numbers",
        "Give the TRUE oxidation states (from structure, not naive algebra!) of $\\text{CrO}_5$, $\\text{H}_2\\text{SO}_5$, $\\text{H}_2\\text{S}_2\\text{O}_8$, $\\text{Na}_2\\text{S}_4\\text{O}_6$, $\\text{CaOCl}_2$, and $\\text{C}_3\\text{O}_2$.",
        "If algebraic oxidation number exceeds the element's maximum group number, a **peroxo ($-\\text{O}-\\text{O}-$)** bond is present! $\\text{CrO}_5$ (butterfly, 2 peroxo): Cr is **$+6$**. $\\text{H}_2\\text{SO}_5$ (Caro's, 1 peroxo) & $\\text{H}_2\\text{S}_2\\text{O}_8$ (Marshall's, 1 peroxo): S is **$+6$**. $\\text{Na}_2\\text{S}_4\\text{O}_6$: S atoms are **$+5, 0, 0, +5$** (avg $+2.5$). $\\text{CaOCl}_2$: Cl atoms are **$+1$** ($\\text{OCl}^-$) and **$-1$** ($\\text{Cl}^-$). $\\text{C}_3\\text{O}_2$: C atoms are **$+2, 0, +2$**.",
        [
          "Oxygen exceptions: normal oxide ($-2$), peroxide ($-1$: $\\text{H}_2\\text{O}_2, \\text{BaO}_2$), superoxide ($-1/2$: $\\text{KO}_2$), ozonide ($-1/3$: $\\text{KO}_3$), $\\text{OF}_2$ ($+2$), $\\text{O}_2\\text{F}_2$ ($+1$)!",
          "Fluorine is ALWAYS **$-1$** in every compound (never positive!). Hydrogen is $+1$ with non-metals and **$-1$** in metal hydrides ($\\text{NaH}, \\text{CaH}_2, \\text{LiAlH}_4$).",
          "Mixed oxides: $\\text{Fe}_3\\text{O}_4 = \\text{FeO}\\cdot\\text{Fe}_2\\text{O}_3$ ($+2, +3, +3$); $\\text{Pb}_3\\text{O}_4 = 2\\text{PbO}\\cdot\\text{PbO}_2$ ($+2, +2, +4$)."
        ],
        {
          formulas: [f("CrO5 & Peroxo Acids", "\\text{CrO}_5\\;(\\text{Cr}=+6),\\; \\text{H}_2\\text{SO}_5\\;(\\text{S}=+6),\\; \\text{H}_2\\text{S}_2\\text{O}_8\\;(\\text{S}=+6)")],
          trap: "Giving Cr $= +10$ in $\\text{CrO}_5$ or S $= +8$ in $\\text{H}_2\\text{SO}_5$ — oxidation state can NEVER exceed group valence electrons ($+6$ for Cr & S)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Oxidation Number", "High-Yield"]
        }
      ),
      fc(
        "Disproportionation & Comproportionation Rules",
        "Types of Redox",
        "When can a species undergo disproportionation, and which famous species CANNOT disproportionate?",
        "Disproportionation: the SAME element is simultaneously oxidized AND reduced — requires an **intermediate oxidation state** (at least 3 accessible states!). Examples: $\\text{Cl}_2 + 2\\text{OH}^- \\to \\text{Cl}^- + \\text{ClO}^- + \\text{H}_2\\text{O}$; $\\text{P}_4 + \\text{OH}^- \\to \\text{PH}_3 + \\text{H}_2\\text{PO}_2^-$; $2\\text{H}_2\\text{O}_2 \\to 2\\text{H}_2\\text{O} + \\text{O}_2$. **NEVER disproportionate**: $\\text{F}_2$ (most EN, can only drop $0 \\to -1$!), $\\text{ClO}_4^-$ (max $+7$), $\\text{MnO}_4^-$ (max $+7$), $\\text{Cl}^-$ (min $-1$).",
        [
          "Comproportionation is the exact reverse: two different states of the same element merge into an intermediate state (e.g. $\\text{IO}_3^- + 5\\text{I}^- + 6\\text{H}^+ \\to 3\\text{I}_2 + 3\\text{H}_2\\text{O}$; $\\text{H}_2\\text{S} + \\text{SO}_2 \\to \\text{S} + \\text{H}_2\\text{O}$).",
          "Check $\\text{ClO}_3^-$ ($+5$): CAN disproportionate ($\\to \\text{ClO}_4^- (+7) + \\text{Cl}^- (-1)$); $\\text{ClO}_4^-$ ($+7$) CANNOT!",
          "Watch non-redox decomposition trap: $\\text{CaCO}_3 \\xrightarrow{\\Delta} \\text{CaO} + \\text{CO}_2$ and $\\text{Cr}_2\\text{O}_7^{2-} \\rightleftharpoons \\text{CrO}_4^{2-}$ are NOT redox reactions (no change in any oxidation number!)."
        ],
        {
          formulas: [f("Halogen Alkaline Disp", "3\\text{X}_2 + 6\\text{OH}^- \\xrightarrow{\\text{hot}} 5\\text{X}^- + \\text{XO}_3^- + 3\\text{H}_2\\text{O}")],
          trap: "Assuming $\\text{F}_2$ disproportionates in alkali like $\\text{Cl}_2, \\text{Br}_2, \\text{I}_2$ — $\\text{F}_2$ NEVER shows a positive oxidation state ($2\\text{F}_2 + 2\\text{OH}^- \\to 2\\text{F}^- + \\text{OF}_2 + \\text{H}_2\\text{O}$, NOT disproportionation of F!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Disproportionation", "Trap"]
        }
      ),
      fc(
        "Balancing Redox Equations (Acidic vs Basic Medium)",
        "Balancing Redox",
        "State the exact 5-step half-reaction (ion-electron) balancing algorithm for both acidic and basic media.",
        "1) Split into oxidation & reduction half-reactions. 2) Balance all atoms EXCEPT O and H. 3) Balance O by adding $\\text{H}_2\\text{O}$. 4) Balance H by adding $\\text{H}^+$ (**if BASIC medium**, add the SAME number of $\\text{OH}^-$ to BOTH sides and combine $\\text{H}^+ + \\text{OH}^- \\to \\text{H}_2\\text{O}$!). 5) Balance charge with $e^-$, equalize $e^-$ between halves, and add!",
        [
          "Fastest check for JEE balancing MCQs: verify (1) atom balance of key elements AND (2) TOTAL NET CHARGE on LHS equals TOTAL NET CHARGE on RHS!",
          "In basic medium, NEVER leave free $\\text{H}^+$ in the final balanced equation; in acidic medium, NEVER leave free $\\text{OH}^-$!",
          "Classic balanced stoichiometric ratios to recognize fast: $2\\text{MnO}_4^- + 5\\text{C}_2\\text{O}_4^{2-} + 16\\text{H}^+$; $\\text{Cr}_2\\text{O}_7^{2-} + 6\\text{Fe}^{2+} + 14\\text{H}^+$; $2\\text{MnO}_4^- + 5\\text{H}_2\\text{O}_2 + 6\\text{H}^+$."
        ],
        {
          formulas: [f("Basic H-Balance Trick", "\\text{Add } \\text{H}^+ \\text{ then add equal } \\text{OH}^- \\text{ to both sides}")],
          trap: "Leaving $\\text{H}^+$ in a basic-medium balanced equation or forgetting to multiply the $\\text{H}^+$ count by 2 when scaling a half-reaction!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Balancing", "Method"]
        }
      ),
      fc(
        "$n$-Factor of $\\text{KMnO}_4$, $\\text{K}_2\\text{Cr}_2\\text{O}_7$ & Classic Reagents",
        "Equivalent Concept",
        "List the exact $n$-factors of $\\text{KMnO}_4$ in all 3 media, $\\text{K}_2\\text{Cr}_2\\text{O}_7$, $\\text{C}_2\\text{O}_4^{2-}$, $\\text{FeC}_2\\text{O}_4$, $\\text{H}_2\\text{O}_2$, and $\\text{Na}_2\\text{S}_2\\text{O}_3$.",
        "$\\text{KMnO}_4$: **Acidic** ($\\to \\text{Mn}^{2+}$) **$n_f = 5$**; **Neutral / faintly alkaline** ($\\to \\text{MnO}_2$) **$n_f = 3$**; **Strongly alkaline** ($\\to \\text{MnO}_4^{2-}$) **$n_f = 1$**! $\\text{K}_2\\text{Cr}_2\\text{O}_7$ (acidic $\\to 2\\text{Cr}^{3+}$): **$n_f = 6$**. $\\text{C}_2\\text{O}_4^{2-} \\to 2\\text{CO}_2$: $n_f = 2$. $\\text{H}_2\\text{O}_2$: $n_f = 2$. **$\\text{FeC}_2\\text{O}_4$** ($\\to \\text{Fe}^{3+} + 2\\text{CO}_2$): **$n_f = 1 + 2 = 3$**!",
        [
          "Thiosulfate ($\\text{Na}_2\\text{S}_2\\text{O}_3$): with $\\text{I}_2$ ($\\to \\text{S}_4\\text{O}_6^{2-}$, $+2 \\to +2.5$): **$n_f = 2\\times 0.5 = 1$**! With strong oxidants like $\\text{Cl}_2$ ($\\to \\text{SO}_4^{2-}$, $+2 \\to +6$): **$n_f = 2\\times 4 = 8$**!",
          "Double oxidation examples: $\\text{FeS}_2 \\to \\text{Fe}_2\\text{O}_3 + \\text{SO}_2$ ($\\text{Fe}: +2\\to+3$ is $1$; $2\\text{S}: -1\\to+4$ is $10$ $\\implies \\mathbf{n_f = 11}$!); $\\text{As}_2\\text{S}_3 \\to \\text{AsO}_4^{3-} + \\text{SO}_4^{2-}$ ($2\\times 2 + 3\\times 8 = \\mathbf{28}$!); $\\text{Cu}_2\\text{S} \\to \\text{Cu}^{2+} + \\text{SO}_2$ ($2\\times 1 + 6 = \\mathbf{8}$!).",
          "Equivalent weight $E = \\frac{M}{n_f}$; remember $E$ is NOT a fixed property of a substance — it changes with the reaction!"
        ],
        {
          formulas: [f("KMnO4 n-factors", "\\text{Acid}: 5,\\quad \\text{Neutral}: 3,\\quad \\text{Strong Base}: 1"), f("Equivalent Weight", "E = \\frac{M}{n_f}")],
          trap: "Using $n_f = 2$ for $\\text{FeC}_2\\text{O}_4$ (forgets $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$, total $n_f = 3$!) or $n_f = 3$ for $\\text{K}_2\\text{Cr}_2\\text{O}_7$ (has TWO Cr atoms $\\implies 2\\times 3 = 6$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["n-Factor", "High-Yield"]
        }
      ),
      fc(
        "$n$-Factor in Disproportionation & Non-Redox Salts",
        "Equivalent Concept",
        "Write the exact $n$-factor formula for a disproportionating species, plus oxoacids of phosphorus ($\\text{H}_3\\text{PO}_4, \\text{H}_3\\text{PO}_3, \\text{H}_3\\text{PO}_2$).",
        "Disproportionation (where $n_1$ is oxidation $e^-$ change and $n_2$ is reduction $e^-$ change per mole): **$\\frac{1}{n_f} = \\frac{1}{n_1} + \\frac{1}{n_2} \\implies n_f = \\frac{n_1 n_2}{n_1 + n_2}$**! Basicity ($n_f$ in complete neutralization) of phosphorus oxoacids: $\\text{H}_3\\text{PO}_4 = 3$, $\\text{H}_3\\text{PO}_3 = 2$ (1 $\\text{P-H}$ bond!), $\\text{H}_3\\text{PO}_2 = 1$ (2 $\\text{P-H}$ bonds!).",
        [
          "Check $\\text{Cl}_2$ disproportionating to $\\text{Cl}^-$ ($n_2 = 2$) and $\\text{ClO}_3^-$ ($n_1 = 10$): $n_f = \\frac{10\\times 2}{10 + 2} = \\frac{20}{12} = \\frac{5}{3}$!",
          "Check $\\text{P}_4$ disproportionating to $\\text{PH}_3$ ($n_2 = 12$) and $\\text{H}_2\\text{PO}_2^-$ ($n_1 = 4$): $n_f = \\frac{12\\times 4}{12 + 4} = 3$!",
          "Check $\\text{H}_2\\text{O}_2 \\to \\text{H}_2\\text{O} + \\frac{1}{2}\\text{O}_2$: $n_1 = 2, n_2 = 2 \\implies n_f = \\frac{2\\times 2}{2 + 2} = 1$ (in disproportionation, $n_f = 1$, whereas with $\\text{KMnO}_4$, $n_f = 2$!)."
        ],
        {
          formulas: [f("Disproportionation n-Factor", "n_f = \\frac{n_1 n_2}{n_1 + n_2}"), f("P-Acid Basicities", "\\text{H}_3\\text{PO}_4: 3,\\; \\text{H}_3\\text{PO}_3: 2,\\; \\text{H}_3\\text{PO}_2: 1")],
          trap: "Using $n_f = 3$ for $\\text{H}_3\\text{PO}_3$ or $\\text{H}_3\\text{PO}_2$ (only H atoms attached to O are ionizable — P–H bonds are NOT acidic!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["n-Factor", "PYQ"]
        }
      ),
      fc(
        "Law of Equivalence & Back Titration",
        "Redox Titrations",
        "State the Law of Equivalence and the exact milliequivalent equation for Back Titration.",
        "In ANY chemical reaction (without needing to balance!): $\\text{Eq}(\\text{Reactant 1}) = \\text{Eq}(\\text{Reactant 2}) = \\text{Eq}(\\text{Product})$, where $\\text{mEq} = N \\cdot V_{\\text{mL}} = M \\cdot n_f \\cdot V_{\\text{mL}} = \\frac{w}{E}\\times 1000$. Back titration (excess reagent $A$ added to sample $S$, leftover $A$ titrated by $B$): **$\\text{mEq}(S) = \\text{mEq}(A_{\\text{total}}) - \\text{mEq}(B)$**!",
        [
          "Quick ratio shortcut: $\\text{moles of KMnO}_4$ needed to oxidize $1\\,\\text{mol FeC}_2\\text{O}_4$ in acid: $n \\times 5 = 1 \\times 3 \\implies n = \\frac{3}{5} = 0.6\\,\\text{mol}$ (instant, zero balancing!).",
          "To oxidize $1\\,\\text{mol FeC}_2\\text{O}_4$ with $\\text{K}_2\\text{Cr}_2\\text{O}_7$ in acid: $n \\times 6 = 1 \\times 3 \\implies n = 0.5\\,\\text{mol}$!",
          "For Kjeldahl nitrogen estimation (back titration): $\\%\\text{N} = \\frac{1.4 \\times \\text{mEq}(\\text{NH}_3)}{w_{\\text{sample (g)}}}$."
        ],
        {
          formulas: [f("Law of Equivalence", "N_1 V_1 = N_2 V_2"), f("Back Titration", "\\text{mEq}(\\text{Sample}) = \\text{mEq}(\\text{Excess}) - \\text{mEq}(\\text{Back-Titrant})")],
          trap: "Using $M_1 V_1 = M_2 V_2$ directly for redox titrations without multiplying by $n$-factors ($M_1 n_{f1} V_1 = M_2 n_{f2} V_2$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Titration", "High-Yield"]
        }
      ),
      fc(
        "Iodimetry vs Iodometry Titrations",
        "Redox Titrations",
        "Distinguish Iodimetry from Iodometry, write the $\\text{Cu}^{2+}/\\text{I}^-$ and $\\text{I}_2/\\text{S}_2\\text{O}_3^{2-}$ equivalence equations, and state why starch is added near the end-point.",
        "Iodimetry: direct titration using standard $\\text{I}_2$ solution to estimate reducing agents ($\\text{S}_2\\text{O}_3^{2-}, \\text{SO}_3^{2-}, \\text{AsO}_3^{3-}$). Iodometry: INDIRECT — oxidizing agent (e.g. $\\text{Cu}^{2+}, \\text{Cr}_2\\text{O}_7^{2-}, \\text{MnO}_4^-, \\text{IO}_3^-, \\text{O}_3$) oxidizes excess $\\text{KI}$ to liberate $\\text{I}_2$, which is then titrated with $\\text{Na}_2\\text{S}_2\\text{O}_3$! Thus $\\text{Eq}(\\text{Oxidant}) = \\text{Eq}(\\text{I}_2\\text{ liberated}) = \\text{Eq}(\\text{Na}_2\\text{S}_2\\text{O}_3)$!",
        [
          "Copper(II) iodometry: $2\\text{Cu}^{2+} + 4\\text{I}^- \\to \\text{Cu}_2\\text{I}_2(s) + \\text{I}_2$ ($\\text{Cu}^{2+} \\to \\text{Cu}^+$, so **$n_f(\\text{CuSO}_4) = 1$**, NOT $2$!)!",
          "Hypo reaction: $\\text{I}_2 + 2\\text{S}_2\\text{O}_3^{2-} \\to 2\\text{I}^- + \\text{S}_4\\text{O}_6^{2-}$ ($n_f(\\text{I}_2) = 2$, $n_f(\\text{S}_2\\text{O}_3^{2-}) = 1$).",
          "Starch (blue-black complex with $\\text{I}_3^-$) is added ONLY near the pale-yellow end-point — adding it too early traps $\\text{I}_2$ irreversibly inside starch!"
        ],
        {
          formulas: [f("Iodometry Chain", "\\text{Eq}(\\text{Oxidant}) = \\text{Eq}(\\text{I}_2) = \\text{Eq}(\\text{Na}_2\\text{S}_2\\text{O}_3)"), f("Cu2+ Iodometry", "2\\text{Cu}^{2+} + 4\\text{I}^- \\rightarrow \\text{Cu}_2\\text{I}_2 + \\text{I}_2")],
          trap: "Using $n_f = 2$ for $\\text{CuSO}_4$ in iodometric estimation — copper drops from $+2$ to $+1$ (in $\\text{Cu}_2\\text{I}_2$), so $n_f = 1$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Iodometry", "PYQ"]
        }
      ),
      fc(
        "Double-Indicator Titration (NaOH / Na2CO3 / NaHCO3)",
        "Volumetric Analysis",
        "Give the exact milliequivalent relations using Phenolphthalein ($V_p$) and Methyl Orange ($V_m$) for alkali mixtures.",
        "With HCl: **Phenolphthalein (HPh, $8.3$–$10$)** detects $100\\%$ $\\text{NaOH}$ + **$50\\%$ $\\text{Na}_2\\text{CO}_3$** ($\\text{CO}_3^{2-} \\to \\text{HCO}_3^-$) + **$0\\%$ $\\text{NaHCO}_3$**. **Methyl Orange (MeOH, $3.1$–$4.4$)** detects $100\\%$ of ALL THREE ($\\text{NaOH} + \\text{Na}_2\\text{CO}_3 + \\text{NaHCO}_3$)! (When MeOH is added AFTER HPh end-point, volume $V_2$ equals the remaining $50\\%$ $\\text{Na}_2\\text{CO}_3$ + $100\\%$ $\\text{NaHCO}_3$!)",
        [
          "Using sequential volumes ($V_1$ to HPh, then $V_2$ to MeOH): Only $\\text{NaOH} \\implies V_2 = 0$; Only $\\text{Na}_2\\text{CO}_3 \\implies V_1 = V_2$; Only $\\text{NaHCO}_3 \\implies V_1 = 0$; $\\text{NaOH} + \\text{Na}_2\\text{CO}_3 \\implies V_1 > V_2$ (with $n(\\text{Na}_2\\text{CO}_3) = N V_2$, $n(\\text{NaOH}) = N(V_1 - V_2)$); $\\text{Na}_2\\text{CO}_3 + \\text{NaHCO}_3 \\implies V_2 > V_1$ (with $n(\\text{Na}_2\\text{CO}_3) = N V_1$, $n(\\text{NaHCO}_3) = N(V_2 - V_1)$)!",
          "Note that $\\text{NaOH}$ and $\\text{NaHCO}_3$ CANNOT coexist stably in solution (they react immediately to form $\\text{Na}_2\\text{CO}_3 + \\text{H}_2\\text{O}$!).",
          "Always verify whether the problem gives **sequential** volumes ($V_1$, then additional $V_2$) or **separate-aliquot** volumes ($V_p$ and $V_m$ from start)!"
        ],
        {
          formulas: [f("Sequential HPh + MeOH", "N V_1 = n_{\\text{NaOH}} + n_{\\text{Na}_2\\text{CO}_3},\\quad N V_2 = n_{\\text{Na}_2\\text{CO}_3} + n_{\\text{NaHCO}_3}")],
          trap: "Mixing up sequential $V_2$ (measured after HPh endpoint) with separate-aliquot $V_m$ (measured from zero)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Titration", "JEE Adv"]
        }
      ),
      fc(
        "Standard Reduction Potential ($E^\\circ$) & Redox Series",
        "Electrochemical Series",
        "How does Standard Reduction Potential ($E^\\circ_{\\text{red}}$) predict oxidizing/reducing power, metal displacement, and $\\text{H}_2$ liberation?",
        "Higher (more positive) $E^\\circ_{\\text{red}}$ $\\implies$ stronger **OXIDIZING AGENT** (loves getting reduced; top: $\\text{F}_2 = +2.87\\,\\text{V}$!). Lower (more negative) $E^\\circ_{\\text{red}}$ $\\implies$ stronger **REDUCING AGENT** (loves getting oxidized; bottom: $\\text{Li} = -3.05\\,\\text{V}$!). Any metal with $E^\\circ < 0$ liberates $\\text{H}_2$ from dilute acids; a metal with lower $E^\\circ$ displaces a higher-$E^\\circ$ metal from its salt!",
        [
          "Spontaneous redox cell: $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode (red)}} - E^\\circ_{\\text{anode (red)}} > 0$ (since $\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}} < 0$).",
          "Halogen oxidizing power: $\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$ ($\\text{Cl}_2$ oxidizes $\\text{Br}^-, \\text{I}^-$, NOT $\\text{F}^-$!).",
          "Why **Lithium** ($E^\\circ = -3.05\\,\\text{V}$) beats Cesium as the strongest reducing agent in water despite higher $IE_1$: tiny $\\text{Li}^+$ has a MASSIVE exothermic hydration enthalpy!"
        ],
        {
          formulas: [f("Cell EMF", "E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode}} - E^\\circ_{\\text{anode}}"), f("Spontaneity", "\\Delta G^\\circ = -n F E^\\circ_{\\text{cell}} < 0")],
          trap: "Adding $E^\\circ$ values directly when combining two half-reactions to make a THIRD half-reaction — $E^\\circ$ is INTENSIVE, so ALWAYS add $\\Delta G^\\circ = -nFE^\\circ$ ($n_3 E^\\circ_3 = n_1 E^\\circ_1 + n_2 E^\\circ_2$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Redox Series", "Trap"]
        }
      ),
      fc(
        "Available Chlorine in Bleaching Powder",
        "Redox Applications",
        "Define 'percentage of available chlorine' in bleaching powder ($\\text{CaOCl}_2$) and write the iodometric calculation.",
        "Available chlorine is the mass $\\%$ of $\\text{Cl}_2$ liberated when $100\\,\\text{g}$ of bleaching powder is treated with excess dilute acid ($\\text{CaOCl}_2 + 2\\text{HCl} \\to \\text{CaCl}_2 + \\text{H}_2\\text{O} + \\text{Cl}_2$). Estimated iodometrically: $\\text{Eq}(\\text{Cl}_2) = \\text{Eq}(\\text{I}_2) = \\text{Eq}(\\text{Na}_2\\text{S}_2\\text{O}_3) \\implies \\%\\text{ avail. Cl}_2 = \\frac{3.55 \\times N_{\\text{hypo}} \\times V_{\\text{mL}}}{w_{\\text{sample (g)}}}$!",
        [
          "Derivation: $E(\\text{Cl}_2) = \\frac{71}{2} = 35.5$, so $m(\\text{Cl}_2) = \\frac{N V_{\\text{mL}}}{1000}\\times 35.5$; dividing by $w$ and multiplying by $100$ gives $\\frac{3.55 N V}{w}$!",
          "For pure $\\text{CaOCl}_2$ ($M = 127$): max theoretical available chlorine $= \\frac{71}{127}\\times 100 \\approx 55.9\\%$ (commercial samples are $\\sim 35$–$38\\%$).",
          "Remember $\\text{CaOCl}_2$ is actually $\\text{Ca(OCl)Cl}$ with Cl in $+1$ and $-1$ oxidation states."
        ],
        {
          formulas: [f("Available Cl2 %", "\\%\\text{ avail. Cl}_2 = \\frac{3.55 \\times N \\times V_{\\text{mL}}}{w_{\\text{sample (g)}}}")],
          trap: "Using $M = 71$ instead of $E = 35.5$ for $\\text{Cl}_2$ when computing mass from milliequivalents!",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["Titration", "Formula"]
        }
      ),
      fc(
        "Self-Indicators & External/Internal Redox Indicators",
        "Redox Titrations",
        "Name the indicators used in $\\text{KMnO}_4$, $\\text{K}_2\\text{Cr}_2\\text{O}_7$, and $\\text{I}_2$ titrations, and explain why $\\text{HCl}$ cannot acidify $\\text{KMnO}_4$.",
        "$\\text{KMnO}_4$ acts as a **SELF-INDICATOR** (faint permanent pink from excess $\\text{MnO}_4^-$). $\\text{K}_2\\text{Cr}_2\\text{O}_7$ uses internal indicators like **diphenylamine** or N-phenylanthranilic acid (or external $\\text{K}_3[\\text{Fe(CN)}_6]$). $\\text{I}_2$ uses **starch** (blue-black $\\to$ colorless).",
        [
          "Why dilute $\\text{H}_2\\text{SO}_4$ (NOT $\\text{HCl}$ or $\\text{HNO}_3$) is used to acidify $\\text{KMnO}_4$ titrations: $\\text{KMnO}_4$ oxidizes $\\text{HCl}$ to $\\text{Cl}_2$ gas, while $\\text{HNO}_3$ is itself an oxidizing agent that interferes!",
          "With $\\text{K}_2\\text{Cr}_2\\text{O}_7$, dilute $\\text{HCl}$ CAN be used safely because $E^\\circ(\\text{Cr}_2\\text{O}_7^{2-}/\\text{Cr}^{3+}) = 1.33\\,\\text{V} < E^\\circ(\\text{Cl}_2/\\text{Cl}^-) = 1.36\\,\\text{V}$!",
          "Oxalate + $\\text{KMnO}_4$ titration starts slowly and speeds up because $\\text{Mn}^{2+}$ product acts as an **AUTOCATALYST** (and requires warming to $\\sim 60^\\circ\\text{C}$)."
        ],
        {
          formulas: [f("Permanganate Acidification", "\\text{Use dil. }\\text{H}_2\\text{SO}_4 \\;(\\text{NEVER HCl or HNO}_3)")],
          trap: "Using $\\text{HCl}$ to acidify a $\\text{KMnO}_4$ titration — $\\text{MnO}_4^-$ ($1.51\\,\\text{V}$) oxidizes $\\text{Cl}^-$ ($1.36\\,\\text{V}$) to $\\text{Cl}_2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["NCERT", "Titration"]
        }
      )
    ],
    notes: [
      note(
        "Oxidation Numbers, Disproportionation & Balancing",
        [
          "Paradoxical structures (peroxo links!): $\\text{CrO}_5$ (Cr $+6$), $\\text{H}_2\\text{SO}_5$ & $\\text{H}_2\\text{S}_2\\text{O}_8$ (S $+6$), $\\text{Na}_2\\text{S}_4\\text{O}_6$ ($+5, 0, 0, +5$), $\\text{CaOCl}_2$ ($+1, -1$), $\\text{C}_3\\text{O}_2$ ($+2, 0, +2$), $\\text{KO}_2$ (O $-1/2$), $\\text{OF}_2$ (O $+2$).",
          "Disproportionation needs an intermediate oxidation state; $\\text{F}_2$, $\\text{ClO}_4^-$, $\\text{MnO}_4^-$, and $\\text{Cl}^-$ NEVER disproportionate.",
          "Half-reaction balancing: balance atoms $\\to$ O with $\\text{H}_2\\text{O}$ $\\to$ H with $\\text{H}^+$ (in basic medium add equal $\\text{OH}^-$ to BOTH sides) $\\to$ charge with $e^-$."
        ],
        {
          highYield: true,
          values: [v("CrO5 / H2SO5 / H2S2O8", "+6 / +6 / +6 (peroxo bonds!)"), v("Never Disproportionates", "F2 (always 0 -> -1)")],
          formulas: [f("Basic Balance", "\\text{Add } \\text{H}^+ \\text{ then equal } \\text{OH}^- \\text{ to both sides}")]
        }
      ),
      note(
        "n-Factor Mastery & Equivalent Concept",
        [
          "$\\text{KMnO}_4$: $n_f = 5$ (acidic $\\to \\text{Mn}^{2+}$), $3$ (neutral $\\to \\text{MnO}_2$), $1$ (strongly alkaline $\\to \\text{MnO}_4^{2-}$). $\\text{K}_2\\text{Cr}_2\\text{O}_7$ (acidic): $n_f = 6$.",
          "Multi-atom oxidations: $\\text{FeC}_2\\text{O}_4 \\to 3$; $\\text{Cu}_2\\text{S} \\to 8$; $\\text{FeS}_2 \\to 11$; $\\text{As}_2\\text{S}_3 \\to 28$; $\\text{S}_2\\text{O}_3^{2-}$ is $1$ with $\\text{I}_2$ and $8$ with $\\text{Cl}_2$.",
          "Disproportionation $n$-factor: $n_f = \\frac{n_1 n_2}{n_1 + n_2}$ ($\\text{Cl}_2 \\to \\text{Cl}^- + \\text{ClO}_3^-$ gives $5/3$; $\\text{P}_4 \\to \\text{PH}_3 + \\text{H}_2\\text{PO}_2^-$ gives $3$).",
          "Phosphorus oxoacid basicities: $\\text{H}_3\\text{PO}_4 (3)$, $\\text{H}_3\\text{PO}_3 (2)$, $\\text{H}_3\\text{PO}_2 (1)$."
        ],
        {
          highYield: true,
          values: [v("KMnO4 (Acid/Neut/Base)", "5 / 3 / 1"), v("FeC2O4 n-factor", "3 (1 for Fe + 2 for oxalate)")],
          formulas: [f("Disproportionation", "n_f = \\frac{n_1 n_2}{n_1 + n_2}"), f("Equivalence", "M_1 n_{f1} V_1 = M_2 n_{f2} V_2")]
        }
      ),
      note(
        "Redox Titrations, Double Indicator & E deg Series",
        [
          "Back titration: $\\text{mEq}(\\text{Sample}) = \\text{mEq}(\\text{Excess}) - \\text{mEq}(\\text{Back-Titrant})$; $\\text{KMnO}_4$ must be acidified with dil. $\\text{H}_2\\text{SO}_4$ (never $\\text{HCl}$ or $\\text{HNO}_3$).",
          "Iodometry: $\\text{Eq}(\\text{Oxidant}) = \\text{Eq}(\\text{I}_2) = \\text{Eq}(\\text{Na}_2\\text{S}_2\\text{O}_3)$; $\\text{CuSO}_4$ has $n_f = 1$ ($\\to \\text{Cu}_2\\text{I}_2$); add starch near end-point.",
          "Sequential double-indicator (HPh $V_1$, then MeOH $V_2$): $N V_1 = n_{\\text{NaOH}} + n_{\\text{Na}_2\\text{CO}_3}$ and $N V_2 = n_{\\text{Na}_2\\text{CO}_3} + n_{\\text{NaHCO}_3}$.",
          "Standard reduction potential: higher $E^\\circ \\Rightarrow$ stronger oxidant ($\\text{F}_2$ $+2.87\\,\\text{V}$); lower $E^\\circ \\Rightarrow$ stronger reductant ($\\text{Li}$ $-3.05\\,\\text{V}$); combine half-cells via $n_3 E^\\circ_3 = n_1 E^\\circ_1 + n_2 E^\\circ_2$!"
        ],
        {
          highYield: true,
          values: [v("Strongest Oxidant / Reductant", "F2 (+2.87 V) / Li (-3.05 V)"), v("Cu2+ Iodometry n_f", "1 (NOT 2!)")],
          formulas: [f("Half-Cell Combination", "n_3 E^\\circ_3 = n_1 E^\\circ_1 + n_2 E^\\circ_2"), f("Double Indicator", "N V_1 = n_{\\text{NaOH}} + n_{\\text{Na}_2\\text{CO}_3}")]
        }
      )
    ],
    mindMap: [
      branch("Oxidation States & Balancing", "Peroxo exceptions & half-reactions", [
        ["Paradox Structures", "CrO5/H2SO5/H2S2O8 = +6; Na2S4O6 (+5,0,0,+5)", "", true],
        ["Disproportionation", "Needs intermediate OS; F2 & ClO4- never do", "", true]
      ]),
      branch("n-Factor & Equivalents", "Classic reagents & disproportionation", [
        ["Key n-Factors", "KMnO4 (5,3,1); K2Cr2O7 (6); FeC2O4 (3); S2O3^2- (1 or 8)", "E = \\frac{M}{n_f}", true],
        ["Disp & P-Acids", "n_f = n1 n2/(n1+n2); H3PO4(3), H3PO3(2), H3PO2(1)", "n_f = \\frac{n_1 n_2}{n_1 + n_2}", true]
      ]),
      branch("Titrations & E deg", "Iodometry, Warders & redox series", [
        ["Iodometry & Back", "Eq(Ox) = Eq(I2) = Eq(Hypo); Cu2+ has n_f = 1", "N_1 V_1 = N_2 V_2", true],
        ["Double Indicator & E deg", "HPh = NaOH + 1/2 CO3^2-; combine E deg via nFE deg", "n_3 E^\\circ_3 = n_1 E^\\circ_1 + n_2 E^\\circ_2", true]
      ])
    ]
  },

  {
    slug: "p-block-elements-11",
    overview: "Group 13 trends (Ga/Al radius, W-shaped IE, inert pair), borax & bead test, orthoboric acid, diborane & borazine, Al/AlCl3, Group 14 trends (catenation, tetrahalide hydrolysis), diamond/graphite/fullerene C60, CO/CO2, silicones, silicates, and zeolites.",
    flashcards: [
      fc(
        "Group 13 Anomalies: Radius, $IE_1$, MP & Inert Pair",
        "Group 13 Trends",
        "List the 4 famous Group 13 anomalies (radius, $IE_1$, melting point, and oxidation state stability).",
        "1) Atomic radius: **$\\text{B} < \\text{Ga} < \\text{Al} < \\text{In} < \\text{Tl}$** (poor $3d$ shielding makes $\\text{Ga} < \\text{Al}$!). 2) $IE_1$ (W-shaped!): **$\\text{B} > \\text{Tl} > \\text{Ga} > \\text{Al} > \\text{In}$**. 3) Melting point: $\\text{Ga}$ has an unusually LOW melting point (**$303\\,\\text{K} = 30^\\circ\\text{C}$**, melts in hand!) yet ultra-high boiling point ($2676\\,\\text{K}$) $\\Rightarrow$ used in high-temperature thermometers! 4) Inert pair effect: stability of $+1$ rises down group (**$\\text{Tl}^+ > \\text{Tl}^{3+}$**; $\\text{Tl}^{3+}$ is a strong oxidant!).",
        [
          "Boron is a hard black non-metal (icosahedral $\\text{B}_{12}$ crystal $\\Rightarrow$ very high MP $2453\\,\\text{K}$); $\\text{Al, Ga, In, Tl}$ are metals.",
          "Hydroxides trend: $\\text{B(OH)}_3$ (weak monobasic acid) $\\to \\text{Al(OH)}_3, \\text{Ga(OH)}_3$ (amphoteric) $\\to \\text{In(OH)}_3, \\text{TlOH}$ (basic; $\\text{TlOH}$ is strong like $\\text{KOH}$!).",
          "Because boron lacks $2d$ orbitals, max covalency is $4$ ($[\\text{BF}_4]^-$), whereas Al reaches $6$ ($[\\text{Al(H}_2\\text{O)}_6]^{3+}, [\\text{AlF}_6]^{3-}$)."
        ],
        {
          formulas: [f("Group 13 IE1", "\\text{B} > \\text{Tl} > \\text{Ga} > \\text{Al} > \\text{In}"), f("Group 13 Radius", "\\text{B} < \\text{Ga} < \\text{Al} < \\text{In} < \\text{Tl}")],
          trap: "Assuming $\\text{B(OH)}_3$ is amphoteric like $\\text{Al(OH)}_3$ — $\\text{B(OH)}_3$ is strictly a weak ACID, while $\\text{Al(OH)}_3$ and $\\text{Ga(OH)}_3$ are amphoteric!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Group 13", "High-Yield"]
        }
      ),
      fc(
        "Borax Structure, Aqueous Buffer & Bead Test",
        "Boron Compounds",
        "Write the true structural formula of Borax, count its $sp^2/sp^3$ borons and B–O–B bridges, and explain the Borax Bead Test.",
        "Formula $\\text{Na}_2\\text{B}_4\\text{O}_7\\cdot 10\\text{H}_2\\text{O}$ has true structure **$\\text{Na}_2[\\text{B}_4\\text{O}_5(\\text{OH})_4]\\cdot 8\\text{H}_2\\text{O}$**: contains **$2\\,sp^2$** planar B atoms, **$2\\,sp^3$** tetrahedral B atoms, **$5$ B–O–B bridges**, **$4$ terminal B–OH groups**, and **$8$** waters of crystallization! In water it gives an alkaline buffer ($\\text{H}_3\\text{BO}_3 + [\\text{B(OH)}_4]^-$). Heating forms glassy bead $\\text{NaBO}_2 + \\text{B}_2\\text{O}_3$, reacting with metal oxides (e.g. $\\text{CoO} + \\text{B}_2\\text{O}_3 \\to \\text{Co(BO}_2)_2$, cobalt metaborate **BLUE**!).",
        [
          "Borax bead colors (oxidizing flame): $\\text{Co}^{2+}$ = deep BLUE; $\\text{Cu}^{2+}$ = sky blue; $\\text{Cr}^{3+}$ = green; $\\text{Mn}^{2+}$ = violet; $\\text{Ni}^{2+}$ = brown.",
          "Titrating $1\\,\\text{mol}$ borax with $\\text{HCl}$ consumes **$2\\,\\text{mol HCl}$** ($\\text{Na}_2\\text{B}_4\\text{O}_7 + 2\\text{HCl} + 5\\text{H}_2\\text{O} \\to 2\\text{NaCl} + 4\\text{H}_3\\text{BO}_3$).",
          "Note that ONLY $8$ of the $10$ water molecules are free water of crystallization (the other $2$ are built into the $4$ $-\\text{OH}$ groups!)."
        ],
        {
          formulas: [f("Borax Ion", "[\\text{B}_4\\text{O}_5(\\text{OH})_4]^{2-}:\\; 2\\,sp^2 + 2\\,sp^3\\,\\text{B}"), f("Cobalt Bead", "\\text{CoO} + \\text{B}_2\\text{O}_3 \\xrightarrow{\\Delta} \\text{Co(BO}_2)_2\\;(\\text{blue})")],
          trap: "Saying borax has $10$ molecules of water of crystallization or all $4$ borons are $sp^2$ — it has **$8\\,\\text{H}_2\\text{O}$** and **$2\\,sp^2 + 2\\,sp^3$** borons!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Borax", "PYQ"]
        }
      ),
      fc(
        "Orthoboric Acid ($\\text{H}_3\\text{BO}_3$): Monobasic Lewis Acid",
        "Boron Compounds",
        "Explain why $\\text{H}_3\\text{BO}_3$ is a weak MONOBASIC Lewis acid, how it is titrated with $\\text{NaOH}$, and its thermal dehydration sequence.",
        "$\\text{B(OH)}_3$ does NOT release its own $\\text{H}^+$; instead it accepts $\\text{OH}^-$ from water into its vacant $2p$ orbital: $\\text{B(OH)}_3 + 2\\text{H}_2\\text{O} \\rightleftharpoons [\\text{B(OH)}_4]^- + \\text{H}_3\\text{O}^+$ (weak **MONOBASIC Lewis acid**!). Solid $\\text{H}_3\\text{BO}_3$ forms slippery 2D H-bonded planar hexagonal sheets. Heating: $\\text{H}_3\\text{BO}_3 \\xrightarrow{370\\,\\text{K}} \\text{HBO}_2\\text{ (metaboric)} \\xrightarrow{>410\\,\\text{K}} \\text{B}_2\\text{O}_3\\text{ (boric oxide)}$.",
        [
          "Titration trick: $\\text{H}_3\\text{BO}_3$ is too weak ($pK_a = 9.2$) to titrate directly with $\\text{NaOH}$, so add a **cis-diol** (glycerol, mannitol, or catechol) which chelates $[\\text{B(OH)}_4]^-$ irreversibly, driving equilibrium forward!",
          "Watch out: trans-diols CANNOT form the cyclic chelate ester and do NOT boost acidity!",
          "Green-edged flame test for borates: $\\text{H}_3\\text{BO}_3 + 3\\text{C}_2\\text{H}_5\\text{OH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4} \\text{B(OC}_2\\text{H}_5)_3$ (triethyl borate burns with a GREEN flame!)."
        ],
        {
          formulas: [f("Lewis Acid Action", "\\text{B(OH)}_3 + 2\\text{H}_2\\text{O} \\rightleftharpoons [\\text{B(OH)}_4]^- + \\text{H}_3\\text{O}^+"), f("Dehydration", "\\text{H}_3\\text{BO}_3 \\xrightarrow{\\Delta} \\text{HBO}_2 \\xrightarrow{\\Delta} \\text{B}_2\\text{O}_3")],
          trap: "Calling $\\text{H}_3\\text{BO}_3$ a tribasic Bronsted acid because it has 3 H atoms — it is strictly a **MONOBASIC Lewis acid**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Boric Acid", "NCERT"]
        }
      ),
      fc(
        "Diborane ($\\text{B}_2\\text{H}_6$) & Inorganic Benzene ($\\text{B}_3\\text{N}_3\\text{H}_6$)",
        "Boron Compounds",
        "Give the 3 NCERT preparations of $\\text{B}_2\\text{H}_6$, its bonding geometry, and symmetrical vs unsymmetrical cleavage (including borazine!).",
        "Prep: (1) $4\\text{BF}_3 + 3\\text{LiAlH}_4 \\to 2\\text{B}_2\\text{H}_6 + 3\\text{LiF} + 3\\text{AlF}_3$; (2) Lab: $2\\text{NaBH}_4 + \\text{I}_2 \\to \\text{B}_2\\text{H}_6 + 2\\text{NaI} + \\text{H}_2$; (3) Industrial: $2\\text{BF}_3 + 6\\text{NaH} \\xrightarrow{450\\,\\text{K}} \\text{B}_2\\text{H}_6 + 6\\text{NaF}$. Structure: $sp^3$ B, 4 terminal $2c$-$2e$ B–H (short, coplanar with 2 B = 6 coplanar atoms) + 2 bridging $3c$-$2e$ banana bonds (longer, above/below plane).",
        [
          "Symmetrical cleavage (bulky/soft bases like $\\text{NMe}_3, \\text{CO}$): $\\text{B}_2\\text{H}_6 + 2\\text{NMe}_3 \\to 2\\text{BH}_3\\cdot\\text{NMe}_3$ and $\\text{B}_2\\text{H}_6 + 2\\text{CO} \\to 2\\text{BH}_3\\cdot\\text{CO}$.",
          "Unsymmetrical cleavage (small hard bases like $\\text{NH}_3, \\text{MeNH}_2$): $\\text{B}_2\\text{H}_6 + 2\\text{NH}_3 \\to [\\text{BH}_2(\\text{NH}_3)_2]^+[\\text{BH}_4]^-$ (ionic!).",
          "Heating $\\text{B}_2\\text{H}_6 + 2\\text{NH}_3$ ($1:2$ ratio) at $473\\,\\text{K}$ yields **Borazine $\\text{B}_3\\text{N}_3\\text{H}_6$** ('inorganic benzene', planar $sp^2$, MORE reactive than benzene because B–N bonds are POLAR: adds $\\text{HCl}$ easily!)."
        ],
        {
          formulas: [f("Borazine Synthesis", "3\\text{B}_2\\text{H}_6 + 6\\text{NH}_3 \\xrightarrow{473\\,\\text{K}} 2\\text{B}_3\\text{N}_3\\text{H}_6 + 12\\text{H}_2")],
          trap: "Saying borazine is less reactive than benzene or claiming $\\text{NH}_3$ cleaves $\\text{B}_2\\text{H}_6$ symmetrically — $\\text{NH}_3$ gives UNSYMMETRICAL ionic cleavage $[\\text{BH}_2(\\text{NH}_3)_2]^+[\\text{BH}_4]^-$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Diborane", "High-Yield"]
        }
      ),
      fc(
        "Aluminium, Passivation & $\\text{AlCl}_3$",
        "Group 13 Compounds",
        "Summarize the amphoteric reactions of $\\text{Al}$, its nitric acid passivation, and the structure/chemistry of $\\text{AlCl}_3$.",
        "Amphoteric Al dissolves in both $\\text{HCl}$ ($\\to \\text{Al}^{3+} + \\text{H}_2$) AND aqueous $\\text{NaOH}$ ($\\to [\\text{Al(OH)}_4]^- + \\text{H}_2$). Conc. $\\text{HNO}_3$ renders Al **PASSIVE** by forming a protective impervious $\\text{Al}_2\\text{O}_3$ oxide film! Anhydrous $\\text{AlCl}_3$ is a covalent dimer **$\\text{Al}_2\\text{Cl}_6$** (3c-4e Cl bridges, $sp^3$ Al, Friedel-Crafts Lewis acid); in water it hydrolyzes to acidic $[\\text{Al(H}_2\\text{O)}_6]^{3+}$ (fumes $\\text{HCl}$ in moist air).",
        [
          "Alkali dissolution equation: $2\\text{Al} + 2\\text{NaOH} + 6\\text{H}_2\\text{O} \\to 2\\text{Na}[\\text{Al(OH)}_4] + 3\\text{H}_2\\uparrow$.",
          "Heating hydrated $\\text{AlCl}_3\\cdot 6\\text{H}_2\\text{O}$ does NOT yield anhydrous $\\text{AlCl}_3$ — it hydrolyzes to $\\text{Al}_2\\text{O}_3 + \\text{HCl}$!",
          "General alum formula: $\\text{M}_2\\text{SO}_4\\cdot\\text{M}'_2(\\text{SO}_4)_3\\cdot 24\\text{H}_2\\text{O}$ ($\\text{Li}^+$ is too small to form alums!)."
        ],
        {
          formulas: [f("Al + NaOH", "2\\text{Al} + 2\\text{NaOH} + 6\\text{H}_2\\text{O} \\rightarrow 2\\text{Na}[\\text{Al(OH)}_4] + 3\\text{H}_2")],
          trap: "Thinking $\\text{Al}$ reacts vigorously with conc. $\\text{HNO}_3$ (it becomes PASSIVE!) or thinking $\\text{Li}^+$ forms an alum!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Aluminium", "NCERT"]
        }
      ),
      fc(
        "Group 14 Trends: Catenation, $IE_1$ & Inert Pair",
        "Group 14 Trends",
        "State Group 14 trends for $IE_1$, catenation, $+2/+4$ stability, and oxide nature.",
        "$IE_1$ order: **$\\text{C} > \\text{Si} > \\text{Ge} > \\mathbf{Pb > Sn}$** (lanthanoid contraction makes $\\text{Pb} > \\text{Sn}$!). Catenation order: **$\\text{C} \\gg \\text{Si} > \\text{Ge} \\approx \\text{Sn} \\gg \\text{Pb}$** (Pb shows zero catenation; C–C bond energy $348\\,\\text{kJ/mol}$ is huge!). Inert pair: $+2$ stability rises $\\text{Ge}^{2+} < \\text{Sn}^{2+} < \\text{Pb}^{2+}$ ($\\text{SnCl}_2$ is a strong reductant; $\\text{PbO}_2$ is a strong oxidant!).",
        [
          "Oxides ($\\text{MO}_2$): $\\text{CO}_2, \\text{SiO}_2, \\text{GeO}_2$ are ACIDIC; $\\text{SnO}_2, \\text{PbO}_2$ are AMPHOTERIC. Monoxides ($\\text{MO}$): $\\text{CO}$ is NEUTRAL; $\\text{GeO}$ acidic; $\\text{SnO}, \\text{PbO}$ AMPHOTERIC.",
          "$\\text{C}$ and $\\text{Si}$ are non-metals ($\\text{Si}, \\text{Ge}$ are metalloids/semiconductors); $\\text{Sn}$ and $\\text{Pb}$ are soft low-melting metals.",
          "Dihalide stability order: $\\text{CX}_2 \\ll \\text{SiX}_2 < \\text{GeX}_2 < \\text{SnX}_2 < \\text{PbX}_2$."
        ],
        {
          formulas: [f("Group 14 IE1", "\\text{C} > \\text{Si} > \\text{Ge} > \\text{Pb} > \\text{Sn}"), f("Catenation", "\\text{C} \\gg \\text{Si} > \\text{Ge} \\approx \\text{Sn} \\gg \\text{Pb}")],
          trap: "Putting $\\text{Sn} > \\text{Pb}$ in $IE_1$ or calling $\\text{SnO}_2 / \\text{PbO}_2$ basic instead of AMPHOTERIC!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Group 14", "NCERT"]
        }
      ),
      fc(
        "Group 14 Tetrahalide Hydrolysis & $[\\text{SiF}_6]^{2-}$",
        "Group 14 Halides",
        "Explain why $\\text{SiCl}_4$ hydrolyzes readily while $\\text{CCl}_4$ does NOT, and why $[\\text{SiF}_6]^{2-}$ exists while $[\\text{SiCl}_6]^{2-}$ does NOT.",
        "$\\text{CCl}_4$ has NO vacant $d$-orbitals on carbon to accept a lone pair from $\\text{H}_2\\text{O}$ (so inert to water!). $\\text{SiCl}_4$ has vacant **$3d$ orbitals**, coordinating $\\text{H}_2\\text{O}$ and hydrolyzing completely to silicic acid $\\text{Si(OH)}_4 + 4\\text{HCl}$! **$[\\text{SiCl}_6]^{2-}$ does not exist** because (1) six bulky $\\text{Cl}^-$ ions cannot pack around small Si without severe steric repulsion, and (2) $\\text{Cl}^-$ lone-pair interaction with Si is weak compared to small $\\text{F}^-$!",
        [
          "All $\\text{MX}_4$ except $\\text{SnF}_4$ and $\\text{PbF}_4$ (which are IONIC!) are covalent tetrahedral molecules.",
          "Remember $\\text{PbI}_4$ does NOT exist because $\\text{Pb}^{4+}$ oxidizes $\\text{I}^-$ immediately to $\\text{I}_2$ (forming $\\text{PbI}_2$!).",
          "Hydrolysis of $\\text{SiF}_4$ forms BOTH $\\text{Si(OH)}_4$ AND $\\text{H}_2\\text{SiF}_6$ ($3\\text{SiF}_4 + 4\\text{H}_2\\text{O} \\to \\text{Si(OH)}_4 + 2\\text{H}_2\\text{SiF}_6$)."
        ],
        {
          formulas: [f("SiCl4 Hydrolysis", "\\text{SiCl}_4 + 4\\text{H}_2\\text{O} \\rightarrow \\text{Si(OH)}_4 + 4\\text{HCl}")],
          trap: "Claiming $[\\text{SiCl}_6]^{2-}$ fails to exist because Si lacks $d$-orbitals (Si HAS $3d$ orbitals — the real reason is steric crowding of 6 large $\\text{Cl}^-$ + weak interaction!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Halides", "PYQ"]
        }
      ),
      fc(
        "Allotropes of Carbon: Diamond, Graphite & Fullerene ($\\text{C}_{60}$)",
        "Carbon Allotropes",
        "Compare hybridization, C–C bond length, conductivity, thermodynamic stability, and exact ring counts of Diamond, Graphite, and $\\text{C}_{60}$.",
        "Diamond: **$sp^3$**, C–C $= 154\\,\\text{pm}$, 3D rigid covalent network, hardest, electrical insulator (great thermal conductor!). Graphite: **$sp^2$**, C–C $= 141.5\\,\\text{pm}$, interlayer gap $340\\,\\text{pm}$ (weak vdW $\\to$ slippery lubricant!), delocalized $\\pi$ electrons conduct electricity, **MOST thermodynamically stable** ($\\Delta_f H^\\circ = 0$!). Fullerene **$\\text{C}_{60}$ (Buckminsterfullerene)**: **$sp^2$** (aromatic), **$20$ six-membered rings + $12$ five-membered rings** ($60$ vertices, $90$ edges; C–C lengths $143.5\\,\\text{pm}$ & $138.3\\,\\text{pm}$!).",
        [
          "CRITICAL $\\text{C}_{60}$ GEOMETRY FACT (repeated in JEE!): Every 6-membered ring is fused with BOTH 6- and 5-membered rings, whereas **5-membered rings are fused ONLY with 6-membered rings** (NO two pentagons ever touch!)!",
          "Fullerene is the ONLY **pure molecular** form of carbon (no dangling edge bonds!) and is soluble in organic solvents like benzene/toluene.",
          "Diamond is KINETICALLY stable at room temperature, while Graphite is THERMODYNAMICALLY more stable ($\\Delta_f H^\\circ(\\text{diamond}) = +1.90\\,\\text{kJ/mol}$)."
        ],
        {
          formulas: [f("C60 Ring Count", "\\text{C}_{60}:\\; 20\\text{ hexagons} + 12\\text{ pentagons}\\;(sp^2)")],
          trap: "Swapping hexagon/pentagon counts in $\\text{C}_{60}$ ($20$ hexagons + $12$ pentagons, NOT $12$ hexagons + $20$ pentagons!) or saying diamond is thermodynamically more stable than graphite!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Allotropes", "High-Yield"]
        }
      ),
      fc(
        "Carbon Monoxide ($\\text{CO}$) & Carbon Dioxide ($\\text{CO}_2$)",
        "Carbon Oxides",
        "Summarize laboratory/industrial preparation, gas mixtures, toxicity, and bonding of $\\text{CO}$ and $\\text{CO}_2$.",
        "$\\text{CO}$ (neutral, $: \\text{C} \\equiv \\text{O} :$, $BO = 3$, strong $\\pi$-acceptor ligand!): Lab prep: $\\text{HCOOH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4, 373\\,\\text{K}} \\text{CO} + \\text{H}_2\\text{O}$. **Water gas / Syngas** $= \\text{CO} + \\text{H}_2$ (steam over red-hot coke); **Producer gas** $= \\text{CO} + \\text{N}_2$ (air over red-hot coke). Toxic because carboxyhemoglobin is $\\sim 300\\times$ more stable than oxyhemoglobin! $\\text{CO}_2$: linear $sp$, C–O length $115\\,\\text{pm}$ (shorter than C=O due to resonance with triple-bond contributors!), $\\text{H}_2\\text{CO}_3/\\text{HCO}_3^-$ buffers human blood at $\\text{pH } 7.26$–$7.42$.",
        [
          "Heating oxalic acid ($\\text{H}_2\\text{C}_2\\text{O}_4$) with conc. $\\text{H}_2\\text{SO}_4$ produces an equimolar mixture of BOTH $\\text{CO} + \\text{CO}_2$ (whereas formic acid gives PURE $\\text{CO}$!).",
          "Solid $\\text{CO}_2$ ('Dry Ice') sublimes directly at $-78.5^\\circ\\text{C}$ and is used as a refrigerant for ice cream/frozen food.",
          "$\text{CO}$ reduces metal oxides ($\text{Fe}_2\text{O}_3, \text{ZnO}$) in blast-furnace metallurgy."
        ],
        {
          formulas: [f("Syngas vs Producer Gas", "\\text{Water gas}: \\text{CO}+\\text{H}_2,\\quad \\text{Producer gas}: \\text{CO}+\\text{N}_2")],
          trap: "Swapping Water gas ($\\text{CO} + \\text{H}_2$) and Producer gas ($\\text{CO} + \\text{N}_2$), or saying $\\text{H}_2\\text{C}_2\\text{O}_4 + \\text{H}_2\\text{SO}_4$ gives pure $\\text{CO}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Carbon Oxides", "NCERT"]
        }
      ),
      fc(
        "Silicones: Chain Builders, Stoppers & Cross-Linkers",
        "Silicon Compounds",
        "How do $\\text{R}_2\\text{SiCl}_2$, $\\text{R}_3\\text{SiCl}$, and $\\text{RSiCl}_3$ control the structure of Silicone polymers upon hydrolysis?",
        "Prepared from $\\text{RCl} + \\text{Si} \\xrightarrow{\\text{Cu}, 570\\,\\text{K}}$ chlorosilanes, then hydrolyzed & condensed: 1) **$\\text{R}_2\\text{SiCl}_2$** (difunctional) $\\to$ **linear straight-chain** silicones $-[\\text{O}-\\text{SiR}_2]_n-$. 2) **$\\text{R}_3\\text{SiCl}$** (monofunctional) $\\to$ **chain-terminating / stopper** unit (alone gives dimer $\\text{R}_3\\text{Si-O-SiR}_3$!). 3) **$\\text{RSiCl}_3$** (trifunctional) $\\to$ **3D cross-linked** rigid silicone resins!",
        [
          "Properties of silicones: hydrophobic (water-repellent alkyl exterior), high thermal stability (strong Si–O bond), oxidation-resistant, high dielectric strength, and biocompatible (surgical/cosmetic implants, waterproof fabrics, electrical insulators, sealants!).",
          "Silica ($\\text{SiO}_2$): 3D giant covalent network ($sp^3$ Si bonded to 4 O, each O bridges 2 Si); unreactive except with **$\\text{HF}$** ($\\text{SiO}_2 + 4\\text{HF} \\to \\text{SiF}_4 + 2\\text{H}_2\\text{O}$, glass etching!) and hot **$\\text{NaOH}$** ($\\to \\text{Na}_2\\text{SiO}_3$).",
          "Because Si–O–Si chains are surrounded by non-polar alkyl groups ($\\text{R}$), silicones repel water."
        ],
        {
          formulas: [f("Silicone Control", "\\text{R}_3\\text{SiCl}:\\text{Stopper},\\; \\text{R}_2\\text{SiCl}_2:\\text{Chain},\\; \\text{RSiCl}_3:\\text{Cross-link}"), f("Glass Etching", "\\text{SiO}_2 + 4\\text{HF} \\rightarrow \\text{SiF}_4 + 2\\text{H}_2\\text{O}")],
          trap: "Mixing up $\\text{R}_3\\text{SiCl}$ (chain stopper!) with $\\text{RSiCl}_3$ (cross-linker!) — count the number of hydrolyzable $\\text{-Cl}$ atoms: 1 = stopper, 2 = linear, 3 = cross-link!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Silicones", "PYQ"]
        }
      ),
      fc(
        "Silicates Classification & Oxygen-Sharing Formula",
        "Silicates",
        "List all 6 silicate classes by number of shared corners (0 to 4) of the basic $[\\text{SiO}_4]^{4-}$ tetrahedron and their exact repeating anionic formulas.",
        "Basic unit: tetrahedral $[\\text{SiO}_4]^{4-}$ ($sp^3$ Si). Shared corners per tetrahedron $\\to$ Anion formula: **0 shared**: Ortho-silicate ($\\text{SiO}_4^{4-}$, zircon). **1 shared**: Pyro-silicate ($\\text{Si}_2\\text{O}_7^{6-}$, thortveitite). **2 shared**: Cyclic / Single-chain pyroxene ($(\\text{SiO}_3^{2-})_n$, beryl $\\text{Be}_3\\text{Al}_2\\text{Si}_6\\text{O}_{18}$). **2.5 shared**: Double-chain amphibole ($(\\text{Si}_4\\text{O}_{11}^{6-})_n$, asbestos). **3 shared**: 2D Sheet ($(\\text{Si}_2\\text{O}_5^{2-})_n$, mica/talc/clay). **4 shared**: 3D Network ($\\text{SiO}_2$, quartz, feldspar, zeolites).",
        [
          "INSTANT FORMULA SHORTCUT: If each $\\text{SiO}_4$ shares $k$ corners ($k$ oxygens count $1/2$ each, $4 - k$ count $1$ each), formula is $\\text{SiO}_{4 - k/2}^{-(4 - k)}$! Check: $k = 2 \\Rightarrow \\text{SiO}_3^{2-}$; $k = 3 \\Rightarrow \\text{SiO}_{2.5}^{-} = \\text{Si}_2\\text{O}_5^{2-}$; $k = 4 \\Rightarrow \\text{SiO}_2^0$!",
          "Watch cyclic vs single-chain: BOTH share $2$ corners per tetrahedron and BOTH have empirical unit $(\\text{SiO}_3^{2-})_n$!",
          "In 2D sheet silicates ($(\\text{Si}_2\\text{O}_5^{2-})_n$), 3 basal oxygens are shared and 1 apical oxygen is unshared."
        ],
        {
          formulas: [f("Universal Silicate Formula", "\\text{SiO}_{4 - k/2}^{-(4 - k)} \\; (k = \\text{shared corners})"), f("Key Anions", "\\text{SiO}_4^{4-},\\; \\text{Si}_2\\text{O}_7^{6-},\\; (\\text{SiO}_3^{2-})_n,\\; (\\text{Si}_4\\text{O}_{11}^{6-})_n,\\; (\\text{Si}_2\\text{O}_5^{2-})_n")],
          trap: "Forgetting the double-chain amphibole formula $(\\text{Si}_4\\text{O}_{11}^{6-})_n$ (average $k = 2.5$: half share 2 corners, half share 3 corners!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Silicates", "Shortcut"]
        }
      ),
      fc(
        "Zeolites & ZSM-5 Catalyst",
        "Silicon Compounds",
        "What are Zeolites chemically, and what are their 2 most-tested NCERT applications?",
        "Zeolites are microporous 3D **aluminosilicates** formed when some $\\text{Si}^{4+}$ ions in 3D $\\text{SiO}_2$ are replaced by $\\text{Al}^{3+}$, creating negative charge balanced by $\\text{Na}^+, \\text{K}^+,$ or $\\text{Ca}^{2+}$ ions inside honeycomb cavities. Uses: (1) **ZSM-5** converts **alcohols directly into gasoline** (shape-selective petrochemical catalyst!); (2) **Hydrated zeolites (Permutit)** soften hard water by ion exchange!",
        [
          "General zeolite formula: $\\text{M}_{x/n}[(\\text{AlO}_2)_x(\\text{SiO}_2)_y]\\cdot m\\text{H}_2\\text{O}$.",
          "Water softening action: $\\text{Na}_2\\text{Z} + \\text{Ca}^{2+} \\to \\text{CaZ} + 2\\text{Na}^+$ (regenerated by washing with concentrated brine $\\text{NaCl}$!).",
          "Because pore sizes match molecular dimensions, zeolites act as 'molecular sieves'."
        ],
        {
          formulas: [f("ZSM-5 Role", "\\text{Alcohols} \\xrightarrow{\\text{ZSM-5}} \\text{Gasoline (Hydrocarbons)}")],
          trap: "Forgetting that replacing $\\text{Si}^{4+}$ with $\\text{Al}^{3+}$ makes the aluminosilicate framework NEGATIVELY charged (requiring extra cations like $\\text{Na}^+$)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Zeolites", "NCERT"]
        }
      )
    ],
    notes: [
      note(
        "Group 13 Trends & Boron Compounds",
        [
          "Radii: $\\text{B} < \\text{Ga} < \\text{Al} < \\text{In} < \\text{Tl}$; $IE_1$: $\\text{B} > \\text{Tl} > \\text{Ga} > \\text{Al} > \\text{In}$; $\\text{Ga}$ melts at $303\\,\\text{K}$, boils at $2676\\,\\text{K}$; Inert pair: $\\text{Tl}^+ > \\text{Tl}^{3+}$.",
          "Borax $\\text{Na}_2[\\text{B}_4\\text{O}_5(\\text{OH})_4]\\cdot 8\\text{H}_2\\text{O}$: $2\\,sp^2$ B + $2\\,sp^3$ B, $5$ B–O–B bridges, $8\\,\\text{H}_2\\text{O}$; alkaline aqueous buffer; cobalt bead $\\text{Co(BO}_2)_2$ is blue.",
          "Orthoboric acid $\\text{H}_3\\text{BO}_3$: weak MONOBASIC Lewis acid ($+2\\text{H}_2\\text{O} \\rightleftharpoons [\\text{B(OH)}_4]^- + \\text{H}_3\\text{O}^+$); 2D H-bonded slippery sheets; titrated using cis-diols (glycerol/mannitol); dehydrates $\\text{H}_3\\text{BO}_3 \\to \\text{HBO}_2 \\to \\text{B}_2\\text{O}_3$.",
          "Diborane $\\text{B}_2\\text{H}_6$: $4$ terminal $2c$-$2e$ + $2$ bridging $3c$-$2e$ bonds ($6$ coplanar atoms); symmetrical cleavage with $\\text{NMe}_3/\\text{CO}$, unsymmetrical with $\\text{NH}_3 \\to [\\text{BH}_2(\\text{NH}_3)_2]^+[\\text{BH}_4]^- \\xrightarrow{473\\,\\text{K}} \\text{B}_3\\text{N}_3\\text{H}_6$ (borazine, polar $sp^2$)."
        ],
        {
          highYield: true,
          values: [v("Borax Hybridization", "2 sp2 + 2 sp3 Borons; 8 H2O"), v("H3BO3 Nature", "Weak monobasic Lewis acid")],
          formulas: [f("Borazine", "3\\text{B}_2\\text{H}_6 + 6\\text{NH}_3 \\xrightarrow{473\\,\\text{K}} 2\\text{B}_3\\text{N}_3\\text{H}_6 + 12\\text{H}_2")]
        }
      ),
      note(
        "Aluminium & Group 14 Trends",
        [
          "Al is amphoteric (dissolves in $\\text{HCl}$ and $\\text{NaOH}$ giving $\\text{H}_2$), rendered passive by conc. $\\text{HNO}_3$; anhydrous $\\text{AlCl}_3$ is covalent dimer $\\text{Al}_2\\text{Cl}_6$ (3c-4e).",
          "Group 14: $IE_1$ $\\text{C} > \\text{Si} > \\text{Ge} > \\text{Pb} > \\text{Sn}$; catenation $\\text{C} \\gg \\text{Si} > \\text{Ge} \\approx \\text{Sn} \\gg \\text{Pb}$; $\\text{SnO}_2, \\text{PbO}_2, \\text{SnO}, \\text{PbO}$ are amphoteric.",
          "$\\text{CCl}_4$ does not hydrolyze (no $d$-orbitals); $\\text{SiCl}_4$ hydrolyzes to $\\text{Si(OH)}_4$; $[\\text{SiF}_6]^{2-}$ exists while $[\\text{SiCl}_6]^{2-}$ does not (steric crowding + weak Si–Cl interaction); $\\text{PbI}_4$ does not exist."
        ],
        {
          highYield: true,
          values: [v("Al + conc. HNO3", "Passivation (Al2O3 layer)"), v("Group 14 IE1", "Pb > Sn (4f contraction)")],
          formulas: [f("SiCl4 Hydrolysis", "\\text{SiCl}_4 + 4\\text{H}_2\\text{O} \\rightarrow \\text{Si(OH)}_4 + 4\\text{HCl}")]
        }
      ),
      note(
        "Carbon Allotropes & Oxides",
        [
          "Diamond: $sp^3$ ($154\\,\\text{pm}$), 3D network, insulator. Graphite: $sp^2$ ($141.5\\,\\text{pm}$, $340\\,\\text{pm}$ gap), conductor, lubricant, thermodynamically most stable ($\\Delta_f H^\\circ = 0$).",
          "Fullerene $\\text{C}_{60}$: $sp^2$, $20$ hexagons + $12$ pentagons (pentagons touch ONLY hexagons!); pure molecular carbon.",
          "$\\text{CO}$ (neutral, prepared by $\\text{HCOOH} + \\text{conc. H}_2\\text{SO}_4$): Water gas $= \\text{CO} + \\text{H}_2$; Producer gas $= \\text{CO} + \\text{N}_2$; binds Hb $300\\times$ stronger than $\\text{O}_2$.",
          "$\\text{CO}_2$: linear $sp$ ($115\\,\\text{pm}$), dry ice, blood buffer ($\\text{H}_2\\text{CO}_3/\\text{HCO}_3^-$)."
        ],
        {
          highYield: true,
          values: [v("C60 Rings", "20 Hexagons + 12 Pentagons"), v("Water vs Producer Gas", "CO+H2 vs CO+N2")],
          formulas: [f("Pure CO Lab Prep", "\\text{HCOOH} \\xrightarrow{\\text{conc. H}_2\\text{SO}_4,\\;373\\,\\text{K}} \\text{CO} + \\text{H}_2\\text{O}")]
        }
      ),
      note(
        "Silicones, Silicates & Zeolites",
        [
          "Silicones: $\\text{R}_3\\text{SiCl}$ (chain stopper), $\\text{R}_2\\text{SiCl}_2$ (linear chain), $\\text{RSiCl}_3$ (3D cross-linked resin); hydrophobic & thermally stable; $\\text{SiO}_2$ reacts with $\\text{HF}$ (etching) and hot $\\text{NaOH}$.",
          "Silicate formula for $k$ shared corners: $\\text{SiO}_{4 - k/2}^{-(4 - k)}$ ($k = 0$: $\\text{SiO}_4^{4-}$; $1$: $\\text{Si}_2\\text{O}_7^{6-}$; $2$: $(\\text{SiO}_3^{2-})_n$; $2.5$: $(\\text{Si}_4\\text{O}_{11}^{6-})_n$; $3$: $(\\text{Si}_2\\text{O}_5^{2-})_n$; $4$: $\\text{SiO}_2$).",
          "Zeolites (3D aluminosilicates): **ZSM-5** converts alcohols directly to gasoline; Permutit softens hard water."
        ],
        {
          highYield: true,
          values: [v("Silicone Stopper / Cross-link", "R3SiCl / RSiCl3"), v("ZSM-5", "Alcohols -> Gasoline")],
          formulas: [f("Silicate Formula", "\\text{SiO}_{4 - k/2}^{-(4 - k)}"), f("Silica Etch", "\\text{SiO}_2 + 4\\text{HF} \\rightarrow \\text{SiF}_4 + 2\\text{H}_2\\text{O}")]
        }
      )
    ],
    mindMap: [
      branch("Group 13 (Boron Family)", "Trends, borax, boric acid & diborane", [
        ["Trends & Al", "Ga < Al radius; B>Tl>Ga>Al>In IE1; Al passive in HNO3", "\\text{Tl}^+ > \\text{Tl}^{3+}", true],
        ["Borax & H3BO3", "Borax 2 sp2 + 2 sp3 B, 8 H2O; H3BO3 monobasic Lewis acid", "[\\text{B}_4\\text{O}_5(\\text{OH})_4]^{2-}", true],
        ["Diborane & Borazine", "3c-2e banana bonds; NH3 unsym -> B3N3H6", "3\\text{B}_2\\text{H}_6 + 6\\text{NH}_3 \\rightarrow 2\\text{B}_3\\text{N}_3\\text{H}_6 + 12\\text{H}_2", true]
      ]),
      branch("Group 14 & Carbon", "Trends, halides, allotropes & oxides", [
        ["Trends & Halides", "Pb > Sn IE1; CCl4 inert, SiCl4 hydrolyzes; no SiCl6^2-", "\\text{SiCl}_4 + 4\\text{H}_2\\text{O} \\rightarrow \\text{Si(OH)}_4 + 4\\text{HCl}", true],
        ["Allotropes & Oxides", "Graphite most stable; C60 = 20 hex + 12 pent; syngas CO+H2", "", true]
      ]),
      branch("Silicon Compounds", "Silicones, silicates & zeolites", [
        ["Silicones", "R3SiCl stopper, R2SiCl2 chain, RSiCl3 cross-link", "", true],
        ["Silicates & Zeolites", "k corners -> SiO_(4-k/2)^-(4-k); ZSM-5 alcohols -> gasoline", "\\text{SiO}_{4 - k/2}^{-(4 - k)}", true]
      ])
    ]
  }
];

export default PACK;