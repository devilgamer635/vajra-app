import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "some-basic-concepts-of-chemistry",
    overview: "Laws of chemical combination, mole concept & STP/NTP molar volume, empirical & molecular formulas, limiting reagent, POAC, percentage yield/purity, oleum & H2O2 labeling, eudiometry, and concentration interconversions.",
    flashcards: [
      fc(
        "Laws of Chemical Combination",
        "Basic Laws",
        "Distinguish the Laws of Conservation of Mass, Definite Proportions, Multiple Proportions, and Gay-Lussac / Avogadro.",
        "Conservation of Mass (Lavoisier): total mass stays constant in non-nuclear reactions. Definite Proportions (Proust): fixed mass ratio in a pure compound (fails for isotopes & non-stoichiometric berthollides like $\\text{Fe}_{0.93}\\text{O}$). Multiple Proportions (Dalton): fixed mass of A combines with B in simple whole-number ratios (e.g. $\\text{CO}, \\text{CO}_2$). Gay-Lussac: reacting gas volumes at same $T, P$ bear simple whole ratios; Avogadro: $V \\propto n$ at same $T, P$.",
        [
          "Law of Multiple Proportions applies ONLY when the SAME two elements form two or more different compounds (e.g. $\\text{NO}, \\text{NO}_2, \\text{N}_2\\text{O}_5$).",
          "Law of Reciprocal Proportions (Richter): mass ratios of A and B combining separately with fixed C relate simply to their ratio in AB.",
          "Dulong-Petit approximation for solid metals: $\\text{Atomic Mass} \\times \\text{Specific Heat (cal/g}\\cdot^\\circ\\text{C)} \\approx 6.4$."
        ],
        {
          formulas: [f("Avogadro's Law", "V \\propto n \\;(\\text{const } T, P)"), f("Dulong-Petit", "M_{\\text{approx}} \\approx \\frac{6.4}{s\\,(\\text{cal g}^{-1}\\,^\\circ\\text{C}^{-1})}")],
          trap: "Claiming Law of Definite Proportions holds for different isotopic mixtures (e.g. $\\text{H}_2\\text{O}$ vs $\\text{D}_2\\text{O}$ have different H:O mass ratios!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Laws", "NCERT"]
        }
      ),
      fc(
        "Mole Concept, AMU & STP Molar Volume",
        "Mole Concept",
        "Write all 3 ways to compute moles $n$, exact $N_A$ & $1\\,\\text{amu}$, and old vs new IUPAC STP molar volumes.",
        "$n = \\frac{w}{M} = \\frac{N}{N_A} = \\frac{V_{\\text{gas}}}{V_m}$ with $N_A = 6.022\\times 10^{23}\\,\\text{mol}^{-1}$ and $1\\,\\text{u} = \\frac{1}{12}m(^{12}\\text{C}) = \\frac{1}{N_A}\\,\\text{g} = 1.66\\times 10^{-24}\\,\\text{g}$. Old STP ($0^\\circ\\text{C}, 1\\,\\text{atm}$): $V_m = 22.4\\,\\text{L}$; New IUPAC STP ($0^\\circ\\text{C}, 1\\,\\text{bar}$): $V_m = 22.7\\,\\text{L}$.",
        [
          "Gram atomic mass = mass of $1\\,\\text{mol}$ of atoms in grams (e.g. $16\\,\\text{g}$ for O); mass of ONE O-atom $= 16\\,\\text{u} = 16/N_A\\,\\text{g}$.",
          "Vapour density of a gas relative to $\\text{H}_2$: $VD = \\frac{M_{\\text{gas}}}{2} \\implies M_{\\text{gas}} = 2 \\times VD$.",
          "Average atomic mass of isotopes: $M_{\\text{avg}} = \\frac{\\sum (\\text{\\%}_i \\times M_i)}{100}$; average molar mass of gas mixture: $M_{\\text{mix}} = \\frac{\\sum n_i M_i}{\\sum n_i}$ (mole-weighted, NOT mass-weighted!)."
        ],
        {
          formulas: [f("Moles", "n = \\frac{w}{M} = \\frac{N}{N_A} = \\frac{V_{\\text{STP}}}{22.4\\,\\text{L}}"), f("Vapour Density", "M = 2 \\times VD")],
          trap: "Using $V/22.4$ for LIQUIDS like water ($18\\,\\text{mL}$ of liquid $\\text{H}_2\\text{O}$ is $1\\,\\text{mol}$, NOT $18/22400\\,\\text{mol}$!) or forgetting new STP ($1\\,\\text{bar}$) uses $22.7\\,\\text{L}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Trap"]
        }
      ),
      fc(
        "Empirical Formula, Molecular Formula & Minimum Molar Mass",
        "Stoichiometry",
        "How do you find Empirical Formula, Molecular Formula, and Minimum Molecular Mass from percentage composition?",
        "Divide each element's mass $\\%$ by its atomic mass $\\to$ divide by smallest value $\\to$ scale to whole numbers for Empirical Formula. $\\text{MF} = n \\times \\text{EF}$ where $n = \\frac{M_{\\text{molecular}}}{M_{\\text{empirical}}}$. Minimum molecular mass (at least 1 atom of element X): $M_{\\min} = \\frac{100 \\times M_X}{\\%\\text{ of } X}$.",
        [
          "For combustion analysis of $\\text{C}_x\\text{H}_y\\text{O}_z$: mass of $\\text{C} = \\frac{12}{44}\\,m(\\text{CO}_2)$, mass of $\\text{H} = \\frac{2}{18}\\,m(\\text{H}_2\\text{O})$, and mass of $\\text{O} = m_{\\text{sample}} - m_{\\text{C}} - m_{\\text{H}}$.",
          "Example: Insulin contains $3.4\\%$ sulfur ($M_S = 32$) $\\implies M_{\\min} = \\frac{100 \\times 32}{3.4} \\approx 941\\,\\text{g/mol}$ (if 2 S atoms present, $M = 2 \\times M_{\\min}$).",
          "Check if $M_{\\text{molecular}}$ is given indirectly via Vapour Density ($M = 2\\,VD$)."
        ],
        {
          formulas: [f("Minimum Molar Mass", "M_{\\min} = \\frac{100 \\times M_X}{\\%\\text{ of } X}"), f("Combustion C & H", "m_{\\text{C}} = \\frac{12}{44}m_{\\text{CO}_2},\\; m_{\\text{H}} = \\frac{2}{18}m_{\\text{H}_2\\text{O}}")],
          trap: "Using $1/18$ instead of $2/18$ for hydrogen mass from $\\text{H}_2\\text{O}$ (1 mole $\\text{H}_2\\text{O}$ has $2\\,\\text{g}$ of H!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "PYQ"]
        }
      ),
      fc(
        "Limiting Reagent, Percentage Yield & Purity",
        "Stoichiometry",
        "State the exact rule to identify the Limiting Reagent (LR) and apply percentage yield and purity.",
        "For $aA + bB \\to cC$: compute $\\frac{n_A}{a}$ and $\\frac{n_B}{b}$ — whichever ratio is **SMALLER** is the Limiting Reagent! All product moles are governed strictly by the LR: $n_{C,\\text{theo}} = c\\left(\\frac{n_{\\text{LR}}}{\\text{coeff}_{\\text{LR}}}\\right)$. Percentage yield $= \\frac{\\text{Actual yield}}{\\text{Theoretical yield}}\\times 100\\%$; percentage purity $= \\frac{\\text{Pure reactant mass}}{\\text{Impure sample mass}}\\times 100\\%$.",
        [
          "NEVER identify the LR by comparing raw grams or raw moles without dividing by the stoichiometric coefficient!",
          "For consecutive reactions ($A \\xrightarrow{y_1} B \\xrightarrow{y_2} C$), overall fractional yield multiplies: $y_{\\text{net}} = y_1 \\times y_2$.",
          "Excess reagent remaining $= n_{\\text{excess},0} - \\text{coeff}_{\\text{excess}} \\times \\left(\\frac{n_{\\text{LR}}}{\\text{coeff}_{\\text{LR}}}\\right)$."
        ],
        {
          formulas: [f("LR Test", "\\text{LR} = \\arg\\min\\left(\\frac{n_i}{\\nu_i}\\right)"), f("Percent Yield", "\\%\\text{Yield} = \\frac{\\text{Actual}}{\\text{Theoretical}}\\times 100\\%")],
          trap: "Picking the reactant with fewer grams (or fewer moles) as LR without dividing by its balanced equation coefficient!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Stoichiometry", "High-Yield"]
        }
      ),
      fc(
        "POAC (Principle of Atom Conservation)",
        "Stoichiometry Shortcuts",
        "When and how do you use POAC to solve multi-step stoichiometry problems without balancing equations?",
        "Since atoms are neither created nor destroyed, for any conserved atom X that enters ONLY from reactant A and exits ONLY into product B: $(\\text{atoms of X in A}) \\times n_A = (\\text{atoms of X in B}) \\times n_B$.",
        [
          "Example: $\\text{KClO}_3 \\to \\text{KCl} + \\text{O}_2$ — POAC on O gives $3\\,n(\\text{KClO}_3) = 2\\,n(\\text{O}_2)$ instantly without balancing!",
          "Especially powerful for multi-step industrial syntheses (e.g. $\\text{FeS}_2 \\to \\text{SO}_2 \\to \\text{SO}_3 \\to \\text{H}_2\\text{SO}_4 \\implies 2\\,n(\\text{FeS}_2) = 1\\,n(\\text{H}_2\\text{SO}_4)$ if $100\\%$ yield!).",
          "CAUTION: Do NOT apply POAC on an atom (like O in combustion in air) if it comes from or goes to multiple unmeasured species!"
        ],
        {
          formulas: [f("POAC", "\\nu_{X,A}\\,n_A = \\nu_{X,B}\\,n_B")],
          trap: "Applying POAC on an element that splits into TWO different products without summing both products on the RHS!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortcut", "JEE Main"]
        }
      ),
      fc(
        "Concentration Terms: Temperature Dependence",
        "Concentration Terms",
        "List all major concentration terms and classify which ones depend on temperature vs stay strictly temperature-independent.",
        "Temperature-DEPENDENT (contain volume $V$): Molarity $M = \\frac{n_{\\text{solute}}}{V_{\\text{sol (L)}}}$, Normality $N = M \\times n_f$, Formality, $\\%(w/V)$, $\\%(V/V)$. Temperature-INDEPENDENT (pure mass/mole ratios): Molality $m = \\frac{n_{\\text{solute}}}{w_{\\text{solvent (kg)}}}$, Mole fraction $X_i = \\frac{n_i}{\\sum n_j}$, $\\%(w/w)$, mass-based ppm.",
        [
          "Dilution law (moles of solute conserved): $M_1 V_1 = M_2 V_2$; mixing two non-reacting solutions of the same solute: $M_{\\text{mix}} = \\frac{M_1 V_1 + M_2 V_2}{V_1 + V_2}$.",
          "For pure water ($\\rho = 1\\,\\text{g/mL}$): molarity $= \\frac{1000}{18} = 55.55\\,\\text{M}$ (and molality $= 55.55\\,\\text{m}$).",
          "PPM (mass/mass): $\\text{ppm} = \\frac{w_{\\text{solute}}}{w_{\\text{solution}}}\\times 10^6$ (for dilute aqueous solutions, $1\\,\\text{ppm} \\approx 1\\,\\text{mg/L}$)."
        ],
        {
          formulas: [f("Molarity & Molality", "M = \\frac{n_B}{V_{\\text{sol (L)}}},\\quad m = \\frac{n_B}{w_{A\\text{ (kg)}}}"), f("Dilution", "M_1 V_1 = M_2 V_2")],
          trap: "Using mass of SOLUTION instead of mass of SOLVENT in the denominator of molality $m$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Concentration", "High-Yield"]
        }
      ),
      fc(
        "Concentration Interconversion Shortcuts",
        "Concentration Terms",
        "Write the exact conversion formulas linking Molarity $M$, Molality $m$, Mole fraction $X_B$, density $d$ (in g/mL), and $\\%(w/w)$ ($x$).",
        "$M = \\frac{10\\,x\\,d}{M_B}$; $m = \\frac{1000\\,M}{1000\\,d - M\\,M_B}$; and $m = \\frac{1000\\,X_B}{(1 - X_B)M_A}$ (for aqueous solutions, $M_A = 18 \\implies m = \\frac{55.55\\,X_B}{1 - X_B}$).",
        [
          "Check units carefully! In $m = \\frac{1000M}{1000d - M M_B}$ and $M = \\frac{10 x d}{M_B}$, density $d$ MUST be in $\\text{g/mL}$ (or $\\text{g/cm}^3$) and molar mass $M_B$ in $\\text{g/mol}$!",
          "Inverse relation for density from $M$ and $m$: $d = M\\left(\\frac{1}{m} + \\frac{M_B}{1000}\\right)$.",
          "For very dilute aqueous solutions ($d \\approx 1\\,\\text{g/mL}, M M_B \\ll 1000$): $m \\approx M$ (and for $d = 1$, $1\\,\\text{M}$ is ALWAYS MORE concentrated than $1\\,\\text{m}$ because $1\\,\\text{L}$ solution has $< 1\\,\\text{kg}$ solvent!)."
        ],
        {
          formulas: [f("M from %(w/w)", "M = \\frac{10\\,(\\%w/w)\\,d}{M_B}"), f("m from M & d", "m = \\frac{1000\\,M}{1000\\,d - M\\,M_B}"), f("m from X_B", "m = \\frac{1000\\,X_B}{(1 - X_B)M_A}")],
          trap: "Plugging density in $\\text{kg/m}^3$ (like $1200$) instead of $\\text{g/mL}$ ($1.2$) into $1000d - M M_B$, or thinking $1\\,\\text{m}$ aqueous solution is more concentrated than $1\\,\\text{M}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Concentration", "PYQ"]
        }
      ),
      fc(
        "Oleum Labeling (% Free SO3)",
        "Special Concentrations",
        "What does '$109\\%$ labelled oleum' mean, and what is the shortcut formula for $\\%$ of free $\\text{SO}_3$?",
        "Oleum is $\\text{H}_2\\text{SO}_4 + \\text{SO}_3$ ($\\text{H}_2\\text{S}_2\\text{O}_7$). A label of $(100 + x)\\%$ means $100\\,\\text{g}$ oleum reacts with $x\\,\\text{g}$ of $\\text{H}_2\\text{O}$ ($\text{SO}_3 + \\text{H}_2\\text{O} \\to \\text{H}_2\\text{SO}_4$) to yield $(100 + x)\\,\\text{g}$ of pure $\\text{H}_2\\text{SO}_4$. Thus $\\%\\text{ free SO}_3 = \\frac{80}{18}\\,x = \\frac{40}{9}\\,x$!",
        [
          "Check maximum possible oleum label ($100\\%$ pure $\\text{SO}_3$): $x_{\\max} = \\frac{18}{80}\\times 100 = 22.5 \\implies$ max label is **$122.5\\%$**!",
          "Example: $109\\%$ oleum has $x = 9 \\implies \\%\\text{ free SO}_3 = \\frac{40}{9}\\times 9 = 40\\%$ (and $60\\%$ $\\text{H}_2\\text{SO}_4$).",
          "Mixing $w_1$ of $(100+x_1)\\%$ and $w_2$ of $(100+x_2)\\%$ oleum gives weighted label $(100 + \\frac{w_1 x_1 + w_2 x_2}{w_1 + w_2})\\%$."
        ],
        {
          formulas: [f("Free SO3 %", "\\%\\text{ free SO}_3 = \\frac{40}{9}\\,x"), f("Label Range", "100\\% \\le \\text{Label} \\le 122.5\\%")],
          trap: "Reading '$109\\%$ oleum' as $9\\%$ free $\\text{SO}_3$ — $9\\,\\text{g}$ is the mass of WATER needed, which corresponds to $40\\,\\text{g}$ ($40\\%$) free $\\text{SO}_3$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Oleum", "Shortcut"]
        }
      ),
      fc(
        "Volume Strength of H2O2 & Hardness of Water",
        "Special Concentrations",
        "Relate Volume Strength ($V$) of $\\text{H}_2\\text{O}_2$ to Normality, Molarity, and $\\%(w/V)$, plus define ppm hardness of water.",
        "'$V$-vol $\\text{H}_2\\text{O}_2$' means $1\\,\\text{L}$ solution gives $V\\,\\text{L}$ of $\\text{O}_2$ at STP ($2\\text{H}_2\\text{O}_2 \\to 2\\text{H}_2\\text{O} + \\text{O}_2$): $M = \\frac{V}{11.2}$ (old STP) or $\\frac{V}{11.35}$ (new STP); $N = \\frac{V}{5.6}$; $\\%(w/V) = \\frac{17}{56}\\,V$. Water hardness (in ppm $\\text{CaCO}_3$): $\\text{ppm} = \\frac{\\text{mass of CaCO}_3\\text{ eq}}{\\text{mass of water}}\\times 10^6$.",
        [
          "Remember $n$-factor of $\\text{H}_2\\text{O}_2$ in redox is $2$, so $N = 2M = V/5.6$!",
          "Equivalents shortcut for water hardness: $1\\,\\text{mol } \\text{Ca}^{2+}\\text{ or Mg}^{2+} \\equiv 1\\,\\text{mol CaCO}_3$ ($100\\,\\text{g}$): e.g. $120\\,\\text{mg MgSO}_4$ ($M=120$) $= 1\\,\\text{mmol} \\equiv 100\\,\\text{mg CaCO}_3$.",
          "Temporary hardness = $\\text{Ca(HCO}_3)_2, \\text{Mg(HCO}_3)_2$; Permanent hardness = chlorides & sulfates of $\\text{Ca}^{2+}, \\text{Mg}^{2+}$."
        ],
        {
          formulas: [f("H2O2 Volume Strength", "M = \\frac{V}{11.2},\\quad N = \\frac{V}{5.6}"), f("Hardness ppm", "\\text{Hardness} = \\frac{m_{\\text{CaCO}_3}}{m_{\\text{water}}}\\times 10^6")],
          trap: "Using $M = V/22.4$ instead of $V/11.2$ (forgetting that $2\\,\\text{mol H}_2\\text{O}_2$ produce only $1\\,\\text{mol O}_2$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["H2O2", "PYQ"]
        }
      ),
      fc(
        "Eudiometry (Hydrocarbon Gas Analysis)",
        "Gas Stoichiometry",
        "Write the general hydrocarbon combustion equation and the exact gas-absorbing reagents used in eudiometry.",
        "$\\text{C}_x\\text{H}_y(g) + \\left(x + \\frac{y}{4}\\right)\\text{O}_2(g) \\to x\\,\\text{CO}_2(g) + \\frac{y}{2}\\,\\text{H}_2\\text{O}(l)$. At room temperature, $\\text{H}_2\\text{O}$ condenses (volume $\\approx 0$), so volume contraction on cooling is $\\Delta V_1 = \\left(1 + \\frac{y}{4}\\right)V_{\\text{HC}}$ and volume absorbed by $\\text{KOH}$ is $\\Delta V_2 = V_{\\text{CO}_2} = x\\,V_{\\text{HC}}$!",
        [
          "Key eudiometry gas absorbents: $\\text{KOH/NaOH}$ absorbs acidic gases ($\\text{CO}_2, \\text{SO}_2, \\text{Cl}_2$); Alkaline pyrogallol absorbs $\\text{O}_2$; Turpentine oil absorbs $\\text{O}_3$; Ammoniacal $\\text{Cu}_2\\text{Cl}_2$ absorbs $\\text{CO}$; Conc. $\\text{H}_2\\text{SO}_4$ absorbs $\\text{H}_2\\text{O}, \\text{NH}_3$.",
          "Directly read $x = \\frac{V_{\\text{CO}_2}}{V_{\\text{HC}}}$ and $y = 4\\left(\\frac{\\Delta V_1}{V_{\\text{HC}}} - 1\\right)$!",
          "Always verify whether the problem specifies cooling to room temperature ($\\text{H}_2\\text{O}(l)$, negligible volume) or measuring above $100^\\circ\\text{C}$ ($\\text{H}_2\\text{O}(g)$, counts in gas volume!)."
        ],
        {
          formulas: [f("Combustion", "\\text{C}_x\\text{H}_y + \\left(x + \\frac{y}{4}\\right)\\text{O}_2 \\rightarrow x\\,\\text{CO}_2 + \\frac{y}{2}\\,\\text{H}_2\\text{O}"), f("Room-T Contraction", "\\Delta V_1 = \\left(1 + \\frac{y}{4}\\right)V_{\\text{HC}}")],
          trap: "Including liquid $\\text{H}_2\\text{O}$ volume in the gas contraction at room temperature, or forgetting that $\\text{KOH}$ absorbs $\\text{CO}_2$ while alkaline pyrogallol absorbs excess $\\text{O}_2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Eudiometry", "JEE Main"]
        }
      ),
      fc(
        "Significant Figures & Rounding Rules",
        "Measurements",
        "State the exact significant-figure rules for multiplication/division vs addition/subtraction.",
        "Multiplication & Division: round result to the FEWEST **significant figures** among inputs. Addition & Subtraction: round result to the FEWEST **decimal places** among inputs. Exact counts (e.g. $2$ balls, $100\\,\\text{cm/m}$) have INFINITE significant figures.",
        [
          "Zeros: leading zeros ($0.0025 \\to 2$ SF) are NOT significant; trapped zeros ($2.005 \\to 4$ SF) ARE significant; trailing zeros AFTER a decimal point ($3.500 \\to 4$ SF) ARE significant; trailing zeros in an integer without decimal ($2500$) are ambiguous (use scientific notation $2.50\\times 10^3$).",
          "Tie-breaking rounding rule (exact $5$): round to the NEAREST EVEN digit ($1.35 \\to 1.4$, $1.25 \\to 1.2$).",
          "Precision = closeness of repeated measurements to each other; Accuracy = closeness to the true value."
        ],
        {
          formulas: [f("Scientific Notation", "N \\times 10^n \\; (1 \\le N < 10)")],
          trap: "Using fewest significant figures instead of fewest DECIMAL PLACES in addition/subtraction (e.g. $12.11 + 18.0 + 1.012 = 31.1$, 1 decimal place, 3 SF!)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["NCERT", "Rules"]
        }
      )
    ],
    notes: [
      note(
        "Mole Concept, Laws & Empirical Formulas",
        [
          "Moles: $n = \\frac{w}{M} = \\frac{N}{N_A} = \\frac{V_{\\text{STP}}}{22.4\\,\\text{L}}$ ($22.7\\,\\text{L}$ at new IUPAC STP $0^\\circ\\text{C}, 1\\,\\text{bar}$); $1\\,\\text{u} = 1.66\\times 10^{-24}\\,\\text{g}$; $M = 2\\times VD$.",
          "Definite proportions fails for isotopes & berthollides; Multiple proportions applies to 2 elements forming multiple compounds; Dulong-Petit $M \\approx 6.4/s(\\text{cal/g}\\cdot^\\circ\\text{C})$.",
          "Minimum molar mass from element X: $M_{\\min} = \\frac{100\\,M_X}{\\%X}$; combustion analysis: $m_{\\text{C}} = \\frac{12}{44}m_{\\text{CO}_2}$, $m_{\\text{H}} = \\frac{2}{18}m_{\\text{H}_2\\text{O}}$."
        ],
        {
          highYield: true,
          values: [v("Old vs New STP V_m", "22.4 L (1 atm) vs 22.7 L (1 bar)"), v("Pure Water Molarity", "55.55 M")],
          formulas: [f("Min Mass", "M_{\\min} = \\frac{100 M_X}{\\%X}"), f("Vapour Density", "M = 2\\,VD")]
        }
      ),
      note(
        "Stoichiometry, Limiting Reagent, POAC & Eudiometry",
        [
          "Limiting Reagent = reactant with SMALLEST ratio $\\frac{n_i}{\\nu_i}$; all yields follow the LR; consecutive yields multiply.",
          "POAC (no balancing needed): for an atom conserved from A exclusively to B, $\\nu_{X,A} n_A = \\nu_{X,B} n_B$.",
          "Hydrocarbon combustion: $\\text{C}_x\\text{H}_y + (x + y/4)\\text{O}_2 \\to x\\,\\text{CO}_2 + (y/2)\\,\\text{H}_2\\text{O}$. At room $T$: $\\Delta V_1 = (1 + y/4)V_{\\text{HC}}$ and $V_{\\text{CO}_2} = x V_{\\text{HC}}$ (absorbed by $\\text{KOH}$).",
          "Eudiometry absorbents: $\\text{KOH} \\to \\text{CO}_2/\\text{SO}_2$; alkaline pyrogallol $\\to \\text{O}_2$; turpentine oil $\\to \\text{O}_3$; ammoniacal $\\text{Cu}_2\\text{Cl}_2 \\to \\text{CO}$."
        ],
        {
          highYield: true,
          values: [v("LR Rule", "Smallest n_i / coeff_i"), v("O2 Absorbent", "Alkaline pyrogallol")],
          formulas: [f("POAC", "\\nu_{X,A} n_A = \\nu_{X,B} n_B"), f("Contraction", "\\Delta V_1 = \\left(1 + \\frac{y}{4}\\right)V_{\\text{HC}}")]
        }
      ),
      note(
        "Concentration Terms, Oleum & H2O2 Labeling",
        [
          "Temperature-dependent (volume-based): $M, N, \\%(w/V), \\%(V/V)$. Temperature-independent (mass/mole-based): $m, X_i, \\%(w/w)$, mass ppm.",
          "Conversions ($d$ in $\\text{g/mL}$): $M = \\frac{10(\\%w/w)d}{M_B}$, $m = \\frac{1000M}{1000d - MM_B}$, $m = \\frac{1000 X_B}{(1-X_B)M_A}$.",
          "Oleum $(100 + x)\\%$: $\\%\\text{ free SO}_3 = \\frac{40}{9}x$ (max label $122.5\\%$).",
          "Volume strength $V$ of $\\text{H}_2\\text{O}_2$: $M = V/11.2$, $N = V/5.6$, $\\%(w/V) = 17V/56$."
        ],
        {
          highYield: true,
          values: [v("Max Oleum Label", "122.5% (100% SO3)"), v("H2O2 Strength", "M = V/11.2, N = V/5.6")],
          formulas: [f("m from M", "m = \\frac{1000M}{1000d - M M_B}"), f("Oleum SO3", "\\%\\text{SO}_3 = \\frac{40}{9}x")]
        }
      )
    ],
    mindMap: [
      branch("Mole & Laws", "Definitions, STP & composition", [
        ["Mole & STP", "n = w/M = N/N_A; 22.4 L (1 atm) vs 22.7 L (1 bar)", "n = \\frac{w}{M} = \\frac{N}{N_A}", true],
        ["Formulas", "Min mass = 100 M_X / %X; M = 2 VD", "M_{\\min} = \\frac{100 M_X}{\\%X}", true]
      ]),
      branch("Stoichiometry", "LR, POAC & eudiometry", [
        ["LR & POAC", "Smallest n/coeff is LR; POAC skips balancing", "\\nu_{X,A} n_A = \\nu_{X,B} n_B", true],
        ["Eudiometry", "KOH absorbs CO2; pyrogallol absorbs O2", "\\Delta V_1 = \\left(1 + \\frac{y}{4}\\right)V_{\\text{HC}}", true]
      ]),
      branch("Concentrations", "Interconversions, oleum & H2O2", [
        ["M, m & X", "M depends on T; m, X independent of T", "m = \\frac{1000M}{1000d - M M_B}", true],
        ["Oleum & H2O2", "%SO3 = (40/9)x; H2O2 M = V/11.2, N = V/5.6", "M = \\frac{V}{11.2}", true]
      ])
    ]
  },

  {
    slug: "structure-of-atom",
    overview: "Subatomic particles, electromagnetic radiation & Planck's quantum theory, photoelectric effect, Bohr model & H-spectrum, de Broglie & Heisenberg uncertainty, Schrodinger wave equation, quantum numbers, radial/angular nodes, shapes of orbitals, Aufbau/Pauli/Hund rules, and anomalous configurations.",
    flashcards: [
      fc(
        "Subatomic Particles & Specific Charge (e/m)",
        "Discovery & Basics",
        "Compare charge, mass, and specific charge ($e/m$) order of electron, proton, neutron, and $\\alpha$-particle.",
        "$e/m$ order (decreasing): $e^- \\gg p^+ > \\alpha = d^+ > n^0 (0)$. Note: electron $e/m = 1.7588\\times 10^{11}\\,\\text{C/kg}$; proton $m_p \\approx 1836\\,m_e$; neutron is slightly HEAVIER than proton ($m_n > m_p$) and has $e/m = 0$.",
        [
          "Cathode rays ($e^-$): $e/m$ is COMPLETELY INDEPENDENT of the gas or electrode material inside the discharge tube!",
          "Anode rays (canal rays, positive ions): $e/m$ DEPENDS on the nature of the gas (highest for $\\text{H}_2$ gas, i.e. $\\text{H}^+$!).",
          "Millikan's oil-drop experiment measured elementary charge $e = 1.602\\times 10^{-19}\\,\\text{C}$, enabling calculation of $m_e = e/(e/m)$."
        ],
        {
          formulas: [f("Specific Charge Order", "(e/m)_e \\gg (e/m)_p > (e/m)_\\alpha = (e/m)_d > (e/m)_n = 0")],
          trap: "Thinking anode rays have the same $e/m$ for all gases like cathode rays — anode rays are ionized gas atoms, so their $e/m$ varies with the gas!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["NCERT", "Basics"]
        }
      ),
      fc(
        "Planck's Quantum Theory & Photoelectric Chemistry",
        "Quantum Theory",
        "Write Planck's energy quantization, molar photon energy (1 Einstein), and Einstein's photoelectric equation.",
        "$E = h\\nu = \\frac{hc}{\\lambda}$ ($h = 6.626\\times 10^{-34}\\,\\text{J}\\cdot\\text{s}$); $1\\,\\text{Einstein} = N_A h\\nu$ (energy of $1\\,\\text{mol}$ of photons). Photoelectric effect: $h\\nu = h\\nu_0 + \\frac{1}{2}m_e v_{\\max}^2 = W_0 + eV_0$.",
        [
          "Energy shortcut: $E(\\text{eV}) = \\frac{1240}{\\lambda(\\text{nm})} = \\frac{12400}{\\lambda(\\text{\\AA})}$; $1\\,\\text{eV/atom} \\equiv 96.485\\,\\text{kJ/mol} \\approx 23.06\\,\\text{kcal/mol}$!",
          "Wave number $\\bar{\\nu} = \\frac{1}{\\lambda}$ (unit: $\\text{m}^{-1}$ or $\\text{cm}^{-1}$).",
          "Blackbody radiation (Planck) and photoelectric effect (Einstein) establish the PARTICLE nature of light."
        ],
        {
          formulas: [f("eV to kJ/mol", "1\\,\\text{eV/atom} = 96.485\\,\\text{kJ/mol}"), f("Photoelectric", "K_{\\max} = h\\nu - h\\nu_0")],
          trap: "Forgetting to multiply by $N_A$ when asked for energy per MOLE of photons (kJ/mol)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Quantum", "Formula"]
        }
      ),
      fc(
        "Bohr's Model & Hydrogen Spectrum",
        "Bohr Model",
        "Write Bohr's $r_n, v_n, E_n$ and Rydberg's wave-number formula for 1-electron species ($\\text{H}, \\text{He}^+, \\text{Li}^{2+}$).",
        "$r_n = 0.529\\frac{n^2}{Z}\\,\\text{\\AA}$, $v_n = 2.18\\times 10^6\\frac{Z}{n}\\,\\text{m/s}$, $E_n = -13.6\\frac{Z^2}{n^2}\\,\\text{eV} = -2.18\\times 10^{-18}\\frac{Z^2}{n^2}\\,\\text{J} = -1312\\frac{Z^2}{n^2}\\,\\text{kJ/mol}$. Rydberg: $\\bar{\\nu} = \\frac{1}{\\lambda} = R_H Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$ ($R_H = 109677\\,\\text{cm}^{-1}$).",
        [
          "Ionization Energy (IE) from ground state ($n=1 \\to \\infty$): $IE = +13.6\\,Z^2\\,\\text{eV}$; Separation Energy from orbit $n$: $+13.6\\frac{Z^2}{n^2}\\,\\text{eV}$.",
          "Spectral lines in sample ($n_2 \\to n_1$): $\\frac{(n_2 - n_1)(n_2 - n_1 + 1)}{2}$. Balmer lines ($n_1 = 2$) visible: $H_\\alpha (3\\to 2), H_\\beta (4\\to 2), H_\\gamma (5\\to 2), H_\\delta (6\\to 2)$.",
          "Limitations of Bohr model: fails for multi-electron atoms, cannot explain Zeeman effect (magnetic splitting), Stark effect (electric splitting), fine structure, or chemical bonding, and violates Heisenberg's uncertainty principle!"
        ],
        {
          formulas: [f("Bohr Energy (kJ/mol)", "E_n = -1312\\frac{Z^2}{n^2}\\,\\text{kJ/mol}"), f("Rydberg", "\\bar{\\nu} = 109677\\,Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)\\,\\text{cm}^{-1}")],
          trap: "Mixing up Zeeman effect (splitting of spectral lines in a MAGNETIC field) with Stark effect (splitting in an ELECTRIC field)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Bohr", "High-Yield"]
        }
      ),
      fc(
        "de Broglie & Heisenberg Uncertainty Principle",
        "Wave Mechanics",
        "Write de Broglie's wavelength and Heisenberg's position-momentum and position-velocity uncertainty inequalities.",
        "$\\lambda = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}}$ ($2\\pi r_n = n\\lambda_n$). Heisenberg: $\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi}$ and $\\Delta x \\cdot \\Delta v \\ge \\frac{h}{4\\pi m}$ (note $\\frac{h}{4\\pi} = 5.27\\times 10^{-35}\\,\\text{J}\\cdot\\text{s}$).",
        [
          "Heisenberg's principle rules out sharp circular Bohr orbits for microscopic particles like electrons, replacing them with probability clouds (orbitals!).",
          "For macroscopic objects (e.g. $1\\,\\text{g}$ ball), $\\frac{h}{4\\pi m} \\sim 10^{-31}\\,\\text{m}^2/\\text{s}$ is utterly negligible.",
          "If $\\Delta x = \\Delta p$, then $\\Delta v = \\frac{1}{2m}\\sqrt{\\frac{h}{\\pi}}$."
        ],
        {
          formulas: [f("Position-Momentum", "\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi}"), f("Position-Velocity", "\\Delta x \\cdot \\Delta v \\ge \\frac{h}{4\\pi m}")],
          trap: "Writing $\\frac{h}{2\\pi}$ instead of $\\frac{h}{4\\pi}$ in Heisenberg's inequality!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Uncertainty", "Formula"]
        }
      ),
      fc(
        "Four Quantum Numbers & Permitted Values",
        "Quantum Numbers",
        "List the 4 quantum numbers ($n, l, m_l, m_s$), their exact allowed ranges, and what each specifies.",
        "Principal $n \\in \\{1,2,3,\\dots\\}$ (shell, size, H-energy). Azimuthal $l \\in \\{0, 1, \\dots, n-1\\}$ (subshell shape: $s=0, p=1, d=2, f=3$). Magnetic $m_l \\in \\{-l, \\dots, 0, \\dots, +l\\}$ ($2l+1$ orientations). Spin $m_s = \\pm\\frac{1}{2}$ (NOT obtained from Schrodinger's equation!).",
        [
          "Capacity formulas: orbitals in subshell $l = 2l + 1$; max electrons in subshell $= 2(2l + 1)$; orbitals in shell $n = n^2$; max electrons in shell $n = 2n^2$.",
          "Quick validity check: ALWAYS verify $n \\ge 1$, $0 \\le l \\le n - 1$, $|m_l| \\le l$, and $m_s = \\pm 1/2$ (e.g. $l = n$ or $m_l = +2$ for $p$-orbital is IMPOSSIBLE!).",
          "Orbital angular momentum $= \\sqrt{l(l + 1)}\\frac{h}{2\\pi}$ (ZERO for ALL $s$-orbitals since $l = 0$!). Spin angular momentum $= \\sqrt{s(s + 1)}\\frac{h}{2\\pi} = \\frac{\\sqrt{3}}{2}\\frac{h}{2\\pi}$."
        ],
        {
          formulas: [f("Orbital Angular Momentum", "L = \\sqrt{l(l + 1)}\\frac{h}{2\\pi}"), f("Shell Capacity", "\\text{Orbitals} = n^2,\\quad e^-_{\\max} = 2n^2")],
          trap: "Saying a $2s$ or $3s$ electron has orbital angular momentum $n\\hbar$ (Bohr!) — in quantum mechanics, EVERY $s$-electron has $l = 0 \\implies L = 0$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Quantum Numbers", "High-Yield"]
        }
      ),
      fc(
        "Radial, Angular & Total Nodes",
        "Schrodinger & Orbitals",
        "Write the exact formulas for radial (spherical) nodes, angular (planar/conical) nodes, and total nodes of any orbital $(n, l)$.",
        "Radial nodes $= n - l - 1$; Angular nodes $= l$; Total nodes $= (n - l - 1) + l = n - 1$ (excluding $r = 0$ and $r = \\infty$).",
        [
          "Check examples: $1s$ ($0, 0, 0$); $2s$ ($1, 0, 1$); $2p$ ($0, 1, 1$); $3d$ ($0, 2, 2$); $4p$ ($2, 1, 3$); $4f$ ($0, 3, 3$).",
          "CRITICAL EXCEPTION ON NODAL PLANES: Four of the five $d$-orbitals ($d_{xy}, d_{yz}, d_{xz}, d_{x^2-y^2}$) have $2$ nodal PLANES, whereas **$d_{z^2}$ has ZERO nodal planes** and instead has **2 nodal CONES** (still 2 angular nodes total!)!",
          "Number of peaks in the Radial Probability Distribution ($4\\pi r^2 R^2$ vs $r$) equals $n - l$ (e.g. $3s$ has $3$ peaks and $2$ radial nodes)."
        ],
        {
          formulas: [f("Node Counts", "\\text{Radial} = n - l - 1,\\quad \\text{Angular} = l,\\quad \\text{Total} = n - 1"), f("RPD Peaks", "\\text{Peaks in } 4\\pi r^2 R^2 = n - l")],
          trap: "Saying $d_{z^2}$ has 2 nodal planes — it has 2 angular nodes that are CONES (zero nodal planes)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Nodes", "Trap"]
        }
      ),
      fc(
        "Wavefunction Plots: $\\psi$, $\\psi^2$ & $4\\pi r^2 \\psi^2$",
        "Schrodinger Graphs",
        "Compare the behavior at $r = 0$ and the number of zeros for $R(r)$ vs $r$, $R^2(r)$ vs $r$, and $4\\pi r^2 R^2(r)$ vs $r$.",
        "At $r = 0$: for $s$-orbitals ($l = 0$), $R(0) \\ne 0$ and $R^2(0) \\ne 0$ (peaks at nucleus!), whereas for $p, d, f$ ($l \\ge 1$), $R(0) = 0$. For ALL orbitals (including $1s, 2s$!), the Radial Probability Distribution $P(r) = 4\\pi r^2 R^2(r)$ starts strictly at **$0$ at $r = 0$** (because $r^2 = 0$)!",
        [
          "For $1s$ of Hydrogen: $P(r) = 4\\pi r^2 R_{1s}^2$ reaches its single maximum right at the Bohr radius $r = a_0 = 0.529\\,\\text{\\AA}$!",
          "Count radial nodes from a graph by counting crossings/touches of the $r$-axis STRICTLY between $0 < r < \\infty$ (do NOT count $r = 0$ or $r \\to \\infty$!).",
          "On a $R(r)$ vs $r$ plot, the curve CROSSES into negative values at every radial node; on $R^2(r)$ and $4\\pi r^2 R^2(r)$, it stays $\\ge 0$ and touches $0$."
        ],
        {
          formulas: [f("Radial Probability Density", "P(r)\\,dr = 4\\pi r^2 [R(r)]^2\\,dr")],
          trap: "Starting the $4\\pi r^2 R^2$ graph of a $1s$ orbital at a non-zero value at $r = 0$ — $R^2(0) > 0$, but $4\\pi r^2 R^2(0) = 0$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Graphs", "JEE Main"]
        }
      ),
      fc(
        "Hydrogen Radial Wavefunction Decoding",
        "Schrodinger Equation",
        "Given an explicit radial wavefunction like $\\psi_{n,l}(r) \\propto (6 - \\sigma)\\sigma e^{-\\sigma/2}$ where $\\sigma = \\frac{2Zr}{na_0}$, how do you instantly identify the orbital $(n, l)$?",
        "1) The power of $\\sigma$ factored outside the polynomial equals **$l$** (here $\\sigma^1 \\implies l = 1$, a $p$-orbital!). 2) The number of positive real roots of the polynomial equals radial nodes **$n - l - 1$** (here $6 - \\sigma = 0$ gives 1 root $\\implies n - 1 - 1 = 1 \\implies n = 3$, so it is **$3p$**!).",
        [
          "Double check with the exponential factor $e^{-Zr/(na_0)}$: the denominator inside the exponent directly displays $n$!",
          "Example 2: $\\psi \\propto (2 - \\frac{r}{a_0})e^{-r/(2a_0)}$ $\\Rightarrow$ no leading $r^l$ ($l = 0$), 1 root ($n - 0 - 1 = 1 \\implies n = 2$) $\\Rightarrow$ **$2s$ orbital**, radial node at $r = 2a_0$!",
          "Notice the angular part too: no $\\theta, \\phi \\implies s$; $\\cos\\theta \\implies p_z$; $3\\cos^2\\theta - 1 \\implies d_{z^2}$."
        ],
        {
          formulas: [f("Radial Pattern", "R_{n,l}(r) \\propto r^l \\cdot P_{n-l-1}(r)\\,e^{-Zr/(na_0)}")],
          trap: "Counting the root $r = 0$ from $r^l$ as a radial node — radial nodes are strictly roots with $r > 0$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["JEE Adv", "Shortcut"]
        }
      ),
      fc(
        "Shapes of s, p, d Orbitals & Degeneracy",
        "Orbitals",
        "Compare the shapes/orientations of $s, p, d$ orbitals and contrast orbital energy order in H-atom vs multi-electron atoms.",
        "$s$: spherical (non-directional). $p$: dumbbell along $x, y, z$ ($p_x, p_y, p_z$). $d$: 4 cloverleafs ($d_{xy}, d_{yz}, d_{xz}$ BETWEEN axes; $d_{x^2-y^2}$ ALONG $x, y$ axes) + $d_{z^2}$ (dumbbell along $z$ + doughnut ring in $xy$-plane). In 1-electron H-atom: energy depends ONLY on $n$ ($3s = 3p = 3d$, degeneracy $= n^2$!). In multi-electron atoms: energy depends on BOTH $n$ and $l$ via $(n + l)$ rule!",
        [
          "Hydrogen excited-state degeneracy: $1^{\\text{st}}$ excited state ($n = 2$) is $4$-fold degenerate ($2s, 2p_x, 2p_y, 2p_z$); $2^{\\text{nd}}$ excited state ($n = 3$) is $9$-fold degenerate!",
          "Wait: $m_l = 0$ strictly corresponds to $p_z$ and $d_{z^2}$, while $p_x, p_y$ are linear combinations of $m_l = \\pm 1$.",
          "Because $s$-electrons penetrate closer to the nucleus than $p, d, f$, shielding lowers $E_{ns} < E_{np} < E_{nd} < E_{nf}$ in multi-electron atoms."
        ],
        {
          formulas: [f("H-Atom Degeneracy", "g_n = n^2 \\; (\\text{or } 2n^2\\text{ with spin})")],
          trap: "Saying $3s < 3p < 3d$ inside a Hydrogen atom (or $\\text{He}^+$) — in single-electron species there is NO inter-electron shielding, so $3s = 3p = 3d$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Orbitals", "Trap"]
        }
      ),
      fc(
        "Aufbau, Pauli, Hund & Anomalous Configurations",
        "Electronic Configuration",
        "State Aufbau $(n+l)$, Pauli, and Hund's rules, and list the key $3d$ & $4d$ anomalous ground-state configurations.",
        "Aufbau: fill lower $(n+l)$ first; if tied, fill lower $n$ first ($1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s, 4d, 5p, 6s, 4f, 5d, 6p$). Pauli: no two electrons share all 4 quantum numbers (max $2e^-$ per orbital, opposite spins). Hund: maximize parallel spins across degenerate orbitals before pairing. Exceptions ($3d$): $\\text{Cr}(24) = [\\text{Ar}]3d^5 4s^1$, $\\text{Cu}(29) = [\\text{Ar}]3d^{10} 4s^1$.",
        [
          "Why half-filled ($d^5$) and fully-filled ($d^{10}$) subshells have extra stability: (1) Symmetrical electron distribution (less shielding $\\implies$ higher $Z_{\\text{eff}}$), and (2) Maximum EXCHANGE ENERGY (number of parallel-spin pairs $= \\frac{n(n-1)}{2}$: $10$ exchanges in $d^5$ vs $6$ in $d^4$!).",
          "Key $4d$ exceptions (NCERT): $\\text{Nb}(41) 4d^4 5s^1, \\text{Mo}(42) 4d^5 5s^1, \\text{Ru}(44) 4d^7 5s^1, \\text{Rh}(45) 4d^8 5s^1, \\text{Pd}(46) 4d^{10} 5s^0, \\text{Ag}(47) 4d^{10} 5s^1$.",
          "Ionization rule for transition metals: ALWAYS remove electrons from the outermost $ns$ subshell FIRST before $(n-1)d$ (e.g., $\\text{Fe}^{2+} = [\\text{Ar}]3d^6 4s^0$, $\\text{Cr}^{3+} = [\\text{Ar}]3d^3$!)."
        ],
        {
          formulas: [f("Exchange Pairs", "N_{\\text{ex}} = \\frac{n(n - 1)}{2}"), f("Spin-Only Magnetic Moment", "\\mu = \\sqrt{n(n + 2)}\\,\\text{BM}")],
          trap: "Removing $3d$ electrons before $4s$ when writing configurations of transition-metal cations like $\\text{Fe}^{2+}$ or $\\text{Ti}^{2+}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Configuration", "High-Yield"]
        }
      ),
      fc(
        "Magnetic Moment & Unpaired Electron Counting",
        "Electronic Configuration",
        "Write the spin-only magnetic moment formula and quickly match common $\\mu$ values (BM) to unpaired electron count $n$.",
        "$\\mu = \\sqrt{n(n + 2)}\\,\\text{BM}$ ($1\\,\\text{BM} = 9.27\\times 10^{-24}\\,\\text{J/T}$). $n = 0 \\to 0$ (diamagnetic); $n = 1 \\to 1.73$; $n = 2 \\to 2.83$; $n = 3 \\to 3.87$; $n = 4 \\to 4.90$; $n = 5 \\to 5.92\\,\\text{BM}$.",
        [
          "Instant reading trick: the integer part of $\\mu$ (in BM) directly equals the number of unpaired electrons $n$ (e.g. $3.87 \\implies n = 3$; $5.92 \\implies n = 5$)!",
          "Total spin $S = \\frac{n}{2}$, spin multiplicity $= 2S + 1 = n + 1$.",
          "Check maximum unpaired electrons in $3d$ neutral atoms: $\\text{Cr}(3d^5 4s^1)$ has **$6$ unpaired electrons** ($\\mu = \\sqrt{48} \\approx 6.93\\,\\text{BM}$), beating $\\text{Mn}(3d^5 4s^2, n = 5)$!"
        ],
        {
          formulas: [f("Magnetic Moment", "\\mu = \\sqrt{n(n + 2)}\\,\\text{BM}"), f("Spin Multiplicity", "2S + 1 = n + 1")],
          trap: "Saying $\\text{Mn}$ has more unpaired electrons than $\\text{Cr}$ — $\\text{Cr}$ ($3d^5 4s^1$) has $6$ unpaired electrons while $\\text{Mn}$ ($3d^5 4s^2$) has only $5$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Magnetism", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "Quantum Theory, Bohr Model & H-Spectrum",
        [
          "Specific charge $e/m$: $e^- \\gg p^+ > \\alpha = d^+ > n^0 (0)$; cathode ray $e/m$ is gas-independent, anode ray $e/m$ depends on gas.",
          "$E = h\\nu = \\frac{1240}{\\lambda(\\text{nm})}\\,\\text{eV}$; $1\\,\\text{eV/atom} = 96.485\\,\\text{kJ/mol}$; photoelectric $K_{\\max} = h\\nu - W_0$.",
          "Bohr (1-electron species): $r_n = 0.529\\frac{n^2}{Z}\\,\\text{\\AA}$, $v_n = 2.18\\times 10^6\\frac{Z}{n}\\,\\text{m/s}$, $E_n = -13.6\\frac{Z^2}{n^2}\\,\\text{eV} = -1312\\frac{Z^2}{n^2}\\,\\text{kJ/mol}$.",
          "Rydberg: $\\bar{\\nu} = 109677\\,Z^2\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)\\,\\text{cm}^{-1}$; Zeeman = magnetic field splitting, Stark = electric field splitting.",
          "de Broglie $\\lambda = h/(mv)$ ($2\\pi r_n = n\\lambda_n$); Heisenberg $\\Delta x\\cdot\\Delta p \\ge \\frac{h}{4\\pi}$ ($\\Delta x\\cdot\\Delta v \\ge \\frac{h}{4\\pi m}$)."
        ],
        {
          highYield: true,
          values: [v("Rydberg Constant", "109677 cm^-1"), v("Heisenberg Limit", "h / (4 pi)")],
          formulas: [f("Bohr Energy", "E_n = -13.6\\frac{Z^2}{n^2}\\,\\text{eV}"), f("Heisenberg", "\\Delta x\\cdot\\Delta v \\ge \\frac{h}{4\\pi m}")]
        }
      ),
      note(
        "Quantum Numbers, Nodes & Wavefunction Plots",
        [
          "Allowed values: $n \\ge 1$, $0 \\le l \\le n-1$, $-l \\le m_l \\le +l$, $m_s = \\pm 1/2$ (spin does not come from Schrodinger's equation).",
          "Capacities: subshell $2l+1$ orbitals ($2(2l+1)\\,e^-$); shell $n^2$ orbitals ($2n^2\\,e^-$); orbital angular momentum $L = \\sqrt{l(l+1)}\\frac{h}{2\\pi}$ ($0$ for all $s$-orbitals!).",
          "Nodes: radial $= n - l - 1$, angular $= l$, total $= n - 1$; $d_{z^2}$ has $2$ nodal CONES and $0$ nodal planes.",
          "Radial probability density $4\\pi r^2 R^2$ ALWAYS starts at $0$ at $r = 0$, has $n - l$ peaks (1s peaks at $r = a_0$), and $n - l - 1$ radial nodes.",
          "Decoding $R_{n,l}(r) \\propto r^l P_{n-l-1}(r) e^{-Zr/(na_0)}$: leading power of $r$ gives $l$; positive roots give $n - l - 1$."
        ],
        {
          highYield: true,
          values: [v("d_z^2 Nodal Planes", "0 (has 2 nodal cones)"), v("s-Orbital Angular Mom", "0 (since l = 0)")],
          formulas: [f("Nodes", "\\text{Radial} = n - l - 1,\\; \\text{Angular} = l,\\; \\text{Total} = n - 1"), f("Orbital L", "L = \\sqrt{l(l+1)}\\frac{h}{2\\pi}")]
        }
      ),
      note(
        "Filling Rules, Anomalies & Magnetism",
        [
          "H-atom energy depends ONLY on $n$ ($3s = 3p = 3d$, degeneracy $= n^2$); multi-electron atoms follow $(n + l)$ Aufbau rule.",
          "Key ground-state exceptions: $\\text{Cr}(3d^5 4s^1)$, $\\text{Cu}(3d^{10} 4s^1)$, $\\text{Mo}(4d^5 5s^1)$, $\\text{Pd}(4d^{10} 5s^0)$, $\\text{Ag}(4d^{10} 5s^1)$ due to symmetry + max exchange energy ($\\frac{n(n-1)}{2}$ pairs).",
          "Transition cations ALWAYS lose $ns$ electrons BEFORE $(n-1)d$ electrons.",
          "Spin-only magnetic moment $\\mu = \\sqrt{n(n + 2)}\\,\\text{BM}$ (integer part equals $n$); $\\text{Cr}$ has $6$ unpaired electrons ($\\sqrt{48}\\,\\text{BM}$)."
        ],
        {
          highYield: true,
          values: [v("3d Exceptions", "Cr (3d^5 4s^1) & Cu (3d^10 4s^1)"), v("4d Zero-5s Exception", "Pd (4d^10 5s^0)")],
          formulas: [f("Magnetic Moment", "\\mu = \\sqrt{n(n + 2)}\\,\\text{BM}"), f("Exchange Pairs", "N_{\\text{ex}} = \\frac{n(n - 1)}{2}")]
        }
      )
    ],
    mindMap: [
      branch("Bohr & Quantum Theory", "Photons, orbits, de Broglie & Heisenberg", [
        ["Bohr & Spectra", "1-electron only; E = -13.6 Z^2/n^2 eV", "E_n = -13.6\\frac{Z^2}{n^2}\\,\\text{eV}", true],
        ["Wave Mechanics", "lambda = h/(mv); delta x * delta p >= h/(4 pi)", "\\Delta x\\,\\Delta p \\ge \\frac{h}{4\\pi}", true]
      ]),
      branch("Quantum Numbers & Nodes", "Orbitals, radial plots & degeneracy", [
        ["4 Quantum Numbers", "L = sqrt(l(l+1)) h/(2 pi); s has L = 0", "L = \\sqrt{l(l+1)}\\frac{h}{2\\pi}", true],
        ["Nodes & Plots", "Radial n-l-1, angular l; 4 pi r^2 R^2 = 0 at r = 0", "\\text{Nodes} = n - 1", true]
      ]),
      branch("Configurations & Magnetism", "Aufbau, anomalies & BM", [
        ["Exceptions & Ions", "Cr, Cu, Mo, Pd, Ag; cations lose ns first", "N_{\\text{ex}} = \\frac{n(n-1)}{2}", true],
        ["Magnetic Moment", "mu = sqrt(n(n+2)) BM; Cr has 6 unpaired e-", "\\mu = \\sqrt{n(n+2)}\\,\\text{BM}", true]
      ])
    ]
  },

  {
    slug: "classification-of-elements-and-periodicity",
    overview: "Modern periodic law, IUPAC naming >100, block & period/group identification, Slater's rules & Z_eff, atomic/ionic/isoelectronic radii & lanthanoid contraction, ionization enthalpy & exceptions, electron gain enthalpy anomalies, electronegativity scales, oxide nature, and diagonal relationships.",
    flashcards: [
      fc(
        "Modern Periodic Law & IUPAC Naming ($Z > 100$)",
        "Modern Periodic Table",
        "State Moseley's Modern Periodic Law and the IUPAC systematic naming roots for elements with $Z > 100$.",
        "Physical and chemical properties are periodic functions of **atomic number $Z$** (proved by Moseley's $\\sqrt{\\nu} = a(Z - b)$). IUPAC roots: 0=nil, 1=un, 2=bi, 3=tri, 4=quad, 5=pent, 6=hex, 7=sept, 8=oct, 9=enn + '-ium'.",
        [
          "Spelling elisions: drop one 'i' in bi+ium/tri+ium (e.g. $Z = 102$ Unnilbium, $113$ Ununtrium) and one 'n' in enn+nil (e.g. $Z = 109$ Unnilennium, $119$ Ununennium).",
          "Key NCERT official names: $101$ Mendelevium (Md), $104$ Rutherfordium (Rf), $106$ Seaborgium (Sg), $111$ Roentgenium (Rg), $114$ Flerovium (Fl), $118$ Oganesson (Og).",
          "Element $Z = 119$ will enter Period 8, Group 1 ($8s^1$, alkali metal); $Z = 120$ enters Group 2 ($8s^2$)."
        ],
        {
          formulas: [f("Group Formula (p-block)", "\\text{Group} = 10 + \\text{valence } e^-"), f("Group Formula (d-block)", "\\text{Group} = ns + (n-1)d\\,e^-")],
          trap: "Writing 'biium' or 'ennnil' without dropping the doubled letter, or placing Lanthanoids ($Z = 58$–$71$) and Actinoids ($Z = 90$–$103$) outside Group 3 (ALL $f$-block elements belong strictly to **Group 3**!)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Periodic Table", "NCERT"]
        }
      ),
      fc(
        "Effective Nuclear Charge ($Z_{\\text{eff}}$) & Slater's Rules",
        "Screening Effect",
        "Define $Z_{\\text{eff}} = Z - \\sigma$ and state Slater's screening constants $\\sigma$ for $ns/np$ vs $nd/nf$ electrons.",
        "Shielding power order: $s > p > d > f$. For an $ns/np$ electron: each other $ns/np$ in same $n$ adds **$0.35$** ($0.30$ for $1s$), each $(n-1)$ electron adds **$0.85$**, and each $(n-2)$ or deeper electron adds **$1.00$**. For an $nd/nf$ electron: same-group adds **$0.35$**, ALL lower groups add **$1.00$**.",
        [
          "Across a period ($s, p$-block), each step adds $+1$ to $Z$ and $+0.35$ to $\\sigma$, so $Z_{\\text{eff}}$ increases steadily by $+0.65$ per step!",
          "Because $d$ and $f$ orbitals are diffuse and shield poorly, post-$3d$ elements (like $\\text{Ga}$) and post-$4f$ elements ($5d$ metals like $\\text{Hf, Au, Hg}$) experience abnormally HIGH $Z_{\\text{eff}}$!",
          "Transition-metal contraction ($d$-block) and Lanthanoid contraction ($4f$-block) stem directly from poor $d$/$f$ shielding."
        ],
        {
          formulas: [f("Effective Charge", "Z_{\\text{eff}} = Z - \\sigma"), f("Shielding Order", "s > p > d > f")],
          trap: "Including the test electron itself when counting same-shell electrons in Slater's rules (always subtract $1$ from the shell count!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Shielding", "Concept"]
        }
      ),
      fc(
        "Atomic Radii & Crucial Periodic Exceptions",
        "Atomic Radii",
        "Compare covalent, metallic, and van der Waals radii, and list the 4 most-tested atomic radius exceptions.",
        "Order: $r_{\\text{vdW}} > r_{\\text{metallic}} > r_{\\text{covalent}}$. Generally decreases left $\\to$ right across a period and increases top $\\to$ bottom down a group. Exceptions: (1) Noble gases (measured as $r_{\\text{vdW}}$!) are the LARGEST in their period! (2) **Group 13: $r(\\text{Ga}) < r(\\text{Al})$** (poor $3d$ shielding!). (3) **$4d \\approx 5d$ radii** ($\\text{Zr} \\approx \\text{Hf}$, $\\text{Nb} \\approx \\text{Ta}$, lanthanoid contraction!). (4) $3d$ row: drops $\\text{Sc} \\to \\text{Cr}$, nearly flat $\\text{Mn} \\to \\text{Ni}$, then RISES at $\\text{Cu} < \\text{Zn}$ (inter-electronic repulsion in $d^{10}$!).",
        [
          "Exact Group 13 covalent radius order (NCERT): $\\text{B} < \\text{Ga} < \\text{Al} < \\text{In} < \\text{Tl}$ ($\\text{Ga} = 135\\,\\text{pm} < \\text{Al} = 143\\,\\text{pm}$!).",
          "Because $\\text{Zr}$ and $\\text{Hf}$ have nearly identical radii yet $\\text{Hf}$ has almost double the mass, $5d$ metals have ultra-high densities (Osmium & Iridium are the densest elements!).",
          "Across Period 2: $\\text{Ne} > \\text{Li} > \\text{Be} > \\text{B} > \\text{C} > \\text{N} > \\text{O} > \\text{F}$ (Fluorine is the smallest atom in Period 2, Neon is largest due to van der Waals radius!)."
        ],
        {
          formulas: [f("Radius Types", "r_{\\text{vdW}} > r_{\\text{metallic}} > r_{\\text{covalent}}"), f("Group 13 Order", "\\text{B} < \\text{Ga} < \\text{Al} < \\text{In} < \\text{Tl}")],
          trap: "Putting $\\text{Al} < \\text{Ga}$ or placing $\\text{Ne}$ smaller than $\\text{F}$ — $\\text{Ga} < \\text{Al}$ and $\\text{Ne} > \\text{Li} > \\dots > \\text{F}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Radii", "High-Yield"]
        }
      ),
      fc(
        "Ionic Radii, Isoelectronic Series & Hydrated Radii",
        "Ionic Radii",
        "Compare parent atom vs cation/anion size, state the isoelectronic rule, and contrast crystal radius vs hydrated radius in water.",
        "Always $r_{\\text{anion}} > r_{\\text{parent}} > r_{\\text{cation}}$ (e.g. $\\text{I}^- > \\text{I} > \\text{I}^+$; $\\text{H}^- > \\text{F}^-$!). Isoelectronic species (same $e^-$ count): radius $\\propto \\frac{1}{Z}$ (higher nuclear charge pulls tighter!). Example ($10\\,e^-$): $\\text{N}^{3-} > \\text{O}^{2-} > \\text{F}^- > \\text{Na}^+ > \\text{Mg}^{2+} > \\text{Al}^{3+}$.",
        [
          "In AQUEOUS solution, smaller ions have higher charge density ($q/r$) and attract MORE water molecules, reversing the size order! Hydrated radius: $\\text{Li}^+(aq) > \\text{Na}^+(aq) > \\text{K}^+(aq) > \\text{Rb}^+(aq) > \\text{Cs}^+(aq)$!",
          "Therefore, ionic mobility and electrical conductivity in water follow the OPPOSITE order: $\\text{Cs}^+(aq) > \\text{Rb}^+(aq) > \\text{K}^+(aq) > \\text{Na}^+(aq) > \\text{Li}^+(aq)$!",
          "Hydride ion $\\text{H}^-$ ($Z=1, 2e^-$, $r \\approx 208\\,\\text{pm}$) is larger than $\\text{F}^-, \\text{Cl}^-,$ and $\\text{Br}^-$ (only $\\text{I}^-$ is slightly larger)!"
        ],
        {
          formulas: [f("Isoelectronic", "r \\propto \\frac{1}{Z}"), f("Hydrated Radius", "\\text{Li}^+ > \\text{Na}^+ > \\text{K}^+ > \\text{Rb}^+ > \\text{Cs}^+")],
          trap: "Saying $\\text{Li}^+$ moves fastest in water because it is the smallest ion — its thick hydration shell makes $\\text{Li}^+(aq)$ the BULKIEST and SLOWEST alkali ion in water!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ionic Radii", "PYQ"]
        }
      ),
      fc(
        "Ionization Enthalpy ($IE_1$) & Exact Period 2/3 Exceptions",
        "Ionization Enthalpy",
        "State the exact $IE_1$ orders for Period 2, Period 3, and Group 13, and explain why $\\text{Be} > \\text{B}$ and $\\text{N} > \\text{O}$.",
        "Period 2: $\\text{Li} < \\mathbf{B < Be} < \\text{C} < \\mathbf{O < N} < \\text{F} < \\text{Ne}$. Period 3: $\\text{Na} < \\mathbf{Al < Mg} < \\text{Si} < \\mathbf{S < P} < \\text{Cl} < \\text{Ar}$. $\\text{Be}(2s^2) > \\text{B}(2s^2 2p^1)$ because $2s$ penetrates deeper than $2p$; $\\text{N}(2p^3) > \\text{O}(2p^4)$ because half-filled $2p^3$ is extra stable and $2p^4$ suffers spin-pairing repulsion!",
        [
          "Group 13 $IE_1$ (FAMOUS W-SHAPED NCERT EXCEPTION!): **$\\text{B} > \\text{Tl} > \\text{Ga} > \\text{Al} > \\text{In}$** (poor $3d$ shielding raises $\\text{Ga} > \\text{Al}$; lanthanoid $4f$ contraction pushes $\\text{Tl}$ right behind $\\text{B}$!).",
          "Group 14 $IE_1$ exception: $\\text{C} > \\text{Si} > \\text{Ge} > \\mathbf{Pb > Sn}$ (lanthanoid contraction makes $\\text{Pb} > \\text{Sn}$!).",
          "Highest $IE_1$ in entire periodic table: **Helium ($\text{He}$)**; Lowest $IE_1$: **Cesium ($\text{Cs}$)** (non-radioactive)."
        ],
        {
          formulas: [f("Period 2 IE1", "\\text{Li} < \\text{B} < \\text{Be} < \\text{C} < \\text{O} < \\text{N} < \\text{F} < \\text{Ne}"), f("Group 13 IE1", "\\text{B} > \\text{Tl} > \\text{Ga} > \\text{Al} > \\text{In}")],
          trap: "Writing $\\text{B} > \\text{Al} > \\text{Ga} > \\text{In} > \\text{Tl}$ for Group 13 $IE_1$ — $\\text{Tl}$ is actually SECOND HIGHEST ($\\text{B} > \\text{Tl} > \\text{Ga} > \\text{Al} > \\text{In}$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["IE", "High-Yield"]
        }
      ),
      fc(
        "Successive Ionization Enthalpies ($IE_2, IE_3$)",
        "Ionization Enthalpy",
        "State how $IE_2$ shifts the Period 2 exceptions and how a sudden huge jump in successive $IE$ identifies valence electrons.",
        "Always $IE_1 < IE_2 < IE_3 < \\dots$ (removing from a positive ion is harder). Period 2 $IE_2$ shifts ONE step right: $\\text{Be}^+(2s^1) < \\text{C}^+ < \\text{B}^+(2s^2) < \\text{N}^+ < \\text{F}^+ < \\text{O}^+(2p^3) < \\text{Ne}^+ < \\mathbf{Li^+(1s^2)}$! Thus **$IE_2(\\text{O}) > IE_2(\\text{F})$**, **$IE_2(\\text{O}) > IE_2(\\text{N})$**, and **$IE_2(\\text{Li})$ is the highest** in Period 2!",
        [
          "Valence electron detection: if $IE_1 = 580, IE_2 = 1815, IE_3 = 2740, IE_4 = 11600\\,\\text{kJ/mol}$, the huge jump between $IE_3$ and $IE_4$ means the element has **$3$ valence electrons** (Group 13, e.g. Al)!",
          "In $3d$-block: $IE_2(\\text{Cr}) > IE_2(\\text{Mn})$ ($3d^5$ vs $3d^5 4s^1$) and $IE_2(\\text{Cu}) > IE_2(\\text{Zn})$ ($3d^{10}$ vs $3d^{10} 4s^1$).",
          "Ionization is ALWAYS endothermic ($\\Delta_i H > 0$)."
        ],
        {
          formulas: [f("Period 2 IE2 Order", "\\text{Be} < \\text{C} < \\text{B} < \\text{N} < \\text{F} < \\text{O} < \\text{Ne} < \\text{Li}")],
          trap: "Saying $IE_2(\\text{N}) > IE_2(\\text{O})$ — after losing 1 electron, $\\text{O}^+$ has the half-filled $2p^3$ configuration, so $IE_2(\\text{O}) > IE_2(\\text{N})$ and even $IE_2(\\text{O}) > IE_2(\\text{F})$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["IE", "PYQ"]
        }
      ),
      fc(
        "Electron Gain Enthalpy ($\\Delta_{eg} H$) & Period-2 Anomalies",
        "Electron Gain Enthalpy",
        "State the sign convention of $\\Delta_{eg} H$ vs Electron Affinity ($EA$), and give the EXACT Group 17, 16, and 15 orders.",
        "Exothermic electron addition gives **NEGATIVE $\\Delta_{eg} H$** (positive $EA$; $\\Delta_{eg} H \\approx -EA$). Because compact $2p$ orbitals suffer intense inter-electronic repulsion, **Period 3 elements have MORE NEGATIVE $\\Delta_{eg} H$ than Period 2 elements**! Group 17: **$\\text{Cl} > \\text{F} > \\text{Br} > \\text{I}$** (Chlorine has the most negative $\\Delta_{eg} H$ in the entire table!). Group 16: **$\\text{S} > \\text{Se} > \\text{Te} > \\text{Po} > \\text{O}$** (Oxygen is LAST in Group 16!).",
        [
          "Group 15: $\\text{P} > \\text{As} > \\text{Sb} > \\text{Bi} > \\text{N}$ (Nitrogen has slightly POSITIVE $\\Delta_{eg} H$ due to half-filled $2p^3$ stability!).",
          "Elements with POSITIVE (endothermic) $\\Delta_{eg} H_1$: **ALL Noble gases** ($\\text{Ne}$ is the most positive!), **Be, Mg** (filled $ns^2$), and **N** (half-filled $2p^3$)!",
          "Second electron gain enthalpy ($\\Delta_{eg} H_2$, e.g. $\\text{O}^- + e^- \\to \\text{O}^{2-}$) is ALWAYS **POSITIVE (endothermic)** for EVERY element because of electrostatic repulsion between anion and incoming electron!"
        ],
        {
          formulas: [f("Halogen |EGE|", "\\text{Cl} > \\text{F} > \\text{Br} > \\text{I}"), f("Chalcogen |EGE|", "\\text{S} > \\text{Se} > \\text{Te} > \\text{Po} > \\text{O}"), f("Always Endothermic", "\\Delta_{eg} H_2 > 0")],
          trap: "Putting $\\text{O}$ second after $\\text{S}$ in Group 16 — Oxygen actually has the LEAST negative $\\Delta_{eg} H$ in the entire Oxygen family ($-141\\,\\text{kJ/mol}$, below Po/Te/Se/S)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["EGE", "Trap"]
        }
      ),
      fc(
        "Electronegativity Scales & Factors",
        "Electronegativity",
        "Compare Pauling, Mulliken, and Allred-Rochow scales, give top EN values, and state how hybridization & oxidation state affect EN.",
        "Electronegativity (EN) is dimensionless (tendency of a BONDED atom to attract shared $e^-$). Top values (Pauling): $\\text{F} (4.0) > \\text{O} (3.5) > \\text{N} (3.0) \\approx \\text{Cl} (3.0) > \\text{Br} (2.8) > \\text{I} \\approx \\text{C} \\approx \\text{S} (2.5) > \\text{H} (2.1)$. Mulliken-Pauling link: $\\chi_P = \\frac{\\chi_M}{2.8} = \\frac{IE + EA}{5.6}$ (when $IE, EA$ in $\\text{eV}$!).",
        [
          "Allred-Rochow scale: $\\chi_{AR} = \\frac{0.359\\,Z_{\\text{eff}}}{r^2} + 0.744$ ($r$ in $\\text{\\AA}$).",
          "Percent ionic character (Hannay-Smith formula): $\\%\\text{IC} = 16|\\Delta\\chi| + 3.5(\\Delta\\chi)^2$.",
          "EN is NOT constant for an atom: increases with $\\%s$-character ($sp > sp^2 > sp^3$, e.g. $sp$-C $\\approx 3.25 > \\text{N}(3.0)$!) and increases with higher positive oxidation state ($\\text{Fe}^{3+} > \\text{Fe}^{2+} > \\text{Fe}$)."
        ],
        {
          formulas: [f("Mulliken-Pauling", "\\chi_P = \\frac{IE + EA}{5.6}\\;(\\text{eV})"), f("Ionic Character", "\\%\\text{IC} = 16|\\Delta\\chi| + 3.5(\\Delta\\chi)^2")],
          trap: "Using $IE, EA$ in $\\text{kJ/mol}$ directly inside $\\frac{IE + EA}{5.6}$ (for $\\text{kJ/mol}$, divide by $540$: $\\chi_P = \\frac{IE + EA}{540}$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Electronegativity", "Formula"]
        }
      ),
      fc(
        "Nature of Oxides: Acidic, Basic, Amphoteric & Neutral",
        "Chemical Periodicity",
        "Classify oxides across the periodic table and list ALL key NCERT Amphoteric and Neutral oxides.",
        "Left $\\to$ Right: Basic (metals) $\\to$ Amphoteric (metalloids/borderline) $\\to$ Acidic (non-metals). Higher oxidation state of the same metal makes the oxide MORE ACIDIC (e.g. $\\text{MnO}$ basic, $\\text{MnO}_2$ amphoteric, $\\text{Mn}_2\\text{O}_7$ strongly acidic; $\\text{CrO}$ basic, $\\text{Cr}_2\\text{O}_3$ amphoteric, $\\text{CrO}_3$ acidic!).",
        [
          "MUST-MEMORIZE **Amphoteric Oxides**: $\\text{BeO}, \\text{Al}_2\\text{O}_3, \\text{Ga}_2\\text{O}_3, \\text{ZnO}, \\text{SnO}, \\text{SnO}_2, \\text{PbO}, \\text{PbO}_2, \\text{As}_2\\text{O}_3, \\text{Sb}_2\\text{O}_3, \\text{Cr}_2\\text{O}_3, \\text{V}_2\\text{O}_5, \\text{MnO}_2$ (Mnemonic: **Be** **Zn** **Al** **Ga** **Sn** **Pb** **As** **Sb** **Cr** **V**).",
          "MUST-MEMORIZE **4 Neutral Oxides**: **$\\text{CO}, \\text{NO}, \\text{N}_2\\text{O}, \\text{H}_2\\text{O}$** (neither acidic nor basic!).",
          "Period 3 oxide trend (NCERT): $\\text{Na}_2\\text{O}$ (strongly basic) $\\to \\text{MgO}$ (basic) $\\to \\text{Al}_2\\text{O}_3$ (amphoteric) $\\to \\text{SiO}_2, \\text{P}_4\\text{O}_{10}, \\text{SO}_3, \\text{Cl}_2\\text{O}_7$ (increasingly acidic!)."
        ],
        {
          formulas: [f("Oxidation State Acidity", "\\text{Basic } (\\text{MnO}) < \\text{Amph } (\\text{MnO}_2) < \\text{Acidic } (\\text{Mn}_2\\text{O}_7)")],
          trap: "Calling $\\text{NO}_2$ or $\\text{N}_2\\text{O}_5$ neutral — ONLY $\\text{NO}, \\text{N}_2\\text{O}, \\text{CO}$ (and $\\text{H}_2\\text{O}$) are neutral; $\\text{NO}_2$ is acidic!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Oxides", "High-Yield"]
        }
      ),
      fc(
        "Diagonal Relationships & Anomalous Period 2",
        "Periodic Trends",
        "List the 3 diagonal pairs in Periods 2–3, explain their cause, and state why Period-2 elements behave anomalously.",
        "Diagonal pairs: **$\\text{Li} \\leftrightarrow \\text{Mg}$**, **$\\text{Be} \\leftrightarrow \\text{Al}$**, **$\\text{B} \\leftrightarrow \\text{Si}$** — caused by similar **ionic potential ($q/r$ polarizing power)** and similar electronegativity! Period 2 elements (Li to F) differ from their groups due to: (1) tiny size, (2) high EN & $IE$, and (3) **absence of vacant $d$-orbitals** (max covalency strictly $= 4$!).",
        [
          "Because Period-2 atoms have only $2s + 2p$ (4 orbitals), $\\text{BF}_4^-$ exists while $\\text{BF}_6^{3-}$ does NOT (whereas $\\text{AlF}_6^{3-}$ exists using $3d$!). Similarly $\\text{NCl}_5$ and $\\text{OF}_6$ do not exist!",
          "Period 2 elements readily form strong $p\\pi$-$p\\pi$ multiple bonds ($\\text{C=C}, \\text{N}\\equiv\\text{N}, \\text{O=O}$), while Period 3+ elements prefer single bonds ($\\text{P}_4, \\text{S}_8$) and $d\\pi$-$p\\pi$ bonding.",
          "Diagonal examples: both $\\text{BeO}$ and $\\text{Al}_2\\text{O}_3$ are amphoteric; both $\\text{Li}_2\\text{CO}_3$ and $\\text{MgCO}_3$ decompose easily on heating to oxide + $\\text{CO}_2$."
        ],
        {
          formulas: [f("Period 2 Max Covalency", "\\text{Max Covalency} = 4 \\; (2s + 2p)")],
          trap: "Claiming Nitrogen can show covalency of $5$ in $\\text{HNO}_3$ or $\\text{N}_2\\text{O}_5$ — its oxidation state is $+5$, while its MAXIMUM COVALENCY is strictly **$4$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Period 2", "NCERT"]
        }
      ),
      fc(
        "Inert Pair Effect",
        "p-Block Periodicity",
        "Define the Inert Pair Effect and list the exact stability order of lower vs higher oxidation states in Groups 13, 14, and 15.",
        "Reluctance of the outermost $ns^2$ electron pair in heavy post-transition $p$-block elements (Period 6: $\\text{Tl, Pb, Bi}$) to participate in bonding due to poor shielding by intervening $d$ and $f$ electrons (plus relativistic $6s$ contraction). Thus $(G - 2)$ oxidation state becomes MORE stable down the group: **$\\text{Tl}^+ > \\text{Tl}^{3+}$**, **$\\text{Pb}^{2+} > \\text{Pb}^{4+}$**, **$\\text{Bi}^{3+} > \\text{Bi}^{5+}$**!",
        [
          "Redox consequences (huge JEE favorite!): $\\text{Tl}^{3+}, \\text{Pb}^{4+}$ ($\\text{PbO}_2$), and $\\text{Bi}^{5+}$ ($\\text{NaBiO}_3$) are STRONG OXIDIZING AGENTS (eager to drop to $+1, +2, +3$!).",
          "Conversely, $\\text{Sn}^{2+}$ ($\\text{SnCl}_2$) is a STRONG REDUCING AGENT because $\\text{Sn}^{4+} > \\text{Sn}^{2+}$!",
          "Explains why $\\text{PbI}_4$ and $\\text{BiCl}_5$ do NOT exist (or decompose immediately), and why $\\text{TlI}_3$ is actually $\\text{Tl}^+(\\text{I}_3^-)$!"
        ],
        {
          formulas: [f("Heavy p-Block Stability", "\\text{Tl}^+ > \\text{Tl}^{3+},\\quad \\text{Pb}^{2+} > \\text{Pb}^{4+},\\quad \\text{Bi}^{3+} > \\text{Bi}^{5+}")],
          trap: "Thinking $\\text{TlI}_3$ contains $\\text{Tl}^{3+}$ and $3\\,\\text{I}^-$ — due to inert pair effect, it is ionic $\\text{Tl}^+\\text{I}_3^-$ (Thallium in $+1$ state!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Inert Pair", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "Periodic Table, Shielding & Atomic/Ionic Radii",
        [
          "Modern Periodic Law is based on atomic number $Z$; all $f$-block elements (58–71, 90–103) sit in **Group 3**.",
          "Shielding power: $s > p > d > f$; poor $3d$ and $4f$ shielding causes $d$-block contraction ($\\text{Ga} < \\text{Al}$) and lanthanoid contraction ($4d \\approx 5d$: $\\text{Zr} \\approx \\text{Hf}$).",
          "Radius types: $r_{\\text{vdW}} > r_{\\text{metallic}} > r_{\\text{covalent}}$ (noble gases are largest in each period!). Group 13 radii: $\\text{B} < \\text{Ga} < \\text{Al} < \\text{In} < \\text{Tl}$.",
          "Isoelectronic series: $r \\propto 1/Z$ ($\\text{N}^{3-} > \\text{O}^{2-} > \\text{F}^- > \\text{Na}^+ > \\text{Mg}^{2+} > \\text{Al}^{3+}$); $\\text{H}^- > \\text{F}^-, \\text{Cl}^-, \\text{Br}^-$.",
          "Hydrated radius in water reverses crystal order: $\\text{Li}^+(aq) > \\text{Na}^+ > \\text{K}^+ > \\text{Rb}^+ > \\text{Cs}^+$ (so $\\text{Cs}^+$ conducts fastest!)."
        ],
        {
          highYield: true,
          values: [v("Group 13 Radii", "B < Ga < Al < In < Tl"), v("Fastest Alkali Ion in Water", "Cs+ (smallest hydrated shell)")],
          formulas: [f("Slater Z_eff", "Z_{\\text{eff}} = Z - \\sigma"), f("Isoelectronic", "r \\propto \\frac{1}{Z}")]
        }
      ),
      note(
        "Ionization Enthalpy & Electron Gain Enthalpy",
        [
          "Period 2 $IE_1$: $\\text{Li} < \\text{B} < \\text{Be} < \\text{C} < \\text{O} < \\text{N} < \\text{F} < \\text{Ne}$ (Period 3: $\\text{Al} < \\text{Mg}$, $\\text{S} < \\text{P}$).",
          "Group 13 $IE_1$ (W-trend): $\\text{B} > \\text{Tl} > \\text{Ga} > \\text{Al} > \\text{In}$; Group 14 $IE_1$: $\\text{Pb} > \\text{Sn}$.",
          "Period 2 $IE_2$: $\\text{Be} < \\text{C} < \\text{B} < \\text{N} < \\text{F} < \\text{O} < \\text{Ne} < \\text{Li}$ ($IE_2(\\text{O}) > IE_2(\\text{F})$ and $\\text{Li}^+$ is highest!).",
          "Negative $\\Delta_{eg} H$ anomalies (3rd period beats 2nd period!): Group 17 $\\text{Cl} > \\text{F} > \\text{Br} > \\text{I}$; Group 16 $\\text{S} > \\text{Se} > \\text{Te} > \\text{Po} > \\text{O}$ (O is last!).",
          "Positive (endothermic) $\\Delta_{eg} H_1$: all noble gases ($\\text{Ne}$ max), $\\text{Be, Mg, N}$; $\\Delta_{eg} H_2$ is ALWAYS positive for every element!"
        ],
        {
          highYield: true,
          values: [v("Highest IE_1 / Lowest IE_1", "He / Cs"), v("Most Negative EGE", "Cl (NOT F!)")],
          formulas: [f("Group 13 IE1", "\\text{B} > \\text{Tl} > \\text{Ga} > \\text{Al} > \\text{In}"), f("Group 16 |EGE|", "\\text{S} > \\text{Se} > \\text{Te} > \\text{Po} > \\text{O}")]
        }
      ),
      note(
        "Electronegativity, Oxides, Diagonal & Inert Pair",
        [
          "Pauling EN: $\\text{F}(4.0) > \\text{O}(3.5) > \\text{N}(3.0) \\approx \\text{Cl}(3.0) > \\text{C}(2.5) > \\text{H}(2.1)$; $\\chi_P = \\frac{IE + EA}{5.6}$ (eV); rises with $\\%s$-character ($sp > sp^2 > sp^3$) and oxidation state.",
          "4 Neutral oxides: $\\text{CO}, \\text{NO}, \\text{N}_2\\text{O}, \\text{H}_2\\text{O}$. Key Amphoteric oxides: $\\text{BeO}, \\text{Al}_2\\text{O}_3, \\text{Ga}_2\\text{O}_3, \\text{ZnO}, \\text{SnO/SnO}_2, \\text{PbO/PbO}_2, \\text{Cr}_2\\text{O}_3, \\text{V}_2\\text{O}_5, \\text{MnO}_2$.",
          "Diagonal pairs ($\\text{Li-Mg}, \\text{Be-Al}, \\text{B-Si}$) share similar $q/r$; Period-2 elements have max covalency $= 4$ (no $2d$ orbitals!).",
          "Inert Pair Effect: $\\text{Tl}^+ > \\text{Tl}^{3+}$, $\\text{Pb}^{2+} > \\text{Pb}^{4+}$, $\\text{Bi}^{3+} > \\text{Bi}^{5+}$ ($\\text{Tl}^{3+}, \\text{PbO}_2, \\text{Bi}^{5+}$ are strong oxidants; $\\text{TlI}_3 = \\text{Tl}^+\\text{I}_3^-$)."
        ],
        {
          highYield: true,
          values: [v("4 Neutral Oxides", "CO, NO, N2O, H2O"), v("Period 2 Max Covalency", "4")],
          formulas: [f("Mulliken-Pauling", "\\chi_P = \\frac{IE + EA}{5.6}\\;(\\text{eV})"), f("Ionic Character", "\\%\\text{IC} = 16|\\Delta\\chi| + 3.5(\\Delta\\chi)^2")]
        }
      )
    ],
    mindMap: [
      branch("Radii & Shielding", "Contractions, isoelectronic & hydration", [
        ["Atomic Radii", "vdW > met > cov; Ga < Al; Zr ~ Hf (4f contraction)", "\\text{B} < \\text{Ga} < \\text{Al} < \\text{In} < \\text{Tl}", true],
        ["Ionic & Hydrated", "Isoelectronic r ~ 1/Z; hydrated Li+ > ... > Cs+", "r \\propto \\frac{1}{Z}", true]
      ]),
      branch("IE & EGE Anomalies", "Half-filled, 2p repulsion & W-trend", [
        ["IE1 & IE2", "Be>B, N>O; Gr13 B>Tl>Ga>Al>In; IE2 O > F", "\\text{B} > \\text{Tl} > \\text{Ga} > \\text{Al} > \\text{In}", true],
        ["EGE Anomalies", "Cl > F; S > Se > Te > Po > O; EGE2 always > 0", "\\text{Cl} > \\text{F} > \\text{Br} > \\text{I}", true]
      ]),
      branch("EN, Oxides & Inert Pair", "Scales, amphoteric & heavy p-block", [
        ["EN & Oxides", "F(4)>O(3.5)>N~Cl(3); 4 neutral CO, NO, N2O, H2O", "\\chi_P = \\frac{IE + EA}{5.6}", true],
        ["Period 2 & Inert Pair", "Max covalency 4; Tl+ > Tl3+, Pb2+ > Pb4+, Bi3+ > Bi5+", "\\text{TlI}_3 = \\text{Tl}^+\\text{I}_3^-", true]
      ])
    ]
  },

  {
    slug: "chemical-bonding-and-molecular-structure",
    overview: "Formal charge, lattice energy & Born-Haber, Fajans' rules, VSEPR geometries & steric numbers, Bent's rule & Drago's rule, hybridization, back bonding & bridge bonding, bond parameters, resonance, dipole moment, MOT (with s-p mixing!), and H-bonding.",
    flashcards: [
      fc(
        "Formal Charge & Octet Rule Exceptions",
        "Lewis Structures",
        "Write the formal charge formula and classify the 3 types of octet-rule exceptions with classic NCERT examples.",
        "$FC = V - L - \\frac{B}{2}$ ($V =$ valence $e^-$, $L =$ lone-pair $e^-$, $B =$ shared bonding $e^-$). Exceptions: (1) Incomplete octet / hypovalent ($\\text{BeCl}_2, \\text{BF}_3, \\text{AlCl}_3$); (2) Odd-electron species ($\\text{NO}, \\text{NO}_2, \\text{ClO}_2$); (3) Expanded octet / hypervalent ($\\text{PF}_5, \\text{SF}_6, \\text{IF}_7, \\text{H}_2\\text{SO}_4$).",
        [
          "Sum of formal charges across all atoms ALWAYS equals the net charge on the molecule or ion.",
          "Most stable Lewis structure has minimal $|FC|$, places negative $FC$ on the more electronegative atom, and avoids like charges on adjacent atoms.",
          "Example: in $\\text{O}_3$ ($\\text{O=O}^+\\text{-O}^-$), formal charges are $0, +1, -1$."
        ],
        {
          formulas: [f("Formal Charge", "FC = V - L - \\frac{B}{2}")],
          trap: "Putting number of lone PAIRS instead of total lone-pair ELECTRONS ($L$) in $FC = V - L - B/2$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Lewis", "NCERT"]
        }
      ),
      fc(
        "Lattice Energy & Solubility of Ionic Solids",
        "Ionic Bonding",
        "State what controls Lattice Enthalpy ($U$) and Hydration Enthalpy ($\\Delta H_{\\text{hyd}}$), and when an ionic solid dissolves in water.",
        "Lattice energy $U \\propto \\frac{|q_+ q_-|}{r_+ + r_-}$ (charge dominates over size!). Dissolution is favorable when $|\\Delta H_{\\text{hyd}}| > U$ (or $\\Delta G_{\\text{sol}} = U - |\\Delta H_{\\text{hyd}}| - T\\Delta S < 0$).",
        [
          "Solubility rule of thumb (huge JEE shortcut!): LARGE size mismatch between cation & anion boosts solubility (lattice packs poorly), while MATCHING sizes lower solubility!",
          "Down Group 2: **Hydroxides & Fluorides** (small anion $\\to U$ drops faster) become **MORE soluble** ($\\text{Be(OH)}_2 < \\dots < \\text{Ba(OH)}_2$); **Sulfates & Carbonates** (huge anion $\\to \\Delta H_{\\text{hyd}}$ drops faster) become **LESS soluble** ($\\text{BeSO}_4 > \\text{MgSO}_4 > \\text{CaSO}_4 > \\text{SrSO}_4 > \\text{BaSO}_4$)! ",
          "Melting point / hardness of ionic oxides: $\\text{MgO} (2\\times 2) \\gg \\text{NaF} (1\\times 1)$ despite similar bond lengths!"
        ],
        {
          formulas: [f("Lattice Energy", "U \\propto \\frac{|q_+ q_-|}{r_+ + r_-}"), f("Hydration Energy", "|\\Delta H_{\\text{hyd}}| \\propto \\frac{q_+^2}{r_+} + \\frac{q_-^2}{r_-}")],
          trap: "Thinking all Group 2 salts follow the same solubility trend down the group — hydroxides/fluorides INCREASE while sulfates/carbonates DECREASE!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ionic Bond", "High-Yield"]
        }
      ),
      fc(
        "Fajans' Rules (Covalent Character in Ionic Bonds)",
        "Fajans' Rules",
        "State the 4 Fajans' criteria that maximize polarization (covalent character) and list their physical consequences.",
        "Higher covalent character when: (1) **Small cation**, (2) **Large anion**, (3) **High charge** on cation/anion, and (4) **Pseudo-noble-gas configuration** ($18\\,e^-$ $ns^2 np^6 nd^{10}$, e.g. $\\text{Cu}^+, \\text{Ag}^+, \\text{Zn}^{2+}, \\text{Cd}^{2+}$ polarizes FAR more strongly than $8\\,e^-$ noble-gas cations like $\\text{Na}^+, \\text{Ca}^{2+}$!).",
        [
          "Melting point & ionic character orders: $\\text{NaCl} > \\text{MgCl}_2 > \\text{AlCl}_3$ ($\\text{AlCl}_3$ is covalent dimer!); $\\text{LiF} > \\text{LiCl} > \\text{LiBr} > \\text{LiI}$; $\\text{CuCl} < \\text{NaCl}$ ($\\text{Cu}^+$ has $18\\,e^-$ shell!).",
          "Color of silver halides intensifies with increasing anion polarizability: $\\text{AgF}$ (white/soluble) $\\to \\text{AgCl}$ (white) $\\to \\text{AgBr}$ (pale yellow) $\\to \\text{AgI}$ (deep yellow)!",
          "Thermal stability of carbonates: LOWER polarizing power of cation $\\Rightarrow$ MORE stable carbonate ($\\text{BeCO}_3 < \\text{MgCO}_3 < \\text{CaCO}_3 < \\text{SrCO}_3 < \\text{BaCO}_3$)."
        ],
        {
          formulas: [f("Polarizing Power", "\\phi = \\frac{q_+}{r_+}"), f("Covalent Order", "\\text{LiF} < \\text{LiCl} < \\text{LiBr} < \\text{LiI}")],
          trap: "Assuming $\\text{NaCl}$ and $\\text{CuCl}$ have similar covalent character because $r(\\text{Na}^+) \\approx r(\\text{Cu}^+)$ — $\\text{Cu}^+$ ($3d^{10}$ poor shielding) is vastly more polarizing!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Fajans", "PYQ"]
        }
      ),
      fc(
        "VSEPR Theory: Complete Steric Number 2 to 7 Shapes",
        "VSEPR Theory",
        "Give the steric-number formula, repulsion hierarchy, and exact molecular shapes for SN 5, SN 6, and SN 7 with lone pairs.",
        "Repulsion: $\\text{lp-lp} > \\text{lp-bp} > \\text{bp-bp}$. Steric Number $SN = \\frac{1}{2}(V + M - C + A)$ (number of $\\sigma$-bonds $+$ lone pairs). **SN 5 ($sp^3 d$, TBP)**: 0 lp = Trigonal bipyramidal ($\\text{PCl}_5$), 1 lp = See-saw ($\\text{SF}_4$), 2 lp = Bent T-shape ($\\text{ClF}_3$), 3 lp = Linear ($\\text{XeF}_2, \\text{I}_3^-$). **SN 6 ($sp^3 d^2$, Octahedral)**: 1 lp = Square pyramidal ($\\text{BrF}_5, \\text{XeOF}_4$), 2 lp = Square planar ($\\text{XeF}_4, \\text{ICl}_4^-$). **SN 7 ($sp^3 d^3$)**: 0 lp = Pentagonal bipyramidal ($\\text{IF}_7$), 1 lp = Distorted octahedral ($\\text{XeF}_6$!).",
        [
          "In **SN 5 (TBP)**, lone pairs ALWAYS occupy **EQUATORIAL** positions (only two $90^\\circ$ repulsions instead of three at axial!).",
          "In **SN 6 (Octahedral)**, two lone pairs ALWAYS sit **TRANS ($180^\\circ$ apart)** to minimize lp-lp repulsion $\\Rightarrow$ Square planar!",
          "Solid-state ionic traps (huge JEE favorite!): solid $\\text{PCl}_5 = [\\text{PCl}_4]^+$ (tetrahedral) $[\\text{PCl}_6]^-$ (octahedral); solid $\\text{PBr}_5 = [\\text{PBr}_4]^+\\text{Br}^-$; solid $\\text{N}_2\\text{O}_5 = [\\text{NO}_2]^+$ (linear) $[\\text{NO}_3]^-$ (trigonal planar); solid $\\text{XeF}_6 = [\\text{XeF}_5]^+\\text{F}^-$!"
        ],
        {
          formulas: [f("Steric Number", "SN = \\frac{1}{2}(V + M - C + A)"), f("Repulsion Order", "\\text{lp-lp} > \\text{lp-bp} > \\text{bp-bp}")],
          trap: "Putting lone pairs in AXIAL positions of TBP (SN 5) or calling $\\text{XeF}_6$ regular octahedral (it is DISTORTED octahedral / capped octahedral due to its 1 stereochemically active lone pair!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["VSEPR", "High-Yield"]
        }
      ),
      fc(
        "Bent's Rule & Bond-Length / Bond-Angle Predictions",
        "Bent's Rule",
        "State Bent's rule and use it to explain axial vs equatorial bonds in $\\text{PCl}_5$, $\\text{PCl}_3\\text{F}_2$, and bond angles in $\\text{CH}_2\\text{F}_2$.",
        "Bent's Rule: **More electronegative substituents prefer hybrid orbitals with LESS $s$-character (more $p$-character), while lone pairs & electropositive groups prefer MORE $s$-character!**",
        [
          "In TBP ($sp^3 d = sp^2_{\\text{eq}} + pd_{\\text{ax}}$): axial orbitals have $0\\%$ $s$-character, equatorial have $33\\%$ $s$-character $\\implies$ **more electronegative atoms (F) go AXIAL** (in $\\text{PCl}_3\\text{F}_2$, both F are axial, giving $\\mu = 0$!), while lone pairs and $\\pi$-bonds go EQUATORIAL!",
          "In $\\text{PCl}_5$: axial bonds ($219\\,\\text{pm}$) are LONGER and WEAKER than equatorial bonds ($204\\,\\text{pm}$) because axial bonds have less $s$-character and more $90^\\circ$ repulsions!",
          "In $\\text{PF}_5$, axial & equatorial F atoms rapidly swap via **Berry pseudorotation** at room temperature; in $\\text{IF}_7$, EQUATORIAL bonds are LONGER than axial bonds (reverse of $\\text{PCl}_5$ due to 5-ring steric crowding!)."
        ],
        {
          formulas: [f("Orbital Angle-s Link", "\\cos\\theta = \\frac{s}{s - 1} = \\frac{p - 1}{p}")],
          trap: "Assuming $\\text{IF}_7$ also has longer axial bonds like $\\text{PCl}_5$ — in pentagonal bipyramidal $\\text{IF}_7$, the 5 equatorial bonds ($72^\\circ$ apart) are LONGER than the 2 axial bonds!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Bent Rule", "JEE Adv"]
        }
      ),
      fc(
        "Drago's Rule & Hydride Bond-Angle Trends",
        "Hybridization Exceptions",
        "State Drago's rule and explain why bond angles plunge from $\\text{NH}_3 (107^\\circ) \\to \\text{PH}_3 (93.5^\\circ)$ and $\\text{H}_2\\text{O} (104.5^\\circ) \\to \\text{H}_2\\text{S} (92^\\circ)$.",
        "Drago's Rule: Period 3+ central atoms (Group 15/16) with at least 1 lone pair bonded to low-EN atoms ($\\chi \\le 2.5$, like H) undergo **NO HYBRIDIZATION** — bonding uses nearly pure $p$-orbitals ($\\sim 90^\\circ$ angle) while the lone pair sits in a nearly pure spherical $ns$-orbital!",
        [
          "Exact bond angles: $\\text{NH}_3 (107^\\circ) \\gg \\text{PH}_3 (93.5^\\circ) > \\text{AsH}_3 (91.8^\\circ) > \\text{SbH}_3 (91.3^\\circ)$; $\\text{H}_2\\text{O} (104.5^\\circ) \\gg \\text{H}_2\\text{S} (92.1^\\circ) > \\text{H}_2\\text{Se} (91^\\circ) > \\text{H}_2\\text{Te} (90^\\circ)$!",
          "Consequence: $\\text{PH}_3$ is a MUCH weaker base than $\\text{NH}_3$ because its lone pair is locked in an unhybridized, tightly held, non-directional $3s$ orbital!",
          "Bond-angle check for same central atom: $\\text{OCl}_2 (111^\\circ) > \\text{H}_2\\text{O} (104.5^\\circ) > \\text{OF}_2 (103^\\circ)$ (steric bulk + $d$-back-bonding widens $\\text{OCl}_2$, while high-EN F pulls bond pairs away in $\\text{OF}_2$!)."
        ],
        {
          formulas: [f("Group 15 Angles", "\\text{NH}_3(107^\\circ) \\gg \\text{PH}_3(93.5^\\circ) > \\text{AsH}_3 > \\text{SbH}_3"), f("Oxygen Halides", "\\text{OCl}_2(111^\\circ) > \\text{H}_2\\text{O}(104.5^\\circ) > \\text{OF}_2(103^\\circ)")],
          trap: "Calling $\\text{PH}_3$ or $\\text{H}_2\\text{S}$ $sp^3$-hybridized or predicting $\\text{H}_2\\text{O} > \\text{OCl}_2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Drago Rule", "Trap"]
        }
      ),
      fc(
        "Back Bonding ($p\\pi$-$p\\pi$ & $p\\pi$-$d\\pi$)",
        "Special Bonding",
        "State the conditions for back bonding and list its 4 famous NCERT/JEE structural & acidity consequences.",
        "Requires adjacent donor atom with a lone pair + acceptor atom with a vacant $p$ or $d$ orbital (at least one atom from Period 2 for good overlap). Effects: shortens bond, increases bond order, widens bond angle, can change hybridization, and lowers Lewis acidity/basicity!",
        [
          "1) **Boron trihalide Lewis acidity**: $\\text{BF}_3 < \\text{BCl}_3 < \\text{BBr}_3 < \\text{BI}_3$! Opposite to electronegativity because $2p\\pi$-$2p\\pi$ $\\text{F} \\to \\text{B}$ back bonding is STRONGEST in $\\text{BF}_3$, quenching boron's electron deficiency!",
          "2) **Trisilylamine $\\text{N(SiH}_3)_3$ vs Trimethylamine $\\text{N(CH}_3)_3$**: $\\text{N(CH}_3)_3$ is pyramidal ($sp^3$), whereas $\\text{N(SiH}_3)_3$ is **PLANAR ($sp^2$)** and far LESS basic due to $2p\\pi(\\text{N}) \\to 3d\\pi(\\text{Si})$ back bonding!",
          "3) **$\text{O(SiH}_3)_2$** has a wide angle ($144^\\circ$) vs $\\text{O(CH}_3)_2$ ($111^\\circ$); **$\\text{B}_3\\text{N}_3\\text{H}_6$** (borazine, inorganic benzene) is planar $sp^2$."
        ],
        {
          formulas: [f("BX3 Lewis Acidity", "\\text{BF}_3 < \\text{BCl}_3 < \\text{BBr}_3 < \\text{BI}_3"), f("Planar vs Pyramidal", "\\text{N(SiH}_3)_3\\;(sp^2,\\text{ planar})\\text{ vs }\\text{N(CH}_3)_3\\;(sp^3,\\text{ pyr})")],
          trap: "Predicting $\\text{BF}_3$ as the strongest Lewis acid among $\\text{BX}_3$ based on Fluorine's electronegativity — back bonding makes $\\text{BF}_3$ the WEAKEST!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Back Bonding", "High-Yield"]
        }
      ),
      fc(
        "Bridge Bonding (3c-2e vs 3c-4e) & Dimers",
        "Special Bonding",
        "Compare the bridging bonds, planarity, and hybridization of $\\text{B}_2\\text{H}_6$, $\\text{Al}_2\\text{Cl}_6$, $\\text{Al}_2(\\text{CH}_3)_6$, and $(\\text{BeCl}_2)_n$.",
        "$\\text{B}_2\\text{H}_6$ (diborane) & $\\text{Al}_2(\\text{CH}_3)_6$: electron-deficient **3c-2e banana bonds**, non-planar ($sp^3$ B/Al), only $6$ atoms coplanar in $\\text{B}_2\\text{H}_6$ ($4$ terminal H + $2$ B), bridging $\\text{B-H}_b$ is LONGER than terminal $\\text{B-H}_t$! $\\text{Al}_2\\text{Cl}_6$ & $\\text{BeCl}_2$ dimer: **3c-4e coordinate dative Cl bridges** (NOT electron-deficient — Cl donates a lone pair!).",
        [
          "In $\\text{B}_2\\text{H}_6$: only the $4$ terminal H atoms can be substituted by $\\text{CH}_3$ (max product $\\text{B}_2\\text{H}_2(\\text{CH}_3)_4$); bridging H's stay intact!",
          "Watch planarity of $\\text{I}_2\\text{Cl}_6$: **COMPLETELY PLANAR** (all 8 atoms in one plane, $sp^3 d^2$ square-planar around each I with 3c-4e Cl bridges!).",
          "Note $\\text{BCl}_3$ does NOT dimerize (steric hindrance + strong $p\\pi$-$p\\pi$ back bonding), whereas $\\text{AlCl}_3$ DOES dimerize to $\\text{Al}_2\\text{Cl}_6$!"
        ],
        {
          formulas: [f("Diborane Bonds", "\\text{B}_2\\text{H}_6: 4\\;(2c\\text{-}2e) + 2\\;(3c\\text{-}2e)"), f("Al2Cl6 Bonds", "\\text{Al}_2\\text{Cl}_6: 4\\;(2c\\text{-}2e) + 2\\;(3c\\text{-}4e)")],
          trap: "Calling $\\text{Al}_2\\text{Cl}_6$ a 3c-2e banana-bonded dimer — $\\text{Al}_2\\text{Cl}_6$ uses 3c-4e dative chlorine bridges, while $\\text{Al}_2(\\text{CH}_3)_6$ and $\\text{B}_2\\text{H}_6$ use 3c-2e banana bonds!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Dimers", "PYQ"]
        }
      ),
      fc(
        "Resonance, Bond Order & Bond Parameters",
        "Bond Parameters",
        "Write the resonance bond-order shortcut for oxyanions and state the $d\\pi$-$p\\pi$ counts in $\\text{SO}_4^{2-}, \\text{PO}_4^{3-}, \\text{ClO}_4^-$.",
        "Average Bond Order $= \\frac{\\text{Total bonds across all equivalent positions}}{\\text{Number of equivalent positions}}$. Examples: $\\text{CO}_3^{2-} \\to 4/3 = 1.33$; $\\text{NO}_3^- \\to 1.33$; $\\text{SO}_4^{2-} \\to 6/4 = 1.50$; $\\text{PO}_4^{3-} \\to 5/4 = 1.25$; $\\text{ClO}_4^- \\to 7/4 = 1.75$; $\\text{O}_3 \\to 1.50$; Benzene $\\to 1.50$.",
        [
          "Higher Bond Order $\\implies$ SHORTER bond length and HIGHER bond dissociation energy ($\\text{C}\\equiv\\text{C} < \\text{C=C} < \\text{C-C}$ in length).",
          "$d\\pi$-$p\\pi$ bonding in $sp^3$ oxyanions: since all $3s$ and $3p$ orbitals of central S/P/Cl are used in $4\\,\\sigma$-bonds, EVERY $\\pi$-bond is strictly **$d\\pi$-$p\\pi$**! ($\\text{PO}_4^{3-}$: $1$, $\\text{SO}_4^{2-}$: $2$, $\\text{ClO}_4^-$: $3$ $d\\pi$-$p\\pi$ bonds!).",
          "In $\\text{SO}_3$ ($sp^2$ S): 1 $p\\pi$-$p\\pi$ bond + 2 $d\\pi$-$p\\pi$ bonds; in $\\text{SO}_2$ ($sp^2$ S): 1 $p\\pi$-$p\\pi$ + 1 $d\\pi$-$p\\pi$."
        ],
        {
          formulas: [f("Resonance BO", "BO = 1 + \\frac{\\text{Number of }\\pi\\text{ bonds}}{\\text{Number of }\\sigma\\text{ bonds}}"), f("Bond Order Trend", "BO \\uparrow \\implies BL \\downarrow,\\; BE \\uparrow")],
          trap: "Saying $\\text{SO}_4^{2-}$ has $p\\pi$-$p\\pi$ bonds — sulfur is $sp^3$-hybridized (all three $3p$ orbitals are consumed in $\\sigma$-bonds!), so BOTH $\\pi$-bonds are $d\\pi$-$p\\pi$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Bond Order", "PYQ"]
        }
      ),
      fc(
        "Dipole Moment: $\\text{NH}_3$ vs $\\text{NF}_3$ & Zero-Dipole Shapes",
        "Dipole Moment",
        "Write the dipole moment formula, percent ionic character, and explain $\\mu(\\text{NH}_3) > \\mu(\\text{NF}_3)$ and $\\mu(\\text{CH}_3\\text{Cl}) > \\mu(\\text{CH}_3\\text{F})$.",
        "$\\vec{\\mu} = q\\vec{d}$ ($1\\,\\text{D} = 3.335\\times 10^{-30}\\,\\text{C}\\cdot\\text{m}$; chemistry arrow points $+ \\to -$ toward more EN atom / lone pair!). $\\%\\text{IC} = \\frac{\\mu_{\\text{obs}}}{\\mu_{\\text{calc}}}\\times 100\\%$. **$\\text{NH}_3 (1.47\\,\\text{D}) > \\text{NF}_3 (0.23\\,\\text{D})$** because orbital lone-pair dipole and $\\text{N-H}$ bond dipoles ADD in $\\text{NH}_3$, whereas $\\text{N-F}$ dipoles OPPOSE the lone pair in $\\text{NF}_3$!",
        [
          "Methyl halides trap: **$\\mu(\\text{CH}_3\\text{Cl}) > \\mu(\\text{CH}_3\\text{F}) > \\mu(\\text{CH}_3\\text{Br}) > \\mu(\\text{CH}_3\\text{I})$** because the much longer $\\text{C-Cl}$ bond distance $d$ outweighs F's larger $q$!",
          "Symmetric ZERO-dipole molecules ($\\mu = 0$): $\\text{CO}_2, \\text{BF}_3, \\text{CCl}_4, \\text{PCl}_5, \\text{SF}_6, \\text{XeF}_2, \\text{XeF}_4, \\text{PCl}_3\\text{F}_2$, trans-$1,2$-dichloroethene, p-dichlorobenzene (CAUTION: p-dihydroxybenzene / quinol has $\\mu \\ne 0$ because bent $-\\text{OH}$ groups don't always cancel!).",
          "For disubstituted benzene ($\\text{C}_6\\text{H}_4\\text{X}_2$): $\\mu_{\\text{ortho}} > \\mu_{\\text{meta}} > \\mu_{\\text{para}} (= 0)$ ($\\theta = 60^\\circ, 120^\\circ, 180^\\circ$)."
        ],
        {
          formulas: [f("Resultant Dipole", "\\mu = \\sqrt{\\mu_1^2 + \\mu_2^2 + 2\\mu_1\\mu_2\\cos\\theta}"), f("Percent Ionic", "\\%\\text{IC} = \\frac{\\mu_{\\text{obs}}}{\\mu_{\\text{calc}}}\\times 100\\%")],
          trap: "Assuming $\\text{CH}_3\\text{F}$ has a larger dipole moment than $\\text{CH}_3\\text{Cl}$, or claiming p-$\text{C}_6\text{H}_4(\text{OH})_2$ has zero dipole moment!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Dipole", "High-Yield"]
        }
      ),
      fc(
        "MOT: Energy Order Switch ($\\le 14\\,e^-$ vs $> 14\\,e^-$)",
        "Molecular Orbital Theory",
        "Write BOTH exact MO energy filling orders (up to $\\text{N}_2$ vs from $\\text{O}_2$ onward) and explain why the order flips.",
        "**Up to $14\\,e^-$ ($\\text{B}_2, \\text{C}_2, \\text{N}_2$, strong $2s$-$2p$ mixing)**: $\\sigma_{1s} < \\sigma^*_{1s} < \\sigma_{2s} < \\sigma^*_{2s} < \\mathbf{(\\pi_{2p_x} = \\pi_{2p_y}) < \\sigma_{2p_z}} < (\\pi^*_{2p_x} = \\pi^*_{2p_y}) < \\sigma^*_{2p_z}$. **Above $14\\,e^-$ ($\\text{O}_2, \\text{F}_2, \\text{Ne}_2$, negligible mixing)**: $\\mathbf{\\sigma_{2p_z} < (\\pi_{2p_x} = \\pi_{2p_y})}$!",
        [
          "Bond Order $BO = \\frac{N_b - N_a}{2}$: $BO > 0$ exists; $BO = 0$ ($\\text{He}_2, \\text{Be}_2, \\text{Ne}_2$) does not exist!",
          "Because of $s$-$p$ mixing: **$\\text{B}_2$ ($10\\,e^-$) is PARAMAGNETIC** (2 unpaired $e^-$ in $\\pi_{2p}$!) and **$\\text{C}_2$ ($12\\,e^-$) is DIAMAGNETIC with BOTH bonds being $\\pi$-bonds** ($\\pi_{2p_x}^2 \\pi_{2p_y}^2$, ZERO $\\sigma$-bond in the double bond!)!",
          "Watch **$\\text{O}_2$ ($16\\,e^-$)**: **PARAMAGNETIC** (2 unpaired $e^-$ in $\\pi^*_{2p}$), which VBT failed to explain!"
        ],
        {
          formulas: [f("Bond Order", "BO = \\frac{N_b - N_a}{2}"), f("14-e- Peak", "BO(14\\,e^-) = 3.0 \\; (\\text{N}_2, \\text{CO}, \\text{CN}^-, \\text{NO}^+)")],
          trap: "Using the $\\text{O}_2$ filling order for $\\text{B}_2$ (falsely predicts $\\text{B}_2$ diamagnetic!) or saying $\\text{C}_2$ has $1\\,\\sigma + 1\\,\\pi$ bond (it has $2\\,\\pi$ bonds only!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["MOT", "High-Yield"]
        }
      ),
      fc(
        "MOT Bond-Order Shortcut & Oxygen / Nitrogen Ion Trends",
        "Molecular Orbital Theory",
        "Give the $8$–$20\\,e^-$ Bond Order triangle shortcut and compare bond lengths/stabilities of $\\text{O}_2$ and $\\text{N}_2$ ions.",
        "Triangle around $14\\,e^-$ ($BO = 3.0$): drop by $0.5$ for every $1\\,e^-$ step away from $14$! ($10\\to 1$, $11\\to 1.5$, $12\\to 2$, $13\\to 2.5$, **$14\\to 3$**, $15\\to 2.5$, $16\\to 2$, $17\\to 1.5$, $18\\to 1$, $19\\to 0.5$, $20\\to 0$). Oxygen series BO: $\\text{O}_2^+ (2.5) > \\text{O}_2 (2.0) > \\text{O}_2^- (1.5) > \\text{O}_2^{2-} (1.0)$ (bond length REVERSES!).",
        [
          "CRITICAL $\\text{CO} \\to \\text{CO}^+$ EXCEPTION: In heteronuclear $\\text{CO}$ ($14\\,e^-$, $BO = 3.0$), the HOMO is slightly ANTIBONDING (localized on C), so removing an electron to form $\\text{CO}^+$ **INCREASES bond order to $\\approx 3.5$** and **SHORTENS** the C-O bond!",
          "Equal bond-order tie-breaker (e.g. $\\text{N}_2^+ (2.5)$ vs $\\text{N}_2^- (2.5)$, or $\\text{H}_2^+ (0.5)$ vs $\\text{H}_2^- (0.5)$): the species with FEWER electrons in **antibonding** MOs is MORE stable ($\\text{N}_2^+ > \\text{N}_2^-$ and $\\text{H}_2^+ > \\text{H}_2^-$)!",
          "Paramagnetic $10, 16$ and ALL odd-$e^-$ species; Diamagnetic: $8, 12, 14, 18$ (remember $10\\,e^-$ $\\text{B}_2$ and $16\\,e^-$ $\\text{O}_2$ are the two famous EVEN-electron paramagnets!)."
        ],
        {
          formulas: [f("O2 Bond Lengths", "\\text{O}_2^+ < \\text{O}_2 < \\text{O}_2^- < \\text{O}_2^{2-}"), f("CO+ Anomaly", "BO(\\text{CO}^+) \\approx 3.5 > BO(\\text{CO}) = 3.0")],
          trap: "Using the $14\\,e^-$ triangle blindly on $\\text{CO}^+$ ($13\\,e^-$) to claim $BO = 2.5$ — $\\text{CO}^+$ actually has a STRONGER, SHORTER bond than $\\text{CO}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["MOT", "PYQ"]
        }
      ),
      fc(
        "Hydrogen Bonding: Intermolecular vs Intramolecular",
        "Hydrogen Bonding",
        "State the exact condition for H-bonding, compare inter- vs intramolecular effects on boiling point, and explain why ice floats on water.",
        "H-bond forms when H is covalently bonded to strongly electronegative small **F, O, or N** (rarely $\\text{Cl}$ in chloral hydrate $\\text{CCl}_3\\text{CH(OH)}_2$ or $\\text{C}$ in $\\text{CHCl}_3$). Intermolecular H-bonding (e.g. p-nitrophenol, $\\text{H}_2\\text{O}, \\text{HF}, \\text{NH}_3$) RAISES boiling point, viscosity & water solubility. Intramolecular H-bonding (chelation, e.g. o-nitrophenol, salicylaldehyde) LOWERS boiling point (steam-volatile!) & water solubility.",
        [
          "Boiling point orders (huge JEE favorite!): **$\\text{H}_2\\text{O} > \\text{H}_2\\text{Te} > \\text{H}_2\\text{Se} > \\text{H}_2\\text{S}$**; **$\\text{HF} > \\text{HI} > \\text{HBr} > \\text{HCl}$**; **$\\text{SbH}_3 > \\text{NH}_3 > \\text{AsH}_3 > \\text{PH}_3$** (note $\\text{SbH}_3$ beats $\\text{NH}_3$ due to huge molar mass & van der Waals forces!)!",
          "Strongest single H-bond: $\\text{F-H}\\cdots\\text{F}^-$ (in $\\text{KHF}_2$, explains why $\\text{KHF}_2$ exists while $\\text{KHCl}_2$ does not!). Yet $\\text{H}_2\\text{O}$ boils higher ($100^\\circ\\text{C}$) than $\\text{HF}$ ($19.5^\\circ\\text{C}$) because each $\\text{H}_2\\text{O}$ forms **$4$ H-bonds** (3D cage!) vs only $2$ in $\\text{HF}$ (zig-zag chains).",
          "Ice floats because its open tetrahedral H-bonded cage has empty spaces, making $\\rho_{\\text{ice}} (0.917) < \\rho_{\\text{water}}$."
        ],
        {
          formulas: [f("Group 15 BP", "\\text{SbH}_3 > \\text{NH}_3 > \\text{AsH}_3 > \\text{PH}_3"), f("Group 17 BP", "\\text{HF} > \\text{HI} > \\text{HBr} > \\text{HCl}")],
          trap: "Putting $\\text{NH}_3$ highest in Group 15 boiling points — $\\text{SbH}_3$ ($-17^\\circ\\text{C}$) boils HIGHER than $\\text{NH}_3$ ($-33^\\circ\\text{C}$)! (In MELTING point, $\\text{NH}_3$ IS highest!)",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["H-Bonding", "Trap"]
        }
      ),
      fc(
        "van der Waals Forces & Strength Hierarchy",
        "Intermolecular Forces",
        "Rank intermolecular forces by strength and state their exact distance ($1/r^n$) interaction energy scaling.",
        "Strength order: Ion-Dipole ($1/r^2$) $>$ H-Bond $>$ Dipole-Dipole / Keesom ($1/r^3$ stationary, $1/r^6$ rotating) $>$ Dipole-Induced Dipole / Debye ($1/r^6$) $>$ London Dispersion ($1/r^6$, present in ALL molecules!).",
        [
          "London dispersion forces increase with molecular size/electron count (polarizability) and surface area (straight-chain n-pentane boils higher than spherical neopentane!).",
          "Ion-ion Coulomb energy scales as $1/r$; ion-induced dipole scales as $1/r^4$.",
          "Thermal energy ($k_B T$) opposes intermolecular attractions, governing solid/liquid/gas phases."
        ],
        {
          formulas: [f("Dispersion Scaling", "U_{\\text{London}} \\propto -\\frac{1}{r^6}")],
          trap: "Thinking London dispersion forces act ONLY between non-polar molecules — they operate between EVERY pair of atoms/molecules (polar and non-polar alike)!",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["Intermolecular", "NCERT"]
        }
      )
    ],
    notes: [
      note(
        "Ionic Bonding, Lattice Energy & Fajans' Rules",
        [
          "Formal charge $FC = V - L - B/2$; octet exceptions: hypovalent ($\\text{BF}_3$), odd-$e^-$ ($\\text{NO}, \\text{NO}_2$), hypervalent ($\\text{SF}_6, \\text{IF}_7$).",
          "Lattice energy $U \\propto \\frac{|q_+ q_-|}{r_+ + r_-}$; Group 2 solubility: hydroxides & fluorides INCREASE down group, sulfates & carbonates DECREASE down group.",
          "Fajans' rules (higher covalent character): small cation, large anion, high charge, $18\\,e^-$ pseudo-noble-gas cation ($\\text{Cu}^+, \\text{Ag}^+$).",
          "Consequences: $\\text{NaCl} > \\text{MgCl}_2 > \\text{AlCl}_3$ (ionic/MP); $\\text{AgF} \\to \\text{AgI}$ color deepens; carbonate thermal stability rises down Group 2."
        ],
        {
          highYield: true,
          values: [v("Pseudo-Noble Cation", "18 e- (Cu+, Ag+, Zn2+) polarizes strongly"), v("Group 2 Sulfates", "Solubility decreases down group")],
          formulas: [f("Formal Charge", "FC = V - L - \\frac{B}{2}"), f("Lattice Energy", "U \\propto \\frac{|q_+ q_-|}{r_+ + r_-}")]
        }
      ),
      note(
        "VSEPR, Hybridization, Bent's Rule & Drago's Rule",
        [
          "Steric Number $SN = \\frac{1}{2}(V + M - C + A)$; repulsion $\\text{lp-lp} > \\text{lp-bp} > \\text{bp-bp}$.",
          "SN 5 (TBP, lp always equatorial): 0 lp TBP, 1 lp See-saw ($\\text{SF}_4$), 2 lp T-shape ($\\text{ClF}_3$), 3 lp Linear ($\\text{XeF}_2, \\text{I}_3^-$). SN 6: 1 lp Sq. pyr ($\\text{BrF}_5$), 2 lp Sq. planar ($\\text{XeF}_4$). SN 7: 1 lp Distorted octahedral ($\\text{XeF}_6$).",
          "Solid ionic traps: $\\text{PCl}_5 = [\\text{PCl}_4]^+[\\text{PCl}_6]^-$; $\\text{PBr}_5 = [\\text{PBr}_4]^+\\text{Br}^-$; $\\text{N}_2\\text{O}_5 = [\\text{NO}_2]^+[\\text{NO}_3]^-$.",
          "Bent's rule: electronegative atoms prefer less $s$-character (axial in TBP: $\\text{PCl}_3\\text{F}_2$ has $\\mu = 0$); axial $>$ equatorial length in $\\text{PCl}_5$, REVERSED in $\\text{IF}_7$!",
          "Drago's rule: Period 3+ hydrides ($\\text{PH}_3, \\text{H}_2\\text{S}, \\text{AsH}_3$) do NOT hybridize ($\\sim 90^\\circ$ bond angles, pure $s$ lone pair)."
        ],
        {
          highYield: true,
          values: [v("XeF6 Shape", "Distorted / capped octahedral"), v("IF7 Bond Length", "Equatorial > Axial (opposite to PCl5!)")],
          formulas: [f("Steric Number", "SN = \\frac{1}{2}(V + M - C + A)"), f("Oxygen Angles", "\\text{OCl}_2 > \\text{H}_2\\text{O} > \\text{OF}_2")]
        }
      ),
      note(
        "Back Bonding, Bridge Bonding & Dipole Moment",
        [
          "Back bonding makes $\\text{BF}_3 < \\text{BCl}_3 < \\text{BBr}_3 < \\text{BI}_3$ in Lewis acidity, and renders $\\text{N(SiH}_3)_3$ PLANAR ($sp^2$) vs pyramidal $\\text{N(CH}_3)_3$ ($sp^3$).",
          "Bridges: $\\text{B}_2\\text{H}_6$ & $\\text{Al}_2(\\text{CH}_3)_6$ have **3c-2e** banana bonds; $\\text{Al}_2\\text{Cl}_6$ has **3c-4e** dative bridges; $\\text{I}_2\\text{Cl}_6$ is completely PLANAR.",
          "Resonance bond order: $\\text{CO}_3^{2-} (1.33)$, $\\text{PO}_4^{3-} (1.25)$, $\\text{SO}_4^{2-} (1.50)$, $\\text{ClO}_4^- (1.75)$; all $\\pi$-bonds in $sp^3$ oxyanions are $d\\pi$-$p\\pi$.",
          "Dipole anomalies: $\\mu(\\text{NH}_3) > \\mu(\\text{NF}_3)$; $\\mu(\\text{CH}_3\\text{Cl}) > \\mu(\\text{CH}_3\\text{F}) > \\text{Br} > \\text{I}$; $\\mu(\\text{o-}) > \\mu(\\text{m-}) > \\mu(\\text{p-}) = 0$ (except bent groups like p-quinol!)."
        ],
        {
          highYield: true,
          values: [v("BX3 Acidity", "BF3 < BCl3 < BBr3 < BI3"), v("CH3X Dipole", "CH3Cl > CH3F > CH3Br > CH3I")],
          formulas: [f("Dipole", "\\vec{\\mu} = q\\vec{d},\\; \\%\\text{IC} = \\frac{\\mu_{\\text{obs}}}{\\mu_{\\text{calc}}}\\times 100\\%")]
        }
      ),
      note(
        "Molecular Orbital Theory (MOT) & Hydrogen Bonding",
        [
          "MOT energy switch: $\\le 14\\,e^-$ ($\\text{B}_2, \\text{C}_2, \\text{N}_2$) has $\\pi_{2p} < \\sigma_{2p_z}$; $> 14\\,e^-$ ($\\text{O}_2, \\text{F}_2$) has $\\sigma_{2p_z} < \\pi_{2p}$.",
          "Special MOT highlights: $\\text{B}_2$ (10 $e^-$) & $\\text{O}_2$ (16 $e^-$) are PARAMAGNETIC; $\\text{C}_2$ ($12\\,e^-$) has $2\\,\\pi$ bonds only; $\\text{CO}^+$ ($BO \\approx 3.5$) has a shorter, stronger bond than $\\text{CO}$ ($BO = 3.0$)!",
          "Equal-BO stability: fewer antibonding $e^-$ wins ($\\text{N}_2^+ > \\text{N}_2^-$, $\\text{H}_2^+ > \\text{H}_2^-$); $\\text{O}_2$ lengths: $\\text{O}_2^+ < \\text{O}_2 < \\text{O}_2^- < \\text{O}_2^{2-}$.",
          "H-bonding (H bonded to F, O, N): intermolecular raises BP (p-nitrophenol), intramolecular lowers BP / makes steam-volatile (o-nitrophenol).",
          "Exact hydride BP orders: $\\text{H}_2\\text{O} > \\text{H}_2\\text{Te} > \\text{H}_2\\text{Se} > \\text{H}_2\\text{S}$; $\\text{HF} > \\text{HI} > \\text{HBr} > \\text{HCl}$; **$\\text{SbH}_3 > \\text{NH}_3 > \\text{AsH}_3 > \\text{PH}_3$**."
        ],
        {
          highYield: true,
          values: [v("Even-e- Paramagnets", "B2 (10 e-) & O2 (16 e-)"), v("Group 15 BP Leader", "SbH3 (beats NH3!)")],
          formulas: [f("Bond Order", "BO = \\frac{N_b - N_a}{2}"), f("O2 Series BO", "\\text{O}_2^+(2.5) > \\text{O}_2(2) > \\text{O}_2^-(1.5) > \\text{O}_2^{2-}(1)")]
        }
      )
    ],
    mindMap: [
      branch("Ionic & Fajans", "Lattice energy, solubility & polarization", [
        ["Lattice & Solubility", "U ~ q1 q2/(r1+r2); Gr2 OH- up, SO4^2- down", "U \\propto \\frac{|q_+ q_-|}{r_+ + r_-}", true],
        ["Fajans' Rules", "Small high-q cation, large anion, 18 e- shell", "\\text{LiF} < \\text{LiCl} < \\text{LiBr} < \\text{LiI}", true]
      ]),
      branch("VSEPR, Bent & Drago", "Shapes, bond angles & exceptions", [
        ["VSEPR Shapes", "SN 5 lp equatorial; SN 6 lp trans; XeF6 distorted oct", "SN = \\frac{1}{2}(V+M-C+A)", true],
        ["Bent & Drago", "High EN -> less s (axial TBP); PH3/H2S unhybridized ~90 deg", "\\text{OCl}_2 > \\text{H}_2\\text{O} > \\text{OF}_2", true]
      ]),
      branch("Special Bonding & Dipole", "Back bonding, bridges & polarity", [
        ["Back & Bridge Bonds", "BF3 < BI3 acidity; N(SiH3)3 planar; B2H6 3c-2e vs Al2Cl6 3c-4e", "\\text{BF}_3 < \\text{BCl}_3 < \\text{BBr}_3 < \\text{BI}_3", true],
        ["Dipole & Resonance", "NH3 > NF3; CH3Cl > CH3F; d_pi-p_pi in SO4^2-", "\\mu = qd", true]
      ]),
      branch("MOT & H-Bonding", "s-p mixing, bond order & boiling points", [
        ["MOT Mixing", "<=14 e- pi < sigma; B2 & O2 paramagnetic; CO+ > CO", "BO = \\frac{N_b - N_a}{2}", true],
        ["H-Bonding", "Inter raises BP, intra lowers BP; SbH3 > NH3 BP", "\\text{HF} > \\text{HI} > \\text{HBr} > \\text{HCl}", true]
      ])
    ]
  }
];

export default PACK;