import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "coordination-compounds",
    overview: "Werner's theory, ligands & denticity, IUPAC naming, structural & stereoisomerism (cis/trans, fac/mer, optical), VBT & inner/outer orbital complexes, CFT (octahedral/tetrahedral, CFSE, spectrochemical series), Jahn-Teller, synergic metal carbonyls, and applications.",
    flashcards: [
      fc(
        "Werner's Theory: Primary vs Secondary Valency",
        "Werner's Theory",
        "Contrast Primary and Secondary valencies in Werner's theory and predict $\\text{AgCl}$ precipitates for $\\text{CoCl}_3\\cdot x\\text{NH}_3$.",
        "**Primary valency**: ionizable, corresponds to **oxidation state**, satisfied by negative ions, non-directional. **Secondary valency**: non-ionizable, corresponds to **Coordination Number (CN)**, satisfied by ligands (neutral or negative), **directional** (fixes geometry!). $\\text{CoCl}_3\\cdot 6\\text{NH}_3 \\to [\\text{Co(NH}_3)_6]\\text{Cl}_3$ ($3\\,\\text{AgCl}$, $4$ ions); $5\\text{NH}_3 \\to [\\text{Co(NH}_3)_5\\text{Cl}]\\text{Cl}_2$ ($2\\,\\text{AgCl}$, $3$ ions); $4\\text{NH}_3 \\to [\\text{Co(NH}_3)_4\\text{Cl}_2]\\text{Cl}$ ($1\\,\\text{AgCl}$, $2$ ions); $3\\text{NH}_3 \\to [\\text{Co(NH}_3)_3\\text{Cl}_3]$ ($0\\,\\text{AgCl}$, non-electrolyte!).",
        [
          "Total ions in solution directly determine molar conductivity and van 't Hoff factor $i$.",
          "Double salts (Mohr's salt, potash alum, carnallite) dissociate completely into simple ions in water; Coordination compounds retain their complex ion identity!",
          "Coordination number equals total **donor atoms** attached to the central metal (NOT number of ligands if polydentate!)."
        ],
        {
          formulas: [f("AgCl Count", "\\text{AgCl ppt} = \\text{Counter-ion }\\text{Cl}^-\\text{ outside }[\\;]")],
          trap: "Counting ligands instead of donor atoms for CN — $[\\text{Co(en)}_3]^{3+}$ has $3$ bidentate ligands, so its Coordination Number is **$6$**, NOT $3$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Werner", "Core"]
        }
      ),
      fc(
        "Ligands: Denticity, Ambidentate & Flexidentate",
        "Ligands",
        "Classify key NCERT ligands by denticity, define ambidentate & flexidentate ligands, and explain the Chelate Effect.",
        "**Bidentate**: en (ethylenediamine), $\\text{C}_2\\text{O}_4^{2-}$ (oxalate), $\\text{gly}^-$ (glycinate, unsymmetrical!), dmg (dimethylglyoximate). **Hexadentate**: $\\text{EDTA}^{4-}$ ($2\\,\\text{N} + 4\\,\\text{O}$ donors!). **Ambidentate** (2 different donor atoms, coordinates through ONE at a time): $\\text{NO}_2^-/\\text{ONO}^-$, $\\text{CN}^-/\\text{NC}^-$, $\\text{SCN}^-/\\text{NCS}^-$. **Flexidentate**: variable denticity (e.g. $\\text{SO}_4^{2-}, \\text{CO}_3^{2-}, \\text{EDTA}^{4-}$). **Chelate effect**: polydentate rings boost complex stability due to **favorable entropy increase ($\\Delta S > 0$)** (releasing more monodentate $\\text{H}_2\\text{O}$ molecules!).",
        [
          "5- and 6-membered chelate rings are the most stable; $[\\text{Co(en)}_3]^{3+}$ is far more stable than $[\\text{Co(NH}_3)_6]^{3+}$.",
          "Homoleptic complex: only ONE type of ligand ($[\\text{Co(NH}_3)_6]^{3+}$); Heteroleptic: $> 1$ type ($[\\text{Co(NH}_3)_4\\text{Cl}_2]^+$).",
          "Denticity of $\\text{EDTA}^{4-}$ in $[\\text{Ca(EDTA)}]^{2-}$ is $6$ (forms $5$ five-membered chelate rings!)."
        ],
        {
          formulas: [f("EDTA4- Donors", "\\text{EDTA}^{4-} = \\text{Hexadentate}\\;(2\\,\\text{N} + 4\\,\\text{O})")],
          trap: "Saying chelate stability comes mainly from stronger bond enthalpy — the primary driving force of the chelate effect is **ENTROPY ($\\Delta S > 0$)**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ligands", "NCERT"]
        }
      ),
      fc(
        "IUPAC Nomenclature Rules for Complexes",
        "IUPAC Naming",
        "State the exact IUPAC naming order, anionic metal suffixes, and when to use *bis/tris/tetrakis*.",
        "1) Cation named BEFORE anion. 2) Inside coordination sphere: **ligands in ALPHABETICAL order** (ignoring di/tri/bis prefixes!), then central metal + Roman-numeral oxidation state. 3) If the complex ion is **ANIONIC**, metal ends in **-ate** (Fe $\\to$ ferrate, Cu $\\to$ cuprate, Ag $\\to$ argentate, Au $\\to$ aurate, Pb $\\to$ plumbate, Sn $\\to$ stannate!). 4) Use **bis, tris, tetrakis** when the ligand name already contains a numerical prefix (e.g. *ethane-1,2-diamine* $\\to$ *tris(ethane-1,2-diamine)*!).",
        [
          "Key ligand IUPAC names: $\\text{H}_2\\text{O}$ = *aqua*, $\\text{NH}_3$ = *ammine* (double 'm'!), $\\text{CO}$ = *carbonyl*, $\\text{NO}$ = *nitrosyl*, $\\text{Cl}^-$ = *chlorido*, $\\text{CN}^-$ = *cyanido*, $\\text{OH}^-$ = *hydroxido*.",
          "Bridging ligands take the prefix **$\\mu$-** (e.g. $\\mu$-hydroxido).",
          "Example: $\\text{K}_3[\\text{Fe(CN)}_6]$ = Potassium hexacyanidoferrate(III); $[\\text{Pt(NH}_3)_2\\text{Cl(NO}_2)]$ = Diamminechloridonitrito-N-platinum(II)."
        ],
        {
          formulas: [f("Order", "\\text{Ligands (alphabetical)} + \\text{Metal(OS)} + \\text{-ate (if anionic)}")],
          trap: "Alphabetizing *diammine* under 'd' instead of 'a' (*ammine*), or forgetting *-ate* on anionic complexes like $[\\text{Fe(CN)}_6]^{4-}$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["IUPAC", "NCERT"]
        }
      ),
      fc(
        "Structural Isomerism in Coordination Compounds",
        "Isomerism",
        "Distinguish all 4 types of structural isomerism (Ionization, Hydrate/Solvate, Linkage, Coordination) with classic NCERT examples.",
        "1) **Ionization**: different counter-ions exchanged with ligands ($[\\text{Co(NH}_3)_5\\text{SO}_4]\\text{Br}$ gives $\\text{AgBr}$ ppt vs $[\\text{Co(NH}_3)_5\\text{Br}]\\text{SO}_4$ gives $\\text{BaSO}_4$ ppt!). 2) **Solvate / Hydrate**: different $\\text{H}_2\\text{O}$ inside vs outside sphere ($[\\text{Cr(H}_2\\text{O)}_6]\\text{Cl}_3$ violet vs $[\\text{Cr(H}_2\\text{O)}_5\\text{Cl}]\\text{Cl}_2\\cdot\\text{H}_2\\text{O}$ grey-green!). 3) **Linkage**: ambidentate ligand binds via different atoms ($[\\text{Co(NH}_3)_5(\\text{NO}_2)]\\text{Cl}_2$ yellow vs $[\\text{Co(NH}_3)_5(\\text{ONO})]\\text{Cl}_2$ red!). 4) **Coordination**: ligand exchange between cationic & anionic complex spheres ($[\\text{Co(NH}_3)_6][\\text{Cr(CN)}_6]$ vs $[\\text{Cr(NH}_3)_6][\\text{Co(CN)}_6]$!).",
        [
          "Linkage isomerism ALWAYS requires an **ambidentate** ligand ($\\text{NO}_2^-, \\text{SCN}^-, \\text{CN}^-$).",
          "Coordination isomerism requires BOTH cation and anion to be complex coordination spheres.",
          "Ionization isomers are easily distinguished by precipitation tests ($\\text{AgNO}_3, \\text{BaCl}_2$)."
        ],
        {
          formulas: [f("4 Structural Types", "\\text{Ionization},\\; \\text{Solvate},\\; \\text{Linkage},\\; \\text{Coordination}")],
          trap: "Confusing Hydrate (solvate) isomerism with Ionization isomerism — hydrate isomerism specifically involves **solvent ($\\text{H}_2\\text{O}$)** moving in/out of the coordination sphere!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Isomerism", "NCERT"]
        }
      ),
      fc(
        "Stereoisomerism: Square Planar, Tetrahedral & Octahedral",
        "Stereoisomerism",
        "State exact GI and OI counts for CN 4 ($\\text{Ma}_2\\text{b}_2$, $\\text{Mabcd}$) and CN 6 ($\\text{Ma}_4\\text{b}_2, \\text{Ma}_3\\text{b}_3, \\text{M(AA)}_2\\text{a}_2, \\text{M(AA)}_3$).",
        "**Tetrahedral**: NEVER shows GI (all 4 positions adjacent!); shows **Optical Isomerism (OI)** ONLY if all 4 ligands differ ($\\text{Mabcd}$) or unsymmetrical bidentate $\\text{M(AB)}_2$! **Square Planar**: $\\text{Ma}_2\\text{b}_2$ $\\to$ **2 GI** (cis/trans, e.g. cisplatin); $\\text{Mabcd}$ $\\to$ **3 GI**; NEVER shows OI (molecular plane is a POS!). **Octahedral**: $\\text{Ma}_4\\text{b}_2$ $\\to$ **2 GI** (cis/trans, both optically INACTIVE!); $\\text{Ma}_3\\text{b}_3$ $\\to$ **2 GI** (**fac & mer**, both optically INACTIVE!); **$[\\text{M(AA)}_2\\text{a}_2]$** ($[\\text{Co(en)}_2\\text{Cl}_2]^+$): **cis is OPTICALLY ACTIVE ($d, l$ pair)**, **trans is OPTICALLY INACTIVE** (total 3 stereoisomers!); **$[\\text{M(AA)}_3]$** ($[\\text{Co(en)}_3]^{3+}$): **0 GI, 2 OI ($d, l$)**!",
        [
          "Total stereoisomers of **$[\\text{Mabcdef}]$** (6 different monodentate ligands): **$15$ GI pairs $\\times 2 = 30$ optically active stereoisomers**!",
          "Watch **$[\\text{M(AB)}_3]$** (e.g. $[\\text{Cr(gly)}_3]$): $2$ GI (fac/mer), and BOTH fac and mer are optically active $\\implies$ **4 total stereoisomers**!",
          "Cisplatin (**cis-$[\\text{Pt(NH}_3)_2\\text{Cl}_2]$**) is an anticancer drug (trans-isomer is biologically inactive!)."
        ],
        {
          formulas: [f("Co(en)2Cl2+ Isomers", "\\text{cis}: d, l\\;(\\text{active}) + \\text{trans}\\;(\\text{inactive}) = 3\\text{ total}")],
          trap: "Calling trans-$[\\text{Co(en)}_2\\text{Cl}_2]^+$ optically active — the trans isomer has a plane of symmetry (optically INACTIVE!), whereas the **cis** isomer is chiral!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Stereoisomerism", "High-Yield"]
        }
      ),
      fc(
        "Valence Bond Theory (VBT): Inner vs Outer Orbital & Ni(II) Triad",
        "Valence Bond Theory",
        "Distinguish inner-orbital ($d^2 sp^3$) vs outer-orbital ($sp^3 d^2$) complexes and memorize the famous $\\text{Ni}^{2+}$ ($d^8$) triad.",
        "Strong-field ligands pair up $3d$ electrons $\\implies$ **inner-orbital ($d^2 sp^3$, low-spin)** (e.g. $[\\text{Co(NH}_3)_6]^{3+}, [\\text{Fe(CN)}_6]^{4-}$ diamagnetic!). Weak-field ligands leave $3d$ unpaired $\\implies$ **outer-orbital ($sp^3 d^2$, high-spin)** (e.g. $[\\text{CoF}_6]^{3-}, [\\text{FeF}_6]^{3-}$ paramagnetic!). **Famous $\\text{Ni}$ triad**: **$[\\text{Ni(CN)}_4]^{2-}$** ($\\text{Ni}^{2+} d^8$, SFL) = **$dsp^2$ square planar, diamagnetic ($0$ unpaired)**; **$[\\text{NiCl}_4]^{2-}$** ($\\text{Ni}^{2+} d^8$, WFL) = **$sp^3$ tetrahedral, paramagnetic ($2$ unpaired)**; **$[\\text{Ni(CO)}_4]$** ($\\text{Ni}^0 d^{10}$, SFL pushes $4s^2 \\to 3d^{10}$!) = **$sp^3$ tetrahedral, diamagnetic ($0$ unpaired)**!",
        [
          "Watch **$[\\text{Fe(CN)}_6]^{3-}$** ($d^5$, SFL, $d^2 sp^3$, **$1$ unpaired $e^-$**, $\\mu = 1.73\\,\\text{BM}$) vs **$[\\text{Fe(CN)}_6]^{4-}$** ($d^6$, SFL, $d^2 sp^3$, **$0$ unpaired $e^-$**, diamagnetic)!",
          "Watch **$[\\text{Co(H}_2\\text{O)}_6]^{3+}$** and **$[\\text{Co(ox)}_3]^{3-}$**: $\\text{Co}^{3+}$ ($d^6$) has high charge, so even $\\text{H}_2\\text{O}$ and $\\text{C}_2\\text{O}_4^{2-}$ act as **STRONG-field** ligands $\\implies$ **diamagnetic $d^2 sp^3$** (ONLY $\\text{F}^-$ keeps $\\text{Co}^{3+}$ high-spin in $[\\text{CoF}_6]^{3-}$!)!",
          "For $d^1, d^2, d^3$ octahedral complexes (e.g. $\\text{Cr}^{3+} d^3$), TWO $3d$ orbitals are ALREADY empty, so they are ALWAYS inner-orbital $d^2 sp^3$ regardless of ligand strength!"
        ],
        {
          formulas: [f("Nickel Triad", "[\\text{Ni(CN)}_4]^{2-}: dsp^2\\,(0),\\; [\\text{NiCl}_4]^{2-}: sp^3\\,(2),\\; [\\text{Ni(CO)}_4]: sp^3\\,(0)")],
          trap: "Predicting $[\\text{Ni(CO)}_4]$ as square planar $dsp^2$ because $\\text{CO}$ is a strong-field ligand — $\\text{Ni}^0$ becomes $3d^{10}$ (no empty $3d$ orbital!), so it MUST be **$sp^3$ tetrahedral**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["VBT", "High-Yield"]
        }
      ),
      fc(
        "Crystal Field Theory (CFT): Octahedral vs Tetrahedral Splitting",
        "Crystal Field Theory",
        "Compare orbital splitting patterns, energy levels, $\\Delta_t / \\Delta_o$ relation, and CFSE formula for Octahedral vs Tetrahedral fields.",
        "**Octahedral**: $e_g$ ($d_{x^2-y^2}, d_{z^2}$, axial) rises to **$+0.6\\,\\Delta_o$** ($+\\frac{3}{5}\\Delta_o$); $t_{2g}$ ($d_{xy}, d_{yz}, d_{xz}$) drops to **$-0.4\\,\\Delta_o$** ($-\\frac{2}{5}\\Delta_o$). **Tetrahedral** (INVERTED!): $t_2$ rises to **$+0.4\\,\\Delta_t$**; $e$ drops to **$-0.6\\,\\Delta_t$**. Exact link: **$\\Delta_t = \\frac{4}{9}\\Delta_o$**! Because $\\Delta_t < P$ always, **tetrahedral complexes are ALMOST ALWAYS HIGH-SPIN**! Octahedral CFSE $= (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o + n_p P$.",
        [
          "High-spin vs Low-spin decision in octahedral $d^4, d^5, d^6, d^7$: if **$\\Delta_o < P$** (WFL) $\\implies$ **High-spin** ($t_{2g}^3 e_g^1$ for $d^4$); if **$\\Delta_o > P$** (SFL) $\\implies$ **Low-spin** ($t_{2g}^4 e_g^0$ for $d^4$)!",
          "For $4d$ and $5d$ transition metals (e.g. $\\text{Pt}^{2+}, \\text{Pd}^{2+}, \\text{Rh}^{3+}$), $\\Delta_o$ is $30$–$50\\%$ larger than $3d$, so they are **ALWAYS low-spin** (and $d^8$ $4d/5d$ are ALWAYS square planar $dsp^2$ even with $\\text{Cl}^-$!).",
          "Zero CFSE ($0\\,\\Delta_o$) occurs in high-spin **$d^0, d^5,$ and $d^{10}$** octahedral complexes."
        ],
        {
          formulas: [f("Splitting Ratio", "\\Delta_t = \\frac{4}{9}\\Delta_o"), f("Octahedral CFSE", "\\text{CFSE} = (-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o")],
          trap: "Using $+0.6$ for $t_2$ in a tetrahedral field — tetrahedral splitting is INVERTED ($t_2 = +0.4\\Delta_t$, $e = -0.6\\Delta_t$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["CFT", "High-Yield"]
        }
      ),
      fc(
        "Spectrochemical Series & Color of Complexes",
        "Crystal Field Theory",
        "Write the NCERT Spectrochemical Series and explain how $\\Delta_o$ determines the observed complementary color of a complex.",
        "**Spectrochemical Series** (increasing $\\Delta_o$): $\\text{I}^- < \\text{Br}^- < \\text{SCN}^- < \\text{Cl}^- < \\text{S}^{2-} < \\text{F}^- < \\text{OH}^- < \\text{C}_2\\text{O}_4^{2-} < \\mathbf{\\text{H}_2\\text{O}} < \\text{NCS}^- < \\text{edta}^{4-} < \\mathbf{\\text{NH}_3} < \\text{en} < \\text{CN}^- < \\text{CO}$! Stronger ligand $\\implies$ LARGER $\\Delta_o$ $\\implies$ absorbs **SHORTER wavelength** (higher energy, e.g. blue/violet) $\\implies$ transmits the **COMPLEMENTARY** color (e.g. yellow/orange)!",
        [
          "Ligands to the LEFT of $\\text{H}_2\\text{O}$ (halides, $\\text{OH}^-$) are generally Weak-Field ($\\pi$-donors); ligands from $\\text{NH}_3$ rightward ($\\text{en}, \\text{CN}^-, \\text{CO}$) are Strong-Field ($\\pi$-acceptors / strong $\\sigma$-donors)!",
          "NCERT color example: $[\\text{Ti(H}_2\\text{O)}_6]^{3+}$ ($d^1$) absorbs blue-green light ($\\sim 498\\,\\text{nm}$) and appears **PURPLE**; on heating off water to anhydrous $\\text{TiCl}_3$, crystal field vanishes and color disappears (same for anhydrous white $\\text{CuSO}_4$ vs blue hydrated $\\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}$!).",
          "Factors increasing $\\Delta_o$: (1) Stronger ligand, (2) Higher metal oxidation state ($\\text{Co}^{3+} > \\text{Co}^{2+}$), (3) Heavier series ($5d > 4d > 3d$)."
        ],
        {
          formulas: [f("Absorbed Wavelength", "\\Delta_o = \\frac{hc}{\\lambda_{\\text{abs}}}")],
          trap: "Assuming a complex absorbing violet light appears violet — it appears the **COMPLEMENTARY color** (yellow)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Spectrochemical", "PYQ"]
        }
      ),
      fc(
        "Metal Carbonyls & Synergic Bonding",
        "Organometallics",
        "Explain synergic bonding in metal carbonyls and state how $\\pi$-back-bonding affects **M–C** vs **C–O** bond lengths and IR stretching frequency.",
        "1) $\\sigma$-bond: filled lone pair on C of $\\text{CO}$ donates to empty metal $d$-orbital ($\\text{OC} \\to \\text{M}$). 2) $\\pi$-back-bond: filled metal $d$-orbital donates back into empty **antibonding $\\pi^*$** orbital of $\\text{CO}$ ($\\text{M} \\to \\text{CO}$)! **Effect**: strengthens & SHORTENS **M–C** bond, while **WEAKENING & LENGTHENING the C–O bond** (lowering IR stretching frequency $\\nu_{\\text{CO}}$)!",
        [
          "HIGHEST-FREQUENCY JEE TREND: More NEGATIVE charge on the metal $\\implies$ MORE electron-rich metal $\\implies$ STRONGER $\\pi$-back-bonding $\\implies$ **LONGER C–O bond & LOWER $\\nu_{\\text{CO}}$**! Isoelectronic series C–O bond strength: **$[\\text{Mn(CO)}_6]^+ > [\\text{Cr(CO)}_6] > [\\text{V(CO)}_6]^-$** (and **$[\\text{Ni(CO)}_4] > [\\text{Co(CO)}_4]^- > [\\text{Fe(CO)}_4]^{2-}$**)! ",
          "Structures of classic carbonyls: $[\\text{Ni(CO)}_4]$ tetrahedral; $[\\text{Fe(CO)}_5]$ TBP; $[\\text{Cr(CO)}_6]$ octahedral; $[\\text{Mn}_2(\\text{CO})_{10}]$ has **1 Mn–Mn bond** & $0$ bridging CO; $[\\text{Co}_2(\\text{CO})_8]$ has **1 Co–Co bond + 2 bridging CO**!",
          "EAN Rule (18-electron rule): $\\text{EAN} = Z - OS + 2\\times CN$ (equals $36$ for $\\text{Ni(CO)}_4, \\text{Fe(CO)}_5, \\text{Cr(CO)}_6$!)."
        ],
        {
          formulas: [f("C-O Strength Order", "[\\text{Mn(CO)}_6]^+ > [\\text{Cr(CO)}_6] > [\\text{V(CO)}_6]^-"), f("EAN Rule", "\\text{EAN} = Z - OS + 2(CN)")],
          trap: "Saying higher negative charge on the metal shortens the C–O bond — back-donation goes into **antibonding $\\pi^*_{\\text{CO}}$**, so it **LENGTHENS and WEAKENS C–O** while shortening M–C!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Carbonyls", "High-Yield"]
        }
      ),
      fc(
        "Jahn-Teller Distortion & Stability Constants",
        "Advanced CFT",
        "When does Jahn-Teller distortion occur in octahedral complexes, and how are stepwise ($K_i$) and overall ($\\beta_n$) stability constants related?",
        "Jahn-Teller theorem: any electronically **asymmetrically filled** $e_g$ (strongest!) or $t_{2g}$ (weak) octahedral complex distorts (usually elongating the 2 axial bonds) to lower energy — **STRONGEST in $d^9$ ($\\text{Cu}^{2+}$), high-spin $d^4$ ($\\text{Cr}^{2+}, \\text{Mn}^{3+}$), and low-spin $d^7$ ($\\text{Co}^{2+}$)**! Overall stability constant: **$\\beta_n = K_1 \\times K_2 \\times \\dots \\times K_n$** (and instability constant $= 1/\\beta_n$).",
        [
          "In $[\\text{Cu(H}_2\\text{O)}_6]^{2+}$ ($d^9$): 4 equatorial Cu–O bonds are shorter and 2 axial Cu–O bonds are longer!",
          "Symmetrically filled configurations ($d^0, d^3, \\text{HS }d^5, \\text{LS }d^6, d^8, d^{10}$) show **ZERO** Jahn-Teller distortion.",
          "Usually $K_1 > K_2 > K_3 > K_4$ due to statistical factors and steric hindrance."
        ],
        {
          formulas: [f("Overall Stability", "\\beta_n = K_1 K_2 \\cdots K_n,\\quad \\log\\beta_n = \\sum \\log K_i")],
          trap: "Adding stepwise constants ($K_1 + K_2 + \\dots$) instead of MULTIPLYING them ($K_1 \\cdot K_2 \\cdots K_n$) to get $\\beta_n$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["CFT", "Stability"]
        }
      ),
      fc(
        "Applications of Coordination Compounds (NCERT Exact List)",
        "Applications",
        "Match all 6 NCERT coordination-compound applications to their exact metal complexes.",
        "1) **Hardness of water** ($\\text{Ca}^{2+}, \\text{Mg}^{2+}$ titration): **$\\text{Na}_2\\text{EDTA}$**. 2) **Biological complexes**: **Chlorophyll** ($\\mathbf{\\text{Mg}^{2+}}$), **Haemoglobin** ($\\mathbf{\\text{Fe}^{2+}}$), **Vitamin $\\text{B}_{12}$ / cyanocobalamin** ($\\mathbf{\\text{Co}^{3+}}$), **Carboxypeptidase A / Carbonic anhydrase** ($\\mathbf{\\text{Zn}^{2+}}$). 3) **Analytical ppt**: $\\text{Ni}^{2+} + \\text{dmg}$ $\\to$ **rosy-red $[\\text{Ni(dmg)}_2]$** (square planar!). 4) **Hydrogenation catalyst**: **Wilkinson's catalyst $[( \\text{Ph}_3\\text{P})_3\\text{RhCl}]$**! 5) **Cancer therapy**: **cis-platin**; **Lead poisoning**: **Ca-EDTA**; **Excess Cu/Fe**: **D-penicillamine / desferrioxamine B**. 6) **Gold/Silver extraction**: $[\\text{Au(CN)}_2]^-, [\\text{Ag(CN)}_2]^-$!",
        [
          "Watch **Vitamin $\\text{B}_{12}$**: central metal is **Cobalt (Co)** (NOT Fe or Mg!).",
          "Watch **Wilkinson's catalyst**: contains **Rhodium ($\text{Rh}$)** in $+1$ state ($4d^8$, square planar), selectively hydrogenates alkenes!",
          "Brown ring complex for $\\text{NO}_3^-$ test: **$[\\text{Fe(H}_2\\text{O)}_5\\text{NO}]^{2+}$** (Fe is in **$+1$** oxidation state with $\\text{NO}^+$, $3$ unpaired $e^-$, $\\mu = 3.87\\,\\text{BM}$!)."
        ],
        {
          formulas: [f("Wilkinson's Catalyst", "[(\\text{Ph}_3\\text{P})_3\\text{RhCl}]"), f("Brown Ring", "[\\text{Fe(H}_2\\text{O)}_5\\text{NO}]^{2+}\\;(\\text{Fe}=+1)")],
          trap: "Giving Fe oxidation state $+2$ or $+3$ in the brown ring complex $[\\text{Fe(H}_2\\text{O)}_5\\text{NO}]^{2+}$ — EPR/magnetic data show Fe is **$+1$** with $\\text{NO}^+$ ($3$ unpaired electrons!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Applications", "NCERT"]
        }
      )
    ],
    notes: [
      note(
        "Werner's Theory, Ligands & Isomerism",
        [
          "Primary valency = oxidation state (ionizable); Secondary valency = CN (non-ionizable, directional; count donor atoms!).",
          "Key ligands: $\\text{EDTA}^{4-}$ (hexadentate: $2\\text{N}+4\\text{O}$); ambidentate ($\\text{NO}_2^-, \\text{CN}^-, \\text{SCN}^-$); chelate effect is **entropy-driven** ($\\Delta S > 0$).",
          "Structural isomers: Ionization, Hydrate/Solvate, Linkage (ambidentate), Coordination (two complex spheres).",
          "Stereoisomers: Tetrahedral (no GI; OI for $\\text{Mabcd}$); Square planar (no OI; 2 GI for $\\text{Ma}_2\\text{b}_2$, 3 GI for $\\text{Mabcd}$); Octahedral: $\\text{Ma}_3\\text{b}_3$ (fac/mer, inactive), $[\\text{M(AA)}_2\\text{a}_2]$ (cis active $d,l$ + trans inactive = 3), $[\\text{M(AA)}_3]$ (active $d,l$)."
        ],
        {
          highYield: true,
          values: [v("Co(en)2Cl2+ Stereoisomers", "3 (cis d,l + trans inactive)"), v("Chelate Effect Driver", "Positive Delta S")],
          formulas: [f("Cisplatin", "\\text{cis-}[\\text{Pt(NH}_3)_2\\text{Cl}_2]")]
        }
      ),
      note(
        "VBT, CFT & Spectrochemical Series",
        [
          "Nickel triad: $[\\text{Ni(CN)}_4]^{2-}$ ($dsp^2$, dia), $[\\text{NiCl}_4]^{2-}$ ($sp^3$, para $2\\,e^-$), $[\\text{Ni(CO)}_4]$ ($sp^3$, dia). $\\text{Co}^{3+}$ is low-spin even with $\\text{H}_2\\text{O}$/$\text{ox}^{2-}$ (only $[\\text{CoF}_6]^{3-}$ is high-spin!).",
          "CFT: Octahedral $t_{2g}(-0.4\\Delta_o), e_g(+0.6\\Delta_o)$; Tetrahedral inverted $e(-0.6\\Delta_t), t_2(+0.4\\Delta_t)$; **$\\Delta_t = \\frac{4}{9}\\Delta_o$** (always high-spin!).",
          "Spectrochemical series: $\\text{I}^- < \\text{Br}^- < \\text{SCN}^- < \\text{Cl}^- < \\text{F}^- < \\text{OH}^- < \\text{C}_2\\text{O}_4^{2-} < \\text{H}_2\\text{O} < \\text{NH}_3 < \\text{en} < \\text{CN}^- < \\text{CO}$.",
          "Strong Jahn-Teller distortion in octahedral $d^9$ ($\\text{Cu}^{2+}$), HS $d^4$, and LS $d^7$."
        ],
        {
          highYield: true,
          values: [v("Delta_t vs Delta_o", "Delta_t = (4/9) Delta_o"), v("4d / 5d Complexes", "Always low-spin (d8 always dsp2)")],
          formulas: [f("Octahedral CFSE", "(-0.4\\,n_{t_{2g}} + 0.6\\,n_{e_g})\\Delta_o")]
        }
      ),
      note(
        "Metal Carbonyls & NCERT Applications",
        [
          "Synergic bonding ($\text{OC} \\to \\text{M}$ $\\sigma$ + $\\text{M} \\to \\pi^*_{\\text{CO}}$ back-bond): more negative metal charge $\\Rightarrow$ stronger back-bond $\\Rightarrow$ shorter M–C and **LONGER/WEAKER C–O** ($[\\text{Mn(CO)}_6]^+ > [\\text{Cr(CO)}_6] > [\\text{V(CO)}_6]^-$ in C–O strength!).",
          "Bio metals: Chlorophyll (Mg), Haemoglobin (Fe), Vitamin $\\text{B}_{12}$ (Co), Carboxypeptidase (Zn). Catalysts: Wilkinson's $[( \\text{Ph}_3\\text{P})_3\\text{RhCl}]$.",
          "Brown ring complex $[\\text{Fe(H}_2\\text{O)}_5\\text{NO}]^{2+}$ has Fe in **$+1$** state ($3$ unpaired $e^-$)."
        ],
        {
          highYield: true,
          values: [v("Vitamin B12 Metal", "Cobalt (Co)"), v("Brown Ring Fe OS", "+1 (3 unpaired e-)")],
          formulas: [f("EAN", "\\text{EAN} = Z - OS + 2(CN)")]
        }
      )
    ],
    mindMap: [
      branch("Werner, Ligands & Isomerism", "Valencies, EDTA & stereoisomers", [
        ["Werner & Ligands", "Primary=OS, Secondary=CN; EDTA hexadentate; chelate dS>0", "", true],
        ["Stereoisomerism", "Ma3b3 fac/mer; M(AA)2a2 cis active + trans inactive", "", true]
      ]),
      branch("VBT & CFT", "Hybridization, splitting & color", [
        ["Ni Triad & VBT", "Ni(CN)4^2- dsp2, NiCl4^2- sp3(2e-), Ni(CO)4 sp3(0e-)", "", true],
        ["CFT & Series", "Delta_t = (4/9) Delta_o; I- < ... < H2O < NH3 < CN- < CO", "\\Delta_t = \\frac{4}{9}\\Delta_o", true]
      ]),
      branch("Carbonyls & Applications", "Synergic bonding & bio-complexes", [
        ["Synergic Bonding", "M -> pi*(CO) weakens C-O; Mn(CO)6+ > Cr(CO)6 > V(CO)6-", "", true],
        ["Applications", "Wilkinson (Rh), B12 (Co), Chlorophyll (Mg), Brown ring Fe(+1)", "", true]
      ])
    ]
  },

  {
    slug: "p-block-elements-12",
    overview: "Group 15 (N2, NH3, NOx, HNO3, white/red/black P, PH3, PCl3/PCl5, P-oxoacids), Group 16 (O2, O3, S allotropes, SO2, Contact H2SO4, S-oxoacids), Group 17 (X2 bond energy, H-X, interhalogens, Cl2/bleaching, Cl-oxoacids), and Group 18 (XeF2/XeF4/XeF6 hydrolysis & shapes).",
    flashcards: [
      fc(
        "Group 15: Hydride Trends & Nitrogen Oxides",
        "Group 15",
        "State Group 15 hydride trends (BP, thermal stability, reducing power, basicity) and the structures/magnetism of $\\text{N}_2\\text{O}, \\text{NO}, \\text{N}_2\\text{O}_3, \\text{NO}_2, \\text{N}_2\\text{O}_4, \\text{N}_2\\text{O}_5$.",
        "Down $\\text{NH}_3 \\to \\text{BiH}_3$: thermal stability & basicity **DECREASE**; **reducing character INCREASES** ($\\text{BiH}_3$ strongest reductant!). BP: **$\\text{SbH}_3 > \\text{NH}_3 > \\text{AsH}_3 > \\text{PH}_3$**! Oxides: **$\\text{N}_2\\text{O}$ (+1)** & **$\\text{NO}$ (+2, odd-$e^-$ paramagnetic!)** are **NEUTRAL**; $\\text{N}_2\\text{O}_3$ (+3, blue solid, N–N bond), **$\\text{NO}_2$ (+4, brown paramagnetic gas, dimerizes to colorless diamagnetic $\\text{N}_2\\text{O}_4$!)**, $\\text{N}_2\\text{O}_5$ (+5, N–O–N bridge, NO N–N bond!) are **ACIDIC**!",
        [
          "Pure $\\text{N}_2$ lab prep: thermal decomposition of **barium azide** ($\\text{Ba(N}_3)_2 \\xrightarrow{\\Delta} \\text{Ba} + 3\\text{N}_2$) or $\\text{NaN}_3$!",
          "Nitrogen does NOT form pentahalides ($\\text{NCl}_5$) because it lacks $2d$ orbitals (max covalency $= 4$); $\\text{N}_2$ is inert due to huge $\\text{N}\\equiv\\text{N}$ bond enthalpy ($941.4\\,\\text{kJ/mol}$).",
          "In $\\text{HNO}_3$ (Ostwald process: $\\text{NH}_3 + \\text{O}_2 \\xrightarrow{\\text{Pt/Rh}, 500\\,\\text{K}} \\text{NO} \\to \\text{NO}_2 \\to \\text{HNO}_3$): **Cu + dil. $\\text{HNO}_3 \\to \\mathbf{\\text{NO}}$**; **Cu + conc. $\\text{HNO}_3 \\to \\mathbf{\\text{NO}_2}$**; **Zn + dil. $\\text{HNO}_3 \\to \\mathbf{\\text{N}_2\\text{O}}$**!"
        ],
        {
          formulas: [f("Cu & Zn + HNO3", "\\text{Cu + dil.}\\to\\text{NO},\\; \\text{Cu + conc.}\\to\\text{NO}_2,\\; \\text{Zn + dil.}\\to\\text{N}_2\\text{O}")],
          trap: "Writing $\\text{NO}$ for $\\text{Zn} + \\text{dil. HNO}_3$ — Zn is more electropositive than Cu, reducing dil. $\\text{HNO}_3$ further down to **$\\text{N}_2\\text{O}$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Group 15", "High-Yield"]
        }
      ),
      fc(
        "Allotropes of Phosphorus & Phosphorus Oxoacids",
        "Group 15",
        "Compare White, Red, and Black phosphorus, and state exact basicity, P–H, P–OH, and P=O counts of $\\text{H}_3\\text{PO}_2, \\text{H}_3\\text{PO}_3, \\text{H}_3\\text{PO}_4, \\text{H}_4\\text{P}_2\\text{O}_7$.",
        "**White P** ($\\text{P}_4$ discrete tetrahedra, $60^\\circ$ angle strain!): most reactive, waxy, poisonous, glows in dark (chemiluminescence), soluble in $\\text{CS}_2$, stored under water; reacts with hot $\\text{NaOH}$ giving $\\text{PH}_3 + \\text{NaH}_2\\text{PO}_2$! **Red P** (polymeric $\\text{P}_4$ chains): non-poisonous, insoluble in $\\text{CS}_2$, does NOT glow. **Black P**: most thermodynamically stable! **Oxoacids** (EVERY P-oxoacid has at least **1 P=O and 1 P–OH**!): **$\\text{H}_3\\text{PO}_2$** (hypophosphorous, $+1$): $1\\text{ P-OH}$ (**monobasic**), $2\\text{ P-H}$ (strongest reductant!); **$\\text{H}_3\\text{PO}_3$** (orthophosphorous, $+3$): $2\\text{ P-OH}$ (**dibasic**), $1\\text{ P-H}$ (disproportionates on heating $\\to \\text{H}_3\\text{PO}_4 + \\text{PH}_3$!); **$\\text{H}_3\\text{PO}_4$** ($+5$): $3\\text{ P-OH}$ (**tribasic**), $0\\text{ P-H}$!",
        [
          "Reductive strength of P-oxoacids is directly proportional to the number of **P–H bonds**: $\\text{H}_3\\text{PO}_2$ (reduces $\\text{AgNO}_3 \\to \\text{Ag}$!) $> \\text{H}_3\\text{PO}_3 > \\text{H}_3\\text{PO}_4$ (non-reducing)!",
          "Pyrophosphoric acid ($\\text{H}_4\\text{P}_2\\text{O}_7$): **$1$ P–O–P bond**, $4$ P–OH, $2$ P=O. Cyclotrimetaphosphoric acid ($\\text{HPO}_3$)$_3$: **$3$ P–O–P bonds** in a 6-membered ring.",
          "Remember $\\text{PH}_3$ (phosphine) is purified from spontaneously flammable $\\text{P}_2\\text{H}_4$ impurity by absorbing in $\\text{HI}$ to form $\\text{PH}_4\\text{I}$, then treating with $\\text{KOH}$!"
        ],
        {
          formulas: [f("White P + NaOH", "\\text{P}_4 + 3\\text{NaOH} + 3\\text{H}_2\\text{O} \\rightarrow \\text{PH}_3 + 3\\text{NaH}_2\\text{PO}_2"), f("H3PO3 Heating", "4\\text{H}_3\\text{PO}_3 \\xrightarrow{\\Delta} 3\\text{H}_3\\text{PO}_4 + \\text{PH}_3")],
          trap: "Calling $\\text{H}_3\\text{PO}_3$ tribasic or saying $\\text{H}_3\\text{PO}_4$ is a stronger reducing agent than $\\text{H}_3\\text{PO}_2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Phosphorus", "PYQ"]
        }
      ),
      fc(
        "Group 16: Ozone ($\\text{O}_3$), Sulfur Allotropes & $\\text{SO}_2$",
        "Group 16",
        "Summarize Ozone's structure & quantitative estimation, Rhombic vs Monoclinic sulfur ($369\\,\\text{K}$), and $\\text{SO}_2$ bleaching.",
        "**Ozone ($\\text{O}_3$)**: bent $117^\\circ$, both O–O equal ($128\\,\\text{pm}$, $BO = 1.5$), diamagnetic, thermodynamically unstable ($\\Delta G < 0$ for $\\text{O}_3 \\to \\text{O}_2$!); estimated quantitatively by reacting with buffered $\\text{KI}$ ($\\text{pH } 9.2$) to liberate $\\text{I}_2$, titrated with $\\text{Na}_2\\text{S}_2\\text{O}_3$; causes **tailing of mercury**! **Sulfur**: **$\\alpha$-Rhombic** (stable **$< 369\\,\\text{K}$**) $\\xleftrightarrow{369\\,\\text{K}}$ **$\\beta$-Monoclinic** (stable **$> 369\\,\\text{K}$**); both have crown-shaped **$\\text{S}_8$** rings; **$\\text{S}_2$** vapour at $1000\\,\\text{K}$ is **PARAMAGNETIC** (like $\\text{O}_2$)! **$\\text{SO}_2$**: bleaches by **REDUCTION** (temporary — color returns on air oxidation!), unlike $\\text{Cl}_2$ (permanent oxidation!).",
        [
          "Group 16 hydrides ($\\text{H}_2\\text{O} \\to \\text{H}_2\\text{Te}$): thermal stability DECREASES; **acidic character & reducing character INCREASE** ($\\text{H}_2\\text{Te}$ strongest acid & reductant!).",
          "$\text{SF}_6$ is exceptionally inert (sterically shielded by 6 F atoms, does NOT hydrolyze in water!), whereas $\\text{SF}_4$ (see-saw) hydrolyzes violently!",
          "Contact process for $\\text{H}_2\\text{SO}_4$: $2\\text{SO}_2 + \\text{O}_2 \\xrightarrow{\\text{V}_2\\text{O}_5,\\; 720\\,\\text{K},\\; 2\\,\\text{bar}} 2\\text{SO}_3$ (absorbed in $\\text{H}_2\\text{SO}_4$ to form oleum $\\text{H}_2\\text{S}_2\\text{O}_7$, then diluted!)."
        ],
        {
          formulas: [f("Sulfur Transition", "\\alpha\\text{-Rhombic}\\;(<369\\,\\text{K}) \\xleftrightarrow{369\\,\\text{K}} \\beta\\text{-Monoclinic}\\;(>369\\,\\text{K})")],
          trap: "Saying $\\text{S}_2$ vapour is diamagnetic (like $\\text{O}_2$, $\\text{S}_2$ has 2 unpaired $e^-$ in $\\pi^*$ and is **PARAMAGNETIC**!) or calling $\\text{SO}_2$ bleaching permanent!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Group 16", "NCERT"]
        }
      ),
      fc(
        "Oxoacids of Sulfur: Peroxo & S–S / S–O–S Linkages",
        "Group 16",
        "Identify the exact central linkage (S–O–O–S, S–O–S, or S–S) in $\\text{H}_2\\text{SO}_5$, $\\text{H}_2\\text{S}_2\\text{O}_8$, $\\text{H}_2\\text{S}_2\\text{O}_7$, $\\text{H}_2\\text{S}_2\\text{O}_6$, and $\\text{H}_2\\text{S}_2\\text{O}_3$.",
        "1) **Peroxo ($-\\text{O}-\\text{O}-$)** acids (S $= +6$): **Caro's acid ($\\text{H}_2\\text{SO}_5$)** and **Marshall's acid ($\\text{H}_2\\text{S}_2\\text{O}_8$, has S–O–O–S bridge!)**. 2) **S–O–S bridge**: **Oleum / Pyrosulfuric acid ($\\text{H}_2\\text{S}_2\\text{O}_7$, S $= +6$)**. 3) **Direct S–S bond**: **Dithionic acid ($\\text{H}_2\\text{S}_2\\text{O}_6$, S $= +5$)**, **Thiosulfuric acid ($\\text{H}_2\\text{S}_2\\text{O}_3$, S $= +6, -2$)**, and **Tetrathionic acid ($\\text{H}_2\\text{S}_4\\text{O}_6$, 3 S–S bonds!)**!",
        [
          "Quick structural rule for $\\text{H}_2\\text{S}_2\\text{O}_x$: $x = 6$ $\\to$ **S–S**; $x = 7$ $\\to$ **S–O–S**; $x = 8$ $\\to$ **S–O–O–S**!",
          "Hydrolysis of Marshall's acid ($\text{H}_2\text{S}_2\text{O}_8$) yields $\\text{H}_2\\text{SO}_5 + \\text{H}_2\\text{SO}_4$, and further hydrolysis yields $\\text{H}_2\\text{O}_2 + 2\\text{H}_2\\text{SO}_4$!",
          "Conc. $\\text{H}_2\\text{SO}_4$ acts as a powerful dehydrating agent (charring cane sugar $\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} \\to 12\\text{C} + 11\\text{H}_2\\text{O}$!) and oxidizing agent."
        ],
        {
          formulas: [f("H2S2Ox Bridge Rule", "\\text{O}_6:\\;\\text{S-S},\\quad \\text{O}_7:\\;\\text{S-O-S},\\quad \\text{O}_8:\\;\\text{S-O-O-S}")],
          trap: "Putting an S–S bond in $\\text{H}_2\\text{S}_2\\text{O}_7$ (oleum has an **S–O–S** bridge!) or putting an S–O–S bridge in $\\text{H}_2\\text{S}_2\\text{O}_8$ (Marshall's has an **S–O–O–S** peroxo bridge!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Oxoacids", "High-Yield"]
        }
      ),
      fc(
        "Group 17: Halogen Bond Energy Anomaly & Oxidizing Power",
        "Group 17",
        "Give the exact $\\text{X}_2$ bond dissociation enthalpy order, oxidizing power order, and $\\text{HX}$ acidity order.",
        "**Bond dissociation enthalpy**: **$\\text{Cl}_2 > \\text{Br}_2 > \\mathbf{\\text{F}_2} > \\text{I}_2$** ($\\text{F}_2$ is anomalously weak due to intense lone-pair–lone-pair repulsion between tiny F atoms!). **Oxidizing power**: **$\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$** ($\\text{F}_2$ wins despite lower EGE than $\\text{Cl}_2$ because of its low $\\text{F-F}$ bond enthalpy + massive $\\text{F}^-$ hydration enthalpy!). **HX acidity & reducing power**: **$\\text{HF} < \\text{HCl} < \\text{HBr} < \\text{HI}$** (weakest H–I bond breaks easiest!).",
        [
          "Halogen water reactions: $\\text{F}_2$ oxidizes water vigorously to **$\\text{O}_2$** ($2\\text{F}_2 + 2\\text{H}_2\\text{O} \\to 4\\text{HF} + \\text{O}_2$); $\\text{Cl}_2, \\text{Br}_2$ disproportionate to $\\text{HX} + \\text{HOX}$; **$\\text{I}_2$ reaction with water is non-spontaneous** (in fact $\\text{I}^-$ is oxidized by $\\text{O}_2$ in acid!).",
          "Halogen colors: $\\text{F}_2$ pale yellow, $\\text{Cl}_2$ greenish-yellow, $\\text{Br}_2$ reddish-brown liquid, $\\text{I}_2$ violet solid.",
          "$\\text{Cl}_2$ + **cold dil. NaOH** $\\to \\text{NaCl} + \\mathbf{\\text{NaOCl}}$; $\\text{Cl}_2$ + **hot conc. NaOH** $\\to 5\\text{NaCl} + \\mathbf{\\text{NaClO}_3}$!"
        ],
        {
          formulas: [f("X-X Bond Enthalpy", "\\text{Cl}_2 > \\text{Br}_2 > \\text{F}_2 > \\text{I}_2"), f("HX Acidity", "\\text{HF} < \\text{HCl} < \\text{HBr} < \\text{HI}")],
          trap: "Putting $\\text{F}_2$ first in bond dissociation enthalpy — $\\text{F}_2$ ($158.8\\,\\text{kJ/mol}$) sits **BELOW both $\\text{Cl}_2$ ($242.6$) and $\\text{Br}_2$ ($192.8$)**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Halogens", "High-Yield"]
        }
      ),
      fc(
        "Chlorine Oxoacids & Interhalogen Compounds",
        "Group 17",
        "Rank $\\text{HOCl}, \\text{HClO}_2, \\text{HClO}_3, \\text{HClO}_4$ in acidity, thermal stability, and oxidizing power, and state interhalogen shapes & reactivity.",
        "**Acidity & Thermal Stability**: **$\\text{HOCl} < \\text{HClO}_2 < \\text{HClO}_3 < \\text{HClO}_4$** (more terminal $=\\text{O}$ atoms stabilize the conjugate base anion by resonance!). **Oxidizing Power** (OPPOSITE!): **$\\text{HOCl} > \\text{HClO}_2 > \\text{HClO}_3 > \\text{HClO}_4$**! Fluorine forms ONLY **ONE** oxoacid: **$\\text{HOF}$** (fluoric(I) acid)! **Interhalogens ($\\text{XX}'_n$, $X$ = larger less EN)**: ALWAYS **MORE reactive** than parent halogens (EXCEPT $\\text{F}_2$!) because the $\\text{X-X}'$ bond is weaker than $\\text{X-X}$! Shapes: $\\text{XX}'_3$ (**bent T-shape**, $\\text{ClF}_3$); $\\text{XX}'_5$ (**square pyramidal**, $\\text{BrF}_5$); $\\text{IF}_7$ (**pentagonal bipyramidal**).",
        [
          "Interhalogen hydrolysis rule: $\\text{XX}'_n + \\text{H}_2\\text{O} \\to \\text{HX}'$ (smaller halogen becomes halide!) + **oxoacid of larger halogen $X$** in the SAME oxidation state (e.g. $\\text{ICl} + \\text{H}_2\\text{O} \\to \\text{HCl} + \\text{HOI}$; $\\text{BrF}_5 + 3\\text{H}_2\\text{O} \\to 5\\text{HF} + \\text{HBrO}_3$)!",
          "$\text{Cl}_2$ + **excess $\\text{NH}_3$** $\\to \\mathbf{\\text{N}_2} + \\text{NH}_4\\text{Cl}$; **excess $\\text{Cl}_2$** + $\\text{NH}_3 \\to$ explosive **$\\mathbf{\\text{NCl}_3}$** + $\\text{HCl}$!",
          "Deacon's process for $\\text{Cl}_2$: $4\\text{HCl} + \\text{O}_2 \\xrightarrow{\\text{CuCl}_2,\\; 723\\,\\text{K}} 2\\text{Cl}_2 + 2\\text{H}_2\\text{O}$."
        ],
        {
          formulas: [f("Cl Oxoacid Acidity", "\\text{HOCl} < \\text{HClO}_2 < \\text{HClO}_3 < \\text{HClO}_4"), f("Interhalogen Reactivity", "\\text{F}_2 > \\text{XX}'_n > \\text{Cl}_2, \\text{Br}_2, \\text{I}_2")],
          trap: "Saying $\\text{HClO}_4$ is the strongest oxidizing agent among chlorine oxoacids — $\\text{HClO}_4$ is the strongest ACID and most thermally stable, while **$\\text{HOCl}$** is the strongest OXIDANT!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Halogens", "PYQ"]
        }
      ),
      fc(
        "Group 18: Noble Gases & Xenon Fluorides/Oxides",
        "Group 18",
        "Write the exact structures, preparations, and hydrolysis products of $\\text{XeF}_2, \\text{XeF}_4,$ and $\\text{XeF}_6$ (complete & partial!).",
        "Prep ($\\text{Xe} + \\text{F}_2$): $2:1$ ($673\\,\\text{K}$) $\\to \\text{XeF}_2$ (linear, $sp^3 d$, 3 lp); $1:5$ ($873\\,\\text{K}, 7\\,\\text{bar}$) $\\to \\text{XeF}_4$ (square planar, $sp^3 d^2$, 2 lp); $1:20$ ($573\\,\\text{K}, 60\\text{--}70\\,\\text{bar}$) $\\to \\text{XeF}_6$ (**distorted octahedral**, $sp^3 d^3$, 1 lp). **Hydrolysis**: 1) $2\\text{XeF}_2 + 2\\text{H}_2\\text{O} \\to 2\\text{Xe} + 4\\text{HF} + \\text{O}_2$ (redox!). 2) $6\\text{XeF}_4 + 12\\text{H}_2\\text{O} \\to 4\\text{Xe} + 2\\text{XeO}_3 + 24\\text{HF} + 3\\text{O}_2$ (disproportionation!). 3) **Complete $\\text{XeF}_6$**: $\\text{XeF}_6 + 3\\text{H}_2\\text{O} \\to \\mathbf{\\text{XeO}_3} + 6\\text{HF}$ (**NON-redox!**). 4) **Partial $\\text{XeF}_6$**: $+1\\text{H}_2\\text{O} \\to \\mathbf{\\text{XeOF}_4}$ (square pyramidal); $+2\\text{H}_2\\text{O} \\to \\mathbf{\\text{XeO}_2\\text{F}_2}$ (see-saw)!",
        [
          "First noble gas compound (Neil Bartlett, 1962): **$[\\text{Xe}]^+[\\text{PtF}_6]^-$** (inspired by $\\text{O}_2^+[\\text{PtF}_6]^-$ because $IE_1(\\text{O}_2) = 1175 \\approx IE_1(\\text{Xe}) = 1170\\,\\text{kJ/mol}$!).",
          "$\\text{XeO}_3$ is a colorless explosive **pyramidal** ($sp^3$, 1 lp) solid; $\\text{XeO}_4$ is tetrahedral ($sp^3$, 0 lp).",
          "Fluoride donor/acceptor reactions: $\\text{XeF}_2 + \\text{PF}_5 \\to [\\text{XeF}]^+[\\text{PF}_6]^-$ (donor); $\\text{XeF}_6 + \\text{MF} \\to \\text{M}^+[\\text{XeF}_7]^-$ (acceptor!)."
        ],
        {
          formulas: [f("XeF6 Complete Hydrolysis", "\\text{XeF}_6 + 3\\text{H}_2\\text{O} \\rightarrow \\text{XeO}_3 + 6\\text{HF}\\;(\\text{non-redox!})")],
          trap: "Writing $\\text{O}_2$ or $\\text{Xe}$ in the hydrolysis of $\\text{XeF}_6$ — $\\text{XeF}_6$ hydrolysis is strictly **NON-REDOX** (Xe stays $+6$ in $\\text{XeOF}_4, \\text{XeO}_2\\text{F}_2, \\text{XeO}_3$!), unlike $\\text{XeF}_2$ and $\\text{XeF}_4$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Noble Gases", "High-Yield"]
        }
      ),
      fc(
        "Group 18 Physical Properties & Uses",
        "Group 18",
        "State the unique physical extremes of Helium and the key NCERT uses of He, Ne, Ar, and Rn.",
        "**Helium** has the **LOWEST boiling point ($4.2\\,\\text{K}$)** of any known substance and can diffuse through rubber, glass, and plastics! Uses: **He** — meteorological balloons, cryogenic MRI/NMR liquid coolant, diving gas diluent ($\\text{He} + \\text{O}_2$, low blood solubility); **Ne** — discharge tubes & fluorescent advertising signs; **Ar** — inert atmosphere for arc welding & filling electric bulbs; **Rn** — radioactive product of $^{226}\\text{Ra}$ $\\alpha$-decay.",
        [
          "All noble gases are monoatomic, colorless, odorless, sparingly soluble in water (solubility increases down group He $\\to$ Rn due to dipole–induced dipole forces!), and have **POSITIVE $\\Delta_{eg} H$**.",
          "Melting & boiling points increase smoothly down the group ($\\text{He} < \\text{Ne} < \\text{Ar} < \\text{Kr} < \\text{Xe} < \\text{Rn}$) as London dispersion forces grow.",
          "Clathrates (cage compounds) are formed by Ar, Kr, Xe trapped in quinol cavities — He and Ne are too small to stay trapped!"
        ],
        {
          formulas: [f("Lowest BP", "\\text{He}: 4.2\\,\\text{K}")],
          trap: "Thinking He and Ne form clathrates with quinol — only larger **Ar, Kr, and Xe** form clathrates!",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["Noble Gases", "NCERT"]
        }
      ),
      fc(
        "Haber's Process, Ostwald's Process & Aqua Regia",
        "Industrial p-Block",
        "State the exact industrial conditions/catalysts for Haber's & Ostwald's processes and the composition/action of Aqua Regia.",
        "**Haber's ($\text{NH}_3$)**: $\\text{N}_2 + 3\\text{H}_2 \\rightleftharpoons 2\\text{NH}_3$ ($\\Delta H = -46.1\\,\\text{kJ/mol}$), **$700\\,\\text{K}$, $200\\,\\text{atm}$**, **Fe oxide catalyst** with **$\text{K}_2\text{O} + \text{Al}_2\text{O}_3$ promoters** (or Mo)! **Ostwald's ($\text{HNO}_3$)**: $4\\text{NH}_3 + 5\\text{O}_2 \\xrightarrow{\\text{Pt/Rh gauze},\\; 500\\,\\text{K},\\; 9\\,\\text{bar}} 4\\text{NO} + 6\\text{H}_2\\text{O}$. **Aqua Regia**: **$3\\text{ parts conc. HCl} : 1\\text{ part conc. HNO}_3$** — dissolves noble metals Au & Pt into **$[\\text{AuCl}_4]^-$** and **$[\\text{PtCl}_6]^{2-}$** (evolving $\\text{NO}$ gas)!",
        [
          "Watch the $3 : 1$ ratio in Aqua Regia: **3 HCl : 1 $\\text{HNO}_3$** (NOT 3 $\\text{HNO}_3$ : 1 HCl!).",
          "Conc. $\\text{HNO}_3$ renders **Cr and Al PASSIVE** (protective oxide film), and oxidizes non-metals to their highest oxoacids: $\\text{I}_2 \\to \\text{HIO}_3$, $\\text{C} \\to \\text{CO}_2$, $\\text{S}_8 \\to \\text{H}_2\\text{SO}_4$, $\\text{P}_4 \\to \\text{H}_3\\text{PO}_4$!",
          "Solid $\\text{PCl}_5$ exists as $[\\text{PCl}_4]^+[\\text{PCl}_6]^-$; partial hydrolysis gives $\\text{POCl}_3$, complete hydrolysis gives $\\text{H}_3\\text{PO}_4$."
        ],
        {
          formulas: [f("Aqua Regia", "3\\,\\text{conc. HCl} : 1\\,\\text{conc. HNO}_3")],
          trap: "Reversing Aqua Regia to $3\\,\\text{HNO}_3 : 1\\,\\text{HCl}$ — it is **$3\\,\\text{HCl} : 1\\,\\text{HNO}_3$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Industrial", "NCERT"]
        }
      ),
      fc(
        "Pseudohalogens & Bleaching Powder Composition",
        "Group 17",
        "Give the exact composition of commercial bleaching powder and explain why $\\text{Cl}_2$ bleaches permanently only in the presence of moisture.",
        "Bleaching powder composition: **$\\text{Ca(OCl)}_2\\cdot\\text{CaCl}_2\\cdot\\text{Ca(OH)}_2\\cdot 2\\text{H}_2\\text{O}$** (simplified as $\\text{CaOCl}_2$). Moist $\\text{Cl}_2$ forms nascent oxygen: $\\text{Cl}_2 + \\text{H}_2\\text{O} \\to 2\\text{HCl} + [\\text{O}]$ — this **oxidative bleaching is PERMANENT** (dry $\\text{Cl}_2$ does NOT bleach!).",
        [
          "Contrast: $\\text{Cl}_2$ & $\\text{O}_3$ & $\\text{H}_2\\text{O}_2$ bleach **permanently by oxidation**; $\\text{SO}_2$ bleaches **temporarily by reduction**!",
          "Pseudohalide ions (behave like $\\text{X}^-$): $\\text{CN}^-, \\text{SCN}^-, \\text{OCN}^-, \\text{N}_3^-$ (dimers: $(\\text{CN})_2$ cyanogen).",
          "$\text{ClO}_2$ is an odd-electron paramagnetic yellow gas used as a powerful bleaching agent for paper pulp and water treatment."
        ],
        {
          formulas: [f("Moist Cl2 Bleaching", "\\text{Cl}_2 + \\text{H}_2\\text{O} \\rightarrow 2\\text{HCl} + [\\text{O}]\\;(\\text{permanent})")],
          trap: "Saying dry $\\text{Cl}_2$ gas bleaches colored flowers — moisture is strictly required to generate nascent oxygen $[\\text{O}]$!",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["Halogens", "NCERT"]
        }
      ),
      fc(
        "Ammonium Salts Thermal Decomposition",
        "Group 15",
        "Predict the exact nitrogen gas released on heating $\\text{NH}_4\\text{NO}_2$, $\\text{NH}_4\\text{NO}_3$, and $(\\text{NH}_4)_2\\text{Cr}_2\\text{O}_7$.",
        "1) **$\\text{NH}_4\\text{NO}_2 \\xrightarrow{\\Delta} \\mathbf{\\text{N}_2} + 2\\text{H}_2\\text{O}$** (lab prep of $\\text{N}_2$!). 2) **$\\text{NH}_4\\text{NO}_3 \\xrightarrow{\\Delta} \\mathbf{\\text{N}_2\\text{O}} + 2\\text{H}_2\\text{O}$** (laughing gas!). 3) **$\\text{(NH}_4)_2\\text{Cr}_2\\text{O}_7 \\xrightarrow{\\Delta} \\mathbf{\\text{N}_2} + \\text{Cr}_2\\text{O}_3\\text{ (green)} + 4\\text{H}_2\\text{O}$** (volcano reaction!).",
        [
          "Ammonium salts with NON-oxidizing anions (like $\\text{NH}_4\\text{Cl}, (\\text{NH}_4)_2\\text{CO}_3, (\\text{NH}_4)_2\\text{SO}_4$) simply dissociate on heating to evolve **$\\text{NH}_3$** gas!",
          "Ammonium salts with OXIDIZING anions ($\\text{NO}_2^-, \\text{NO}_3^-, \\text{Cr}_2\\text{O}_7^{2-}$) undergo internal redox to evolve $\\text{N}_2$ or $\\text{N}_2\\text{O}$!",
          "Quick memory: subtract all possible $\\text{H}_2\\text{O}$ molecules from $\\text{NH}_4\\text{NO}_2$ ($-2\\text{H}_2\\text{O} \\to \\text{N}_2$) and $\\text{NH}_4\\text{NO}_3$ ($-2\\text{H}_2\\text{O} \\to \\text{N}_2\\text{O}$)!"
        ],
        {
          formulas: [f("Subtract 2 H2O Trick", "\\text{NH}_4\\text{NO}_2 \\to \\text{N}_2 + 2\\text{H}_2\\text{O},\\quad \\text{NH}_4\\text{NO}_3 \\to \\text{N}_2\\text{O} + 2\\text{H}_2\\text{O}")],
          trap: "Swapping $\\text{NH}_4\\text{NO}_2$ ($\\to \\text{N}_2$) and $\\text{NH}_4\\text{NO}_3$ ($\\to \\text{N}_2\\text{O}$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Group 15", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "Group 15: Nitrogen & Phosphorus",
        [
          "Pure $\\text{N}_2$ from $\\text{Ba(N}_3)_2$; $\\text{NH}_4\\text{NO}_2 \\xrightarrow{\\Delta} \\text{N}_2$, $\\text{NH}_4\\text{NO}_3 \\xrightarrow{\\Delta} \\text{N}_2\\text{O}$, $(\\text{NH}_4)_2\\text{Cr}_2\\text{O}_7 \\xrightarrow{\\Delta} \\text{N}_2 + \\text{Cr}_2\\text{O}_3$.",
          "$\\text{HNO}_3$ (Ostwald Pt/Rh): Cu + dil $\\to \\text{NO}$, Cu + conc $\\to \\text{NO}_2$, Zn + dil $\\to \\text{N}_2\\text{O}$; Aqua Regia $= 3\\,\\text{HCl} : 1\\,\\text{HNO}_3$.",
          "White P ($\\text{P}_4$, $60^\\circ$ strain, chemiluminescent, $+\\text{NaOH} \\to \\text{PH}_3 + \\text{NaH}_2\\text{PO}_2$) $>$ Red P $>$ Black P in reactivity.",
          "P-oxoacids: $\\text{H}_3\\text{PO}_2$ (1 OH, 2 P–H, strongest reductant), $\\text{H}_3\\text{PO}_3$ (2 OH, 1 P–H, disproportionates on heating), $\\text{H}_3\\text{PO}_4$ (3 OH, 0 P–H)."
        ],
        {
          highYield: true,
          values: [v("Paramagnetic N Oxides", "NO and NO2"), v("Aqua Regia", "3 conc. HCl : 1 conc. HNO3")],
          formulas: [f("White P + NaOH", "\\text{P}_4 + 3\\text{NaOH} + 3\\text{H}_2\\text{O} \\rightarrow \\text{PH}_3 + 3\\text{NaH}_2\\text{PO}_2")]
        }
      ),
      note(
        "Group 16: Oxygen, Ozone & Sulfur",
        [
          "$\\text{O}_3$ ($117^\\circ, 128\\,\\text{pm}$, diamagnetic, quantitative KI + hypo titration, tails Hg); $\\alpha$-Rhombic ($<369\\,\\text{K}$) $\\leftrightarrow \\beta$-Monoclinic ($>369\\,\\text{K}$); $\\text{S}_2$ vapour is paramagnetic!",
          "$\\text{SO}_2$ bleaches temporarily by reduction; Contact process uses $\\text{V}_2\\text{O}_5$ ($720\\,\\text{K}, 2\\,\\text{bar}$).",
          "Sulfur oxoacids: $\\text{H}_2\\text{S}_2\\text{O}_6$ (S–S), $\\text{H}_2\\text{S}_2\\text{O}_7$ (S–O–S), $\\text{H}_2\\text{S}_2\\text{O}_8$ (S–O–O–S peroxo), $\\text{H}_2\\text{SO}_5$ (1 peroxo, S $= +6$)."
        ],
        {
          highYield: true,
          values: [v("Sulfur Transition Temp", "369 K"), v("S2 Vapour Magnetism", "Paramagnetic (like O2)")],
          formulas: [f("H2S2Ox Bridges", "\\text{O}_6:\\text{S-S},\\; \\text{O}_7:\\text{S-O-S},\\; \\text{O}_8:\\text{S-O-O-S}")]
        }
      ),
      note(
        "Group 17 (Halogens) & Group 18 (Noble Gases)",
        [
          "$\\text{X}_2$ bond enthalpy: **$\\text{Cl}_2 > \\text{Br}_2 > \\text{F}_2 > \\text{I}_2$**; oxidizing power $\\text{F}_2 > \\text{Cl}_2 > \\text{Br}_2 > \\text{I}_2$; HX acidity $\\text{HF} < \\text{HCl} < \\text{HBr} < \\text{HI}$.",
          "Cl oxoacids: acidity & stability $\\text{HOCl} < \\text{HClO}_2 < \\text{HClO}_3 < \\text{HClO}_4$; oxidizing power OPPOSITE ($\\text{HOCl}$ strongest!).",
          "Interhalogens ($\\text{XX}'_n$) are more reactive than $\\text{Cl}_2/\\text{Br}_2/\\text{I}_2$ (less than $\\text{F}_2$); $\\text{Cl}_2$ + cold NaOH $\\to \\text{NaOCl}$, hot NaOH $\\to \\text{NaClO}_3$; excess $\\text{NH}_3 \\to \\text{N}_2$, excess $\\text{Cl}_2 \\to \\text{NCl}_3$.",
          "Xenon fluorides: $\\text{XeF}_2$ (linear, redox hydrolysis), $\\text{XeF}_4$ (sq. planar, disproportionates), $\\text{XeF}_6$ (distorted oct., **NON-redox hydrolysis** $\\to \\text{XeOF}_4 \\to \\text{XeO}_2\\text{F}_2 \\to \\text{XeO}_3$)."
        ],
        {
          highYield: true,
          values: [v("XeF6 Hydrolysis", "Strictly NON-redox (Xe stays +6)"), v("Lowest BP Element", "Helium (4.2 K)")],
          formulas: [f("X2 Bond Energy", "\\text{Cl}_2 > \\text{Br}_2 > \\text{F}_2 > \\text{I}_2"), f("XeF6 + H2O", "\\text{XeF}_6 + 3\\text{H}_2\\text{O} \\rightarrow \\text{XeO}_3 + 6\\text{HF}")]
        }
      )
    ],
    mindMap: [
      branch("Group 15 (N & P)", "Oxides, HNO3 & P-oxoacids", [
        ["Nitrogen", "Cu+dil->NO, Zn+dil->N2O; NH4NO2->N2, NH4NO3->N2O", "", true],
        ["Phosphorus", "White P4 strained; H3PO2(1), H3PO3(2), H3PO4(3) basicity", "", true]
      ]),
      branch("Group 16 (O & S)", "Ozone, S-allotropes & S-oxoacids", [
        ["O3 & Sulfur", "S2 paramagnetic; 369 K transition; SO2 temp bleach", "", true],
        ["S-Oxoacids", "O6(S-S), O7(S-O-S), O8(S-O-O-S); Caro/Marshall S = +6", "", true]
      ]),
      branch("Groups 17 & 18", "Halogens, interhalogens & Xe", [
        ["Halogens", "BE Cl2>Br2>F2>I2; HOCl<HClO4 acidity (oxidant reverse!)", "\\text{Cl}_2 > \\text{Br}_2 > \\text{F}_2 > \\text{I}_2", true],
        ["Xenon Compounds", "XeF2 linear, XeF4 sq planar, XeF6 dist oct (non-redox H2O)", "\\text{XeF}_6 + 3\\text{H}_2\\text{O} \\rightarrow \\text{XeO}_3 + 6\\text{HF}", true]
      ])
    ]
  },

  {
    slug: "haloalkanes-and-haloarenes",
    overview: "Preparation (Darzens SOCl2, Finkelstein, Swarts, Hunsdiecker, Sandmeyer), SN2 vs SN1 mechanisms & stereochemistry, ambident nucleophiles (KCN/AgCN, KNO2/AgNO2), E2 vs E1, Grignard reagents, haloarene low reactivity, SNAr & benzyne, and polyhalogen compounds (CHCl3, CHI3, Freons, DDT).",
    flashcards: [
      fc(
        "Haloalkane Preparations: Darzens, Finkelstein, Swarts & Hunsdiecker",
        "Preparation of Haloalkanes",
        "State the exact reagents and advantages of Darzens, Finkelstein, Swarts, and Borodine-Hunsdiecker reactions.",
        "1) **Darzens** ($\\text{R-OH} + \\text{SOCl}_2 \\xrightarrow{\\text{pyridine}} \\text{R-Cl} + \\text{SO}_2\\uparrow + \\text{HCl}\\uparrow$): **BEST** method for R–Cl because both byproducts are escapable gases! 2) **Finkelstein** ($\\text{R-Cl/Br} + \\text{NaI} \\xrightarrow{\\text{dry acetone}} \\text{R-I} + \\text{NaCl/NaBr}\\downarrow$): makes **R–I** (driven by $\\text{NaCl/NaBr}$ ppt in acetone, $S_N 2$!). 3) **Swarts** ($\\text{R-Br/Cl} + \\text{AgF / Hg}_2\\text{F}_2 / \\text{CoF}_2 / \\text{SbF}_3 \\to \\text{R-F}$): makes **alkyl fluorides**! 4) **Hunsdiecker** ($\\text{RCOOAg} + \\text{Br}_2 \\xrightarrow{\\text{CCl}_4,\\,\\Delta} \\text{R-Br} + \\text{CO}_2 + \\text{AgBr}$): loses 1 C via free radical!",
        [
          "Groove's process (Lucas reagent): $\\text{R-OH} + \\text{conc. HCl}/\\text{anhyd. ZnCl}_2$ ($3^\\circ$ reacts immediately without $\\text{ZnCl}_2$, $2^\\circ$ in $5\\,\\text{min}$, $1^\\circ$ only on heating!).",
          "Watch stereochemistry of $\\text{SOCl}_2$: in **pyridine**, gives **INVERSION** ($S_N 2$); WITHOUT pyridine (neat/dioxane), gives **RETENTION** ($S_N i$ internal return!)!",
          "Sandmeyer reaction ($\\text{ArN}_2^+\\text{Cl}^- + \\text{Cu}_2\\text{X}_2/\\text{HX}$) makes $\\text{ArCl}, \\text{ArBr}$; plain **KI** makes $\\text{ArI}$; **Balz-Schiemann ($\\text{HBF}_4, \\Delta$)** makes $\\text{ArF}$!"
        ],
        {
          formulas: [f("Finkelstein", "\\text{R-Br} + \\text{NaI} \\xrightarrow{\\text{dry acetone}} \\text{R-I} + \\text{NaBr}\\downarrow"), f("Swarts", "\\text{R-Br} + \\text{AgF} \\rightarrow \\text{R-F} + \\text{AgBr}")],
          trap: "Using $\\text{NaF}$ in dry acetone for Finkelstein — Finkelstein makes ONLY **R–I**, while **Swarts** (heavy-metal fluorides like $\\text{AgF}, \\text{SbF}_3$) makes **R–F**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Preparation", "High-Yield"]
        }
      ),
      fc(
        "$S_N 2$ Mechanism: Kinetics, Stereochemistry & Reactivity",
        "Nucleophilic Substitution",
        "Summarize $S_N 2$ rate law, transition state, stereochemistry, solvent preference, and substrate reactivity order.",
        "1-step concerted backside attack, $\\text{Rate} = k[\\text{RX}][\\text{Nu}^-]$ (2nd order), pentacoordinate trigonal-bipyramidal TS, **NO carbocation & NO rearrangement**, **$100\\%$ Walden INVERSION** of configuration! Favored by **strong nucleophiles** and **polar APROTIC solvents** (DMSO, DMF, acetone, $\\text{CH}_3\\text{CN}$). Reactivity: **$\\text{CH}_3\\text{X} > 1^\\circ > 2^\\circ \\gg 3^\\circ$** (steric hindrance!) and **$\\text{R-I} > \\text{R-Br} > \\text{R-Cl} > \\text{R-F}$** (leaving group!).",
        [
          "Neopentyl bromide ($\\text{(CH}_3)_3\\text{C-CH}_2\\text{Br}$) is a $1^\\circ$ halide yet is **virtually UNREACTIVE in $S_N 2$** due to massive $\\beta$-branching steric hindrance!",
          "$\\alpha$-Haloketones ($\\text{R-CO-CH}_2\\text{X}$), allylic, and benzylic halides react **ultra-fast** in $S_N 2$ (orbital overlap stabilizes the TS!).",
          "Halide nucleophilicity order flips with solvent: in **polar PROTIC** (water/alcohols) **$\\text{I}^- > \\text{Br}^- > \\text{Cl}^- > \\text{F}^-$** (small $\\text{F}^-$ is heavily H-bonded!); in **polar APROTIC** (DMSO) **$\\text{F}^- > \\text{Cl}^- > \\text{Br}^- > \\text{I}^-$**!"
        ],
        {
          formulas: [f("SN2 Rate & Order", "\\text{Rate} = k[\\text{RX}][\\text{Nu}^-],\\quad \\text{Me} > 1^\\circ > 2^\\circ \\gg 3^\\circ")],
          trap: "Predicting fast $S_N 2$ for neopentyl bromide just because it is $1^\\circ$, or saying $\\text{F}^-$ is the best nucleophile in water!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["SN2", "High-Yield"]
        }
      ),
      fc(
        "$S_N 1$ Mechanism: Kinetics, Stereochemistry & Rearrangement",
        "Nucleophilic Substitution",
        "Summarize $S_N 1$ rate law, intermediate, stereochemistry, solvent preference, and substrate reactivity order.",
        "2-step via planar $sp^2$ **carbocation** intermediate (Step 1 ionization = **RDS**), $\\text{Rate} = k[\\text{RX}]$ (1st order, independent of $[\\text{Nu}^-]$!), **rearrangements YES**, gives **RACEMIZATION** (actually slight excess of inversion due to tight ion-pair shielding!). Favored by **weak nucleophiles / solvolysis** and **polar PROTIC solvents** ($\\text{H}_2\\text{O}, \\text{ROH}, \\text{HCOOH}$). Reactivity: **$\\text{Ph}_3\\text{CX} > \\text{Ph}_2\\text{CHX} > 3^\\circ > \\text{benzyl/allyl} > 2^\\circ > 1^\\circ > \\text{CH}_3\\text{X}$** and **$\\text{R-I} > \\text{R-Br} > \\text{R-Cl} > \\text{R-F}$**!",
        [
          "Bridgehead halides (e.g. 1-bromobicyclo[2.2.1]heptane) are **inert to BOTH $S_N 1$ AND $S_N 2$** (cannot flatten to $sp^2$ cation for $S_N 1$; cage blocks backside attack for $S_N 2$!).",
          "Adding $\\text{AgNO}_3$ accelerates $S_N 1$ dramatically by pulling off $\\text{X}^-$ as insoluble $\\text{AgX}\\downarrow$ (classic test for $3^\\circ$/allylic/benzylic halides!).",
          "Note: vinyl halides ($\\text{CH}_2\\text{=CHCl}$) and aryl halides ($\\text{PhCl}$) do NOT undergo $S_N 1$ or $S_N 2$!"
        ],
        {
          formulas: [f("SN1 Rate & Order", "\\text{Rate} = k[\\text{RX}],\\quad 3^\\circ > 2^\\circ > 1^\\circ > \\text{Me}")],
          trap: "Saying $S_N 1$ gives $100\\%$ perfect racemization (strictly it gives partial racemization with slight excess inversion due to ion-pairing) or forgetting carbocation rearrangement!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["SN1", "High-Yield"]
        }
      ),
      fc(
        "Ambident Nucleophiles: $\\text{KCN}$ vs $\\text{AgCN}$ & $\\text{KNO}_2$ vs $\\text{AgNO}_2$",
        "Ambident Nucleophiles",
        "Predict the exact major products when $\\text{R-X}$ reacts with $\\text{KCN}$ vs $\\text{AgCN}$ and $\\text{KNO}_2$ vs $\\text{AgNO}_2$.",
        "1) **$\\text{R-X} + \\text{KCN}$** (ionic, free $\\text{CN}^-$, C–C bond stronger) $\\to$ **Alkyl cyanide / nitrile ($\\text{R-CN}$)**! 2) **$\\text{R-X} + \\text{AgCN}$** (covalent Ag–C bond blocks C, N lone pair attacks!) $\\to$ **Alkyl isocyanide ($\\text{R-NC}$)**! 3) **$\\text{R-X} + \\text{KNO}_2$** (ionic, negative charge mainly on O) $\\to$ **Alkyl nitrite ($\\text{R-O-N=O}$)**! 4) **$\\text{R-X} + \\text{AgNO}_2$** (covalent Ag–O bond blocks O, N attacks!) $\\to$ **Nitroalkane ($\\text{R-NO}_2$)**!",
        [
          "Memory shortcut: **Silver salts ($\text{AgCN}, \text{AgNO}_2$)** are COVALENT, forcing attack strictly through the **NITROGEN atom** (giving $\\text{R-NC}$ and $\\text{R-NO}_2$)!",
          "Potassium salts ($\\text{KCN}, \\text{KNO}_2$) are IONIC, giving $\\text{R-CN}$ and $\\text{R-ONO}$.",
          "This pair of reactions is one of the highest-frequency NCERT JEE Main questions."
        ],
        {
          formulas: [f("Silver = N-Attack", "\\text{AgCN} \\to \\text{R-NC},\\quad \\text{AgNO}_2 \\to \\text{R-NO}_2"), f("Potassium Salts", "\\text{KCN} \\to \\text{R-CN},\\quad \\text{KNO}_2 \\to \\text{R-ONO}")],
          trap: "Swapping $\\text{KNO}_2$ ($\\to \\text{R-ONO}$) and $\\text{AgNO}_2$ ($\\to \\text{R-NO}_2$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ambident", "PYQ"]
        }
      ),
      fc(
        "Elimination ($E2$ vs $E1$) & Substitution vs Elimination",
        "Elimination Reactions",
        "Compare $E2$ vs $E1$ and state when a $2^\\circ/3^\\circ$ halide undergoes Substitution vs Elimination.",
        "**$E2$** (1-step, $\\text{Rate} = k[\\text{RX}][\\text{B}^-]$, strong base like alc. $\\text{KOH}$ / $\\text{RO}^-$, **ANTI-periplanar** H and X, shows primary KIE $k_H/k_D > 1$, NO rearrangement, Saytzeff major unless bulky base/$\\text{F}$). **$E1$** (2-step via carbocation, $\\text{Rate} = k[\\text{RX}]$, weak base + heat, rearrangements YES, Saytzeff major). **High temperature & bulky strong base ($t\\text{-BuO}^-$) ALWAYS favor Elimination over Substitution**!",
        [
          "With **aq. $\\text{KOH}$** (polar protic, weaker base): **Substitution** dominates ($\\text{R-OH}$). With **alc. $\\text{KOH}$ + $\\Delta$** (contains stronger base $\\text{EtO}^-$): **Elimination ($E2$)** dominates (alkene)!",
          "In cyclohexane $E2$ elimination, the leaving group X and $\\beta$-H MUST be **trans-DIAXIAL** (anti-periplanar)!",
          "For $3^\\circ$ halide + strong base ($\\text{EtO}^-$): **$100\\%$ $E2$ elimination** (zero $S_N 2$!)."
        ],
        {
          formulas: [f("Aq vs Alc KOH", "\\text{aq. KOH} \\to \\text{Substitution (R-OH)},\\quad \\text{alc. KOH} \\to \\text{Elimination (Alkene)}")],
          trap: "Writing substitution alcohol for a $3^\\circ$ alkyl halide treated with $\\text{NaOEt}$ / alc. $\\text{KOH}$ — it gives exclusively **E2 alkene**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Elimination", "High-Yield"]
        }
      ),
      fc(
        "Grignard Reagent ($\\text{R-MgX}$) & Active-H Rule",
        "Organometallics",
        "Explain why Grignard reagents must be prepared in strictly anhydrous dry ether and what happens with any active-H compound.",
        "$\\text{R-X} + \\text{Mg} \\xrightarrow{\\text{dry ether}} \\text{R}^{\\delta-}\\text{-Mg}^{\\delta+}\\text{X}$ (polar covalent C–Mg bond: $\\text{R}^-$ is a **SUPER-STRONG BASE & NUCLEOPHILE**!). It reacts instantaneously with ANY acidic/active H ($\\text{H}_2\\text{O}, \\text{ROH}, \\text{RCOOH}, \\text{RNH}_2, \\text{RC}\\equiv\\text{CH}, \\text{PhOH}$) to form **alkane $\\text{R-H}$** (Zerewitinoff active-H estimation: $1\\,\\text{mol active H} \\to 1\\,\\text{mol CH}_4$ from $\\text{CH}_3\\text{MgBr}$!)!",
        [
          "Dry ether (or THF) stabilizes $\\text{RMgX}$ by coordinating oxygen lone pairs to electron-deficient $\\text{Mg}^{2+}$.",
          "Reactivity of RX with Mg: $\\text{R-I} > \\text{R-Br} > \\text{R-Cl} \\gg \\text{R-F}$; $\\text{PhBr}$ forms $\\text{PhMgBr}$ in dry ether, while $\\text{PhCl}$ requires **THF**!",
          "With $\\text{D}_2\\text{O}$: $\\text{RMgX} + \\text{D}_2\\text{O} \\to \\mathbf{\\text{R-D}} + \\text{Mg(OD)X}$ (clean method to introduce deuterium!)."
        ],
        {
          formulas: [f("Active H Test", "\\text{CH}_3\\text{MgBr} + \\text{H-Z} \\rightarrow \\text{CH}_4\\uparrow + \\text{Mg(Z)Br}")],
          trap: "Using $\\text{RMgX}$ on a molecule containing an unprotected $-\\text{OH}$ or $-\\text{COOH}$ expecting nucleophilic carbonyl addition — acid-base protonation happens FIRST!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Grignard", "NCERT"]
        }
      ),
      fc(
        "Why Haloarenes Resist Nucleophilic Substitution",
        "Haloarenes",
        "List the 4 NCERT reasons why aryl halides ($\\text{Ph-Cl}$) are vastly less reactive than alkyl halides toward nucleophilic substitution.",
        "1) **Resonance effect**: Cl lone pair delocalizes into benzene ring, giving the **C–Cl bond partial double-bond character** ($169\\,\\text{pm}$ vs $177\\,\\text{pm}$ in $\\text{CH}_3\\text{Cl}$, harder to break!). 2) **$sp^2$-hybridized carbon** ($33\\%\\,s$, more electronegative) holds the C–Cl electron pair tighter than $sp^3$ carbon. 3) **Instability of phenyl cation** (rules out $S_N 1$!). 4) **Electronic repulsion** between electron-rich nucleophile and electron-rich $\\pi$-cloud of benzene (rules out backside $S_N 2$!).",
        [
          "Dow's process forces chlorobenzene hydrolysis only under drastic conditions: **$\\text{NaOH}, 623\\,\\text{K}, 300\\,\\text{atm}$**, then $\\text{H}^+ \\to$ phenol!",
          "Vinyl halides ($\\text{CH}_2\\text{=CH-Cl}$) are similarly unreactive for the exact same resonance + $sp^2$ C reasons.",
          "Remember: **benzyl chloride ($\\text{PhCH}_2\\text{Cl}$)** is NOT a haloarene (Cl is on $sp^3$ benzylic C!) — it is SUPER reactive in both $S_N 1$ and $S_N 2$!"
        ],
        {
          formulas: [f("Dow's Process", "\\text{PhCl} \\xrightarrow{\\text{NaOH},\\;623\\,\\text{K},\\;300\\,\\text{atm}} \\text{PhONa} \\xrightarrow{\\text{H}^+} \\text{PhOH}")],
          trap: "Confusing **chlorobenzene** (unreactive!) with **benzyl chloride** ($\\text{PhCH}_2\\text{Cl}$, ultra-reactive — gives instant white ppt with $\\text{AgNO}_3$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Haloarenes", "NCERT"]
        }
      ),
      fc(
        "$S_N\\text{Ar}$ (Addition-Elimination) & Benzyne Mechanism",
        "Haloarenes",
        "How do ortho/para $-\\text{NO}_2$ groups activate $S_N\\text{Ar}$, what is the halogen reactivity order in $S_N\\text{Ar}$, and when does Benzyne form?",
        "**$S_N\\text{Ar}$**: strong EWG ($-\\text{NO}_2, -\\text{CN}$) strictly at **ORTHO or PARA** positions (NOT meta!) stabilize the anionic Meisenheimer intermediate! Conditions drop dramatically: $\\text{PhCl}$ ($623\\,\\text{K}$) $\\to$ p-nitro ($443\\,\\text{K}$) $\\to$ 2,4-dinitro ($368\\,\\text{K}$) $\\to$ **2,4,6-trinitrochlorobenzene (picryl chloride)** hydrolyzes in **warm water alone**! **CRITICAL $S_N\\text{Ar}$ ORDER (REVERSED!)**: **$\\text{Ar-F} > \\text{Ar-Cl} > \\text{Ar-Br} > \\text{Ar-I}$** (nucleophilic attack is RDS, helped by F's strong $-I$!). **Benzyne** (Elimination-Addition): unactivated $\\text{Ar-X}$ + super-strong base ($\\text{NaNH}_2/\\text{liq. NH}_3$) $\\to$ benzyne intermediate $\\to$ cine-substitution (mixture of ipso + ortho products!).",
        [
          "Notice the halogen order reversal: **$S_N 1 / S_N 2$** has $\\text{R-I} > \\text{R-Br} > \\text{R-Cl} > \\text{R-F}$, whereas **$S_N\\text{Ar}$** has **$\\text{Ar-F} > \\text{Ar-Cl} > \\text{Ar-Br} > \\text{Ar-I}$**!",
          "Benzyne requires at least **ONE ortho-hydrogen** adjacent to the leaving group X.",
          "Wurtz-Fittig ($\\text{ArX} + \\text{RX} + 2\\text{Na} \\to \\text{Ar-R}$); Fittig ($2\\text{ArX} + 2\\text{Na} \\to \\text{Ar-Ar}$ diphenyl); Ullmann ($2\\text{ArI} + 2\\text{Cu} \\xrightarrow{\\Delta} \\text{Ar-Ar}$)."
        ],
        {
          formulas: [f("SNAr Reactivity", "\\text{Ar-F} > \\text{Ar-Cl} > \\text{Ar-Br} > \\text{Ar-I}")],
          trap: "Applying $\\text{I} > \\text{Br} > \\text{Cl} > \\text{F}$ to $S_N\\text{Ar}$ (e.g. 2,4-dinitrohalobenzenes) — in $S_N\\text{Ar}$, **$\\text{Ar-F}$ is the FASTEST**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["SNAr", "Trap"]
        }
      ),
      fc(
        "Haloarene Physical Properties: Para-Isomer Melting Point",
        "Haloarenes",
        "Why does p-dichlorobenzene have a MUCH higher melting point than o- and m-dichlorobenzene despite having ZERO dipole moment?",
        "Boiling points of o-, m-, p-dichlorobenzene are nearly identical ($453, 446, 448\\,\\text{K}$), whereas the **melting point of p-dichlorobenzene ($323\\,\\text{K}$) is $\\sim 70\\,\\text{K}$ HIGHER** than o- ($256\\,\\text{K}$) and m- ($249\\,\\text{K}$) because of its **SYMMETRY**, which allows tight crystal-lattice packing!",
        [
          "For isomeric alkyl halides ($1^\\circ, 2^\\circ, 3^\\circ$): boiling point DECREASES with branching (smaller surface area $\\implies$ weaker van der Waals forces): n-butyl $>$ isobutyl $>$ sec-butyl $>$ tert-butyl bromide!",
          "Boiling point increases with halogen atomic mass: $\\text{RF} < \\text{RCl} < \\text{RBr} < \\text{RI}$.",
          "Density: $\\text{RCl}$ is lighter than water ($\\rho < 1$), while $\\text{RBr}, \\text{RI}$, and polychlorides ($\\text{CH}_2\\text{Cl}_2, \\text{CHCl}_3, \\text{CCl}_4$) are DENSER than water ($\\rho > 1$)!"
        ],
        {
          formulas: [f("MP Symmetry Rule", "\\text{MP}: p\\text{-C}_6\\text{H}_4\\text{Cl}_2\\;(323\\,\\text{K}) \\gg o\\text{-}\\;(256\\,\\text{K}) > m\\text{-}\\;(249\\,\\text{K})")],
          trap: "Predicting o-dichlorobenzene to have the highest melting point because it has the highest dipole moment — symmetry packing makes **para** highest!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Physical Props", "NCERT"]
        }
      ),
      fc(
        "Polyhalogen Compounds: $\\text{CHCl}_3$, $\\text{CHI}_3$, Freon-12 & DDT",
        "Polyhalogen Compounds",
        "State the storage rule of $\\text{CHCl}_3$ (phosgene!), antiseptic action of $\\text{CHI}_3$, formula of Freon-12, and IUPAC name of DDT.",
        "1) **Chloroform ($\\text{CHCl}_3$)**: slowly oxidizes in air + sunlight to deadly **Phosgene ($\\text{COCl}_2$)** $\\Rightarrow$ stored in **dark amber bottles filled to the brim** (+ $1\\%$ ethanol to convert trace $\\text{COCl}_2$ to harmless diethyl carbonate!). 2) **Iodoform ($\\text{CHI}_3$)**: antiseptic action is due to **liberation of free $\\text{I}_2$** (NOT $\\text{CHI}_3$ itself!). 3) **Freon-12**: **$\\text{CCl}_2\\text{F}_2$** (made from $\\text{CCl}_4$ via Swarts reaction; depletes stratospheric ozone!). 4) **DDT** ($p,p'$-dichlorodiphenyltrichloroethane): made from **chloral ($\\text{CCl}_3\\text{CHO}$) + $2$ chlorobenzene** in conc. $\\text{H}_2\\text{SO}_4$; IUPAC: **1,1,1-trichloro-2,2-bis(4-chlorophenyl)ethane**!",
        [
          "$\text{CCl}_4$ (Pyrene fire extinguisher) is hepatotoxic & ozone-depleting; with superheated steam it forms toxic **phosgene** ($\\text{CCl}_4 + \\text{H}_2\\text{O} \\to \\text{COCl}_2 + 2\\text{HCl}$).",
          "Dichloromethane ($\\text{CH}_2\\text{Cl}_2$) is a paint remover/solvent that harms the human CNS and causes mild impairment of hearing/vision.",
          "Notice DDT has **$5$ chlorine atoms** total ($3$ on aliphatic C + $2$ on para positions of benzene rings) and is non-biodegradable!"
        ],
        {
          formulas: [f("Phosgene Formation", "2\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{h\\nu} 2\\text{COCl}_2 + 2\\text{HCl}"), f("Freon-12", "\\text{CCl}_2\\text{F}_2")],
          trap: "Saying iodoform's antiseptic property comes from $\\text{CHI}_3$ molecules directly — NCERT stresses it is due to **liberation of free $\\text{I}_2$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Polyhalogens", "NCERT"]
        }
      ),
      fc(
        "Haloarene EAS & Side-Chain vs Nuclear Halogenation",
        "Haloarene Reactions",
        "Compare the products of toluene + $\\text{Cl}_2$ under $\\text{FeCl}_3$/dark vs $h\\nu$/heat, and state the major EAS isomer of chlorobenzene.",
        "Toluene + $\\text{Cl}_2 / \\text{FeCl}_3$ (dark, cold): **nuclear EAS** $\\to$ **o- & p-chlorotoluene** (para major!). Toluene + $\\text{Cl}_2 / h\\nu$ (or $383\\,\\text{K}$, boiling): **free-radical side-chain** $\\to$ **benzyl chloride ($\\text{PhCH}_2\\text{Cl}$)** $\\to$ benzal chloride ($\\text{PhCHCl}_2$) $\\to$ benzotrichloride ($\\text{PhCCl}_3$)! In chlorobenzene EAS (nitration, sulfonation, halogenation, FC): **PARA isomer is ALWAYS major** (less steric hindrance than ortho!).",
        [
          "Remember halogens on benzene are **deactivating** ($-I > +M$) yet **ortho/para-directing** ($+M$ stabilizes o/p arenium ion!).",
          "Distinguishing $\\text{PhCl}$ from $\\text{PhCH}_2\\text{Cl}$: boil with aq. $\\text{KOH}$, acidify with $\\text{HNO}_3$, add $\\text{AgNO}_3$ — ONLY **$\\text{PhCH}_2\\text{Cl}$** gives a **white $\\text{AgCl}$ ppt**!",
          "Allylic halogenation of propene with $\\text{Cl}_2$ at $773\\,\\text{K}$ (or NBS/$h\\nu$) substitutes the allylic H without breaking the double bond."
        ],
        {
          formulas: [f("Dark vs Light", "\\text{FeCl}_3/\\text{dark} \\to o,p\\text{-ring Cl};\\quad h\\nu/\\Delta \\to \\text{benzylic Cl}")],
          trap: "Using $\\text{Cl}_2/\\text{FeCl}_3$ to make benzyl chloride from toluene — $\\text{FeCl}_3$ puts Cl on the **RING**, while **$h\\nu$/heat** puts Cl on the **benzylic $-\\text{CH}_3$**!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Haloarenes", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "Preparations, SN1/SN2 & Ambident Nucleophiles",
        [
          "Darzens ($\\text{SOCl}_2$): best for R–Cl (gas byproducts; inversion with pyridine, retention $S_N i$ neat). Finkelstein ($\\text{NaI}$/acetone): R–I. Swarts ($\\text{AgF/SbF}_3$): R–F. Hunsdiecker ($\\text{RCOOAg} + \\text{Br}_2$): R–Br ($-1$ C).",
          "$S_N 2$: 1-step, $\\text{Me} > 1^\\circ > 2^\\circ \\gg 3^\\circ$, $100\\%$ inversion, polar aprotic (DMSO/DMF), fails for neopentyl & bridgehead. $S_N 1$: 2-step carbocation, $3^\\circ > 2^\\circ > 1^\\circ$, racemization + rearrangement, polar protic.",
          "Ambident nucleophiles: $\\text{KCN} \\to \\text{R-CN}$, **$\\text{AgCN} \\to \\text{R-NC}$**; $\\text{KNO}_2 \\to \\text{R-ONO}$, **$\\text{AgNO}_2 \\to \\text{R-NO}_2$** (covalent Ag forces N-attack!).",
          "Elimination: alc. $\\text{KOH}$ ($E2$, anti-periplanar) gives alkene; aq. $\\text{KOH}$ gives alcohol; Grignard ($\\text{RMgX}$) is destroyed by any active H ($\\text{H}_2\\text{O}, \\text{ROH}$)."
        ],
        {
          highYield: true,
          values: [v("Silver Salts (AgCN / AgNO2)", "Always N-attack (R-NC / R-NO2)"), v("Neopentyl Bromide", "Inert to SN2 (steric clash)")],
          formulas: [f("SN2 vs SN1", "S_N 2:\\;\\text{Me}>1^\\circ>2^\\circ;\\quad S_N 1:\\;3^\\circ>2^\\circ>1^\\circ")]
        }
      ),
      note(
        "Haloarenes, SNAr, Benzyne & Polyhalogens",
        [
          "Haloarenes resist $S_N 1/S_N 2$ (C–Cl partial double bond, $sp^2$ C, unstable phenyl cation, $\\pi$-repulsion); Dow's process needs $623\\,\\text{K}, 300\\,\\text{atm}$.",
          "$S_N\\text{Ar}$: activated by o/p $-\\text{NO}_2$; **REVERSED halogen order $\\text{Ar-F} > \\text{Ar-Cl} > \\text{Ar-Br} > \\text{Ar-I}$**! Unactivated $\\text{ArX} + \\text{NaNH}_2/\\text{liq. NH}_3$ goes via **Benzyne**.",
          "p-Dichlorobenzene has much higher MP than o/m due to crystal symmetry.",
          "Polyhalogens: $\\text{CHCl}_3$ oxidizes to **phosgene ($\\text{COCl}_2$)** (store dark + brim-full + $1\\%$ EtOH); $\\text{CHI}_3$ antiseptic via **free $\\text{I}_2$**; **Freon-12 = $\\text{CCl}_2\\text{F}_2$**; **DDT** from chloral + 2 chlorobenzene."
        ],
        {
          highYield: true,
          values: [v("SNAr Halogen Order", "Ar-F > Ar-Cl > Ar-Br > Ar-I (reversed!)"), v("Freon-12", "CCl2F2")],
          formulas: [f("Phosgene", "2\\text{CHCl}_3 + \\text{O}_2 \\xrightarrow{h\\nu} 2\\text{COCl}_2 + 2\\text{HCl}")]
        }
      )
    ],
    mindMap: [
      branch("Haloalkanes & SN1/SN2", "Prep, mechanisms & ambident Nu", [
        ["Preparations", "Darzens (SOCl2), Finkelstein (R-I), Swarts (R-F)", "", true],
        ["SN2 vs SN1", "SN2 inversion/aprotic; SN1 carbocation/protic/racemic", "", true],
        ["Ambident & E2", "AgCN->RNC, AgNO2->RNO2; alc KOH = E2, aq = SN", "", true]
      ]),
      branch("Haloarenes & Polyhalogens", "SNAr, benzyne, phosgene & DDT", [
        ["Haloarenes & SNAr", "Low reactivity; SNAr Ar-F > Ar-Cl; NaNH2 -> Benzyne", "\\text{Ar-F} > \\text{Ar-Cl} > \\text{Ar-Br} > \\text{Ar-I}", true],
        ["Polyhalogens", "CHCl3->COCl2; CHI3->I2; Freon-12 CCl2F2; DDT", "", true]
      ])
    ]
  },

  {
    slug: "alcohols-phenols-and-ethers",
    overview: "Alcohol preparations (Grignard, reduction, hydration), Lucas & Victor Meyer tests, oxidation (PCC/Jones/Cu 573K), dehydration & pinacol rearrangement, Phenol prep (cumene!) & acidity, Kolbe/Reimer-Tiemann/bromination/nitration/coupling, Williamson ether synthesis, and HI cleavage of ethers.",
    flashcards: [
      fc(
        "Alcohol Preparation via Grignard & Selective Reductions",
        "Alcohol Preparation",
        "Map which carbonyl gives $1^\\circ, 2^\\circ,$ or $3^\\circ$ alcohol with $\\text{RMgX}$, and compare $\\text{LiAlH}_4$ vs $\\text{NaBH}_4$.",
        "Grignard + **HCHO** $\\to$ **$1^\\circ$ alcohol**; + **other RCHO** $\\to$ **$2^\\circ$ alcohol**; + **ketone / ester (2 eq)** $\\to$ **$3^\\circ$ alcohol**; + **ethylene oxide (epoxide)** $\\to$ **$1^\\circ$ alcohol (+2 C)**! **$\\text{NaBH}_4$** (mild, selective): reduces ONLY **aldehydes, ketones, and acid chlorides** (leaves esters, acids, amides, nitriles, $\\text{C=C}$ untouched!). **$\\text{LiAlH}_4$** (powerful): reduces **almost everything** (acids, esters, amides, nitriles, aldehydes, ketones — leaves isolated $\\text{C=C}$ untouched, EXCEPT cinnamaldehyde!).",
        [
          "Commercial reduction of carboxylic acids to $1^\\circ$ alcohols: esterify first ($\\text{RCOOH} \\to \\text{RCOOR}'$), then catalytic hydrogenation ($\\text{H}_2$/CuO–$\\text{Cr}_2\\text{O}_3$) — $\\text{LiAlH}_4$ is too expensive for industry!",
          "Note $\\text{B}_2\\text{H}_6$ (diborane) selectively reduces **$-\\text{COOH}$** in the presence of esters and nitro groups!",
          "Methanol ('wood spirit') is made industrially from syngas: $\\text{CO} + 2\\text{H}_2 \\xrightarrow{\\text{ZnO-Cr}_2\\text{O}_3,\\; 573\\text{--}673\\,\\text{K},\\; 200\\text{--}300\\,\\text{atm}} \\text{CH}_3\\text{OH}$."
        ],
        {
          formulas: [f("Grignard Map", "\\text{HCHO}\\to 1^\\circ,\\; \\text{RCHO}\\to 2^\\circ,\\; \\text{RCOR}'\\to 3^\\circ")],
          trap: "Using $\\text{NaBH}_4$ to reduce an ester or carboxylic acid — $\\text{NaBH}_4$ CANNOT reduce esters or $-\\text{COOH}$ (use $\\text{LiAlH}_4$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Alcohols", "High-Yield"]
        }
      ),
      fc(
        "Distinguishing $1^\\circ, 2^\\circ, 3^\\circ$ Alcohols: Lucas, Oxidation & Cu/$573\\,\\text{K}$",
        "Alcohol Reactions",
        "Compare Lucas test, PCC vs $\\text{KMnO}_4$/Jones oxidation, and hot Copper ($573\\,\\text{K}$) reactions for $1^\\circ, 2^\\circ,$ and $3^\\circ$ alcohols.",
        "**Lucas test** ($\\text{conc. HCl} + \\text{anhyd. ZnCl}_2$, $S_N 1$ turbidity): **$3^\\circ$ / allylic / benzylic** = **IMMEDIATE**; **$2^\\circ$** = **5 min**; **$1^\\circ$** = **no turbidity at room $T$**! **Oxidation**: **PCC** ($\\text{CrO}_3\\cdot\\text{Py}\\cdot\\text{HCl}$ in $\\text{CH}_2\\text{Cl}_2$) stops $1^\\circ$ alcohol cleanly at **ALDEHYDE** (and $2^\\circ \\to$ ketone); strong oxidants ($\\text{KMnO}_4, \\text{K}_2\\text{Cr}_2\\text{O}_7/\\text{H}^+$) take $1^\\circ \\to$ **carboxylic acid**! **Hot Cu ($573\\,\\text{K}$)**: **$1^\\circ \\to$ aldehyde**; **$2^\\circ \\to$ ketone**; **$3^\\circ \\to$ ALKENE (dehydration, NOT oxidation!)**!",
        [
          "**Victor Meyer Test** ($\\text{P/I}_2 \\to \\text{AgNO}_2 \\to \\text{HNO}_2 \\to \\text{NaOH}$): **$1^\\circ$ = Blood RED** (nitrolic acid); **$2^\\circ$ = BLUE** (pseudonitrol); **$3^\\circ$ = COLORLESS** (Mnemonic: **R-B-C** = Red, Blue, Colorless!).",
          "Remember **$\text{MnO}_2$** selectively oxidizes ONLY **allylic and benzylic** alcohols to aldehydes/ketones!",
          "In acid-catalyzed dehydration of alcohols ($\\text{conc. H}_2\\text{SO}_4$): $3^\\circ$ needs only $20\\%$ $\\text{H}_3\\text{PO}_4$ ($358\\,\\text{K}$), $2^\\circ$ needs $85\\%$ ($440\\,\\text{K}$), $1^\\circ$ needs conc. $\\text{H}_2\\text{SO}_4$ ($443\\,\\text{K}$) — and carbocation rearrangements occur!"
        ],
        {
          formulas: [f("Cu at 573 K", "1^\\circ \\to \\text{RCHO},\\; 2^\\circ \\to \\text{RCOR}',\\; 3^\\circ \\to \\text{Alkene}"), f("Victor Meyer", "1^\\circ:\\text{Red},\\; 2^\\circ:\\text{Blue},\\; 3^\\circ:\\text{Colorless (RBC)}")],
          trap: "Saying $3^\\circ$ alcohol gives a ketone over hot Cu ($573\\,\\text{K}$) — $3^\\circ$ alcohols have no $\\alpha$-H, so they **dehydrate to an ALKENE**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Alcohol Tests", "High-Yield"]
        }
      ),
      fc(
        "Phenol Preparation: Cumene Process & Dow's Process",
        "Phenol Preparation",
        "Write the exact Cumene hydroperoxide industrial process for Phenol (including its valuable byproduct!) and 3 other NCERT preparations.",
        "**Cumene Process** (world's main industrial route!): Benzene + propene $\\xrightarrow{\\text{H}_3\\text{PO}_4}$ **Cumene** (isopropylbenzene) $\\xrightarrow{\\text{O}_2}$ **Cumene hydroperoxide** $\\xrightarrow{\\text{dil. H}_2\\text{SO}_4,\\,\\Delta}$ **Phenol + ACETONE** (valuable byproduct!)! Other routes: (1) Dow's process ($\\text{PhCl} + \\text{NaOH}, 623\\,\\text{K}, 300\\,\\text{atm}$); (2) Benzene $\\xrightarrow{\\text{oleum}} \\text{PhSO}_3\\text{H} \\xrightarrow{\\text{NaOH fusion, H}^+} \\text{PhOH}$; (3) Diazonium salt $\\text{PhN}_2^+\\text{Cl}^- + \\text{warm H}_2\\text{O} \\to \\text{PhOH} + \\text{N}_2$!",
        [
          "In Cumene hydroperoxide rearrangement, the **phenyl group migrates** from carbon to electron-deficient oxygen (1,2-phenyl shift!).",
          "Phenol turns pink on exposure to air/light due to slow oxidation to **p-benzoquinone**.",
          "With neutral $\\text{FeCl}_3$, phenol gives a characteristic **VIOLET** complex ($[\\text{Fe(OPh)}_6]^{3-}$) — diagnostic test for phenols & enols!"
        ],
        {
          formulas: [f("Cumene Process", "\\text{PhCH(CH}_3)_2 \\xrightarrow{1.\\,\\text{O}_2\\; 2.\\,\\text{H}_3\\text{O}^+} \\text{PhOH} + \\text{CH}_3\\text{COCH}_3")],
          trap: "Forgetting that **Acetone** is the co-product of the Cumene process!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Phenol", "PYQ"]
        }
      ),
      fc(
        "Phenol Electrophilic Substitution: Solvent Control!",
        "Phenol Reactions",
        "Contrast phenol nitration (dil. vs conc. $\\text{HNO}_3$) and bromination ($\\text{Br}_2/\\text{CS}_2$ vs $\\text{Br}_2/\\text{H}_2\\text{O}$).",
        "**Bromination**: in **non-polar $\\text{CS}_2 / \\text{CHCl}_3$ ($273\\,\\text{K}$)** $\\to$ **monobromination** (**p-bromophenol** major, no Lewis acid needed!); in **polar $\\text{H}_2\\text{O}$ (bromine water)** $\\to$ phenoxide ion forms $\\implies$ instant **WHITE PPT of 2,4,6-tribromophenol**! **Nitration**: **dil. $\\text{HNO}_3$ ($298\\,\\text{K}$)** $\\to$ o-nitrophenol (steam-volatile!) + p-nitrophenol; **conc. $\\text{HNO}_3$** $\\to$ **Picric acid (2,4,6-trinitrophenol)** (poor yield due to oxidation; better yield by sulfonating phenol FIRST, then nitrating!).",
        [
          "Why o-nitrophenol and p-nitrophenol are separated by **STEAM DISTILLATION**: o-nitrophenol has **intramolecular H-bonding** (lower BP, steam-volatile!), while p-nitrophenol has **intermolecular H-bonding** (associated, higher BP, less volatile!).",
          "Phenol + **Zn dust ($\\Delta$)** $\\to$ **Benzene** + $\\text{ZnO}$ (classic deoxygenation step in multistep JEE roadmaps!).",
          "Phenol + $\\text{Na}_2\\text{Cr}_2\\text{O}_7 / \\text{H}_2\\text{SO}_4 \\to$ **p-Benzoquinone** (conjugated diketone)."
        ],
        {
          formulas: [f("Solvent Switch", "\\text{Br}_2/\\text{CS}_2 \\to p\\text{-Br-PhOH};\\quad \\text{Br}_2/\\text{H}_2\\text{O} \\to \\text{2,4,6-Tribromophenol}\\downarrow")],
          trap: "Predicting monobromination with bromine water — aqueous $\\text{Br}_2$ ionizes phenol to super-activated phenoxide, giving **2,4,6-tribromophenol** white ppt!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Phenol", "High-Yield"]
        }
      ),
      fc(
        "Kolbe's Reaction & Reimer-Tiemann Reaction",
        "Named Phenol Reactions",
        "Write the exact reagents, electrophiles, and major products of Kolbe's reaction and Reimer-Tiemann reaction.",
        "1) **Kolbe's Reaction**: $\\text{PhOH} \\xrightarrow{\\text{NaOH}} \\text{PhONa} \\xrightarrow{1.\\,\\text{CO}_2\\;(400\\,\\text{K},\\,4\\text{--}7\\,\\text{atm})\\; 2.\\,\\text{H}^+}$ **Salicylic acid (2-hydroxybenzoic acid, ortho major!)** — electrophile is weak **$\\text{CO}_2$**! 2) **Reimer-Tiemann Reaction**: $\\text{PhOH} + \\text{CHCl}_3 + \\text{aq. NaOH} \\xrightarrow{\\text{H}^+}$ **Salicylaldehyde (2-hydroxybenzaldehyde, ortho major!)** — electrophile is neutral **dichlorocarbene ($\\text{:CCl}_2$)**!",
        [
          "If **$\\text{CCl}_4 + \\text{aq. NaOH}$** is used instead of $\\text{CHCl}_3$ in Reimer-Tiemann, the product is **Salicylic acid**!",
          "Acetylation of salicylic acid with $(\\text{CH}_3\\text{CO})_2\\text{O}/\\text{H}^+$ yields **Aspirin (acetylsalicylic acid)**; esterification with $\\text{CH}_3\\text{OH}$ yields **Oil of Wintergreen (methyl salicylate)**!",
          "With $\\text{K}^+$ instead of $\\text{Na}^+$ in Kolbe's reaction at higher $T$, para-hydroxybenzoic acid becomes major (smaller $\\text{Na}^+$ chelates ortho $\\text{CO}_2$!)."
        ],
        {
          formulas: [f("RT Electrophile", "\\text{CHCl}_3 + \\text{OH}^- \\rightarrow \\text{:CCl}_2\\;(\\text{neutral singlet carbene})"), f("Kolbe", "\\text{PhONa} + \\text{CO}_2 \\xrightarrow{\\text{H}^+} o\\text{-HO-C}_6\\text{H}_4\\text{COOH}")],
          trap: "Saying the electrophile in Reimer-Tiemann is $\\text{CCl}_3^-$ — $\\text{CCl}_3^-$ loses $\\text{Cl}^-$ to form neutral **dichlorocarbene ($\\text{:CCl}_2$)**, which is the actual electrophile!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Named Reactions", "High-Yield"]
        }
      ),
      fc(
        "Williamson Ether Synthesis & Its $3^\\circ$-Halide Trap",
        "Ether Preparation",
        "State the mechanism of Williamson Ether Synthesis and the exact rule for choosing $\\text{R-O}^-$ vs $\\text{R}'\\text{-X}$ to make unsymmetrical ethers.",
        "$\\text{R-O}^-\\text{Na}^+ + \\text{R}'\\text{-X} \\xrightarrow{S_N 2} \\text{R-O-R}' + \\text{NaX}$. Because it is strictly **$S_N 2$**, the **alkyl halide $\\text{R}'\\text{-X}$ MUST be $1^\\circ$ (or $\\text{CH}_3\\text{X}$)**, while the **alkoxide $\\text{R-O}^-$** can be $1^\\circ, 2^\\circ,$ or $3^\\circ$!",
        [
          "CLASSIC JEE TRAP: To make **tert-butyl methyl ether** ($\\text{Me}_3\\text{C-O-CH}_3$), you MUST react **$\\text{Me}_3\\text{C-O}^-\\text{Na}^+ + \\text{CH}_3\\text{Br}$**! Reversing to **$\\text{CH}_3\\text{O}^-\\text{Na}^+ + \\text{Me}_3\\text{C-Br}$** gives **$100\\%$ E2 elimination (isobutene, $\\text{(CH}_3)_2\\text{C=CH}_2$)** and ZERO ether!",
          "To make **anisole ($\text{Ph-O-CH}_3$)**, react **$\\text{PhO}^-\\text{Na}^+ + \\text{CH}_3\\text{I}$** (NEVER $\\text{CH}_3\\text{O}^- + \\text{PhBr}$, because $\\text{PhBr}$ resists $S_N 2$!).",
          "Acid dehydration of $1^\\circ$ ethanol with conc. $\\text{H}_2\\text{SO}_4$ is temperature-sensitive: **$413\\,\\text{K}$ $\\to$ diethyl ether** ($S_N 2$); **$443\\,\\text{K}$ $\\to$ ethene** (elimination!)."
        ],
        {
          formulas: [f("Correct Route", "\\text{Me}_3\\text{CO}^-\\text{Na}^+ + \\text{CH}_3\\text{Br} \\xrightarrow{S_N 2} \\text{Me}_3\\text{C-O-CH}_3"), f("Ethanol + H2SO4", "413\\,\\text{K} \\to \\text{Et}_2\\text{O},\\quad 443\\,\\text{K} \\to \\text{CH}_2\\text{=CH}_2")],
          trap: "Reacting a $3^\\circ$ alkyl halide with sodium methoxide in Williamson synthesis — it yields **alkene** via $E2$, NOT ether!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Williamson", "Trap"]
        }
      ),
      fc(
        "Cleavage of Ethers with $\\text{HI}$ ($S_N 2$ vs $S_N 1$ Switch!)",
        "Ether Reactions",
        "Predict the exact products when unsymmetrical ethers (aliphatic $1^\\circ/2^\\circ$, $3^\\circ$/benzylic/allylic, and aryl-alkyl) react with 1 eq cold $\\text{HI}$.",
        "1) **Both groups $1^\\circ / 2^\\circ$** (e.g. $\\text{CH}_3\\text{-O-CH}_2\\text{CH}_3$): **$S_N 2$** — $\\text{I}^-$ attacks the **SMALLER / less hindered** alkyl group $\\implies$ **$\\text{CH}_3\\text{I} + \\text{CH}_3\\text{CH}_2\\text{OH}$**! 2) **One group is $3^\\circ$, benzylic, or allylic** (e.g. $\\text{Me}_3\\text{C-O-CH}_3$ or $\\text{PhCH}_2\\text{-O-CH}_3$): **$S_N 1$** (stable carbocation!) — $\\text{I}^-$ goes to the **$3^\\circ$/benzylic** group $\\implies$ **$\\text{Me}_3\\text{C-I} + \\text{CH}_3\\text{OH}$**! 3) **Alkyl aryl ether** (anisole, $\\text{Ph-O-CH}_3$): strong $\\text{Ph-O}$ partial double bond NEVER breaks $\\implies$ ALWAYS gives **Phenol ($\\text{PhOH}$) + $\\text{CH}_3\\text{I}$**!",
        [
          "With **EXCESS hot $\\text{HI}$**, aliphatic alcohols convert further to alkyl iodides (giving $2\\text{ R-I}$), whereas **phenol STILL does NOT react** with excess $\\text{HI}$ (stops at $\\text{PhOH} + \\text{RI}$)!",
          "Reactivity of HX toward ether cleavage: **$\\text{HI} > \\text{HBr} > \\text{HCl}$**.",
          "Anhydrous **$\text{HI}$ in non-polar solvent** can shift some $3^\\circ$ cases, but in standard NCERT aqueous/cold $\\text{HI}$, $3^\\circ$/benzylic/allylic ALWAYS follow $S_N 1$!"
        ],
        {
          formulas: [f("SN2 vs SN1 HI Switch", "1^\\circ\\text{-O-}2^\\circ \\xrightarrow{S_N 2} 1^\\circ\\text{-I};\\quad 3^\\circ\\text{-O-}1^\\circ \\xrightarrow{S_N 1} 3^\\circ\\text{-I};\\quad \\text{Ph-O-R} \\to \\text{PhOH} + \\text{RI}")],
          trap: "Giving $\\text{CH}_3\\text{I} + t\\text{-BuOH}$ for tert-butyl methyl ether + $\\text{HI}$ — the stable $3^\\circ$ carbocation switches the pathway to $S_N 1$, giving **$t\\text{-BuI} + \\text{CH}_3\\text{OH}$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ethers", "High-Yield"]
        }
      ),
      fc(
        "Pinacol-Pinacolone Rearrangement & Periodic Acid Cleavage",
        "Diols",
        "State the mechanism & migratory aptitude of Pinacol-Pinacolone rearrangement and the cleavage rule for $\\text{HIO}_4$ / $\\text{Pb(OAc)}_4$.",
        "**Pinacol-Pinacolone**: vicinal diol + $\\text{H}^+$ $\\to$ protonates the $-\\text{OH}$ that forms the **MORE stable carbocation** $\\to$ 1,2-shift (**migratory aptitude: $\\text{H} > \\text{Ph (EDG)} > \\text{Ph} > 3^\\circ > 2^\\circ > 1^\\circ > \\text{Me}$**) $\\to$ ketone (pinacolone)! **Periodic acid ($\\text{HIO}_4$)** / $\\text{Pb(OAc)}_4$: cleaves **vicinal** $-\\text{OH}/\\text{C=O}$ bonds ($1\\,\\text{mol HIO}_4$ per C–C bond broken!): $-\\text{CH}_2\\text{OH} \\to \\text{HCHO}$; $-\\text{CH(OH)}- \\to \\text{HCOOH}$ (if flanked by two cleaved bonds!) or $\\text{RCHO}$ (if one!); $-\\text{C(=O)}- \\to \\text{CO}_2$ (if both sides cleaved!).",
        [
          "Example: **Glycerol** ($\\text{HOCH}_2\\text{-CH(OH)-CH}_2\\text{OH}$) consumes **$2\\,\\text{mol HIO}_4$** to yield **$2\\,\\text{HCHO} + 1\\,\\text{HCOOH}$**!",
          "Example: **Glucose** ($5$ adjacent C–C bonds between C1–C6) consumes **$5\\,\\text{mol HIO}_4$** to yield **$5\\,\\text{HCOOH} + 1\\,\\text{HCHO}$**!",
          "In unsymmetrical pinacols, ALWAYS form the most stable carbocation FIRST (e.g. next to two Ph groups), then migrate the best migrating group from the adjacent carbon!"
        ],
        {
          formulas: [f("Glycerol + 2 HIO4", "\\text{Glycerol} + 2\\text{HIO}_4 \\rightarrow 2\\text{HCHO} + \\text{HCOOH}")],
          trap: "Choosing the migrating group BEFORE deciding which $-\\text{OH}$ leaves — always leave from the carbon forming the **MOST STABLE carbocation** first!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Diols", "PYQ"]
        }
      ),
      fc(
        "Phenol Acidity & Fries / Coupling Reactions",
        "Phenol Reactions",
        "Rank substituted phenols in acidity and state the products of Azo Coupling and Fries Rearrangement.",
        "Phenol ($pK_a \\approx 10$) is much more acidic than alcohols ($16$) due to resonance-stabilized phenoxide, yet weaker than $\\text{H}_2\\text{CO}_3$ ($6.35$). EWG ($-\\text{NO}_2, -\\text{CN}, -\\text{X}$) increases acidity; EDG ($-\\text{CH}_3, -\\text{OCH}_3$) decreases acidity. **Azo Coupling**: $\\text{PhN}_2^+\\text{Cl}^- + \\text{PhOH} \\xrightarrow{\\text{weak base, pH 9--10, }0\\text{--}5^\\circ\\text{C}}$ **p-hydroxyazobenzene (ORANGE dye!)**. **Fries Rearrangement**: phenyl acetate ($\\text{PhOCOCH}_3$) + anhyd. $\\text{AlCl}_3$ $\\to$ **o-hydroxyacetophenone** (high $T$) + **p-hydroxyacetophenone** (low $T$)!",
        [
          "Watch **m-methoxyphenol** vs **p-methoxyphenol** vs **phenol**: at meta, $-\\text{OCH}_3$ exerts ONLY $-I$ (no $+M$!), so **m-methoxyphenol $>$ phenol $>$ p-methoxyphenol**!",
          "Watch **m-nitrophenol** vs **o-/p-nitrophenol**: **p-nitrophenol $>$ o-nitrophenol (intra H-bond!) $>$ m-nitrophenol $>$ phenol**!",
          "Why phenol couples in weakly **ALKALINE** medium (pH 9–10): converts phenol into super-activated phenoxide $\\text{PhO}^-$ (too high pH destroys $\\text{PhN}_2^+$ into unreactive diazotate!)."
        ],
        {
          formulas: [f("Methoxyphenol Acidity", "m\\text{-OMe} > \\text{Phenol} > p\\text{-OMe}")],
          trap: "Putting phenol above m-methoxyphenol — at the meta position, $-\\text{OMe}$ cannot donate by $+M$ and only withdraws by $-I$, making **m-methoxyphenol MORE acidic than phenol**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Phenol", "Trap"]
        }
      ),
      fc(
        "Ethers: Peroxide Hazard & Electrophilic Substitution of Anisole",
        "Ethers",
        "State why old ether bottles are explosive and the exact EAS products of Anisole ($\\text{Ph-OCH}_3$).",
        "Ethers slowly auto-oxidize in air + light to form explosive **hydroperoxides** (detected by red color with $\\text{FeSO}_4 + \\text{KSCN}$ or $\\text{I}_2$ from $\\text{KI}$; removed by shaking with $\\text{FeSO}_4$!). In **Anisole**, $-\\text{OCH}_3$ is a strong **$+M$ activating o,p-director**: $\\text{Br}_2$ in ethanoic acid (even WITHOUT $\\text{FeBr}_3$!) gives **$90\\%$ p-bromoanisole**; nitration & Friedel-Crafts give **para** as major product!",
        [
          "Ethers have a slightly bent $\\text{C-O-C}$ angle ($\\sim 111.7^\\circ$ in methoxymethane, slightly wider than $109.5^\\circ$ due to bulky R-group repulsion) and small net dipole moment.",
          "Boiling points of ethers are MUCH LOWER than isomeric alcohols (no intermolecular H-bonding in ethers!) and close to alkanes of similar molar mass.",
          "Ethers are miscible/soluble in water (nearly as much as alcohols of similar mass) because ether oxygen CAN accept H-bonds from water!"
        ],
        {
          formulas: [f("Anisole + Br2/AcOH", "\\text{PhOCH}_3 + \\text{Br}_2 \\xrightarrow{\\text{CH}_3\\text{COOH}} p\\text{-Br-C}_6\\text{H}_4\\text{OCH}_3\\;(90\\%)")],
          trap: "Saying ethers are insoluble in water because they cannot H-bond — ethers cannot H-bond with EACH OTHER (low BP), yet they DO H-bond with WATER!",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["Ethers", "NCERT"]
        }
      ),
      fc(
        "Fermentation of Ethanol & Denatured Alcohol",
        "Industrial Alcohols",
        "Write the two enzymatic steps of ethanol fermentation from molasses and the reagents used to denature commercial alcohol.",
        "1) $\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} + \\text{H}_2\\text{O} \\xrightarrow{\\text{Invertase}} \\text{C}_6\\text{H}_{12}\\text{O}_6\\text{ (glucose)} + \\text{C}_6\\text{H}_{12}\\text{O}_6\\text{ (fructose)}$. 2) $\\text{C}_6\\text{H}_{12}\\text{O}_6 \\xrightarrow{\\text{Zymase}} 2\\text{C}_2\\text{H}_5\\text{OH} + 2\\text{CO}_2$ (anaerobic — air oxidizes ethanol to acetic acid!). **Denatured alcohol**: commercial ethanol made unfit for drinking by adding **$\\text{CuSO}_4$** (blue color) and **pyridine** (foul smell) (or methanol)!",
        [
          "Both **invertase** and **zymase** are present in yeast; fermentation stops automatically when ethanol reaches $\\sim 14\\%$ (inhibits zymase!).",
          "Rectified spirit $= 95.6\\%$ ethanol + $4.4\\%$ water (minimum-boiling azeotrope); Power alcohol = petrol + ethanol + benzene.",
          "Absolute ($100\\%$) ethanol is obtained from rectified spirit by azeotropic distillation with benzene."
        ],
        {
          formulas: [f("Fermentation", "\\text{Sucrose} \\xrightarrow{\\text{Invertase}} \\text{Glucose+Fructose} \\xrightarrow{\\text{Zymase}} \\text{EtOH} + \\text{CO}_2")],
          trap: "Swapping Invertase (hydrolyzes sucrose) and Zymase (ferments glucose/fructose to ethanol)!",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["NCERT", "Alcohols"]
        }
      )
    ],
    notes: [
      note(
        "Alcohols: Preparation, Tests & Oxidation",
        [
          "Grignard: $\\text{HCHO} \\to 1^\\circ$, $\\text{RCHO} \\to 2^\\circ$, ketone/ester $\\to 3^\\circ$, epoxide $\\to 1^\\circ (+2\\text{C})$. $\\text{NaBH}_4$ reduces only aldehydes/ketones/acid chlorides; $\\text{LiAlH}_4$ reduces acids/esters/amides too.",
          "Lucas test ($\\text{HCl/ZnCl}_2$): $3^\\circ$ immediate, $2^\\circ$ $5\\,\\text{min}$, $1^\\circ$ none at room $T$. Victor Meyer: $1^\\circ$ Red, $2^\\circ$ Blue, $3^\\circ$ Colorless (RBC).",
          "Oxidation: PCC stops $1^\\circ$ at aldehyde; hot Cu ($573\\,\\text{K}$) gives $1^\\circ \\to$ aldehyde, $2^\\circ \\to$ ketone, **$3^\\circ \\to$ alkene**.",
          "Pinacol-Pinacolone: form most stable carbocation first, then 1,2-shift ($\\text{H} > \\text{Ph} > \\text{alkyl}$); $\\text{HIO}_4$ cleaves vicinal diols (glycerol $\\to 2\\text{HCHO} + \\text{HCOOH}$)."
        ],
        {
          highYield: true,
          values: [v("Cu at 573 K (3 deg)", "Dehydration to Alkene"), v("Victor Meyer Colors", "1 deg Red, 2 deg Blue, 3 deg Colorless")],
          formulas: [f("Lucas Order", "3^\\circ > 2^\\circ > 1^\\circ")]
        }
      ),
      note(
        "Phenols: Cumene Prep, Acidity & Named Reactions",
        [
          "Cumene process: cumene $\\xrightarrow{\\text{O}_2,\\;\\text{H}_3\\text{O}^+}$ **phenol + acetone**; neutral $\\text{FeCl}_3$ gives violet color; Zn dust ($\\Delta$) gives benzene.",
          "Solvent switch: $\\text{Br}_2/\\text{CS}_2 \\to$ p-bromophenol; $\\text{Br}_2/\\text{H}_2\\text{O} \\to$ white ppt of **2,4,6-tribromophenol**. Dil. $\\text{HNO}_3 \\to$ o/p-nitrophenol (separated by steam distillation); conc. $\\text{HNO}_3 \\to$ picric acid.",
          "Kolbe ($\\text{PhONa} + \\text{CO}_2, \\text{H}^+$) $\\to$ **salicylic acid**; Reimer-Tiemann ($\\text{CHCl}_3/\\text{NaOH}$, electrophile **$\\text{:CCl}_2$**) $\\to$ **salicylaldehyde**; Azo coupling (pH 9–10) $\\to$ orange dye.",
          "Acidity traps: $p\\text{-NO}_2 > o\\text{-NO}_2 > m\\text{-NO}_2 > \\text{PhOH}$; **$m\\text{-OMe} > \\text{PhOH} > p\\text{-OMe}$**."
        ],
        {
          highYield: true,
          values: [v("RT Electrophile", "Neutral :CCl2"), v("Cumene Co-Product", "Acetone")],
          formulas: [f("Bromine Water", "\\text{PhOH} + 3\\text{Br}_2(aq) \\rightarrow \\text{2,4,6-Tribromophenol}\\downarrow")]
        }
      ),
      note(
        "Ethers: Williamson Synthesis & HI Cleavage",
        [
          "Williamson ($S_N 2$): alkyl halide MUST be $1^\\circ$/Me; alkoxide can be $3^\\circ$ (using $3^\\circ$ halide gives **E2 alkene**!). Ethanol + conc. $\\text{H}_2\\text{SO}_4$: $413\\,\\text{K} \\to$ ether, $443\\,\\text{K} \\to$ ethene.",
          "HI cleavage: $1^\\circ/2^\\circ$ ether ($S_N 2$) $\\Rightarrow \\text{I}^-$ goes to **smaller** group; $3^\\circ$/benzylic/allylic ether ($S_N 1$) $\\Rightarrow \\text{I}^-$ goes to **$3^\\circ$/benzylic** group; anisole ALWAYS gives **$\\text{PhOH} + \\text{CH}_3\\text{I}$**!",
          "Anisole EAS gives para-isomer major ($\\text{Br}_2$/AcOH without catalyst $\\to 90\\%$ p-bromoanisole)."
        ],
        {
          highYield: true,
          values: [v("t-Bu-O-Me + HI", "t-BuI + MeOH (SN1!)"), v("Ethanol + H2SO4", "413 K Ether / 443 K Ethene")],
          formulas: [f("Anisole + HI", "\\text{Ph-O-CH}_3 + \\text{HI} \\rightarrow \\text{PhOH} + \\text{CH}_3\\text{I}")]
        }
      )
    ],
    mindMap: [
      branch("Alcohols", "Prep, Lucas/VM tests & oxidation", [
        ["Prep & Reduction", "Grignard HCHO(1), RCHO(2), RCOR(3); NaBH4 selective", "", true],
        ["Tests & Cu/573K", "Lucas 3>2>1; VM RBC; Cu/573K 3 deg -> alkene", "", true]
      ]),
      branch("Phenols", "Cumene, solvent control & named rxns", [
        ["Prep & EAS", "Cumene -> PhOH + acetone; Br2/H2O -> 2,4,6-tribromo ppt", "", true],
        ["Kolbe & RT", "Kolbe -> salicylic acid; RT (:CCl2) -> salicylaldehyde", "", true]
      ]),
      branch("Ethers", "Williamson & HI cleavage switch", [
        ["Williamson", "SN2: 1 deg RX + 3 deg RO-; 3 deg RX gives E2 alkene", "", true],
        ["HI Cleavage", "1/2 deg (SN2: small-I); 3 deg/benzyl (SN1: 3 deg-I); PhOR -> PhOH", "", true]
      ])
    ]
  }
];

export default PACK;