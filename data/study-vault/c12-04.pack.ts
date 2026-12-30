import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "principles-related-to-practical-chemistry",
    overview: "Preliminary dry heating & flame tests, Group I-VI cation analysis & confirmatory tests, dilute/conc. acid anion tests, brown ring & chromyl chloride, Lassaigne's tests, organic functional group detection, volumetric redox titrations, and NCERT inorganic/organic preparations.",
    flashcards: [
      fc(
        "Preliminary Dry Heating & Flame Tests",
        "Qualitative Salt Analysis",
        "Summarize key NCERT dry-heating residue colors and characteristic Bunsen flame colors of common cations.",
        "Dry heating: **ZnO** is **yellow when hot, white when cold**; **PbO** is reddish-brown hot, yellow cold; nitrates give brown $\\text{NO}_2$ fumes; ammonium salts sublime or release $\\text{NH}_3$. Flame colors: **Na** golden yellow, **K** lilac/violet (blue through cobalt glass), **Ca** brick red, **Sr** crimson red, **Ba** apple green, **Cu** bluish-green.",
        [
          "Be and Mg impart **NO flame color** because their valence electrons are too tightly held for a Bunsen flame to excite.",
          "Decrepitation (crackling sound on heating) is characteristic of crystals trapping water mechanically, like $\\text{NaCl}, \\text{KBr}, \\text{Pb(NO}_3)_2$.",
          "Ammonium chloride ($\\text{NH}_4\\text{Cl}$) sublimes leaving no residue, while $\\text{NH}_3$ forms dense white fumes with a glass rod dipped in conc. $\\text{HCl}$."
        ],
        {
          formulas: [f("Flame Test Map", "\\text{Ca}:\\text{Brick red},\\; \\text{Sr}:\\text{Crimson},\\; \\text{Ba}:\\text{Apple green},\\; \\text{Cu}:\\text{Bluish-green}")],
          trap: "Mixing up **ZnO** (yellow hot, **white** cold) with **PbO** (brown hot, yellow cold), or confusing brick red (Ca) with crimson red (Sr).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Salt Analysis", "NCERT"]
        }
      ),
      fc(
        "Cation Groups I & II (Low [S2-] Control)",
        "Qualitative Salt Analysis",
        "State the group reagents, precipitates, and Group IIa vs IIb separation for Analytical Groups I and II.",
        "**Group I** (dil. $\\text{HCl}$): white chlorides **$\\text{AgCl}, \\text{Hg}_2\\text{Cl}_2, \\text{PbCl}_2$** ($\\text{PbCl}_2$ is soluble in hot water, so $\\text{Pb}^{2+}$ also appears in Group II!). **Group II** ($\\text{H}_2\\text{S}$ in **dil. HCl**, low $[\\text{S}^{2-}]$): **$\\text{HgS, PbS, CuS}$ (black), $\\text{Bi}_2\\text{S}_3$ (brown/black), $\\text{CdS}$ (yellow), $\\text{As}_2\\text{S}_3, \\text{SnS}_2$ (yellow), $\\text{Sb}_2\\text{S}_3$ (orange), $\\text{SnS}$ (brown)**.",
        [
          "Common-ion effect: **dil. HCl** supplies $\\text{H}^+$, suppressing ionization of weak $\\text{H}_2\\text{S}$ so $[\\text{S}^{2-}]$ stays low — only low-$K_{sp}$ Group II sulfides precipitate, keeping Group IV sulfides ($\\text{ZnS, NiS, CoS, MnS}$) in solution!",
          "Group IIb sulfides ($\\text{As, Sb, Sn}$) **DISSOLVE in yellow ammonium sulfide** $(\\text{NH}_4)_2\\text{S}_2$ forming soluble thio-salts, whereas Group IIa sulfides ($\\text{Hg, Pb, Bi, Cu, Cd}$) stay insoluble.",
          "$\\text{AgCl}$ dissolves in aqueous $\\text{NH}_3$ forming $[\\text{Ag(NH}_3)_2]^+$; $\\text{PbCl}_2$ crystallizes as shining needles on cooling hot water and gives yellow $\\text{PbI}_2$ / $\\text{PbCrO}_4$."
        ],
        {
          formulas: [f("Group II Sulfide Suppression", "[\\text{S}^{2-}] = \\frac{K_{a1}K_{a2}[\\text{H}_2\\text{S}]}{[\\text{H}^+]^2}")],
          trap: "Forgetting that **$\\text{Pb}^{2+}$** belongs to **BOTH Group I and Group II** because $\\text{PbCl}_2$ is appreciably soluble in water at room/warm temperatures.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Cations", "High-Yield"]
        }
      ),
      fc(
        "Cation Groups III & IV (Common-Ion [OH-] Control)",
        "Qualitative Salt Analysis",
        "State the exact reagents and precipitate colors for Analytical Groups III and IV, and explain why $\\text{NH}_4\\text{Cl}$ is added first.",
        "**Group III** (**$\\text{NH}_4\\text{Cl} + \\text{NH}_4\\text{OH}$**): **$\\text{Fe(OH)}_3$** (reddish-brown), **$\\text{Al(OH)}_3$** (white gelatinous, soluble in excess $\\text{NaOH}$ as $[\\text{Al(OH)}_4]^-$), **$\\text{Cr(OH)}_3$** (green). **Group IV** ($\\text{H}_2\\text{S}$ in **$\\text{NH}_4\\text{Cl} + \\text{NH}_4\\text{OH}$**, high $[\\text{S}^{2-}]$): **$\\text{ZnS}$** (dirty white), **$\\text{MnS}$** (buff / flesh-pink), **$\\text{NiS}$** (black), **$\\text{CoS}$** (black).",
        [
          "Common-ion rule: **$\\text{NH}_4\\text{Cl}$** suppresses dissociation of weak $\\text{NH}_4\\text{OH}$ so $[\\text{OH}^-]$ precipitates only low-$K_{sp}$ trivalent Group III hydroxides, preventing premature $\\text{Mg(OH)}_2$ or $\\text{Mn(OH)}_2$ precipitation!",
          "Always boil the Group II filtrate to **expel $\\text{H}_2\\text{S}$** and add a few drops of **conc. $\\text{HNO}_3$** to oxidize $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$ before Group III precipitation.",
          "$\\text{NiS}$ and $\\text{CoS}$ do not dissolve in dil. HCl after precipitation — they require aqua regia."
        ],
        {
          formulas: [f("Group III Colors", "\\text{Fe(OH)}_3:\\text{Red-brown},\\; \\text{Al(OH)}_3:\\text{White},\\; \\text{Cr(OH)}_3:\\text{Green}"), f("Group IV Colors", "\\text{ZnS}:\\text{Dirty white},\\; \\text{MnS}:\\text{Buff/pink},\\; \\text{NiS/CoS}:\\text{Black}")],
          trap: "Adding $\\text{NH}_4\\text{OH}$ without $\\text{NH}_4\\text{Cl}$ in Group III (precipitates $\\text{Mg(OH)}_2$ and Group IV hydroxides falsely) or forgetting to oxidize $\\text{Fe}^{2+}$ to $\\text{Fe}^{3+}$ first.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Cations", "High-Yield"]
        }
      ),
      fc(
        "Cation Groups V, VI & Classic Confirmatory Tests",
        "Qualitative Salt Analysis",
        "State Group V & VI reagents and the confirmatory tests for $\\text{Ni}^{2+}, \\text{Fe}^{3+}, \\text{Cu}^{2+}, \\text{Mg}^{2+},$ and $\\text{NH}_4^+$.",
        "**Group V** ($(\\text{NH}_4)_2\\text{CO}_3$ in $\\text{NH}_4\\text{Cl} + \\text{NH}_4\\text{OH}$): white carbonates **$\\text{BaCO}_3, \\text{SrCO}_3, \\text{CaCO}_3$** (separate via $\\text{K}_2\\text{CrO}_4 \\to$ yellow $\\text{BaCrO}_4$, $(\\text{NH}_4)_2\\text{SO}_4 \\to$ white $\\text{SrSO}_4$, $(\\text{NH}_4)_2\\text{C}_2\\text{O}_4 \\to$ white $\\text{CaC}_2\\text{O}_4$). **Group VI**: **$\\text{Mg}^{2+}$** $+ \\text{Na}_2\\text{HPO}_4/\\text{NH}_4\\text{OH} \\to$ white $\\text{Mg(NH}_4)\\text{PO}_4$. **Group 0**: **$\\text{NH}_4^+$** + **Nessler's reagent** ($\\text{K}_2[\\text{HgI}_4]/\\text{KOH}$) $\\to$ **brown ppt**.",
        [
          "**$\\text{Ni}^{2+}$** + dimethylglyoxime (dmg) in $\\text{NH}_4\\text{OH}$ $\\to$ **rosy-red / scarlet ppt** of square-planar $[\\text{Ni(dmg)}_2]$.",
          "**$\\text{Fe}^{3+}$** + $\\text{K}_4[\\text{Fe(CN)}_6]$ $\\to$ **Prussian blue** $\\text{Fe}_4[\\text{Fe(CN)}_6]_3$; + $\\text{KSCN}$ $\\to$ **blood-red** $[\\text{Fe(SCN)}]^{2+}$.",
          "**$\\text{Cu}^{2+}$** + excess $\\text{NH}_4\\text{OH}$ $\\to$ deep blue $[\\text{Cu(NH}_3)_4]^{2+}$; + $\\text{K}_4[\\text{Fe(CN)}_6]$ in acetic acid $\\to$ **chocolate-brown ppt** $\\text{Cu}_2[\\text{Fe(CN)}_6]$!"
        ],
        {
          formulas: [f("Nessler Reaction", "\\text{NH}_4^+ + 2[\\text{HgI}_4]^{2-} + 4\\text{OH}^- \\rightarrow \\text{HgO}\\cdot\\text{Hg(NH}_2)\\text{I}\\downarrow + 7\\text{I}^- + 3\\text{H}_2\\text{O}"), f("Cu2+ Confirmatory", "2\\text{Cu}^{2+} + [\\text{Fe(CN)}_6]^{4-} \\rightarrow \\text{Cu}_2[\\text{Fe(CN)}_6]\\downarrow")],
          trap: "Using $\\text{K}_3[\\text{Fe(CN)}_6]$ for **Prussian blue** with $\\text{Fe}^{3+}$ — $\\text{Fe}^{3+}$ gives Prussian blue with **$\\text{K}_4[\\text{Fe(CN)}_6]$** (ferrocyanide), whereas $\\text{Fe}^{2+}$ gives **Turnbull's blue** with $\\text{K}_3[\\text{Fe(CN)}_6]$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Confirmatory", "PYQ"]
        }
      ),
      fc(
        "Dilute Acid Group Anions (CO3^2-, SO3^2-, S^2-, NO2-, AcO-)",
        "Anion Analysis",
        "State the gas evolved with dil. $\\text{H}_2\\text{SO}_4$/HCl and the distinguishing test for $\\text{CO}_3^{2-}, \\text{SO}_3^{2-}, \\text{S}^{2-}, \\text{NO}_2^-,$ and $\\text{CH}_3\\text{COO}^-$.",
        "**$\\text{CO}_3^{2-}$**: $\\text{CO}_2$ (turns lime water milky; excess clears milkiness). **$\\text{SO}_3^{2-}$**: pungent $\\text{SO}_2$ (turns lime water milky **AND turns acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ paper green**!). **$\\text{S}^{2-}$**: rotten-egg $\\text{H}_2\\text{S}$ (blackens lead acetate paper **PbS**; gives **violet** color with alkaline sodium nitroprusside!). **$\\text{NO}_2^-$**: **brown $\\text{NO}_2$ fumes** (turns **KI + starch paper blue** immediately!). **$\\text{CH}_3\\text{COO}^-$**: vinegar smell on $\\text{KHSO}_4$/dil. acid; **neutral $\\text{FeCl}_3 \\to$ blood-red** (decolorizes/precipitates on boiling!).",
        [
          "Distinguishing **$\\text{CO}_2$ vs $\\text{SO}_2$**: pass gas through acidified $\\text{K}_2\\text{Cr}_2\\text{O}_7$ — only $\\text{SO}_2$ reduces orange $\\text{Cr}_2\\text{O}_7^{2-}$ to green $\\text{Cr}^{3+}$.",
          "Distinguishing **$\\text{NO}_2^-$ vs $\\text{NO}_3^-$**: $\\text{NO}_2^-$ gives brown fumes with **dilute acid alone**, whereas $\\text{NO}_3^-$ needs **conc. $\\text{H}_2\\text{SO}_4$** (+ Cu turnings).",
          "Nitroprusside test for sulfide: $\\text{Na}_2\\text{S} + \\text{Na}_2[\\text{Fe(CN)}_5\\text{NO}] \\to \\text{Na}_4[\\text{Fe(CN)}_5\\text{NOS}]$ (purple/violet)."
        ],
        {
          formulas: [f("SO2 Dichromate", "\\text{Cr}_2\\text{O}_7^{2-} + 3\\text{SO}_2 + 2\\text{H}^+ \\rightarrow 2\\text{Cr}^{3+}\\;(\\text{green}) + 3\\text{SO}_4^{2-} + \\text{H}_2\\text{O}")],
          trap: "Assuming lime-water milkiness alone proves $\\text{CO}_3^{2-}$ — **$\\text{SO}_3^{2-}$ ($\text{SO}_2$)** also turns lime water milky as $\\text{CaSO}_3$, so always test with $\\text{K}_2\\text{Cr}_2\\text{O}_7$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Anions", "High-Yield"]
        }
      ),
      fc(
        "Conc. H2SO4 Anions: Halides, Chromyl Chloride & Brown Ring",
        "Anion Analysis",
        "Summarize the conc. $\\text{H}_2\\text{SO}_4$ tests for $\\text{Cl}^-, \\text{Br}^-, \\text{I}^-, \\text{NO}_3^-$, including chromyl chloride and brown ring exceptions.",
        "**$\\text{Cl}^-$**: pungent $\\text{HCl}$ (dense white fumes with $\\text{NH}_3$); **chromyl chloride test** ($+\\text{K}_2\\text{Cr}_2\\text{O}_7 + \\text{conc. H}_2\\text{SO}_4, \\Delta$) $\\to$ red **$\\text{CrO}_2\\text{Cl}_2$** vapours $\\xrightarrow{\\text{NaOH}}$ yellow $\\text{Na}_2\\text{CrO}_4 \\xrightarrow{\\text{Pb(OAc)}_2}$ yellow **$\\text{PbCrO}_4\\downarrow$** (**FAILS for covalent/insoluble chlorides $\\text{HgCl}_2, \\text{AgCl}, \\text{PbCl}_2, \\text{SnCl}_2$!**). **$\\text{Br}^-$**: reddish-brown $\\text{Br}_2$ (**brown** $\\text{CCl}_4/\\text{CHCl}_3$ layer). **$\\text{I}^-$**: violet $\\text{I}_2$ (**violet** $\\text{CCl}_4$ layer, blue with starch). **$\\text{NO}_3^-$**: **Brown Ring test** (fresh $\\text{FeSO}_4$ + slow conc. $\\text{H}_2\\text{SO}_4$ down wall) $\\to$ **$[\\text{Fe(H}_2\\text{O)}_5\\text{NO}]^{2+}$**!",
        [
          "Oxidation state of Fe in the brown ring complex **$[\\text{Fe(H}_2\\text{O)}_5\\text{NO}]^{2+}$** is **$+1$** (with $\\text{NO}^+$, $3$ unpaired electrons, $\\mu = 3.87\\,\\text{BM}$).",
          "Oxalate (**$\\text{C}_2\\text{O}_4^{2-}$**) with conc. $\\text{H}_2\\text{SO}_4$ releases **$\\text{CO} + \\text{CO}_2$** ($\\text{CO}$ burns with a blue flame).",
          "Shake-out warning: shaking the brown ring tube mixes acid and generates heat, decomposing the unstable nitrosyl complex."
        ],
        {
          formulas: [f("Chromyl Chloride", "4\\text{NaCl} + \\text{K}_2\\text{Cr}_2\\text{O}_7 + 3\\text{H}_2\\text{SO}_4 \\rightarrow 2\\text{CrO}_2\\text{Cl}_2 + \\text{K}_2\\text{SO}_4 + 2\\text{Na}_2\\text{SO}_4 + 3\\text{H}_2\\text{O}"), f("Brown Ring", "[\\text{Fe(H}_2\\text{O)}_5\\text{NO}]^{2+}\\;(\\text{Fe}=+1)")],
          trap: "Using the chromyl chloride test on **$\\text{HgCl}_2, \\text{AgCl},$ or $\\text{PbCl}_2$** — they do not give red $\\text{CrO}_2\\text{Cl}_2$ vapours!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Anions", "PYQ"]
        }
      ),
      fc(
        "Special Anions (SO4^2-, PO4^3-) & Borax Bead Colors",
        "Salt Analysis",
        "State the confirmatory tests for $\\text{SO}_4^{2-}$ and $\\text{PO}_4^{3-}$, and list oxidizing-flame borax bead colors.",
        "**$\\text{SO}_4^{2-}$**: $+\\text{BaCl}_2$ $\\to$ white **$\\text{BaSO}_4\\downarrow$** (**insoluble in conc. HCl & conc. $\\text{HNO}_3$**, unlike $\\text{BaSO}_3$ / $\\text{BaCO}_3$!). **$\\text{PO}_4^{3-}$**: warm with **conc. $\\text{HNO}_3$ + ammonium molybdate** $\\to$ **canary yellow ppt** of **$(\text{NH}_4)_3\\text{PO}_4\\cdot 12\\text{MoO}_3$**! **Borax bead colors (oxidizing flame)**: **$\\text{Co}^{2+}$** deep blue, **$\\text{Cu}^{2+}$** sky blue (red opaque in reducing flame!), **$\\text{Cr}^{3+}$** green, **$\\text{Mn}^{2+}$** violet/pink, **$\\text{Ni}^{2+}$** brown, **$\\text{Fe}^{3+}$** yellow (green in reducing flame!).",
        [
          "Note: **arsenate ($\text{AsO}_4^{3-}$)** also gives a yellow molybdate precipitate on boiling, so remove Group II cations first!",
          "To distinguish $\\text{BaSO}_4$ from $\\text{BaSO}_3$: add dil. $\\text{HCl}$ — $\\text{BaSO}_3$ dissolves evolving $\\text{SO}_2$, while $\\text{BaSO}_4$ stays untouched.",
          "In a borax bead test, colorless metal oxides ($\text{Al, Mg, Zn}$) give colorless beads."
        ],
        {
          formulas: [f("Phosphate Test", "\\text{Na}_2\\text{HPO}_4 + 12(\\text{NH}_4)_2\\text{MoO}_4 + 23\\text{HNO}_3 \\rightarrow (\\text{NH}_4)_3\\text{PO}_4\\cdot 12\\text{MoO}_3\\downarrow")],
          trap: "Assuming a white $\\text{Ba}^{2+}$ precipitate alone confirms $\\text{SO}_4^{2-}$ — always check insolubility in dil./conc. $\\text{HCl}$ to rule out $\\text{SO}_3^{2-}$ and $\\text{CO}_3^{2-}$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Salt Analysis", "NCERT"]
        }
      ),
      fc(
        "Lassaigne's Sodium Fusion Extract Tests",
        "Organic Qualitative",
        "Summarize Lassaigne's detection of Nitrogen, Sulfur, N+S together, and Halogens (plus why conc. $\\text{HNO}_3$ boiling is mandatory).",
        "Fuse organic sample with dry Na metal to form ionic **$\\text{NaCN}, \\text{Na}_2\\text{S}, \\text{NaSCN}, \\text{NaX}$**: 1) **N**: $+\\text{FeSO}_4$, boil, acidify with dil. $\\text{H}_2\\text{SO}_4$ (+ $\\text{FeCl}_3$) $\\to$ **Prussian blue $\\text{Fe}_4[\\text{Fe(CN)}_6]_3$**. 2) **S**: $+\\text{Na}_2[\\text{Fe(CN)}_5\\text{NO}]$ $\\to$ **violet $\\text{Na}_4[\\text{Fe(CN)}_5\\text{NOS}]$** (or $+\\text{Pb(OAc)}_2 \\to$ black $\\text{PbS}$). 3) **N + S**: $+\\text{Fe}^{3+}$ $\\to$ **blood-red $[\\text{Fe(SCN)}]^{2+}$**. 4) **X (Cl, Br, I)**: boil with **conc. $\\text{HNO}_3$** FIRST (expels $\\text{HCN}$ and $\\text{H}_2\\text{S}$!), then $+\\text{AgNO}_3 \\to$ $\\text{AgCl}$ (white, sol. $\\text{NH}_4\\text{OH}$), $\\text{AgBr}$ (pale yellow, partially sol.), $\\text{AgI}$ (yellow, insol.).",
        [
          "Hydrazine ($\\text{NH}_2\\text{NH}_2$) and $\\text{NH}_2\\text{OH}$ contain N but **NO carbon**, so they **FAIL Lassaigne's N test** (cannot form $\\text{NaCN}$!).",
          "Excess Na metal in an N+S compound splits $\\text{NaSCN}$ into $\\text{NaCN} + \\text{Na}_2\\text{S}$, giving separate N and S tests instead of blood-red!",
          "Diazonium salts lose $\\text{N}_2$ gas gently on heating and typically fail Lassaigne's N test."
        ],
        {
          formulas: [f("Blood Red Complex", "\\text{Fe}^{3+} + \\text{SCN}^- \\rightarrow [\\text{Fe(SCN)}]^{2+}")],
          trap: "Skipping the **conc. $\\text{HNO}_3$ boil** before adding $\\text{AgNO}_3$ — $\\text{CN}^-$ and $\\text{S}^{2-}$ precipitate falsely as white $\\text{AgCN}$ and black $\\text{Ag}_2\\text{S}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Lassaigne", "High-Yield"]
        }
      ),
      fc(
        "Organic Functional Group Tests I (Unsaturation, -OH, -COOH)",
        "Organic Qualitative",
        "State the reagent and positive observation for alkenes/alkynes, alcohols, phenols, and carboxylic acids.",
        "**Unsaturation** ($\\text{C=C}, \\text{C}\\equiv\\text{C}$): decolorizes **red-brown $\\text{Br}_2/\\text{CCl}_4$** AND purple **cold dil. alk. $\\text{KMnO}_4$ (Baeyer's)** to brown $\\text{MnO}_2$. **Alcohols ($-\\text{OH}$)**: Na metal ($\\text{H}_2\\uparrow$), **Ceric Ammonium Nitrate (CAN)** $\\to$ **red color**, **Lucas test** ($3^\\circ$ immediate, $2^\\circ$ 5 min, $1^\\circ$ none at room $T$). **Phenols**: **neutral $\\text{FeCl}_3 \\to$ violet/purple**, $\\text{Br}_2(aq) \\to$ white ppt. **Carboxylic acids**: **aq. $\\text{NaHCO}_3 \\to$ brisk $\\text{CO}_2$ effervescence** (plain phenol gives NO $\text{CO}_2$!).",
        [
          "Esterification test for $-\\text{COOH}$ or $-\\text{OH}$: warm with ethanol/acetic acid + trace conc. $\\text{H}_2\\text{SO}_4 \\to$ fruity smell.",
          "Victor Meyer test for alcohols: $1^\\circ$ blood-red, $2^\\circ$ blue, $3^\\circ$ colorless (**RBC**).",
          "Picric acid (2,4,6-trinitrophenol, $pK_a \\approx 0.4$) IS strong enough to liberate $\\text{CO}_2$ from $\\text{NaHCO}_3$ despite being a phenol!"
        ],
        {
          formulas: [f("NaHCO3 Test Cutoff", "pK_a(\\text{acid}) < pK_a(\\text{H}_2\\text{CO}_3) \\approx 6.35")],
          trap: "Using $\\text{NaHCO}_3$ to test for ordinary phenol — only acids stronger than $\\text{H}_2\\text{CO}_3$ evolve $\\text{CO}_2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Functional Groups", "NCERT"]
        }
      ),
      fc(
        "Organic Functional Group Tests II (Carbonyls & Amines)",
        "Organic Qualitative",
        "Summarize the exact positive scopes of 2,4-DNP, Schiff's, Tollens', Fehling's, Iodoform, Carbylamine, and Hinsberg tests.",
        "**2,4-DNP**: orange/yellow ppt for **all aldehydes and ketones**. **Schiff's**: restores magenta color for **aldehydes**. **Tollens'**: silver mirror for **all aldehydes** (and $\\text{HCOOH}$). **Fehling's**: brick-red $\\text{Cu}_2\\text{O}$ for **aliphatic aldehydes only** (not $\\text{PhCHO}$!). **Iodoform** ($\\text{I}_2/\\text{NaOH}$): yellow $\\text{CHI}_3$ for **$\\text{CH}_3\\text{CO}-$** and **$\\text{CH}_3\\text{CH(OH)}-$**. **Carbylamine** ($\\text{CHCl}_3/\\text{KOH}$): foul isocyanide for **$1^\\circ$ amines (aliphatic & aromatic)**. **Hinsberg** ($\\text{PhSO}_2\\text{Cl}$): $1^\\circ$ soluble in $\\text{KOH}$, $2^\\circ$ insoluble in $\\text{KOH}$, $3^\\circ$ no reaction.",
        [
          "Azo-dye test distinguishes aromatic $1^\\circ$ amines (like aniline) from aliphatic $1^\\circ$ amines: $\\text{NaNO}_2/\\text{HCl}$ ($0$–$5^\\circ\\text{C}$) + alkaline $\\beta$-naphthol $\\to$ **scarlet-orange/red dye**!",
          "Fructose gives positive Tollens' and Fehling's in base via enediol tautomerization to glucose/mannose.",
          "Remember $\\text{NaHSO}_3$ gives white crystalline adducts with aldehydes and unhindered methyl ketones."
        ],
        {
          formulas: [f("Iodoform Units", "\\text{CH}_3\\text{-CO-}\\quad\\text{or}\\quad \\text{CH}_3\\text{-CH(OH)-}")],
          trap: "Giving positive Fehling's test for benzaldehyde or positive carbylamine test for $2^\\circ$ amines.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Functional Groups", "High-Yield"]
        }
      ),
      fc(
        "Volumetric Titrations & Standard Compound Preparations",
        "Volumetric Analysis",
        "State the exact molar masses, $n$-factors, indicators, and experimental notes for NCERT titrations and compound preparations.",
        "**Oxalic acid dihydrate** ($\\text{H}_2\\text{C}_2\\text{O}_4\\cdot 2\\text{H}_2\\text{O}$): **$M = 126$**, acid-base $n_f = 2$, $\\text{KMnO}_4$ redox **$n_f = 2$** (warm to **$\\sim 60^\\circ\\text{C}$**, autocatalyzed by $\\text{Mn}^{2+}$!). **Mohr's salt** ($\\text{FeSO}_4\\cdot(\\text{NH}_4)_2\\text{SO}_4\\cdot 6\\text{H}_2\\text{O}$): **$M = 392$**, $\\text{KMnO}_4$ redox **$n_f = 1$** (cold titration, NO heating!). Both use dil. $\\text{H}_2\\text{SO}_4$ (never $\\text{HCl}$ or $\\text{HNO}_3$!) and **$\\text{KMnO}_4$ acts as a self-indicator** (faint permanent pink end-point).",
        [
          "Key NCERT inorganic preparations: **Mohr's salt** (ferrous ammonium sulfate, light green, resists air oxidation better than plain $\\text{FeSO}_4$!) and **Potash alum** ($\\text{K}_2\\text{SO}_4\\cdot\\text{Al}_2(\\text{SO}_4)_3\\cdot 24\\text{H}_2\\text{O}$).",
          "Key NCERT organic preparations: **Acetanilide** (aniline + $\\text{Ac}_2\\text{O}$ in AcOH), **p-nitroacetanilide** (low-$T$ nitration of acetanilide), **aniline yellow** (diazonium + aniline coupling), **dibenzalacetone** (2 benzaldehyde + acetone / NaOH cross-aldol).",
          "Acid-base primary standard: oxalic acid (weak acid) vs NaOH (strong base) uses **phenolphthalein** indicator (colorless $\\to$ faint pink)."
        ],
        {
          formulas: [f("Titration Equivalence", "M_1 n_{f1} V_1 = M_2 n_{f2} V_2"), f("Standard n-Factors", "\\text{KMnO}_4: 5,\\; \\text{Oxalic}: 2,\\; \\text{Mohr}: 1")],
          trap: "Heating Mohr's salt solution during $\\text{KMnO}_4$ titration (heating accelerates aerial oxidation of $\\text{Fe}^{2+} \\to \\text{Fe}^{3+}$!) or using $n_f = 2$ for Mohr's salt.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Volumetric", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "Cation Groups I-VI & Confirmatory Tests",
        [
          "Gr I (dil. HCl): $\\text{Ag}^+, \\text{Pb}^{2+}, \\text{Hg}_2^{2+}$. Gr II ($\\text{H}_2\\text{S}$/dil. HCl, low $[\\text{S}^{2-}]$): $\\text{Hg}^{2+}, \\text{Pb}^{2+}, \\text{Bi}^{3+}, \\text{Cu}^{2+}, \\text{Cd}^{2+}$ (IIa) and $\\text{As, Sb, Sn}$ (IIb, soluble in yellow $(\\text{NH}_4)_2\\text{S}_2$).",
          "Gr III ($\\text{NH}_4\\text{Cl}+\\text{NH}_4\\text{OH}$): $\\text{Fe(OH)}_3$ (red-brown), $\\text{Al(OH)}_3$ (white), $\\text{Cr(OH)}_3$ (green). Gr IV ($\\text{H}_2\\text{S}/\\text{NH}_4\\text{Cl}+\\text{NH}_4\\text{OH}$): $\\text{ZnS}$ (dirty white), $\\text{MnS}$ (buff/pink), $\\text{NiS/CoS}$ (black).",
          "Gr V ($(\\text{NH}_4)_2\\text{CO}_3$): $\\text{Ba}^{2+}, \\text{Sr}^{2+}, \\text{Ca}^{2+}$. Gr VI/0: $\\text{Mg}^{2+}$ ($\\text{Mg(NH}_4)\\text{PO}_4$), $\\text{NH}_4^+$ (Nessler's brown ppt).",
          "Confirmatory: $\\text{Ni}^{2+}$ + dmg (rosy-red); $\\text{Fe}^{3+}$ + $\\text{K}_4[\\text{Fe(CN)}_6]$ (Prussian blue); $\\text{Cu}^{2+}$ + $\\text{K}_4[\\text{Fe(CN)}_6]$ (chocolate-brown)."
        ],
        {
          highYield: true,
          values: [v("Common-Ion Control", "HCl in Gr II, NH4Cl in Gr III"), v("Ni2+ + dmg", "Rosy-red square planar ppt")],
          formulas: [f("Group II Control", "[\\text{S}^{2-}] = \\frac{K_{a1}K_{a2}[\\text{H}_2\\text{S}]}{[\\text{H}^+]^2}")]
        }
      ),
      note(
        "Anions, Lassaigne, Organic Tests & Titrations",
        [
          "Anions: $\\text{SO}_2$ turns $\\text{Cr}_2\\text{O}_7^{2-}$ green; $\\text{H}_2\\text{S}$ blackens Pb(OAc)$_2$; $\\text{NO}_2^-$ gives brown gas with dil. acid; $\\text{NO}_3^-$ brown ring $[\\text{Fe(H}_2\\text{O)}_5\\text{NO}]^{2+}$ (Fe $+1$); $\\text{CrO}_2\\text{Cl}_2$ fails for $\\text{HgCl}_2, \\text{AgCl}, \\text{PbCl}_2$.",
          "Lassaigne: N Prussian blue, S violet nitroprusside, N+S blood-red $[\\text{Fe(SCN)}]^{2+}$; boil with conc. $\\text{HNO}_3$ before $\\text{AgNO}_3$ halide test.",
          "Organic tests: phenol ($\\text{FeCl}_3$ violet), acid ($\\text{NaHCO}_3$), aldehyde (Tollens'/Fehling's/Schiff's), iodoform ($\\text{CH}_3\\text{CO}-$/$\\text{CH}_3\\text{CH(OH)}-$), $1^\\circ$ amine (carbylamine/Hinsberg).",
          "Volumetric: Oxalic acid ($M=126, n_f=2$, heat $\\sim 60^\\circ\\text{C}$) & Mohr's salt ($M=392, n_f=1$, cold) vs $\\text{KMnO}_4$ ($n_f=5$) in dil. $\\text{H}_2\\text{SO}_4$."
        ],
        {
          highYield: true,
          values: [v("Brown Ring Fe OS", "+1 (NO+ ligand)"), v("Mohr's Salt", "M = 392, n_f = 1, cold titration")],
          formulas: [f("Titration", "M_1 n_{f1} V_1 = M_2 n_{f2} V_2")]
        }
      )
    ],
    mindMap: [
      branch("Inorganic Salt Analysis", "Flame, cations I-VI & anions", [
        ["Cation Groups", "Gr I HCl; II H2S/H+; III/IV NH4Cl+NH4OH; V CO3^2-", "", true],
        ["Anions & Confirmatory", "SO2 green Cr3+; CrO2Cl2 fails cov Cl; brown ring Fe(+1)", "", true]
      ]),
      branch("Organic & Volumetric", "Lassaigne, functional groups & KMnO4", [
        ["Lassaigne & Groups", "Prussian blue, Fe(SCN)2+; FeCl3/Tollens/Iodoform/Hinsberg", "", true],
        ["Titrations & Preps", "Oxalic (126, nf=2, 60 C) vs Mohr (392, nf=1, cold)", "M_1 n_{f1} V_1 = M_2 n_{f2} V_2", true]
      ])
    ]
  },

  {
    slug: "solid-state",
    overview: "Crystalline vs amorphous solids, 4 solid types, 7 crystal systems & 14 Bravais lattices, SC/BCC/FCC packing & density, HCP/CCP close packing, tetrahedral/octahedral voids & radius ratios, NaCl/CsCl/ZnS/CaF2 lattices, Schottky/Frenkel/F-center defects, and electrical/magnetic solids.",
    flashcards: [
      fc(
        "Crystalline vs Amorphous Solids",
        "Basics of Solids",
        "Contrast crystalline and amorphous solids on isotropy, melting point, cleavage, and structural order.",
        "**Crystalline** (true solids: NaCl, quartz, Fe): long-range order, **sharp melting point**, clean smooth cleavage, **ANISOTROPIC** (physical properties like refractive index/conductivity vary with direction!). **Amorphous** (pseudo-solids / supercooled liquids: glass, rubber, plastics): short-range order only, melt over a **temperature range**, irregular fracture, **ISOTROPIC** (identical properties in all directions!).",
        [
          "Old glass windowpanes are slightly thicker at the bottom because glass flows extremely slowly under gravity over centuries.",
          "Amorphous silica ($\\text{SiO}_2$, glass) lacks long-range periodicity, whereas crystalline quartz ($\\text{SiO}_2$) is anisotropic and piezoelectric.",
          "Cooling a molten liquid rapidly yields amorphous solids; annealing (slow cooling + heating) can convert amorphous glass into partially crystalline state."
        ],
        {
          formulas: [f("Anisotropy Rule", "\\text{Crystalline}: \\text{Anisotropic};\\quad \\text{Amorphous}: \\text{Isotropic}")],
          trap: "Calling crystalline solids isotropic because they look symmetrical — regular repeating planes make properties direction-dependent (**anisotropic**)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["NCERT", "Basics"]
        }
      ),
      fc(
        "Classification of Crystalline Solids",
        "Types of Solids",
        "Compare the 4 types of crystalline solids (molecular, ionic, metallic, covalent/network) on forces, conductivity, and classic exceptions.",
        "1) **Molecular** (non-polar $\\text{Ar, I}_2, \\text{CO}_2$; polar $\\text{HCl, SO}_2$; H-bonded ice): vdW / H-bond, soft, low MP, insulators. 2) **Ionic** ($\\text{NaCl, MgO, ZnS}$): Coulombic, hard yet **brittle**, high MP, insulators as solid (**conductors molten/aq.**!). 3) **Metallic** (Fe, Cu, Ag): metallic sea of $e^-$, malleable/ductile, conductors in solid & molten states. 4) **Covalent / Network** (diamond, **SiC, AlN, $\\text{SiO}_2$**, graphite): covalent bonds, ultra-hard, very high MP, insulators — **EXCEPTION: Graphite** is soft and conducts electricity via delocalized $\\pi$ electrons!",
        [
          "Watch **$\text{SiC}$ (carborundum)** and **$\text{AlN}$**: both are covalent network solids (NOT ionic!), extremely hard with high melting points.",
          "Solid $\\text{I}_2$ and dry ice ($\text{CO}_2$) are non-polar molecular solids held by weak London dispersion forces.",
          "Remember ionic solids are brittle because sliding one plane brings like charges opposite each other, causing instant repulsion."
        ],
        {
          formulas: [f("Graphite Exception", "\\text{Covalent network yet soft, slippery conductor}")],
          trap: "Classifying **quartz ($\\text{SiO}_2$)** or **$\text{SiC}$** as ionic solids instead of **covalent network solids**!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Classification", "NCERT"]
        }
      ),
      fc(
        "7 Crystal Systems & 14 Bravais Lattices",
        "Crystal Systems",
        "Recall the edge/angle parameters and Bravais-lattice counts of the 7 crystal systems (highlighting the two extreme cases!).",
        "Mnemonic (**C-T-O-H-R-M-T**): **Cubic** ($a=b=c, \\alpha=\\beta=\\gamma=90^\\circ$, **3** Bravais: P, BCC, FCC); **Tetragonal** ($a=b\\neq c$, all $90^\\circ$, **2**: P, BCC); **Orthorhombic** ($a\\neq b\\neq c$, all $90^\\circ$, **4** — ALL types P, BCC, FCC, End!); **Hexagonal** ($a=b\\neq c, \\alpha=\\beta=90^\\circ, \\gamma=120^\\circ$, **1**: P); **Rhombohedral/Trigonal** ($a=b=c, \\alpha=\\beta=\\gamma\\neq 90^\\circ$, **1**: P); **Monoclinic** ($a\\neq b\\neq c, \\alpha=\\gamma=90^\\circ, \\beta\\neq 90^\\circ$, **2**: P, End); **Triclinic** ($a\\neq b\\neq c, \\alpha\\neq\\beta\\neq\\gamma\\neq 90^\\circ$, **1**: P).",
        [
          "Total Bravais lattices: $3 + 2 + 4 + 1 + 1 + 2 + 1 = 14$.",
          "Most symmetrical system: **Cubic**; Least symmetrical system: **Triclinic** (e.g. $\\text{K}_2\\text{Cr}_2\\text{O}_7, \\text{CuSO}_4\\cdot 5\\text{H}_2\\text{O}, \\text{H}_3\\text{BO}_3$).",
          "Only system showing ALL 4 lattice centerings (primitive, body, face, end): **Orthorhombic** (e.g. rhombic sulfur, $\\text{KNO}_3, \\text{BaSO}_4$)."
        ],
        {
          formulas: [f("Bravais Total", "3 + 2 + 4 + 1 + 1 + 2 + 1 = 14")],
          trap: "Saying **Cubic** has 4 Bravais lattices — Cubic has **3** (no end-centered cubic!); **Orthorhombic** is the only one with **4**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Crystal Systems", "PYQ"]
        }
      ),
      fc(
        "Cubic Unit Cells: Rank (Z), Edge-Radius & Packing Efficiency",
        "Unit Cells",
        "State $Z$, $a$-$r$ relation, nearest-neighbor distance $d$, CN, and packing efficiency (PE) for SC, BCC, and FCC.",
        "**SC**: $Z = 1$, $a = 2r$, $d = a$, $\\text{CN} = 6$, $\\text{PE} = \\frac{\\pi}{6} \\approx \\mathbf{52.4\\%}$. **BCC**: $Z = 2$ ($8\\times\\frac{1}{8} + 1$), $\\sqrt{3}a = 4r$ (touches along **body diagonal**!), $d = \\frac{\\sqrt{3}}{2}a$, $\\text{CN} = 8$, $\\text{PE} = \\frac{\\sqrt{3}\\pi}{8} \\approx \\mathbf{68.0\\%}$. **FCC/CCP**: $Z = 4$ ($8\\times\\frac{1}{8} + 6\\times\\frac{1}{2}$), $\\sqrt{2}a = 4r$ (touches along **face diagonal**!), $d = \\frac{a}{\\sqrt{2}}$, $\\text{CN} = 12$, $\\text{PE} = \\frac{\\pi}{3\\sqrt{2}} \\approx \\mathbf{74.0\\%}$.",
        [
          "Void space fraction ($100\\% - \\text{PE}$): SC $47.6\\%$, BCC $32.0\\%$, FCC/HCP $26.0\\%$.",
          "Atom sharing fractions in a cubic unit cell: corner $= \\frac{1}{8}$, face center $= \\frac{1}{2}$, edge center $= \\frac{1}{4}$, body center $= 1$.",
          "Second nearest-neighbor distance: in SC $= \\sqrt{2}a$; in BCC $= a$ (6 neighbors at edge length $a$!); in FCC $= a$."
        ],
        {
          formulas: [f("a-r Links", "\\text{SC}: a=2r,\\; \\text{BCC}: \\sqrt{3}a=4r,\\; \\text{FCC}: \\sqrt{2}a=4r"), f("Packing Efficiencies", "\\text{SC}: 52.4\\%,\\; \\text{BCC}: 68.0\\%,\\; \\text{FCC}: 74.0\\%")],
          trap: "Using $\\sqrt{2}a = 4r$ for BCC or $\\sqrt{3}a = 4r$ for FCC — BCC touches along the **body diagonal ($\\sqrt{3}a$)** and FCC along the **face diagonal ($\\sqrt{2}a$)**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Unit Cells", "High-Yield"]
        }
      ),
      fc(
        "Unit Cell Density & Missing-Atom Formula Problems",
        "Unit Cells",
        "Write the unit-cell density equation with exact CGS conversions and solve missing-atom stoichiometry problems.",
        "Density **$\\rho = \\frac{Z \\cdot M}{N_A \\cdot a^3}$** (for $\\rho$ in $\\text{g/cm}^3$: $M$ in $\\text{g/mol}$, $N_A = 6.022\\times 10^{23}$, convert edge **$1\\,\\text{pm} = 10^{-10}\\,\\text{cm}$**, **$1\\,\\text{\\AA} = 10^{-8}\\,\\text{cm}$**, **$1\\,\\text{nm} = 10^{-7}\\,\\text{cm}$**!). For missing-atom problems, multiply remaining count by exact site fraction (corner $1/8$, face $1/2$, edge $1/4$, body $1$) before clearing fractions to smallest integers!",
        [
          "Example: atoms A at corners (1 corner missing!) and B at face centers: $A = 7\\times\\frac{1}{8} = \\frac{7}{8}$, $B = 6\\times\\frac{1}{2} = 3 = \\frac{24}{8} \\implies$ formula **$\\text{A}_7\\text{B}_{24}$**!",
          "Watch 'atoms removed along ONE body diagonal' in FCC: removes $2$ corners ($2/8$) and $0$ face centers; in BCC: removes $2$ corners + $1$ body center!",
          "Unit-cell edge count $= 12$, face-diagonal count $= 6$, body-diagonal count $= 4$. Notice number of atoms per unit mass $= \\frac{Z}{\\rho a^3}$."
        ],
        {
          formulas: [f("Crystal Density", "\\rho = \\frac{Z \\cdot M}{N_A \\cdot a^3}"), f("Unit Conversions", "1\\,\\text{pm} = 10^{-10}\\,\\text{cm},\\quad 1\\,\\text{\\AA} = 10^{-8}\\,\\text{cm}")],
          trap: "Using $a$ in pm directly without multiplying by $10^{-10}$ to get cm (creates a $10^{30}$ error in $a^3$!), or putting formula mass for $Z=1$ when a cell holds $Z=4$ units.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Density", "High-Yield"]
        }
      ),
      fc(
        "Close Packing: HCP vs CCP (FCC)",
        "Packing",
        "Compare layer stacking, rank $Z$, CN, packing efficiency, and metal examples for HCP and CCP/FCC.",
        "**ABAB... stacking = HCP** (Hexagonal Close Packing): $Z = 6$ ($12\\times\\frac{1}{6} + 2\\times\\frac{1}{2} + 3$ interior!), **CN $= 12$** ($6$ same layer $+ 3$ above $+ 3$ below), **PE $= 74.0\\%$** (examples: **Mg, Zn, Be, Cd**). **ABCABC... stacking = CCP / FCC** (Cubic Close Packing): $Z = 4$, **CN $= 12$**, **PE $= 74.0\\%$** (examples: **Cu, Ag, Au, Al, Ni**). Both maximize packing efficiency of identical spheres in 3D!",
        [
          "In 2D close packing: square close packing gives CN $= 4$ (PE $= 78.5\\%$); hexagonal close packing gives CN $= 6$ (PE $= 90.7\\%$, more efficient!).",
          "To get **ABAB (HCP)**, place 3rd layer directly over the **tetrahedral voids** of the 2nd layer (aligned with layer 1!).",
          "To get **ABCABC (CCP/FCC)**, place 3rd layer over the **octahedral voids** of the 2nd layer."
        ],
        {
          formulas: [f("HCP vs CCP", "\\text{HCP (ABAB)}: Z=6,\\;\\text{CN}=12,\\;74\\%\\quad|\\quad \\text{CCP (ABCABC)}: Z=4,\\;\\text{CN}=12,\\;74\\%")],
          trap: "Assuming HCP has higher packing efficiency than FCC or thinking HCP has $Z = 4$ — both achieve exactly $74.0\\%$, and HCP has **$Z = 6$**!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Packing", "NCERT"]
        }
      ),
      fc(
        "Tetrahedral & Octahedral Voids: Counts, Locations & Radii",
        "Voids",
        "State the exact count, geometric location inside an FCC unit cell, and limiting radius for tetrahedral and octahedral voids.",
        "For $N$ close-packed spheres (FCC: $N = 4$): **Tetrahedral Voids (TV) $= 2N$** ($8$ per FCC cell), located at the **centers of the 8 mini-cubes** (distance $\\frac{\\sqrt{3}}{4}a$ from each corner; **2 TVs on each body diagonal!**); radius ratio **$r_{\\text{TV}}/R = 0.225$**. **Octahedral Voids (OV) $= N$** ($4$ per FCC cell), located at **12 edge centers ($12\\times\\frac{1}{4}=3$) + 1 body center ($1$)**; radius ratio **$r_{\\text{OV}}/R = 0.414$**.",
        [
          "In a close-packed crystal with formula $\\text{M}_x\\text{X}_y$, identify the lattice-forming ion ($N$), then check what fraction of TV ($2N$) or OV ($N$) is filled!",
          "Distance between two adjacent tetrahedral voids along a cube edge direction is $\\frac{a}{2}$ (along body diagonal is $\\frac{\\sqrt{3}}{2}a$!).",
          "Distance between nearest TV and OV in FCC is $\\frac{\\sqrt{3}}{4}a$."
        ],
        {
          formulas: [f("Void Counts", "\\text{TV} = 2N,\\quad \\text{OV} = N"), f("Void Radii", "r_{\\text{TV}} = 0.225\\,R,\\quad r_{\\text{OV}} = 0.414\\,R")],
          trap: "Counting 12 octahedral voids per FCC cell without multiplying edge centers by $1/4$ (total is $12/4 + 1 = 4$, NOT $13$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Voids", "High-Yield"]
        }
      ),
      fc(
        "Limiting Radius Ratio Rules ($r_+/r_-$)",
        "Ionic Packing",
        "Map all 4 ionic radius ratio ($r_+/r_-$) intervals to their exact Coordination Number and void geometry.",
        "**$0.155 \\le r_+/r_- < 0.225$**: CN $= 3$, **Trigonal planar**. **$0.225 \\le r_+/r_- < 0.414$**: CN $= 4$, **Tetrahedral** (e.g. ZnS). **$0.414 \\le r_+/r_- < 0.732$**: CN $= 6$, **Octahedral** (e.g. NaCl). **$0.732 \\le r_+/r_- < 1.000$**: CN $= 8$, **Cubic** (e.g. CsCl).",
        [
          "Below $0.155$, the cation is too tiny (linear CN $= 2$); at $1.000$, identical-size spheres reach CN $= 12$ close packing.",
          "Notice boundary values match $\\frac{2}{\\sqrt{3}} - 1 = 0.155$, $\\sqrt{\\frac{3}{2}} - 1 = 0.225$, $\\sqrt{2} - 1 = 0.414$, and $\\sqrt{3} - 1 = 0.732$!",
          "Larger cation relative to anion generally increases coordination number; high pressure can also force a 6:6 NaCl lattice to transform into an 8:8 CsCl lattice!"
        ],
        {
          formulas: [f("Exact Boundaries", "\\text{CN 3}: 0.155,\\; \\text{CN 4}: 0.225,\\; \\text{CN 6}: 0.414,\\; \\text{CN 8}: 0.732")],
          trap: "Assigning CN 4 to $r_+/r_- = 0.45$ — since $0.45$ lies between $0.414$ and $0.732$, coordination is **6 (Octahedral)**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Radius Ratio", "PYQ"]
        }
      ),
      fc(
        "Classic Ionic Crystal Prototypes (NaCl, CsCl, ZnS, CaF2)",
        "Ionic Lattices",
        "State lattice positions, $Z$, $a$-$(r_+ + r_-)$ relation, and CN ratio for NaCl, CsCl, ZnS, $\\text{CaF}_2$, $\\text{Na}_2\\text{O}$, and Diamond.",
        "**NaCl** (rock salt): $\\text{Cl}^-$ FCC, $\\text{Na}^+$ all OVs; $Z=4$, **$a = 2(r_+ + r_-)$**, **CN $6:6$**. **CsCl**: **Simple Cubic** (NOT BCC!), $\\text{Cl}^-$ corners + $\\text{Cs}^+$ body center; $Z=1$, **$\\sqrt{3}a = 2(r_+ + r_-)$**, **CN $8:8$**. **ZnS** (zinc blende): $\\text{S}^{2-}$ FCC, $\\text{Zn}^{2+}$ half (alternate) TVs; $Z=4$, **$\\sqrt{3}a = 4(r_+ + r_-)$**, **CN $4:4$**. **$\\text{CaF}_2$** (fluorite): $\\text{Ca}^{2+}$ FCC, $\\text{F}^-$ ALL 8 TVs; $Z=4$, **CN $8:4$**. **$\\text{Na}_2\\text{O}$** (antifluorite): $\\text{O}^{2-}$ FCC, $\\text{Na}^+$ ALL TVs; **CN $4:8$**.",
        [
          "**Diamond** has the zinc-blende geometry with ALL atoms being carbon ($Z = 8$, FCC + half TVs, $\\sqrt{3}a = 8r$).",
          "Increasing temperature shifts CsCl (8:8) toward NaCl (6:6) at $760\\,\\text{K}$; increasing pressure pushes NaCl (6:6) toward CsCl (8:8).",
          "Check edge-length relation carefully: NaCl touches along edge ($a/2 = r_+ + r_-$), while ZnS touches along body-diagonal quarter ($\\sqrt{3}a/4 = r_+ + r_-$)."
        ],
        {
          formulas: [f("Edge-Ion Relations", "\\text{NaCl}: a = 2(r_+ + r_-),\\quad \\text{CsCl}: \\sqrt{3}a = 2(r_+ + r_-),\\quad \\text{ZnS}: \\sqrt{3}a = 4(r_+ + r_-)")],
          trap: "Calling **CsCl** a BCC lattice — its body-center ion ($\text{Cs}^+$) differs from its corner ion ($\\text{Cl}^-$), so it is strictly **Simple Cubic ($Z=1$, CN 8:8)**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ionic Lattices", "High-Yield"]
        }
      ),
      fc(
        "Point Defects: Schottky, Frenkel, F-Centers & Impurity Doping",
        "Crystal Defects",
        "Compare Schottky, Frenkel, metal-excess (F-center & interstitial), metal-deficiency, and impurity defects on density & conductivity.",
        "**Schottky**: equal cation + anion vacancies (**density DECREASES**; high CN, similar ion sizes: **NaCl, KCl, KBr, CsCl, AgBr**). **Frenkel**: cation moves to interstitial (**density UNCHANGED**; low CN, cation $\\ll$ anion: **ZnS, AgCl, AgBr, AgI**). **F-center** (metal excess via anion vacancy): trapped unpaired $e^-$ causes color & paramagnetism (**NaCl yellow**, **LiCl pink**, **KCl violet**!). **Metal deficiency** (**$\\text{Fe}_{0.95}\\text{O}$**): missing $\\text{Fe}^{2+}$ compensated by $\\text{Fe}^{3+}$ (p-type!). **Impurity** ($\\text{SrCl}_2$ in $\\text{NaCl}$): **$1$ cation vacancy per $\\text{Sr}^{2+}$**!",
        [
          "**$\\text{AgBr}$** exhibits **BOTH Schottky AND Frenkel defects**!",
          "Heating white **$\\text{ZnO}$** loses $\\text{O}_2$ and pushes extra $\\text{Zn}^{2+}$ + electrons into interstitial sites, turning ZnO **yellow** and increasing conductivity.",
          "In $\\text{Fe}_{0.95}\\text{O}$: let $x$ be $\\text{Fe}^{3+}$; charge balance gives $3x + 2(0.95 - x) = 2 \\implies x = 0.10$ ($\\frac{0.10}{0.95} \\approx 10.5\\%$ of Fe is $\\text{Fe}^{3+}$!)."
        ],
        {
          formulas: [f("Fe0.95O Balance", "3x + 2(0.95 - x) = 2 \\implies x = 0.10\\;(\\text{Fe}^{3+})")],
          trap: "Saying Frenkel defect decreases density, or saying doping $\\text{SrCl}_2$ into $\\text{NaCl}$ creates 2 cation vacancies per $\\text{Sr}^{2+}$ (1 $\\text{Sr}^{2+}$ replaces 2 $\\text{Na}^+$, leaving **1 vacancy**!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Defects", "High-Yield"]
        }
      ),
      fc(
        "Electrical & Magnetic Properties of Solids",
        "Magnetic & Electrical",
        "Distinguish n/p-type doped semiconductors, 12-16/13-15 compounds, and diamagnetic, paramagnetic, ferro-, antiferro-, and ferrimagnetic solids.",
        "Doping Si/Ge (Gr 14) with **Gr 15** (P, As) $\\to$ **n-type**; with **Gr 13** (B, Al, Ga) $\\to$ **p-type**. Compound semiconductors: **13-15** (GaAs, InSb, AlP) & **12-16** (ZnS, CdS, CdSe, HgTe). **Ferromagnetic**: parallel domains (**Fe, Co, Ni, Gd, $\\text{CrO}_2$** — magnetic tape!). **Antiferromagnetic**: equal opposite moments cancel to zero (**$\\text{MnO}$**). **Ferrimagnetic**: unequal antiparallel moments give net magnetism (**$\\text{Fe}_3\\text{O}_4$, $\\text{MgFe}_2\\text{O}_4$, $\\text{ZnFe}_2\\text{O}_4$**).",
        [
          "Heating turns **ferrimagnetic $\\text{Fe}_3\\text{O}_4$** and ferromagnetic solids **paramagnetic** above their Curie temperature (e.g. $\\text{Fe}_3\\text{O}_4$ at $850\\,\\text{K}$!).",
          "Insulators ($E_g$ huge, $\\sigma \\sim 10^{-20}$–$10^{-10}\\,\\text{S/m}$), Semiconductors ($10^{-6}$–$10^4$), Conductors ($10^4$–$10^7$).",
          "Note **$\\text{TiO}_2, \\text{NaCl}, \\text{C}_6\\text{H}_6$** are diamagnetic; **$\\text{O}_2, \\text{Cu}^{2+}, \\text{Fe}^{3+}, \\text{Cr}^{3+}$** are paramagnetic."
        ],
        {
          formulas: [f("Key Magnetic Examples", "\\text{Ferro}: \\text{CrO}_2;\\quad \\text{Antiferro}: \\text{MnO};\\quad \\text{Ferri}: \\text{Fe}_3\\text{O}_4")],
          trap: "Classifying **$\\text{MnO}$** as ferrimagnetic or **$\\text{Fe}_3\\text{O}_4$** as ferromagnetic — $\\text{MnO}$ is **antiferromagnetic** and $\\text{Fe}_3\\text{O}_4$ is **ferrimagnetic**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Magnetism", "NCERT"]
        }
      )
    ],
    notes: [
      note(
        "Crystal Systems, Cubic Unit Cells & Density",
        [
          "Crystalline solids are anisotropic with sharp MP; amorphous solids (glass) are isotropic supercooled liquids.",
          "7 systems, 14 Bravais lattices (Cubic 3, Tetragonal 2, **Orthorhombic 4**, Hexagonal 1, Rhombohedral 1, Monoclinic 2, Triclinic 1).",
          "SC ($Z=1, a=2r, \\text{CN}=6, 52.4\\%$); BCC ($Z=2, \\sqrt{3}a=4r, \\text{CN}=8, 68\\%$); FCC ($Z=4, \\sqrt{2}a=4r, \\text{CN}=12, 74\\%$); HCP ($Z=6, \\text{CN}=12, 74\\%$); density $\\rho = \\frac{ZM}{N_A a^3}$ ($1\\,\\text{pm}=10^{-10}\\,\\text{cm}$)."
        ],
        {
          highYield: true,
          values: [v("Most Bravais Lattices", "Orthorhombic (4)"), v("PE (SC/BCC/FCC)", "52.4% / 68% / 74%")],
          formulas: [f("Density", "\\rho = \\frac{Z M}{N_A a^3}")]
        }
      ),
      note(
        "Voids, Ionic Prototypes, Defects & Magnetism",
        [
          "FCC ($N$ spheres): $2N$ TV ($r=0.225R$), $N$ OV ($r=0.414R$). Radius ratios: $0.155$ (3), $0.225$ (4), $0.414$ (6), $0.732$ (8).",
          "Prototypes: NaCl (6:6, $a=2(r_++r_-)$), CsCl (8:8 simple cubic, $\\sqrt{3}a=2(r_++r_-)$), ZnS (4:4, half TVs), $\\text{CaF}_2$ (8:4, all TVs), $\\text{Na}_2\\text{O}$ (4:8).",
          "Schottky ($\rho\\downarrow$, NaCl/CsCl/AgBr) vs Frenkel ($\rho$ same, ZnS/AgCl/AgBr/AgI). F-centers (NaCl yellow, LiCl pink, KCl violet). $\\text{SrCl}_2$ in NaCl gives $1$ vacancy per $\\text{Sr}^{2+}$.",
          "Magnetism: $\\text{CrO}_2$/Fe/Co/Ni (ferro), $\\text{MnO}$ (antiferro), $\\text{Fe}_3\\text{O}_4$/ferrites (ferri)."
        ],
        {
          highYield: true,
          values: [v("Both Schottky & Frenkel", "AgBr"), v("CsCl Structure", "Simple Cubic 8:8 (NOT BCC!)")],
          formulas: [f("NaCl vs CsCl", "\\text{NaCl}: a=2(r_++r_-),\\; \\text{CsCl}: \\sqrt{3}a=2(r_++r_-)")]
        }
      )
    ],
    mindMap: [
      branch("Unit Cells & Packing", "Bravais, SC/BCC/FCC, HCP & density", [
        ["7 Systems & Ranks", "Orthorhombic 4; SC(1)/BCC(2)/FCC(4)/HCP(6)", "\\rho = \\frac{Z M}{N_A a^3}", true],
        ["Voids & Ratios", "2N TV (0.225R), N OV (0.414R); 0.414-0.732 = CN 6", "", true]
      ]),
      branch("Prototypes, Defects & Magnetism", "NaCl/CsCl/ZnS, Schottky/Frenkel & domains", [
        ["Ionic Prototypes", "NaCl 6:6, CsCl 8:8 SC, ZnS 4:4, CaF2 8:4", "", true],
        ["Defects & Magnetism", "Schottky d-down, Frenkel same; AgBr both; MnO antiferro", "", true]
      ])
    ]
  },

  {
    slug: "surface-chemistry",
    overview: "Adsorption vs absorption, physisorption vs chemisorption curves, Freundlich isotherm, homogeneous/heterogeneous catalysis, zeolites & enzymes, colloid classifications, lyophilic/lyophobic sols, micelles & CMC/Kraft temp, Bredig's arc & dialysis, Tyndall/Brownian/electrophoresis, Hardy-Schulze, gold number, and emulsions.",
    flashcards: [
      fc(
        "Adsorption Basics, Thermodynamics & Desorption",
        "Adsorption",
        "Distinguish adsorption from absorption and prove why spontaneous adsorption is always exothermic.",
        "**Adsorption**: accumulation at the **SURFACE** (higher surface concentration than bulk; e.g. silica gel with water vapour). **Absorption**: uniform penetration throughout the **BULK** (e.g. anhydrous $\\text{CaCl}_2$ with water vapour!). **Sorption**: both together. Because adsorbed gas molecules lose translational freedom, **$\\Delta S < 0$**; for spontaneity ($\\Delta G = \\Delta H - T\\Delta S < 0$), **$\\Delta H$ MUST be negative (exothermic)**!",
        [
          "At adsorption equilibrium, $\\Delta G = 0 \\implies \\Delta H = T\\Delta S$, and rate of adsorption equals rate of desorption.",
          "As surface gets covered, $|\\Delta H|$ decreases slightly and eventually stops rising.",
          "Finely divided adsorbents (charcoal, Raney Ni, silica gel) boost surface area massively per gram."
        ],
        {
          formulas: [f("Thermodynamics", "\\Delta S < 0,\\; \\Delta G < 0 \\implies \\Delta H < 0")],
          trap: "Mixing up **silica gel** (adsorbs water on surface) with **anhydrous $\\text{CaCl}_2$** (absorbs water into bulk!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Adsorption", "NCERT"]
        }
      ),
      fc(
        "Physisorption vs Chemisorption & Temperature Curves",
        "Adsorption",
        "Compare Physisorption and Chemisorption on enthalpy, specificity, layers, reversibility, and the $(x/m)$ vs $T$ curve.",
        "**Physisorption**: weak van der Waals (**$20\\text{--}40\\,\\text{kJ/mol}$**), **non-specific**, **reversible**, **multilayer**, no $E_a$, decreases smoothly as $T$ rises. **Chemisorption**: chemical bonds (**$80\\text{--}240\\,\\text{kJ/mol}$**), **highly specific**, **irreversible**, **monolayer**, needs **activation energy $E_a$** — so **$(x/m)$ FIRST RISES with $T$ up to a peak, then FALLS**!",
        [
          "Higher critical temperature $T_c$ (easier liquefaction: $\\text{SO}_2, \\text{NH}_3 > \\text{CO}_2 > \\text{CH}_4 > \\text{H}_2$) $\\implies$ stronger **physisorption**!",
          "Physisorption at low $T$ can transition into chemisorption as temperature rises (e.g. $\\text{H}_2$ on Ni).",
          "Both increase with surface area of the adsorbent and with pressure of the adsorbate gas."
        ],
        {
          formulas: [f("Enthalpy Ranges", "\\text{Phys}: 20\\text{--}40\\,\\text{kJ/mol},\\quad \\text{Chem}: 80\\text{--}240\\,\\text{kJ/mol}")],
          trap: "Saying chemisorption drops monotonically as temperature rises — it **rises first (activation energy) and then falls**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Adsorption", "High-Yield"]
        }
      ),
      fc(
        "Freundlich Adsorption Isotherm",
        "Adsorption Isotherms",
        "Write the Freundlich isotherm, its linearized log plot, and its low-, medium-, and high-pressure limits.",
        "$\\frac{x}{m} = k P^{1/n}$ ($n \\ge 1$, so **$0 \\le \\frac{1}{n} \\le 1$**). Log form: **$\\log_{10}\\left(\\frac{x}{m}\\right) = \\log_{10} k + \\frac{1}{n}\\log_{10} P$** (slope $= \\frac{1}{n}$, $y$-intercept $= \\log_{10} k$). Low $P$: $1/n = 1$ ($x/m \\propto P$). High $P$: $1/n = 0$ ($x/m = k$, saturation!).",
        [
          "For adsorption from solution, replace $P$ with equilibrium concentration $C$: $\\frac{x}{m} = k C^{1/n}$.",
          "Increasing temperature shifts the $x/m$ vs $P$ physisorption isotherm **DOWNWARD** (less adsorbed at higher $T$).",
          "Remember $x$ is mass of gas/solute adsorbed and $m$ is mass of solid adsorbent."
        ],
        {
          formulas: [f("Freundlich", "\\frac{x}{m} = k P^{1/n}"), f("Log Form", "\\log\\frac{x}{m} = \\log k + \\frac{1}{n}\\log P")],
          trap: "Writing slope $= n$ instead of slope $= \\mathbf{1/n}$ on the $\\log(x/m)$ vs $\\log P$ plot!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Isotherm", "Formula"]
        }
      ),
      fc(
        "Homogeneous vs Heterogeneous Catalysis, Promoters & Poisons",
        "Catalysis",
        "Contrast homogeneous vs heterogeneous catalysis, define promoters vs poisons, and list key industrial catalyst systems.",
        "**Homogeneous** (same phase): lead chamber ($\\text{NO}$ gas for $\\text{SO}_2 \\to \\text{SO}_3$), acid ester hydrolysis ($\\text{H}^+$). **Heterogeneous** (different phase — surface adsorption theory): Haber ($\\text{Fe}$ solid + **Mo promoter**), Ostwald ($\\text{Pt}$), Contact ($\\text{V}_2\\text{O}_5$), fat hydrogenation ($\\text{Ni}$). **Promoter** boosts catalyst activity (**Mo** in Haber); **Poison** destroys activity (**CO / $\\text{H}_2\\text{S}$** in Haber, **$\\text{As}_2\\text{O}_3$** in Contact!).",
        [
          "Selectivity example: $\\text{CO} + \\text{H}_2$ gives **$\\text{CH}_4$** over **Ni**, **$\\text{CH}_3\\text{OH}$** over **$\\text{Cu/ZnO-Cr}_2\\text{O}_3$**, and **HCHO** over **Cu**!",
          "Adsorption theory steps: (1) diffusion to surface, (2) chemisorption, (3) surface reaction, (4) desorption, (5) diffusion away.",
          "Solid catalysts must bind reactants neither too weakly (no reaction) nor too strongly (poisons the surface!)."
        ],
        {
          formulas: [f("CO + H2 Selectivity", "\\text{Ni}\\to\\text{CH}_4,\\; \\text{Cu/ZnO-Cr}_2\\text{O}_3\\to\\text{CH}_3\\text{OH},\\; \\text{Cu}\\to\\text{HCHO}")],
          trap: "Saying **Mo** catalyzes the Haber process directly — **Fe** is the catalyst, and **Mo** is the **promoter**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Catalysis", "NCERT"]
        }
      ),
      fc(
        "Zeolites (ZSM-5) & Enzyme Catalysis",
        "Catalysis",
        "Explain shape-selective zeolite catalysis (ZSM-5) and list the key NCERT enzyme pairs & optimum conditions.",
        "**Zeolites** (microporous 3D aluminosilicates with honeycomb pores matching molecular sizes): **ZSM-5** converts **alcohols directly into gasoline** (petrochemical shape-selective catalyst!). **Enzymes** (nitrogenous globular proteins, biological catalysts): **Invertase** (sucrose $\\to$ glc+fru), **Zymase** (glucose $\\to$ ethanol + $\\text{CO}_2$), **Diastase** (starch $\\to$ maltose), **Maltase** (maltose $\\to$ 2 glucose), **Urease** (urea $\\to \\text{NH}_3 + \\text{CO}_2$), **Pepsin** (protein $\\to$ peptides). Optimum: **$T = 298\\text{--}310\\,\\text{K}$**, **pH $5$–$7$**!",
        [
          "Metal-ion activators (co-factors) like $\\text{Na}^+, \\text{Mn}^{2+}, \\text{Co}^{2+}, \\text{Cu}^{2+}$ boost enzyme activity.",
          "Enzymes are poisoned by heavy-metal ions and denatured by high heat or extreme pH.",
          "Enzymes follow the **lock-and-key** mechanism (high stereospecificity and efficiency: 1 molecule can transform millions of substrate molecules per minute!)."
        ],
        {
          formulas: [f("ZSM-5", "\\text{Alcohols} \\xrightarrow{\\text{ZSM-5}} \\text{Gasoline}")],
          trap: "Swapping **Diastase** (starch $\\to$ maltose) with **Maltase** (maltose $\\to$ glucose) or **Invertase** (sucrose $\\to$ glc+fru)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Enzymes", "NCERT"]
        }
      ),
      fc(
        "8 Types of Colloidal Systems & Size Range",
        "Colloids",
        "State the colloidal particle size range and classify fog, smoke, milk, butter, cheese, pumice stone, paints, and whipped cream.",
        "Particle diameter: **$1\\,\\text{nm}$ to $1000\\,\\text{nm}$** ($10^{-9}$ to $10^{-6}\\,\\text{m}$). **Sol** (S in L: paints, cell fluids); **Solid sol** (S in S: colored glass, gemstones); **Aerosol** (L in G: fog, mist, cloud; S in G: smoke, dust); **Gel** (L in S: cheese, butter, jellies); **Emulsion** (L in L: milk, hair cream); **Foam** (G in L: froth, whipped cream, soap lather); **Solid foam** (G in S: pumice stone, foam rubber). (**Gas + Gas is ALWAYS a true solution, never a colloid!**)",
        [
          "Notice NCERT classifies **butter and cheese** as **gels** (liquid in solid) in the 8-system table, while also discussing butter under W/O emulsions — watch question phrasing carefully!",
          "True solutions ($< 1\\,\\text{nm}$), Colloids ($1$–$1000\\,\\text{nm}$), Suspensions ($> 1000\\,\\text{nm}$).",
          "All colloids are **heterogeneous** two-phase mixtures even when they appear visually clear."
        ],
        {
          formulas: [f("Colloid Diameter", "1\\,\\text{nm} \\le d \\le 1000\\,\\text{nm}")],
          trap: "Saying two gases can form a colloid — **gas in gas is ALWAYS a homogeneous true solution** (8 colloid types, NOT 9!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Colloids", "NCERT"]
        }
      ),
      fc(
        "Lyophilic vs Lyophobic Sols & Micelles (CMC / Kraft Temp)",
        "Colloids",
        "Contrast Lyophilic vs Lyophobic sols and define CMC, Kraft temperature ($T_k$), and soap cleansing action.",
        "**Lyophilic** (starch, gum, gelatin, egg albumin): solvent-loving, **reversible**, **self-stabilized** (solvation + charge), cannot be coagulated easily. **Lyophobic** (Au, Ag, $\\text{As}_2\\text{S}_3, \\text{Fe(OH)}_3$): solvent-hating, **irreversible**, unstable (need stabilizing agent), easily coagulated by trace electrolyte. **Associated colloids (Micelles)**: soaps ($\\text{RCOO}^-\\text{Na}^+$) and detergents behave as normal strong electrolytes at low conc., then aggregate into micelles strictly **above Kraft temperature ($T_k$) AND above CMC** ($10^{-4}$–$10^{-3}\\,\\text{mol/L}$ for soaps)!",
        [
          "Multimolecular colloids: many small atoms/molecules aggregate via vdW forces (e.g. **gold sol, $\\text{S}_8$ sol**).",
          "Macromolecular colloids: single giant polymers of colloidal size (e.g. **starch, cellulose, proteins, nylon, polythene**).",
          "Cleansing action: hydrophobic hydrocarbon tail enters oil droplet, hydrophilic ionic $-\\text{COO}^-$ head faces water, lifting oil as an emulsion."
        ],
        {
          formulas: [f("Micelle Conditions", "T > T_k\\;(\\text{Kraft})\\quad\\text{and}\\quad C > \\text{CMC}")],
          trap: "Thinking soaps form micelles at ALL concentrations and temperatures — below CMC or below $T_k$, soap exists only as simple dissociated ions.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Micelles", "High-Yield"]
        }
      ),
      fc(
        "Preparation & Purification of Colloids",
        "Colloids",
        "Explain Bredig's arc method, Peptization, chemical sol preps, Dialysis, and Ultrafiltration.",
        "**Bredig's Arc Method** (dispersion + condensation): electric arc struck between metal electrodes (**Au, Ag, Pt**) immersed in ice-cold water with trace KOH stabilizer. **Peptization**: converting a **freshly precipitated solid** into a colloidal sol by shaking with dispersion medium + trace **electrolyte (peptizing agent)** (e.g. $\\text{Fe(OH)}_3$ ppt + $\\text{FeCl}_3$ $\\to$ +ve $\\text{Fe(OH)}_3$ sol!). **Purification**: **Dialysis** (semi-permeable/parchment membrane removes small ions while keeping colloid), **Electrodialysis** (electric field accelerates removal), **Ultrafiltration** (filter paper soaked in **collodion** — 4% nitrocellulose in alcohol-ether — hardens pores with HCHO!).",
        [
          "Chemical sol reactions: **Double decomposition** ($\\text{As}_2\\text{O}_3 + 3\\text{H}_2\\text{S} \\to \\text{As}_2\\text{S}_3\\text{ sol}$); **Oxidation** ($\\text{SO}_2 + 2\\text{H}_2\\text{S} \\to \\text{S sol}$); **Hydrolysis** ($\\text{FeCl}_3 + 3\\text{H}_2\\text{O} \\to \\text{Fe(OH)}_3\\text{ sol}$).",
          "Trace amounts of electrolyte are essential for stability — excessive dialysis removes too much electrolyte and precipitates the colloid!",
          "Artificial kidney machines operate on the principle of **dialysis**."
        ],
        {
          formulas: [f("Collodion", "4\\%\\text{ nitrocellulose in alcohol-ether}")],
          trap: "Confusing **Peptization** (fresh precipitate $\\to$ colloid using electrolyte!) with **Coagulation** (colloid $\\to$ precipitate using electrolyte!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Prep & Purification", "PYQ"]
        }
      ),
      fc(
        "Tyndall Effect, Brownian Motion & Colligative Properties",
        "Colloid Properties",
        "State the 2 conditions for the Tyndall effect and compare colligative property magnitudes of colloids vs true solutions.",
        "**Tyndall effect** (visible light-scattering cone, used in Zsigmondy's ultramicroscope!) requires: (1) dispersed particle diameter is **NOT much smaller than light wavelength $\\lambda$**, AND (2) **large difference in refractive indices** of dispersed phase and medium! **Brownian motion**: continuous zig-zag motion from unbalanced solvent collisions — opposes gravitational settling! **Colligative properties** ($\\Delta T_b, \\Delta T_f, \\pi$) of colloids are **VERY SMALL** (because huge molar masses give tiny particle molarity!), yet osmotic pressure $\\pi$ stays measurable.",
        [
          "Lyophilic sols show a **very weak** Tyndall effect (small refractive index difference with water); lyophobic sols show a **strong** Tyndall effect.",
          "Brownian motion is faster for **smaller particles** and **less viscous** media (independent of particle nature!).",
          "Blue color of the sky and tail of a comet are natural Tyndall scattering examples."
        ],
        {
          formulas: [f("Colligative Size", "\\text{True solution} \\gg \\text{Colloid}")],
          trap: "Thinking colloids show large freezing-point depressions — huge molar masses mean very few particles per litre, so CP values are tiny.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Properties", "NCERT"]
        }
      ),
      fc(
        "Origin of Sol Charge, Sol Lists, Electrophoresis & Zeta Potential",
        "Colloid Charge",
        "Explain preferential ion adsorption (KI + AgNO3), list NCERT positive vs negative sols, and define Zeta potential & Electrophoresis.",
        "Charge arises from **preferential adsorption of a common ion**: **$\\text{AgNO}_3$ added to excess $\\text{KI}$** $\\to$ **negatively charged $[\\text{AgI}]\\text{I}^-$**; **$\text{KI}$ added to excess $\\text{AgNO}_3$** $\\to$ **positively charged $[\\text{AgI}]\\text{Ag}^+$**! **Positive sols**: metal **hydroxides** ($\\text{Fe(OH)}_3, \\text{Al(OH)}_3$), **basic dyes** (methylene blue), **haemoglobin**, $\\text{TiO}_2$. **Negative sols**: **metals** (Au, Ag, Pt, Cu), **sulfides** ($\\text{As}_2\\text{S}_3, \\text{CdS}$), **acidic dyes** (eosin, Congo red), **starch, gum, clay**. Potential difference between fixed & diffused Helmholtz layers = **Zeta (electrokinetic) potential**.",
        [
          "**Electrophoresis**: movement of charged colloidal particles toward opposite electrode under an applied voltage (proves charge on sols!).",
          "**Electro-osmosis**: when particles are stopped from moving, the **dispersion medium** moves in the electric field instead!",
          "Watch **haemoglobin (blood)** — blood is a **positively charged** sol (Wait: $\\text{Fe(OH)}_3$ and haemoglobin are explicitly in NCERT's **positive sol** list!)."
        ],
        {
          formulas: [f("AgI Sol Charge", "\\text{Excess KI}: [\\text{AgI}]\\text{I}^-\\;(-);\\quad \\text{Excess AgNO}_3: [\\text{AgI}]\\text{Ag}^+\\;(+)")],
          trap: "Forgetting that **$\\text{As}_2\\text{S}_3$ and Au sols are NEGATIVE**, while **$\\text{Fe(OH)}_3$ and haemoglobin are POSITIVE**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Sol Charge", "High-Yield"]
        }
      ),
      fc(
        "Hardy-Schulze Rule, Coagulation Value, Gold Number & Emulsions",
        "Coagulation & Emulsions",
        "State Hardy-Schulze rule, coagulation value formula, Gold Number, and O/W vs W/O emulsions.",
        "**Hardy-Schulze Rule**: higher valency of the **oppositely charged flocculating ion** $\\implies$ greater coagulating power (**$\\text{Al}^{3+} > \\text{Ba}^{2+} > \\text{Na}^+$** for $-\\text{ve }\\text{As}_2\\text{S}_3$; **$[\\text{Fe(CN)}_6]^{4-} > \\text{PO}_4^{3-} > \\text{SO}_4^{2-} > \\text{Cl}^-$** for $+\\text{ve }\\text{Fe(OH)}_3$). **Coagulation value**: min mmol/L electrolyte causing coagulation in 2 hours (**INVERSE** to coagulating power!). **Gold Number**: min mg lyophilic colloid protecting **10 mL red gold sol** from **1 mL 10% NaCl** (**smaller = better protection**: gelatin $0.005\\text{--}0.01$ best, starch $\\sim 25$ weak!). **Emulsions**: **O/W** (milk, vanishing cream); **W/O** (butter, cold cream).",
        [
          "River deltas form where negatively charged muddy river water meets sea-water electrolytes ($\\text{Na}^+, \\text{Mg}^{2+}$) and coagulates!",
          "Cottrell smoke precipitator neutralizes charged carbon smoke particles using a high-voltage chamber.",
          "Mixing oppositely charged sols (e.g. $\\text{Fe(OH)}_3 + \\text{As}_2\\text{S}_3$) in proper ratio causes **mutual coagulation**."
        ],
        {
          formulas: [f("Power vs Value", "\\text{Coagulating Power} \\propto \\frac{1}{\\text{Coagulation Value}}"), f("Protective Power", "\\text{Protection} \\propto \\frac{1}{\\text{Gold Number}}")],
          trap: "Treating larger Coagulation Value or larger Gold Number as stronger — **BOTH are inversely proportional to effectiveness**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Hardy-Schulze", "High-Yield"]
        }
      )
    ],
    notes: [
      note(
        "Adsorption, Isotherms & Catalysis",
        [
          "Adsorption is surface-only and always exothermic ($\\Delta S < 0 \\implies \\Delta H < 0$). Physisorption (20-40 kJ/mol, multilayer, drops with $T$); Chemisorption (80-240 kJ/mol, monolayer, rises then falls with $T$).",
          "Freundlich: $\\frac{x}{m} = kP^{1/n}$ ($0 \\le 1/n \\le 1$), log plot slope $= 1/n$.",
          "Catalysis: Fe + Mo promoter (Haber), $\\text{V}_2\\text{O}_5$ (Contact, poisoned by $\\text{As}_2\\text{O}_3$), **ZSM-5** (alcohols $\\to$ gasoline); CO + $\\text{H}_2$ gives $\\text{CH}_4$ (Ni), $\\text{CH}_3\\text{OH}$ (Cu/ZnO-$\\text{Cr}_2\\text{O}_3$), HCHO (Cu)."
        ],
        {
          highYield: true,
          values: [v("Chemisorption vs T", "Rises then falls"), v("Freundlich Slope", "1 / n")],
          formulas: [f("Freundlich", "\\frac{x}{m} = k P^{1/n}")]
        }
      ),
      note(
        "Colloids, Coagulation, Gold Number & Emulsions",
        [
          "Size $1$-$1000\\,\\text{nm}$; gas-in-gas is NOT a colloid. Micelles form strictly above **CMC** and **Kraft temp ($T_k$)**.",
          "Prep: Bredig's arc (Au/Ag/Pt), peptization (fresh ppt + electrolyte). Purification: dialysis, electrodialysis, ultrafiltration (collodion).",
          "Positive sols: $\\text{Fe(OH)}_3$, basic dyes, haemoglobin. Negative sols: Au/Ag, $\\text{As}_2\\text{S}_3$, starch, acidic dyes. **AgI** in excess KI is negative; in excess $\\text{AgNO}_3$ is positive.",
          "Hardy-Schulze: $\\text{Al}^{3+} > \\text{Ba}^{2+} > \\text{Na}^+$; $[\\text{Fe(CN)}_6]^{4-} > \\text{PO}_4^{3-} > \\text{SO}_4^{2-} > \\text{Cl}^-$. Smaller coagulation value & smaller Gold Number = stronger! O/W = milk/vanishing cream; W/O = butter/cold cream."
        ],
        {
          highYield: true,
          values: [v("Fe(OH)3 / As2S3 Charge", "+ve / -ve"), v("Smaller Gold Number", "Better protective colloid")],
          formulas: [f("Gold Number", "\\text{Protection} \\propto \\frac{1}{\\text{Gold Number}}")]
        }
      )
    ],
    mindMap: [
      branch("Adsorption & Catalysis", "Phy/chem, Freundlich & zeolites", [
        ["Phy vs Chem & Isotherm", "Chem rises then falls; log(x/m) slope = 1/n", "\\frac{x}{m} = k P^{1/n}", true],
        ["Catalysis & Enzymes", "Mo promotes Fe; ZSM-5 alcohols -> gasoline", "", true]
      ]),
      branch("Colloids & Emulsions", "Sols, micelles, Hardy-Schulze & protection", [
        ["Sols, Prep & Charge", "CMC & T_k; Bredig/peptization; Fe(OH)3+, As2S3-", "", true],
        ["Coagulation & Emulsion", "Smaller coag val & gold no = better; O/W milk, W/O butter", "", true]
      ])
    ]
  },

  {
    slug: "metallurgy",
    overview: "Important NCERT ores, concentration methods (hydraulic, magnetic, froth flotation & NaCN depressant, Bayer & cyanide leaching), calcination vs roasting, flux/slag, Ellingham diagrams, extraction of Fe/Cu/Zn/Al, and refining (distillation, liquation, electrolytic, poling, zone, Mond, van Arkel, chromatography).",
    flashcards: [
      fc(
        "Important NCERT Ores of Al, Fe, Cu & Zn",
        "Ores & Minerals",
        "List the exact formulas of the principal NCERT ores of Aluminium, Iron, Copper, and Zinc.",
        "**Al**: **Bauxite** ($\\text{AlO}_x(\\text{OH})_{3-2x}$), **Kaolinite** ($[\\text{Al}_2(\\text{OH})_4\\text{Si}_2\\text{O}_5]$). **Fe**: **Haematite** ($\\text{Fe}_2\\text{O}_3$), **Magnetite** ($\\text{Fe}_3\\text{O}_4$), **Siderite** ($\\text{FeCO}_3$), **Iron pyrites** ($\\text{FeS}_2$). **Cu**: **Copper pyrites** ($\\text{CuFeS}_2$), **Malachite** ($\\text{CuCO}_3\\cdot\\text{Cu(OH)}_2$), **Cuprite** ($\\text{Cu}_2\\text{O}$), **Copper glance** ($\\text{Cu}_2\\text{S}$). **Zn**: **Zinc blende/Sphalerite** ($\\text{ZnS}$), **Calamine** ($\\text{ZnCO}_3$), **Zincite** ($\\text{ZnO}$).",
        [
          "All ores are minerals, but NOT all minerals are ores (only economically extractable ones!).",
          "Additional NCERT ores: **Galena** ($\\text{PbS}$), **Cassiterite** ($\\text{SnO}_2$), **Cinnabar** ($\\text{HgS}$), **Cryolite** ($\\text{Na}_3\\text{AlF}_6$).",
          "Notice **Iron pyrites ($\\text{FeS}_2$)** is NOT used as a primary ore for Fe extraction because high sulfur makes iron brittle and pollutes."
        ],
        {
          formulas: [f("Malachite & Calamine", "\\text{CuCO}_3\\cdot\\text{Cu(OH)}_2,\\quad \\text{ZnCO}_3")],
          trap: "Confusing **Calamine** ($\\text{ZnCO}_3$) with **Zincite** ($\\text{ZnO}$), or **Haematite** ($\\text{Fe}_2\\text{O}_3$) with **Magnetite** ($\\text{Fe}_3\\text{O}_4$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ores", "NCERT"]
        }
      ),
      fc(
        "Concentration: Hydraulic Washing & Magnetic Separation",
        "Concentration of Ores",
        "State the physical principle and key NCERT ore-gangue examples for Hydraulic Washing and Magnetic Separation.",
        "**Hydraulic washing (levigation / gravity separation)**: relies on **specific gravity (density) difference** between heavy oxide/native ore and lighter earthy gangue (e.g. **haematite, cassiterite $\\text{SnO}_2$, native Au**). **Magnetic separation**: relies on **magnetic property difference** (either ore OR gangue is magnetic!) — e.g. removes **magnetic wolframite ($\\text{FeWO}_4$)** from **non-magnetic cassiterite ($\\text{SnO}_2$)**, or concentrates magnetite/chromite!",
        [
          "In magnetic separation, the magnetic fraction falls closer to the magnetic roller while the non-magnetic fraction falls farther away.",
          "Notice that magnetic separation works equally well when the **gangue** is magnetic and the ore is non-magnetic (tin stone / wolframite case!).",
          "Crushing and grinding (pulverization) precedes concentration to liberate ore particles from gangue."
        ],
        {
          formulas: [f("Cassiterite Separation", "\\text{SnO}_2\\;(\\text{non-mag})\\text{ vs }\\text{FeWO}_4\\;(\\text{magnetic})")],
          trap: "Assuming magnetic separation is used only when the desired ore itself is magnetic — in tin dressing, the **impurity ($\text{FeWO}_4$)** is magnetic!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Concentration", "NCERT"]
        }
      ),
      fc(
        "Froth Flotation: Collectors, Stabilizers & Depressants",
        "Concentration of Ores",
        "State the ore class treated by Froth Flotation and the exact roles of pine oil, cresols/aniline, and $\\text{NaCN}$.",
        "Used exclusively for **SULFIDE ores** (galena $\\text{PbS}$, zinc blende $\\text{ZnS}$, copper pyrites $\\text{CuFeS}_2$), based on differential **wetting** (sulfide wetted by **oil**, gangue by **water**). **Collectors** (**pine oil, fatty acids, xanthates**): make mineral particles water-repellent (hydrophobic). **Froth stabilizers** (**cresols, aniline**): sustain the froth. **Depressant** (**$\\text{NaCN}$**): selectively prevents **$\\text{ZnS}$** from floating (forms water-soluble **$[\\text{Zn(CN)}_4]^{2-}$** complex) while allowing **$\\text{PbS}$** to float!",
        [
          "Remember **activator** ($\\text{CuSO}_4$): later reactivates depressed $\\text{ZnS}$ by coating it with a CuS film so it can be floated separately!",
          "Air paddles agitate the slurry so hydrophobic ore particles attach to air bubbles and rise to the top froth.",
          "Watch match-the-following: **pine oil = collector**, **cresol/aniline = froth stabilizer**, **NaCN = depressant**!"
        ],
        {
          formulas: [f("NaCN Depressant", "\\text{ZnS} + 4\\text{NaCN} \\rightarrow \\text{Na}_2[\\text{Zn(CN)}_4]\\;(\\text{sol.}) + \\text{Na}_2\\text{S}")],
          trap: "Saying **NaCN** depresses **PbS** — NaCN selectively depresses **ZnS** while **PbS** comes into the froth!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Froth Flotation", "High-Yield"]
        }
      ),
      fc(
        "Leaching: Bayer Process (Al) & Cyanide Process (Au/Ag)",
        "Concentration of Ores",
        "Write the exact steps of Bayer leaching of bauxite and MacArthur-Forrest cyanide extraction of Au/Ag.",
        "**Bayer process** (bauxite with $\\text{SiO}_2, \\text{Fe}_2\\text{O}_3, \\text{TiO}_2$ impurities): digest in hot conc. **NaOH ($473\\text{--}523\\,\\text{K}, 35\\text{--}36\\,\\text{bar}$)** $\\to$ soluble **$[\\text{Al(OH)}_4]^-$** (and sodium silicate!), leaving insoluble **$\\text{Fe}_2\\text{O}_3, \\text{TiO}_2$** filtered off as **red mud**! Neutralize filtrate with **$\\text{CO}_2$** (seeded with freshly made $\\text{Al(OH)}_3$) $\\to \\text{Al(OH)}_3\\downarrow$ (silicate stays dissolved!) $\\xrightarrow{1473\\,\\text{K}} \\mathbf{\\text{Al}_2\\text{O}_3}$! **Cyanide leaching (Au/Ag)**: $4\\text{M} + 8\\text{CN}^- + 2\\text{H}_2\\text{O} + \\text{O}_2 \\to 4[\\text{M(CN)}_2]^- + 4\\text{OH}^-$; displace metal with **Zinc**: $2[\\text{M(CN)}_2]^- + \\text{Zn} \\to [\\text{Zn(CN)}_4]^{2-} + 2\\text{M}\\downarrow$!",
        [
          "Notice the role of **$\\text{O}_2$** in Au/Ag leaching: oxidizes noble metal $\\text{M}^0 \\to \\text{M}^+$ (forms soluble dicyano complex); **Zn** then acts as a **reducing agent**!",
          "For silver sulfide ($\text{Ag}_2\text{S}$), excess $\text{O}_2$ pushes the reversible leaching forward by oxidizing $\\text{Na}_2\\text{S}$ to $\\text{Na}_2\\text{SO}_4$.",
          "White bauxite (rich in $\\text{SiO}_2$) uses Serpek's process ($\text{C} + \\text{N}_2 \\to \\text{AlN}$), whereas red bauxite (rich in $\\text{Fe}_2\\text{O}_3$) uses Bayer's process."
        ],
        {
          formulas: [f("Bayer Neutralization", "2\\text{Na}[\\text{Al(OH)}_4] + \\text{CO}_2 \\rightarrow \\text{Al}_2\\text{O}_3\\cdot x\\text{H}_2\\text{O}\\downarrow + 2\\text{NaHCO}_3"), f("Au Recovery", "2[\\text{Au(CN)}_2]^- + \\text{Zn} \\rightarrow [\\text{Zn(CN)}_4]^{2-} + 2\\text{Au}\\downarrow")],
          trap: "Using $\\text{CO}_2$ vs $\\text{HCl}$ — Bayer uses **$\\text{CO}_2$** (weak acid) because excess strong acid would re-dissolve $\\text{Al(OH)}_3$ as $\\text{Al}^{3+}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Leaching", "High-Yield"]
        }
      ),
      fc(
        "Calcination vs Roasting & Flux-Slag Chemistry",
        "Conversion to Oxide",
        "Distinguish Calcination from Roasting and write the matching flux/slag reactions for acidic vs basic gangue.",
        "**Calcination**: heating **below MP** in **limited / absence of air** — converts **carbonates** ($\\text{CaCO}_3 \\to \\text{CaO} + \\text{CO}_2$), hydrated oxides ($\\text{Fe}_2\\text{O}_3\\cdot x\\text{H}_2\\text{O}$), and hydroxides to oxides. **Roasting**: heating **below MP** in **excess air** — converts **sulfides** ($2\\text{ZnS} + 3\\text{O}_2 \\to 2\\text{ZnO} + 2\\text{SO}_2$) and volatilizes As/S/P impurities. **Flux + Gangue $\\to$ Slag**: acidic gangue ($\\text{SiO}_2$) + basic flux (**CaO/limestone**) $\\to$ **$\\text{CaSiO}_3$** (blast furnace); basic gangue (**FeO**) + acidic flux (**$\\text{SiO}_2$**) $\\to$ **$\\text{FeSiO}_3$** (copper smelting)!",
        [
          "Reverberatory furnace handles both roasting and smelting; sulfide ores are converted to oxides first because oxides are thermodynamically much easier to reduce with C than sulfides ($\\text{CS}_2$ is less stable than $\\text{CO}_2$!).",
          "During roasting of **copper pyrites ($\\text{CuFeS}_2$)**, it converts partially to $\\text{Cu}_2\\text{S} + \\text{FeS}$ (with FeO formed and slagged away by $\\text{SiO}_2$!).",
          "Slag is fusible, lighter than molten metal, floats on top, and prevents re-oxidation of molten metal!"
        ],
        {
          formulas: [f("Fe vs Cu Slag", "\\text{CaO} + \\text{SiO}_2 \\to \\text{CaSiO}_3;\\quad \\text{FeO} + \\text{SiO}_2 \\to \\text{FeSiO}_3")],
          trap: "Using an acidic flux for acidic $\\text{SiO}_2$ gangue — flux and gangue must always have **OPPOSITE acid-base character**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Roasting", "NCERT"]
        }
      ),
      fc(
        "Ellingham Diagrams: Slopes, Intersections & Carbon Lines",
        "Ellingham Diagrams",
        "Interpret the slopes of $\\text{M-O}$, $\\text{C}\\to\\text{CO}$, $\\text{C}\\to\\text{CO}_2$, and $\\text{CO}\\to\\text{CO}_2$ lines on an Ellingham diagram.",
        "Plots **$\\Delta_f G^\\circ$** (per mole of $\\text{O}_2$ consumed) vs **$T$** ($\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$, slope $= -\\Delta S^\\circ$). **Most $\\text{M-O}$ lines**: slope **UPWARD** ($\\Delta S^\\circ < 0$, gas consumed). **$\\text{C} + \\text{O}_2 \\to \\text{CO}_2$**: nearly **HORIZONTAL** ($\\Delta n_g = 0 \\implies \\Delta S^\\circ \\approx 0$). **$2\\text{C} + \\text{O}_2 \\to 2\\text{CO}$**: slopes **DOWNWARD** ($\\Delta n_g = +1 \\implies \\Delta S^\\circ > 0$!). **$2\\text{CO} + \\text{O}_2 \\to 2\\text{CO}_2$**: slopes **UPWARD** ($\\Delta n_g = -1$). **Reduction rule**: lower line reduces any oxide line sitting **ABOVE** it! Sharp upward kinks mark melting/boiling phase changes.",
        [
          "Below **$983\\,\\text{K}$ ($710^\\circ\\text{C}$)**, **CO** is a better reducing agent than C (CO $\\to$ $\\text{CO}_2$ sits lower); **above $983\\,\\text{K}$**, **C (coke)** becomes better (C $\\to$ CO slopes down below everything!).",
          "Although **Mg** could reduce $\\text{Al}_2\\text{O}_3$ below $1623\\,\\text{K}$ (Mg line sits below Al), **Al reduces MgO** above $1623\\,\\text{K}$ (after Mg boils!).",
          "Limitation: Ellingham predicts **thermodynamic feasibility only**, NOT reaction rate (kinetics) or solid-state diffusion barriers."
        ],
        {
          formulas: [f("Ellingham Slope", "\\text{Slope} = -\\Delta S^\\circ;\\quad 2\\text{C}+\\text{O}_2\\to 2\\text{CO}\\;(\\Delta n_g = +1,\\text{ downward})")],
          trap: "Saying **$\\text{C} + \\text{O}_2 \\to \\text{CO}_2$** slopes sharply downward — $\\text{C} \\to \\text{CO}_2$ is nearly **HORIZONTAL**; ONLY **$2\\text{C} + \\text{O}_2 \\to 2\\text{CO}$** slopes downward!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ellingham", "High-Yield"]
        }
      ),
      fc(
        "Extraction of Iron in the Blast Furnace",
        "Extraction",
        "Summarize the two temperature zones (500-800 K vs 900-1500 K) in a blast furnace and compare Pig, Cast, and Wrought iron.",
        "Charge: haematite ($\\text{Fe}_2\\text{O}_3$) + coke + limestone ($\\text{CaCO}_3$). **500-800 K (upper, cooler)**: **CO** reduces $3\\text{Fe}_2\\text{O}_3 + \\text{CO} \\to 2\\text{Fe}_3\\text{O}_4 + \\text{CO}_2$, $\\text{Fe}_3\\text{O}_4 + 4\\text{CO} \\to 3\\text{Fe} + 4\\text{CO}_2$, $\\text{Fe}_2\\text{O}_3 + \\text{CO} \\to 2\\text{FeO} + \\text{CO}_2$. **900-1500 K (lower, hotter)**: **coke C** regenerates CO ($\\text{C} + \\text{CO}_2 \\to 2\\text{CO}$) and reduces **$\\text{FeO} + \\text{CO/C} \\to \\text{Fe}$**; slag **$\\text{CaSiO}_3$** floats on liquid iron. Types: **Pig iron** (**~4% C**, brittle); **Cast iron** (**~3% C**, melted pig + scrap); **Wrought iron** (**<0.2% C**, **purest commercial iron**, malleable!).",
        [
          "At the bottom tuyeres (~2170 K), coke burns in hot air blast to $\\text{CO}_2$, which rises and meets red-hot coke giving CO.",
          "Wrought iron is made by oxidizing impurities out of cast iron in a reverberatory furnace lined with **haematite** ($\\text{Fe}_2\\text{O}_3 + 3\\text{C} \\to 2\\text{Fe} + 3\\text{CO}$).",
          "Above **1073 K** ($\text{C} + \\text{O}_2$ vs $\text{FeO}$ line), **coke directly** reduces FeO."
        ],
        {
          formulas: [f("Iron Purity Order", "\\text{Wrought } (<0.2\\%\\text{ C}) > \\text{Steel} > \\text{Cast } (\\sim 3\\%) > \\text{Pig } (\\sim 4\\%\\text{ C})")],
          trap: "Calling **cast iron** the purest form of commercial iron — **wrought iron** is the purest malleable commercial form!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Iron", "NCERT"]
        }
      ),
      fc(
        "Extraction of Copper & Zinc",
        "Extraction",
        "Write the reactions forming copper matte, blister copper, and zinc spelter, plus hydrometallurgy of low-grade copper.",
        "**Copper** (from $\\text{CuFeS}_2$): roast + smelt with **$\\text{SiO}_2$** $\\to$ **$\text{FeSiO}_3$ slag** + **copper matte ($\\text{Cu}_2\\text{S} + \\text{FeS}$)**. In Bessemer converter (with silica lining + air blast), FeS oxidizes to FeO (slags off), then **self-reduction (auto-reduction)**: $2\\text{Cu}_2\\text{O} + \\text{Cu}_2\\text{S} \\to 6\\text{Cu} + \\mathbf{\\text{SO}_2\\uparrow}$ (escaping $\\text{SO}_2$ bubbles give **blister copper**, ~98% pure!). Low-grade Cu ores use **hydrometallurgy** (acid/bacteria leach $\\to \\text{Cu}^{2+}$ reduced by scrap **Fe or $\\text{H}_2$**). **Zinc**: roasted $\\text{ZnO} + \\text{C} \\xrightarrow{1673\\,\\text{K}} \\text{Zn} + \\text{CO}$ (distilled & rapidly chilled to **spelter**!).",
        [
          "Why Zn is reduced at $1673\\,\\text{K}$ (higher than Fe!): the $\\text{ZnO}$ line sits lower on the Ellingham diagram, so $\\text{C}\\to\\text{CO}$ crosses it only near $1270\\,\\text{K}$ (commercial $1673\\,\\text{K}$ > Zn BP $1180\\,\\text{K}$, so Zn distills out as vapour!).",
          "Composition of **copper matte**: **$\\text{Cu}_2\\text{S} + \\text{FeS}$** (NOT $\\text{CuS}$!).",
          "Self-reduction also applies to **Pb** (galena PbS) and **Hg** (cinnabar HgS)."
        ],
        {
          formulas: [f("Blister Copper", "2\\text{Cu}_2\\text{O} + \\text{Cu}_2\\text{S} \\rightarrow 6\\text{Cu} + \\text{SO}_2\\uparrow"), f("Zinc Reduction", "\\text{ZnO} + \\text{C} \\xrightarrow{\\text{coke},\\,1673\\,\\text{K}} \\text{Zn} + \\text{CO}")],
          trap: "Writing $\\text{CuS} + \\text{FeS}$ for copper matte or saying $\\text{CO}_2$ blisters cause the appearance of blister copper — matte is **$\\text{Cu}_2\\text{S} + \\text{FeS}$** and blisters come from escaping **$\\text{SO}_2$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Copper & Zinc", "PYQ"]
        }
      ),
      fc(
        "Extraction of Aluminium: Hall-Heroult Process",
        "Extraction",
        "State the exact electrolyte composition, electrode reactions, and reason carbon anodes are consumed in Hall-Heroult electrolysis.",
        "Electrolyte: purified **$\\text{Al}_2\\text{O}_3$** dissolved in molten **cryolite ($\\text{Na}_3\\text{AlF}_6$)** + **fluorspar ($\\text{CaF}_2$)** (dramatically **lowers melting point** from $>2300\\,\\text{K}$ to $\\sim 1150\\,\\text{K}$ and **increases electrical conductivity**!). **Cathode** (carbon-lined steel tank): $\\text{Al}^{3+} + 3e^- \\to \\text{Al}(l)$. **Anode** (graphite rods): $\\text{C} + \\text{O}^{2-} \\to \\text{CO} + 2e^-$ and $\\text{C} + 2\\text{O}^{2-} \\to \\text{CO}_2 + 4e^-$ — **graphite anode burns away (~0.5 kg C consumed per kg Al!)** and must be replaced periodically!",
        [
          "Overall net reaction: $2\\text{Al}_2\\text{O}_3 + 3\\text{C} \\to 4\\text{Al} + 3\\text{CO}_2$ (carbon lowers the required voltage via coupled exothermic $\\text{CO/CO}_2$ formation!).",
          "Why chemical reduction with coke fails economically for Al: $\\text{Al}_2\\text{O}_3$ sits so low on the Ellingham diagram that C crosses it only above $\\sim 2300\\,\\text{K}$ (forms unwanted $\\text{Al}_4\\text{C}_3$ too!).",
          "Remember **electrochemical metallurgy** ($\Delta G^\\circ = -nFE^\\circ$): also extracts Na, Mg, K from molten salts."
        ],
        {
          formulas: [f("Hall-Heroult Net", "2\\text{Al}_2\\text{O}_3 + 3\\text{C} \\rightarrow 4\\text{Al} + 3\\text{CO}_2")],
          trap: "Thinking $\\text{Na}_3\\text{AlF}_6$ acts as the source of Al instead of **lowering MP & raising conductivity**, or thinking graphite anodes are permanent and inert!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Aluminium", "High-Yield"]
        }
      ),
      fc(
        "Refining I: Distillation, Liquation, Electrolytic & Poling",
        "Refining of Metals",
        "Match **Distillation, Liquation, Electrolytic Refining, and Poling** to their exact principles, metals, and anode-mud components.",
        "1) **Distillation**: low-boiling metals (**Zn, Hg, Cd**) boil off leaving non-volatile impurities. 2) **Liquation**: low-melting metals (**Sn, Pb, Bi**) melt and flow down a sloping hearth away from high-MP gangue. 3) **Electrolytic refining** (**Cu, Ag, Zn, Pb**): **impure metal = ANODE**, thin **pure strip = CATHODE**, soluble salt electrolyte; less reactive noble impurities (**Au, Ag, Pt, Se, Te, Sb**) settle beneath anode as **anode mud**! 4) **Poling**: stirring molten blister Cu or Sn with green wood poles (hydrocarbon gases reduce trace $\\text{Cu}_2\\text{O} / \\text{SnO}_2$ oxides!).",
        [
          "In electrolytic refining of copper, more active impurities (Fe, Zn, Ni) dissolve into the $\\text{CuSO}_4$ solution as ions and do NOT plate onto the cathode.",
          "Recovery of gold, silver, and platinum from copper anode mud pays for much of the electricity cost of refining!",
          "Distillation targets **low boiling point**, whereas liquation targets **low melting point**."
        ],
        {
          formulas: [f("Electrolytic Setup", "\\text{Anode}: \\text{Impure M} \\to \\text{M}^{n+} + ne^-;\\quad \\text{Cathode}: \\text{M}^{n+} + ne^- \\to \\text{Pure M}")],
          trap: "Swapping **Distillation** (Zn/Hg, low BP) and **Liquation** (Sn/Pb, low MP), or placing the impure metal at the cathode!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Refining", "NCERT"]
        }
      ),
      fc(
        "Refining II: Zone Refining, Mond, van Arkel & Chromatography",
        "Refining of Metals",
        "State the principle, exact temperature steps, and target metals for **Zone Refining, Mond Process, van Arkel Method, and Chromatography**.",
        "1) **Zone refining**: semiconductor-grade **Si, Ge, B, Ga, In** — **impurities are MORE soluble in the molten zone than in the solid**, moving to one end with a sliding ring heater! 2) **Mond Process** (Ni): impure **Ni** $+ 4\\text{CO} \\xrightarrow{330\\text{--}350\\,\\text{K}} \\text{Ni(CO)}_4(g) \\xrightarrow{450\\text{--}470\\,\\text{K}} \\text{pure Ni} + 4\\text{CO}$. 3) **van Arkel (iodide)** (Zr, Ti): crude **Zr/Ti** $+ 2\\text{I}_2 \\xrightarrow{\\text{vac},\\,870\\,\\text{K}} \\text{ZrI}_4/\\text{TiI}_4(g) \\xrightarrow{\\text{W filament},\\,\\sim 1800\\text{--}2075\\,\\text{K}} \\text{pure Zr/Ti} + 2\\text{I}_2$ (strips $\\text{O, N}$!). 4) **Chromatography**: differential adsorption of **trace/similar elements** (lanthanoids).",
        [
          "Both **Mond** and **van Arkel** are **vapour-phase refining** methods: require (a) volatile compound formation with a reagent, AND (b) easy thermal decomposition to recover pure metal!",
          "In zone refining, the impure end of the rod is simply cut off after repeated passes.",
          "van Arkel is crucial for producing ultra-pure Zr/Ti used in space and nuclear engineering."
        ],
        {
          formulas: [f("Mond", "\\text{Ni} + 4\\text{CO} \\underset{450\\text{--}470\\,\\text{K}}{\\overset{330\\text{--}350\\,\\text{K}}{\\rightleftharpoons}} \\text{Ni(CO)}_4"), f("van Arkel", "\\text{Zr} + 2\\text{I}_2 \\xrightarrow{870\\,\\text{K}} \\text{ZrI}_4 \\xrightarrow{2075\\,\\text{K}} \\text{Zr} + 2\\text{I}_2")],
          trap: "Saying **zone refining** works because impurities are more soluble in the solid crystal — they are **more soluble in the MELT**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Refining", "High-Yield"]
        }
      )
    ],
    notes: [
      note(
        "Ores, Concentration & Ellingham Diagrams",
        [
          "Ores: Haematite ($\\text{Fe}_2\\text{O}_3$), Siderite ($\\text{FeCO}_3$), Calamine ($\\text{ZnCO}_3$), Zinc blende ($\\text{ZnS}$), Malachite ($\\text{CuCO}_3\\cdot\\text{Cu(OH)}_2$), Copper pyrites ($\\text{CuFeS}_2$), Cassiterite ($\\text{SnO}_2$).",
          "Froth flotation (sulfides): pine oil = collector, cresol = stabilizer, **NaCN = depressant for ZnS** (PbS floats!).",
          "Bayer leaching: bauxite + hot NaOH $\\to [\\text{Al(OH)}_4]^-$ (red mud $\\text{Fe}_2\\text{O}_3/\\text{TiO}_2$) $\\xrightarrow{\\text{CO}_2} \\text{Al(OH)}_3$. Cyanide leaching: $\\text{O}_2$ oxidizes Au/Ag, **Zn** displaces them.",
          "Ellingham ($\\Delta G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ$): $\\text{C}\\to\\text{CO}_2$ flat; **$2\\text{C}+\\text{O}_2\\to 2\\text{CO}$ slopes DOWN** (beats CO above $983\\,\\text{K}$!). Feasibility only, not kinetics."
        ],
        {
          highYield: true,
          values: [v("NaCN Depressant", "Holds back ZnS; PbS floats"), v("C -> CO vs CO -> CO2", "Crossover at ~983 K")],
          formulas: [f("Au Displacement", "2[\\text{Au(CN)}_2]^- + \\text{Zn} \\rightarrow [\\text{Zn(CN)}_4]^{2-} + 2\\text{Au}")]
        }
      ),
      note(
        "Extraction & Refining of Metals",
        [
          "Fe blast furnace: 500-800 K (CO reduces), 900-1500 K (C/CO reduces FeO); slag $\\text{CaSiO}_3$; **wrought iron ($<0.2\\%$ C)** purest.",
          "Cu: matte ($\\text{Cu}_2\\text{S}+\\text{FeS}$), slag $\\text{FeSiO}_3$, self-reduction to blister Cu ($\\text{SO}_2$ bubbles). Zn: ZnO + C at 1673 K.",
          "Hall-Heroult Al: $\\text{Al}_2\\text{O}_3 + \\text{Na}_3\\text{AlF}_6 + \\text{CaF}_2$; graphite anodes burn to $\\text{CO/CO}_2$ (~0.5 kg C per kg Al).",
          "Refining: Distillation (Zn, Hg), Liquation (Sn, Pb), Electrolytic (Cu anode mud Au/Ag/Pt), Zone (Si, Ge — melt!), **Mond (Ni, $\\text{Ni(CO)}_4$)**, **van Arkel (Zr, Ti, $\\text{MI}_4$)**."
        ],
        {
          highYield: true,
          values: [v("Mond / van Arkel / Zone", "Ni / Zr, Ti / Si, Ge"), v("Hall-Heroult Anode", "Consumed graphite (~0.5 kg C/kg Al)")],
          formulas: [f("Blister Copper", "2\\text{Cu}_2\\text{O} + \\text{Cu}_2\\text{S} \\rightarrow 6\\text{Cu} + \\text{SO}_2")]
        }
      )
    ],
    mindMap: [
      branch("Concentration & Ellingham", "Ores, flotation, leaching & dG-T", [
        ["Flotation & Leaching", "NaCN depresses ZnS; Bayer CO2; Au + Zn", "", true],
        ["Ellingham", "2C+O2->2CO slopes down; feasibility only", "\\Delta_f G^\\circ = \\Delta H^\\circ - T\\Delta S^\\circ", true]
      ]),
      branch("Extraction & Refining", "Fe, Cu, Zn, Al & purification", [
        ["Fe/Cu/Zn/Al", "Wrought purest; Cu matte/blister; Al burns C anode", "", true],
        ["Refining", "Mond Ni; van Arkel Zr/Ti; Zone Si/Ge (melt)", "", true]
      ])
    ]
  },

  {
    slug: "polymers-and-everyday-life",
    overview: "Polymer classifications, free-radical vs Ziegler-Natta (LDPE/HDPE), all NCERT addition/rubber/condensation/thermosetting/biodegradable polymers, molecular weights (Mn, Mw, PDI), drug targets, antacids vs antihistamines, tranquilizers/analgesics, antibiotics/antiseptics, sweeteners, preservatives, and soaps/detergents.",
    flashcards: [
      fc(
        "Polymer Classification: Forces & Thermal Behavior",
        "Polymer Classification",
        "Compare Elastomers, Fibres, Thermoplastics, and Thermosetting polymers on intermolecular forces and NCERT examples.",
        "Increasing intermolecular force: **Elastomers** (weakest vdW, few cross-links, stretch & recoil: **Buna-S, Buna-N, neoprene, vulcanized rubber**) $<$ **Thermoplastics** (intermediate, linear/slightly branched, **remeltable**: **polythene, polystyrene, PVC, Teflon**) $<$ **Fibres** (strong **H-bonding / dipole-dipole**, high tensile strength: **Nylon-6,6, Terylene/Dacron**). **Thermosetting** (heavy **3D covalent cross-links**, **infusible / non-remeltable**: **Bakelite, urea-formaldehyde, melamine-formaldehyde**!).",
        [
          "By source: Natural (starch, cellulose, proteins, natural rubber), Semi-synthetic (cellulose acetate/rayon, cellulose nitrate), Synthetic (polythene, Nylon-6,6, Buna-S).",
          "Homopolymers have ONE repeating monomer (PVC, polythene, Teflon, Nylon-6); Copolymers have $\\ge 2$ different monomers (Buna-S, Buna-N, Nylon-6,6, Dacron, PHBV).",
          "Once heated and set in a mold, thermosetting polymers undergo permanent chemical cross-linking and cannot be reshaped."
        ],
        {
          formulas: [f("Force Strength", "\\text{Elastomers} < \\text{Thermoplastics} < \\text{Fibres}")],
          trap: "Classifying **Nylon-6,6** as a homopolymer or **Bakelite** as a thermoplastic — Nylon-6,6 is a copolymer fibre, and Bakelite is **thermosetting**!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Polymers", "NCERT"]
        }
      ),
      fc(
        "LDPE vs HDPE & Free-Radical Addition Mechanism",
        "Addition Polymers",
        "Compare LDPE and HDPE synthesis conditions, catalyst, chain branching, and mechanical properties.",
        "**LDPE** (Low-Density Polythene): free-radical addition (**$350\\text{--}570\\,\\text{K}$, $1000\\text{--}2000\\,\\text{atm}$**, trace $\\text{O}_2$ or peroxide initiator) $\\to$ **highly branched**, chemically inert, tough yet **flexible** (squeeze bottles, toys, flexible pipes!). **HDPE** (High-Density Polythene): **Ziegler-Natta catalyst ($\\text{TiCl}_4 + \\text{Al(C}_2\\text{H}_5)_3$)** at **$333\\text{--}343\\,\\text{K}$, $6\\text{--}7\\,\\text{atm}$** $\\to$ **linear closely packed**, **harder & stiffer** (buckets, dustbins, bottles, rigid pipes!).",
        [
          "Free-radical polymerization has 3 steps: (1) Chain initiation (benzoyl/tert-butyl peroxide $\\to$ radicals), (2) Chain propagation, (3) Chain termination (coupling or disproportionation).",
          "Because Ziegler-Natta works at low pressure & temperature via coordination polymerization, it eliminates H-abstraction branching.",
          "Both LDPE and HDPE use the exact same monomer (**ethene, $\\text{CH}_2\\text{=CH}_2$**)."
        ],
        {
          formulas: [f("Ziegler-Natta", "\\text{TiCl}_4 + \\text{Al(C}_2\\text{H}_5)_3")],
          trap: "Mixing up **LDPE** (high pressure $1000$–$2000\\,\\text{atm}$, branched) with **HDPE** (low pressure $6$–$7\\,\\text{atm}$, Ziegler-Natta, linear)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Polythene", "High-Yield"]
        }
      ),
      fc(
        "Key Addition Polymers: Teflon, PAN, PVC & Polystyrene",
        "Addition Polymers",
        "Give the exact monomer, initiator/catalyst, and signature NCERT use for **Teflon, PAN (Orlon/Acrilan), PVC, Polypropene, and Polystyrene**.",
        "**Teflon (PTFE)**: tetrafluoroethene (**$\\text{CF}_2\\text{=CF}_2$**) + persulfate catalyst, high $P$ (non-stick cookware, chemical seals/gaskets). **PAN (Orlon / Acrilan)**: acrylonitrile (**$\\text{CH}_2\\text{=CH-CN}$**) + peroxide (commercial wool substitute!). **PVC**: vinyl chloride (**$\\text{CH}_2\\text{=CH-Cl}$**) (raincoats, water pipes, vinyl flooring). **Polypropene**: propene (ropes, toys, pipes, fibres). **Polystyrene**: styrene (**$\\text{Ph-CH=CH}_2$**) (radio/TV cabinets, insulation, toys).",
        [
          "**PMMA** (polymethyl methacrylate / Plexiglas / Perspex): monomer methyl methacrylate (aircraft windows, lenses).",
          "PTFE resists heat and attack by almost all corrosive reagents (including aqua regia) due to ultra-strong C–F bonds.",
          "Notice ALL addition polymers have the exact same empirical composition as their monomers (100% atom economy — no small molecule lost!)."
        ],
        {
          formulas: [f("PTFE & PAN", "n\\,\\text{CF}_2\\text{=CF}_2 \\to \\text{PTFE};\\quad n\\,\\text{CH}_2\\text{=CHCN} \\to \\text{PAN}")],
          trap: "Calling **Orlon / Acrilan** a polyester or polyamide — it is **PAN (polyacrylonitrile)**, an addition polymer!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Polymers", "NCERT"]
        }
      ),
      fc(
        "Natural Rubber, Vulcanization & Synthetic Rubbers",
        "Rubbers",
        "State the exact monomer & stereochemistry of natural rubber vs gutta-percha, vulcanization conditions, and monomers of **Buna-S, Buna-N, and Neoprene**.",
        "**Natural rubber**: ***cis*-1,4-polyisoprene** (monomer: **isoprene = 2-methyl-1,3-butadiene**; weak vdW coiled chains give elasticity!). **Gutta-percha**: *trans*-1,4-polyisoprene (non-elastic!). **Vulcanization**: heating raw rubber with **sulfur** at **$373\\text{--}415\\,\\text{K}$** forms **disulfide ($-\\text{S-S}-$) cross-links** at reactive double-bond sites (~**5% S** for tyre rubber!). **Buna-S** (SBR, tough tyres): **1,3-butadiene + styrene**. **Buna-N** (NBR, oil/solvent seals): **1,3-butadiene + acrylonitrile**. **Neoprene** (oil/chemical resistant hoses): **chloroprene = 2-chloro-1,3-butadiene**.",
        [
          "In **Buna-S / Buna-N**: **Bu** = 1,3-butadiene, **Na** = sodium catalyst, **S** = styrene, **N** = acrylonitrile.",
          "Vulcanized rubber avoids tackiness at high $T$, stays flexible at low $T$, absorbs less water, and resists oxidizing agents.",
          "Watch **isoprene** (2-methyl-1,3-butadiene) vs **chloroprene** (2-chloro-1,3-butadiene) — both are 2-substituted 1,3-butadienes!"
        ],
        {
          formulas: [f("Natural Rubber", "\\text{cis-1,4-polyisoprene (2-methyl-1,3-butadiene)}"), f("Neoprene", "\\text{Polychloroprene (2-chloro-1,3-butadiene)}")],
          trap: "Writing **trans**-1,4-polyisoprene for elastic natural rubber, or saying **N** in Buna-N stands for nitrogen/neoprene (it stands for **acryloNitrile**!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Rubbers", "High-Yield"]
        }
      ),
      fc(
        "Condensation Polymers: Polyamides & Polyesters",
        "Condensation Polymers",
        "State exact monomers, eliminated small molecules, and linkages for **Nylon-6,6, Nylon-6, Terylene (Dacron), and Glyptal**.",
        "**Nylon-6,6** (amide $-\\text{CO-NH}-$): **adipic acid** ($6\\text{ C}$: $\\text{HOOC(CH}_2)_4\\text{COOH}$) + **hexamethylenediamine** ($6\\text{ C}$: $\\text{H}_2\\text{N(CH}_2)_6\\text{NH}_2$), loses $\\text{H}_2\\text{O}$. **Nylon-6** (perlon, amide): **caprolactam** (single $6\\text{ C}$ cyclic lactam heated with water at $533\\text{--}543\\,\\text{K}$!). **Terylene / Dacron** (ester $-\\text{COO}-$): **ethylene glycol + terephthalic acid** (benzene-1,4-dicarboxylic acid; Zn-acetate + $\\text{Sb}_2\\text{O}_3$ catalyst!). **Glyptal** (alkyd resin paint/lacquer): **ethylene glycol + phthalic acid** (benzene-1,2-dicarboxylic acid!).",
        [
          "Nylon-6,6 makes sheets, bristles, and textiles; Nylon-6 makes tyre cords, fabrics, and ropes.",
          "Dacron/Terylene is crease-resistant and blended with cotton (**terycot**) or wool (**terywool**).",
          "In **Glyptal vs Terylene**, both use ethylene glycol — only the benzene dicarboxylic acid switches from **1,2 (phthalic $\\to$ Glyptal)** to **1,4 (terephthalic $\\to$ Terylene/Dacron)**!"
        ],
        {
          formulas: [f("Nylon-6,6", "\\text{Adipic acid (6C)} + \\text{Hexamethylenediamine (6C)}"), f("Terylene vs Glyptal", "\\text{EG + Terephthalic (1,4)} \\text{ vs } \\text{EG + Phthalic (1,2)}")],
          trap: "Giving **caprolactam** a second co-monomer for Nylon-6, or swapping **phthalic acid (Glyptal)** and **terephthalic acid (Terylene/Dacron)**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Condensation", "High-Yield"]
        }
      ),
      fc(
        "Cross-Linked Thermosetting Resins: Bakelite, Melamine & UF",
        "Condensation Polymers",
        "Distinguish **Novolac vs Bakelite**, and state monomers & uses of **Melamine-formaldehyde** and **Urea-formaldehyde** resins.",
        "**Phenol + Formaldehyde** ($\\text{H}^+$ or $\\text{OH}^-$): first yields **o-/p-hydroxymethylphenol**, which condenses to **LINEAR soluble Novolac** (used in paints!). Heating Novolac with excess **formaldehyde** forms **3D cross-linked infusible Bakelite** (electrical switches, combs, phonograph records, handles!). **Melamine-formaldehyde**: **melamine (3-amino-triazine ring) + formaldehyde** $\\to$ **unbreakable crockery**! **Urea-formaldehyde**: urea + formaldehyde (unbreakable cups, laminated sheets).",
        [
          "Why Novolac stays linear while Bakelite cross-links: Novolac chains are joined mainly by $-\\text{CH}_2-$ bridges at ortho positions, leaving free ortho/para positions for further cross-linking with HCHO into Bakelite!",
          "Note that melamine itself contains **3 ring nitrogens + 3 exocyclic $-\\text{NH}_2$ groups** (6 N atoms, formula $\\text{C}_3\\text{H}_6\\text{N}_6$).",
          "All three (Bakelite, Melamine, Urea-formaldehyde) are **thermosetting** condensation polymers."
        ],
        {
          formulas: [f("Novolac vs Bakelite", "\\text{Novolac}:\\text{linear (paints)};\\quad \\text{Bakelite}:\\text{cross-linked (switches)}")],
          trap: "Saying Novolac is cross-linked or calling Bakelite a thermoplastic — **Novolac is linear**, and **Bakelite is thermosetting cross-linked**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Thermosetting", "PYQ"]
        }
      ),
      fc(
        "Biodegradable Polymers & Polymer Molecular Weight (PDI)",
        "Polymers",
        "State the exact monomers of **PHBV** and **Nylon-2-nylon-6**, and define $M_n, M_w,$ and **PDI**.",
        "**Biodegradable polymers**: 1) **PHBV** (poly-$\\beta$-hydroxybutyrate-co-$\\beta$-hydroxyvalerate; specialty packaging, orthopedic devices, controlled drug capsules!): **3-hydroxybutanoic acid + 3-hydroxypentanoic acid** (polyester linkage!). 2) **Nylon-2-nylon-6** (polyamide!): **glycine ($\\text{H}_2\\text{NCH}_2\\text{COOH}$, 2 C) + $\\epsilon$-aminocaproic acid ($\\text{H}_2\\text{N(CH}_2)_5\\text{COOH}$, 6 C)**! **PDI (Polydispersity Index)** $= \\frac{\\bar{M}_w}{\\bar{M}_n}$: **$\\bar{M}_w \\ge \\bar{M}_n \\implies \\text{PDI} \\ge 1$** ($= 1$ for monodisperse **natural proteins**; $> 1$ for synthetic polymers!).",
        [
          "Formulas: $\\bar{M}_n = \\frac{\\sum N_i M_i}{\\sum N_i}$ (number-average, measured by colligative properties!) and $\\bar{M}_w = \\frac{\\sum N_i M_i^2}{\\sum N_i M_i}$ (weight-average, measured by light scattering/ultracentrifugation!).",
          "PGA (polyglycolic acid) and PLA (polylactic acid) are biodegradable surgical sutures (**Dextron**).",
          "In PHBV, the 3-hydroxybutanoic unit supplies stiffness while 3-hydroxypentanoic acid adds flexibility."
        ],
        {
          formulas: [f("PDI", "\\text{PDI} = \\frac{\\bar{M}_w}{\\bar{M}_n} \\ge 1"), f("Mn vs Mw", "\\bar{M}_n = \\frac{\\sum N_i M_i}{\\sum N_i},\\quad \\bar{M}_w = \\frac{\\sum N_i M_i^2}{\\sum N_i M_i}")],
          trap: "Writing $\\text{PDI} = M_n / M_w$ (gives $< 1$!) or naming **Nylon-6** biodegradable instead of **Nylon-2-nylon-6**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Biodegradable", "PYQ"]
        }
      ),
      fc(
        "Drug Targets, Antacids vs Antihistamines",
        "Chemistry in Everyday Life",
        "Distinguish agonists vs antagonists, competitive vs allosteric enzyme inhibitors, and why **ranitidine/cimetidine** do NOT treat allergies.",
        "**Agonists** mimic natural chemical messengers (switch receptor ON when messenger is lacking); **Antagonists** bind to receptors and **BLOCK** the natural message. **Enzyme inhibitors**: competitive (compete at **active site**); non-competitive (bind **allosteric site**, changing active-site shape!). **Antacids**: neutralize acid ($\\text{NaHCO}_3, \\text{Mg(OH)}_2, \\text{Al(OH)}_3$); **Cimetidine (Tagamet) & Ranitidine (Zantac)** block **stomach H2 receptors** (prevent histamine-stimulated acid release!). **Antihistamines** (allergies/cold): **Brompheniramine (Dimetapp), Terfenadine (Seldane)** act on **H1 receptors**!",
        [
          "Metal hydroxides ($\\text{Mg(OH)}_2, \\text{Al(OH)}_3$) beat excess $\\text{NaHCO}_3$ as antacids because insoluble hydroxides do NOT raise stomach pH above neutral (excess $\\text{NaHCO}_3$ makes stomach alkaline, triggering rebound acid!).",
          "Receptors are embedded in cell membranes with their active binding site projecting outward.",
          "Four main drug classifications: pharmacological effect, drug action, chemical structure, and molecular target."
        ],
        {
          formulas: [f("Receptor Split", "\\text{H2 blocker (Antacid)}: \\text{Ranitidine};\\quad \\text{H1 blocker (Allergy)}: \\text{Terfenadine}")],
          trap: "Classifying **cimetidine / ranitidine** as anti-allergy antihistamines — they block stomach H2 receptors to treat **acidity/ulcers**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Drugs", "High-Yield"]
        }
      ),
      fc(
        "Tranquilizers & Analgesics (Narcotic vs Non-Narcotic)",
        "Chemistry in Everyday Life",
        "Classify key NCERT **tranquilizers, barbiturates, antidepressants, non-narcotic analgesics, and narcotic analgesics**.",
        "**Antidepressant tranquilizers** (inhibit noradrenaline-degrading enzymes): **Iproniazid, Phenelzine (Nardil)**. **Mild tranquilizers** (tension): **Chlordiazepoxide, Meprobamate, Equanil** (controls depression + hypertension), **Valium, Serotonin**. **Barbiturates** (hypnotic / sleep-producing!): **Veronal, Amytal, Nembutal, Luminal, Seconal**. **Non-narcotic analgesics**: **Aspirin** (inhibits prostaglandin synthesis; analgesic + antipyretic + **anti-inflammatory + prevents blood clotting/heart attacks!**) and **Paracetamol** (antipyretic + analgesic, **NOT anti-inflammatory**). **Narcotic analgesics**: **Morphine, Heroin, Codeine** (opiate alkaloids — post-operative/terminal pain; addictive!).",
        [
          "Aspirin is **2-acetoxybenzoic acid** (acetylsalicylic acid), toxic to liver & irritates stomach lining (hydrolyzes in stomach to salicylic acid).",
          "Equanil is a classic NCERT match-the-following answer for **depression + hypertension**.",
          "Heroin is diacetylmorphine; Codeine is a mild narcotic used in cough syrups."
        ],
        {
          formulas: [f("Aspirin", "\\text{2-Acetoxybenzoic acid (anti-clotting, anti-inflammatory)}")],
          trap: "Calling **Barbiturates** (Veronal, Luminal) non-habit-forming, or claiming **Paracetamol** prevents blood clotting like Aspirin!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Drugs", "NCERT"]
        }
      ),
      fc(
        "Antibiotics, Antiseptics, Disinfectants & Antifertility Drugs",
        "Chemistry in Everyday Life",
        "Distinguish **bactericidal vs bacteriostatic** antibiotics, **antiseptics vs disinfectants**, and name key NCERT examples.",
        "**Bactericidal** (kill microbes): **Penicillin, Aminoglycosides, Ofloxacin**. **Bacteriostatic** (inhibit growth): **Erythromycin, Tetracycline, Chloramphenicol** (broad-spectrum; oral for **typhoid, dysentery, meningitis**!). **Narrow-spectrum**: Penicillin G; **Broad-spectrum**: Ampicillin, Amoxycillin, Chloramphenicol, Vancomycin, Ofloxacin. **Antiseptics** (living tissue): **Dettol** (**chloroxylenol + $\\alpha$-terpineol**), **Bithional** (added to soaps), **$2\\text{--}3\\%$ tincture of $\\text{I}_2$**, iodoform, boric acid (weak eye antiseptic), **$0.2\\%$ phenol**! **Disinfectants** (floors/drains): **$1\\%$ phenol**, $\\text{Cl}_2$ (0.2-0.4 ppm water), low-conc. $\\text{SO}_2$. **Antifertility**: **Norethindrone** (progesterone) + **Ethynylestradiol (Novestrol)** (estrogen).",
        [
          "**Salvarsan** (Paul Ehrlich, arsenic drug for syphilis) and **Prontosil** (first sulfa-drug converted in body to **sulphanilamide**) are historic antibiotic milestones!",
          "Notice **Phenol** acts as an **antiseptic at $0.2\\%$** and as a **disinfectant at $1\\%$**!",
          "Dysidazirine is a synthetic antibiotic effective against certain cancer cells (NCERT note)."
        ],
        {
          formulas: [f("Phenol Cutoff", "0.2\\%\\;(\\text{Antiseptic})\\quad\\text{vs}\\quad 1\\%\\;(\\text{Disinfectant})")],
          trap: "Mixing up **bactericidal** (Ofloxacin, Penicillin, Aminoglycosides) with **bacteriostatic** (Chloramphenicol, Tetracycline, Erythromycin), or forgetting **$\\alpha$-terpineol** inside Dettol!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Antimicrobials", "High-Yield"]
        }
      ),
      fc(
        "Sweeteners, Food Preservatives, Antioxidants & Detergents",
        "Food & Detergents",
        "Compare the 4 NCERT artificial sweeteners, food preservatives/antioxidants, and 3 synthetic detergent classes.",
        "**Sweeteners** (vs sucrose): **Aspartame** (**$100\\times$**, methyl ester of Asp-Phe dipeptide, **unstable at cooking temp — cold foods/drinks only!**), **Saccharin** (**$550\\times$**, first popular, excreted unchanged), **Sucralose** (**$600\\times$**, trichloro-sucrose, **heat-stable at cooking temp!**), **Alitame** (**$2000\\times$**, very potent, hard to control sweetness). **Preservatives**: table salt, sugar, **sodium benzoate** ($\\text{C}_6\\text{H}_5\\text{COONa}$), sorbic acid & propanoic acid salts. **Antioxidants** (prevent fat rancidity): **BHT & BHA**. **Detergents**: **Anionic** (sodium lauryl sulfate / alkylbenzenesulfonate — toothpaste & laundry!), **Cationic** (cetyltrimethylammonium bromide — **germicidal**, hair conditioners!), **Non-ionic** (PEG + stearic acid ester — **liquid dishwashing**!).",
        [
          "Only **sodium and potassium soaps** are water-soluble; Ca/Mg soaps precipitate as insoluble **scum** in hard water!",
          "**Unbranched (straight) alkyl chains** in detergents are **biodegradable**; highly branched chains resist bacterial breakdown and cause persistent river foaming.",
          "Transparent soaps dissolve soap in ethanol then evaporate excess solvent; shaving soaps contain **glycerol** (prevents rapid drying) and **rosin** (forms lather-rich sodium rosinate!)."
        ],
        {
          formulas: [f("Sweetness Scale", "\\text{Aspartame }100\\times < \\text{Saccharin }550\\times < \\text{Sucralose }600\\times < \\text{Alitame }2000\\times")],
          trap: "Using **Aspartame** in baking/hot tea (breaks down on heating!) instead of **Sucralose**, or calling branched detergents biodegradable!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Food & Detergents", "High-Yield"]
        }
      )
    ],
    notes: [
      note(
        "Polymers: Addition, Rubbers, Condensation & Biodegradables",
        [
          "Forces: Elastomers $<$ Thermoplastics $<$ Fibres; Thermosetting (Bakelite, Melamine, UF) = non-remeltable 3D cross-links.",
          "LDPE ($350$-$570\\,\\text{K}$, $1000$-$2000\\,\\text{atm}$, branched) vs HDPE (**Ziegler-Natta $\\text{TiCl}_4+\\text{AlEt}_3$**, linear). PTFE ($\\text{CF}_2\\text{=CF}_2$), PAN/Orlon ($\\text{CH}_2\\text{=CHCN}$), PVC ($\\text{CH}_2\\text{=CHCl}$).",
          "Natural rubber = *cis*-1,4-polyisoprene (vulcanized with S, ~5% tyres). **Buna-S** (+styrene), **Buna-N** (+acrylonitrile), **Neoprene** (chloroprene).",
          "Nylon-6,6 (adipic + hexamethylenediamine), **Nylon-6** (**caprolactam** only), Terylene/Dacron (EG + terephthalic 1,4), Glyptal (EG + phthalic 1,2), Novolac (linear) $\\to$ Bakelite (cross-linked).",
          "Biodegradable: **PHBV** (3-hydroxybutanoic + 3-hydroxypentanoic), **Nylon-2-nylon-6** (glycine + $\\epsilon$-aminocaproic). **PDI $= M_w/M_n \\ge 1$** ($= 1$ natural proteins)."
        ],
        {
          highYield: true,
          values: [v("Nylon-6 / Buna-N", "Caprolactam / + Acrylonitrile"), v("PDI", "M_w / M_n >= 1")],
          formulas: [f("PDI", "\\text{PDI} = \\frac{\\bar{M}_w}{\\bar{M}_n}")]
        }
      ),
      note(
        "Drugs, Sweeteners, Preservatives & Detergents",
        [
          "Antacids/H2-blockers (**cimetidine, ranitidine**) vs Antihistamines/H1-blockers (**brompheniramine, terfenadine**). Equanil (depression/hypertension); barbiturates (Veronal, Luminal, Seconal); Aspirin (anti-inflammatory + anti-clotting) vs Paracetamol.",
          "Bactericidal (Penicillin, Aminoglycosides, Ofloxacin) vs Bacteriostatic (Erythromycin, Tetracycline, Chloramphenicol — broad-spectrum!). Dettol = chloroxylenol + $\\alpha$-terpineol; phenol 0.2% antiseptic vs 1% disinfectant; antifertility (norethindrone + novestrol).",
          "Sweeteners: Aspartame ($100\\times$, cold only), Saccharin ($550\\times$), **Sucralose ($600\\times$, heat-stable!)**, Alitame ($2000\\times$). Preservative: Na benzoate; Antioxidants: BHT/BHA.",
          "Detergents: Anionic (laundry/toothpaste), Cationic (germicidal/conditioners), Non-ionic (dishwashing); straight chains = biodegradable."
        ],
        {
          highYield: true,
          values: [v("Heat-Stable Sweetener", "Sucralose (600x)"), v("Dettol", "Chloroxylenol + alpha-terpineol")],
          formulas: [f("Sweetness", "100\\times < 550\\times < 600\\times < 2000\\times")]
        }
      )
    ],
    mindMap: [
      branch("Polymers", "Addition, rubber, condensation & PDI", [
        ["Addition & Rubber", "LDPE vs HDPE (ZN); Buna-S/N, Neoprene, S-vulcanization", "", true],
        ["Condensation & Bio", "Nylon-6(capro), 6,6, Dacron, Bakelite, PHBV, PDI=Mw/Mn", "\\text{PDI} = \\frac{\\bar{M}_w}{\\bar{M}_n}", true]
      ]),
      branch("Everyday Chemistry", "Drugs, sweeteners & detergents", [
        ["Drugs", "Ranitidine (H2); Dettol; cidal vs static; Aspirin anti-clot", "", true],
        ["Food & Detergents", "Sucralose heat-stable; Na benzoate; straight = biodegradable", "", true]
      ])
    ]
  }
];

export default PACK;