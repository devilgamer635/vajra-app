export type SubjectSlug = "physics" | "chemistry" | "mathematics";

interface ChapterRule {
  slug: string;
  keywords: Array<[string, number]>;
}

const CHAPTER_RULES: Record<SubjectSlug, ChapterRule[]> = {
  physics: [
    {
      slug: "units-and-measurements",
      keywords: [
        ["dimensional formula", 12], ["dimensional analysis", 12], ["dimensions of", 10],
        ["dimension", 7], ["dimensional", 7], ["significant figure", 10],
        ["percentage error", 14], ["relative error", 12], ["absolute error", 12],
        ["relative uncertainty", 13], ["uncertainties", 9], ["uncertainty", 7],
        ["vernier", 12], ["screw gauge", 12], ["pitch of", 6], ["least count", 11],
        ["homogeneity", 7], ["zero error", 10], ["parallax", 8], ["si unit", 8],
      ],
    },
    {
      slug: "motion-in-a-straight-line",
      keywords: [
        ["rectilinear", 8], ["straight line", 6], ["free fall", 8], ["stopping distance", 10],
        ["uniform acceleration", 9], ["constant acceleration", 9], ["uniformly accelerated", 9],
        ["velocity-time", 9], ["position-time", 9], ["displacement-time", 9], ["acceleration-time", 9],
        ["kinematic", 7], ["deceleration", 7], ["retardation", 7], ["nth second", 9],
        ["dropped from", 7], ["thrown vertically", 8], ["vertically upward", 8],
        ["cross each other", 8], ["same direction", 5], ["moving on a road", 8],
        ["car", 4], ["cars", 5], ["train", 4], ["acceleration", 4], ["displacement", 4], ["average velocity", 8], ["average speed", 8],
      ],
    },
    {
      slug: "motion-in-a-plane",
      keywords: [
        ["projectile", 11], ["horizontal range", 10], ["maximum height", 7], ["time of flight", 8],
        ["trajectory", 8], ["relative velocity", 8], ["river", 6], ["swimmer", 7], ["rain", 6],
        ["umbrella", 7], ["circular motion", 7], ["centripetal", 8], ["tangential acceleration", 8],
        ["angular velocity", 4], ["projected at an angle", 10], ["oblique", 6],
      ],
    },
    {
      slug: "laws-of-motion",
      keywords: [
        ["newton's second law", 9], ["newton's law", 8], ["coefficient of friction", 10],
        ["static friction", 9], ["kinetic friction", 9], ["friction", 7], ["pulley", 9],
        ["tension", 5], ["inclined plane", 8], ["rough incline", 9], ["banking", 8],
        ["pseudo force", 9], ["normal reaction", 7], ["inextensible", 6], ["massless string", 7],
        ["block of mass", 6], ["wedge", 7], ["conical pendulum", 7], ["elevator", 6], ["lift", 4],
      ],
    },
    {
      slug: "work-energy-and-power",
      keywords: [
        ["potential energy", 6], ["kinetic energy", 5], ["conservative force", 9],
        ["work-energy", 9], ["work energy theorem", 10], ["work done", 4], ["vertical circle", 9],
        ["power delivered", 8], ["instantaneous power", 8], ["mechanical energy", 6], ["spring potential", 7],
      ],
    },
    {
      slug: "center-of-mass-and-collisions",
      keywords: [
        ["centre of mass", 10], ["center of mass", 10], ["elastic collision", 10],
        ["inelastic collision", 10], ["collision", 9], ["restitution", 10], ["impulse", 8],
        ["recoil", 8], ["rocket propulsion", 9], ["variable mass", 7], ["linear momentum", 6],
        ["conservation of momentum", 8], ["explodes into", 8], ["head-on", 7],
      ],
    },
    {
      slug: "rotational-motion",
      keywords: [
        ["moment of inertia", 12], ["parallel-axis", 11], ["parallel axis", 11],
        ["perpendicular-axis", 11], ["perpendicular axis", 11], ["angular momentum", 10],
        ["torque", 8], ["pure rolling", 11], ["rolling without slipping", 11], ["rolling", 7],
        ["angular acceleration", 8], ["uniform rod", 7], ["thin rod", 7], ["solid sphere", 7],
        ["hollow sphere", 7], ["solid cylinder", 7], ["flywheel", 9], ["radius of gyration", 11],
        ["gyration", 10], ["rigid body", 8], ["disc", 5], ["hinged", 6], ["toppling", 8],
      ],
    },
    {
      slug: "gravitation",
      keywords: [
        ["satellite", 10], ["orbital velocity", 10], ["escape velocity", 11], ["kepler", 11],
        ["radius of earth", 10], ["surface of earth", 9], ["gravitational", 9],
        ["geostationary", 11], ["circular orbit", 8], ["planet", 7], ["acceleration due to gravity", 9],
        ["universal gravitational", 10], ["gravitation", 10],
      ],
    },
    {
      slug: "mechanical-properties-of-solids",
      keywords: [
        ["young's modulus", 12], ["bulk modulus", 11], ["shear modulus", 11],
        ["modulus of rigidity", 11], ["poisson", 10], ["tensile stress", 9], ["longitudinal strain", 9],
        ["stress", 6], ["strain", 6], ["elasticity", 8], ["hooke's law", 9], ["elastic limit", 8],
        ["breaking stress", 9], ["elastic potential energy", 7],
      ],
    },
    {
      slug: "mechanical-properties-of-fluids",
      keywords: [
        ["bernoulli", 12], ["venturi", 11], ["surface tension", 11], ["surface energy", 9],
        ["viscosity", 10], ["viscous", 9], ["stokes", 10], ["terminal velocity", 10],
        ["buoyancy", 10], ["buoyant", 10], ["archimedes", 10], ["capillary", 11],
        ["soap bubble", 10], ["liquid drop", 9], ["excess pressure", 10], ["angle of contact", 10],
        ["poiseuille", 10], ["reynolds", 10], ["torricelli", 10], ["pressure head", 9],
        ["incompressible fluid", 10], ["hydraulic", 8], ["manometer", 9], ["barometer", 8], ["continuity", 6],
      ],
    },
    {
      slug: "thermal-properties-of-matter",
      keywords: [
        ["linear expansion", 11], ["thermal expansion", 11], ["volume expansion", 10],
        ["specific heat", 9], ["calorimetry", 11], ["calorimeter", 11], ["latent heat", 11],
        ["stefan", 10], ["wien", 10], ["black body", 10], ["blackbody", 10],
        ["newton's law of cooling", 11], ["thermal conductivity", 11], ["thermal resistance", 9],
        ["conduction", 6], ["emissivity", 9], ["bimetallic", 10], ["ice melts", 8], ["composite rod", 8],
      ],
    },
    {
      slug: "thermodynamics-physics",
      keywords: [
        ["internal energy", 8], ["first law of thermodynamics", 11], ["second law of thermodynamics", 11],
        ["carnot", 12], ["isothermal", 10], ["adiabatic", 10], ["isobaric", 10], ["isochoric", 10],
        ["polytropic", 10], ["mayer's relation", 10], ["heat engine", 11], ["refrigerator", 10],
        ["coefficient of performance", 10], ["cyclic process", 10], ["p-v diagram", 10], ["indicator diagram", 10],
      ],
    },
    {
      slug: "kinetic-theory-of-gases",
      keywords: [
        ["rms speed", 11], ["root mean square", 10], ["mean free path", 11],
        ["degrees of freedom", 11], ["equipartition", 11], ["boltzmann", 8],
        ["monatomic", 8], ["diatomic", 8], ["polyatomic", 8], ["molar heat capacity", 8],
        ["maxwell", 7], ["kinetic theory", 11], ["ideal gas", 6], ["most probable speed", 10],
      ],
    },
    {
      slug: "oscillations",
      keywords: [
        ["simple harmonic", 12], ["shm", 12], ["simple pendulum", 11], ["physical pendulum", 11],
        ["pendulum", 9], ["spring-block", 10], ["spring stretches", 10], ["spring constant", 8],
        ["restoring force", 8], ["damped oscillation", 10], ["forced oscillation", 10],
        ["amplitude", 5], ["oscillates", 8], ["oscillation", 8], ["time period", 6],
      ],
    },
    {
      slug: "waves",
      keywords: [
        ["transverse wave", 11], ["longitudinal wave", 11], ["stretched string", 10],
        ["linear mass density", 10], ["doppler", 12], ["standing wave", 11], ["stationary wave", 11],
        ["organ pipe", 12], ["open pipe", 10], ["closed pipe", 10], ["beats", 9], ["beat frequency", 11],
        ["sound wave", 9], ["sonometer", 11], ["resonance tube", 11], ["harmonics", 8], ["overtone", 9],
        ["progressive wave", 10], ["tuning fork", 10], ["loudness", 8], ["decibel", 9],
      ],
    },
    {
      slug: "electric-charges-and-fields",
      keywords: [
        ["gauss's law", 11], ["gaussian surface", 11], ["electric dipole", 11], ["electric flux", 10],
        ["coulomb's law", 10], ["coulomb", 7], ["surface charge density", 9], ["linear charge density", 9],
        ["volume charge density", 9], ["electric field", 7], ["point charge", 7], ["dipole moment", 7],
        ["charged sphere", 8], ["charged shell", 8], ["line of charge", 9],
      ],
    },
    {
      slug: "electrostatic-potential-and-capacitance",
      keywords: [
        ["parallel plate capacitor", 13], ["capacitance", 12], ["capacitor", 11], ["capacitors", 11],
        ["dielectric", 10], ["relative permittivity", 9], ["electrostatic potential", 10],
        ["electric potential", 9], ["equipotential", 11], ["potential difference", 5],
        ["electrostatic potential energy", 10], ["van de graaff", 11],
      ],
    },
    {
      slug: "current-electricity",
      keywords: [
        ["equivalent resistance", 14], ["wheatstone", 12], ["kirchhoff", 11], ["potentiometer", 12],
        ["meter bridge", 12], ["metre bridge", 12], ["internal resistance", 11], ["resistor", 10],
        ["resistors", 10], ["resistance", 8], ["resistivity", 10], ["conductivity", 7],
        ["drift velocity", 11], ["ohm's law", 10], ["current density", 9], ["uniform resistance", 12],
        ["ammeter", 9], ["voltmeter", 9], ["shunt", 9], ["battery", 7], ["emf", 6],
        ["heating effect", 8], ["electric bulb", 9], ["power dissipated", 9], ["rc circuit", 9], ["circuit", 5],
      ],
    },
    {
      slug: "moving-charges-and-magnetism",
      keywords: [
        ["solenoid", 11], ["biot-savart", 12], ["ampere's law", 11], ["lorentz", 11],
        ["cyclotron", 12], ["galvanometer", 10], ["magnetic force", 10], ["toroid", 11],
        ["magnetic moment", 10], ["flat coil", 10], ["circular coil", 10], ["current carrying", 10],
        ["carrying current", 10], ["current loop", 10], ["moving coil", 10], ["helical path", 10],
        ["turns", 5], ["coil", 5], ["magnetic field", 6], ["tesla", 7],
      ],
    },
    {
      slug: "magnetism-and-matter",
      keywords: [
        ["diamagnetic", 12], ["paramagnetic", 12], ["ferromagnetic", 12], ["bar magnet", 11],
        ["hysteresis", 12], ["curie temperature", 11], ["curie's law", 11], ["earth's magnetism", 11],
        ["angle of dip", 12], ["magnetic declination", 12], ["magnetic susceptibility", 11],
        ["magnetization", 10], ["retentivity", 11], ["coercivity", 11], ["magnetic dipole", 8],
      ],
    },
    {
      slug: "electromagnetic-induction",
      keywords: [
        ["faraday's law", 11], ["lenz's law", 11], ["lenz", 9], ["motional emf", 12],
        ["self-inductance", 12], ["self inductance", 12], ["mutual inductance", 12],
        ["magnetic flux", 10], ["induced emf", 11], ["induced current", 10], ["eddy current", 11],
        ["inductor", 9], ["lr circuit", 10], ["conducting rails", 10], ["conducting loop", 9],
      ],
    },
    {
      slug: "alternating-current",
      keywords: [
        ["lcr", 12], ["rlc", 12], ["impedance", 11], ["inductive reactance", 11],
        ["capacitive reactance", 11], ["reactance", 10], ["transformer", 11], ["power factor", 11],
        ["alternating current", 11], ["ac source", 10], ["ac circuit", 10], ["rms voltage", 10],
        ["rms current", 10], ["resonant frequency", 10], ["quality factor", 10], ["wattless", 11], ["choke coil", 10],
      ],
    },
    {
      slug: "electromagnetic-waves",
      keywords: [
        ["electromagnetic wave", 12], ["plane electromagnetic", 12], ["poynting", 12],
        ["displacement current", 12], ["radiation pressure", 11], ["em wave", 11], ["em-wave", 11],
        ["maxwell's equation", 11], ["infrared", 7], ["microwave", 7], ["gamma rays", 6], ["x-rays", 6],
      ],
    },
    {
      slug: "ray-optics-and-optical-instruments",
      keywords: [
        ["microscope", 11], ["telescope", 11], ["convex lens", 11], ["concave lens", 11],
        ["convex mirror", 11], ["concave mirror", 11], ["spherical mirror", 10], ["plane mirror", 10],
        ["focal length", 10], ["total internal reflection", 12], ["critical angle", 10],
        ["prism", 10], ["refractive index", 9], ["snell", 11], ["magnification", 8],
        ["lens maker", 11], ["optical fibre", 10], ["real image", 8], ["virtual image", 8],
        ["equiconvex", 11], ["plano-convex", 11], ["apparent depth", 10], ["ray of light", 8],
      ],
    },
    {
      slug: "wave-optics",
      keywords: [
        ["young's double slit", 13], ["double slit", 12], ["ydse", 13], ["fringe width", 12],
        ["fringe", 10], ["interference", 10], ["diffraction", 11], ["polarisation", 11],
        ["polarization", 11], ["polaroid", 11], ["brewster", 12], ["malus", 11],
        ["coherent sources", 10], ["optical path", 9], ["rayleigh criterion", 11], ["resolving power", 10],
      ],
    },
    {
      slug: "dual-nature-of-radiation-and-matter",
      keywords: [
        ["photoelectron", 12], ["photoelectric", 12], ["work function", 12], ["de broglie", 12],
        ["stopping potential", 12], ["threshold frequency", 11], ["threshold wavelength", 11],
        ["photon energy", 9], ["photocurrent", 11], ["matter wave", 10], ["davisson", 11],
      ],
    },
    {
      slug: "atoms",
      keywords: [
        ["bohr", 12], ["closest approach", 11], ["gold foil", 11], ["rutherford", 11],
        ["rydberg", 11], ["balmer", 11], ["lyman", 11], ["paschen", 11], ["brackett", 11],
        ["hydrogen atom", 10], ["hydrogen spectrum", 11], ["spectral lines", 10],
        ["excitation energy", 10], ["ionization energy", 9], ["ground state", 7], ["excited state", 7],
      ],
    },
    {
      slug: "nuclei",
      keywords: [
        ["nucleus", 11], ["nuclei", 11], ["mass number", 12], ["nuclear radius", 12],
        ["binding energy", 12], ["half-life", 12], ["half life", 12], ["radioactive", 11],
        ["nuclear fission", 12], ["nuclear fusion", 12], ["mass defect", 12], ["decay constant", 12],
        ["q-value", 11], ["alpha decay", 11], ["beta decay", 11], ["nucleon", 11],
        ["isotope", 9], ["isobar", 9], ["isotone", 9], ["activity of", 8], ["disintegration", 10],
      ],
    },
    {
      slug: "semiconductor-electronics",
      keywords: [
        ["nand gate", 13], ["nor gate", 13], ["xor gate", 13], ["logic gate", 13], ["truth table", 12],
        ["boolean", 11], ["de morgan", 11], ["diode", 11], ["zener", 12], ["transistor", 12],
        ["rectifier", 12], ["semiconductor", 12], ["p-n junction", 12], ["pn junction", 12],
        ["forward bias", 11], ["reverse bias", 11], ["depletion layer", 11], ["n-type", 10],
        ["p-type", 10], ["photodiode", 11], ["led", 7], ["band gap", 10],
      ],
    },
  ],
  chemistry: [
    {
      slug: "some-basic-concepts-of-chemistry",
      keywords: [
        ["limiting reagent", 12], ["stoichiometry", 11], ["empirical formula", 11],
        ["molecular formula", 9], ["molar mass", 6], ["molarity", 7], ["avogadro", 9],
        ["eudiometry", 12], ["complete combustion", 9], ["percentage composition", 10],
        ["significant figures", 9], ["mole fraction", 6], ["number of moles", 7], ["mass percent", 8],
      ],
    },
    {
      slug: "structure-of-atom",
      keywords: [
        ["balmer", 11], ["lyman", 11], ["rydberg", 11], ["quantum number", 12],
        ["principal quantum", 11], ["azimuthal", 11], ["radial node", 12], ["angular node", 12],
        ["heisenberg", 12], ["de broglie", 11], ["schrodinger", 12], ["aufbau", 11],
        ["hund's rule", 11], ["pauli exclusion", 11], ["bohr", 10], ["emission spectrum", 10],
        ["electronic configuration", 8], ["orbital", 5],
      ],
    },
    {
      slug: "classification-of-elements-and-periodicity",
      keywords: [
        ["ionization enthalpy", 12], ["ionization energy", 12], ["ionisation enthalpy", 12],
        ["electron affinity", 12], ["electron gain enthalpy", 12], ["electronegativity", 10],
        ["atomic radius", 10], ["ionic radius", 10], ["isoelectronic", 10], ["periodic table", 10],
        ["diagonal relationship", 11], ["amphoteric oxide", 9], ["metallic character", 10],
      ],
    },
    {
      slug: "chemical-bonding-and-molecular-structure",
      keywords: [
        ["hybridization", 11], ["hybridisation", 11], ["vsepr", 12], ["molecular orbital", 12],
        ["bond order", 11], ["dipole moment", 10], ["hydrogen bonding", 10], ["hydrogen bond", 9],
        ["lone pair", 8], ["tetrahedral", 7], ["trigonal bipyramidal", 10], ["square planar", 8],
        ["square pyramidal", 10], ["seesaw", 10], ["t-shaped", 10], ["fajan", 11],
        ["lattice enthalpy", 10], ["born-haber", 11], ["sigma bond", 8], ["pi bond", 8],
      ],
    },
    {
      slug: "states-of-matter",
      keywords: [
        ["van der waals", 12], ["compressibility factor", 12], ["boyle's law", 11],
        ["charles's law", 11], ["graham's law", 11], ["effusion", 10], ["critical temperature", 11],
        ["boyle temperature", 11], ["real gas", 10], ["ideal gas equation", 9], ["dalton's law", 10],
      ],
    },
    {
      slug: "chemical-thermodynamics",
      keywords: [
        ["gibbs", 11], ["enthalpy of combustion", 12], ["enthalpy of formation", 12],
        ["bond enthalpy", 11], ["enthalpy", 8], ["entropy", 9], ["hess's law", 12],
        ["internal energy", 8], ["free energy", 10], ["spontaneous", 9], ["isothermal", 8],
        ["adiabatic", 8], ["reversible expansion", 10], ["bomb calorimeter", 11], ["first law", 8],
      ],
    },
    {
      slug: "equilibrium",
      keywords: [
        ["chemical equilibrium", 12], ["ionic equilibrium", 12], ["equilibrium constant", 11],
        ["le chatelier", 12], ["buffer solution", 12], ["acidic buffer", 12], ["basic buffer", 12],
        ["solubility product", 12], ["ksp", 12], ["henderson", 12], ["common ion effect", 12],
        ["salt hydrolysis", 11], ["conjugate acid", 10], ["conjugate base", 10], ["reaction quotient", 10],
        ["ph", 9], ["poh", 9], ["pka", 10], ["pkb", 10], ["equilibrium", 7], ["degree of dissociation", 9],
      ],
    },
    {
      slug: "redox-reactions",
      keywords: [
        ["disproportionation", 12], ["disproportionate", 12], ["oxidation number", 10],
        ["oxidation state", 8], ["oxidizing agent", 9], ["oxidising agent", 9],
        ["reducing agent", 9], ["half-reaction", 10], ["n-factor", 11], ["equivalent weight", 9],
        ["redox", 10], ["iodometric", 10],
      ],
    },
    {
      slug: "hydrogen",
      keywords: [
        ["heavy water", 12], ["hydrogen peroxide", 10], ["h2o2", 9], ["hardness of water", 12],
        ["calgon", 12], ["permutit", 12], ["syngas", 12], ["water gas", 11], ["deuterium", 10], ["hydride", 9],
      ],
    },
    {
      slug: "s-block-elements",
      keywords: [
        ["alkali metal", 11], ["alkaline earth", 11], ["solvay", 12], ["plaster of paris", 12],
        ["gypsum", 11], ["washing soda", 11], ["baking soda", 11], ["quick lime", 11],
        ["slaked lime", 11], ["portland cement", 11], ["liquid ammonia", 8],
      ],
    },
    {
      slug: "p-block-elements-11",
      keywords: [
        ["diborane", 12], ["borax", 12], ["boric acid", 12], ["borazine", 12], ["bf3", 9],
        ["boron", 9], ["silicate", 10], ["silicone", 10], ["zeolite", 10], ["fullerene", 10],
        ["graphite", 8], ["inert pair effect", 11], ["group 13", 10], ["group 14", 10],
      ],
    },
    {
      slug: "p-block-elements-12",
      keywords: [
        ["ostwald", 12], ["contact process", 12], ["haber process", 11], ["interhalogen", 12],
        ["xenon", 11], ["xef4", 11], ["xef2", 11], ["xef6", 11], ["phosphine", 12], ["oleum", 12],
        ["noble gas", 10], ["oxoacid", 10], ["oxyacid", 10], ["group 15", 10], ["group 16", 10],
        ["group 17", 10], ["group 18", 10], ["bleaching powder", 10], ["aqua regia", 10], ["brown ring", 11],
      ],
    },
    {
      slug: "d-and-f-block-elements",
      keywords: [
        ["permanganate", 11], ["kmno4", 9], ["mno4", 10], ["dichromate", 11], ["k2cr2o7", 10],
        ["chromate", 10], ["lanthanoid", 12], ["lanthanide", 12], ["actinoid", 12], ["actinide", 12],
        ["lanthanoid contraction", 13], ["transition metal", 10], ["transition element", 10],
        ["mischmetal", 12], ["pyrolusite", 11], ["cro5", 11], ["3d series", 10],
      ],
    },
    {
      slug: "coordination-compounds",
      keywords: [
        ["coordination compound", 12], ["coordination complex", 12], ["coordination number", 11],
        ["ligand", 11], ["ligands", 11], ["crystal field", 12], ["cfse", 12], ["spectrochemical", 12],
        ["spin-only", 11], ["spin only", 11], ["magnetic moment", 9], ["bohr magneton", 10],
        ["werner", 11], ["chelate", 10], ["edta", 11], ["metal carbonyl", 11], ["synergic", 11],
        ["linkage isomerism", 12], ["geometrical isomerism in", 10], ["octahedral complex", 12],
        ["tetrahedral complex", 12], ["low spin", 11], ["high spin", 11], ["crystal field splitting", 12],
      ],
    },
    {
      slug: "solutions",
      keywords: [
        ["elevation in boiling", 12], ["boiling-point elevation", 12], ["boiling point elevation", 12],
        ["depression in freezing", 12], ["freezing point depression", 12], ["ebullioscopic", 12],
        ["cryoscopic", 12], ["colligative", 12], ["raoult's law", 12], ["raoult", 11],
        ["osmotic pressure", 12], ["isotonic", 11], ["van't hoff", 11], ["henry's law", 12],
        ["azeotrope", 12], ["vapour pressure", 9], ["vapor pressure", 9], ["non-volatile solute", 11], ["molality", 8],
      ],
    },
    {
      slug: "electrochemistry",
      keywords: [
        ["molar conductivity", 12], ["specific conductance", 12], ["conductance", 10],
        ["nernst", 12], ["kohlrausch", 12], ["cell constant", 12], ["faraday's law", 12],
        ["electrolysis", 11], ["galvanic cell", 12], ["electrochemical cell", 12],
        ["standard electrode potential", 12], ["reduction potential", 10], ["emf of the cell", 12],
        ["salt bridge", 11], ["fuel cell", 11], ["lead storage", 11], ["limiting molar", 12],
      ],
    },
    {
      slug: "chemical-kinetics",
      keywords: [
        ["arrhenius", 12], ["activation energy", 12], ["pre-exponential", 12], ["rate constant", 11],
        ["first order", 11], ["first-order", 11], ["zero order", 11], ["second order", 10],
        ["half-life", 10], ["half life", 10], ["order of reaction", 12], ["molecularity", 11],
        ["rate law", 11], ["rate of reaction", 10], ["pseudo first order", 12], ["collision theory", 10],
      ],
    },
    {
      slug: "surface-chemistry",
      keywords: [
        ["adsorption", 12], ["freundlich", 12], ["physisorption", 12], ["chemisorption", 12],
        ["colloid", 11], ["colloidal", 11], ["tyndall", 12], ["coagulation", 11], ["hardy-schulze", 12],
        ["emulsion", 11], ["gold number", 12], ["micelle", 11], ["electrophoresis", 11], ["peptization", 12],
      ],
    },
    {
      slug: "metallurgy",
      keywords: [
        ["ellingham", 12], ["froth flotation", 12], ["roasting", 10], ["calcination", 11],
        ["zone refining", 12], ["mond process", 12], ["van arkel", 12], ["hall-heroult", 12],
        ["blister copper", 12], ["slag", 10], ["flux", 6], ["metallurgy", 12], ["leaching", 11], ["ore", 8],
      ],
    },
    {
      slug: "solid-state",
      keywords: [
        ["unit cell", 12], ["fcc", 12], ["bcc", 12], ["hcp", 11], ["ccp", 11],
        ["packing efficiency", 12], ["schottky", 12], ["frenkel", 12], ["bragg", 12],
        ["tetrahedral void", 12], ["octahedral void", 12], ["edge length", 10], ["crystal lattice", 11],
      ],
    },
    {
      slug: "organic-chemistry-basic-principles",
      keywords: [
        ["iupac name", 12], ["resonance", 8], ["hyperconjugation", 11], ["inductive effect", 11],
        ["mesomeric", 11], ["carbocation", 9], ["carbanion", 10], ["free radical", 8],
        ["electrophile", 9], ["nucleophile", 8], ["carius", 12], ["lassaigne", 12],
        ["kjeldahl", 12], ["dumas", 12], ["chromatography", 11], ["steam distillation", 11],
        ["optical isomerism", 10], ["enantiomer", 10], ["diastereomer", 10], ["meso compound", 11],
        ["chiral", 9], ["tautomerism", 11], ["metamers", 11], ["functional isomers", 11], ["aromaticity", 10], ["huckel", 11],
      ],
    },
    {
      slug: "hydrocarbons",
      keywords: [
        ["alkane", 9], ["alkene", 9], ["alkyne", 10], ["ozonolysis", 12], ["markovnikov", 12],
        ["anti-markovnikov", 12], ["friedel-crafts", 12], ["wurtz", 11], ["kolbe electrolysis", 11],
        ["lindlar", 12], ["birch reduction", 12], ["hydroboration", 11], ["oxymercuration", 11],
        ["benzene", 6], ["nitration of benzene", 11], ["dehydrohalogenation", 10], ["saytzeff", 11], ["zaitsev", 11],
      ],
    },
    {
      slug: "haloalkanes-and-haloarenes",
      keywords: [
        ["sn1", 12], ["sn2", 12], ["alkyl halide", 11], ["aryl halide", 11], ["grignard", 10],
        ["finkelstein", 12], ["swarts", 12], ["sandmeyer", 10], ["chlorobenzene", 10],
        ["walden inversion", 12], ["racemisation", 10], ["racemization", 10], ["chloroform", 10], ["ddt", 11],
      ],
    },
    {
      slug: "alcohols-phenols-and-ethers",
      keywords: [
        ["phenol", 10], ["phenols", 10], ["reimer-tiemann", 13], ["kolbe's reaction", 12],
        ["williamson", 12], ["lucas test", 12], ["lucas reagent", 12], ["victor meyer", 11],
        ["ether", 8], ["anisole", 10], ["picric acid", 11], ["cumene", 11], ["dehydration of alcohol", 11],
        ["alcohol", 6], ["epoxide", 9],
      ],
    },
    {
      slug: "aldehydes-ketones-and-carboxylic-acids",
      keywords: [
        ["iodoform", 12], ["tollen's", 12], ["tollens", 12], ["fehling", 12], ["aldol", 12],
        ["cannizzaro", 12], ["clemmensen", 12], ["wolff-kishner", 12], ["rosenmund", 12],
        ["stephen reaction", 12], ["etard", 12], ["gattermann-koch", 12], ["perkin", 11],
        ["hvz", 12], ["hell-volhard", 12], ["aldehyde", 9], ["ketone", 9], ["carboxylic acid", 9],
        ["acetophenone", 10], ["benzaldehyde", 10], ["benzoic acid", 9], ["acetal", 10], ["ketal", 10], ["2,4-dnp", 12],
      ],
    },
    {
      slug: "amines",
      keywords: [
        ["hofmann bromamide", 13], ["diazotization", 12], ["diazonium", 11], ["aniline", 11],
        ["acetanilide", 11], ["gabriel phthalimide", 13], ["carbylamine", 13], ["hinsberg", 13],
        ["coupling reaction", 10], ["azo dye", 11], ["amine", 9], ["amines", 9], ["nitrobenzene", 9], ["benzamide", 10],
      ],
    },
    {
      slug: "biomolecules",
      keywords: [
        ["amino acid", 12], ["zwitterion", 12], ["isoelectric point", 12], ["glycine", 11],
        ["alanine", 11], ["histidine", 11], ["proline", 11], ["cysteine", 11], ["tryptophan", 11],
        ["arginine", 11], ["lysine", 11], ["glucose", 11], ["fructose", 11], ["sucrose", 11],
        ["maltose", 11], ["lactose", 11], ["starch", 10], ["cellulose", 10], ["anomer", 12],
        ["mutarotation", 12], ["glycosidic", 12], ["peptide", 11], ["protein", 9], ["denaturation", 11],
        ["dna", 9], ["rna", 9], ["nucleotide", 12], ["nucleoside", 12], ["vitamin", 11], ["enzyme", 9],
      ],
    },
    {
      slug: "polymers-and-everyday-life",
      keywords: [
        ["polymer", 11], ["nylon", 12], ["bakelite", 12], ["neoprene", 12], ["buna-s", 12],
        ["buna-n", 12], ["teflon", 12], ["dacron", 12], ["terylene", 12], ["vulcanisation", 12],
        ["analgesic", 12], ["antibiotic", 12], ["antiseptic", 12], ["antihistamine", 12],
        ["tranquilizer", 12], ["detergent", 11], ["saccharin", 11], ["aspartame", 11],
      ],
    },
    {
      slug: "principles-related-to-practical-chemistry",
      keywords: [
        ["qualitative analysis", 12], ["salt analysis", 12], ["chromyl chloride test", 12],
        ["nessler's reagent", 12], ["borax bead", 12], ["flame test", 11], ["mohr's salt", 11],
        ["titration", 9], ["phenolphthalein", 11], ["methyl orange", 11], ["precipitate", 6],
        ["pbcro4", 11], ["prussian blue", 12], ["blood red", 10], ["violet colour", 8],
      ],
    },
    {
      slug: "environmental-chemistry",
      keywords: [
        ["photochemical smog", 12], ["smog", 11], ["ozone depletion", 12], ["greenhouse", 11],
        ["bod", 11], ["eutrophication", 12], ["acid rain", 11], ["troposphere", 11], ["stratosphere", 11],
      ],
    },
  ],
  mathematics: [
    {
      slug: "sets-relations-and-functions",
      keywords: [
        ["domain of the function", 10], ["range of the function", 10], ["domain of", 7],
        ["subset", 8], ["venn", 11], ["bijective", 10], ["injective", 10], ["surjective", 10],
        ["functional equation", 10], ["greatest integer", 8], ["fractional part", 8], ["periodic function", 9],
      ],
    },
    {
      slug: "relations-and-functions-12",
      keywords: [
        ["reflexive", 12], ["symmetric", 9], ["transitive", 11], ["equivalence relation", 13],
        ["number of relations", 12], ["one-one", 10], ["onto", 9], ["invertible function", 10], ["composite function", 9],
      ],
    },
    {
      slug: "complex-numbers-and-quadratic-equations",
      keywords: [
        ["cube root of unity", 15], ["nonreal cube root", 13], ["argand", 12], ["complex number", 11],
        ["de moivre", 12], ["quadratic equation", 11], ["roots of the equation", 10],
        ["real roots", 8], ["distinct roots", 8], ["sum of the roots", 9], ["discriminant", 10],
        ["imaginary part", 10], ["real part", 8], ["conjugate", 7], ["argument of", 8], ["omega", 6],
      ],
    },
    {
      slug: "matrices",
      keywords: [
        ["adjugate", 12], ["adjoint", 11], ["adj(", 11], ["cayley-hamilton", 12], ["matrix", 10],
        ["matrices", 10], ["transpose", 10], ["skew-symmetric", 12], ["symmetric matrix", 11],
        ["orthogonal matrix", 12], ["idempotent", 12], ["nilpotent", 12], ["invertible matrix", 11],
        ["singular matrix", 11], ["trace of", 10], ["characteristic equation", 10],
      ],
    },
    {
      slug: "determinants",
      keywords: [
        ["determinant", 11], ["cramer", 12], ["system of linear equations", 13],
        ["system of equations", 10], ["non-trivial solution", 12], ["infinitely many solutions", 11],
        ["no solution", 8], ["unique solution", 8], ["cofactor", 11],
      ],
    },
    {
      slug: "permutations-and-combinations",
      keywords: [
        ["permutation", 12], ["permutations", 12], ["combination", 10], ["combinations", 10],
        ["derangement", 12], ["multinomial", 11], ["number of ways", 11], ["dictionary", 10],
        ["rank of the word", 12], ["digits", 7], ["5-digit", 10], ["4-digit", 10], ["6-digit", 10],
        ["ordered pairs", 8], ["divisible by", 7], ["committee", 9], ["letters of the word", 11],
      ],
    },
    {
      slug: "binomial-theorem",
      keywords: [
        ["binomial", 12], ["coefficient of x", 12], ["independent of x", 12], ["middle term", 10],
        ["expansion of", 10], ["remainder when", 10], ["general term", 8], ["greatest term", 9], ["sum of coefficients", 10],
      ],
    },
    {
      slug: "sequences-and-series",
      keywords: [
        ["g.p.", 12], ["a.p.", 11], ["h.p.", 11], ["geometric progression", 12], ["arithmetic progression", 12],
        ["harmonic progression", 12], ["geometric series", 11], ["common ratio", 11], ["common difference", 11],
        ["sum of the series", 10], ["am-gm", 11], ["telescoping", 11], ["nth term", 9], ["infinite series", 10],
      ],
    },
    {
      slug: "trigonometric-functions",
      keywords: [
        ["trigonometric", 11], ["general solution", 9], ["height and distance", 11],
        ["angle of elevation", 12], ["angle of depression", 12], ["cosec", 9], ["cot", 6],
        ["sin 2", 6], ["cos 2", 6], ["tan", 4], ["sin", 4], ["cos", 4],
      ],
    },
    {
      slug: "inverse-trigonometric-functions",
      keywords: [
        ["cos^-1", 12], ["sin^-1", 12], ["tan^-1", 12], ["cos^{-1}", 12], ["sin^{-1}", 12],
        ["tan^{-1}", 12], ["cot^{-1}", 12], ["sec^{-1}", 12], ["arccos", 12], ["arcsin", 12],
        ["arctan", 12], ["principal value", 11],
      ],
    },
    {
      slug: "straight-lines",
      keywords: [
        ["straight line", 10], ["parallel lines", 10], ["perpendicular lines", 9],
        ["angle bisector", 11], ["orthocentre", 12], ["orthocenter", 12], ["circumcentre", 12],
        ["circumcenter", 12], ["incentre", 12], ["incenter", 12], ["centroid", 9],
        ["pair of straight lines", 12], ["perpendicular distance", 8], ["image of a point", 9],
        ["locus of", 7], ["vertices of a triangle", 9], ["slope", 6],
      ],
    },
    {
      slug: "circles",
      keywords: [
        ["equation of the circle", 12], ["touching the circle", 12], ["tangents drawn", 10],
        ["radical axis", 12], ["orthogonal circles", 12], ["chord of contact", 11],
        ["centre of the circle", 12], ["center of the circle", 12], ["director circle", 11],
        ["common tangent", 10], ["common chord", 11], ["circle", 8],
      ],
    },
    {
      slug: "conic-sections",
      keywords: [
        ["parabola", 12], ["ellipse", 12], ["hyperbola", 12], ["latus rectum", 12],
        ["eccentricity", 12], ["foci", 11], ["focus of", 10], ["directrix", 12],
        ["focal chord", 12], ["asymptote", 12], ["conic", 11], ["semi-major", 11], ["conjugate axis", 11],
      ],
    },
    {
      slug: "limits-and-derivatives",
      keywords: [
        ["\\lim_", 12], ["lim_", 11], ["limit", 8], ["l'hopital", 12], ["indeterminate", 11],
        ["taylor", 9], ["maclaurin", 11], ["first principle", 10],
      ],
    },
    {
      slug: "continuity-and-differentiability",
      keywords: [
        ["continuous", 9], ["discontinuous", 10], ["differentiable", 10], ["non-differentiable", 11],
        ["continuity", 11], ["differentiability", 11], ["rolle's", 12], ["lagrange", 11],
        ["mean value theorem", 12], ["chain rule", 8],
      ],
    },
    {
      slug: "application-of-derivatives",
      keywords: [
        ["increasing interval", 11], ["strictly increasing", 11], ["strictly decreasing", 11],
        ["local maximum", 12], ["local minimum", 12], ["maxima", 11], ["minima", 11],
        ["point of inflection", 12], ["monotonic", 11], ["tangent and normal", 11],
        ["normal to the curve", 11], ["tangent to the curve", 10], ["rate of change", 10], ["critical point", 10],
      ],
    },
    {
      slug: "indefinite-integrals",
      keywords: [
        ["indefinite integral", 12], ["antiderivative", 11], ["integration by parts", 10],
        ["partial fractions", 10], ["constant of integration", 12], ["+ c", 5],
      ],
    },
    {
      slug: "definite-integrals",
      keywords: [
        ["definite integral", 12], ["king's property", 12], ["leibniz", 11], ["limit of a sum", 12],
        ["riemann sum", 12], ["symmetric limits", 11], ["\\int_{", 9], ["\\int_0", 10], ["\\int_{-", 10],
        ["wallis", 11], ["even function", 8], ["odd function", 8],
      ],
    },
    {
      slug: "application-of-integrals",
      keywords: [
        ["area of the region", 13], ["area enclosed", 13], ["bounded by the curves", 13],
        ["bounded by", 10], ["area under", 12], ["area between", 11], ["inside the ellipse", 11],
      ],
    },
    {
      slug: "differential-equations",
      keywords: [
        ["differential equation", 13], ["solution curve", 12], ["integrating factor", 13],
        ["dy/dx", 11], ["\\frac{dy}{dx}", 12], ["order and degree", 12], ["homogeneous differential", 12],
        ["bernoulli differential", 12], ["orthogonal trajectory", 12], ["y'(x)", 9],
      ],
    },
    {
      slug: "vector-algebra",
      keywords: [
        ["cross product", 11], ["dot product", 11], ["scalar triple", 12], ["vector triple", 12],
        ["projection of", 10], ["unit vector", 10], ["coplanar", 11], ["collinear vectors", 11],
        ["\\vec{", 8], ["\\hat{i}", 9], ["position vector", 11], ["parallelogram", 7], ["tetrahedron", 8],
      ],
    },
    {
      slug: "three-dimensional-geometry",
      keywords: [
        ["foot of the perpendicular", 12], ["skew lines", 13], ["shortest distance", 12],
        ["direction cosines", 12], ["direction ratios", 12], ["equation of plane", 12],
        ["equation of the plane", 12], ["image of the point", 11], ["line of intersection", 11],
        ["mirror image", 9], ["coplanar lines", 12], ["distance from the plane", 12],
      ],
    },
    {
      slug: "introduction-to-3d-geometry",
      keywords: [
        ["octant", 12], ["section formula in 3d", 12], ["centroid of tetrahedron", 11],
      ],
    },
    {
      slug: "statistics",
      keywords: [
        ["mean and variance", 13], ["standard deviation", 12], ["variance", 11],
        ["mean deviation", 12], ["observations", 9], ["median", 9], ["coefficient of variation", 12],
      ],
    },
    {
      slug: "probability-11",
      keywords: [
        ["without replacement", 10], ["with replacement", 10], ["favourable", 10],
        ["probability", 10], ["dice", 10], ["die is thrown", 11], ["fair coin", 10],
        ["tossed", 9], ["deck of", 11], ["sample space", 11], ["urn", 10], ["balls are drawn", 11],
      ],
    },
    {
      slug: "probability-12",
      keywords: [
        ["bayes", 13], ["conditional probability", 13], ["binomial distribution", 13],
        ["random variable", 11], ["probability distribution", 12], ["independent events", 11],
        ["total probability", 12], ["bernoulli trials", 12],
      ],
    },
    {
      slug: "linear-inequalities",
      keywords: [
        ["wavy curve", 12], ["linear inequality", 11], ["inequalities", 8],
      ],
    },
    {
      slug: "mathematical-reasoning",
      keywords: [
        ["tautology", 13], ["contradiction", 11], ["contrapositive", 13],
        ["negation", 10], ["truth value", 11], ["logically equivalent", 13], ["boolean statement", 12],
      ],
    },
  ],
};

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesKeyword(haystack: string, kw: string): boolean {
  // Use strict word boundaries for pure alphanumeric words so "ph" never matches "phenol"/"graph"
  // and "disc" never matches "discharge"/"discrete"
  if (/^[a-z0-9]+$/i.test(kw)) {
    const re = new RegExp(`\\b${escapeRegExp(kw)}\\b`, "i");
    return re.test(haystack);
  }
  // For multi-word phrases or symbol-bearing tokens, match case-insensitively with left/right guards when alphanumeric
  const leftGuard = /^[a-z0-9]/i.test(kw) ? "\\b" : "";
  const rightGuard = /[a-z0-9]$/i.test(kw) ? "\\b" : "";
  const re = new RegExp(`${leftGuard}${escapeRegExp(kw)}${rightGuard}`, "i");
  return re.test(haystack);
}

export function classifyChapterSlug(
  subject: SubjectSlug,
  textBlob: string,
  availableSlugs: Set<string>,
  solutionBlob = ""
): string {
  const qText = (textBlob || "").toLowerCase();
  const sText = (solutionBlob || "").toLowerCase();
  const rules = CHAPTER_RULES[subject] || [];
  let bestSlug = "";
  let bestScore = -1;

  for (const rule of rules) {
    if (availableSlugs.size > 0 && !availableSlugs.has(rule.slug)) continue;
    let score = 0;
    for (const [kw, weight] of rule.keywords) {
      // Question stem carries 2x weight vs solution text so incidental words in solution never hijack chapter
      if (matchesKeyword(qText, kw)) {
        score += weight * 2;
      } else if (sText && matchesKeyword(sText, kw)) {
        score += weight;
      }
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

export function getChapterSlugsForSubject(subject: SubjectSlug): string[] {
  return (CHAPTER_RULES[subject] || []).map((r) => r.slug);
}
