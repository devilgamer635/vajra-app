export type SubjectSlug = "physics" | "chemistry" | "mathematics";

interface ChapterRule {
  slug: string;
  keywords: Array<[string, number]>;
}

const CHAPTER_RULES: Record<SubjectSlug, ChapterRule[]> = {
  physics: [
    { slug: "units-and-measurements", keywords: [["dimension", 5], ["dimensional", 5], ["significant figure", 5], ["percentage error", 12], ["absolute error", 10], ["uncertainties", 8], ["vernier", 5], ["screw gauge", 5], ["least count", 5], ["uncertainty", 3], ["homogeneity", 4], ["error in", 4]] },
    { slug: "motion-in-a-straight-line", keywords: [["rectilinear", 5], ["straight line", 3], ["free fall", 4], ["stopping distance", 5], ["uniform acceleration", 4], ["velocity-time", 4], ["displacement", 2], ["kinematic", 3]] },
    { slug: "motion-in-a-plane", keywords: [["projectile", 6], ["horizontal range", 5], ["trajectory", 4], ["relative velocity", 5], ["river", 3], ["rain", 3], ["circular motion", 3], ["centripetal", 4], ["vector", 2]] },
    { slug: "laws-of-motion", keywords: [["newton's second law", 5], ["newton's law", 4], ["friction", 5], ["pulley", 5], ["tension", 3], ["inclined plane", 4], ["banking", 4], ["pseudo force", 5], ["variable force", 4], ["spring constant", 3], ["inextensible", 3]] },
    { slug: "work-energy-and-power", keywords: [["potential energy", 5], ["kinetic energy", 4], ["conservative force", 6], ["work-energy", 5], ["work done", 3], ["dv/dx", 6], ["vertical circle", 5], ["power", 2]] },
    { slug: "center-of-mass-and-collisions", keywords: [["centre of mass", 6], ["center of mass", 6], ["collision", 6], ["restitution", 6], ["momentum", 3], ["impulse", 5], ["recoil", 5], ["rocket", 4]] },
    { slug: "rotational-motion", keywords: [["moment of inertia", 7], ["parallel-axis", 7], ["perpendicular-axis", 6], ["angular momentum", 6], ["torque", 5], ["rolling", 5], ["angular acceleration", 5], ["uniform rod", 5], ["thin rod", 5], ["disc", 3], ["gyration", 6]] },
    { slug: "gravitation", keywords: [["satellite", 6], ["orbital", 6], ["escape velocity", 6], ["kepler", 6], ["radius of earth", 6], ["gravitational", 5], ["geostationary", 6], ["circular orbit", 5]] },
    { slug: "mechanical-properties-of-solids", keywords: [["young's modulus", 7], ["bulk modulus", 6], ["shear modulus", 6], ["poisson", 6], ["stress", 4], ["strain", 4], ["elasticity", 5], ["hooke", 4]] },
    { slug: "mechanical-properties-of-fluids", keywords: [["bernoulli", 7], ["venturi", 7], ["surface tension", 6], ["viscosity", 6], ["stokes", 6], ["terminal velocity", 6], ["buoyancy", 6], ["archimedes", 6], ["capillary", 6], ["rate of flow", 6], ["pressure head", 6], ["incompressible flow", 6], ["continuity", 4], ["water columns", 5]] },
    { slug: "thermal-properties-of-matter", keywords: [["linear expansion", 7], ["thermal expansion", 7], ["specific heat", 6], ["calorimetry", 6], ["latent heat", 6], ["stefan", 6], ["wien", 6], ["newton's law of cooling", 6], ["conduction", 4], ["geyser", 5], ["composite rod", 5], ["combustion", 3]] },
    { slug: "thermodynamics-physics", keywords: [["internal energy", 6], ["first law", 5], ["carnot", 7], ["isothermal", 6], ["adiabatic", 6], ["isobaric", 6], ["isochoric", 6], ["constant volume", 5], ["mayer's relation", 6], ["heat engine", 6], ["refrigerator", 6]] },
    { slug: "kinetic-theory-of-gases", keywords: [["rms speed", 6], ["mean free path", 6], ["degrees of freedom", 6], ["equipartition", 6], ["boltzmann", 5], ["ideal gas", 4], ["molar heat capacity", 5], ["maxwell", 4]] },
    { slug: "oscillations", keywords: [["simple harmonic", 7], ["shm", 7], ["pendulum", 6], ["springs are connected in parallel", 6], ["equivalent spring constant", 6], ["restoring force", 5], ["damped", 5], ["time period", 3]] },
    { slug: "waves", keywords: [["transverse wave", 6], ["stretched string", 6], ["linear density", 6], ["linear densities", 6], ["doppler", 7], ["standing wave", 6], ["organ pipe", 6], ["beats", 5], ["pulse", 4], ["sound wave", 5], ["sonometer", 6]] },
    { slug: "electric-charges-and-fields", keywords: [["gauss's law", 6], ["electric dipole", 6], ["electric flux", 6], ["coulomb", 4], ["electric field", 3], ["point charge", 3], ["surface charge density", 5]] },
    { slug: "electrostatic-potential-and-capacitance", keywords: [["parallel plate capacitor", 7], ["capacitance", 7], ["dielectric", 6], ["relative permittivity", 6], ["electrostatic potential", 6], ["work done in moving a point charge", 14], ["point charge", 9], ["electric field", 5], ["source charge", 8], ["equipotential", 6], ["capacitor", 6]] },
    { slug: "current-electricity", keywords: [["wheatstone", 7], ["kirchhoff", 6], ["potentiometer", 6], ["meter bridge", 6], ["internal resistance", 6], ["resistor", 5], ["drift velocity", 6], ["ohm's law", 5], ["heat generated", 4], ["emf", 3], ["battery", 4]] },
    { slug: "moving-charges-and-magnetism", keywords: [["solenoid", 7], ["biot-savart", 7], ["ampere", 5], ["lorentz", 6], ["cyclotron", 6], ["galvanometer", 6], ["magnetic force", 6], ["toroid", 6], ["charged particle", 4], ["magnetic field", 3]] },
    { slug: "magnetism-and-matter", keywords: [["diamagnetic", 6], ["paramagnetic", 6], ["ferromagnetic", 6], ["bar magnet", 6], ["magnetic dipole", 5], ["hysteresis", 6], ["curie", 5], ["earth's magnetism", 6]] },
    { slug: "electromagnetic-induction", keywords: [["faraday", 7], ["lenz", 7], ["motional emf", 7], ["self-inductance", 6], ["mutual inductance", 6], ["magnetic flux", 6], ["induced emf", 6], ["metal rod", 4], ["conducting circular loop", 6], ["rails", 5]] },
    { slug: "alternating-current", keywords: [["lcr", 7], ["impedance", 6], ["reactance", 6], ["transformer", 6], ["power factor", 6], ["alternating current", 6], ["rms emf", 4], ["resonant frequency", 5]] },
    { slug: "electromagnetic-waves", keywords: [["electromagnetic wave", 8], ["plane electromagnetic", 8], ["poynting", 6], ["displacement current", 6], ["radiation pressure", 6], ["em-wave", 7]] },
    { slug: "ray-optics-and-optical-instruments", keywords: [["microscope", 7], ["telescope", 7], ["convex lens", 7], ["concave mirror", 6], ["focal length", 6], ["collimated beam", 6], ["total internal reflection", 6], ["prism", 6], ["refractive index", 4], ["snell", 6], ["magnification", 5]] },
    { slug: "wave-optics", keywords: [["double slit", 8], ["ydse", 8], ["fringe", 7], ["interference", 6], ["diffraction", 7], ["polarisation", 7], ["polarization", 7], ["brewster", 7], ["optical path", 6], ["transparent sheet", 6]] },
    { slug: "dual-nature-of-radiation-and-matter", keywords: [["photoelectron", 8], ["photoelectric", 8], ["work function", 8], ["de broglie", 8], ["stopping potential", 7], ["photon energy", 6], ["einstein's equation", 6]] },
    { slug: "atoms", keywords: [["bohr", 7], ["closest approach", 8], ["gold foil", 8], ["alpha particle", 6], ["rutherford", 7], ["rydberg", 6], ["balmer", 6], ["lyman", 6], ["hydrogen spectrum", 6]] },
    { slug: "nuclei", keywords: [["binding energy", 7], ["half-life", 7], ["radioactive", 7], ["nuclear fission", 7], ["nuclear fusion", 7], ["mass defect", 7], ["decay constant", 7], ["q-value", 6]] },
    { slug: "semiconductor-electronics", keywords: [["nand gate", 8], ["nor gate", 8], ["logic gate", 8], ["de morgan", 7], ["truth table", 7], ["diode", 6], ["zener", 7], ["transistor", 7], ["rectifier", 7], ["semiconductor", 7], ["p-n junction", 7]] },
  ],
  chemistry: [
    { slug: "some-basic-concepts-of-chemistry", keywords: [["limiting reagent", 7], ["molar mass", 4], ["stoichiometry", 6], ["molarity", 5], ["molality", 4], ["hydrocarbon", 3], ["complete combustion", 6], ["residual gases", 6], ["eudiometry", 7], ["avogadro", 5], ["empirical formula", 6]] },
    { slug: "structure-of-atom", keywords: [["balmer", 7], ["lyman", 7], ["rydberg", 7], ["hydrogen atom", 5], ["quantum number", 7], ["orbital", 4], ["heisenberg", 7], ["de broglie", 6], ["schrodinger", 7], ["emission line", 6], ["electric discharge", 5]] },
    { slug: "classification-of-elements-and-periodicity", keywords: [["ionization energy", 7], ["electron affinity", 7], ["electron gain enthalpy", 7], ["electronegativity", 6], ["metallic character", 7], ["atomic radius", 6], ["basic character", 5], ["amphoteric oxide", 5], ["periodic", 4]] },
    { slug: "chemical-bonding-and-molecular-structure", keywords: [["tetrahedral", 6], ["square-planar", 5], ["hybridization", 7], ["vsepr", 7], ["incomplete octet", 7], ["lewis acid", 5], ["trigonal planar", 6], ["dipole moment", 6], ["molecular orbital", 7], ["bond order", 6], ["seesaw", 6]] },
    { slug: "states-of-matter", keywords: [["van der waals", 7], ["compressibility factor", 7], ["boyle", 6], ["charles", 6], ["graham", 6], ["critical temperature", 6], ["ideal gas", 4]] },
    { slug: "chemical-thermodynamics", keywords: [["gibbs", 7], ["enthalpy", 6], ["entropy", 6], ["work done", 5], ["pressure p versus volume", 7], ["p dv", 6], ["hess", 6], ["internal energy", 5], ["free energy", 7], ["expansion", 4]] },
    { slug: "equilibrium", keywords: [["equilibrium", 5], ["le chatelier", 7], ["buffer", 7], ["solubility product", 7], ["ksp", 7], ["ph", 4], ["pk", 5], ["dissociation", 4], ["log k", 5], ["reaction quotient", 6]] },
    { slug: "redox-reactions", keywords: [["disproportionate", 7], ["disproportionation", 7], ["oxidation state", 5], ["oxidizing agent", 6], ["reducing agent", 6], ["half-reaction", 6], ["equivalent weight", 5], ["n-factor", 6]] },
    { slug: "hydrogen", keywords: [["heavy water", 7], ["hydrogen peroxide", 5], ["hydride", 6], ["hardness of water", 7], ["syngas", 7], ["deuterium", 6]] },
    { slug: "s-block-elements", keywords: [["alkali metal", 7], ["alkaline earth", 7], ["solvay", 7], ["plaster of paris", 7], ["gypsum", 6], ["washing soda", 6], ["baking soda", 6]] },
    { slug: "p-block-elements-11", keywords: [["bf3", 6], ["boron", 6], ["diborane", 7], ["borax", 7], ["silicate", 6], ["silicone", 6], ["sno", 5], ["pbo", 5], ["geo2", 6], ["amphoteric", 4]] },
    { slug: "p-block-elements-12", keywords: [["nitric acid", 4], ["sulphuric acid", 4], ["ostwald", 7], ["contact process", 7], ["interhalogen", 7], ["xenon", 6], ["xef4", 6], ["phosphine", 7], ["oleum", 7], ["noble gas", 6]] },
    { slug: "d-and-f-block-elements", keywords: [["mno4", 7], ["manganate", 7], ["permanganate", 7], ["dichromate", 7], ["chromyl chloride", 7], ["cro5", 7], ["lanthanoid", 7], ["actinoid", 7], ["transition metal", 6], ["chromium peroxide", 7]] },
    { slug: "coordination-compounds", keywords: [["ligand", 7], ["diamagnetic", 6], ["unpaired electrons", 6], ["octahedral", 6], ["crystal field", 7], ["cfse", 7], ["ni(co)4", 7], ["ni(cn)4", 7], ["nicl4", 7], ["werner", 7], ["chelate", 6], ["isomerism in complex", 7]] },
    { slug: "solutions", keywords: [["boiling-point elevation", 8], ["ebullioscopic", 8], ["freezing point", 7], ["colligative", 7], ["raoult", 7], ["osmotic pressure", 7], ["van't hoff", 7], ["henry's law", 7], ["molality", 6], ["non-volatile", 6]] },
    { slug: "electrochemistry", keywords: [["molar conductivity", 8], ["conductance", 7], ["nernst", 7], ["kohlrausch", 7], ["cell constant", 7], ["electrode", 6], ["faraday's law", 7], ["galvanic", 7], ["weak acid", 4], ["limiting molar", 8]] },
    { slug: "chemical-kinetics", keywords: [["arrhenius", 8], ["activation energy", 8], ["pre-exponential", 8], ["rate constant", 7], ["first order", 7], ["half-life", 6], ["order of reaction", 7], ["rate law", 7]] },
    { slug: "surface-chemistry", keywords: [["adsorption", 7], ["freundlich", 7], ["colloid", 7], ["tyndall", 7], ["coagulation", 7], ["emulsion", 7], ["gold number", 7], ["catalysis", 5]] },
    { slug: "metallurgy", keywords: [["ellingham", 8], ["froth flotation", 8], ["roasting", 7], ["calcination", 7], ["zone refining", 7], ["mond process", 7], ["van arkel", 7], ["ore", 5]] },
    { slug: "solid-state", keywords: [["unit cell", 7], ["fcc", 7], ["bcc", 7], ["packing efficiency", 7], ["schottky", 7], ["frenkel", 7], ["bragg", 7], ["tetrahedral void", 7]] },
    { slug: "organic-chemistry-basic-principles", keywords: [["resonance contributor", 7], ["formal charge", 6], ["functional isomers", 7], ["metamers", 7], ["chain isomers", 7], ["position isomers", 7], ["carius method", 8], ["lassaigne", 7], ["kjeldahl", 7], ["dumas", 7], ["inductive", 6], ["hyperconjugation", 7], ["carbocation", 6], ["least stable structure", 6]] },
    { slug: "hydrocarbons", keywords: [["alkene", 5], ["alkyne", 6], ["hydrogenation", 6], ["kmno4", 5], ["ozonolysis", 7], ["markovnikov", 7], ["friedel-crafts", 7], ["wurtz", 7], ["but-2-ene", 5], ["benzene", 4]] },
    { slug: "haloalkanes-and-haloarenes", keywords: [["sn1", 7], ["sn2", 7], ["alkyl halide", 7], ["chlorobutane", 6], ["optically active", 5], ["grignard", 6], ["finkelstein", 7], ["swarts", 7], ["chlorobenzene", 6]] },
    { slug: "alcohols-phenols-and-ethers", keywords: [["phenol", 7], ["reimer-tiemann", 8], ["kolbe", 7], ["williamson", 7], ["lucas", 7], ["ether", 5], ["alcohol", 4], ["dehydration", 5]] },
    { slug: "aldehydes-ketones-and-carboxylic-acids", keywords: [["iodoform", 7], ["tollen", 7], ["fehling", 7], ["aldol", 7], ["cannizzaro", 7], ["acetal", 7], ["ketal", 7], ["methyl ketone", 7], ["carboxylic acid", 5], ["benzoic acid", 5], ["clemmensen", 7], ["wolff-kishner", 7]] },
    { slug: "amines", keywords: [["hofmann bromamide", 8], ["diazotization", 7], ["diazonium", 7], ["aniline", 7], ["acetanilide", 8], ["para-nitroaniline", 8], ["benzamide", 7], ["gabriel phthalimide", 8], ["carbylamine", 8], ["hinsberg", 8], ["amine", 5]] },
    { slug: "biomolecules", keywords: [["amino acid", 8], ["glycine", 8], ["histidine", 8], ["proline", 8], ["cysteine", 8], ["tryptophan", 8], ["arginine", 8], ["glucose", 7], ["sucrose", 7], ["starch", 7], ["nucleotide", 7], ["vitamin", 7], ["peptide", 7]] },
    { slug: "polymers-and-everyday-life", keywords: [["polymer", 7], ["nylon", 7], ["bakelite", 7], ["neoprene", 7], ["buna-s", 7], ["analgesic", 7], ["antibiotic", 7], ["antiseptic", 7], ["detergent", 7]] },
    { slug: "principles-related-to-practical-chemistry", keywords: [["pbcro4", 7], ["tetrahydroxoplumbate", 8], ["pbso4", 6], ["qualitative analysis", 7], ["precipitate", 5], ["chromyl chloride test", 6], ["cation", 5], ["anion", 5], ["titration", 6], ["salt analysis", 7]] },
    { slug: "environmental-chemistry", keywords: [["smog", 7], ["ozone depletion", 7], ["greenhouse", 7], ["bod", 7], ["eutrophication", 7], ["acid rain", 7], ["troposphere", 7]] },
  ],
  mathematics: [
    { slug: "sets-relations-and-functions", keywords: [["strictly increasing function", 7], ["domain of the function", 6], ["subset", 5], ["venn", 6], ["range of", 4], ["bijective", 6], ["injective", 6]] },
    { slug: "relations-and-functions-12", keywords: [["reflexive", 8], ["symmetric", 7], ["transitive", 7], ["equivalence relation", 8], ["number of relations", 8], ["one-one", 6], ["onto", 6], ["invertible", 5]] },
    { slug: "complex-numbers-and-quadratic-equations", keywords: [["cube root of unity", 16], ["nonreal cube root", 12], ["x^{2} + x + 1 = 0", 12], ["x^{2}+x+1=0", 12], ["x^2+x+1=0", 8], ["x^{2}+x+1=0", 8], ["argand", 7], ["modulus", 5], ["quadratic equation", 5], ["sum of all the roots", 6], ["discriminant", 6], ["complex number", 7], ["de moivre", 7]] },
    { slug: "matrices", keywords: [["adjugate", 7], ["adj(", 7], ["cayley-hamilton", 7], ["matrix", 6], ["matrices", 6], ["transpose", 6], ["skew-symmetric", 7], ["invertible matrix", 7], ["a^2", 4]] },
    { slug: "determinants", keywords: [["determinant", 6], ["cramer", 7], ["system of linear equations", 7], ["non-trivial solution", 7], ["cofactor", 6], ["minor", 4]] },
    { slug: "permutations-and-combinations", keywords: [["ordered pairs", 6], ["divisibility", 5], ["congruence", 6], ["mod 5", 6], ["permutation", 7], ["combination", 6], ["derangement", 7], ["multinomial", 7], ["number of ways", 6], ["prime number", 5]] },
    { slug: "binomial-theorem", keywords: [["coefficient of x", 8], ["expansion of", 7], ["binomial", 8], ["(1-2x)", 7], ["middle term", 6], ["independent of x", 7], ["general term", 5]] },
    { slug: "sequences-and-series", keywords: [["g.p.", 8], ["a.p.", 7], ["h.p.", 7], ["geometric progression", 8], ["arithmetic progression", 7], ["geometric series", 7], ["common ratio", 7], ["recurrence", 7], ["sum of the series", 6], ["am-gm", 7]] },
    { slug: "trigonometric-functions", keywords: [["cosec", 7], ["sec 10", 7], ["sin 20", 6], ["cos 70", 6], ["angle-addition", 6], ["trigonometric", 6], ["general solution", 5], ["height and distance", 6]] },
    { slug: "inverse-trigonometric-functions", keywords: [["cos^-1", 7], ["sin^-1", 7], ["tan^-1", 6], ["cos^{-1}", 8], ["sin^{-1}", 8], ["inverse-sine", 8], ["inverse-cosine", 8], ["principal value", 7], ["arccos", 7], ["arcsin", 7]] },
    { slug: "straight-lines", keywords: [["parallel lines", 7], ["equilateral triangle", 6], ["slope", 4], ["angle bisector", 6], ["orthocentre", 7], ["circumcentre", 7], ["incentre", 7], ["pair of straight lines", 7], ["perpendicular distance", 5]] },
    { slug: "circles", keywords: [["circle", 7], ["touching the circle", 8], ["tangents drawn", 7], ["radical axis", 7], ["orthogonal circles", 7], ["chord of contact", 6], ["centre of the circle", 7]] },
    { slug: "conic-sections", keywords: [["parabola", 8], ["ellipse", 8], ["hyperbola", 8], ["latus rectum", 8], ["eccentricity", 8], ["foci", 8], ["directrix", 7], ["conic", 7], ["chord", 4]] },
    { slug: "limits-and-derivatives", keywords: [["lim_", 8], ["limit", 6], ["l'hopital", 7], ["taylor", 6], ["second-order expansion", 7], ["first principle", 6]] },
    { slug: "continuity-and-differentiability", keywords: [["continuous", 6], ["differentiable", 6], ["continuity", 7], ["differentiability", 7], ["chain rule", 5], ["rolle's", 7], ["mean value theorem", 7]] },
    { slug: "application-of-derivatives", keywords: [["increasing interval", 8], ["is increasing", 7], ["decreasing", 6], ["maxima", 7], ["minima", 7], ["local maximum", 7], ["tangent and normal", 6], ["rate of change", 6], ["monotonic", 7]] },
    { slug: "indefinite-integrals", keywords: [["indefinite integral", 7], ["antiderivative", 5], ["integration by parts", 5], ["partial fractions", 6]] },
    { slug: "definite-integrals", keywords: [["symmetric limits", 8], ["even function", 6], ["odd continuous function", 7], ["king's property", 7], ["leibniz", 7], ["definite integral", 7], ["\\int_{", 6], ["sign intervals", 6], ["modulus", 3]] },
    { slug: "application-of-integrals", keywords: [["area of the region", 9], ["area enclosed", 8], ["bounded by the curves", 9], ["inside the ellipse", 8], ["outside the region", 8], ["area under", 8]] },
    { slug: "differential-equations", keywords: [["differential equation", 9], ["solution curve", 8], ["integrating factor", 9], ["dy/dx", 7], ["homogeneous", 5], ["order and degree", 7]] },
    { slug: "vector-algebra", keywords: [["cross product", 7], ["dot product", 7], ["scalar triple", 7], ["vector triple", 7], ["projection of the vector", 7], ["unit vector", 6], ["coplanar", 7], ["\\vec{", 5], ["\\hat{i}", 5]] },
    { slug: "three-dimensional-geometry", keywords: [["foot of the perpendicular", 8], ["skew lines", 8], ["shortest distance", 8], ["direction cosines", 7], ["direction ratios", 7], ["equation of plane", 8], ["image of the point", 7], ["on the line", 6]] },
    { slug: "introduction-to-3d-geometry", keywords: [["octant", 7], ["section formula in 3d", 7], ["centroid of tetrahedron", 7]] },
    { slug: "statistics", keywords: [["mean and variance", 9], ["standard deviation", 8], ["variance", 7], ["mean deviation", 8], ["observations", 6], ["median", 6]] },
    { slug: "probability-11", keywords: [["without replacement", 7], ["favourable", 7], ["probability", 7], ["dice", 6], ["cards", 6], ["sample space", 6]] },
    { slug: "probability-12", keywords: [["bayes", 8], ["conditional probability", 8], ["binomial distribution", 8], ["random variable", 7], ["independent events", 7]] },
    { slug: "linear-inequalities", keywords: [["wavy curve", 7], ["inequality", 5], ["inequalities", 5]] },
    { slug: "mathematical-reasoning", keywords: [["tautology", 8], ["contradiction", 7], ["contrapositive", 8], ["negation", 7], ["truth value", 7], ["logically equivalent", 8]] },
  ],
};

export function classifyChapterSlug(
  subject: SubjectSlug,
  textBlob: string,
  availableSlugs: Set<string>
): string {
  const lower = textBlob.toLowerCase();
  const rules = CHAPTER_RULES[subject] || [];
  let bestSlug = "";
  let bestScore = -1;

  for (const rule of rules) {
    if (availableSlugs.size > 0 && !availableSlugs.has(rule.slug)) continue;
    let score = 0;
    for (const [kw, weight] of rule.keywords) {
      if (lower.includes(kw)) score += weight;
    }
    if (score > bestScore) {
      bestScore = score;
      bestSlug = rule.slug;
    }
  }

  if (bestScore > 0 && bestSlug) return bestSlug;

  const defaults: Record<SubjectSlug, string> = {
    physics: "units-and-measurements",
    chemistry: "some-basic-concepts-of-chemistry",
    mathematics: "sets-relations-and-functions",
  };
  return availableSlugs.has(defaults[subject])
    ? defaults[subject]
    : Array.from(availableSlugs)[0] || defaults[subject];
}
