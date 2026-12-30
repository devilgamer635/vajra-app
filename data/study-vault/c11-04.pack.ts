import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "hydrogen",
    overview: "Isotopes of hydrogen, ortho/para dihydrogen, lab & industrial H2 preparation, ionic/covalent/metallic hydrides & hydride gap, ice cage & heavy water, temporary/permanent hardness removal, H2O2 structure/reactions/strength, and hydrogen economy.",
    flashcards: [
      fc(
        "Isotopes of Hydrogen & Kinetic Isotope Effect",
        "Isotopes",
        "Compare Protium, Deuterium, and Tritium on nuclear composition, abundance, radioactivity, and chemical reactivity.",
        "Protium ($^1_1\\text{H}$: $0\\,n$, $99.985\\%$), Deuterium ($^2_1\\text{H}$ or $\\text{D}$: $1\\,n$, $0.0156\\%$), Tritium ($^3_1\\text{H}$ or $\\text{T}$: $2\\,n$, trace $10^{-18}$, **radioactive low-energy $\\beta^-$ emitter**, $T_{1/2} = 12.33\\,\\text{years}$!). Chemical reactivity rate: **$\\text{H}_2 > \\text{D}_2 > \\text{T}_2$** because $\\text{D-D}$ and $\\text{T-T}$ have higher bond dissociation enthalpies!",
        [
          "Only Tritium is radioactive among the three isotopes (emits $\\beta^-$ particles with NO $\\gamma$-rays).",
          "Physical properties (MP, BP, density, $\\Delta H_{\\text{bond}}$) follow $\\text{T}_2 > \\text{D}_2 > \\text{H}_2$ due to large relative mass differences ($1 : 2 : 3$!).",
          "Because H has 1 valence $e^-$ (like Group 1) and is 1 $e^-$ short of He (like Group 17), it resembles BOTH alkali metals and halogens, yet has much higher $IE_1$ ($1312\\,\\text{kJ/mol}$) than alkali metals."
        ],
        {
          formulas: [f("Tritium Decay", "^3_1\\text{H} \\rightarrow \\,^3_2\\text{He} + \\,^0_{-1}e + \\bar{\\nu}\\;(T_{1/2} = 12.33\\,\\text{yr})")],
          trap: "Thinking $\\text{H}_2, \\text{D}_2, \\text{T}_2$ react at the EXACT same rate — because their mass ratios are huge, $\\text{H}_2$ reacts significantly FASTER than $\\text{D}_2$ (kinetic isotope effect)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Isotopes", "NCERT"]
        }
      ),
      fc(
        "Ortho vs Para Dihydrogen",
        "Dihydrogen",
        "Distinguish ortho- and para-dihydrogen by nuclear spin alignment and their equilibrium ratio at $0\\,\\text{K}$ vs $298\\,\\text{K}$.",
        "**Ortho-$\\text{H}_2$**: spins of the TWO PROTONS (nuclei!) are **PARALLEL** (same direction). **Para-$\\text{H}_2$**: spins of the two nuclei are **ANTIPARALLEL** (opposite). Equilibrium mix: at **$0\\,\\text{K}$** $\\to$ **$100\\%$ para** (lower energy!); at **$298\\,\\text{K}$** (room $T$) $\\to$ **$75\\%$ ortho : $25\\%$ para ($3 : 1$)**!",
        [
          "Pure para-$\\text{H}_2$ can be isolated by cooling $\\text{H}_2$ to $20\\,\\text{K}$ over activated charcoal, whereas pure ($100\\%$) ortho-$\\text{H}_2$ CANNOT be obtained by heating (max limit is $75\\%$!).",
          "They have identical chemical properties but differ slightly in thermal conductivity, specific heat, and melting/boiling points.",
          "Remember: ortho/para refers strictly to **NUCLEAR (proton) spins**, NOT electron spins (the two bonding electrons MUST always have opposite spins by Pauli's principle!)."
        ],
        {
          formulas: [f("Room-T Ratio", "\\text{Ortho} : \\text{Para} = 3 : 1 \\;(75\\% : 25\\%)")],
          trap: "Saying ortho-hydrogen has parallel ELECTRON spins — electron spins in $\\text{H}_2$ are ALWAYS antiparallel; ortho/para is strictly about **PROTON (nuclear) spins**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Dihydrogen", "Trap"]
        }
      ),
      fc(
        "Preparation of Dihydrogen (Lab & Commercial)",
        "Dihydrogen",
        "List the lab reactions and the 4 commercial methods to produce $\\text{H}_2$ (including how to get $> 99.95\\%$ ultrapure $\\text{H}_2$).",
        "Lab: granulated $\\text{Zn} + \\text{dil. HCl}$ OR $\\text{Zn} + \\text{aq. NaOH} \\to \\text{Na}_2\\text{ZnO}_2 + \\text{H}_2$. Commercial: (1) **Electrolysis of warm aq. $\\text{Ba(OH)}_2$** between Ni electrodes $\\to$ **$> 99.95\\%$ ultrapure $\\text{H}_2$**! (2) **Steam reforming** of hydrocarbons/coke ($1270\\,\\text{K}$, Ni) $\\to$ syngas ($\\text{CO} + \\text{H}_2$). (3) **Water-gas shift reaction**: $\\text{CO} + \\text{H}_2\\text{O} \\xrightarrow{673\\,\\text{K},\\;\\text{FeCrO}_4} \\text{CO}_2 + \\text{H}_2$ (removes $\\text{CO}$ and boosts $\\text{H}_2$ yield!). (4) Byproduct of chlor-alkali brine electrolysis.",
        [
          "In the water-gas shift reaction, $\\text{CO}_2$ is scrubbed out by washing with **sodium arsenite** solution.",
          "Hydroformylation of olefins using syngas ($\text{CO} + \text{H}_2$) produces aldehydes, which reduce to alcohols.",
          "Granulated zinc (containing trace Cu impurity) reacts faster than pure zinc due to local galvanic couple formation."
        ],
        {
          formulas: [f("Water-Gas Shift", "\\text{CO}(g) + \\text{H}_2\\text{O}(g) \\xrightarrow{673\\,\\text{K},\\;\\text{FeCrO}_4} \\text{CO}_2(g) + \\text{H}_2(g)")],
          trap: "Forgetting the exact catalyst (**iron chromate, $\\text{FeCrO}_4$**) for the water-gas shift reaction or the electrolyte (**warm $\\text{Ba(OH)}_2$**) for $>99.95\\%$ pure $\\text{H}_2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Preparation", "NCERT"]
        }
      ),
      fc(
        "Classification of Hydrides & The Hydride Gap",
        "Hydrides",
        "Compare Ionic, Covalent (3 subtypes), and Metallic hydrides, and identify the exact Groups in the 'Hydride Gap'.",
        "1) **Ionic / Saline** ($s$-block, except covalent polymeric $\\text{BeH}_2, \\text{MgH}_2$): crystalline, non-volatile, melt electrolysis liberates $\\text{H}_2$ at **ANODE** ($2\\text{H}^- \\to \\text{H}_2 + 2e^-$)! 2) **Covalent / Molecular** ($p$-block): (a) **Electron-deficient** (Group 13: $\\text{B}_2\\text{H}_6$, Lewis acids), (b) **Electron-precise** (Group 14: $\\text{CH}_4$, tetrahedral), (c) **Electron-rich** (Groups 15–17: $\\text{NH}_3, \\text{H}_2\\text{O}, \\text{HF}$, Lewis bases). 3) **Metallic / Interstitial** ($d, f$-block): non-stoichiometric (e.g. $\\text{LaH}_{2.87}, \\text{TiH}_{1.5\\text{-}1.8}$), conduct heat/electricity!",
        [
          "**HYDRIDE GAP (major JEE favorite!)**: Elements of **Groups 7, 8, and 9** do NOT form hydrides! In **Group 6**, **ONLY Chromium** forms a hydride ($\\text{CrH}$); Mo and W do not!",
          "Saline hydrides react violently with water to release $\\text{H}_2$ ($\text{NaH} + \text{H}_2\text{O} \to \text{NaOH} + \text{H}_2$); $\\text{LiH}$ is unreactive with $\\text{O}_2$/$\\text{Cl}_2$ at moderate $T$, used to synthesize $\\text{LiAlH}_4$ and $\\text{LiBH}_4$!",
          "Palladium ($\\text{Pd}$) and Platinum ($\\text{Pt}$) absorb massive volumes of $\\text{H}_2$ (occlusion), making them top hydrogenation catalysts & H-storage media."
        ],
        {
          formulas: [f("Anode Reaction (Molten NaH)", "2\\text{H}^- \\rightarrow \\text{H}_2(g) + 2e^-\\;(\\text{at Anode!})")],
          trap: "Putting Group 6 inside the hydride gap completely — Groups **7, 8, 9** form NO hydrides, while Group 6 has one exception (**$\\text{CrH}$**)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Hydrides", "High-Yield"]
        }
      ),
      fc(
        "Structure of Ice & Heavy Water ($\\text{D}_2\\text{O}$)",
        "Water & Heavy Water",
        "Describe the tetrahedral H-bonded cage of ice and list the key chemical reactions & uses of Heavy Water ($\\text{D}_2\\text{O}$).",
        "In ice, each O atom is surrounded **tetrahedrally by 4 other O atoms** at $276\\,\\text{pm}$ via $2$ covalent O–H bonds + $2$ H-bonds, leaving open hexagonal voids so $\\rho_{\\text{ice}} < \\rho_{\\text{water}}$ (water max density at $4^\\circ\\text{C}$!). $\\text{D}_2\\text{O}$ (made by exhaustive electrolysis of water): used as a **neutron moderator** in nuclear reactors and isotopic tracer. Reactions: $\\text{CaC}_2 + 2\\text{D}_2\\text{O} \\to \\text{C}_2\\text{D}_2 + \\text{Ca(OD)}_2$; $\\text{Al}_4\\text{C}_3 + 12\\text{D}_2\\text{O} \\to 3\\text{CD}_4 + 4\\text{Al(OD)}_3$; $\\text{SO}_3 + \\text{D}_2\\text{O} \\to \\text{D}_2\\text{SO}_4$.",
        [
          "Physical constants of $\\text{D}_2\\text{O}$ vs $\\text{H}_2\\text{O}$: $\\text{D}_2\\text{O}$ has HIGHER MP ($3.8^\\circ\\text{C}$), HIGHER BP ($101.4^\\circ\\text{C}$), HIGHER density, HIGHER viscosity, and LOWER dielectric constant ($78.06$ vs $78.39$) — ionic salts are LESS soluble in $\\text{D}_2\\text{O}$!",
          "In $\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}$, FOUR water molecules are coordinated to $\\text{Cu}^{2+}$ and ONLY **ONE** water molecule is **H-bonded** ($[\\text{Cu(H}_2\\text{O)}_4]\\text{SO}_4\\cdot\\text{H}_2\\text{O}$)!",
          "Ice crystallizes in hexagonal form at atmospheric pressure and cubic form at very low temperatures."
        ],
        {
          formulas: [f("CuSO4.5H2O Structure", "[\\text{Cu(H}_2\\text{O)}_4]\\text{SO}_4\\cdot\\text{H}_2\\text{O}\\;(1\\text{ H-bonded }\\text{H}_2\\text{O})")],
          trap: "Saying $\\text{D}_2\\text{O}$ has a higher dielectric constant than $\\text{H}_2\\text{O}$ or saying all 5 water molecules in blue vitriol are coordinated to $\\text{Cu}^{2+}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Water", "PYQ"]
        }
      ),
      fc(
        "Temporary Hardness: Boiling & Clark's Method",
        "Hardness of Water",
        "Identify the salts causing temporary hardness and explain BOTH boiling and Clark's removal methods.",
        "Temporary hardness is caused by dissolved **bicarbonates of $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$** ($\\text{Ca(HCO}_3)_2, \\text{Mg(HCO}_3)_2$). 1) **Boiling**: precipitates **$\\text{CaCO}_3\\downarrow$** for Ca, whereas Mg precipitates as **$\\text{Mg(OH)}_2\\downarrow$** (NOT $\\text{MgCO}_3$, because $K_{sp}$ of $\\text{Mg(OH)}_2$ is MUCH lower than $\\text{MgCO}_3$!)! 2) **Clark's method**: add a **calculated** amount of slaked lime ($\\text{Ca(OH)}_2$) to precipitate $\\text{CaCO}_3\\downarrow$ and $\\text{Mg(OH)}_2\\downarrow$!",
        [
          "CRITICAL BOILING EQUATION (NCERT!): $\\text{Mg(HCO}_3)_2 \\xrightarrow{\\Delta} \\mathbf{\\text{Mg(OH)}_2\\downarrow} + 2\\text{CO}_2\\uparrow$ (while $\\text{Ca(HCO}_3)_2 \\xrightarrow{\\Delta} \\text{CaCO}_3\\downarrow + \\text{H}_2\\text{O} + \\text{CO}_2\\uparrow$)!",
          "Watch Clark's method warning: adding EXCESS $\\text{Ca(OH)}_2$ re-introduces $\\text{Ca}^{2+}$ ions and makes water hard again!",
          "Hard water forms insoluble scum with soap ($2\\text{RCOONa} + \\text{M}^{2+} \\to (\\text{RCOO})_2\\text{M}\\downarrow + 2\\text{Na}^+$)."
        ],
        {
          formulas: [f("Mg Bicarbonate Boiling", "\\text{Mg(HCO}_3)_2 \\xrightarrow{\\Delta} \\text{Mg(OH)}_2\\downarrow + 2\\text{CO}_2\\uparrow")],
          trap: "Writing $\\text{MgCO}_3\\downarrow$ instead of **$\\text{Mg(OH)}_2\\downarrow$** as the precipitate on boiling $\\text{Mg(HCO}_3)_2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Hardness", "Trap"]
        }
      ),
      fc(
        "Permanent Hardness Removal: Calgon, Permutit & Resins",
        "Hardness of Water",
        "Name the salts causing permanent hardness and summarize all 4 removal methods (especially Calgon's exact formula!).",
        "Permanent hardness is caused by soluble **chlorides and sulfates of $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$** (cannot be removed by boiling!). 4 methods: 1) **Washing soda** ($\\text{Na}_2\\text{CO}_3$) precipitates $\\text{MCO}_3\\downarrow$. 2) **Calgon** = sodium hexametaphosphate **$\\text{Na}_6\\text{P}_6\\text{O}_{18}$** ($\\text{Na}_2[\\text{Na}_4(\\text{PO}_3)_6]$) sequesters $\\text{M}^{2+}$ into soluble complex $[\\text{Na}_2\\text{MP}_6\\text{O}_{18}]^{2-}$ (NO ppt!). 3) **Ion-exchange / Permutit** ($\\text{NaAlSiO}_4$, zeolite): exchanges $2\\text{Na}^+$ for $\\text{M}^{2+}$ (regenerated with aq. $\\text{NaCl}$!). 4) **Synthetic Resins**: cation-exchanger ($\\text{R-H}$) + anion-exchanger ($\\text{R-OH}$) removes ALL cations & anions $\\to$ **demineralized / deionized water**!",
        [
          "Only **Synthetic Resin** method produces completely ion-free (demineralized) water (Calgon and Permutit still leave $\\text{Na}^+$ ions in water!).",
          "Cation resin ($\\text{RSO}_3\\text{H}$): $2\\text{RH} + \\text{M}^{2+} \\to \\text{MR}_2 + 2\\text{H}^+$ (water turns acidic!); Anion resin ($\\text{RNH}_3^+\\text{OH}^-$): exchanges $\\text{Cl}^-/\\text{SO}_4^{2-}$ for $\\text{OH}^-$, which neutralizes $\\text{H}^+$ to pure $\\text{H}_2\\text{O}$!",
          "Calgon stands for '**Cal**cium **gon**e' — it keeps $\\text{Ca}^{2+}/\\text{Mg}^{2+}$ dissolved in a harmless anionic complex."
        ],
        {
          formulas: [f("Calgon Formula", "\\text{Na}_6\\text{P}_6\\text{O}_{18} \\equiv \\text{Na}_2[\\text{Na}_4(\\text{PO}_3)_6]")],
          trap: "Saying Calgon precipitates $\\text{Ca}^{2+}$ as an insoluble phosphate — Calgon forms a **SOLUBLE** complex $[\\text{Na}_2\\text{CaP}_6\\text{O}_{18}]^{2-}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Hardness", "High-Yield"]
        }
      ),
      fc(
        "$\\text{H}_2\\text{O}_2$: Preparation & Open-Book Structure",
        "Hydrogen Peroxide",
        "List the 3 NCERT preparations of $\\text{H}_2\\text{O}_2$ and give its exact gas-phase vs solid-phase dihedral angles.",
        "Prep: (1) Lab: $\\text{BaO}_2\\cdot 8\\text{H}_2\\text{O} + \\text{H}_2\\text{SO}_4$ (cold). (2) Electrolytic: electrolysis of $50\\%$ $\\text{H}_2\\text{SO}_4$ at high current density $\\to \\text{H}_2\\text{S}_2\\text{O}_8$ (peroxodisulfuric acid) $\\xrightarrow{\\text{hydrolysis}} \\text{H}_2\\text{O}_2$ (used for lab $\\text{D}_2\\text{O}_2$ using $\\text{K}_2\\text{S}_2\\text{O}_8 + \\text{D}_2\\text{O}$!). (3) **Industrial**: auto-oxidation of **2-ethylanthraquinol** ($\\text{O}_2$ gives $\\text{H}_2\\text{O}_2$, $\\text{H}_2/\\text{Pd}$ regenerates quinol!). Structure: **Non-planar open-book**: dihedral angle **$111.5^\\circ$ (gas)** $\\to$ **$90.2^\\circ$ (solid)**; H–O–O angle **$94.8^\\circ$ (gas)** $\\to$ **$101.9^\\circ$ (solid)**!",
        [
          "Why dihedral angle drops from $111.5^\\circ$ (gas) to $90.2^\\circ$ (solid): strong intermolecular H-bonding in solid crystal compresses the open-book angle!",
          "Anhydrous $\\text{BaO}_2$ is NOT used with $\\text{H}_2\\text{SO}_4$ because insoluble $\\text{BaSO}_4$ coats unreacted $\\text{BaO}_2$ and halts the reaction (hydrated $\\text{BaO}_2\\cdot 8\\text{H}_2\\text{O}$ or $\\text{H}_3\\text{PO}_4$ avoids this!).",
          "$\text{O-O}$ bond length in $\\text{H}_2\\text{O}_2$ is $147.5\\,\\text{pm}$ (gas) / $145.8\\,\\text{pm}$ (solid) — single peroxo bond!"
        ],
        {
          formulas: [f("Dihedral Angle", "\\text{Gas}: 111.5^\\circ,\\quad \\text{Solid}: 90.2^\\circ"), f("H-O-O Angle", "\\text{Gas}: 94.8^\\circ,\\quad \\text{Solid}: 101.9^\\circ")],
          trap: "Swapping the gas-phase ($111.5^\\circ$) and solid-phase ($90.2^\\circ$) dihedral angles of $\\text{H}_2\\text{O}_2$ (direct JEE Main numerical recall!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["H2O2", "PYQ"]
        }
      ),
      fc(
        "$\\text{H}_2\\text{O}_2$: Oxidizing & Reducing Reactions (Acid vs Base)",
        "Hydrogen Peroxide",
        "Summarize how $\\text{H}_2\\text{O}_2$ acts as BOTH oxidant and reductant in acidic vs basic media (focusing on $\\text{MnO}_4^-, \\text{I}^-/\\text{I}_2, \\text{Fe}^{2+}/\\text{Fe}^{3+}$!).",
        "Oxygen in $\\text{H}_2\\text{O}_2$ is **$-1$** (intermediate $\\implies$ BOTH oxidant $\\to -2$ AND reductant $\\to 0\\,\\text{O}_2$!). **Oxidizing**: $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$ (acid), $\\text{PbS (black)} \\to \\text{PbSO}_4\\text{ (white)}$ (restores old oil paintings!), $\\text{Mn}^{2+} \\to \\text{Mn}^{4+}$ (base), **$\\text{I}^- \\to \\text{I}_2$ (acid)**! **Reducing**: $\\text{MnO}_4^- \\to \\text{Mn}^{2+}$ (**acid**) vs $\\text{MnO}_4^- \\to \\text{MnO}_2$ (**base**); $\\text{HOCl} \\to \\text{Cl}^-$; **$\\text{I}_2 \\to \\text{I}^-$ (base)**; $[\\text{Fe(CN)}_6]^{3-} \\to [\\text{Fe(CN)}_6]^{4-}$ (base)!",
        [
          "HIGH-YIELD MEDIUM REVERSAL: $\\text{H}_2\\text{O}_2$ **oxidizes $\\text{I}^- \\to \\text{I}_2$ in ACID**, yet **reduces $\\text{I}_2 \\to \\text{I}^-$ in BASE**! Similarly it oxidizes $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$ in acid, yet reduces $[\\text{Fe(CN)}_6]^{3-} \\to [\\text{Fe(CN)}_6]^{4-}$ in base!",
          "Diagnostic test for $\\text{H}_2\\text{O}_2$: acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ + ether $\\to$ **deep blue $\\text{CrO}_5$** (soluble in ether!).",
          "Whenever $\\text{H}_2\\text{O}_2$ acts as a REDUCING agent, **$\\text{O}_2$ gas is ALWAYS evolved** (from $\\text{H}_2\\text{O}_2$ itself!)."
        ],
        {
          formulas: [f("Iodine Switch", "\\text{I}^- \\xrightarrow{\\text{H}_2\\text{O}_2/\\text{H}^+} \\text{I}_2,\\quad \\text{I}_2 \\xrightarrow{\\text{H}_2\\text{O}_2/\\text{OH}^-} \\text{I}^- + \\text{O}_2")],
          trap: "Writing $\\text{Mn}^{2+}$ as the reduction product of $\\text{KMnO}_4 + \\text{H}_2\\text{O}_2$ in BASIC medium — in basic medium it stops at brown **$\\text{MnO}_2$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["H2O2", "High-Yield"]
        }
      ),
      fc(
        "$\\text{H}_2\\text{O}_2$: Storage, Stabilizers & Strength Conversions",
        "Hydrogen Peroxide",
        "How is $\\text{H}_2\\text{O}_2$ stored safely, and what is the molarity/normality of commercially marketed '$10\\text{-vol}$' and '$30\\%$ ($w/V$)' $\\text{H}_2\\text{O}_2$?",
        "$\\text{H}_2\\text{O}_2$ decomposes slowly ($2\\text{H}_2\\text{O}_2 \\to 2\\text{H}_2\\text{O} + \\text{O}_2$) catalyzed by light, dust, alkali from glass, and metal surfaces $\\Rightarrow$ stored in **wax-lined dark glass or plastic bottles** with **urea** (or phosphoric acid/glycerol) as a negative catalyst/stabilizer! Strength links: $M = \\frac{V}{11.2}$ ($\\frac{V}{11.35}$ at $1\\,\\text{bar}$), $N = \\frac{V}{5.6}$, $\\%(w/V) = \\frac{17}{56}V \\approx 0.3036\\,V$.",
        [
          "NCERT benchmark values: **$10\\text{-vol H}_2\\text{O}_2 \\approx 3\\%\\,(w/V) \\approx 0.89\\,\\text{M}$**; **$100\\text{-vol H}_2\\text{O}_2 \\approx 30\\%\\,(w/V) \\approx 8.9\\,\\text{M}$** (sold commercially as **Perhydrol**!).",
          "$\text{H}_2\text{O}_2$ is weakly acidic ($K_a \\sim 10^{-12}$) and acts as a gentle green bleaching agent (by oxidation) for silk, wool, hair, and ivory.",
          "Remember: $3\\%\\,(w/V)$ $\\text{H}_2\\text{O}_2$ is standard antiseptic/perhydrol dilution ($30\\,\\text{g/L}$)."
        ],
        {
          formulas: [f("Benchmark", "10\\text{-vol} \\approx 3\\%\\,(w/V),\\quad 100\\text{-vol (Perhydrol)} \\approx 30\\%\\,(w/V)")],
          trap: "Storing $\\text{H}_2\\text{O}_2$ in ordinary clear glass bottles — trace alkali leached from glass surfaces and sunlight rapidly decompose $\\text{H}_2\\text{O}_2$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["H2O2", "NCERT"]
        }
      ),
      fc(
        "Dihydrogen as Fuel & Hydrogen Economy",
        "Hydrogen Economy",
        "Why is dihydrogen an attractive clean fuel, what is its main pollutant, and how is it suppressed?",
        "$\\text{H}_2$ has the **highest energy release per unit mass** ($\\sim 143\\,\\text{kJ/g}$, nearly $3\\times$ petrol!), produces water as its primary combustion product, and powers fuel cells efficiently. Only trace pollutant in combustion engines is **oxides of nitrogen ($\\text{NO}_x$)** (from air $\\text{N}_2 + \\text{O}_2$ at high $T$), which is minimized by **injecting a small amount of water** into the cylinder to lower combustion temperature!",
        [
          "Hydrogen storage alloys: $\\text{NaNi}_5, \\text{Ti-TiH}_2, \\text{Mg-MgH}_2$ store $\\text{H}_2$ safely as interstitial hydrides.",
          "Liquid $\\text{H}_2$ requires ultra-heavy cryogenic insulated tanks ($\\sim 20\\,\\text{K}$, $30\\times$ heavier than equivalent petrol tanks!).",
          "Hydrogen is currently blended ($5\\%$) with CNG in pilot four-wheeler fuels."
        ],
        {
          formulas: [f("Fuel Value", "\\text{H}_2\\;(\\sim 143\\,\\text{kJ/g}) \\approx 3 \\times \\text{Petrol}")],
          trap: "Claiming burning $\\text{H}_2$ in air inside an IC engine emits $\\text{CO}_2$ or zero pollutants of any kind — high-$T$ air combustion still creates trace $\\text{NO}_x$!",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["NCERT", "Fuel"]
        }
      )
    ],
    notes: [
      note(
        "Isotopes, Dihydrogen & Hydrides",
        [
          "Isotopes: $^1\\text{H}$ ($0\\,n$), $^2\\text{H}$ ($1\\,n$), $^3\\text{H}$ ($2\\,n$, radioactive $\\beta^-$ emitter, $T_{1/2} = 12.33\\,\\text{yr}$); reactivity $\\text{H}_2 > \\text{D}_2 > \\text{T}_2$.",
          "Ortho (parallel proton spins) vs Para (antiparallel proton spins): $100\\%$ para at $0\\,\\text{K}$; $3 : 1$ (ortho : para) at $298\\,\\text{K}$.",
          "Industrial $\\text{H}_2$: warm $\\text{Ba(OH)}_2$ electrolysis ($>99.95\\%$ pure); water-gas shift $\\text{CO} + \\text{H}_2\\text{O} \\xrightarrow{673\\,\\text{K},\\,\\text{FeCrO}_4} \\text{CO}_2 + \\text{H}_2$.",
          "Hydrides: Ionic ($s$-block, except covalent $\\text{BeH}_2, \\text{MgH}_2$; molten electrolysis gives $\\text{H}_2$ at ANODE!), Covalent (e-deficient Gr13, e-precise Gr14, e-rich Gr15–17), Metallic (non-stoichiometric). **Hydride gap = Groups 7, 8, 9** (Group 6 has only $\\text{CrH}$!)."
        ],
        {
          highYield: true,
          values: [v("Hydride Gap", "Groups 7, 8, 9 (only CrH in Gr 6)"), v("Room-T Ortho:Para", "3 : 1")],
          formulas: [f("Water-Gas Shift", "\\text{CO} + \\text{H}_2\\text{O} \\xrightarrow{\\text{FeCrO}_4} \\text{CO}_2 + \\text{H}_2")]
        }
      ),
      note(
        "Ice, Heavy Water & Water Softening",
        [
          "Ice has a 3D tetrahedral open H-bonded cage (each O bonded to 4 O); $[\\text{Cu(H}_2\\text{O)}_4]\\text{SO}_4\\cdot\\text{H}_2\\text{O}$ has 1 H-bonded water.",
          "$\\text{D}_2\\text{O}$ (nuclear moderator): higher MP/BP/density, LOWER dielectric constant; $\\text{CaC}_2 + \\text{D}_2\\text{O} \\to \\text{C}_2\\text{D}_2$, $\\text{Al}_4\\text{C}_3 + \\text{D}_2\\text{O} \\to \\text{CD}_4$.",
          "Temporary hardness ($\\text{Ca/Mg(HCO}_3)_2$): boiling precipitates $\\text{CaCO}_3\\downarrow$ and **$\\text{Mg(OH)}_2\\downarrow$**; Clark's method uses calculated $\\text{Ca(OH)}_2$.",
          "Permanent hardness ($\\text{Cl}^-, \\text{SO}_4^{2-}$): washing soda, **Calgon ($\\text{Na}_6\\text{P}_6\\text{O}_{18}$, soluble complex!)**, Permutit ($\\text{NaAlSiO}_4$), and **synthetic resins** (complete demineralization!)."
        ],
        {
          highYield: true,
          values: [v("Mg(HCO3)2 Boiled", "Mg(OH)2 ppt (NOT MgCO3!)"), v("Calgon", "Na6P6O18 (soluble complex)")],
          formulas: [f("Boiling Mg Hardness", "\\text{Mg(HCO}_3)_2 \\xrightarrow{\\Delta} \\text{Mg(OH)}_2\\downarrow + 2\\text{CO}_2\\uparrow")]
        }
      ),
      note(
        "Hydrogen Peroxide (H2O2): Structure & Chemistry",
        [
          "Industrial prep: auto-oxidation of **2-ethylanthraquinol**; stored in wax-lined dark bottles with **urea** stabilizer.",
          "Non-planar open-book structure: dihedral angle **$111.5^\\circ$ (gas)** / **$90.2^\\circ$ (solid)**; H–O–O **$94.8^\\circ$ (gas)** / **$101.9^\\circ$ (solid)**.",
          "Strength: $M = V/11.2$, $N = V/5.6$; $10\\text{-vol} \\approx 3\\%\\,(w/V)$, $100\\text{-vol (Perhydrol)} \\approx 30\\%\\,(w/V)$.",
          "Medium reversals: oxidizes $\\text{I}^- \\to \\text{I}_2$ in acid, reduces $\\text{I}_2 \\to \\text{I}^-$ in base; reduces $\\text{MnO}_4^- \\to \\text{Mn}^{2+}$ in acid vs $\\text{MnO}_2$ in base; turns black $\\text{PbS} \\to$ white $\\text{PbSO}_4$."
        ],
        {
          highYield: true,
          values: [v("Dihedral Angle (Gas / Solid)", "111.5 deg / 90.2 deg"), v("Perhydrol", "30% w/v = 100-vol H2O2")],
          formulas: [f("Volume Strength", "M = \\frac{V}{11.2},\\quad N = \\frac{V}{5.6}")]
        }
      )
    ],
    mindMap: [
      branch("Isotopes & Hydrides", "T, ortho/para & hydride gap", [
        ["Isotopes & Spin", "T is beta- emitter (12.33 yr); ortho:para = 3:1 at 298 K", "", true],
        ["Hydrides", "Saline (anode H2), covalent (3 types), gap = Gr 7,8,9 (CrH in 6)", "", true]
      ]),
      branch("Water & Hardness", "Ice, D2O & softening methods", [
        ["Ice & D2O", "4 H-bonds/H2O; D2O moderator, lower eps_r", "", true],
        ["Softening", "Boil Mg(HCO3)2 -> Mg(OH)2; Calgon Na6P6O18; Resins = pure", "", true]
      ]),
      branch("Hydrogen Peroxide", "Open-book angles & redox switches", [
        ["Structure & Prep", "2-ethylanthraquinol; dihedral 111.5 (g) vs 90.2 (s)", "M = \\frac{V}{11.2}", true],
        ["Redox Switches", "I- -> I2 (acid), I2 -> I- (base); MnO4- -> Mn2+ (acid)/MnO2 (base)", "", true]
      ])
    ]
  },

  {
    slug: "s-block-elements",
    overview: "Group 1 physical/flame/density trends, oxides/superoxides, liquid NH3 solutions, anomalous Li & Li-Mg diagonal, Solvay process & Na compounds, Group 2 trends/flame/solubility/thermal stability, Be anomalies & BeCl2 structures, Ca compounds, Portland cement, and biological roles.",
    flashcards: [
      fc(
        "Group 1: Density Anomaly, Flame Colors & Hydration",
        "Group 1 Alkali Metals",
        "State Group 1 flame colors, the density exception, hydration order, and why $\\text{Li}$ has the most negative $E^\\circ$.",
        "Flame colors: **Li** crimson red, **Na** golden yellow, **K** violet (lilac), **Rb** red-violet, **Cs** blue! **Density exception**: $\\text{Li} < \\mathbf{K < Na} < \\text{Rb} < \\text{Cs}$ (K is LESS dense than Na due to empty $3d$ orbital expansion!). Hydration enthalpy: $\\text{Li}^+ > \\text{Na}^+ > \\text{K}^+ > \\text{Rb}^+ > \\text{Cs}^+$ (hydrated size same, ionic mobility OPPOSITE!).",
        [
          "Why **Li ($E^\\circ = -3.04\\,\\text{V}$)** is the STRONGEST reducing agent in aqueous solution despite having the HIGHEST $IE_1$ in Group 1: tiny $\\text{Li}^+$ releases a MASSIVE hydration enthalpy that more than compensates for sublimation + $IE_1$!",
          "Yet **Li reacts LEAST vigorously with water** among alkali metals because of its small size, high melting point, and high hydration kinetics; Na–Cs react explosively!",
          "Cs and K have very low ionization enthalpies $\\Rightarrow$ used as electrodes in **photoelectric cells**."
        ],
        {
          formulas: [f("Density Anomaly", "\\text{Li} < \\text{K} < \\text{Na} < \\text{Rb} < \\text{Cs}"), f("Hydrated Mobility", "\\text{Li}^+ < \\text{Na}^+ < \\text{K}^+ < \\text{Rb}^+ < \\text{Cs}^+")],
          trap: "Assuming density increases smoothly from Li to Cs — Potassium ($0.86\\,\\text{g/cm}^3$) is LIGHTER than Sodium ($0.97\\,\\text{g/cm}^3$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Group 1", "High-Yield"]
        }
      ),
      fc(
        "Group 1 Combustion Products: Oxide, Peroxide & Superoxide",
        "Group 1 Reactions",
        "Write the exact combustion products of Li, Na, and K/Rb/Cs in excess dry air, plus their magnetic & hydrolysis behavior.",
        "**Li** $\\to$ normal oxide **$\\text{Li}_2\\text{O}$** (+ nitride **$\\text{Li}_3\\text{N}$** — ONLY alkali metal forming nitride directly with $\\text{N}_2$!). **Na** $\\to$ peroxide **$\\text{Na}_2\\text{O}_2$** (diamagnetic, $\\text{O}_2^{2-}$). **K, Rb, Cs** $\\to$ superoxides **$\\text{KO}_2, \\text{RbO}_2, \\text{CsO}_2$** (**yellow/orange, PARAMAGNETIC** due to 1 unpaired $e^-$ in $\\pi^*_{2p}$ of $\\text{O}_2^-$!).",
        [
          "Why large cations stabilize large anions: lattice energy matching (large $\\text{K}^+, \\text{Rb}^+, \\text{Cs}^+$ stabilize large $\\text{O}_2^-$!).",
          "Hydrolysis products: Oxide ($\\text{M}_2\\text{O} + \\text{H}_2\\text{O} \\to 2\\text{MOH}$); Peroxide ($\\text{M}_2\\text{O}_2 + 2\\text{H}_2\\text{O} \\to 2\\text{MOH} + \\mathbf{\\text{H}_2\\text{O}_2}$); Superoxide ($2\\text{MO}_2 + 2\\text{H}_2\\text{O} \\to 2\\text{MOH} + \\mathbf{\\text{H}_2\\text{O}_2 + \\text{O}_2\\uparrow}$)!",
          "$\\text{KO}_2$ is used in submarine/spacecraft breathing masks because it BOTH absorbs exhaled $\\text{CO}_2$ AND regenerates $\\text{O}_2$ ($4\\text{KO}_2 + 2\\text{CO}_2 \\to 2\\text{K}_2\\text{CO}_3 + 3\\text{O}_2$)."
        ],
        {
          formulas: [f("Superoxide Hydrolysis", "2\\text{KO}_2 + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{KOH} + \\text{H}_2\\text{O}_2 + \\text{O}_2\\uparrow")],
          trap: "Calling $\\text{KO}_2$ diamagnetic or saying $\\text{Na}_2\\text{O}_2$ is paramagnetic — $\\text{Na}_2\\text{O}_2$ ($\\text{O}_2^{2-}$, $18\\,e^-$) is DIAMAGNETIC while $\\text{KO}_2$ ($\\text{O}_2^-$, $17\\,e^-$) is **PARAMAGNETIC**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Oxides", "PYQ"]
        }
      ),
      fc(
        "Solutions of Alkali & Alkaline Earth Metals in Liquid $\\text{NH}_3$",
        "Liquid Ammonia Solutions",
        "Explain the color, magnetism, conductivity, and concentrated-solution transition of s-block metals in liquid $\\text{NH}_3$.",
        "$\\text{M} + (x + y)\\text{NH}_3 \\to [\\text{M(NH}_3)_x]^+ + [e(\\text{NH}_3)_y]^-$. **Dilute solution**: **DEEP BLUE** (ammoniated electrons absorb visible red light!), **PARAMAGNETIC**, strongly **reducing**, and **electrically conducting**! **Concentrated solution ($> 3\\,\\text{M}$)**: ammoniated electrons pair up into spin-paired clusters $\\to$ **BRONZE/COPPER color** and **DIAMAGNETIC**!",
        [
          "On standing slowly (or with $\\text{Fe}^{3+}$ catalyst), blue solution fades and liberates $\\text{H}_2$ forming metal amide: $\\text{M}^+ + e^- + \\text{NH}_3 \\to \\text{MNH}_2 + \\frac{1}{2}\\text{H}_2\\uparrow$!",
          "Group 2 check: **$\\text{Ca, Sr, Ba}$** dissolve in liquid $\\text{NH}_3$ giving deep **blue-black** solutions (evaporation gives hexaammoniates $[\\text{M(NH}_3)_6]$), whereas **$\\text{Be}$ and $\\text{Mg}$ do NOT dissolve**!",
          "Notice: electrical conductivity comes from BOTH ammoniated cations AND ammoniated electrons."
        ],
        {
          formulas: [f("Dilute vs Conc NH3", "\\text{Dilute}: \\text{Blue, Paramagnetic}\\quad\\text{vs}\\quad \\text{Conc }(>3\\,\\text{M}): \\text{Bronze, Diamagnetic}")],
          trap: "Saying concentrated Na/liq. $\\text{NH}_3$ stays blue and paramagnetic — above $3\\,\\text{M}$ it turns **bronze-colored and DIAMAGNETIC**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Liquid NH3", "High-Yield"]
        }
      ),
      fc(
        "Anomalous Lithium & $\\text{Li} \\leftrightarrow \\text{Mg}$ Diagonal Pair",
        "Anomalous Properties",
        "List the 6 diagnostic chemical differences separating Lithium from Na, K, Rb, Cs (matching Magnesium!).",
        "1) **$\\text{Li}_2\\text{CO}_3$** decomposes on heating to $\\text{Li}_2\\text{O} + \\text{CO}_2$ (other $\\text{M}_2\\text{CO}_3$ are thermally stable!). 2) **$\\text{LiNO}_3$** decomposes on heating to **$\\text{Li}_2\\text{O} + \\text{NO}_2 + \\text{O}_2$** (other $\\text{MNO}_3$ give only nitrite $\\text{MNO}_2 + \\text{O}_2$!). 3) **$\\text{LiHCO}_3$** does NOT exist as a solid (only in solution, like $\\text{Mg(HCO}_3)_2$!). 4) Forms nitride $\\text{Li}_3\\text{N}$ directly with $\\text{N}_2$. 5) $\\text{LiCl}\\cdot 2\\text{H}_2\\text{O}$ is deliquescent & soluble in ethanol/pyridine (like $\\text{MgCl}_2\\cdot 8\\text{H}_2\\text{O}$!). 6) $\\text{LiF}, \\text{Li}_2\\text{CO}_3, \\text{Li}_3\\text{PO}_4$ are sparingly soluble in water!",
        [
          "Lithium does NOT form an ethynide on reaction with ethyne (unlike Na/K).",
          "Both $\\text{Li}$ and $\\text{Mg}$ are harder and lighter than their respective group neighbors and form organometallics ($\\text{RLi}, \\text{RMgX}$).",
          "Cause of diagonal similarity: nearly identical ionic radii ($r(\\text{Li}^+) = 76\\,\\text{pm} \\approx r(\\text{Mg}^{2+}) = 72\\,\\text{pm}$) and similar polarizing power ($q/r$)."
        ],
        {
          formulas: [f("LiNO3 vs NaNO3 Heating", "4\\text{LiNO}_3 \\xrightarrow{\\Delta} 2\\text{Li}_2\\text{O} + 4\\text{NO}_2 + \\text{O}_2,\\quad 2\\text{NaNO}_3 \\xrightarrow{\\Delta} 2\\text{NaNO}_2 + \\text{O}_2")],
          trap: "Writing $\\text{LiNO}_2 + \\text{O}_2$ for heating $\\text{LiNO}_3$ — $\\text{LiNO}_3$ decomposes completely like Group 2 nitrates giving brown **$\\text{NO}_2$ fumes**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Lithium", "PYQ"]
        }
      ),
      fc(
        "Solvay Process & Sodium Compounds",
        "Group 1 Compounds",
        "Outline the Solvay process for $\\text{Na}_2\\text{CO}_3$, state why it FAILS for $\\text{K}_2\\text{CO}_3$, and summarize $\\text{NaOH}$ & $\\text{NaHCO}_3$.",
        "**Solvay Process**: $\\text{NH}_3 + \\text{H}_2\\text{O} + \\text{CO}_2 \\to \\text{NH}_4\\text{HCO}_3$; $+\\text{NaCl} \\to \\mathbf{\\text{NaHCO}_3\\downarrow}$ (sparingly soluble ppt!) $+ \\text{NH}_4\\text{Cl}$; calcining $2\\text{NaHCO}_3 \\xrightarrow{\\Delta} \\text{Na}_2\\text{CO}_3 + \\text{H}_2\\text{O} + \\text{CO}_2$; $\\text{NH}_3$ is recovered via $2\\text{NH}_4\\text{Cl} + \\text{Ca(OH)}_2 \\to 2\\text{NH}_3 + \\mathbf{\\text{CaCl}_2}$ (only byproduct!). **Fails for $\\text{K}_2\\text{CO}_3$** because **$\\text{KHCO}_3$ is TOO SOLUBLE** in water to precipitate!",
        [
          "Washing soda ($\\text{Na}_2\\text{CO}_3\\cdot 10\\text{H}_2\\text{O}$) heated above $373\\,\\text{K}$ becomes anhydrous **soda ash ($\\text{Na}_2\\text{CO}_3$)** (loses $9\\,\\text{H}_2\\text{O}$ at $373\\,\\text{K}$ to monohydrate first!).",
          "**Castner-Kellner cell** for $\\text{NaOH}$: brine electrolysis with **Mercury (Hg) cathode** (forms Na-amalgam $\\to +\\text{H}_2\\text{O} \\to \\text{NaOH} + \\text{H}_2$) and **Carbon anode** (evolves $\\text{Cl}_2$).",
          "Crude table salt ($\text{NaCl}$) is deliquescent ONLY because of $\\text{CaCl}_2$ and $\\text{MgCl}_2$ impurities (pure $\\text{NaCl}$ is NOT hygroscopic!)."
        ],
        {
          formulas: [f("Solvay Byproduct", "\\text{Only byproduct}:\\;\\text{CaCl}_2\\;(\\text{NH}_3\\text{ recycled})")],
          trap: "Saying Solvay fails for $\\text{K}_2\\text{CO}_3$ because $\\text{KCl}$ is insoluble — the exact reason is that **$\\text{KHCO}_3$ is too soluble** to precipitate!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Solvay", "NCERT"]
        }
      ),
      fc(
        "Group 2: Flame Colors, Density & Reactivity",
        "Group 2 Alkaline Earth Metals",
        "State Group 2 flame colors (and which two give NO color!), density trend, and reaction with air & acids.",
        "Flame colors: **Be & Mg give NO flame color** (valence $e^-$ held too tightly by high $IE$ for Bunsen flame to excite!); **Ca** brick red, **Sr** crimson red, **Ba** apple green! Density drops $\\text{Be} (1.84) > \\text{Mg} (1.74) > \\text{Ca} (1.55)$, then rises $\\text{Ca} < \\text{Sr} < \\text{Ba}$ (Ca is lightest!). Air combustion: Be & Mg are kinetically inert in bulk (powdered Mg burns dazzlingly to $\\text{MgO} + \\text{Mg}_3\\text{N}_2$); Ca, Sr, Ba react readily.",
        [
          "Group 2 metals are harder, denser, and higher-melting than Group 1 due to $2$ valence electrons & stronger metallic bonding (exception: Mg has the lowest MP in Group 2!).",
          "All Group 2 metals have **two** valence electrons ($ns^2$), so $IE_1$ is higher than Group 1 while $IE_2$ is MUCH LOWER than Group 1!",
          "Beryllium is rendered **passive** by conc. $\\text{HNO}_3$ and is **AMPHOTERIC** ($\\text{Be} + 2\\text{OH}^- + 2\\text{H}_2\\text{O} \\to [\\text{Be(OH)}_4]^{2-} + \\text{H}_2\\uparrow$, matching Al!)."
        ],
        {
          formulas: [f("Group 2 Flame", "\\text{Be/Mg}: \\text{None},\\; \\text{Ca}: \\text{Brick red},\\; \\text{Sr}: \\text{Crimson},\\; \\text{Ba}: \\text{Apple green}")],
          trap: "Assigning a flame color to Magnesium or Beryllium — neither Be nor Mg imparts any color to a Bunsen flame!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Group 2", "High-Yield"]
        }
      ),
      fc(
        "Group 2 Solubility & Thermal Stability Trends",
        "Group 2 Compounds",
        "Compare the down-the-group trends of Group 2 Hydroxides, Fluorides, Sulfates, and Carbonates for BOTH solubility and thermal stability.",
        "**Water Solubility down Group 2 ($\\text{Be} \\to \\text{Ba}$)**: **Hydroxides & Fluorides INCREASE** ($\\text{Be(OH)}_2 < \\text{Mg(OH)}_2 < \\text{Ca(OH)}_2 < \\text{Sr(OH)}_2 < \\text{Ba(OH)}_2$; $\\text{BeF}_2$ is anomalously soluble due to huge $\\text{Be}^{2+}$ hydration!). **Sulfates & Carbonates DECREASE** ($\\text{BeSO}_4 > \\text{MgSO}_4 \\gg \\text{CaSO}_4 > \\text{SrSO}_4 > \\text{BaSO}_4$ insoluble!). **Thermal Stability down Group 2**: Carbonates, Sulfates, Nitrates, and Hydroxides **ALL INCREASE** down the group (smaller cation polarizes & weakens oxoanion!).",
        [
          "Basic strength of Group 2 hydroxides INCREASES down the group: $\\text{Be(OH)}_2$ (amphoteric!) $< \\text{Mg(OH)}_2 < \\text{Ca(OH)}_2 < \\text{Sr(OH)}_2 < \\text{Ba(OH)}_2$.",
          "Because $\\text{BeCO}_3$ is super unstable thermally, it must be stored in an atmosphere of **$\\text{CO}_2$**!",
          "Hydration tendency of chlorides decreases down the group: $\\text{MgCl}_2\\cdot 8\\text{H}_2\\text{O}, \\text{CaCl}_2\\cdot 6\\text{H}_2\\text{O}, \\text{SrCl}_2\\cdot 6\\text{H}_2\\text{O}, \\text{BaCl}_2\\cdot 2\\text{H}_2\\text{O}$."
        ],
        {
          formulas: [f("Sulfates Solubility", "\\text{BeSO}_4 > \\text{MgSO}_4 > \\text{CaSO}_4 > \\text{SrSO}_4 > \\text{BaSO}_4"), f("Carbonate Stability", "\\text{BeCO}_3 < \\text{MgCO}_3 < \\text{CaCO}_3 < \\text{SrCO}_3 < \\text{BaCO}_3")],
          trap: "Forgetting that **$\\text{BeF}_2$** is HIGHLY soluble in water (anomalous due to massive hydration of tiny $\\text{Be}^{2+}$), while $\\text{MgF}_2$ to $\\text{BaF}_2$ follow the usual upward trend!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Group 2", "PYQ"]
        }
      ),
      fc(
        "Beryllium Anomalies, $\\text{BeCl}_2$ Phases & Carbide Hydrolysis",
        "Group 2 Anomalies",
        "State the 3 structural phases of $\\text{BeCl}_2$ (solid, vapour, $>1200\\,\\text{K}$) and the exact gas released on hydrolyzing $\\text{Be}_2\\text{C}, \\text{Al}_4\\text{C}_3, \\text{CaC}_2,$ and $\\text{Mg}_2\\text{C}_3$.",
        "$\\text{BeCl}_2$ is **covalent**: (1) **Solid** = infinite polymeric chain, **$sp^3$ Be** with 3c-4e Cl bridges! (2) **Vapour ($< 1200\\,\\text{K}$)** = chloro-bridged dimer $\\text{Be}_2\\text{Cl}_4$, **$sp^2$ Be**! (3) **High-T Vapour ($> 1200\\,\\text{K}$)** = linear monomer $\\text{Cl-Be-Cl}$, **$sp$ Be**! Carbide hydrolysis: **$\\text{Be}_2\\text{C}$ & $\\text{Al}_4\\text{C}_3$** (methanides) $\\to$ **$\\text{CH}_4$**; **$\\text{CaC}_2$** (acetylide) $\\to$ **$\\text{C}_2\\text{H}_2$**; **$\\text{Mg}_2\\text{C}_3$** (allylide) $\\to$ **propyne ($\\text{CH}_3\\text{C}\\equiv\\text{CH}$)**!",
        [
          "$\\text{Be} \\leftrightarrow \\text{Al}$ diagonal similarities: both form covalent polymeric/dimeric chlorides ($\\text{BeCl}_2, \\text{Al}_2\\text{Cl}_6$), amphoteric oxides/hydroxides, are passivated by conc. $\\text{HNO}_3$, and give $\\text{CH}_4$ from carbides!",
          "Beryllium has maximum coordination number **4** ($[\\text{BeF}_4]^{2-}, [\\text{Be(OH)}_4]^{2-}$) due to absence of $2d$ orbitals, whereas Mg–Ba reach coordination number **6**.",
          "$\text{BeO}$ is essentially covalent, high-melting, and amphoteric (dissolves in both acids and $\\text{NaOH}$)."
        ],
        {
          formulas: [f("BeCl2 Hybridization", "\\text{Solid}: sp^3\\text{ (chain)},\\; \\text{Dimer}: sp^2,\\; >1200\\,\\text{K}: sp\\text{ (linear)}"), f("Carbides + H2O", "\\text{Be}_2\\text{C}/\\text{Al}_4\\text{C}_3\\to\\text{CH}_4,\\; \\text{CaC}_2\\to\\text{C}_2\\text{H}_2,\\; \\text{Mg}_2\\text{C}_3\\to\\text{CH}_3\\text{C}\\equiv\\text{CH}")],
          trap: "Saying solid $\\text{BeCl}_2$ is linear $sp$ — ONLY monomeric vapour above $1200\\,\\text{K}$ is linear $sp$; solid $\\text{BeCl}_2$ is a polymeric **$sp^3$** chain!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Beryllium", "High-Yield"]
        }
      ),
      fc(
        "Calcium Compounds: Quicklime, Slaked Lime & Plaster of Paris",
        "Calcium Compounds",
        "Summarize the interconversions of $\\text{CaO}, \\text{Ca(OH)}_2, \\text{CaCO}_3, \\text{CaOCl}_2$, and Plaster of Paris vs Dead Burnt Plaster.",
        "Quicklime ($\\text{CaO}$) $+ \\text{H}_2\\text{O} \\to$ Slaked lime ($\\text{Ca(OH)}_2$, exothermic 'slaking'; aqueous solution = **lime water**, suspension = **milk of lime**). Milk of lime $+ \\text{Cl}_2 \\to$ **bleaching powder** ($\\text{Ca(OCl)}_2 + \\text{CaCl}_2 + 2\\text{H}_2\\text{O}$). Gypsum ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$) heated to **$393\\,\\text{K}$ ($120^\\circ\\text{C}$)** $\\to$ **Plaster of Paris ($\\text{CaSO}_4\\cdot\\frac{1}{2}\\text{H}_2\\text{O}$)**; heated **above $393\\,\\text{K}$** $\\to$ anhydrous $\\text{CaSO}_4$ (**Dead Burnt Plaster** — loses setting property!).",
        [
          "Lime water + $\\text{CO}_2 \\to$ milky $\\text{CaCO}_3\\downarrow$; excess $\\text{CO}_2$ clears milkiness by forming soluble $\\text{Ca(HCO}_3)_2$!",
          "Plaster of Paris sets into hard gypsum in $5$–$15\\,\\text{min}$ with slight expansion (ideal for casts and surgical bandages).",
          "$\\text{CaO}$ is used to dry $\\text{NH}_3$ gas (basic oxide won't react with basic $\\text{NH}_3$!) and in purifying sugar."
        ],
        {
          formulas: [f("Gypsum Heating", "\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O} \\xrightarrow{393\\,\\text{K}} \\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O} \\xrightarrow{>393\\,\\text{K}} \\text{CaSO}_4\\;(\\text{dead burnt})")],
          trap: "Writing $\\text{CaSO}_4\\cdot\\text{H}_2\\text{O}$ for Plaster of Paris — it is the **hemihydrate** $\\text{CaSO}_4\\cdot\\frac{1}{2}\\text{H}_2\\text{O}$ (i.e. $2\\text{CaSO}_4\\cdot\\text{H}_2\\text{O}$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Calcium", "NCERT"]
        }
      ),
      fc(
        "Portland Cement: Composition, Phases & Role of Gypsum",
        "Calcium Compounds",
        "State the main oxide composition, the 3 principal clinker phases, quality ratios, and the exact role of adding Gypsum to Portland cement.",
        "Avg composition: **$\\text{CaO}$ ($50$–$60\\%$)**, **$\\text{SiO}_2$ ($20$–$25\\%$)**, $\\text{Al}_2\\text{O}_3$ ($5$–$10\\%$), $\\text{MgO}$ ($2$–$3\\%$), $\\text{Fe}_2\\text{O}_3$ ($1$–$2\\%$), $\\text{SO}_3$ ($1$–$2\\%$). Key clinker phases: **Tricalcium silicate $\\text{Ca}_3\\text{SiO}_5$ ($51\\%$, highest!)**, **Dicalcium silicate $\\text{Ca}_2\\text{SiO}_4$ ($26\\%$)**, **Tricalcium aluminate $\\text{Ca}_3\\text{Al}_2\\text{O}_6$ ($11\\%$)**. Adding **$2$–$3\\%$ Gypsum ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$)** **SLOWS DOWN** setting time so cement hardens properly!",
        [
          "Good-quality cement ratios (NCERT!): $\\frac{\\text{SiO}_2}{\\text{Al}_2\\text{O}_3} \\in [2.5,\\; 4.0]$ and $\\frac{\\text{CaO}}{\\text{SiO}_2 + \\text{Al}_2\\text{O}_3 + \\text{Fe}_2\\text{O}_3} \\approx 2$!",
          "Setting of cement is an EXOTHERMIC hydration and rearrangement of silicates/aluminates.",
          "Raw materials for cement manufacture: limestone ($\\text{CaCO}_3$) and clay (aluminosilicates)."
        ],
        {
          formulas: [f("Cement Quality Ratios", "\\frac{\\text{SiO}_2}{\\text{Al}_2\\text{O}_3} \\approx 2.5\\text{--}4,\\quad \\frac{\\text{CaO}}{\\text{SiO}_2+\\text{Al}_2\\text{O}_3+\\text{Fe}_2\\text{O}_3} \\approx 2")],
          trap: "Saying gypsum is added to cement to SPEED UP setting — gypsum **RETARDS (slows down)** flash setting of $\\text{Ca}_3\\text{Al}_2\\text{O}_6$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Cement", "PYQ"]
        }
      ),
      fc(
        "Biological Importance of $\\text{Na}^+, \\text{K}^+, \\text{Mg}^{2+}, \\text{Ca}^{2+}$",
        "Bio-Inorganic s-Block",
        "Distinguish the biological roles & cellular locations of $\\text{Na}^+, \\text{K}^+, \\text{Mg}^{2+},$ and $\\text{Ca}^{2+}$ (NCERT exact facts!).",
        "**$\\text{Na}^+$**: mainly **EXTRACELLULAR** (blood plasma, interstitial fluid; nerve impulse transmission, water/sugar/amino acid transport). **$\\text{K}^+$**: most abundant **INTRACELLULAR** cation (activates enzymes, oxidizes glucose to **ATP**, works with $\\text{Na}^+$ in nerve signals via Na-K pump!). **$\\text{Mg}^{2+}$**: central ion in **chlorophyll** (photosynthesis) and cofactor for ALL enzymes utilizing **ATP** in phosphate transfer! **$\\text{Ca}^{2+}$**: ~$99\\%$ in **bones & teeth**; regulates **blood clotting**, neuromuscular function, and heart rhythm (regulated by **calcitonin** & **parathyroid hormone**!).",
        [
          "Typical human ($70\\,\\text{kg}$) body content (NCERT): $\\text{Ca } 1200\\,\\text{g} > \\text{K } 170\\,\\text{g} > \\text{Na } 90\\,\\text{g} > \\text{Mg } 25\\,\\text{g}$ (vs $\\text{Fe } 5\\,\\text{g}, \\text{Cu } 0.06\\,\\text{g}$).",
          "In resting RBCs vs blood plasma: plasma has $[\\text{Na}^+] \\approx 143\\,\\text{mmol/L}, [\\text{K}^+] \\approx 5\\,\\text{mmol/L}$; inside RBCs $[\\text{Na}^+] \\approx 10\\,\\text{mmol/L}, [\\text{K}^+] \\approx 105\\,\\text{mmol/L}$!",
          "Na-K pump consumes more than **one-third of resting ATP** in humans."
        ],
        {
          formulas: [f("Location Split", "\\text{Extracellular}: \\text{Na}^+,\\;\\text{Ca}^{2+}\\quad|\\quad \\text{Intracellular}: \\text{K}^+,\\;\\text{Mg}^{2+}")],
          trap: "Swapping $\\text{Na}^+$ (extracellular) and $\\text{K}^+$ (intracellular), or forgetting that $\\text{Mg}^{2+}$ (not $\\text{Ca}^{2+}$) is required by ATP phosphate-transfer enzymes!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["NCERT", "Biological"]
        }
      )
    ],
    notes: [
      note(
        "Group 1: Trends, Oxides & Liquid Ammonia",
        [
          "Flame colors: Li crimson red, Na yellow, K violet, Rb red-violet, Cs blue; Density anomaly: **$\\text{Li} < \\text{K} < \\text{Na} < \\text{Rb} < \\text{Cs}$**.",
          "$\\text{Li}$ is the strongest aqueous reductant ($E^\\circ = -3.04\\,\\text{V}$, huge $\\Delta H_{\\text{hyd}}$), yet reacts slowest with water; hydrated mobility $\\text{Li}^+ < \\dots < \\text{Cs}^+$.",
          "Excess air: $\\text{Li} \\to \\text{Li}_2\\text{O} + \\text{Li}_3\\text{N}$; $\\text{Na} \\to \\text{Na}_2\\text{O}_2$ (diamagnetic); $\\text{K, Rb, Cs} \\to \\text{MO}_2$ (paramagnetic superoxides; hydrolysis gives $\\text{MOH} + \\text{H}_2\\text{O}_2 + \\text{O}_2$).",
          "Liquid $\\text{NH}_3$: dilute = deep blue, paramagnetic, conducting (ammoniated $e^-$); conc. ($>3\\,\\text{M}$) = bronze, diamagnetic. Group 2: $\\text{Ca, Sr, Ba}$ give blue-black; $\\text{Be, Mg}$ insoluble."
        ],
        {
          highYield: true,
          values: [v("Density Order", "Li < K < Na < Rb < Cs"), v("KO2 Magnetism", "Paramagnetic (1 unpaired e- in O2-)")],
          formulas: [f("Superoxide + H2O", "2\\text{KO}_2 + 2\\text{H}_2\\text{O} \\rightarrow 2\\text{KOH} + \\text{H}_2\\text{O}_2 + \\text{O}_2")]
        }
      ),
      note(
        "Anomalous Li, Solvay Process & Na Compounds",
        [
          "Lithium ($\\leftrightarrow \\text{Mg}$): $\\text{Li}_2\\text{CO}_3$ decomposes on heating; $\\text{LiNO}_3 \\xrightarrow{\\Delta} \\text{Li}_2\\text{O} + \\text{NO}_2 + \\text{O}_2$ (others give $\\text{MNO}_2 + \\text{O}_2$); $\\text{LiHCO}_3$ not solid; $\\text{LiCl}\\cdot 2\\text{H}_2\\text{O}$ deliquescent.",
          "Solvay process makes $\\text{Na}_2\\text{CO}_3$ (recycles $\\text{NH}_3$, sole byproduct $\\text{CaCl}_2$); **fails for $\\text{K}_2\\text{CO}_3$** because $\\text{KHCO}_3$ is too soluble to precipitate.",
          "Castner-Kellner cell makes $\\text{NaOH}$ using Hg cathode and C anode; $\\text{Na}_2\\text{CO}_3\\cdot 10\\text{H}_2\\text{O}$ heated above $373\\,\\text{K}$ gives soda ash."
        ],
        {
          highYield: true,
          values: [v("Solvay Failure for K2CO3", "KHCO3 is too soluble"), v("Castner-Kellner Cathode", "Mercury (Hg)")],
          formulas: [f("LiNO3 Heating", "4\\text{LiNO}_3 \\xrightarrow{\\Delta} 2\\text{Li}_2\\text{O} + 4\\text{NO}_2 + \\text{O}_2")]
        }
      ),
      note(
        "Group 2 Trends, Solubility & Beryllium Anomalies",
        [
          "Flame: Be/Mg NONE, Ca brick red, Sr crimson, Ba apple green; Density min at Ca; MP min at Mg.",
          "Down Group 2 solubility: **Hydroxides & Fluorides INCREASE** ($\\text{BeF}_2$ anomalously soluble!), **Sulfates & Carbonates DECREASE** ($\\text{BaSO}_4$ insoluble). Thermal stability of carbonates/sulfates/nitrates INCREASES down group.",
          "$\\text{BeCl}_2$ phases: solid polymeric chain ($sp^3$), vapour dimer ($sp^2$), $>1200\\,\\text{K}$ linear monomer ($sp$).",
          "Carbides $+ \\text{H}_2\\text{O}$: $\\text{Be}_2\\text{C}, \\text{Al}_4\\text{C}_3 \\to \\text{CH}_4$; $\\text{CaC}_2 \\to \\text{C}_2\\text{H}_2$; $\\text{Mg}_2\\text{C}_3 \\to \\text{CH}_3\\text{C}\\equiv\\text{CH}$."
        ],
        {
          highYield: true,
          values: [v("No Flame Color", "Be and Mg"), v("BeCl2 Solid / Dimer / >1200K", "sp3 / sp2 / sp")],
          formulas: [f("Sulfates Solubility", "\\text{BeSO}_4 > \\text{MgSO}_4 > \\text{CaSO}_4 > \\text{SrSO}_4 > \\text{BaSO}_4")]
        }
      ),
      note(
        "Calcium Compounds, Cement & Biological s-Block",
        [
          "Gypsum ($\\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$) $\\xrightarrow{393\\,\\text{K}}$ Plaster of Paris ($\\text{CaSO}_4\\cdot\\frac{1}{2}\\text{H}_2\\text{O}$) $\\xrightarrow{>393\\,\\text{K}}$ dead burnt plaster ($\\text{CaSO}_4$).",
          "Portland cement main phases: $\\text{Ca}_3\\text{SiO}_5$ ($51\\%$), $\\text{Ca}_2\\text{SiO}_4$ ($26\\%$), $\\text{Ca}_3\\text{Al}_2\\text{O}_6$ ($11\\%$); **$2$–$3\\%$ gypsum slows down setting**; $\\text{SiO}_2/\\text{Al}_2\\text{O}_3 \\in [2.5, 4]$.",
          "Bio roles: $\\text{Na}^+$ extracellular; $\\text{K}^+$ intracellular (ATP/enzymes); $\\text{Mg}^{2+}$ chlorophyll & ATP phosphate-transfer enzymes; $\\text{Ca}^{2+}$ bones/teeth/clotting (calcitonin & PTH)."
        ],
        {
          highYield: true,
          values: [v("Largest Cement Phase", "Ca3SiO5 (51%)"), v("Role of Gypsum", "Slows down cement setting")],
          formulas: [f("PoP Formula", "\\text{CaSO}_4\\cdot\\tfrac{1}{2}\\text{H}_2\\text{O}")]
        }
      )
    ],
    mindMap: [
      branch("Group 1 Alkali Metals", "Trends, oxides, NH3 & Solvay", [
        ["Trends & Oxides", "K < Na density; Li2O, Na2O2, KO2 (paramagnetic)", "", true],
        ["Liquid NH3", "Dilute blue paramagnetic -> Conc >3M bronze diamagnetic", "", true],
        ["Li & Solvay", "LiNO3 -> NO2; Solvay fails for K2CO3 (KHCO3 soluble)", "", true]
      ]),
      branch("Group 2 Alkaline Earth", "Flame, solubility & BeCl2", [
        ["Solubility & Stability", "OH-/F- up, SO4^2-/CO3^2- down; stability rises down group", "", true],
        ["Be Anomalies & Carbides", "BeCl2 solid sp3/dimer sp2/monomer sp; Be2C -> CH4", "", true]
      ]),
      branch("Ca, Cement & Bio", "PoP, gypsum & cellular ions", [
        ["PoP & Cement", "PoP at 393 K; Ca3SiO5 51%; gypsum slows setting", "", true],
        ["Biological Roles", "Na+ extra, K+ intra, Mg2+ chlorophyll/ATP, Ca2+ bones/clotting", "", true]
      ])
    ]
  },

  {
    slug: "environmental-chemistry",
    overview: "Tropospheric gaseous pollutants, greenhouse gases, acid rain (pH < 5.6), particulates, classical vs photochemical smog, polar stratospheric clouds & ozone hole, DO/BOD/eutrophication, drinking water ppm limits, pesticides, and green chemistry.",
    flashcards: [
      fc(
        "Atmospheric Regions & Tropospheric Gaseous Pollutants",
        "Atmospheric Pollution",
        "State the heights of Troposphere & Stratosphere and the specific toxic effects of $\\text{SO}_2, \\text{NO}_2,$ and $\\text{CO}$.",
        "**Troposphere**: $0$–$10\\,\\text{km}$ (turbulent, clouds, dust, water vapour). **Stratosphere**: $10$–$50\\,\\text{km}$ (contains ozone layer, $\\text{N}_2, \\text{O}_2, \\text{O}_3$). **$\\text{SO}_2$**: causes asthma/bronchitis, eye irritation, and **stiffness of flower buds** (falls off plants!). **$\\text{NO}_2$**: irritant red haze in traffic, damages leaves & slows photosynthesis. **$\\text{CO}$**: binds haemoglobin forming **carboxyhaemoglobin** ($\\sim 300\\times$ more stable than oxyhaemoglobin; fatal at $3$–$4\\%$ drop in $\\text{O}_2$ capacity!).",
        [
          "Oxidizing $\\text{SO}_2 \\to \\text{SO}_3$ in the troposphere is catalyzed by **particulate matter**, $\\text{O}_3$, and $\\text{H}_2\\text{O}_2$.",
          "Lightning ($1483\\,\\text{K}$) forms $\\text{NO}$ from air $\\text{N}_2 + \\text{O}_2$, which rapidly oxidizes to $\\text{NO}_2$.",
          "Hydrocarbons (from incomplete fuel combustion) are carcinogenic and age plants by shedding leaves/twigs."
        ],
        {
          formulas: [f("Atmospheric Layers", "\\text{Troposphere}: 0\\text{--}10\\,\\text{km},\\quad \\text{Stratosphere}: 10\\text{--}50\\,\\text{km}")],
          trap: "Confusing Troposphere ($0$–$10\\,\\text{km}$) with Stratosphere ($10$–$50\\,\\text{km}$ where ozone resides)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Atmosphere", "NCERT"]
        }
      ),
      fc(
        "Greenhouse Effect & Greenhouse Gases",
        "Global Warming",
        "List the 6 NCERT Greenhouse Gases and explain the mechanism of global warming.",
        "Sunlight heats Earth's surface, which re-emits longer-wavelength **Infrared (IR / heat) radiation**; Greenhouse gases absorb & trap outgoing IR radiation, warming the atmosphere. **6 Greenhouse Gases**: **$\\text{CO}_2$, $\\text{CH}_4$, $\\text{O}_3$, CFCs, $\\text{N}_2\\text{O}$, and $\\text{H}_2\\text{O}$ vapour**!",
        [
          "**$\\text{N}_2$, $\\text{O}_2$, and Ar are NOT greenhouse gases** (homonuclear/atomic $\\implies$ zero IR dipole absorption!).",
          "$\text{CO}_2$ ($\\sim 0.03\\%$ of atmosphere) is the primary anthropogenic contributor; $\\text{CH}_4$ comes from paddy fields, coal mines, rotting garbage, and cattle digestion.",
          "Without the natural greenhouse effect, Earth's average surface temperature would plunge to around $-18^\\circ\\text{C}$ instead of $+15^\\circ\\text{C}$."
        ],
        {
          formulas: [f("Greenhouse Gases", "\\text{CO}_2,\\; \\text{CH}_4,\\; \\text{O}_3,\\; \\text{CFCs},\\; \\text{N}_2\\text{O},\\; \\text{H}_2\\text{O}(g)")],
          trap: "Including $\\text{O}_2, \\text{N}_2, \\text{H}_2,$ or $\\text{SO}_2$ as greenhouse gases in NCERT JEE Main MCQs!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Greenhouse", "PYQ"]
        }
      ),
      fc(
        "Acid Rain & Taj Mahal Marble Corrosion",
        "Acid Rain",
        "State the exact pH of normal rainwater vs acid rain, the two acids responsible, and the marble-corrosion equation.",
        "Normal clean rainwater has **$\\text{pH} = 5.6$** (slightly acidic due to dissolved $\\text{CO}_2$ forming $\\text{H}_2\\text{CO}_3$). When rainwater **$\\text{pH} < 5.6$**, it is called **Acid Rain** — caused mainly by **$\\text{H}_2\\text{SO}_4$** (major) and **$\\text{HNO}_3$** formed by atmospheric oxidation of $\\text{SO}_2$ and $\\text{NO}_2$ (plus trace $\\text{HCl}$). Taj Mahal corrosion: $\\text{CaCO}_3 + \\text{H}_2\\text{SO}_4 \\to \\text{CaSO}_4 + \\text{H}_2\\text{O} + \\text{CO}_2$.",
        [
          "Ammonium salts ($\text{(NH}_4)_2\text{SO}_4$) form atmospheric haze/aerosols when $\\text{NH}_3$ neutralizes acid droplets.",
          "Acid rain corrodes iron/copper water pipes (leaching toxic heavy metals into drinking water!), washes away soil nutrients, and kills aquatic life.",
          "Remember the exact threshold **$5.6$** — NOT $7.0$!"
        ],
        {
          formulas: [f("Acid Rain Threshold", "\\text{pH} < 5.6\\;(\\text{Normal rain} = 5.6)"), f("Marble Corrosion", "\\text{CaCO}_3 + \\text{H}_2\\text{SO}_4 \\rightarrow \\text{CaSO}_4 + \\text{H}_2\\text{O} + \\text{CO}_2")],
          trap: "Saying normal rainwater has $\\text{pH} = 7.0$ or calling rain with $\\text{pH} = 6.0$ acid rain — normal rain is $5.6$, acid rain is strictly **$< 5.6$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Acid Rain", "High-Yield"]
        }
      ),
      fc(
        "Classical Smog vs Photochemical Smog",
        "Smog",
        "Compare Classical Smog and Photochemical Smog across climate, components, chemical nature, key irritants, and plant controls.",
        "**Classical (London) Smog**: cool humid climate; **smoke + fog + $\\text{SO}_2$**; chemically **REDUCING**! **Photochemical (Los Angeles) Smog**: warm, dry, sunny climate; sunlight acting on **unburnt hydrocarbons + $\\text{NO}_x$** produces **$\\text{O}_3$, PAN (peroxyacetyl nitrate), acrolein ($\\text{CH}_2\\text{=CH-CHO}$), and formaldehyde ($\\text{HCHO}$)**; chemically **OXIDIZING**!",
        [
          "Key photochemical reactions: $\\text{NO}_2 \\xrightarrow{h\\nu} \\text{NO} + \\text{O}$; $\\text{O} + \\text{O}_2 \\rightleftharpoons \\text{O}_3$; $\\text{O}_3$ + hydrocarbons $\\to \\text{HCHO}$, acrolein, and **PAN ($\\text{CH}_3\\text{COOONO}_2$)** (all severe eye irritants & crack rubber!).",
          "Control of photochemical smog: **catalytic converters** in cars (block $\\text{NO}$ and unburnt HC) AND planting **Pinus, Juniparus, Quercus, Pyrus, and Vitis** (which metabolize $\\text{NO}_2$!).",
          "Remember: Classical = **Reducing** ($\\text{SO}_2$); Photochemical = **Oxidizing** ($\\text{O}_3, \\text{NO}_2, \\text{PAN}$)!"
        ],
        {
          formulas: [f("PAN Formula", "\\text{CH}_3\\text{C(=O)OONO}_2\\;(\\text{Peroxyacetyl Nitrate})")],
          trap: "Swapping the chemical nature of the two smogs — Classical smog is **REDUCING**, while Photochemical smog is **OXIDIZING**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Smog", "High-Yield"]
        }
      ),
      fc(
        "Stratospheric Ozone Depletion & Polar Ozone Hole",
        "Stratospheric Pollution",
        "Write the CFC catalytic ozone destruction cycle and explain the seasonal Polar Stratospheric Cloud (PSC) mechanism over Antarctica.",
        "UV photolysis of CFCs (Freons, e.g. $\\text{CF}_2\\text{Cl}_2$): $\\text{CF}_2\\text{Cl}_2 \\xrightarrow{h\\nu} \\text{Cl}^\\bullet + \\text{CF}_2\\text{Cl}^\\bullet$; then catalytic cycle: $\\text{Cl}^\\bullet + \\text{O}_3 \\to \\text{ClO}^\\bullet + \\text{O}_2$ and $\\text{ClO}^\\bullet + \\text{O} \\to \\text{Cl}^\\bullet + \\text{O}_2$ (1 $\\text{Cl}^\\bullet$ destroys $10^5\\,\\text{O}_3$!). **Antarctic Ozone Hole**: in **summer**, $\\text{NO}_2$ & $\\text{CH}_4$ trap $\\text{ClO}^\\bullet/\\text{Cl}^\\bullet$ as chlorine sinks **$\\text{ClONO}_2$** and **$\\text{HCl}$**. In **winter**, Polar Stratospheric Clouds (PSCs) hydrolyze $\\text{ClONO}_2 + \\text{H}_2\\text{O} \\to \\text{HOCl}$ and $\\text{ClONO}_2 + \\text{HCl} \\to \\text{Cl}_2$. In **spring**, sunlight splits $\\text{HOCl}$ and $\\text{Cl}_2$ into huge bursts of **$\\text{Cl}^\\bullet$** radicals!",
        [
          "Summer chlorine sinks (memorize exact pair!): **$\\text{ClONO}_2$** (chlorine nitrate, from $\\text{ClO}^\\bullet + \\text{NO}_2$) and **$\\text{HCl}$** (from $\\text{Cl}^\\bullet + \\text{CH}_4$)!",
          "Winter PSC products: **$\\text{HOCl}$** and **$\\text{Cl}_2$**; Spring UV breaks $\\text{HOCl} \\xrightarrow{h\\nu} \\text{OH}^\\bullet + \\text{Cl}^\\bullet$ and $\\text{Cl}_2 \\xrightarrow{h\\nu} 2\\text{Cl}^\\bullet$!",
          "Ozone depletion lets harmful UV-B reach Earth, causing skin cancer, cataracts, sunburn, and phytoplankton death."
        ],
        {
          formulas: [f("Catalytic Cycle", "\\text{Cl}^\\bullet + \\text{O}_3 \\rightarrow \\text{ClO}^\\bullet + \\text{O}_2,\\quad \\text{ClO}^\\bullet + \\text{O} \\rightarrow \\text{Cl}^\\bullet + \\text{O}_2"), f("PSC Winter Reactions", "\\text{ClONO}_2 + \\text{HCl} \\rightarrow \\text{Cl}_2 + \\text{HNO}_3")],
          trap: "Thinking the Antarctic ozone hole peaks in dark winter — PSCs build up $\\text{Cl}_2/\\text{HOCl}$ in winter, and the ozone hole opens when **SPRING sunlight** photolyzes them into $\\text{Cl}^\\bullet$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ozone Hole", "PYQ"]
        }
      ),
      fc(
        "Particulate Pollutants: Viable vs Non-Viable",
        "Atmospheric Pollution",
        "Distinguish viable vs non-viable particulates (smoke, dust, mist, fumes) and state the lung-penetration size cutoff.",
        "**Viable particulates**: minute living organisms (bacteria, fungi, moulds, algae — cause allergies/plant diseases). **Non-viable particulates**: (1) **Smoke** (solid/liquid from combustion, e.g. cigarette/fossil fuel), (2) **Dust** (fine solid $> 1\\,\\mu\\text{m}$ from crushing/grinding: fly ash, cement, sawdust), (3) **Mist** (liquid droplets from sprays/condensation, e.g. $\\text{H}_2\\text{SO}_4$ mist, herbicide spray), (4) **Fumes** (condensation of vapours during sublimation/distillation/boiling of metals/organic solvents!).",
        [
          "Health size cutoff: particles **$> 5\\,\\mu\\text{m}$** lodge in the nasal passage; particles **$\\approx 1.0\\,\\mu\\text{m}$** enter deep into the lungs!",
          "Lead (from leaded petrol) was a major toxic particulate interfering with **red blood cell (RBC) development and maturation**.",
          "Remember the exact distinction: **Mist** = sprayed/condensed liquid droplets; **Fumes** = condensed vapours from boiling/sublimation!"
        ],
        {
          formulas: [f("Lung Entry Size", "\\text{Nasal trap}: > 5\\,\\mu\\text{m},\\quad \\text{Deep lungs}: \\approx 1\\,\\mu\\text{m}")],
          trap: "Confusing Dust (crushed solid $> 1\\,\\mu\\text{m}$), Mist (liquid spray droplets), and Fumes (condensed vapours) in NCERT match-the-following questions!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Particulates", "NCERT"]
        }
      ),
      fc(
        "Water Pollution: DO, BOD & Eutrophication",
        "Water Pollution",
        "State exact NCERT thresholds for Dissolved Oxygen (DO) and Biochemical Oxygen Demand (BOD), and explain Eutrophication.",
        "**DO**: cold water holds up to **$10\\,\\text{ppm}$** DO (vs $200{,}000\\,\\text{ppm}$ in air!); if **$\\text{DO} < 6\\,\\text{ppm}$**, fish growth is inhibited! **BOD** (mg $\\text{O}_2$ consumed by bacteria per litre in 5 days at $20^\\circ\\text{C}$): **Clean water has $\\text{BOD} < 5\\,\\text{ppm}$**, while **highly polluted water has $\\text{BOD} \\ge 17\\,\\text{ppm}$**! **Eutrophication**: excess phosphate/nitrate fertilizers cause explosive algal bloom $\\to$ decaying algae consume DO $\\to$ kills fish and turns lake anaerobic!",
        [
          "Chemical water pollutants: **PCBs (Polychlorinated biphenyls)** used as cleansing solvents/detergents are **carcinogenic**; heavy metals ($\\text{Cd, Hg, Ni}$) damage kidneys, CNS, and liver.",
          "Pathogens (disease-causing microbes): *Escherichia coli* and *Streptococcus faecalis* from sewage cause gastrointestinal disease.",
          "Higher BOD ALWAYS means LOWER water quality (more biodegradable organic waste!)."
        ],
        {
          formulas: [f("NCERT Benchmarks", "\\text{Clean BOD} < 5\\,\\text{ppm},\\; \\text{Polluted BOD} \\ge 17\\,\\text{ppm},\\; \\text{Fish DO} \\ge 6\\,\\text{ppm}")],
          trap: "Thinking higher BOD means cleaner oxygen-rich water — high **DO** is good ($> 6\\,\\text{ppm}$), whereas high **BOD** ($\\ge 17\\,\\text{ppm}$) means heavy organic pollution!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Water Pollution", "High-Yield"]
        }
      ),
      fc(
        "International Drinking Water Standards (Exact Limits!)",
        "Water Standards",
        "Memorize the exact NCERT maximum prescribed limits in drinking water for $\\text{F}^-, \\text{Pb}, \\text{SO}_4^{2-}, \\text{NO}_3^-,$ and the 6 trace metals!",
        "**Fluoride ($\\text{F}^-$)**: up to **$1\\,\\text{ppm}$** prevents tooth decay (turns hydroxyapatite $[3\\text{Ca}_3(\\text{PO}_4)_2\\cdot\\text{Ca(OH)}_2]$ into harder fluorapatite $[3\\text{Ca}_3(\\text{PO}_4)_2\\cdot\\text{CaF}_2]$!); **$> 2\\,\\text{ppm}$** causes **brown mottling of teeth**; **$> 10\\,\\text{ppm}$** harms bones & teeth! **Lead ($\\text{Pb}$)**: max **$50\\,\\text{ppb}$** (kidney/liver/reproductive damage). **Sulfate ($\\text{SO}_4^{2-}$)**: **$> 500\\,\\text{ppm}$** causes **laxative effect**. **Nitrate ($\\text{NO}_3^-$)**: max **$50\\,\\text{ppm}$** (excess causes **methemoglobinemia / blue baby syndrome**!).",
        [
          "Exact NCERT metal limits (**ppm** — frequently asked in JEE Main!): **Zn = $5.0$**, **Cu = $3.0$**, **Fe = $0.2$**, **Al = $0.2$**, **Mn = $0.05$**, **Cd = $0.005$**!",
          "Memory ordering of the 6 metals (highest to lowest): **Zn ($5$) $>$ Cu ($3$) $>$ Fe = Al ($0.2$) $>$ Mn ($0.05$) $>$ Cd ($0.005$)**!",
          "Notice Lead is **$50\\,\\text{ppb}$** ($= 0.05\\,\\text{ppm}$), while Nitrate is **$50\\,\\text{ppm}$** ($1000\\times$ larger unit — watch ppb vs ppm!)!"
        ],
        {
          formulas: [f("Anion Limits", "\\text{F}^-: 1\\text{--}2\\,\\text{ppm},\\; \\text{NO}_3^-: 50\\,\\text{ppm},\\; \\text{SO}_4^{2-}: 500\\,\\text{ppm},\\; \\text{Pb}: 50\\,\\text{ppb}")],
          trap: "Mixing up **$\\text{Pb}$ ($50\\,\\text{ppb}$)** with **$\\text{NO}_3^-$ ($50\\,\\text{ppm}$)**, or mixing up **Mn ($0.05\\,\\text{ppm}$)** with **Fe/Al ($0.2\\,\\text{ppm}$)**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Water Standards", "PYQ"]
        }
      ),
      fc(
        "Soil Pollution: Pesticides, Herbicides & Biomagnification",
        "Soil Pollution",
        "Classify soil pesticides/herbicides and contrast chlorinated hydrocarbons with organophosphates/carbamates.",
        "1) **Organochlorine pesticides** (**DDT, Aldrin, Dieldrin, BHC**): water-insoluble, **NON-biodegradable**, persistent — accumulate up food chains (**biomagnification**, $10\\times$ per trophic level!), causing nervous & metabolic disorders. 2) **Organophosphates & Carbamates**: biodegradable (less persistent), yet severe **nerve toxins** (harmful to agricultural workers). 3) **Herbicides**: sodium chlorate ($\\text{NaClO}_3$) and sodium arsenite ($\\text{Na}_3\\text{AsO}_3$) — decompose in months yet are toxic to mammals and cause birth defects!",
        [
          "Before WWII, natural **nicotine** (from tobacco stems) was used as a pest-control agent.",
          "Because DDT and Aldrin are lipophilic (fat-soluble) and water-insoluble, they accumulate in fatty tissues of fish, birds, and humans.",
          "Industrial non-biodegradable solid wastes include thermal power **fly ash**, **blast furnace slag**, and **gypsum** (used in cement/steel industries)."
        ],
        {
          formulas: [f("Classic Herbicides", "\\text{NaClO}_3\\;(\\text{Sodium chlorate}),\\quad \\text{Na}_3\\text{AsO}_3\\;(\\text{Sodium arsenite})")],
          trap: "Calling $\\text{NaClO}_3$ and $\\text{Na}_3\\text{AsO}_3$ insecticides instead of **herbicides**, or calling DDT biodegradable!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Soil Pollution", "NCERT"]
        }
      ),
      fc(
        "Green Chemistry in Day-to-Day Life (4 NCERT Examples)",
        "Green Chemistry",
        "List all 4 exact NCERT examples of Green Chemistry replacing hazardous industrial/everyday chemicals.",
        "1) **Dry cleaning of clothes**: **liquefied $\\text{CO}_2$** + suitable detergent replaces carcinogenic **tetrachloroethene ($\\text{Cl}_2\\text{C=CCl}_2$)** (which contaminates groundwater!). 2) **Bleaching of paper**: **$\\text{H}_2\\text{O}_2$** + suitable catalyst replaces toxic **$\\text{Cl}_2$ gas** (and $\\text{H}_2\\text{O}_2$ also bleaches clothes in laundry with less water!). 3) **Synthesis of Ethanal ($\\text{CH}_3\\text{CHO}$)**: 1-step Wacker oxidation of ethene in **aqueous medium** using ionic **Pd(II)/Cu(II)** catalyst gives **$90\\%$ yield**! 4) **Clearing turbid water**: **powder of tamarind seed kernels** replaces alum (which increases toxic $\\text{Al}^{3+}$ in treated water!).",
        [
          "Wacker green reaction: $\\text{CH}_2\\text{=CH}_2 + \\text{O}_2 \\xrightarrow{\\text{Pd(II)/Cu(II) in H}_2\\text{O}} \\text{CH}_3\\text{CHO}$ ($90\\%$ yield, water solvent!).",
          "Green chemistry aims to design chemical processes that maximize atom economy and eliminate hazardous waste at the source (rather than cleaning up afterward).",
          "Notice: **Tetrachloroethene** ($\\text{C}_2\\text{Cl}_4$) is a suspected carcinogen previously used in dry cleaning."
        ],
        {
          formulas: [f("Green Ethanal Synthesis", "\\text{CH}_2\\text{=CH}_2 + \\tfrac{1}{2}\\text{O}_2 \\xrightarrow{\\text{Pd(II)/Cu(II), H}_2\\text{O}} \\text{CH}_3\\text{CHO}\\;(90\\%)")],
          trap: "Forgetting that **liquefied $\\text{CO}_2$** (NOT $\\text{H}_2\\text{O}_2$) replaces tetrachloroethene in dry cleaning, while **$\\text{H}_2\\text{O}_2$** replaces $\\text{Cl}_2$ in paper/laundry bleaching!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Green Chemistry", "High-Yield"]
        }
      ),
      fc(
        "BOD vs COD & Sewage Treatment Basics",
        "Water Pollution",
        "Distinguish BOD from COD and explain why COD is always greater than or equal to BOD.",
        "**BOD (Biochemical Oxygen Demand)**: oxygen required by aerobic bacteria to oxidize **biodegradable** organic matter only (5 days, $20^\\circ\\text{C}$). **COD (Chemical Oxygen Demand)**: oxygen required by a strong chemical oxidant (acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$) to oxidize **BOTH biodegradable AND non-biodegradable** organic matter! Therefore, **$\\text{COD} \\ge \\text{BOD}$ ALWAYS**!",
        [
          "Calculation check: if $1\\,\\text{L}$ water sample consumes $x\\,\\text{mg}$ of $\\text{O}_2$, $\\text{BOD} = x\\,\\text{ppm}$ (since $1\\,\\text{mg/L} \\approx 1\\,\\text{ppm}$ for dilute water!).",
          "For $\\text{K}_2\\text{Cr}_2\\text{O}_7$ COD titration: $\\text{Eq}(\\text{O}_2) = \\text{Eq}(\\text{K}_2\\text{Cr}_2\\text{O}_7)$ with $E(\\text{O}_2) = 8\\,\\text{g/eq}$!",
          "Thermal pollution (hot industrial cooling water) lowers DO because gas solubility in water DECREASES as temperature rises."
        ],
        {
          formulas: [f("COD vs BOD", "\\text{COD} \\ge \\text{BOD},\\quad 1\\,\\text{ppm} \\approx 1\\,\\text{mg O}_2 / \\text{L}")],
          trap: "Assuming $\\text{BOD} > \\text{COD}$ — chemical oxidation oxidizes everything bacteria can plus non-biodegradable organics, so $\\text{COD} \\ge \\text{BOD}$ always!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Water Pollution", "Concept"]
        }
      )
    ],
    notes: [
      note(
        "Atmospheric Pollution, Acid Rain & Smog",
        [
          "Troposphere ($0$–$10\\,\\text{km}$); Stratosphere ($10$–$50\\,\\text{km}$, $\\text{O}_3$). $\\text{SO}_2$ causes flower-bud stiffness; $\\text{CO}$ forms carboxyhaemoglobin ($300\\times$ stability).",
          "6 Greenhouse gases: **$\\text{CO}_2, \\text{CH}_4, \\text{O}_3, \\text{CFCs}, \\text{N}_2\\text{O}, \\text{H}_2\\text{O}(g)$** ($\\text{N}_2, \\text{O}_2$ are NOT greenhouse gases!).",
          "Normal rain $\\text{pH} = 5.6$ ($\\text{H}_2\\text{CO}_3$); Acid rain **$\\text{pH} < 5.6$** ($\\text{H}_2\\text{SO}_4 + \\text{HNO}_3$); Taj Mahal $\\text{CaCO}_3 + \\text{H}_2\\text{SO}_4 \\to \\text{CaSO}_4 + \\text{H}_2\\text{O} + \\text{CO}_2$.",
          "Classical smog: cool/humid, smoke + fog + $\\text{SO}_2$, **REDUCING**. Photochemical smog: warm/dry/sunny, HC + $\\text{NO}_x$ + $h\\nu \\to \\text{O}_3$, **PAN**, acrolein, $\\text{HCHO}$, **OXIDIZING** (controlled by catalytic converters & *Pinus, Juniparus, Quercus, Pyrus, Vitis*)."
        ],
        {
          highYield: true,
          values: [v("Acid Rain pH", "< 5.6 (normal rain = 5.6)"), v("Classical vs Photochemical", "Reducing vs Oxidizing")],
          formulas: [f("PAN", "\\text{CH}_3\\text{C(=O)OONO}_2")]
        }
      ),
      note(
        "Ozone Hole & Water Pollution / Standards",
        [
          "Antarctic ozone hole: summer sinks **$\\text{ClONO}_2$** & **$\\text{HCl}$** $\\xrightarrow{\\text{winter PSCs}}$ **$\\text{HOCl}$ & $\\text{Cl}_2$** $\\xrightarrow{\\text{spring }h\\nu}$ catalytic **$\\text{Cl}^\\bullet$** destroying $\\text{O}_3$!",
          "Water metrics: max cold DO $\\approx 10\\,\\text{ppm}$ ($< 6\\,\\text{ppm}$ hurts fish); clean **$\\text{BOD} < 5\\,\\text{ppm}$**, polluted **$\\ge 17\\,\\text{ppm}$**; $\\text{COD} \\ge \\text{BOD}$; Eutrophication depletes DO via algal blooms.",
          "Drinking water limits: $\\text{F}^-$ ($1\\,\\text{ppm}$ safe, $>2$ mottling, $>10$ toxic); $\\text{Pb}$ ($50\\,\\text{ppb}$); $\\text{NO}_3^-$ ($50\\,\\text{ppm}$, else **blue baby syndrome**); $\\text{SO}_4^{2-}$ ($500\\,\\text{ppm}$, else laxative).",
          "Trace metal limits (ppm): **Zn $5.0$, Cu $3.0$, Fe $0.2$, Al $0.2$, Mn $0.05$, Cd $0.005$**."
        ],
        {
          highYield: true,
          values: [v("Clean / Polluted BOD", "< 5 ppm / >= 17 ppm"), v("Pb vs NO3- Limit", "50 ppb vs 50 ppm")],
          formulas: [f("Ozone Catalysis", "\\text{Cl}^\\bullet + \\text{O}_3 \\rightarrow \\text{ClO}^\\bullet + \\text{O}_2")]
        }
      ),
      note(
        "Soil Pollution & Green Chemistry",
        [
          "Pesticides: organochlorines (DDT, Aldrin, Dieldrin — non-biodegradable, biomagnify); organophosphates/carbamates (less persistent, nerve toxins); herbicides ($\\text{NaClO}_3, \\text{Na}_3\\text{AsO}_3$ — toxic to mammals).",
          "4 NCERT Green Chemistry swaps: (1) Dry cleaning: **liquefied $\\text{CO}_2$** replaces $\\text{Cl}_2\\text{C=CCl}_2$; (2) Paper bleaching: **$\\text{H}_2\\text{O}_2$** replaces $\\text{Cl}_2$; (3) Ethanal: ethene $+ \\text{O}_2$ in water with **Pd(II)/Cu(II)** ($90\\%$ yield); (4) Turbid water: **tamarind seed kernel powder** replaces alum."
        ],
        {
          highYield: true,
          values: [v("Dry Cleaning Swap", "Liquefied CO2 replaces Cl2C=CCl2"), v("Paper Bleaching Swap", "H2O2 replaces Cl2")],
          formulas: [f("Green Ethanal", "\\text{CH}_2\\text{=CH}_2 + \\tfrac{1}{2}\\text{O}_2 \\xrightarrow{\\text{Pd(II)/Cu(II), H}_2\\text{O}} \\text{CH}_3\\text{CHO}")]
        }
      )
    ],
    mindMap: [
      branch("Air & Stratosphere", "Greenhouse, acid rain, smog & ozone hole", [
        ["Greenhouse & Acid Rain", "6 GH gases; acid rain pH < 5.6 (H2SO4/HNO3)", "\\text{pH} < 5.6", true],
        ["Smogs", "Classical (SO2, reducing) vs Photochemical (O3/PAN, oxidizing)", "", true],
        ["Ozone Hole", "Summer ClONO2/HCl -> Winter PSC Cl2/HOCl -> Spring Cl*", "\\text{Cl}^\\bullet + \\text{O}_3 \\rightarrow \\text{ClO}^\\bullet + \\text{O}_2", true]
      ]),
      branch("Water Standards & Pollution", "DO, BOD & exact ppm/ppb limits", [
        ["DO & BOD", "DO >= 6 ppm; Clean BOD < 5, Polluted >= 17 ppm", "\\text{COD} \\ge \\text{BOD}", true],
        ["Drinking Limits", "F- 1-2 ppm, Pb 50 ppb, NO3- 50 ppm, SO4^2- 500 ppm; Zn 5 > Cu 3 > Fe/Al 0.2 > Mn 0.05 > Cd 0.005", "", true]
      ]),
      branch("Soil & Green Chemistry", "Pesticides & 4 NCERT green swaps", [
        ["Soil Pollutants", "DDT/Aldrin biomagnify; NaClO3/Na3AsO3 herbicides", "", false],
        ["4 Green Swaps", "Liq CO2 (dry clean), H2O2 (bleach), Pd/Cu (ethanal), tamarind (alum)", "", true]
      ])
    ]
  }
];

export default PACK;