import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "solutions",
    overview: "Henry's law, Raoult's law & vapour-phase composition, ideal vs non-ideal solutions & azeotropes, RLVP, boiling-point elevation, freezing-point depression, osmotic pressure, van 't Hoff factor (dissociation/association), and abnormal molar masses.",
    flashcards: [
      fc(
        "Henry's Law & Gas Solubility Applications",
        "Gas Solubility",
        "Write Henry's law, state how $K_H$ depends on temperature, and list its 3 NCERT real-world applications.",
        "$p = K_H x$ ($p =$ partial pressure of gas, $x =$ mole fraction in liquid). Higher **$K_H$** means **LOWER solubility**! Raising $T$ INCREASES $K_H$, so gas solubility **DECREASES with temperature** (aquatic species prefer cold water!). Applications: (1) High-pressure $\\text{CO}_2$ soda bottles, (2) Scuba divers (**bends** prevented by diluting air with low-solubility **He**: $11.7\\%\\text{ He}, 56.2\\%\\text{ N}_2, 32.1\\%\\text{ O}_2$), (3) High-altitude **anoxia**.",
        [
          "Henry's law fails for gases that chemically react or dissociate in the solvent (e.g. $\\text{NH}_3$ or $\\text{HCl}$ in water) and at very high pressures / very low temperatures.",
          "Notice $K_H$ has units of **pressure** (bar or atm) when written as $p = K_H x$.",
          "At the same temperature, $K_H(\\text{He}) > K_H(\\text{N}_2) > K_H(\\text{O}_2) > K_H(\\text{CO}_2)$ (so $\\text{He}$ is least soluble in blood!)."
        ],
        {
          formulas: [f("Henry's Law", "p = K_H x"), f("Temperature Rule", "T \\uparrow \\implies K_H \\uparrow \\implies \\text{Solubility} \\downarrow")],
          trap: "Thinking larger $K_H$ means higher solubility — since $x = p/K_H$, **higher $K_H$ means LOWER solubility**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Henry Law", "NCERT"]
        }
      ),
      fc(
        "Raoult's Law & Vapour-Phase Composition ($y_A, y_B$)",
        "Raoult's Law",
        "Write total vapour pressure in terms of liquid mole fractions ($X_A, X_B$) AND vapour mole fractions ($y_A, y_B$).",
        "Liquid phase: $P_T = P_A^\\circ X_A + P_B^\\circ X_B = P_B^\\circ + (P_A^\\circ - P_B^\\circ)X_A$. Vapour phase ($y_A = P_A / P_T$): $y_A = \\frac{P_A^\\circ X_A}{P_T}$ and **$\\frac{1}{P_T} = \\frac{y_A}{P_A^\\circ} + \\frac{y_B}{P_B^\\circ}$**! By Konovalov's rule, the vapour phase is ALWAYS richer in the **MORE volatile** component ($P_A^\\circ > P_B^\\circ \\implies y_A > X_A$)!",
        [
          "Check plot shapes: $P_T$ vs $X_A$ is a **STRAIGHT LINE**, whereas $P_T$ vs $y_A$ is a **CURVE** ($1/P_T$ vs $y_A$ is a straight line!).",
          "Relative volatility ratio: $\\frac{y_A}{y_B} = \\frac{P_A^\\circ}{P_B^\\circ}\\frac{X_A}{X_B}$.",
          "When vapour is condensed and re-vaporized repeatedly (fractional distillation), distillate becomes progressively enriched in the lower-boiling (higher $P^\\circ$) liquid."
        ],
        {
          formulas: [f("Liquid Form", "P_T = P_A^\\circ X_A + P_B^\\circ X_B"), f("Vapour Form", "\\frac{1}{P_T} = \\frac{y_A}{P_A^\\circ} + \\frac{y_B}{P_B^\\circ}")],
          trap: "Using $P_T = P_A^\\circ y_A + P_B^\\circ y_B$ with VAPOUR mole fractions instead of the reciprocal relation $\\frac{1}{P_T} = \\frac{y_A}{P_A^\\circ} + \\frac{y_B}{P_B^\\circ}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Raoult Law", "High-Yield"]
        }
      ),
      fc(
        "Ideal vs Non-Ideal Solutions & Azeotropes",
        "Non-Ideal Solutions",
        "Compare Ideal, Positive-deviation, and Negative-deviation solutions on $\\Delta H_{\\text{mix}}, \\Delta V_{\\text{mix}}$, azeotrope type, and NCERT examples.",
        "**Ideal** ($A\\text{-}B = A\\text{-}A$): $\\Delta H_{\\text{mix}} = 0, \\Delta V_{\\text{mix}} = 0$ (n-hexane + n-heptane, benzene + toluene, $\\text{C}_2\\text{H}_5\\text{Br} + \\text{C}_2\\text{H}_5\\text{Cl}$). **Positive deviation** ($A\\text{-}B < A\\text{-}A, B\\text{-}B$): $\\Delta H > 0, \\Delta V > 0$, $P > P_{\\text{ideal}}$, forms **MINIMUM-boiling azeotrope** (**ethanol + water $95.6\\%$**, ethanol + acetone, $\\text{CS}_2$ + acetone). **Negative deviation** ($A\\text{-}B > A\\text{-}A, B\\text{-}B$): $\\Delta H < 0, \\Delta V < 0$, $P < P_{\\text{ideal}}$, forms **MAXIMUM-boiling azeotrope** (**$\\text{HNO}_3 + \\text{H}_2\\text{O}$ $68\\%$**, $\\text{HCl} + \\text{H}_2\\text{O}$, **chloroform + acetone**, phenol + aniline)!",
        [
          "For ALL solutions (ideal, positive, OR negative!), $\\Delta S_{\\text{mix}} > 0$ and $\\Delta G_{\\text{mix}} < 0$ for spontaneous mixing!",
          "An **azeotrope** has IDENTICAL composition in liquid and vapour phases ($X_A = y_A$), boils at a sharp constant temperature, and **CANNOT be separated by fractional distillation**!",
          "Why **chloroform + acetone** shows negative deviation: $\\text{Cl}_3\\text{C-H}\\cdots\\text{O=C(CH}_3)_2$ forms a brand-new intermolecular H-bond! Why **ethanol + acetone** shows positive deviation: acetone breaks ethanol's existing H-bond network!"
        ],
        {
          formulas: [f("Universal Mixing", "\\Delta S_{\\text{mix}} > 0,\\quad \\Delta G_{\\text{mix}} < 0\\;(\\text{always!})")],
          trap: "Mixing up Positive Deviation (higher $P \\implies$ **MINIMUM**-boiling azeotrope) with Negative Deviation (lower $P \\implies$ **MAXIMUM**-boiling azeotrope)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Azeotropes", "High-Yield"]
        }
      ),
      fc(
        "Relative Lowering of Vapour Pressure (RLVP)",
        "Colligative Properties",
        "Write BOTH the exact and Ostwald-Walker forms of RLVP for a non-volatile solute, and distinguish LVP from RLVP.",
        "Exact Raoult form: **$\\frac{P^\\circ - P_s}{P^\\circ} = i X_B = \\frac{i n_B}{n_A + i n_B}$**. Exact denominator-$P_s$ form (best for concentrated solutions too!): **$\\frac{P^\\circ - P_s}{P_s} = \\frac{i n_B}{n_A} = \\frac{i\\,m\\,M_A}{1000}$**! **RLVP** ($\\frac{P^\\circ - P_s}{P^\circ}$) IS a colligative property, whereas raw lowering ($P^\\circ - P_s$) is NOT (depends on $P^\\circ$ of solvent!).",
        [
          "Ostwald-Walker dynamic method: dry air bubbles through solution bulb (mass loss $w_1 \\propto P_s$) then pure solvent bulb (mass loss $w_2 \\propto P^\\circ - P_s$) $\\implies \\text{RLVP} = \\frac{w_2}{w_1 + w_2}$!",
          "For very dilute solutions ($i n_B \\ll n_A$), $\\frac{P^\\circ - P_s}{P^\\circ} \\approx \\frac{i n_B}{n_A}$, which matches the $\\frac{P^\\circ - P_s}{P_s}$ exact form.",
          "Remember $M_A$ is the molar mass of the **SOLVENT** ($18\\,\\text{g/mol}$ for water), NOT the solute!"
        ],
        {
          formulas: [f("RLVP Exact", "\\frac{P^\\circ - P_s}{P^\\circ} = \\frac{i n_B}{n_A + i n_B}"), f("Molality Form", "\\frac{P^\\circ - P_s}{P_s} = \\frac{i\\,m\\,M_A}{1000}")],
          trap: "Using $n_B / n_A$ with $P^\\circ$ in the denominator for a concentrated solution ($X_B > 0.05$) instead of putting $P_s$ in the denominator!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["RLVP", "Formula"]
        }
      ),
      fc(
        "Elevation of Boiling Point ($\\Delta T_b$)",
        "Colligative Properties",
        "Write $\\Delta T_b$, the thermodynamic formula for ebullioscopic constant $K_b$, and water's $K_b$ value.",
        "$\\Delta T_b = T_b - T_b^\\circ = i K_b m$, where **$K_b = \\frac{R M_A (T_b^\\circ)^2}{1000\\,\\Delta H_{\\text{vap}}} = \\frac{R (T_b^\\circ)^2}{1000\\,l_v}$** ($l_v =$ latent heat of vaporization per gram!). For water: **$K_b = 0.52\\,\\text{K}\\cdot\\text{kg mol}^{-1}$**.",
        [
          "$K_b$ is strictly a property of the **SOLVENT ONLY** — completely independent of the nature or amount of solute!",
          "In $K_b = \\frac{R M_A (T_b^\\circ)^2}{1000\\,\\Delta H_{\\text{vap}}}$: keep $M_A$ in $\\text{g/mol}$, $T_b^\\circ$ in **Kelvin**, and match units of $R$ and $\\Delta H_{\\text{vap}}$ (both J or both cal!).",
          "Adding a non-volatile solute lowers vapour pressure at every temperature, so the solution must be heated HIGHER to reach $P_{\\text{ext}}$."
        ],
        {
          formulas: [f("BP Elevation", "\\Delta T_b = i K_b m"), f("Ebullioscopic Constant", "K_b = \\frac{R M_A (T_b^\\circ)^2}{1000\\,\\Delta H_{\\text{vap}}}")],
          trap: "Using $T_b^\\circ = 100^\\circ\\text{C}$ instead of $373.15\\,\\text{K}$ inside $K_b = \\frac{R M_A (T_b^\\circ)^2}{1000\\,\\Delta H_{\\text{vap}}}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Colligative", "Formula"]
        }
      ),
      fc(
        "Depression of Freezing Point ($\\Delta T_f$) & Ice Separation",
        "Colligative Properties",
        "Write $\\Delta T_f$, cryoscopic constant $K_f$, and the exact formula for mass of pure ice separated on cooling below $T_f$.",
        "$\\Delta T_f = T_f^\\circ - T_f = i K_f m$, where **$K_f = \\frac{R M_A (T_f^\\circ)^2}{1000\\,\\Delta H_{\\text{fus}}}$** (for water: **$K_f = 1.86\\,\\text{K}\\cdot\\text{kg mol}^{-1}$**). When cooled to $\\Delta T_f$ below $0^\\circ\\text{C}$, only **PURE solvent freezes out**, concentrating the remaining liquid water to mass $w_{\\text{rem (g)}} = \\frac{1000\\,i K_f n_B}{\\Delta T_f}$, so **ice separated $= w_{\\text{initial}} - w_{\\text{rem}}$**!",
        [
          "Notice $K_f > K_b$ for water ($1.86$ vs $0.52$) because $\\Delta H_{\\text{fus}} (6\\,\\text{kJ/mol}) \\ll \\Delta H_{\\text{vap}} (40.7\\,\\text{kJ/mol})$!",
          "Ethylene glycol ($\\text{HOCH}_2\\text{CH}_2\\text{OH}$) is used as car radiator antifreeze; $\\text{NaCl}$ / $\\text{CaCl}_2$ clear snow from icy roads.",
          "Remember **lowest freezing point** means **LARGEST $\\Delta T_f$** ($i \\cdot m$ largest!), whereas **highest freezing point** means **SMALLEST $\\Delta T_f$**!"
        ],
        {
          formulas: [f("FP Depression", "\\Delta T_f = i K_f m"), f("Remaining Liquid Water", "w_{\\text{rem (g)}} = \\frac{1000\\,i K_f n_B}{\\Delta T_f}")],
          trap: "Picking the solution with largest $i\\cdot m$ when asked for the **HIGHEST** freezing point — largest $i\\cdot m$ has the **LOWEST** freezing point ($0 - \\Delta T_f$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Colligative", "PYQ"]
        }
      ),
      fc(
        "Osmotic Pressure ($\\pi$), Isotonic Solutions & Reverse Osmosis",
        "Colligative Properties",
        "Write the van 't Hoff osmotic pressure equation, explain why $\\pi$ is best for polymers/proteins, and contrast hypertonic vs hypotonic cells.",
        "$\\pi = i C R T = i\\frac{n_B}{V}RT$ ($R = 0.0821\\,\\text{L}\\cdot\\text{atm/(mol}\\cdot\\text{K)}$ or $0.08314\\,\\text{L}\\cdot\\text{bar/(mol}\\cdot\\text{K)}$). Best for macromolecules/biomolecules because: (1) measured at **room temperature** (no protein denaturation!), (2) uses **Molarity**, and (3) produces a **large measurable value** even for tiny $10^{-4}\\,\\text{M}$ polymer solutions!",
        [
          "Isotonic solutions have equal osmotic pressure ($i_1 C_1 = i_2 C_2$ at same $T$): blood cells are isotonic with **$0.9\\%\\,(w/V)$ NaCl** (normal saline)!",
          "In **Hypertonic** ($> 0.9\\%\\text{ NaCl}$): water flows OUT of RBC $\\to$ cell shrinks (**plasmolysis / crenation**). In **Hypotonic** ($< 0.9\\%\\text{ NaCl}$): water flows INTO RBC $\\to$ cell swells & bursts (**hemolysis**).",
          "**Reverse Osmosis (RO)**: applying external pressure **$P_{\\text{ext}} > \\pi$** on the solution side forces pure solvent OUT through a semipermeable membrane (e.g. **cellulose acetate**, permeable to water, impermeable to salt ions!) for seawater desalination!"
        ],
        {
          formulas: [f("Osmotic Pressure", "\\pi = i C R T"), f("Isotonic Mixing", "\\pi_{\\text{mix}} = \\frac{\\pi_1 V_1 + \\pi_2 V_2}{V_1 + V_2}")],
          trap: "Forgetting that osmotic pressure uses **Molarity ($C$)** while $\\Delta T_b$ and $\\Delta T_f$ use **Molality ($m$)**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Osmosis", "NCERT"]
        }
      ),
      fc(
        "van 't Hoff Factor ($i$): Dissociation & Association",
        "Abnormal Molar Mass",
        "Define $i$ in terms of colligative properties and molar mass, and write $\\alpha$ for dissociation ($n$ ions) vs association ($n$-mer).",
        "$i = \\frac{\\text{Observed CP}}{\\text{Calculated CP}} = \\frac{M_{\\text{normal}}}{M_{\\text{observed}}}$. **Dissociation** ($A \\to n$ ions, $i > 1$, $M_{\\text{obs}} < M_{\\text{norm}}$): **$i = 1 + (n - 1)\\alpha \\implies \\alpha = \\frac{i - 1}{n - 1}$**. **Association** ($nA \\to A_n$, $i < 1$, $M_{\\text{obs}} > M_{\\text{norm}}$): **$i = 1 - \\left(1 - \\frac{1}{n}\\right)\\alpha \\implies \\alpha = \\frac{1 - i}{1 - 1/n}$**!",
        [
          "Complete dissociation ($\\alpha = 1$) ideal $i$ values: urea/glucose ($1$), $\\text{NaCl/MgSO}_4$ ($2$), $\\text{BaCl}_2/\\text{Na}_2\\text{SO}_4$ ($3$), $\\text{AlCl}_3/\\text{K}_3[\\text{Fe(CN)}_6]$ ($4$), $\\text{K}_4[\\text{Fe(CN)}_6]/\\text{Al}_2(\\text{SO}_4)_3$ ($5$)! Note: in real non-infinite-dilution solutions, actual $i$ is slightly LESS than ideal integer due to inter-ionic attractions!",
          "Dimerization ($n = 2$, e.g. $\\text{CH}_3\\text{COOH}$ or $\\text{PhCOOH}$ in **benzene** due to H-bonding): $i = 1 - \\frac{\\alpha}{2} \\implies \\alpha = 2(1 - i)$ (at $100\\%$ dimerization, $i = 0.5$ and $M_{\\text{obs}} = 2 M_{\\text{norm}}$!).",
          "Classic JEE twist: $\\text{CH}_3\\text{COOH}$ has **$i > 1$ in water** (dissociates!) yet **$i < 1$ in benzene** (dimerizes!)!"
        ],
        {
          formulas: [f("Dissociation", "\\alpha = \\frac{i - 1}{n - 1}"), f("Association", "\\alpha = \\frac{1 - i}{1 - 1/n}"), f("Molar Mass Link", "i = \\frac{M_{\\text{normal}}}{M_{\\text{observed}}}")],
          trap: "Inverting $i = M_{\\text{obs}}/M_{\\text{norm}}$ instead of $M_{\\text{norm}}/M_{\\text{obs}}$, or giving $i = 5$ for $\\text{K}_3[\\text{Fe(CN)}_6]$ ($3\\,\\text{K}^+ + 1\\,[\\text{Fe(CN)}_6]^{3-} \\Rightarrow i = 4$, while $\\text{K}_4[\\text{Fe(CN)}_6]$ has $i = 5$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["van t Hoff", "High-Yield"]
        }
      ),
      fc(
        "Complex-Formation Colligative Traps ($\\text{HgI}_2 + \\text{KI}$)",
        "Colligative Applications",
        "Why does adding solid $\\text{HgI}_2$ to an aqueous $\\text{KI}$ solution RAISE the freezing point and LOWER the boiling point?",
        "Because complex formation **REDUCES total dissolved particle count**: $2\\text{KI} + \\text{HgI}_2 \\to \\text{K}_2[\\text{HgI}_4]$ replaces **$4$ ions** ($2\\text{K}^+ + 2\\text{I}^-$) with only **$3$ ions** ($2\\text{K}^+ + [\\text{HgI}_4]^{2-}$)! Fewer particles $\\implies$ smaller $\\Delta T_f$ (freezing point RISES!) and smaller $\\Delta T_b$ (boiling point FALLS!)!",
        [
          "Same principle for adding $\\text{AgCN}$ to $\\text{KCN}$ ($\\text{KCN} + \\text{AgCN} \\to \\text{K}[\\text{Ag(CN)}_2]$: $2$ ions $\\to 2$ ions $\\implies$ $\\Delta T_f$ nearly UNCHANGED!).",
          "Adding $\\text{I}_2$ to aqueous $\\text{KI}$ ($\\text{KI} + \\text{I}_2 \\to \\text{KI}_3$: $2$ ions $\\to 2$ ions $\\implies$ freezing point UNCHANGED!).",
          "Adding $\\text{HgCl}_2$ to $\\text{KI}$: $4\\text{KI} + \\text{HgCl}_2 \\to \\text{K}_2[\\text{HgI}_4] + 2\\text{KCl}$ ($8$ ions $\\to 7$ ions $\\implies$ FP rises!)."
        ],
        {
          formulas: [f("Net Particle Drop", "2\\text{K}^+ + 2\\text{I}^- + \\text{HgI}_2(s) \\rightarrow 2\\text{K}^+ + [\\text{HgI}_4]^{2-}\\;(4 \\to 3\\text{ ions})")],
          trap: "Assuming adding ANY solid solute to water ALWAYS depresses the freezing point further — complexation that consumes ions actually RAISES the freezing point!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Trap", "JEE Adv"]
        }
      ),
      fc(
        "Immiscible Liquids & Steam Distillation",
        "Liquid-Liquid Mixtures",
        "Write the total vapour pressure, boiling condition, and distilled mass ratio for two completely immiscible liquids (e.g. aniline + water).",
        "Each immiscible liquid exerts its FULL pure vapour pressure independently: **$P_T = P_A^\\circ + P_B^\\circ$**! Therefore, the mixture ALWAYS boils at a temperature **LOWER than the boiling points of BOTH pure liquids** (when $P_A^\\circ + P_B^\\circ = P_{\\text{atm}}$)! Mass ratio in distillate: **$\\frac{w_A}{w_B} = \\frac{P_A^\\circ M_A}{P_B^\\circ M_B}$**!",
        [
          "Since $\\frac{n_A}{n_B} = \\frac{P_A^\\circ}{P_B^\\circ}$, multiplying by $M_A / M_B$ immediately yields $\\frac{w_A}{w_B} = \\frac{P_A^\\circ M_A}{P_B^\\circ M_B}$.",
          "Explains why steam distillation purifies high-boiling water-immiscible organic liquids (like aniline, BP $184^\\circ\\text{C}$) safely below $100^\\circ\\text{C}$ without thermal decomposition!",
          "Even if $P_{\\text{org}}^\\circ$ is small compared to $P_{\\text{water}}^\\circ$, high organic molar mass $M_{\\text{org}} \\gg 18$ gives a respectable yield of organic liquid in the distillate."
        ],
        {
          formulas: [f("Immiscible Boiling", "P_A^\\circ + P_B^\\circ = P_{\\text{atm}}"), f("Distillate Mass Ratio", "\\frac{w_A}{w_B} = \\frac{P_A^\\circ M_A}{P_B^\\circ M_B}")],
          trap: "Multiplying $P_A^\\circ$ by $X_A$ for completely IMMISCIBLE liquids — immiscible layers do not mix, so each exerts its full pure $P^\\circ$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Immiscible", "Formula"]
        }
      ),
      fc(
        "Colligative Comparison & Inter-Conversion Shortcuts",
        "Problem Solving",
        "How do you compare BP, FP, VP, and $\\pi$ across different aqueous solutions and relate $\\Delta T_b, \\Delta T_f,$ and $\\pi$ directly?",
        "For equal molarity/molality in the same solvent, simply rank effective particle concentration **$i \\cdot m$** (or $i \\cdot C$): **Higher $i\\cdot m \\implies$ LOWER Vapour Pressure, HIGHER Boiling Point, LOWER Freezing Point, HIGHER Osmotic Pressure**! Direct links: $\\frac{\\Delta T_f}{\\Delta T_b} = \\frac{K_f}{K_b}$ (for water $= \\frac{1.86}{0.52} \\approx 3.58$); for dilute aqueous solution ($m \\approx C$), $\\pi \\approx \\frac{\\Delta T_f}{K_f}RT$.",
        [
          "Remember: **Vapour Pressure & Freezing Point** move OPPOSITE to $i\\cdot m$, while **Boiling Point & Osmotic Pressure** move WITH $i\\cdot m$!",
          "Comparing $0.1\\,\\text{M}$ urea ($i=1$), $\\text{NaCl}$ ($2$), $\\text{BaCl}_2$ ($3$), $\\text{Al}_2(\\text{SO}_4)_3$ ($5$): $\\text{Al}_2(\\text{SO}_4)_3$ has highest BP & $\\pi$, and lowest VP & FP.",
          "For two non-electrolytes of equal $\\%(w/V)$, the one with **SMALLER molar mass** has MORE moles per litre ($n = w/M$) $\\implies$ higher osmotic pressure (e.g. $5\\%$ urea $M=60$ has $3\\times$ the $\\pi$ of $5\\%$ glucose $M=180$!)."
        ],
        {
          formulas: [f("Direct Ratio", "\\frac{\\Delta T_f}{\\Delta T_b} = \\frac{K_f}{K_b}"), f("Equal % w/V Rule", "\\pi \\propto \\frac{i}{M_B}")],
          trap: "Comparing equal mass $\\%$ solutions without dividing by molar mass $M_B$ — for equal $\\%(w/V)$ non-electrolytes, **smaller $M_B$ gives larger $\\pi$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Colligative", "Shortcut"]
        }
      )
    ],
    notes: [
      note(
        "Henry's Law, Raoult's Law & Azeotropes",
        [
          "Henry's law: $p = K_H x$; higher $K_H$ = lower solubility; $K_H$ rises with $T$; scuba tanks dilute with He ($11.7\\%$) to prevent bends.",
          "Raoult's law (volatile binary): $P_T = P_A^\\circ X_A + P_B^\\circ X_B$; vapour composition $\\frac{1}{P_T} = \\frac{y_A}{P_A^\\circ} + \\frac{y_B}{P_B^\\circ}$ (vapour richer in more volatile liquid!).",
          "Ideal: $\\Delta H = 0, \\Delta V = 0$ (hexane+heptane, benzene+toluene). Positive dev: $\\Delta H > 0, \\Delta V > 0$, **min-boiling azeotrope** (ethanol+water $95.6\\%$, ethanol+acetone, $\\text{CS}_2$+acetone). Negative dev: $\\Delta H < 0, \\Delta V < 0$, **max-boiling azeotrope** ($\\text{HNO}_3$+water $68\\%$, chloroform+acetone, phenol+aniline).",
          "Immiscible liquids: $P_T = P_A^\\circ + P_B^\\circ$ (boils below both BPs); distillate mass ratio $w_A/w_B = (P_A^\\circ M_A)/(P_B^\\circ M_B)$."
        ],
        {
          highYield: true,
          values: [v("Positive / Negative Azeotrope", "Min-boiling / Max-boiling"), v("Chloroform + Acetone", "Negative deviation (new H-bond)")],
          formulas: [f("Vapour-Phase Raoult", "\\frac{1}{P_T} = \\frac{y_A}{P_A^\\circ} + \\frac{y_B}{P_B^\\circ}"), f("Henry", "p = K_H x")]
        }
      ),
      note(
        "Four Colligative Properties",
        [
          "RLVP: $\\frac{P^\\circ - P_s}{P^\\circ} = \\frac{i n_B}{n_A + i n_B}$ and exact $\\frac{P^\\circ - P_s}{P_s} = \\frac{i n_B}{n_A} = \\frac{i m M_A}{1000}$.",
          "BP elevation: $\\Delta T_b = i K_b m$, $K_b = \\frac{R M_A (T_b^\\circ)^2}{1000\\,\\Delta H_{\\text{vap}}}$ (water $0.52\\,\\text{K kg mol}^{-1}$).",
          "FP depression: $\\Delta T_f = i K_f m$, $K_f = \\frac{R M_A (T_f^\\circ)^2}{1000\\,\\Delta H_{\\text{fus}}}$ (water $1.86\\,\\text{K kg mol}^{-1}$); separated ice $= w_0 - \\frac{1000 i K_f n_B}{\\Delta T_f}$.",
          "Osmotic pressure: $\\pi = iCRT$ (best for macromolecules/proteins!); normal saline $= 0.9\\%\\,(w/V)$ NaCl; RO uses $P_{\\text{ext}} > \\pi$ with cellulose acetate membrane."
        ],
        {
          highYield: true,
          values: [v("Water Kb / Kf", "0.52 / 1.86 K kg mol^-1"), v("Normal Saline", "0.9% (w/V) NaCl")],
          formulas: [f("Colligative Triad", "\\Delta T_b = iK_b m,\\; \\Delta T_f = iK_f m,\\; \\pi = iCRT")]
        }
      ),
      note(
        "van 't Hoff Factor & Abnormal Molar Masses",
        [
          "$i = \\frac{\\text{Obs CP}}{\\text{Calc CP}} = \\frac{M_{\\text{normal}}}{M_{\\text{observed}}}$.",
          "Dissociation ($n$ ions): $i = 1 + (n-1)\\alpha \\implies \\alpha = \\frac{i - 1}{n - 1}$. Association ($n$-mer): $i = 1 - (1 - 1/n)\\alpha \\implies \\alpha = \\frac{1 - i}{1 - 1/n}$.",
          "Acetic/benzoic acid dimerizes in benzene ($n = 2 \\Rightarrow i \\to 0.5$) yet dissociates in water ($i > 1$).",
          "Complexation trap: $2\\text{KI} + \\text{HgI}_2 \\to \\text{K}_2[\\text{HgI}_4]$ drops $4$ ions to $3$ ions $\\implies$ freezing point RISES!"
        ],
        {
          highYield: true,
          values: [v("Higher i*m Effect", "Lower VP, Lower FP, Higher BP, Higher pi"), v("K4[Fe(CN)6] / K3[Fe(CN)6]", "Ideal i = 5 / 4")],
          formulas: [f("Dissociation", "\\alpha = \\frac{i - 1}{n - 1}"), f("Association", "\\alpha = \\frac{1 - i}{1 - 1/n}")]
        }
      )
    ],
    mindMap: [
      branch("Gas & Liquid Solutions", "Henry, Raoult & azeotropes", [
        ["Henry's Law", "p = K_H x; higher K_H => lower solubility", "p = K_H x", true],
        ["Raoult's Law", "Vapour richer in more volatile liquid", "\\frac{1}{P_T} = \\frac{y_A}{P_A^\\circ} + \\frac{y_B}{P_B^\\circ}", true],
        ["Non-Ideal & Azeotropes", "+dev => min-BP (EtOH+H2O); -dev => max-BP (CHCl3+acetone)", "", true]
      ]),
      branch("Colligative Properties", "RLVP, BP, FP & Osmosis", [
        ["RLVP & Thermal", "Water Kb=0.52, Kf=1.86; ice sep uses w_rem", "\\Delta T_f = i K_f m", true],
        ["Osmotic Pressure", "Best for polymers; 0.9% NaCl isotonic; RO P > pi", "\\pi = i C R T", true]
      ]),
      branch("van 't Hoff Factor", "Dissociation, association & traps", [
        ["Dissociation & Association", "i = M_norm / M_obs; dimer in benzene i = 0.5", "\\alpha = \\frac{i - 1}{n - 1}", true],
        ["Complexation Trap", "HgI2 + 2KI -> K2[HgI4] (4 -> 3 ions => FP rises!)", "", true]
      ])
    ]
  },

  {
    slug: "electrochemistry",
    overview: "Galvanic cells & salt bridge, Nernst equation & Gibbs/K links, concentration & Ag/AgCl electrodes, cell thermodynamics, conductance & Kohlrausch's law, electrolysis & Faraday's laws, preferential discharge & overpotential, commercial batteries, fuel cells, and corrosion.",
    flashcards: [
      fc(
        "Galvanic Cell, LOAN Rule & Salt Bridge",
        "Galvanic Cells",
        "State cell notation rules, the exact functions of a salt bridge, and the Gibbs-EMF-Equilibrium links.",
        "**LOAN**: **L**eft = **O**xidation = **A**node = **N**egative (electrons flow Anode $\\to$ Cathode externally!). $E^\\circ_{\\text{cell}} = E^\\circ_{\\text{cathode (red)}} - E^\\circ_{\\text{anode (red)}}$. $\\Delta G^\\circ = -n F E^\\circ_{\\text{cell}} = -2.303\\,RT\\log_{10} K_c$ ($F = 96487 \\approx 96500\\,\\text{C/mol}$). Salt bridge (agar-agar + inert $\\text{KCl}, \\text{KNO}_3,$ or $\\text{NH}_4\\text{NO}_3$ with equal cation/anion mobilities) completes circuit, maintains electrical neutrality, and minimizes liquid-junction potential!",
        [
          "NEVER use $\\text{KCl}$ in a salt bridge if the half-cells contain $\\text{Ag}^+, \\text{Pb}^{2+},$ or $\\text{Hg}_2^{2+}$ (insoluble chloride precipitates! Use $\\text{KNO}_3$ or $\\text{NH}_4\\text{NO}_3$ instead!).",
          "Remember $E^\\circ$ is an **INTENSIVE** property — multiplying a half-reaction by $2$ does NOT double $E^\\circ$, though it DOES double $\\Delta G^\\circ$!",
          "Combining two half-reactions to get a third half-reaction: ALWAYS add $\\Delta G^\\circ \\implies \\mathbf{E^\\circ_3 = \\frac{n_1 E^\\circ_1 + n_2 E^\\circ_2}{n_3}}$!"
        ],
        {
          formulas: [f("Standard EMF", "E^\\circ_{\\text{cell}} = E^\\circ_R - E^\\circ_L"), f("Gibbs-EMF Link", "\\Delta G^\\circ = -n F E^\\circ_{\\text{cell}} = -RT\\ln K_c"), f("Half-Cell Sum", "n_3 E^\\circ_3 = n_1 E^\\circ_1 + n_2 E^\\circ_2")],
          trap: "Adding $E^\\circ_1 + E^\\circ_2$ directly when combining $\\text{Fe}^{3+}\\to\\text{Fe}^{2+}$ and $\\text{Fe}^{2+}\\to\\text{Fe}$ to find $E^\\circ(\\text{Fe}^{3+}/\\text{Fe})$ — MUST weight by electron counts $n_1, n_2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Galvanic Cell", "High-Yield"]
        }
      ),
      fc(
        "Nernst Equation & Equilibrium Constant ($298\\,\\text{K}$)",
        "Nernst Equation",
        "Write the general Nernst equation, its $298\\,\\text{K}$ shortcut, and the Hydrogen electrode pH formula.",
        "$E_{\\text{cell}} = E^\\circ_{\\text{cell}} - \\frac{2.303 RT}{nF}\\log_{10} Q = E^\\circ_{\\text{cell}} - \\frac{0.0591}{n}\\log_{10} Q$ (at $298\\,\\text{K}$). At equilibrium ($E_{\\text{cell}} = 0, Q = K_c$): **$E^\\circ_{\\text{cell}} = \\frac{0.0591}{n}\\log_{10} K_c$**. Hydrogen electrode ($2\\text{H}^+ + 2e^- \\to \\text{H}_2$ at $p_{\\text{H}_2} = 1\\,\\text{bar}$): **$E_{\\text{red}} = -0.0591\\,\\text{pH}$**!",
        [
          "Check reduction potential of a single metal electrode ($\\text{M}^{n+} + ne^- \\to \\text{M}$): $E = E^\\circ + \\frac{0.0591}{n}\\log_{10}[\\text{M}^{n+}]$ (increasing $[\\text{M}^{n+}]$ increases $E_{\\text{red}}$!).",
          "Hydrogen electrode at non-unit gas pressure: $E_{\\text{red}} = -0.0591\\,\\text{pH} - \\frac{0.0591}{2}\\log_{10} p_{\\text{H}_2}$ (watch: at $\\text{pH} = 7$, $E_{\\text{red}} = -0.414\\,\\text{V}$!).",
          "Pure solids and pure liquids have activity $= 1$ and are OMITTED from reaction quotient $Q$."
        ],
        {
          formulas: [f("Nernst (298 K)", "E = E^\\circ - \\frac{0.0591}{n}\\log_{10} Q"), f("Equilibrium K", "\\log_{10} K_c = \\frac{n E^\\circ_{\\text{cell}}}{0.0591}"), f("H-Electrode", "E_{\\text{red}}(\\text{H}^+/\\text{H}_2) = -0.0591\\,\\text{pH}")],
          trap: "Putting reactants over products in $Q$ or forgetting the $1/2$ power on $p_{\\text{H}_2}$ when writing $n = 1$ for $\\text{H}^+ + e^- \\to \\frac{1}{2}\\text{H}_2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Nernst", "High-Yield"]
        }
      ),
      fc(
        "Concentration Cells, Metal-Insoluble Salt & Cell Thermodynamics",
        "Special Cells",
        "Write the EMF of electrolyte & gas concentration cells, the $\\text{Ag/AgCl/Cl}^-$ $K_{sp}$ link, and the Gibbs-Helmholtz cell formulas.",
        "Electrolyte concentration cell ($E^\\circ = 0$): **$E = \\frac{0.0591}{n}\\log_{10}\\frac{C_{\\text{cathode}}}{C_{\\text{anode}}}$** (spontaneous iff $C_c > C_a$!). $\\text{H}_2$ gas concentration cell (same pH): **$E = \\frac{0.0591}{2}\\log_{10}\\frac{p_{\\text{anode}}}{p_{\\text{cathode}}}$** (spontaneous iff $p_a > p_c$!). $\\text{Ag/AgCl/Cl}^-$ electrode: **$E^\\circ_{\\text{Cl}^-/\\text{AgCl}/\\text{Ag}} = E^\\circ_{\\text{Ag}^+/\\text{Ag}} + 0.0591\\log_{10} K_{sp}(\\text{AgCl})$**! Cell thermodynamics: **$\\Delta S = nF\\left(\\frac{\\partial E}{\\partial T}\\right)_P$** and **$\\Delta H = -nF\\left[E - T\\left(\\frac{\\partial E}{\\partial T}\\right)_P\\right]$**!",
        [
          "For a $\\text{H}_2$-electrode concentration cell at two different pH values ($p_1 = p_2 = 1\\,\\text{bar}$): $E_{\\text{cell}} = 0.0591(\\text{pH}_{\\text{anode}} - \\text{pH}_{\\text{cathode}})$ (spontaneous if $\\text{pH}_{\\text{anode}} > \\text{pH}_{\\text{cathode}}$, i.e. cathode is more acidic!).",
          "Since $\\text{AgCl}$ has tiny $K_{sp} \\sim 10^{-10}$, $\\log K_{sp} < 0 \\implies E^\\circ_{\\text{AgCl/Ag}} < E^\\circ_{\\text{Ag}^+/\\text{Ag}}$ ($0.22\\,\\text{V}$ vs $0.80\\,\\text{V}$!).",
          "Temperature coefficient $\\left(\\frac{\\partial E}{\\partial T}\\right)_P > 0 \\implies \\Delta S > 0$ (cell absorbs heat from surroundings while running!)."
        ],
        {
          formulas: [f("Concentration Cell", "E = \\frac{0.0591}{n}\\log_{10}\\frac{C_c}{C_a}"), f("AgCl Electrode", "E^\\circ_{\\text{AgCl}/\\text{Ag}} = E^\\circ_{\\text{Ag}^+/\\text{Ag}} + 0.0591\\log_{10} K_{sp}"), f("Cell Entropy", "\\Delta S = nF\\left(\\frac{\\partial E}{\\partial T}\\right)_P")],
          trap: "Reversing $C_c/C_a$ vs $p_a/p_c$ — for cation concentration cell, HIGHER concentration sits at the CATHODE; for $\\text{H}_2$ gas pressure cell, HIGHER pressure sits at the ANODE!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Nernst", "PYQ"]
        }
      ),
      fc(
        "Conductance, Conductivity ($\\kappa$) & Molar Conductivity ($\\Lambda_m$)",
        "Electrolytic Conductance",
        "Write the exact definitions, SI/CGS units, and dilution effects on $\\kappa$ and $\\Lambda_m$ for strong vs weak electrolytes.",
        "Conductance $G = \\frac{1}{R}$ ($\\text{S}$); cell constant $G^* = \\frac{l}{A}$ ($\\text{cm}^{-1}$ or $\\text{m}^{-1}$); conductivity $\\kappa = G \\cdot G^*$; molar conductivity **$\\Lambda_m = \\frac{\\kappa\\,(\\text{S cm}^{-1}) \\times 1000}{M}$** ($\\text{S cm}^2\\text{mol}^{-1}$) or $\\frac{\\kappa\\,(\\text{S m}^{-1})}{1000\\,M}$ ($\\text{S m}^2\\text{mol}^{-1}$); $\\Lambda_{\\text{eq}} = \\frac{\\Lambda_m}{n_f}$. On **DILUTION**: **$\\kappa$ ALWAYS DECREASES** (fewer ions per $\\text{cm}^3$!), whereas **$\\Lambda_m$ ALWAYS INCREASES**!",
        [
          "**Debye-Huckel-Onsager Equation** (strong electrolytes): $\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$ (linear plot of $\\Lambda_m$ vs $\\sqrt{c}$ with negative slope $-A$ — extrapolate to $c \\to 0$ to get $\\Lambda_m^\\circ$!).",
          "For **WEAK electrolytes** (like $\\text{CH}_3\\text{COOH}$): $\\Lambda_m$ vs $\\sqrt{c}$ curves **sharply upward** near $c \\to 0$ (huge jump in $\\alpha$!) and CANNOT be extrapolated linearly (must use Kohlrausch's law!).",
          "In water, $\\text{H}^+$ and $\\text{OH}^-$ have abnormally high ionic conductivities due to the **Grotthuss proton-hopping mechanism**!"
        ],
        {
          formulas: [f("Molar Conductivity (CGS)", "\\Lambda_m = \\frac{\\kappa \\times 1000}{M}\\;(\\text{S cm}^2\\text{mol}^{-1})"), f("Debye-Huckel-Onsager", "\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}")],
          trap: "Saying conductivity ($\\kappa$) increases on dilution — $\\kappa$ ALWAYS DECREASES on dilution, while $\\Lambda_m = \\kappa V$ INCREASES!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Conductance", "High-Yield"]
        }
      ),
      fc(
        "Kohlrausch's Law & Its 3 Quantitative Applications",
        "Kohlrausch's Law",
        "State Kohlrausch's Law of Independent Migration of Ions and write its 3 applications ($\\Lambda_m^\\circ$ of weak acid, $K_a$, and $K_{sp}$).",
        "At infinite dilution: **$\\Lambda_m^\\circ(A_x B_y) = x\\,\\lambda^\\circ(A^{y+}) + y\\,\\lambda^\\circ(B^{x-})$** (whereas for EQUIVALENT conductivity, NO stoichiometry multipliers: $\\Lambda_{\\text{eq}}^\\circ = \\lambda_{\\text{eq},+}^\\circ + \\lambda_{\\text{eq},-}^\\circ$!). Applications: (1) Weak electrolyte: $\\Lambda_m^\\circ(\\text{CH}_3\\text{COOH}) = \\Lambda_m^\\circ(\\text{CH}_3\\text{COONa}) + \\Lambda_m^\\circ(\\text{HCl}) - \\Lambda_m^\\circ(\\text{NaCl})$. (2) Degree of dissociation & $K_a$: **$\\alpha = \\frac{\\Lambda_m}{\\Lambda_m^\\circ}$**, **$K_a = \\frac{c\\Lambda_m^2}{\\Lambda_m^\\circ(\\Lambda_m^\\circ - \\Lambda_m)}$**. (3) Sparingly soluble salt: **$s = \\frac{\\kappa_{\\text{salt}} \\times 1000}{\\Lambda_m^\\circ}$** ($\\kappa_{\\text{salt}} = \\kappa_{\\text{sol}} - \\kappa_{\\text{water}}$!).",
        [
          "Watch equivalent vs molar trap: $\\Lambda_m^\\circ(\\text{Al}_2(\\text{SO}_4)_3) = 2\\lambda_m^\\circ(\\text{Al}^{3+}) + 3\\lambda_m^\\circ(\\text{SO}_4^{2-})$, while $\\Lambda_{\\text{eq}}^\\circ(\\text{Al}_2(\\text{SO}_4)_3) = \\frac{1}{6}\\Lambda_m^\\circ = \\frac{1}{3}\\lambda_m^\\circ(\\text{Al}^{3+}) + \\frac{1}{2}\\lambda_m^\\circ(\\text{SO}_4^{2-})$!",
          "Always subtract $\\kappa_{\\text{water}}$ from $\\kappa_{\\text{solution}}$ when computing solubility of sparingly soluble salts like $\\text{AgCl}$ or $\\text{BaSO}_4$!",
          "For $\\text{BaSO}_4$ ($AB$ salt): $K_{sp} = s^2$; for $\\text{PbI}_2$ ($AB_2$): $K_{sp} = 4s^3$."
        ],
        {
          formulas: [f("Kohlrausch (Molar)", "\\Lambda_m^\\circ(A_x B_y) = x\\lambda^\\circ_+ + y\\lambda^\\circ_-"), f("Weak Acid Ka", "K_a = \\frac{c\\Lambda_m^2}{\\Lambda_m^\\circ(\\Lambda_m^\\circ - \\Lambda_m)}"), f("Salt Solubility", "s = \\frac{(\\kappa_{\\text{sol}} - \\kappa_{\\text{H}_2\\text{O}})\\times 1000}{\\Lambda_m^\\circ}")],
          trap: "Using $\\Lambda_m^\\circ(\\text{Ba(OH)}_2) + \\Lambda_m^\\circ(\\text{NH}_4\\text{Cl}) - \\Lambda_m^\\circ(\\text{BaCl}_2)$ without multiplying $\\text{NH}_4\\text{Cl}$ by $2$ and dividing the final result by $2$ to get $\\Lambda_m^\\circ(\\text{NH}_4\\text{OH})$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Kohlrausch", "PYQ"]
        }
      ),
      fc(
        "Faraday's Laws of Electrolysis",
        "Electrolysis",
        "Write Faraday's 1st and 2nd Laws, the charge of 1 Faraday, and how current efficiency $\\eta$ enters mass deposited.",
        "**1st Law**: $w = Z Q = Z I t = \\frac{E}{F} I t = \\frac{M I t}{n_f \\times 96500}$ ($1\\,\\text{F} = N_A e \\approx 96500\\,\\text{C}$ deposits $1\\,\\text{gram-equivalent}$!). With current efficiency $\\eta$: $w = \\eta\\frac{M I t}{n_f F}$. **2nd Law** (same $Q$ in series cells): **$\\frac{w_1}{E_1} = \\frac{w_2}{E_2}$** (equal equivalents deposited at EVERY electrode in series!).",
        [
          "Quick mole counts per $1\\,\\text{F}$ ($1\\,\\text{mol } e^-$): deposits $1\\,\\text{mol Ag}$, $\\frac{1}{2}\\,\\text{mol Cu}$, $\\frac{1}{3}\\,\\text{mol Al}$; evolves $\\frac{1}{2}\\,\\text{mol H}_2$ ($11.2\\,\\text{L}$ STP), $\\frac{1}{2}\\,\\text{mol Cl}_2$ ($11.2\\,\\text{L}$), and **$\\frac{1}{4}\\,\\text{mol O}_2$ ($5.6\\,\\text{L}$ STP)**!",
          "Redox Faraday shortcuts: $1\\,\\text{mol MnO}_4^- \\to \\text{Mn}^{2+}$ needs **$5\\,\\text{F}$**; $1\\,\\text{mol Cr}_2\\text{O}_7^{2-} \\to 2\\text{Cr}^{3+}$ needs **$6\\,\\text{F}$**; $1\\,\\text{mol H}_2\\text{O} \\to \\frac{1}{2}\\text{O}_2$ needs **$2\\,\\text{F}$**!",
          "Electrochemical equivalent $Z = \\frac{E}{96500} = \\frac{M}{n_f \\times 96500}\\,\\text{g/C}$."
        ],
        {
          formulas: [f("Faraday 1st Law", "w = \\frac{M I t}{n_f F}"), f("Faraday 2nd Law", "\\frac{w_1}{E_1} = \\frac{w_2}{E_2} = \\frac{Q}{F}")],
          trap: "Using $n_f = 2$ instead of **$n_f = 4$** for $\\text{O}_2$ gas ($2\\text{H}_2\\text{O} \\to \\text{O}_2 + 4\\text{H}^+ + 4e^-$ $\\Rightarrow 1\\,\\text{F}$ evolves only $5.6\\,\\text{L O}_2$, NOT $11.2\\,\\text{L}$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Faraday", "High-Yield"]
        }
      ),
      fc(
        "Products of Electrolysis & Overpotential Traps",
        "Electrolysis",
        "Predict the exact cathode & anode products (and pH shift!) for all 6 classic NCERT electrolysis cases.",
        "Cathode favors HIGHER $E^\\circ_{\\text{red}}$; Anode favors LOWER $E^\\circ_{\\text{red}}$ (except overpotential!). 1) **Molten NaCl**: Na + $\\text{Cl}_2$. 2) **Aq. NaCl (Pt)**: $\\text{H}_2$ (cathode) + **$\\text{Cl}_2$ (anode, due to $\\text{O}_2$ overpotential!)**, solution turns **BASIC** ($\\text{NaOH}$). 3) **Aq. $\\text{CuSO}_4$ (Pt)**: Cu + $\\text{O}_2$, solution turns **ACIDIC** ($\\text{H}_2\\text{SO}_4$). 4) **Aq. $\\text{CuSO}_4$ (Cu electrodes)**: Cu plates cathode, **Cu dissolves at anode** (concentration unchanged!). 5) **Dil. $\\text{H}_2\\text{SO}_4$ (Pt)**: $\\text{H}_2$ + $\\text{O}_2$. 6) **Conc. $\\text{H}_2\\text{SO}_4$ (Pt, high $J$)**: $\\text{H}_2$ + **$\\text{S}_2\\text{O}_8^{2-}$ (peroxodisulfate!)**!",
        [
          "Aq. $\\text{AgNO}_3$ with **Pt electrodes**: Ag (cathode) + $\\text{O}_2$ (anode); with **Ag electrodes**: Ag plates cathode, Ag dissolves at anode!",
          "Active metals ($\text{Na}^+, \text{K}^+, \text{Ca}^{2+}, \text{Mg}^{2+}, \text{Al}^{3+}$) NEVER deposit from aqueous solution at a Pt cathode ($\\text{H}_2\\text{O}$ reduces to $\\text{H}_2$ instead!) — EXCEPT at a **Mercury (Hg) cathode**, where high $\\text{H}_2$ overpotential forms Na-amalgam!",
          "At anode, polyatomic oxyanions ($\\text{SO}_4^{2-}, \\text{NO}_3^-, \\text{PO}_4^{3-}, \\text{F}^-$) are NOT oxidized in dilute water ($\\text{H}_2\\text{O} \\to \\text{O}_2$ instead!)."
        ],
        {
          formulas: [f("Conc H2SO4 Anode", "2\\text{SO}_4^{2-} \\rightarrow \\text{S}_2\\text{O}_8^{2-} + 2e^-")],
          trap: "Predicting $\\text{O}_2$ at the anode during electrolysis of aqueous $\\text{NaCl}$ (brine) — $\\text{O}_2$ overpotential causes **$\\text{Cl}_2$** to evolve instead!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Electrolysis", "PYQ"]
        }
      ),
      fc(
        "Primary Batteries: Dry Cell vs Mercury Cell",
        "Batteries",
        "Compare anode, cathode, electrolyte, voltage, and key NCERT features of the Dry (Leclanche) cell and Mercury cell.",
        "**Dry Cell ($\\sim 1.5\\,\\text{V}$)**: Anode = **Zn container**; Cathode = **Carbon (graphite) rod** surrounded by powdered $\\text{MnO}_2 + \\text{C}$; Electrolyte = moist paste of $\\text{NH}_4\\text{Cl} + \\text{ZnCl}_2$ (Mn drops $+4 \\to +3$ in $\\text{MnO(OH)}$, $\\text{NH}_3$ forms $[\\text{Zn(NH}_3)_4]^{2+}$; corrodes slowly even when idle because $\\text{NH}_4\\text{Cl}$ is acidic!). **Mercury Cell ($\\mathbf{1.35\\,\\text{V}}$ CONSTANT!)**: Anode = **Zn-Hg amalgam**; Cathode = **paste of HgO + C**; Electrolyte = **KOH + ZnO**. Overall: $\\text{Zn(Hg)} + \\text{HgO}(s) \\to \\text{ZnO}(s) + \\text{Hg}(l)$!",
        [
          "WHY Mercury cell maintains a strictly **CONSTANT $1.35\\,\\text{V}$** throughout its life: the overall cell reaction involves **NO IONS in solution** whose concentrations can change (so $Q = 1$ always!)!",
          "Primary batteries are non-rechargeable (reactions occur only once until dead).",
          "Mercury cells are used in low-current devices like hearing aids and watches."
        ],
        {
          formulas: [f("Mercury Cell Overall", "\\text{Zn(Hg)} + \\text{HgO}(s) \\rightarrow \\text{ZnO}(s) + \\text{Hg}(l)\\;(1.35\\,\\text{V const})")],
          trap: "Writing $\\text{Mn}^{2+}$ as the cathode product of a dry cell — in a dry cell, $\\text{MnO}_2$ ($+4$) reduces only to **$\\text{MnO(OH)}$ ($+3$)**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Batteries", "NCERT"]
        }
      ),
      fc(
        "Secondary Batteries: Lead Storage & Ni-Cd Cells",
        "Batteries",
        "Write the exact discharging & recharging chemistry of the Lead Storage Battery and the overall reaction of the Nickel-Cadmium cell.",
        "**Lead Storage Battery**: Anode = **spongy Pb**, Cathode = **Pb grid packed with $\\text{PbO}_2$**, Electrolyte = **$38\\%$ $\\text{H}_2\\text{SO}_4$** ($\\rho \\approx 1.3\\,\\text{g/mL}$). **Discharging**: $\\text{Pb}(s) + \\text{PbO}_2(s) + 2\\text{H}_2\\text{SO}_4(aq) \\to 2\\text{PbSO}_4(s) + 2\\text{H}_2\\text{O}(l)$ (**BOTH electrodes form solid $\\text{PbSO}_4$**, $\\text{H}_2\\text{SO}_4$ is consumed, so electrolyte **density DROPS**!). **Recharging**: exact reverse (regenerates $\\text{Pb}, \\text{PbO}_2,$ and $\\text{H}_2\\text{SO}_4$, density rises!). **Ni-Cd cell**: $\\text{Cd}(s) + 2\\text{Ni(OH)}_3(s) \\to \\text{CdO}(s) + 2\\text{Ni(OH)}_2(s) + \\text{H}_2\\text{O}(l)$ (longer life than lead battery, more expensive).",
        [
          "Watch oxidation states during discharge of Lead battery: Anode Pb ($0 \\to +2$); Cathode $\\text{PbO}_2$ ($+4 \\to +2$) — classic comproportionation!",
          "Each lead-acid cell delivers $\\sim 2\\,\\text{V}$ (a $12\\,\\text{V}$ car battery wires $6$ cells in series).",
          "During discharge, $2\\,\\text{F}$ of charge consumes $2\\,\\text{mol H}_2\\text{SO}_4$ ($1\\,\\text{mol H}_2\\text{SO}_4$ per Faraday!)."
        ],
        {
          formulas: [f("Lead Storage Discharge", "\\text{Pb} + \\text{PbO}_2 + 2\\text{H}_2\\text{SO}_4 \\underset{\\text{charge}}{\\overset{\\text{discharge}}{\\rightleftharpoons}} 2\\text{PbSO}_4 + 2\\text{H}_2\\text{O}")],
          trap: "Thinking $\\text{H}_2\\text{SO}_4$ concentration rises during discharging — acid is CONSUMED during discharge (so density drops!) and regenerated during charging!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Batteries", "High-Yield"]
        }
      ),
      fc(
        "Fuel Cells & Electrochemical Corrosion (Rusting)",
        "Fuel Cells & Corrosion",
        "Write the $\\text{H}_2$-$\\text{O}_2$ fuel cell reactions, efficiency formula, and the electrochemical mechanism + prevention of iron rusting.",
        "**$\\text{H}_2$-$\\text{O}_2$ Fuel Cell** (Apollo spacecraft; porous C + Pt/Pd catalyst, aq. $\\text{NaOH/KOH}$): Anode $2\\text{H}_2 + 4\\text{OH}^- \\to 4\\text{H}_2\\text{O} + 4e^-$; Cathode $\\text{O}_2 + 2\\text{H}_2\\text{O} + 4e^- \\to 4\\text{OH}^-$; Net $2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$. Thermodynamic efficiency **$\\eta = \\frac{\\Delta G}{\\Delta H}\\times 100\\%$** ($\\sim 70\\%$, far above thermal plants $\\sim 40\\%$!). **Rusting of Iron**: Anode $2\\text{Fe} \\to 2\\text{Fe}^{2+} + 4e^-$ ($-0.44\\,\\text{V}$); Cathode $\\text{O}_2 + 4\\text{H}^+ + 4e^- \\to 2\\text{H}_2\\text{O}$ ($+1.23\\,\\text{V}$, $E^\\circ_{\\text{cell}} = 1.67\\,\\text{V}$!); atmospheric $\\text{O}_2$ further oxidizes $\\text{Fe}^{2+}$ to hydrated rust **$\\text{Fe}_2\\text{O}_3\\cdot x\\text{H}_2\\text{O}$**!",
        [
          "Why **basic (alkaline) medium** ($\text{pH} > 9$) inhibits iron rusting: lowers $[\\text{H}^+]$, slowing the cathodic reduction of $\\text{O}_2$!",
          "Sacrificial protection (cathodic protection): coating or wiring iron to a MORE active metal (lower $E^\\circ$, e.g. **Zn galvanization** or **Mg blocks**) makes Zn/Mg corrode preferentially as the anode while keeping Fe intact as cathode — even if the Zn coat is scratched!",
          "By contrast, tin-plating (Sn has higher $E^\\circ$ than Fe) protects ONLY while intact — once scratched, Fe corrodes FASTER!"
        ],
        {
          formulas: [f("Fuel Cell Efficiency", "\\eta = \\frac{\\Delta G}{\\Delta H}\\times 100\\%"), f("Rusting Cell EMF", "E^\\circ_{\\text{rust}} = 1.23 - (-0.44) = 1.67\\,\\text{V}")],
          trap: "Using $\\frac{\\Delta H}{\\Delta G}$ instead of $\\frac{\\Delta G}{\\Delta H}$ for fuel cell efficiency!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Fuel Cell", "Corrosion"]
        }
      ),
      fc(
        "Conductometric Titration Curves",
        "Conductance Applications",
        "Sketch the conductance ($G$) vs volume of base ($V$) curves for SA vs SB, WA vs SB, SA vs WB, and WA vs WB.",
        "1) **SA ($\text{HCl}$) + SB ($\text{NaOH}$)**: V-shaped — drops steeply (fast $\\text{H}^+$ replaced by slower $\\text{Na}^+$), hits sharp minimum at equivalence, then rises steeply (excess fast $\\text{OH}^-$)! 2) **WA ($\\text{AcOH}$) + SB ($\text{NaOH}$)**: starts low, dips slightly then rises gently (poorly ionized acid $\\to$ ionized salt), then rises **steeply** past equivalence! 3) **SA + WB ($\\text{NH}_4\\text{OH}$)**: drops steeply, then becomes **FLAT / horizontal** past equivalence (excess weak $\\text{NH}_4\\text{OH}$ barely ionizes!).",
        [
          "Why $\\text{H}^+$ ($349.6$) and $\\text{OH}^-$ ($199.1\\,\\text{S cm}^2\\text{mol}^{-1}$) dominate slope changes: their Grotthuss mobilities are $3$–$7\\times$ faster than ordinary ions like $\\text{Na}^+$ ($50.1$) or $\\text{Cl}^-$ ($76.3$)!",
          "For **WA + WB**: rises gently (salt forms), then flattens horizontally past equivalence (conductometry CAN detect WA+WB end-point even where visual indicators fail!).",
          "Precipitation titration (e.g. $\\text{AgNO}_3 + \\text{KCl} \\to \\text{AgCl}\\downarrow + \\text{KNO}_3$): flat until equivalence ($\\text{Ag}^+$ swapped for similar-mobility $\\text{K}^+$), then rises sharply!"
        ],
        {
          formulas: [f("Ion Mobility Order", "\\lambda^\\circ(\\text{H}^+) > \\lambda^\\circ(\\text{OH}^-) \\gg \\lambda^\\circ(\\text{other ions})")],
          trap: "Drawing a V-shape for Weak Acid + Strong Base — weak acid starts at very LOW conductance, so conductance mostly RISES (gentle slope before eq. pt., steep slope after!)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Conductance", "Graphs"]
        }
      )
    ],
    notes: [
      note(
        "Galvanic Cells, Nernst Equation & Special Cells",
        [
          "LOAN: Left = Oxidation = Anode = Negative; $E^\\circ_{\\text{cell}} = E^\\circ_R - E^\\circ_L$; $\\Delta G^\\circ = -nFE^\\circ_{\\text{cell}} = -2.303 RT\\log K_c$; combine half-cells via $n_3 E^\\circ_3 = n_1 E^\\circ_1 + n_2 E^\\circ_2$!",
          "Salt bridge uses $\\text{KCl}/\\text{KNO}_3/\\text{NH}_4\\text{NO}_3$ (never $\\text{KCl}$ with $\\text{Ag}^+, \\text{Pb}^{2+}, \\text{Hg}_2^{2+}$).",
          "Nernst ($298\\,\\text{K}$): $E = E^\\circ - \\frac{0.0591}{n}\\log_{10} Q$; $\\text{H}^+/\\text{H}_2$ ($1\\,\\text{bar}$) has $E_{\\text{red}} = -0.0591\\,\\text{pH}$.",
          "Concentration cells: electrolyte $E = \\frac{0.0591}{n}\\log(C_c/C_a)$; $\\text{H}_2$ gas $E = \\frac{0.0591}{2}\\log(p_a/p_c)$. $\\text{AgCl/Ag}$: $E^\\circ = E^\\circ_{\\text{Ag}^+/\\text{Ag}} + 0.0591\\log K_{sp}$.",
          "Thermodynamics: $\\Delta S = nF(\\partial E/\\partial T)_P$ and $\\Delta H = -nF[E - T(\\partial E/\\partial T)_P]$."
        ],
        {
          highYield: true,
          values: [v("1 Faraday", "96500 C / mol e-"), v("2.303 RT / F at 298 K", "0.0591 V")],
          formulas: [f("Nernst", "E = E^\\circ - \\frac{0.0591}{n}\\log_{10} Q"), f("Cell Entropy", "\\Delta S = nF\\left(\\frac{\\partial E}{\\partial T}\\right)_P")]
        }
      ),
      note(
        "Conductance & Kohlrausch's Law",
        [
          "$\\kappa = G \\cdot G^*$ ($G^* = l/A$); $\\Lambda_m = \\frac{\\kappa\\times 1000}{M}$ ($\\text{S cm}^2\\text{mol}^{-1}$). On dilution: **$\\kappa$ decreases**, **$\\Lambda_m$ increases**.",
          "Debye-Huckel-Onsager (strong): $\\Lambda_m = \\Lambda_m^\\circ - A\\sqrt{c}$ (linear); weak electrolytes curve sharply upward near $c \\to 0$.",
          "Kohlrausch: $\\Lambda_m^\\circ(A_x B_y) = x\\lambda^\\circ_+ + y\\lambda^\\circ_-$; $\\alpha = \\Lambda_m / \\Lambda_m^\\circ$; $K_a = \\frac{c\\Lambda_m^2}{\\Lambda_m^\\circ(\\Lambda_m^\\circ - \\Lambda_m)}$; solubility $s = \\frac{(\\kappa_{\\text{sol}} - \\kappa_{\\text{H}_2\\text{O}})\\times 1000}{\\Lambda_m^\\circ}$."
        ],
        {
          highYield: true,
          values: [v("Dilution Effect", "kappa decreases, Lambda_m increases"), v("Fastest Ions", "H+ and OH- (Grotthuss hopping)")],
          formulas: [f("Molar Conductivity", "\\Lambda_m = \\frac{\\kappa\\times 1000}{M}"), f("Solubility", "s = \\frac{\\kappa_{\\text{salt}}\\times 1000}{\\Lambda_m^\\circ}")]
        }
      ),
      note(
        "Electrolysis, Faraday's Laws, Batteries & Corrosion",
        [
          "Faraday 1st: $w = \\frac{M I t}{n_f F}$; 2nd (series): $\\frac{w_1}{E_1} = \\frac{w_2}{E_2}$; $1\\,\\text{F}$ evolves $11.2\\,\\text{L H}_2/\\text{Cl}_2$ and **$5.6\\,\\text{L O}_2$** at STP.",
          "Electrolysis products: aq. NaCl (Pt) $\\to \\text{H}_2 + \\text{Cl}_2$ ($\\text{O}_2$ overpotential!); aq. $\\text{CuSO}_4$ (Pt) $\\to \\text{Cu} + \\text{O}_2$; conc. $\\text{H}_2\\text{SO}_4$ (Pt) $\\to \\text{H}_2 + \\text{S}_2\\text{O}_8^{2-}$.",
          "Batteries: Dry cell ($1.5\\,\\text{V}$, Zn + $\\text{MnO}_2 \\to \\text{MnO(OH)}$); Mercury cell (constant $1.35\\,\\text{V}$, no ions in overall reaction); Lead storage ($\\text{Pb} + \\text{PbO}_2 + 2\\text{H}_2\\text{SO}_4 \\rightleftharpoons 2\\text{PbSO}_4 + 2\\text{H}_2\\text{O}$, density drops on discharge).",
          "Fuel cell efficiency $\\eta = \\frac{\\Delta G}{\\Delta H}\\times 100\\%$; iron rusting ($E^\\circ = 1.67\\,\\text{V}$) inhibited by alkaline medium and sacrificial Zn/Mg anodes."
        ],
        {
          highYield: true,
          values: [v("1 F of O2 at STP", "0.25 mol = 5.6 L"), v("Mercury Cell Voltage", "Constant 1.35 V")],
          formulas: [f("Faraday", "w = \\frac{M I t}{n_f F}"), f("Fuel Efficiency", "\\eta = \\frac{\\Delta G}{\\Delta H}\\times 100\\%")]
        }
      )
    ],
    mindMap: [
      branch("Galvanic & Nernst", "Cell EMF, Gibbs & concentration cells", [
        ["LOAN & Half-Cell Sum", "dG deg = -nFE deg; weight E deg by n", "n_3 E^\\circ_3 = n_1 E^\\circ_1 + n_2 E^\\circ_2", true],
        ["Nernst & Special", "E = E0 - (0.0591/n) log Q; E(H) = -0.0591 pH", "E = E^\\circ - \\frac{0.0591}{n}\\log_{10} Q", true]
      ]),
      branch("Conductance & Kohlrausch", "Dilution, weak acids & Ksp", [
        ["Dilution Rules", "kappa drops, Lambda_m rises; Onsager linear for strong", "\\Lambda_m = \\frac{\\kappa\\times 1000}{M}", true],
        ["Kohlrausch Apps", "Weak Lambda_m0, Ka, and salt solubility s", "s = \\frac{\\kappa_{\\text{salt}}\\times 1000}{\\Lambda_m^\\circ}", true]
      ]),
      branch("Electrolysis & Batteries", "Faraday, overpotential & commercial cells", [
        ["Faraday & Products", "w = MIt/(n_f F); brine gives Cl2; conc H2SO4 gives S2O8^2-", "w = \\frac{M I t}{n_f F}", true],
        ["Batteries & Corrosion", "Hg cell const 1.35 V; Pb battery consumes H2SO4; Zn protects Fe", "\\eta = \\frac{\\Delta G}{\\Delta H}\\times 100\\%", true]
      ])
    ]
  },

  {
    slug: "chemical-kinetics",
    overview: "Reaction rates, order vs molecularity, zero/first/second/nth-order integrated laws & half-lives, gas-pressure/titration/polarimetry kinetics, parallel/sequential/reversible 1st-order, pseudo-first-order, mechanisms & SSA, Arrhenius equation, catalysis, and collision theory.",
    flashcards: [
      fc(
        "Rate of Reaction vs Rate of Disappearance",
        "Rate Expressions",
        "For $aA + bB \\to cC + dD$, relate the overall reaction rate to individual disappearance/appearance rates.",
        "$r = -\\frac{1}{a}\\frac{d[A]}{dt} = -\\frac{1}{b}\\frac{d[B]}{dt} = +\\frac{1}{c}\\frac{d[C]}{dt} = +\\frac{1}{d}\\frac{d[D]}{dt}$. Notice: **Rate of disappearance of $A$** is simply $-\\frac{d[A]}{dt} = a \\cdot r$ (NO division by $a$!)!",
        [
          "Example ($\\text{N}_2 + 3\\text{H}_2 \\to 2\\text{NH}_3$): Rate of disappearance of $\\text{H}_2$ is $\\frac{3}{2} \\times$ Rate of formation of $\\text{NH}_3$!",
          "Rate of disappearance and rate of appearance are ALWAYS reported as POSITIVE numbers.",
          "Average rate uses finite $\\Delta[A]/\\Delta t$; instantaneous rate uses tangent slope $d[A]/dt$."
        ],
        {
          formulas: [f("Stoichiometric Rate", "r = -\\frac{1}{a}\\frac{d[A]}{dt} = +\\frac{1}{c}\\frac{d[C]}{dt}")],
          trap: "Dividing $-d[A]/dt$ by stoichiometric coefficient $a$ when the question specifically asks for 'rate of disappearance of A' instead of 'rate of reaction'!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Trap"]
        }
      ),
      fc(
        "Order vs Molecularity & Units of Rate Constant ($k$)",
        "Order & Molecularity",
        "Contrast Order vs Molecularity and write the universal unit formula for an $n^{\\text{th}}$-order rate constant $k$.",
        "**Order**: experimental sum of rate-law exponents ($x + y$); can be $0$, integer, fractional, or negative; applies to elementary & complex reactions. **Molecularity**: theoretical count of colliding molecules in an **elementary** step; strictly positive integer ($1, 2, 3$ — never $0$, fractional, negative, or $> 3$!). **Units of $k$**: **$(\\text{mol L}^{-1})^{1 - n}\\text{s}^{-1}$** (or $\\text{atm}^{1 - n}\\text{s}^{-1}$ for gases)!",
        [
          "Quick unit check: Zero-order ($n=0$): $\\text{mol L}^{-1}\\text{s}^{-1}$; First-order ($n=1$): **$\\text{s}^{-1}$** (independent of concentration unit!); Second-order ($n=2$): $\\text{L mol}^{-1}\\text{s}^{-1}$!",
          "In a complex multi-step reaction, molecularity of the OVERALL reaction is meaningless — only the molecularity of each individual elementary step (especially the **RDS**) is defined!",
          "Pro-tip: you can often read off the reaction order $n$ directly from the units of $k$ given in a JEE question!"
        ],
        {
          formulas: [f("Units of k", "[k] = (\\text{mol L}^{-1})^{1 - n}\\text{s}^{-1}")],
          trap: "Assuming rate exponents equal balanced stoichiometric coefficients (true ONLY for single-step elementary reactions!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "NCERT"]
        }
      ),
      fc(
        "Zero-Order Reactions",
        "Integrated Rate Laws",
        "Write all integrated equations, half-life, completion time, graphs, and classic examples of a zero-order reaction.",
        "Rate $= k$ (independent of $[A]$!). **$[A]_t = [A]_0 - kt$**; **$t_{1/2} = \\frac{[A]_0}{2k} \\propto [A]_0$**; **100% completion time $t_{100\\%} = \\frac{[A]_0}{k} = 2\\,t_{1/2}$**! Graphs: $[A]_t$ vs $t$ is a straight line with slope $-k$; Rate vs $[A]$ is a horizontal line; $t_{1/2}$ vs $[A]_0$ is a straight line through origin with slope $\\frac{1}{2k}$.",
        [
          "Classic NCERT zero-order examples: (1) Decomposition of gaseous $\\text{NH}_3$ on hot **Pt** surface at high pressure; (2) Thermal decomposition of $\\text{HI}$ on **Au** surface; (3) Enzyme-catalyzed reactions at high substrate saturation; (4) Photochemical $\\text{H}_2 + \\text{Cl}_2 \\xrightarrow{h\\nu} 2\\text{HCl}$ over water.",
          "Amount reacted in equal time intervals is constant ($x = kt$): $t_{75\\%} = 1.5\\,t_{50\\%}$!",
          "A zero-order reaction DOES reach $100\\%$ completion in finite time ($2 t_{1/2}$)."
        ],
        {
          formulas: [f("Zero-Order", "[A]_t = [A]_0 - kt,\\quad t_{1/2} = \\frac{[A]_0}{2k},\\quad t_{100\\%} = 2 t_{1/2}")],
          trap: "Saying zero-order reactions never go to completion like first-order reactions — zero-order finishes completely at $t = [A]_0 / k = 2t_{1/2}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Zero Order", "Formula"]
        }
      ),
      fc(
        "First-Order Reactions & Benchmark Time Ratios",
        "Integrated Rate Laws",
        "Write all forms of the first-order rate law, half-life, mean life, and the 5 must-memorize JEE completion-time ratios.",
        "$k = \\frac{2.303}{t}\\log_{10}\\frac{[A]_0}{[A]_t}$, $[A]_t = [A]_0 e^{-kt}$, **$t_{1/2} = \\frac{\\ln 2}{k} = \\frac{0.693}{k}$** (INDEPENDENT of $[A]_0$!), average life $\\tau = \\frac{1}{k} = 1.44\\,t_{1/2}$. **Must-know ratios**: **$t_{75\\%} = 2\\,t_{50\\%}$**; **$t_{87.5\\%} = 3\\,t_{50\\%}$**; **$t_{93.75\\%} = 4\\,t_{50\\%}$**; **$t_{99\\%} = 2\\,t_{90\\%} \\approx 6.64\\,t_{50\\%}$**; **$t_{99.9\\%} = 3\\,t_{90\\%} \\approx 10\\,t_{50\\%}$**!",
        [
          "Graphs: $\\ln[A]_t$ vs $t$ is linear with slope **$-k$**; $\\log_{10}[A]_t$ vs $t$ is linear with slope **$-\\frac{k}{2.303}$**; $t_{1/2}$ vs $[A]_0$ is horizontal!",
          "Watch stoichiometry in $2A \\to B$! If rate law is written $-\\frac{1}{2}\\frac{d[A]}{dt} = k[A]$, then $-\\frac{d[A]}{dt} = 2k[A] \\implies \\mathbf{t_{1/2} = \\frac{\\ln 2}{2k}}$ (always check whether $k$ is defined for $r$ or for $-d[A]/dt$!)!",
          "Pseudo-first-order reactions: bimolecular ($M = 2$) reactions where one reactant is in huge excess (e.g. acid hydrolysis of **ethyl acetate**, **inversion of cane sugar** $\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O}$)."
        ],
        {
          formulas: [f("First-Order", "k = \\frac{2.303}{t}\\log_{10}\\frac{a}{a - x},\\quad t_{1/2} = \\frac{0.693}{k}"), f("Key Ratios", "t_{75\\%} = 2t_{50\\%},\\; t_{99\\%} = 2t_{90\\%},\\; t_{99.9\\%} \\approx 10t_{50\\%}")],
          trap: "Forgetting the factor of $2$ in $t_{1/2} = \\frac{0.693}{2k}$ when a first-order reaction is written as $2A \\to \\text{products}$ with $r = -\\frac{1}{2}\\frac{d[A]}{dt} = k[A]$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["First Order", "High-Yield"]
        }
      ),
      fc(
        "General $n^{\\text{th}}$-Order & Half-Life Order Determination",
        "Integrated Rate Laws",
        "Write the general $n^{\\text{th}}$-order integrated law ($n \\ne 1$), the half-life scaling law, and the exact $n$ formula from two half-lives.",
        "For $n \\ne 1$: **$\\frac{1}{[A]_t^{n-1}} - \\frac{1}{[A]_0^{n-1}} = (n - 1)kt$** (for $n = 2$: $\\frac{1}{[A]_t} - \\frac{1}{[A]_0} = kt$, $t_{1/2} = \\frac{1}{k[A]_0}$, and $t_{75\\%} = 3\\,t_{50\\%}$!). Universal scaling: **$t_{1/2} \\propto [A]_0^{1 - n}$**! Given two runs $(a_1, t_{1/2,1})$ and $(a_2, t_{1/2,2})$: **$n = 1 + \\frac{\\log(t_{1/2,1} / t_{1/2,2})}{\\log(a_2 / a_1)}$**!",
        [
          "Quick check of $t_{1/2} \\propto a^{1 - n}$: $n = 0 \\implies t_{1/2} \\propto a$; $n = 1 \\implies t_{1/2} \\propto a^0$ (const); $n = 2 \\implies t_{1/2} \\propto a^{-1}$; $n = 3 \\implies t_{1/2} \\propto a^{-2}$!",
          "Watch $t_{75\\%} / t_{50\\%}$ fingerprint across orders: Zero-order $= 1.5$; First-order $= 2.0$; Second-order $= 3.0$!",
          "Ostwald Isolation Method finds partial orders ($x, y$) by keeping all reactants except one in large excess."
        ],
        {
          formulas: [f("General nth Order", "\\frac{1}{[A]_t^{n-1}} - \\frac{1}{[A]_0^{n-1}} = (n - 1)kt"), f("Half-Life Scaling", "t_{1/2} \\propto [A]_0^{1 - n}"), f("Order from t1/2", "n = 1 + \\frac{\\log(t_1 / t_2)}{\\log(a_2 / a_1)}")],
          trap: "Writing $t_{1/2} \\propto [A]_0^{n - 1}$ instead of $[A]_0^{1 - n}$ (sign of exponent flipped!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Order", "PYQ"]
        }
      ),
      fc(
        "Monitoring First-Order Reactions: Pressure, Titration & Polarimetry",
        "Experimental Kinetics",
        "Write the exact first-order $k$ formulas using (1) total gas pressure $P_t$, (2) optical rotation $r_t$, and (3) titration volume $V_t$.",
        "1) **Gas decomposition** $A(g) \\to nB(g)$ (initial $P_0$, total at $t$ is $P_t$): **$k = \\frac{2.303}{t}\\log\\frac{(n - 1)P_0}{nP_0 - P_t}$** (for $A \\to B + C$, $n = 2 \\implies \\frac{P_0}{2P_0 - P_t}$; if $P_\\infty$ is given: $\\frac{P_\\infty - P_0}{P_\\infty - P_t}$!). 2) **Optical rotation** (sucrose inversion): **$k = \\frac{2.303}{t}\\log\\frac{r_0 - r_\\infty}{r_t - r_\\infty}$**! 3) **Titration**: (a) titrant reacts ONLY with reactant (e.g. $\\text{H}_2\\text{O}_2$ with $\\text{KMnO}_4$): $\\frac{V_0}{V_t}$; (b) titrant measures growing acid product + fixed catalyst (ester hydrolysis with $\\text{NaOH}$): **$\\frac{V_\\infty - V_0}{V_\\infty - V_t}$**!",
        [
          "Check $\\text{N}_2\\text{O}_5(g) \\to 2\\text{NO}_2(g) + \\frac{1}{2}\\text{O}_2(g)$: $n = 2.5 \\implies \\frac{(n - 1)P_0}{nP_0 - P_t} = \\frac{1.5 P_0}{2.5 P_0 - P_t} = \\frac{3P_0}{5P_0 - 2P_t}$!",
          "Watch signs in sucrose inversion: $r_0 > 0$ (dextro sucrose) and $r_\\infty < 0$ (laevo invert sugar), so $r_0 - r_\\infty = r_0 + |r_\\infty|$!",
          "Universal linear-property rule for ANY property $X$ that varies linearly with extent of reaction: $\\frac{a}{a - x} = \\frac{X_\\infty - X_0}{X_\\infty - X_t}$!"
        ],
        {
          formulas: [f("Gas Pressure (1 -> n)", "k = \\frac{2.303}{t}\\log\\frac{(n - 1)P_0}{nP_0 - P_t}"), f("Universal Property", "k = \\frac{2.303}{t}\\log\\frac{X_\\infty - X_0}{X_\\infty - X_t}")],
          trap: "Using $\\frac{P_0}{P_t}$ instead of $\\frac{P_0}{2P_0 - P_t}$ for $A(g) \\to B(g) + C(g)$ ($P_t$ is TOTAL pressure of reactant + products, NOT partial pressure of A!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["First Order", "High-Yield"]
        }
      ),
      fc(
        "Parallel, Sequential & Reversible First-Order Kinetics",
        "Complex Kinetics",
        "Write the effective $k$, product ratio, effective $E_a$, and intermediate peak time $t_{\\max}$ for parallel & sequential 1st-order reactions.",
        "**Parallel** ($A \\xrightarrow{k_1} B$, $A \\xrightarrow{k_2} C$): $k_{\\text{eff}} = k_1 + k_2$, $t_{1/2,\\text{eff}} = \\frac{t_1 t_2}{t_1 + t_2}$, product ratio **$\\frac{[B]}{[C]} = \\frac{k_1}{k_2}$**, percentage yield of $B = \\frac{k_1}{k_1 + k_2}\\times 100\\%$, and **$E_{a,\\text{eff}} = \\frac{k_1 E_{a1} + k_2 E_{a2}}{k_1 + k_2}$**! **Sequential** ($A \\xrightarrow{k_1} B \\xrightarrow{k_2} C$): $[B]$ peaks at **$t_{\\max} = \\frac{\\ln(k_1 / k_2)}{k_1 - k_2}$** where $k_1[A] = k_2[B]$ and $[B]_{\\max} = [A]_0\\left(\\frac{k_1}{k_2}\\right)^{\\frac{k_2}{k_2 - k_1}}$! **Reversible** ($A \\underset{k_b}{\\overset{k_f}{\\rightleftharpoons}} B$): $(k_f + k_b)t = \\ln\\frac{x_{\\text{eq}}}{x_{\\text{eq}} - x}$ with $K_{\\text{eq}} = \\frac{k_f}{k_b}$.",
        [
          "Watch stoichiometry in parallel pathways like $A \\xrightarrow{k_1} 2B$ and $A \\xrightarrow{k_2} 3C$: $[B]/[C] = \\frac{2k_1}{3k_2}$!",
          "In sequential decay when $k_1 = k_2 = k$: $t_{\\max} = \\frac{1}{k}$ and $[B]_{\\max} = \\frac{[A]_0}{e}$.",
          "Notice $E_{a,\\text{eff}}$ for parallel paths is rate-weighted ($\\frac{k_1 E_{a1} + k_2 E_{a2}}{k_1 + k_2}$), NOT a simple average!"
        ],
        {
          formulas: [f("Parallel Effective Ea", "E_{a,\\text{eff}} = \\frac{k_1 E_{a1} + k_2 E_{a2}}{k_1 + k_2}"), f("Sequential Peak Time", "t_{\\max} = \\frac{\\ln(k_1 / k_2)}{k_1 - k_2}")],
          trap: "Averaging $E_{a1}$ and $E_{a2}$ as $\\frac{E_{a1} + E_{a2}}{2}$ for a parallel reaction instead of weighting by $k_1, k_2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["JEE Adv", "Formula"]
        }
      ),
      fc(
        "Reaction Mechanisms & Steady-State Approximation (SSA)",
        "Complex Mechanisms",
        "How do you derive the overall rate law when a fast reversible step precedes the slow Rate-Determining Step (RDS)?",
        "Write rate $= k_{\\text{slow}} \\times (\\text{RDS reactants})$, then eliminate any unstable intermediate using the fast pre-equilibrium $K_{\\text{eq}}$ (or SSA: $\\frac{d[\\text{Intermediate}]}{dt} = 0$)! Classic NCERT example ($2\\text{O}_3 \\to 3\\text{O}_2$): Step 1 (fast eq.) $\\text{O}_3 \\rightleftharpoons \\text{O}_2 + \\text{O}$, Step 2 (slow) $\\text{O} + \\text{O}_3 \\to 2\\text{O}_2$ $\\implies \\text{Rate} = k[\\text{O}_3]^2[\\text{O}_2]^{-1}$ (order **$-1$** in $\\text{O}_2$!)!",
        [
          "Composite rate constant for $k_{\\text{obs}} = k_2\\frac{k_1}{k_{-1}}$ has effective activation energy **$E_{a,\\text{obs}} = E_{a2} + E_{a1} - E_{a,-1}$** (for $k_{\\text{obs}} = \\left(\\frac{k_1 k_2}{k_3}\\right)^{1/2}$, $E_{a,\\text{obs}} = \\frac{1}{2}(E_{a1} + E_{a2} - E_{a3})$!)!",
          "Because $E_{a,\\text{obs}}$ can be NEGATIVE when $E_{a,-1} > E_{a1} + E_{a2}$, certain complex reactions (like $2\\text{NO} + \\text{O}_2 \\to 2\\text{NO}_2$) can actually slow down slightly as temperature rises!",
          "Remember: an intermediate NEVER appears in the final observed rate law."
        ],
        {
          formulas: [f("Composite Ea Rule", "k = \\frac{k_1^a k_2^b}{k_3^c} \\implies E_a = aE_{a1} + bE_{a2} - cE_{a3}"), f("Ozone Decomposition", "r = k[\\text{O}_3]^2[\\text{O}_2]^{-1}")],
          trap: "Leaving an unstable intermediate like $[\\text{O}]$ inside the final rate law instead of substituting it out via pre-equilibrium!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Mechanism", "PYQ"]
        }
      ),
      fc(
        "Arrhenius Equation, Graphs & Temperature Coefficient",
        "Temperature Dependence",
        "Write the Arrhenius equation, its two-temperature form, graph slopes, and the link between $\\Delta H$, $E_{a,f}$, and $E_{a,b}$.",
        "$k = A e^{-E_a / (RT)}$ ($A =$ frequency factor, same units as $k$; $e^{-E_a/(RT)} =$ fraction of collisions with $E \\ge E_a$). Two-temperature form: **$\\log_{10}\\frac{k_2}{k_1} = \\frac{E_a}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)$**. Slopes: $\\ln k$ vs $1/T \\Rightarrow -\\frac{E_a}{R}$; $\\log_{10} k$ vs $1/T \\Rightarrow -\\frac{E_a}{2.303 R}$. Enthalpy link: **$\\Delta H = E_{a,f} - E_{a,b}$**!",
        [
          "Temperature coefficient $\\mu = \\frac{k_{T + 10}}{k_T} \\approx 2$ to $3$ (every $10^\\circ\\text{C}$ rise roughly doubles/triples rate: $\\frac{k_2}{k_1} = \\mu^{\\Delta T / 10}$!).",
          "Limit behavior: as $T \\to \\infty$ (or $E_a \\to 0$), $k \\to A$ (maximum theoretical rate constant!).",
          "For an **ENDOTHERMIC** reaction ($\\Delta H > 0$), $E_{a,f} = E_{a,b} + \\Delta H$, so **$E_{a,f}$ is ALWAYS GREATER than $\\Delta H$**! For an **EXOTHERMIC** reaction ($\\Delta H < 0$), $E_{a,f}$ can be less than, equal to, or greater than $|\\Delta H|$!"
        ],
        {
          formulas: [f("Arrhenius", "k = A e^{-E_a/(RT)}"), f("Two-T Form", "\\log_{10}\\frac{k_2}{k_1} = \\frac{E_a}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)"), f("Enthalpy Link", "\\Delta H = E_{a,f} - E_{a,b}")],
          trap: "Using slope $-E_a/R$ on a **$\\log_{10} k$** vs $1/T$ graph (misses $2.303$!) or mixing $E_a$ in kJ with $R = 8.314\\,\\text{J}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Arrhenius", "High-Yield"]
        }
      ),
      fc(
        "Effect of Catalyst on Kinetics & Thermodynamics",
        "Catalysis",
        "State precisely what a positive catalyst DOES and DOES NOT change, and write the rate boost factor for lowering $E_a$ by $\\Delta E_a$.",
        "A positive catalyst provides an alternate pathway with **LOWER activation energy** ($E_{a,\\text{cat}} < E_a$), lowering BOTH $E_{a,f}$ and $E_{a,b}$ by the **EXACT same amount $\\Delta E_a$**! Rate boost at same $T$ (assuming same $A$): **$\\frac{k_{\\text{cat}}}{k_{\\text{uncat}}} = e^{\\Delta E_a / (RT)}$** (or $\\log_{10}\\frac{k_c}{k_u} = \\frac{\\Delta E_a}{2.303 RT}$)! **UNCHANGED**: $\\Delta H, \\Delta U, \\Delta S, \\Delta G, K_{\\text{eq}}$, and reaction spontaneity!",
        [
          "A catalyst CANNOT initiate a thermodynamically non-spontaneous reaction ($\\Delta G > 0$) — it only accelerates spontaneous reactions and helps reversible reactions reach equilibrium FASTER!",
          "If a catalyst lowers $E_a$ from $E_1$ to $E_2$ and the rate constant at $T_2$ (catalyzed) matches the uncatalyzed rate at $T_1$ (same $A$): $\\frac{E_1}{T_1} = \\frac{E_2}{T_2}$!",
          "A negative catalyst (inhibitor) provides a pathway of HIGHER $E_a$ (or consumes chain radicals)."
        ],
        {
          formulas: [f("Catalyst Rate Boost", "\\frac{k_{\\text{cat}}}{k_{\\text{uncat}}} = e^{\\Delta E_a / (RT)}"), f("Same-Rate T Match", "\\frac{E_{a1}}{T_1} = \\frac{E_{a2}}{T_2}")],
          trap: "Saying a catalyst shifts the equilibrium constant $K_{\\text{eq}}$ or alters $\\Delta G$ / $\\Delta H$ of a reaction!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Catalyst", "NCERT"]
        }
      ),
      fc(
        "Collision Theory & Steric (Orientation) Factor",
        "Collision Theory",
        "Write the Collision Theory rate equation and state the 2 simultaneous barriers required for an effective collision.",
        "$\\text{Rate} = P Z_{AB} e^{-E_a / (RT)}$, where $Z_{AB}$ is collision frequency (collisions per unit volume per sec) and **$P$ is the steric / probability factor**! Two barriers for effective collision: (1) **Energy barrier**: colliding molecules must have $KE \\ge E_{\\text{threshold}}$ ($E_a = E_{\\text{th}} - E_{\\text{avg}}$); (2) **Orientation barrier**: molecules must collide in the proper spatial orientation (e.g. backside $\\text{OH}^-$ attack on $\\text{CH}_3\\text{Br}$ in $S_N 2$!).",
        [
          "Comparing $k = A e^{-E_a/(RT)}$ with collision theory gives $A = P Z_{AB}$ (notice $Z_{AB} \\propto \\sqrt{T}$, though exponential $e^{-E_a/(RT)}$ overwhelmingly dominates $T$-dependence!).",
          "Why a $10^\\circ\\text{C}$ rise doubles/triples rate: NOT because collision frequency $Z$ doubles ($Z$ rises by only $\\sim 1.6\\%$!), but because the **Maxwell-Boltzmann fraction of molecules with $E \\ge E_a$ ($e^{-E_a/(RT)}$) doubles/triples**!",
          "Limitation of simple collision theory: treats molecules as structureless hard spheres, ignoring internal vibrational/structural effects."
        ],
        {
          formulas: [f("Collision Theory", "\\text{Rate} = P Z_{AB} e^{-E_a / (RT)}")],
          trap: "Claiming reaction rate doubles on a $10\\,\\text{K}$ rise because collision frequency $Z$ doubles — $Z$ rises barely $\\sim 1.6\\%$, while the active-energy fraction $e^{-E_a/(RT)}$ doubles!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Collision Theory", "NCERT"]
        }
      )
    ],
    notes: [
      note(
        "Rates, Order, Molecularity & Integrated Rate Laws",
        [
          "Stoichiometric rate: $r = -\\frac{1}{a}\\frac{d[A]}{dt} = +\\frac{1}{c}\\frac{d[C]}{dt}$; rate of disappearance of $A$ is $-d[A]/dt = a\\cdot r$.",
          "Order is experimental ($0$, fractional, negative); Molecularity is theoretical ($1, 2, 3$ for elementary steps ONLY). Units of $k$: $(\\text{mol L}^{-1})^{1 - n}\\text{s}^{-1}$.",
          "Zero-order: $[A]_t = [A]_0 - kt$, $t_{1/2} = [A]_0/(2k)$, $t_{100\\%} = 2t_{1/2}$ ($\\text{NH}_3$ on Pt, $\\text{HI}$ on Au).",
          "First-order: $k = \\frac{2.303}{t}\\log\\frac{a}{a-x}$, $t_{1/2} = \\frac{0.693}{k}$ (independent of $a$); $t_{75\\%} = 2t_{50\\%}$, $t_{99\\%} = 2t_{90\\%}$, $t_{99.9\\%} \\approx 10t_{50\\%}$.",
          "General $n^{\\text{th}}$-order ($n \\ne 1$): $\\frac{1}{[A]^{n-1}} - \\frac{1}{[A]_0^{n-1}} = (n - 1)kt$; $t_{1/2} \\propto [A]_0^{1 - n}$ ($n = 2 \\Rightarrow t_{75\\%} = 3t_{50\\%}$)."
        ],
        {
          highYield: true,
          values: [v("1st-Order Ratios", "t_75% = 2 t_50%, t_99.9% = 10 t_50%"), v("Half-Life Scaling", "t_1/2 ~ [A]_0^(1 - n)")],
          formulas: [f("First-Order", "k = \\frac{2.303}{t}\\log_{10}\\frac{a}{a - x}"), f("Order from t1/2", "n = 1 + \\frac{\\log(t_1/t_2)}{\\log(a_2/a_1)}")]
        }
      ),
      note(
        "Experimental Monitoring, Parallel & Sequential Kinetics",
        [
          "Gas phase $A(g) \\to nB(g)$: $k = \\frac{2.303}{t}\\log\\frac{(n - 1)P_0}{nP_0 - P_t}$. Universal linear property (polarimetry, titration): $\\frac{a}{a-x} = \\frac{X_\\infty - X_0}{X_\\infty - X_t}$.",
          "Parallel 1st-order ($k_1, k_2$): $k_{\\text{eff}} = k_1 + k_2$, $[B]/[C] = k_1/k_2$, $E_{a,\\text{eff}} = \\frac{k_1 E_{a1} + k_2 E_{a2}}{k_1 + k_2}$.",
          "Sequential ($A \\xrightarrow{k_1} B \\xrightarrow{k_2} C$): $[B]$ peaks at $t_{\\max} = \\frac{\\ln(k_1/k_2)}{k_1 - k_2}$ where $k_1[A] = k_2[B]$.",
          "Complex mechanisms: eliminate intermediates via fast pre-equilibrium or SSA ($2\\text{O}_3 \\to 3\\text{O}_2$ gives $r = k[\\text{O}_3]^2[\\text{O}_2]^{-1}$); composite $k = k_1^a k_2^b / k_3^c \\implies E_a = aE_{a1} + bE_{a2} - cE_{a3}$."
        ],
        {
          highYield: true,
          values: [v("Sucrose Inversion", "k = (2.303/t) log((r_0 - r_inf)/(r_t - r_inf))"), v("Parallel Yield of B", "k1 / (k1 + k2)")],
          formulas: [f("Gas 1 -> n", "k = \\frac{2.303}{t}\\log\\frac{(n - 1)P_0}{nP_0 - P_t}"), f("Sequential Peak", "t_{\\max} = \\frac{\\ln(k_1/k_2)}{k_1 - k_2}")]
        }
      ),
      note(
        "Arrhenius Equation, Catalysis & Collision Theory",
        [
          "$k = A e^{-E_a/(RT)}$; $\\log_{10}\\frac{k_2}{k_1} = \\frac{E_a}{2.303 R}(\\frac{1}{T_1} - \\frac{1}{T_2})$; slope of $\\ln k$ vs $1/T$ is $-E_a/R$.",
          "$\\Delta H = E_{a,f} - E_{a,b}$ (for endothermic reactions, $E_{a,f} > \\Delta H$ always!).",
          "Catalyst lowers both $E_{a,f}$ and $E_{a,b}$ by equal $\\Delta E_a$ (boosts rate by $e^{\\Delta E_a/(RT)}$), leaving $\\Delta H, \\Delta G, K_{\\text{eq}}$ unchanged.",
          "Collision theory: $\\text{Rate} = P Z_{AB} e^{-E_a/(RT)}$ (rate rises with $T$ primarily due to $e^{-E_a/(RT)}$, NOT $Z_{AB}$!)."
        ],
        {
          highYield: true,
          values: [v("Slope of log10(k) vs 1/T", "-Ea / (2.303 R)"), v("Temp Coeff (10 K rise)", "2 to 3 times")],
          formulas: [f("Arrhenius", "\\log_{10}\\frac{k_2}{k_1} = \\frac{E_a}{2.303 R}\\left(\\frac{1}{T_1} - \\frac{1}{T_2}\\right)"), f("Catalyst Boost", "\\frac{k_c}{k_u} = e^{\\Delta E_a/(RT)}")]
        }
      )
    ],
    mindMap: [
      branch("Rate Laws & Orders", "Zero, first & nth-order formulas", [
        ["Order & Units", "[k] = (mol/L)^(1-n) s^-1; molecularity 1,2,3 only", "[k] = (\\text{mol L}^{-1})^{1-n}\\text{s}^{-1}", true],
        ["Zero & First Order", "Zero: t_100% = 2 t_1/2; First: t_1/2 const, t_99.9% = 10 t_50%", "t_{1/2} = \\frac{0.693}{k}", true],
        ["General nth Order", "t_1/2 ~ a^(1-n); 2nd order t_75% = 3 t_50%", "t_{1/2} \\propto [A]_0^{1-n}", true]
      ]),
      branch("Monitoring & Complex Kinetics", "Gas, parallel, sequential & SSA", [
        ["Pressure & Rotation", "Gas (n-1)P0 / (nP0 - Pt); universal (X_inf-X0)/(X_inf-Xt)", "k = \\frac{2.303}{t}\\log\\frac{(n-1)P_0}{nP_0 - P_t}", true],
        ["Parallel & Sequential", "k_eff = k1+k2; B peaks at ln(k1/k2)/(k1-k2)", "E_{a,\\text{eff}} = \\frac{k_1 E_{a1} + k_2 E_{a2}}{k_1 + k_2}", true]
      ]),
      branch("Arrhenius & Catalysis", "Activation energy & collision theory", [
        ["Arrhenius & dH", "dH = E_af - E_ab; slope of ln k vs 1/T = -Ea/R", "k = A e^{-E_a/(RT)}", true],
        ["Catalyst & Collisions", "Boost e^(dEa/RT); K_eq & dG unchanged; Rate = P Z e^(-Ea/RT)", "\\frac{k_c}{k_u} = e^{\\Delta E_a/(RT)}", true]
      ])
    ]
  },

  {
    slug: "d-and-f-block-elements",
    overview: "Transition element criteria, physical/atomization/MP trends, oxidation states (O vs F), E deg anomalies (Cu, Mn, Cr, Co), color/LMCT/magnetism/interstitial compounds, K2Cr2O7 & KMnO4 prep/structures/reactions, Lanthanoids & contraction, and Actinoids.",
    flashcards: [
      fc(
        "Transition Elements Definition & Physical Anomalies",
        "General d-Block Properties",
        "Explain why Zn, Cd, Hg are NOT transition metals while Cu, Ag, Au ARE, and explain the Mn/Tc dips in MP & $\\Delta_a H$.",
        "Transition elements have an **incompletely filled $d$-subshell** in their ground state OR any common oxidation state: **Zn, Cd, Hg ($d^{10}$ in both $0$ & $+2$)** are NOT transition metals, whereas **Cu ($\\text{Cu}^{2+} 3d^9$), Ag ($\\text{Ag}^{2+} 4d^9$), Au ($\\text{Au}^{3+} 5d^8$)** ARE! High $\\Delta_a H$ and MP come from strong $(n-1)d + ns$ metallic bonding (peaks at Cr, Mo, **W**); **Mn ($3d^5 4s^2$) and Tc ($4d^5 5s^2$)** show sharp **dips** in MP and $\\Delta_a H$ because stable half-filled $d^5$ electrons are tightly held and participate poorly in metallic bonding!",
        [
          "Lowest enthalpy of atomization in $3d$: **Zn** ($126\\,\\text{kJ/mol}$, no unpaired $d$ electrons!); Highest in $3d$: **V** (followed closely by Ti, Fe, Co, Cr).",
          "Atomic radii across $3d$: drop $\\text{Sc} \\to \\text{Cr}$, stay nearly flat $\\text{Mn} \\to \\text{Ni}$, then **RISE at $\\text{Cu} < \\text{Zn}$** (inter-electronic repulsion in $d^{10}$!).",
          "Because of Lanthanoid contraction, $4d$ and $5d$ pairs have nearly identical radii ($\\text{Zr} \\approx \\text{Hf}$, $\\text{Nb} \\approx \\text{Ta}$), making $5d$ metals ultra-dense (Os, Ir!)."
        ],
        {
          formulas: [f("Non-Transition d-Block", "\\text{Zn},\\; \\text{Cd},\\; \\text{Hg}\\;(d^{10}\\text{ in }0\\text{ and }+2)")],
          trap: "Calling Copper ($3d^{10} 4s^1$) a non-transition element — $\\text{Cu}^{2+}$ has $3d^9$, so Cu IS a true transition metal!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["d-Block", "NCERT"]
        }
      ),
      fc(
        "Oxidation States: Oxygen vs Fluorine Stabilization",
        "Oxidation States",
        "State the maximum oxidation states in $3d$ and $d$-block, and explain why **OXYGEN beats FLUORINE** in stabilizing the highest oxidation states!",
        "Max OS in $3d$: **Mn ($+7$ in $\\text{MnO}_4^-, \\text{Mn}_2\\text{O}_7$)**; Max overall: **Os, Ru ($+8$ in $\\text{OsO}_4, \\text{RuO}_4$)**. Only ONE OS in $3d$: **Sc ($+3$ only)** and **Zn ($+2$ only)**. **O beats F**: highest Mn fluoride is $\\text{MnF}_4$ ($+4$), whereas highest Mn oxide is $\\text{Mn}_2\\text{O}_7$ ($+7$)! Reason: **Oxygen forms multiple ($p\\pi$-$d\\pi$) bonds** to metals, whereas F forms only single bonds!",
        [
          "Watch **Cu(II) halides**: $\\text{CuF}_2, \\text{CuCl}_2, \\text{CuBr}_2$ exist, whereas **$\\text{CuI}_2$ does NOT exist** because $\\text{Cu}^{2+}$ oxidizes $\\text{I}^-$ immediately to $\\text{I}_2$ ($2\\text{Cu}^{2+} + 4\\text{I}^- \\to \\text{Cu}_2\\text{I}_2\\downarrow + \\text{I}_2$)! ",
          "Oxide acidity rises with oxidation state (e.g. $\\text{CrO}$ basic, $\\text{Cr}_2\\text{O}_3$ amphoteric, $\\text{CrO}_3$ acidic; $\\text{V}_2\\text{O}_3$ basic, $\\text{V}_2\\text{O}_4$ less basic, $\\text{V}_2\\text{O}_5$ amphoteric/mainly acidic; $\\text{Mn}_2\\text{O}_7$ covalent green oil, strongly acidic!).",
          "Group 6 trend opposite to $p$-block: **heavier $d$-block elements favor HIGHER oxidation states** ($\text{Mo(VI)}, \text{W(VI)}$ in $\text{MoO}_3, \text{WO}_3$ are much more stable / weaker oxidants than $\text{Cr(VI)}$ in $\text{Cr}_2\text{O}_7^{2-}$!)."
        ],
        {
          formulas: [f("Oxide Acidity", "\\text{MnO}\\;(\\text{basic}) < \\text{MnO}_2\\;(\\text{amph}) < \\text{Mn}_2\\text{O}_7\\;(\\text{acidic})")],
          trap: "Assuming Fluorine (highest EN) always produces the highest metal oxidation state — **Oxygen** reaches higher OS ($\\text{Mn}_2\\text{O}_7$ vs $\\text{MnF}_4$, $\\text{OsO}_4$ vs $\\text{OsF}_6$) via multiple bonding!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Oxidation States", "High-Yield"]
        }
      ),
      fc(
        "Electrode Potential ($E^\\circ$) Anomalies in the $3d$ Series",
        "Redox Stability",
        "Explain the 4 major NCERT $E^\\circ$ anomalies: $\\text{Cu}^{2+}/\\text{Cu}$, $\\text{Mn}^{3+}/\\text{Mn}^{2+}$, $\\text{Cr}^{3+}/\\text{Cr}^{2+}$, and aqueous $\\text{Cu}^+$ disproportionation.",
        "1) **ONLY Cu** has **POSITIVE $E^\\circ(\\text{M}^{2+}/\\text{M}) = +0.34\\,\\text{V}$**: huge $\\Delta_a H + IE_1 + IE_2$ is NOT compensated by $\\Delta_{\\text{hyd}}H$ $\\implies$ Cu cannot displace $\\text{H}_2$ from dil. HCl! 2) **$E^\\circ(\\text{Mn}^{3+}/\\text{Mn}^{2+}) = +1.57\\,\\text{V}$** & **$E^\\circ(\\text{Co}^{3+}/\\text{Co}^{2+}) = +1.97\\,\\text{V}$** (huge positive $\\Rightarrow \\text{Mn}^{3+}, \\text{Co}^{3+}$ are powerful oxidants; $\\text{Mn}^{3+}$ drops to stable half-filled $3d^5$!). 3) **$\\text{Cr}^{2+}$ ($E^\\circ = -0.41\\,\\text{V}$) is a STRONGER reducing agent than $\\text{Fe}^{2+}$ ($+0.77\\,\\text{V}$)** because $\\text{Cr}^{2+}(d^4) \\to \\text{Cr}^{3+}(d^3)$ gains extra stability from **half-filled $t_{2g}^3$** (beats $d^5$ in water!)! 4) **Aqueous $\\text{Cu}^+$ disproportionates** ($2\\text{Cu}^+ \\to \\text{Cu}^{2+} + \\text{Cu}$) because $\\text{Cu}^{2+}$ has far more negative $\\Delta_{\\text{hyd}}H$!",
        [
          "In $E^\\circ(\\text{M}^{2+}/\\text{M})$, Mn ($-1.18\\,\\text{V}$), Zn ($-0.76\\,\\text{V}$), and Ni ($-0.25\\,\\text{V}$) are more negative than expected ($d^5, d^{10}$ stability for Mn, Zn; high hydration enthalpy for $\\text{Ni}^{2+}$!).",
          "Strongest reducing agent among $3d$ divalent ions: $\\text{Cr}^{2+}$ (even liberates $\\text{H}_2$ from dilute acids!).",
          "$\text{Mn}^{3+}$ also disproportionates in aqueous acid: $2\\text{Mn}^{3+} + 2\\text{H}_2\\text{O} \\to \\text{Mn}^{2+} + \\text{MnO}_2 + 4\\text{H}^+$."
        ],
        {
          formulas: [f("Cu+ Disproportionation", "2\\text{Cu}^+(aq) \\rightarrow \\text{Cu}^{2+}(aq) + \\text{Cu}(s)"), f("Cr2+ vs Fe2+", "E^\\circ(\\text{Cr}^{3+}/\\text{Cr}^{2+}) = -0.41\\,\\text{V} < E^\\circ(\\text{Fe}^{3+}/\\text{Fe}^{2+}) = +0.77\\,\\text{V}")],
          trap: "Explaining $\\text{Cr}^{2+} > \\text{Fe}^{2+}$ reducing strength using gas-phase $d^5$ instead of aqueous octahedral **$t_{2g}^3$ half-filled stability** of $\\text{Cr}^{3+}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Redox", "PYQ"]
        }
      ),
      fc(
        "Color, Charge Transfer, Interstitial Compounds & Catalysis",
        "Special Properties",
        "Distinguish $d$-$d$ color from LMCT color (in $d^0$ ions!), and list the 4 properties of Interstitial Compounds.",
        "Most $3d$ ions ($d^1$–$d^9$) are colored due to **$d$-$d$ transitions** ($d^0$ like $\\text{Sc}^{3+}, \\text{Ti}^{4+}$ and $d^{10}$ like $\\text{Zn}^{2+}, \\text{Cu}^+$ are colorless!). **FAMOUS EXCEPTION**: **$\\text{MnO}_4^-$ (purple), $\\text{Cr}_2\\text{O}_7^{2-}$ (orange), $\\text{CrO}_4^{2-}$ (yellow)** are all **$d^0$** yet intensely colored due to **Ligand-to-Metal Charge Transfer (LMCT)**! **Interstitial compounds** (small H, C, N, B trapped inside metal voids, e.g. $\\text{TiC}, \\text{Mn}_4\\text{N}, \\text{Fe}_3\\text{H}, \\text{VH}_{0.56}$): (1) Higher MP than pure metals, (2) Very hard (some rival diamond), (3) **RETAIN metallic conductivity**, (4) Chemically inert!",
        [
          "Key $3d$ aqueous ion colors (NCERT): $\\text{Ti}^{3+}$ purple, $\\text{Cr}^{3+}$ violet/green, $\\text{Mn}^{2+}$ pale pink, $\\text{Fe}^{2+}$ green, $\\text{Fe}^{3+}$ yellow, $\\text{Co}^{2+}$ pink, $\\text{Ni}^{2+}$ green, $\\text{Cu}^{2+}$ blue!",
          "Why transition metals are great catalysts: (1) ability to adopt **multiple oxidation states** & form complexes, (2) large surface area for adsorption (e.g. $\\text{V}_2\\text{O}_5$ Contact process, Fe Haber process, Ni hydrogenation, $\\text{Fe}^{3+}$ catalyzes $\\text{I}^- + \\text{S}_2\\text{O}_8^{2-}$!).",
          "Alloys form easily because transition atoms have similar radii ($< 15\\%$ difference): **Brass** = Cu + Zn; **Bronze** = Cu + Sn."
        ],
        {
          formulas: [f("Spin-Only Magnetism", "\\mu = \\sqrt{n(n + 2)}\\,\\text{BM}")],
          trap: "Saying $\\text{KMnO}_4$ or $\\text{K}_2\\text{Cr}_2\\text{O}_7$ is colored because of $d$-$d$ transitions (both have $d^0$ metal centers — color is strictly **LMCT**!) or saying interstitial compounds lose metallic conductivity!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Color", "NCERT"]
        }
      ),
      fc(
        "$\\text{K}_2\\text{Cr}_2\\text{O}_7$: Prep, Chromate-Dichromate pH & Structure",
        "Potassium Dichromate",
        "Write the industrial prep of $\\text{K}_2\\text{Cr}_2\\text{O}_7$ from chromite ore, its pH equilibrium, and exact bond parameters.",
        "Prep from chromite ore ($\\text{FeCr}_2\\text{O}_4$): $4\\text{FeCr}_2\\text{O}_4 + 8\\text{Na}_2\\text{CO}_3 + 7\\text{O}_2 \\to 8\\text{Na}_2\\text{CrO}_4\\text{ (yellow)} + 2\\text{Fe}_2\\text{O}_3 + 8\\text{CO}_2$; acidify $\\to \\text{Na}_2\\text{Cr}_2\\text{O}_7$ (orange, more soluble); $+ 2\\text{KCl} \\to \\mathbf{\\text{K}_2\\text{Cr}_2\\text{O}_7}$ (orange crystals, less soluble!). **pH equilibrium**: $2\\text{CrO}_4^{2-}\\text{ (yellow, pH > 7)} + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-}\\text{ (orange, pH < 7)} + \\text{H}_2\\text{O}$! Structure of $\\text{Cr}_2\\text{O}_7^{2-}$: **2 tetrahedral $\\text{CrO}_4$ units sharing 1 O** ($\\angle\\text{Cr-O-Cr} = 126^\\circ$, **$6$ equivalent terminal Cr–O bonds $163\\,\\text{pm}$** + **$2$ longer bridging Cr–O bonds $179\\,\\text{pm}$**)!",
        [
          "Both $\\text{CrO}_4^{2-}$ and $\\text{Cr}_2\\text{O}_7^{2-}$ have Cr in **$+6$ ($d^0$, diamagnetic)** — their pH interconversion is NOT a redox reaction!",
          "$\\text{Na}_2\\text{Cr}_2\\text{O}_7$ is deliquescent (hygroscopic), so $\\text{K}_2\\text{Cr}_2\\text{O}_7$ is preferred as a **primary standard** in volumetric analysis!",
          "Acidic $\\text{Cr}_2\\text{O}_7^{2-}$ ($E^\\circ = +1.33\\,\\text{V}$, $n_f = 6$) oxidizes: $\\text{I}^- \\to \\text{I}_2$, $\\text{H}_2\\text{S} \\to \\text{S}$, $\\text{Sn}^{2+} \\to \\text{Sn}^{4+}$, $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$ (turning orange $\\to$ green $\\text{Cr}^{3+}$!)."
        ],
        {
          formulas: [f("pH Equilibrium", "2\\text{CrO}_4^{2-}\\;(\\text{yellow}) + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-}\\;(\\text{orange}) + \\text{H}_2\\text{O}"), f("Cr2O7^2- Geometry", "6\\text{ eq. Cr-O }(163\\,\\text{pm}) + 2\\text{ bridge }(179\\,\\text{pm}),\\; 126^\\circ")],
          trap: "Saying all 8 Cr–O bonds in $\\text{Cr}_2\\text{O}_7^{2-}$ are equal — ONLY the **6 terminal Cr–O bonds** are equal ($163\\,\\text{pm}$), while the **2 bridging Cr–O bonds** are longer ($179\\,\\text{pm}$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["K2Cr2O7", "High-Yield"]
        }
      ),
      fc(
        "$\\text{KMnO}_4$: Preparation, Structure & Thermal Decomposition",
        "Potassium Permanganate",
        "Write the commercial prep of $\\text{KMnO}_4$ from pyrolusite ($\\text{MnO}_2$), compare $\\text{MnO}_4^{2-}$ vs $\\text{MnO}_4^-$, and write its heating reaction.",
        "Prep: (1) Fuse $\\text{MnO}_2 + \\text{KOH} + \\text{O}_2$ (or $\\text{KNO}_3$) $\\to$ **dark GREEN $\\text{K}_2\\text{MnO}_4$**! (2) Convert $\\text{MnO}_4^{2-} \\to \\text{MnO}_4^-$ via **electrolytic oxidation** (commercial) OR acid disproportionation ($3\\text{MnO}_4^{2-} + 4\\text{H}^+ \\to 2\\text{MnO}_4^- + \\text{MnO}_2 + 2\\text{H}_2\\text{O}$)! Lab prep: $2\\text{Mn}^{2+} + 5\\text{S}_2\\text{O}_8^{2-} + 8\\text{H}_2\\text{O} \\to 2\\text{MnO}_4^- + 10\\text{SO}_4^{2-} + 16\\text{H}^+$. Heating at $513\\,\\text{K}$: **$2\\text{KMnO}_4 \\xrightarrow{513\\,\\text{K}} \\text{K}_2\\text{MnO}_4 + \\text{MnO}_2 + \\text{O}_2\\uparrow$**!",
        [
          "Comparison (favorite JEE MCQ!): **$\\text{MnO}_4^{2-}$ (Manganate)**: tetrahedral, **DARK GREEN**, Mn($+6$, $3d^1$), **PARAMAGNETIC** ($1$ unpaired $e^-$)! **$\\text{MnO}_4^-$ (Permanganate)**: tetrahedral, **DARK PURPLE**, Mn($+7$, $3d^0$), **DIAMAGNETIC** ($0$ unpaired $e^-$, weakly T-independent paramagnetic)!",
          "$\\text{KMnO}_4$ is isostructural with $\\text{KClO}_4$; all $4$ Mn–O bonds are equivalent ($p\\pi$-$d\\pi$ double-bond character).",
          "Notice that $\\text{MnO}_4^{2-}$ is stable ONLY in strongly alkaline medium — even mild acid or $\\text{CO}_2$ disproportionates it to $\\text{MnO}_4^- + \\text{MnO}_2$!"
        ],
        {
          formulas: [f("Thermal Decomposition", "2\\text{KMnO}_4 \\xrightarrow{513\\,\\text{K}} \\text{K}_2\\text{MnO}_4 + \\text{MnO}_2 + \\text{O}_2\\uparrow"), f("Disproportionation", "3\\text{MnO}_4^{2-} + 4\\text{H}^+ \\rightarrow 2\\text{MnO}_4^- + \\text{MnO}_2 + 2\\text{H}_2\\text{O}")],
          trap: "Swapping the colors or magnetism of $\\text{MnO}_4^{2-}$ (**green, paramagnetic**) and $\\text{MnO}_4^-$ (**purple, diamagnetic**)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["KMnO4", "High-Yield"]
        }
      ),
      fc(
        "$\\text{KMnO}_4$ Reactions: Acidic vs Neutral/Alkaline Medium",
        "Potassium Permanganate",
        "Contrast the exact oxidation products of **$\\text{I}^-$** and **$\\text{S}_2\\text{O}_3^{2-}$** with $\\text{KMnO}_4$ in ACIDIC vs NEUTRAL/FAINTLY ALKALINE medium!",
        "**Acidic medium** ($\\text{MnO}_4^- \\to \\text{Mn}^{2+}$, $n_f = 5$): **$\\text{I}^- \\to \\mathbf{\\text{I}_2}$**, $\\text{C}_2\\text{O}_4^{2-} \\to \\text{CO}_2$, $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$, $\\text{H}_2\\text{S} \\to \\text{S}$, $\\text{SO}_3^{2-} \\to \\text{SO}_4^{2-}$, $\\text{NO}_2^- \\to \\text{NO}_3^-$. **Neutral / faintly alkaline medium** ($\\text{MnO}_4^- \\to \\text{MnO}_2$, $n_f = 3$): **$\\text{I}^- \\to \\mathbf{\\text{IO}_3^-}$ (iodate!)**, **$\\text{S}_2\\text{O}_3^{2-} \\to \\mathbf{\\text{SO}_4^{2-}}$**, and **$\\text{Mn}^{2+} \\to \\text{MnO}_2$** (in presence of $\\text{ZnSO}_4$/$\\text{ZnO}$)!",
        [
          "HIGHEST-FREQUENCY PYQ IN THIS CHAPTER: $2\\text{MnO}_4^- + \\text{H}_2\\text{O} + \\text{I}^- \\xrightarrow{\\text{neutral/alk.}} 2\\text{MnO}_2 + 2\\text{OH}^- + \\mathbf{\\text{IO}_3^-}$ (I goes $-1 \\to +5$!), whereas in ACID $2\\text{MnO}_4^- + 10\\text{I}^- + 16\\text{H}^+ \\to 2\\text{Mn}^{2+} + 5\\text{I}_2 + 8\\text{H}_2\\text{O}$ (I goes $-1 \\to 0$!)!",
          "Thiosulfate reaction in neutral/alkaline medium: $8\\text{MnO}_4^- + 3\\text{S}_2\\text{O}_3^{2-} + \\text{H}_2\\text{O} \\to 8\\text{MnO}_2 + 6\\text{SO}_4^{2-} + 2\\text{OH}^-$!",
          "Remember: $\\text{KMnO}_4$ cannot be acidified with $\\text{HCl}$ because $\\text{MnO}_4^-$ oxidizes $\\text{Cl}^-$ to $\\text{Cl}_2$."
        ],
        {
          formulas: [f("Iodide Acid vs Base", "\\text{Acid}: \\text{I}^- \\to \\text{I}_2,\\quad \\text{Neutral/Base}: \\text{I}^- \\to \\text{IO}_3^-"), f("Thiosulfate Neutral", "8\\text{MnO}_4^- + 3\\text{S}_2\\text{O}_3^{2-} + \\text{H}_2\\text{O} \\rightarrow 8\\text{MnO}_2 + 6\\text{SO}_4^{2-} + 2\\text{OH}^-")],
          trap: "Writing $\\text{I}_2$ instead of **$\\text{IO}_3^-$** when $\\text{KI}$ reacts with $\\text{KMnO}_4$ in neutral or faintly alkaline medium!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["KMnO4", "Trap"]
        }
      ),
      fc(
        "Lanthanoids ($4f$): Configurations, $+2/+4$ Ions & Color",
        "Lanthanoids",
        "Which 3 Lanthanoids have a $5d^1$ electron in their ground state, and which Lanthanoid ions are famous $+4$ oxidants / $+2$ reductants?",
        "General config: $[\\text{Xe}]4f^{1\\text{--}14} 5d^{0\\text{--}1} 6s^2$. **ONLY 3 have $5d^1$**: **Ce ($58$: $4f^1 5d^1 6s^2$)**, **Gd ($64$: $4f^7 5d^1 6s^2$)**, and **Lu ($71$: $4f^{14} 5d^1 6s^2$)** (La $57$ is $5d^1 6s^2$)! Dominant OS = **$+3$**. Famous $+4$ **OXIDANTS**: **$\\text{Ce}^{4+}$ ($4f^0$, $E^\\circ = +1.74\\,\\text{V}$, analytical reagent!)** and **$\\text{Tb}^{4+}$ ($4f^7$)**! Famous $+2$ **REDUCTANTS**: **$\\text{Eu}^{2+}$ ($4f^7$)** and **$\\text{Yb}^{2+}$ ($4f^{14}$)**!",
        [
          "Why $\\text{Ce}^{4+}$ ($4f^0$), $\\text{Eu}^{2+}$ ($4f^7$), $\\text{Tb}^{4+}$ ($4f^7$), and $\\text{Yb}^{2+}$ ($4f^{14}$) exist: extra stability of empty ($f^0$), half-filled ($f^7$), and full ($f^{14}$) $4f$ subshells!",
          "Note **Promethium (Pm, $Z = 61$)** is the **ONLY radioactive** lanthanoid!",
          "Color & Magnetism: $\\text{La}^{3+} (f^0), \\text{Ce}^{4+} (f^0), \\text{Yb}^{2+} (f^{14}), \\text{Lu}^{3+} (f^{14})$ are **colorless & diamagnetic**; all others ($f^1$–$f^{13}$) are paramagnetic (and mostly colored; note $\\text{Gd}^{3+} f^7$ is colorless in visible!)."
        ],
        {
          formulas: [f("5d1 Lanthanoids", "\\text{Ce}\\;(4f^1 5d^1),\\; \\text{Gd}\\;(4f^7 5d^1),\\; \\text{Lu}\\;(4f^{14} 5d^1)"), f("Key Redox Ln Ions", "\\text{Oxidants}: \\text{Ce}^{4+}, \\text{Tb}^{4+};\\quad \\text{Reductants}: \\text{Eu}^{2+}, \\text{Yb}^{2+}")],
          trap: "Giving **Eu ($63$)** or **Yb ($70$)** a $5d^1$ electron — Eu is $4f^7 6s^2$ and Yb is $4f^{14} 6s^2$; ONLY **Ce, Gd, Lu** have $5d^1$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Lanthanoids", "PYQ"]
        }
      ),
      fc(
        "Lanthanoid Contraction, Basicity & Mischmetall",
        "Lanthanoids",
        "Explain Lanthanoid Contraction, list its 4 major chemical consequences, and give the composition of Mischmetall.",
        "Steady decrease in atomic & ionic ($\\text{Ln}^{3+}$) radii from La to Lu due to **imperfect shielding of one $4f$ electron by another** as nuclear charge increases. **4 Consequences**: (1) $4d$ & $5d$ elements have nearly identical radii (**$\\text{Zr} \\approx \\text{Hf}$**, difficult separation!), (2) **Basicity of hydroxides DECREASES** from $\\text{La(OH)}_3$ (most basic) to $\\text{Lu(OH)}_3$ (least basic, more covalent by Fajans' rule!), (3) High density of $5d$ metals, (4) Separation of lanthanoids requires ion-exchange chromatography!",
        [
          "**Mischmetall** (NCERT exact composition!): **$\\sim 95\\%$ lanthanoid metal + $\\sim 5\\%$ Iron + traces of S, C, Ca, Al** — used in Mg-based alloy for bullets, shells, and lighter flints!",
          "Watch atomic radius anomaly in metallic lanthanoids: **Eu and Yb** show unusually LARGE metallic radii (divalent metallic bonding $2\\,e^-$ instead of $3\\,e^-$!), whereas $\\text{Ln}^{3+}$ ionic radii decrease strictly smoothly!",
          "Lanthanoid chemical reactions: burn in $\\text{O}_2 \\to \\text{Ln}_2\\text{O}_3$; react with hot $\\text{H}_2\\text{O} \\to \\text{Ln(OH)}_3 + \\text{H}_2$; with C at $2773\\,\\text{K} \\to \\text{LnC}_2$; with $\\text{N}_2 \\to \\text{LnN}$."
        ],
        {
          formulas: [f("Hydroxide Basicity", "\\text{La(OH)}_3 > \\text{Ce(OH)}_3 > \\dots > \\text{Lu(OH)}_3")],
          trap: "Saying basicity of $\\text{Ln(OH)}_3$ increases from La to Lu — shrinking $\\text{Ln}^{3+}$ size increases covalent character of Ln–OH, so basicity **DECREASES** from $\\text{La(OH)}_3$ to $\\text{Lu(OH)}_3$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Lanthanoids", "High-Yield"]
        }
      ),
      fc(
        "Actinoids ($5f$) & Lanthanoid vs Actinoid Comparison",
        "Actinoids",
        "Compare Actinoids ($Z = 90$–$103$) with Lanthanoids across radioactivity, contraction magnitude, oxidation states, and complex formation.",
        "1) **All Actinoids are radioactive** (only Pm among lanthanoids). 2) **Actinoid contraction is GREATER** than lanthanoid contraction (even poorer shielding by diffuse $5f$ electrons!). 3) **Wider range of oxidation states** ($+3$ up to **$+7$ in Np and Pu**; $+6$ in U, Np, Pu, Am!) because **$5f, 6d,$ and $7s$ have very comparable energies**! 4) Actinoids have a **STRONGER tendency to form complexes**, form oxocations ($\\text{UO}_2^{2+}, \\text{PuO}_2^{2+}$), and have **MORE basic** hydroxides than lanthanoids!",
        [
          "Early actinoids ($\\text{Th}$ to $\\text{Pu}$) have LOWER ionization enthalpies than early lanthanoids because $5f$ electrons are further from the nucleus and penetrate less than $4f$!",
          "Note **Thorium (Th, $90$)** has ground-state config $[\\text{Rn}] 6d^2 7s^2$ (**ZERO $5f$ electrons**!), while **Lawrencium (Lr, $103$)** is $[\\text{Rn}] 5f^{14} 6d^1 7s^2$ (or $7p^1$).",
          "Actinoids react with boiling water to give a mixture of oxide and hydride, and are unaffected by alkalies."
        ],
        {
          formulas: [f("Max Actinoid OS", "+7\\text{ shown by Np (93) and Pu (94)}")],
          trap: "Saying Lanthanoid contraction is stronger than Actinoid contraction — **$5f$ shields even worse than $4f$**, so **Actinoid contraction is GREATER**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Actinoids", "NCERT"]
        }
      ),
      fc(
        "Key $d$-Block Qualitative Tests & Industrial Catalysts",
        "Applied d-Block",
        "Summarize the chromyl chloride test, photography fixing reaction, and the 5 NCERT $d$-block industrial catalysts.",
        "**Chromyl chloride test** (for ionic $\\text{Cl}^-$): $\\text{Cl}^- + \\text{K}_2\\text{Cr}_2\\text{O}_7 + \\text{conc. H}_2\\text{SO}_4 \\xrightarrow{\\Delta} \\mathbf{\\text{CrO}_2\\text{Cl}_2}$ (deep red vapours!) $\\xrightarrow{\\text{NaOH}} \\text{Na}_2\\text{CrO}_4$ (yellow) $\\xrightarrow{\\text{Pb(OAc)}_2} \\text{PbCrO}_4\\downarrow$ (yellow ppt) — **FAILS** for covalent chlorides ($\\text{HgCl}_2, \\text{AgCl}, \\text{PbCl}_2, \\text{SnCl}_2$)! **Photography**: light-sensitive $\\text{AgBr}$ fixed by hypo ($\\text{Na}_2\\text{S}_2\\text{O}_3$) forming soluble **$[\\text{Ag(S}_2\\text{O}_3)_2]^{3-}$**!",
        [
          "5 Must-know NCERT $d$-block catalysts: (1) **$\\text{V}_2\\text{O}_5$** — Contact process ($\\text{SO}_2 \\to \\text{SO}_3$); (2) **$\\text{TiCl}_4 + \\text{Al(CH}_3)_3$** — Ziegler-Natta (polyethene); (3) **$\\text{PdCl}_2$** — Wacker process (ethene $\\to$ ethanal); (4) **Fe** — Haber process ($\\text{NH}_3$); (5) **Ni** — hydrogenation of fats!",
          "Coinage metals = Group 11 (**Cu, Ag, Au**); $\\text{AgBr}$ is used in photographic films due to photosensitivity.",
          "$\text{Fe}^{3+}$ catalyzes $\\text{2I}^- + \\text{S}_2\\text{O}_8^{2-} \\to \\text{I}_2 + 2\\text{SO}_4^{2-}$ via $\\text{Fe}^{3+} \\leftrightarrow \\text{Fe}^{2+}$ redox cycling!"
        ],
        {
          formulas: [f("Photography Fixer", "\\text{AgBr} + 2\\text{S}_2\\text{O}_3^{2-} \\rightarrow [\\text{Ag(S}_2\\text{O}_3)_2]^{3-} + \\text{Br}^-")],
          trap: "Thinking $\\text{HgCl}_2$ or $\\text{AgCl}$ gives a positive chromyl chloride test — covalent / insoluble chlorides do NOT form $\\text{CrO}_2\\text{Cl}_2$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Tests", "NCERT"]
        }
      )
    ],
    notes: [
      note(
        "d-Block Properties, Oxidation States & E deg Anomalies",
        [
          "Zn, Cd, Hg ($d^{10}$) are NOT transition metals; Cu, Ag, Au ARE. Mn and Tc show dips in MP & $\\Delta_a H$ (stable $d^5$); W has highest MP; radii drop Sc $\\to$ Cr, flat Mn $\\to$ Ni, rise Cu $\\to$ Zn.",
          "Max OS: Mn ($+7$), Os/Ru ($+8$); **O stabilizes higher OS better than F** ($\\text{Mn}_2\\text{O}_7$ vs $\\text{MnF}_4$, multiple $p\\pi$-$d\\pi$ bonds); $\\text{CuI}_2$ does not exist.",
          "Redox anomalies: ONLY **Cu** has positive $E^\\circ(\\text{M}^{2+}/\\text{M}) = +0.34\\,\\text{V}$; $\\text{Cr}^{2+}$ ($-0.41\\,\\text{V}$, forms $t_{2g}^3$) is stronger reductant than $\\text{Fe}^{2+}$; $\\text{Mn}^{3+}/\\text{Co}^{3+}$ are strong oxidants; aqueous $\\text{Cu}^+$ disproportionates.",
          "$d^0$ ions $\\text{MnO}_4^-, \\text{Cr}_2\\text{O}_7^{2-}, \\text{CrO}_4^{2-}$ are intensely colored via **LMCT**; interstitial compounds are hard, high-MP, inert, and retain metallic conductivity."
        ],
        {
          highYield: true,
          values: [v("Only Positive E0(M2+/M)", "Copper (+0.34 V)"), v("d0 Colored Ions", "MnO4-, Cr2O7^2-, CrO4^2- (LMCT)")],
          formulas: [f("Cu+ Disproportionation", "2\\text{Cu}^+(aq) \\rightarrow \\text{Cu}^{2+}(aq) + \\text{Cu}(s)")]
        }
      ),
      note(
        "K2Cr2O7 & KMnO4 Chemistry",
        [
          "$\\text{K}_2\\text{Cr}_2\\text{O}_7$: from $\\text{FeCr}_2\\text{O}_4 \\to \\text{Na}_2\\text{CrO}_4$ (yellow) $\\xrightarrow{\\text{H}^+} \\text{Na}_2\\text{Cr}_2\\text{O}_7 \\xrightarrow{\\text{KCl}} \\text{K}_2\\text{Cr}_2\\text{O}_7$ (orange). pH switch: $2\\text{CrO}_4^{2-} + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-} + \\text{H}_2\\text{O}$.",
          "$\\text{Cr}_2\\text{O}_7^{2-}$ has 6 equal terminal Cr–O ($163\\,\\text{pm}$) + 2 longer bridging Cr–O ($179\\,\\text{pm}$), $\\angle 126^\\circ$; chromyl chloride ($\\text{CrO}_2\\text{Cl}_2$) fails for covalent $\\text{HgCl}_2, \\text{AgCl}, \\text{PbCl}_2$.",
          "$\\text{KMnO}_4$: $\\text{MnO}_2 + \\text{KOH} + \\text{O}_2 \\to \\text{K}_2\\text{MnO}_4$ (**green, paramagnetic $d^1$**) $\\xrightarrow{\\text{ox/acid}} \\text{KMnO}_4$ (**purple, diamagnetic $d^0$**); $2\\text{KMnO}_4 \\xrightarrow{513\\,\\text{K}} \\text{K}_2\\text{MnO}_4 + \\text{MnO}_2 + \\text{O}_2$.",
          "$\\text{KMnO}_4$ medium switch: in **acid**, $\\text{I}^- \\to \\text{I}_2$ ($\\text{Mn}^{2+}$); in **neutral/faintly alkaline**, **$\\text{I}^- \\to \\text{IO}_3^-$** and **$\\text{S}_2\\text{O}_3^{2-} \\to \\text{SO}_4^{2-}$** ($\\text{MnO}_2$)!"
        ],
        {
          highYield: true,
          values: [v("MnO4^2- vs MnO4-", "Green Paramagnetic vs Purple Diamagnetic"), v("KMnO4 + I- (Neutral/Base)", "Gives IO3- (NOT I2!)")],
          formulas: [f("KMnO4 Heating", "2\\text{KMnO}_4 \\xrightarrow{513\\,\\text{K}} \\text{K}_2\\text{MnO}_4 + \\text{MnO}_2 + \\text{O}_2")]
        }
      ),
      note(
        "Lanthanoids (4f) & Actinoids (5f)",
        [
          "Lanthanoids with $5d^1$: **Ce ($4f^1 5d^1$), Gd ($4f^7 5d^1$), Lu ($4f^{14} 5d^1$)**; only **Pm (61)** is radioactive. Oxidants: $\\text{Ce}^{4+} (f^0), \\text{Tb}^{4+} (f^7)$; Reductants: $\\text{Eu}^{2+} (f^7), \\text{Yb}^{2+} (f^{14})$.",
          "Lanthanoid contraction (poor $4f$ shielding): $4d \\approx 5d$ ($\\text{Zr} \\approx \\text{Hf}$); hydroxide basicity drops $\\text{La(OH)}_3 > \\dots > \\text{Lu(OH)}_3$; Mischmetall $= 95\\%$ Ln $+ 5\\%$ Fe.",
          "Actinoids: ALL radioactive; **greater contraction** ($5f$ shields worse than $4f$); wider OS up to **$+7$ (Np, Pu)**; stronger complexing tendency and more basic hydroxides than lanthanoids."
        ],
        {
          highYield: true,
          values: [v("5d1 Lanthanoids", "Ce, Gd, Lu"), v("Contraction Strength", "Actinoid (5f) > Lanthanoid (4f)")],
          formulas: [f("Ln(OH)3 Basicity", "\\text{La(OH)}_3 > \\dots > \\text{Lu(OH)}_3")]
        }
      )
    ],
    mindMap: [
      branch("d-Block Trends", "Properties, OS & E deg anomalies", [
        ["Non-Transition & Dips", "Zn/Cd/Hg not transition; Mn/Tc dip in MP & d_aH", "", true],
        ["OS & E deg Anomalies", "O beats F; Cu only +0.34 V; Cr2+ > Fe2+ reductant (t2g^3)", "2\\text{Cu}^+ \\rightarrow \\text{Cu}^{2+} + \\text{Cu}", true],
        ["LMCT & Interstitials", "d0 MnO4-/Cr2O7^2- colored by LMCT; interstitials conduct", "\\mu = \\sqrt{n(n+2)}\\,\\text{BM}", true]
      ]),
      branch("K2Cr2O7 & KMnO4", "Preparations, structures & redox", [
        ["Dichromate", "pH switch CrO4^2-(yel) <-> Cr2O7^2-(org); 6 term + 2 bridge", "2\\text{CrO}_4^{2-} + 2\\text{H}^+ \\rightleftharpoons \\text{Cr}_2\\text{O}_7^{2-} + \\text{H}_2\\text{O}", true],
        ["Permanganate", "MnO4^2- green para vs MnO4- purple dia; neutral I- -> IO3-", "2\\text{KMnO}_4 \\xrightarrow{513\\,\\text{K}} \\text{K}_2\\text{MnO}_4 + \\text{MnO}_2 + \\text{O}_2", true]
      ]),
      branch("f-Block (4f & 5f)", "Lanthanoids & Actinoids", [
        ["Lanthanoids", "Ce/Gd/Lu have 5d1; Ce4+/Eu2+; La(OH)3 > Lu(OH)3; Mischmetall", "", true],
        ["Actinoids", "All radioactive; 5f contraction > 4f; OS up to +7 (Np, Pu)", "", true]
      ])
    ]
  }
];

export default PACK;