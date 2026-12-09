// ===== [SECTION: CONFIG / syllabus.config] =====
export type SubjectSlug = "physics" | "chemistry" | "mathematics";

export interface ChapterSyllabusItem {
  slug: string;
  name: string;
  class_level: "11th" | "12th";
  weightage_pct: number;
  sort_order: number;
  topics: string[];
}

export const FULL_SYLLABUS: Record<SubjectSlug, ChapterSyllabusItem[]> = {
  physics: [
    // Class 11th Physics (15 Chapters)
    { slug: "units-and-measurements", name: "Units and Measurements", class_level: "11th", weightage_pct: 2.5, sort_order: 1, topics: ["Dimensional Analysis", "Significant Figures & Errors", "Vernier Calipers & Screw Gauge"] },
    { slug: "motion-in-a-straight-line", name: "Motion in a Straight Line", class_level: "11th", weightage_pct: 3.5, sort_order: 2, topics: ["Kinematics Equations", "Motion Under Gravity", "Position-Time & Velocity-Time Graphs"] },
    { slug: "motion-in-a-plane", name: "Motion in a Plane", class_level: "11th", weightage_pct: 3.5, sort_order: 3, topics: ["Vector Addition & Resolution", "Projectile Motion", "Relative Velocity & River-Boat"] },
    { slug: "laws-of-motion", name: "Laws of Motion", class_level: "11th", weightage_pct: 4.5, sort_order: 4, topics: ["Newton's Laws & FBD", "Constraint Motion & Pulleys", "Static & Kinetic Friction", "Circular Dynamics & Banking"] },
    { slug: "work-energy-and-power", name: "Work, Energy and Power", class_level: "11th", weightage_pct: 4.0, sort_order: 5, topics: ["Work-Energy Theorem", "Conservative Forces & Potential Energy", "Vertical Circular Motion", "Power"] },
    { slug: "center-of-mass-and-collisions", name: "Center of Mass, Momentum & Collisions", class_level: "11th", weightage_pct: 3.5, sort_order: 6, topics: ["Center of Mass of Rigid Bodies", "Conservation of Linear Momentum", "Elastic & Inelastic Collisions"] },
    { slug: "rotational-motion", name: "Rotational Motion", class_level: "11th", weightage_pct: 5.5, sort_order: 7, topics: ["Moment of Inertia & Parallel/Perpendicular Axes", "Torque & Angular Momentum", "Rolling Motion on Inclines"] },
    { slug: "gravitation", name: "Gravitation", class_level: "11th", weightage_pct: 3.5, sort_order: 8, topics: ["Newton's Law & Acceleration Due to Gravity", "Gravitational Potential & Field", "Escape Velocity & Satellites"] },
    { slug: "mechanical-properties-of-solids", name: "Mechanical Properties of Solids", class_level: "11th", weightage_pct: 2.0, sort_order: 9, topics: ["Hooke's Law & Young's Modulus", "Bulk & Shear Modulus", "Elastic Potential Energy"] },
    { slug: "mechanical-properties-of-fluids", name: "Mechanical Properties of Fluids", class_level: "11th", weightage_pct: 3.5, sort_order: 10, topics: ["Pascal's Law & Buoyancy", "Bernoulli's Theorem & Venturimeter", "Viscosity & Stokes' Law", "Surface Tension & Capillarity"] },
    { slug: "thermal-properties-of-matter", name: "Thermal Properties of Matter", class_level: "11th", weightage_pct: 3.0, sort_order: 11, topics: ["Thermal Expansion", "Calorimetry & Phase Change", "Conduction, Convection & Radiation"] },
    { slug: "thermodynamics-physics", name: "Thermodynamics", class_level: "11th", weightage_pct: 4.5, sort_order: 12, topics: ["First Law & Thermodynamic Processes", "Cyclic Processes & Indicator Diagrams", "Second Law & Carnot Engine"] },
    { slug: "kinetic-theory-of-gases", name: "Kinetic Theory of Gases", class_level: "11th", weightage_pct: 3.0, sort_order: 13, topics: ["Ideal Gas Laws & RMS Speed", "Degrees of Freedom & Equipartition", "Specific Heats Cp & Cv"] },
    { slug: "oscillations", name: "Oscillations (SHM)", class_level: "11th", weightage_pct: 3.5, sort_order: 14, topics: ["Equation & Energy in SHM", "Spring-Block Systems", "Simple & Physical Pendulum"] },
    { slug: "waves", name: "Waves and Sound", class_level: "11th", weightage_pct: 3.5, sort_order: 15, topics: ["Progressive Waves & Speed", "Superposition & Standing Waves", "Organ Pipes & Resonance", "Beats & Doppler Effect"] },

    // Class 12th Physics (14 Chapters)
    { slug: "electric-charges-and-fields", name: "Electric Charges and Fields", class_level: "12th", weightage_pct: 4.0, sort_order: 16, topics: ["Coulomb's Law & Superposition", "Electric Field & Dipoles", "Electric Flux & Gauss's Law"] },
    { slug: "electrostatic-potential-and-capacitance", name: "Electrostatic Potential and Capacitance", class_level: "12th", weightage_pct: 4.5, sort_order: 17, topics: ["Electrostatic Potential & Equipotential Surfaces", "Parallel Plate Capacitors", "Combination of Capacitors & Dielectrics"] },
    { slug: "current-electricity", name: "Current Electricity", class_level: "12th", weightage_pct: 6.0, sort_order: 18, topics: ["Drift Velocity & Ohm's Law", "Series-Parallel & Kirchhoff's Rules", "Cells, Wheatstone Bridge & Meter Bridge", "RC Circuits"] },
    { slug: "moving-charges-and-magnetism", name: "Moving Charges and Magnetism", class_level: "12th", weightage_pct: 4.5, sort_order: 19, topics: ["Biot-Savart Law & Ampere's Law", "Force on Moving Charge & Current", "Torque on Loop & Galvanometer"] },
    { slug: "magnetism-and-matter", name: "Magnetism and Matter", class_level: "12th", weightage_pct: 2.0, sort_order: 20, topics: ["Bar Magnet & Magnetic Dipole", "Earth's Magnetism", "Dia-, Para- and Ferromagnetic Materials"] },
    { slug: "electromagnetic-induction", name: "Electromagnetic Induction", class_level: "12th", weightage_pct: 3.5, sort_order: 21, topics: ["Faraday's & Lenz's Laws", "Motional EMF", "Self & Mutual Inductance", "LR Growth & Decay"] },
    { slug: "alternating-current", name: "Alternating Current", class_level: "12th", weightage_pct: 3.5, sort_order: 22, topics: ["RMS & Average Values", "Series LCR Circuit & Resonance", "Power Factor & Transformers"] },
    { slug: "electromagnetic-waves", name: "Electromagnetic Waves", class_level: "12th", weightage_pct: 2.0, sort_order: 23, topics: ["Displacement Current", "Properties of EM Waves", "Electromagnetic Spectrum"] },
    { slug: "ray-optics-and-optical-instruments", name: "Ray Optics and Optical Instruments", class_level: "12th", weightage_pct: 5.5, sort_order: 24, topics: ["Reflection at Spherical Mirrors", "Refraction, TIR & Prisms", "Thin Lenses & Combinations", "Microscopes & Telescopes"] },
    { slug: "wave-optics", name: "Wave Optics", class_level: "12th", weightage_pct: 3.5, sort_order: 25, topics: ["Huygens Principle", "Young's Double-Slit Experiment (YDSE)", "Single-Slit Diffraction & Polarization"] },
    { slug: "dual-nature-of-radiation-and-matter", name: "Dual Nature of Radiation and Matter", class_level: "12th", weightage_pct: 3.5, sort_order: 26, topics: ["Photoelectric Effect & Einstein's Equation", "de Broglie Wavelength", "Davisson-Germer & Matter Waves"] },
    { slug: "atoms", name: "Atoms", class_level: "12th", weightage_pct: 3.0, sort_order: 27, topics: ["Rutherford Scattering", "Bohr's Model of Hydrogen Atom", "Hydrogen Spectral Series & X-Rays"] },
    { slug: "nuclei", name: "Nuclei", class_level: "12th", weightage_pct: 2.5, sort_order: 28, topics: ["Mass Defect & Binding Energy", "Radioactive Decay Law", "Nuclear Fission & Fusion"] },
    { slug: "semiconductor-electronics", name: "Semiconductor Electronics", class_level: "12th", weightage_pct: 4.0, sort_order: 29, topics: ["p-n Junction Diode & Rectifiers", "Zener Diode Voltage Regulator", "Logic Gates (AND, OR, NOT, NAND, NOR)"] },
  ],

  chemistry: [
    // Class 11th Chemistry (14 Chapters)
    { slug: "some-basic-concepts-of-chemistry", name: "Some Basic Concepts of Chemistry (Mole Concept)", class_level: "11th", weightage_pct: 3.5, sort_order: 1, topics: ["Mole Concept & Molar Mass", "Stoichiometry & Limiting Reagent", "Concentration Terms (Molarity, Molality)"] },
    { slug: "structure-of-atom", name: "Structure of Atom", class_level: "11th", weightage_pct: 4.0, sort_order: 2, topics: ["Bohr's Atomic Model", "de Broglie & Heisenberg Uncertainty", "Quantum Numbers & Electronic Configuration"] },
    { slug: "classification-of-elements-and-periodicity", name: "Classification of Elements and Periodicity", class_level: "11th", weightage_pct: 3.0, sort_order: 3, topics: ["Modern Periodic Table", "Atomic & Ionic Radii", "Ionization Enthalpy, Electron Gain & Electronegativity"] },
    { slug: "chemical-bonding-and-molecular-structure", name: "Chemical Bonding and Molecular Structure", class_level: "11th", weightage_pct: 5.5, sort_order: 4, topics: ["VSEPR Theory & Molecular Shapes", "Valence Bond Theory & Hybridization", "Molecular Orbital Theory (MOT)", "Hydrogen Bonding & Dipole Moment"] },
    { slug: "chemical-thermodynamics", name: "Chemical Thermodynamics", class_level: "11th", weightage_pct: 4.5, sort_order: 5, topics: ["First Law & Enthalpy Changes", "Hess's Law & Bond Enthalpies", "Entropy & Gibbs Free Energy"] },
    { slug: "equilibrium", name: "Chemical and Ionic Equilibrium", class_level: "11th", weightage_pct: 4.5, sort_order: 6, topics: ["Kp, Kc & Le Chatelier's Principle", "Acids, Bases & pH Calculations", "Buffer Solutions & Solubility Product (Ksp)"] },
    { slug: "redox-reactions", name: "Redox Reactions", class_level: "11th", weightage_pct: 2.5, sort_order: 7, topics: ["Oxidation Number & Balancing", "Equivalent Weight & Redox Titrations"] },
    { slug: "p-block-elements-11", name: "The p-Block Elements (Groups 13 & 14)", class_level: "11th", weightage_pct: 2.5, sort_order: 8, topics: ["Boron Family Trends & Compounds", "Carbon Family & Allotropes"] },
    { slug: "organic-chemistry-basic-principles", name: "Organic Chemistry: Basic Principles & Techniques (GOC)", class_level: "11th", weightage_pct: 5.5, sort_order: 9, topics: ["IUPAC Nomenclature", "Structural & Stereoisomerism", "Inductive, Resonance & Hyperconjugation Effects", "Reaction Intermediates & Purification"] },
    { slug: "hydrocarbons", name: "Hydrocarbons", class_level: "11th", weightage_pct: 4.5, sort_order: 10, topics: ["Alkanes & Conformations", "Alkenes & Electrophilic Addition", "Alkynes & Acidity", "Benzene & Electrophilic Aromatic Substitution"] },
    { slug: "states-of-matter", name: "States of Matter (Gaseous & Liquid)", class_level: "11th", weightage_pct: 2.0, sort_order: 11, topics: ["Ideal & Real Gas Equations", "Graham's Law of Diffusion"] },
    { slug: "hydrogen", name: "Hydrogen", class_level: "11th", weightage_pct: 1.5, sort_order: 12, topics: ["Isotopes & Hydrides", "Hydrogen Peroxide (H2O2)"] },
    { slug: "s-block-elements", name: "The s-Block Elements (Alkali & Alkaline Earth)", class_level: "11th", weightage_pct: 2.0, sort_order: 13, topics: ["Group 1 Alkali Metals", "Group 2 Alkaline Earth Metals"] },
    { slug: "environmental-chemistry", name: "Environmental Chemistry", class_level: "11th", weightage_pct: 1.5, sort_order: 14, topics: ["Atmospheric & Water Pollution", "Green Chemistry"] },

    // Class 12th Chemistry (16 Chapters)
    { slug: "solutions", name: "Solutions", class_level: "12th", weightage_pct: 4.0, sort_order: 15, topics: ["Raoult's Law & Ideal/Non-Ideal Solutions", "Colligative Properties", "van 't Hoff Factor"] },
    { slug: "electrochemistry", name: "Electrochemistry", class_level: "12th", weightage_pct: 4.5, sort_order: 16, topics: ["Galvanic Cells & Nernst Equation", "Conductance & Kohlrausch's Law", "Electrolysis & Faraday's Laws"] },
    { slug: "chemical-kinetics", name: "Chemical Kinetics", class_level: "12th", weightage_pct: 4.0, sort_order: 17, topics: ["Rate Law, Order & Molecularity", "Zero & First-Order Integrated Rate Equations", "Arrhenius Equation & Activation Energy"] },
    { slug: "d-and-f-block-elements", name: "The d- and f-Block Elements", class_level: "12th", weightage_pct: 4.0, sort_order: 18, topics: ["Transition Metal Properties & Oxidation States", "KMnO4 and K2Cr2O7", "Lanthanoids & Actinoids"] },
    { slug: "coordination-compounds", name: "Coordination Compounds", class_level: "12th", weightage_pct: 5.0, sort_order: 19, topics: ["Werner's Theory & IUPAC Naming", "Isomerism in Complexes", "Valence Bond & Crystal Field Theory (CFT)"] },
    { slug: "p-block-elements-12", name: "The p-Block Elements (Groups 15 to 18)", class_level: "12th", weightage_pct: 3.5, sort_order: 20, topics: ["Group 15 & 16 Oxoacids", "Group 17 Halogens & Interhalogens", "Group 18 Noble Gas Compounds"] },
    { slug: "haloalkanes-and-haloarenes", name: "Haloalkanes and Haloarenes", class_level: "12th", weightage_pct: 3.5, sort_order: 21, topics: ["SN1 and SN2 Mechanisms", "Elimination (E1/E2) Reactions", "Nucleophilic Aromatic Substitution"] },
    { slug: "alcohols-phenols-and-ethers", name: "Alcohols, Phenols and Ethers", class_level: "12th", weightage_pct: 4.0, sort_order: 22, topics: ["Preparation & Dehydration of Alcohols", "Acidity & Electrophilic Reactions of Phenols", "Williamson Ether Synthesis"] },
    { slug: "aldehydes-ketones-and-carboxylic-acids", name: "Aldehydes, Ketones and Carboxylic Acids", class_level: "12th", weightage_pct: 5.5, sort_order: 23, topics: ["Nucleophilic Addition Reactions", "Aldol & Cannizzaro Condensations", "Acidity & Derivatives of Carboxylic Acids"] },
    { slug: "amines", name: "Amines (Organic Compounds Containing Nitrogen)", class_level: "12th", weightage_pct: 3.5, sort_order: 24, topics: ["Basicity of Amines", "Gabriel Phthalimide & Hoffmann Bromamide", "Diazonium Salts & Coupling Reactions"] },
    { slug: "biomolecules", name: "Biomolecules", class_level: "12th", weightage_pct: 3.0, sort_order: 25, topics: ["Carbohydrates & Glucose Structure", "Amino Acids & Proteins", "Nucleic Acids & Vitamins"] },
    { slug: "principles-related-to-practical-chemistry", name: "Principles Related to Practical Chemistry", class_level: "12th", weightage_pct: 2.5, sort_order: 26, topics: ["Qualitative Salt Analysis (Cations & Anions)", "Detection of Functional Groups", "Volumetric Titration Experiments"] },
    { slug: "solid-state", name: "The Solid State", class_level: "12th", weightage_pct: 2.0, sort_order: 27, topics: ["Unit Cells & Packing Efficiency", "Crystal Defects"] },
    { slug: "surface-chemistry", name: "Surface Chemistry", class_level: "12th", weightage_pct: 1.5, sort_order: 28, topics: ["Adsorption Isotherms", "Colloids & Catalysis"] },
    { slug: "metallurgy", name: "General Principles & Processes of Isolation of Elements", class_level: "12th", weightage_pct: 1.5, sort_order: 29, topics: ["Concentration & Ellingham Diagrams", "Refining of Metals"] },
    { slug: "polymers-and-everyday-life", name: "Polymers & Chemistry in Everyday Life", class_level: "12th", weightage_pct: 1.5, sort_order: 30, topics: ["Addition & Condensation Polymers", "Drugs, Detergents & Food Preservatives"] },
  ],

  mathematics: [
    // Class 11th Mathematics (15 Chapters)
    { slug: "sets-relations-and-functions", name: "Sets, Relations and Functions", class_level: "11th", weightage_pct: 4.0, sort_order: 1, topics: ["Set Operations & Venn Diagrams", "Types of Relations", "Domain, Range & Types of Functions"] },
    { slug: "complex-numbers-and-quadratic-equations", name: "Complex Numbers and Quadratic Equations", class_level: "11th", weightage_pct: 5.5, sort_order: 2, topics: ["Algebra, Modulus & Argument of Complex Numbers", "De Moivre's Theorem & Cube Roots of Unity", "Roots, Nature & Location of Roots"] },
    { slug: "permutations-and-combinations", name: "Permutations and Combinations", class_level: "11th", weightage_pct: 4.0, sort_order: 3, topics: ["Fundamental Principle of Counting", "Circular Permutations & Selections", "Distribution into Groups & Derangements"] },
    { slug: "binomial-theorem", name: "Binomial Theorem", class_level: "11th", weightage_pct: 4.0, sort_order: 4, topics: ["General & Middle Terms", "Properties of Binomial Coefficients", "Remainder & Divisibility Problems"] },
    { slug: "sequences-and-series", name: "Sequences and Series", class_level: "11th", weightage_pct: 4.5, sort_order: 5, topics: ["Arithmetic & Geometric Progressions", "AM-GM-HM Inequalities", "Special Series & Method of Differences"] },
    { slug: "trigonometric-functions", name: "Trigonometric Functions and Equations", class_level: "11th", weightage_pct: 3.5, sort_order: 6, topics: ["Compound & Multiple Angle Identities", "Trigonometric Equations", "Properties of Triangles"] },
    { slug: "straight-lines", name: "Straight Lines", class_level: "11th", weightage_pct: 3.5, sort_order: 7, topics: ["Forms of Line & Angle Between Lines", "Distance of a Point & Family of Lines", "Centers of a Triangle"] },
    { slug: "circles", name: "Circles", class_level: "11th", weightage_pct: 3.5, sort_order: 8, topics: ["Equation of Circle & Intercepts", "Tangents, Normals & Chord of Contact", "Radical Axis & Orthogonal Circles"] },
    { slug: "conic-sections", name: "Conic Sections (Parabola, Ellipse & Hyperbola)", class_level: "11th", weightage_pct: 5.5, sort_order: 9, topics: ["Parabola Standard Forms & Focal Chords", "Ellipse Eccentricity & Tangents", "Hyperbola & Rectangular Hyperbola"] },
    { slug: "limits-and-derivatives", name: "Limits and Derivatives", class_level: "11th", weightage_pct: 3.5, sort_order: 10, topics: ["Algebraic & Trigonometric Limits", "Exponential & Logarithmic Limits", "First-Principle Derivatives"] },
    { slug: "statistics", name: "Statistics", class_level: "11th", weightage_pct: 2.5, sort_order: 11, topics: ["Mean, Median & Mode", "Variance & Standard Deviation"] },
    { slug: "probability-11", name: "Probability (Basics)", class_level: "11th", weightage_pct: 2.5, sort_order: 12, topics: ["Sample Space & Axiomatic Probability", "Addition Theorem of Probability"] },
    { slug: "linear-inequalities", name: "Linear Inequalities", class_level: "11th", weightage_pct: 1.5, sort_order: 13, topics: ["Wavy Curve Method", "Modulus & Rational Inequalities"] },
    { slug: "mathematical-reasoning", name: "Mathematical Reasoning", class_level: "11th", weightage_pct: 2.0, sort_order: 14, topics: ["Truth Tables & Logical Connectives", "Tautology, Contradiction & Contrapositive"] },
    { slug: "introduction-to-3d-geometry", name: "Introduction to Three-Dimensional Geometry", class_level: "11th", weightage_pct: 2.0, sort_order: 15, topics: ["Coordinates in Space", "Section Formula in 3D"] },

    // Class 12th Mathematics (13 Chapters)
    { slug: "relations-and-functions-12", name: "Relations and Functions (Class 12)", class_level: "12th", weightage_pct: 3.0, sort_order: 16, topics: ["Equivalence Relations", "One-One, Onto & Inverse Functions", "Composition of Functions"] },
    { slug: "inverse-trigonometric-functions", name: "Inverse Trigonometric Functions", class_level: "12th", weightage_pct: 2.5, sort_order: 17, topics: ["Principal Value Branches", "Identities & Simplification of ITF"] },
    { slug: "matrices", name: "Matrices", class_level: "12th", weightage_pct: 3.5, sort_order: 18, topics: ["Matrix Algebra & Transpose", "Symmetric & Skew-Symmetric Matrices", "Adjoint & Inverse of a Matrix"] },
    { slug: "determinants", name: "Determinants", class_level: "12th", weightage_pct: 3.5, sort_order: 19, topics: ["Properties & Evaluation of Determinants", "Cramer's Rule & System of Linear Equations"] },
    { slug: "continuity-and-differentiability", name: "Continuity and Differentiability", class_level: "12th", weightage_pct: 4.5, sort_order: 20, topics: ["Continuity & Types of Discontinuity", "Differentiability at a Point", "Chain Rule, Implicit & Parametric Differentiation"] },
    { slug: "application-of-derivatives", name: "Application of Derivatives", class_level: "12th", weightage_pct: 5.0, sort_order: 21, topics: ["Rate of Change & Tangents/Normals", "Monotonicity (Increasing/Decreasing)", "Maxima & Minima"] },
    { slug: "indefinite-integrals", name: "Indefinite Integrals", class_level: "12th", weightage_pct: 3.0, sort_order: 22, topics: ["Integration by Substitution", "Integration by Parts", "Partial Fractions"] },
    { slug: "definite-integrals", name: "Definite Integrals", class_level: "12th", weightage_pct: 5.0, sort_order: 23, topics: ["Properties of Definite Integrals (King's Rule)", "Leibniz Rule & Limit of a Sum"] },
    { slug: "application-of-integrals", name: "Application of Integrals (Area Under Curves)", class_level: "12th", weightage_pct: 3.0, sort_order: 24, topics: ["Area Bounded by Curves & Axes", "Area Between Two Curves"] },
    { slug: "differential-equations", name: "Differential Equations", class_level: "12th", weightage_pct: 4.0, sort_order: 25, topics: ["Order & Degree", "Variable Separable & Homogeneous DE", "Linear Differential Equations (Integrating Factor)"] },
    { slug: "vector-algebra", name: "Vector Algebra", class_level: "12th", weightage_pct: 4.5, sort_order: 26, topics: ["Scalar (Dot) & Vector (Cross) Products", "Scalar & Vector Triple Products"] },
    { slug: "three-dimensional-geometry", name: "Three-Dimensional Geometry (Lines & Planes)", class_level: "12th", weightage_pct: 6.0, sort_order: 27, topics: ["Direction Cosines & Ratios", "Equation of Line & Shortest Distance", "Planes, Angles & Foot of Perpendicular"] },
    { slug: "probability-12", name: "Probability (Conditional & Bayes' Theorem)", class_level: "12th", weightage_pct: 4.5, sort_order: 28, topics: ["Conditional Probability & Independent Events", "Total Probability & Bayes' Theorem", "Random Variables & Binomial Distribution"] },
  ],
};

export const ALL_CHAPTERS_BY_SLUG = new Map<
  string,
  ChapterSyllabusItem & { subject_slug: SubjectSlug }
>(
  (["physics", "chemistry", "mathematics"] as SubjectSlug[]).flatMap((sub) =>
    FULL_SYLLABUS[sub].map((ch) => [ch.slug, { ...ch, subject_slug: sub }])
  )
);
// ===== [END SECTION] =====