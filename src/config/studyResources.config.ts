export type ResourceSubject = "Physics" | "Chemistry" | "Mathematics";
export type TargetLevel = "Foundation & Mains" | "JEE Main + Advanced" | "Advanced & Olympiad";
export type LanguageMedium = "Hinglish" | "English";

export type BookCategory =
  | "Theory & Concept Building"
  | "JEE Main Level Practice"
  | "JEE Advanced Level Problem Solving"
  | "Faculty Handwritten Notes & Crush Books"
  | "Quick Revision & Formula Handbook"
  | "PYQ Compendium";

export interface FacultyResource {
  id: string;
  name: string;
  shortTitle: string;
  initials: string;
  avatarGradient: string;
  subject: ResourceSubject;
  subBranch?: "Physical" | "Organic" | "Inorganic" | "All Chemistry";
  qualification: string;
  experienceYears: string;
  platforms: string[];
  language: LanguageMedium;
  targetLevel: TargetLevel;
  teachingStyle: string;
  bestFor: string;
  specialization: string;
  achievements: string;
  signatureSeries: string;
  demoVideoUrl: string;
  authoredBookIds?: string[];
}

export interface BookResource {
  id: string;
  title: string;
  author: string;
  facultyId?: string;
  publisher: string;
  subject: ResourceSubject;
  subBranch?: "Physical" | "Organic" | "Inorganic" | "Calculus" | "Algebra" | "Coordinate" | "All";
  category: BookCategory;
  targetLevel: TargetLevel;
  bestFor: string;
  detailedExplanation: string;
  howToUse: string;
  mustDoSections: string;
}

export const FACULTY_DATABASE: FacultyResource[] = [
  // ================= PHYSICS =================
  {
    id: "ashish-arora",
    name: "Ashish Arora Sir",
    shortTitle: "Founder, Physics Galaxy & Author",
    initials: "AA",
    avatarGradient: "from-sky-500 to-blue-700",
    subject: "Physics",
    qualification: "B.Tech, Senior Physics Educator & Author (Physics Galaxy Series)",
    experienceYears: "25+ Years",
    platforms: ["Physics Galaxy (YouTube)", "Allen Digital"],
    language: "English",
    targetLevel: "Advanced & Olympiad",
    teachingStyle:
      "Crisp, zero-fluff visual derivations paired with structured NCERT checklists, Onion Physics, and Brain Teaser illustrations.",
    bestFor: "Self-motivated aspirants aiming for Top-500 JEE Advanced ranks & Physics Olympiads (NSEP/INPhO).",
    specialization: "Mechanics, Electrodynamics, Optics & Olympiad Problem Solving",
    achievements:
      "Mentored multiple AIR-1 and Top-10 rankers in JEE Advanced & IPhO; authored the 5-volume Physics Galaxy book series.",
    signatureSeries: "Physics Galaxy Concept Videos & NCERT Short Notes Checklist",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Ashish+Arora+Physics+Galaxy+JEE+Advanced+lecture",
    authoredBookIds: ["physics-galaxy-series", "physics-galaxy-checklist"],
  },
  {
    id: "saleem-ahmed",
    name: "Saleem Ahmed Sir",
    shortTitle: "Senior Kota Physics Educator & Author of SKC",
    initials: "SA",
    avatarGradient: "from-sky-600 to-cyan-700",
    subject: "Physics",
    qualification: "B.Tech, NIT Trichy",
    experienceYears: "13+ Years",
    platforms: ["Physics Wallah (PW)", "Ex-Allen Kota"],
    language: "Hinglish",
    targetLevel: "JEE Main + Advanced",
    teachingStyle:
      "Kota classroom-style problem decomposition with signature 'Saleemian' shortcuts for tricky constraints, KCL/nodal analysis, and rotational symmetry.",
    bestFor: "Droppers and Class 12 students looking to boost problem-solving speed and eliminate silly sign errors.",
    specialization: "Current Electricity, Mechanics, Ray Optics & Kota Sheet Problem Solving",
    achievements:
      "Author of the popular SKC (Saleemian Ka Concept) Physics Crush book; over a decade of Kota & online mentorship with Top-100 AIRs.",
    signatureSeries: "Prayas Dropper Physics & SKC Physics Crush Sessions",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Saleem+Ahmed+Sir+Physics+Wallah+JEE",
    authoredBookIds: ["skc-physics-crush"],
  },
  {
    id: "amit-bijarnia",
    name: "Amit Bijarnia Sir (ABJ Sir)",
    shortTitle: "Co-Founder, Competishun",
    initials: "ABJ",
    avatarGradient: "from-indigo-500 to-sky-600",
    subject: "Physics",
    qualification: "B.Tech, IIT Delhi",
    experienceYears: "16+ Years",
    platforms: ["Competishun (App & Mohit Tyagi YouTube)"],
    language: "Hinglish",
    targetLevel: "JEE Main + Advanced",
    teachingStyle:
      "Calm, methodical blackboard-style teaching that builds every concept from Class 10 fundamentals up to multi-concept JEE Advanced problems.",
    bestFor: "Students who want complete, uninterrupted full-syllabus theory from zero to JEE Advanced without theatrics.",
    specialization: "Complete Class 11 & 12 JEE Main + Advanced Theory & Graded Illustrations",
    achievements:
      "Widely regarded for delivering one of the most structured full-length JEE Physics video libraries on YouTube; mentored hundreds of IITians.",
    signatureSeries: "Full-Length JEE Physics Playlist (Mohit Tyagi Channel)",
    demoVideoUrl: "https://www.youtube.com/results?search_query=ABJ+Sir+Physics+Competishun+lecture",
  },
  {
    id: "nitin-sachan",
    name: "Nitin Sachan Sir",
    shortTitle: "Senior JEE Advanced Physics Mentor",
    initials: "NS",
    avatarGradient: "from-cyan-500 to-teal-700",
    subject: "Physics",
    qualification: "B.Tech, IIT Madras",
    experienceYears: "14+ Years",
    platforms: ["INSPIRE", "Unacademy", "Independent Online Batches"],
    language: "English",
    targetLevel: "Advanced & Olympiad",
    teachingStyle:
      "Calculus-first, rigorous mathematical modeling of physical systems using Irodov, Krotov, and Pathfinder-level problems.",
    bestFor: "Strong problem solvers targeting Top-200 AIR in JEE Advanced who already grasp basic formulas.",
    specialization: "Advanced Mechanics, Rotational Dynamics, Electromagnetism & Pathfinder Problems",
    achievements:
      "Celebrated across top JEE Advanced cohorts for demystifying non-routine Olympiad and Pathfinder mechanics problems.",
    signatureSeries: "Pathfinder & Irodov Selected Problems Series",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Nitin+Sachan+Sir+JEE+Advanced+Physics",
  },
  {
    id: "rajwant-singh",
    name: "Rajwant Singh Sir",
    shortTitle: "Senior Physics Faculty, Physics Wallah",
    initials: "RJ",
    avatarGradient: "from-blue-500 to-indigo-700",
    subject: "Physics",
    qualification: "B.Tech, IIT (ISM) Dhanbad",
    experienceYears: "11+ Years",
    platforms: ["Physics Wallah (PW)"],
    language: "Hinglish",
    targetLevel: "JEE Main + Advanced",
    teachingStyle:
      "High-energy, relatable storytelling with step-by-step Free Body Diagram (FBD) visualization and heavy class illustration practice.",
    bestFor: "Students who struggle with physics intuition and need engaging explanations plus extensive PYQ drilling.",
    specialization: "Mechanics, Electrodynamics & JEE Main/Advanced PYQ Mastery",
    achievements:
      "Taught millions of online learners across Lakshya & Prayas batches with consistently high JEE Main percentile outcomes.",
    signatureSeries: "PW Lakshya & Prayas Physics Batches / Manzil One-Shots",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Rajwant+Sir+Physics+Wallah+JEE+lecture",
  },
  {
    id: "vinay-uppal",
    name: "Vinay Uppal Sir",
    shortTitle: "Independent JEE Physics Educator",
    initials: "VU",
    avatarGradient: "from-violet-500 to-indigo-700",
    subject: "Physics",
    qualification: "B.Tech, IIT Bombay",
    experienceYears: "12+ Years",
    platforms: ["Vinay Uppal (YouTube & Independent Courses)"],
    language: "English",
    targetLevel: "Advanced & Olympiad",
    teachingStyle:
      "Ultra-concise, intuition-driven lectures focusing on minimum memorization and maximum first-principles thinking.",
    bestFor: "Students seeking compact, high-density JEE Advanced revision and crash courses without bloated lecture hours.",
    specialization: "Electromagnetism, Mechanics & First-Principles JEE Advanced Crash Courses",
    achievements:
      "Renowned for high-efficiency JEE Advanced crash courses and visual problem-solving playlists on YouTube.",
    signatureSeries: "JEE Advanced Physics Rapid Concept & Problem Playlists",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Vinay+Uppal+JEE+Advanced+Physics",
  },
  {
    id: "alakh-pandey",
    name: "Alakh Pandey Sir",
    shortTitle: "Founder, Physics Wallah (PW)",
    initials: "AP",
    avatarGradient: "from-sky-500 to-indigo-600",
    subject: "Physics",
    qualification: "HBTI Kanpur, Founder & Physics Educator",
    experienceYears: "10+ Years",
    platforms: ["Physics Wallah (YouTube & App)"],
    language: "Hinglish",
    targetLevel: "Foundation & Mains",
    teachingStyle:
      "Ground-up whiteboard derivations designed to remove fear of Physics for absolute beginners and self-study students.",
    bestFor: "Class 11 beginners and students rebuilding core board + JEE Main concepts from scratch.",
    specialization: "Electrostatics, Current Electricity, Optics & Foundational Mechanics",
    achievements:
      "Democratized affordable online JEE & NEET coaching across India with landmark free whiteboard lecture playlists.",
    signatureSeries: "Old Whiteboard Complete Class 11 & 12 Physics Playlists",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Alakh+Pandey+Physics+Wallah+Electrostatics+JEE",
  },

  // ================= CHEMISTRY =================
  {
    id: "alok-kumar",
    name: "Alok Kumar Sir (ALK Sir)",
    shortTitle: "Co-Founder, Competishun",
    initials: "ALK",
    avatarGradient: "from-emerald-500 to-teal-700",
    subject: "Chemistry",
    subBranch: "Physical",
    qualification: "B.Tech, IIT Delhi",
    experienceYears: "16+ Years",
    platforms: ["Competishun (App & Mohit Tyagi YouTube)"],
    language: "Hinglish",
    targetLevel: "JEE Main + Advanced",
    teachingStyle:
      "Exhaustive, crystal-clear coverage of Physical & Inorganic Chemistry with logical reasoning behind every exception and salt-analysis reaction.",
    bestFor: "Aspirants who want rock-solid Physical numericals and complete JEE Advanced Inorganic coverage.",
    specialization: "Physical Chemistry (Thermodynamics, Electrochemistry, Equilibrium) & Inorganic Chemistry",
    achievements:
      "Delivered one of India's most comprehensive free JEE Physical & Inorganic Chemistry curricula; mentored hundreds of Top-500 rankers.",
    signatureSeries: "Complete Physical & Inorganic Chemistry Playlist (Mohit Tyagi Channel)",
    demoVideoUrl: "https://www.youtube.com/results?search_query=ALK+Sir+Chemistry+Competishun+lecture",
  },
  {
    id: "neeraj-saini",
    name: "Neeraj Saini Sir (NS Sir)",
    shortTitle: "Co-Founder, Competishun (Organic)",
    initials: "NS",
    avatarGradient: "from-teal-500 to-emerald-700",
    subject: "Chemistry",
    subBranch: "Organic",
    qualification: "M.Sc. Chemistry, Senior Kota Organic Educator",
    experienceYears: "17+ Years",
    platforms: ["Competishun (App & Mohit Tyagi YouTube)", "Ex-Resonance Kota"],
    language: "Hinglish",
    targetLevel: "JEE Main + Advanced",
    teachingStyle:
      "Mechanism-first Organic Chemistry: teaches GOC, stereochemistry, and reaction intermediates so students never have to mug up reactions.",
    bestFor: "Students aiming to solve multi-step JEE Advanced organic synthesis roadmaps confidently.",
    specialization: "General Organic Chemistry (GOC), Stereochemistry, Reaction Mechanisms & Biomolecules",
    achievements:
      "Veteran Kota organic chemistry HOD who has mentored multiple Top-50 JEE Advanced rankers.",
    signatureSeries: "Complete Organic Chemistry Mechanism Series",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Neeraj+Saini+Sir+Organic+Chemistry+Competishun",
  },
  {
    id: "rohit-agarwal",
    name: "Rohit Agarwal Sir (RA Sir)",
    shortTitle: "Senior Organic Educator & Author of Organic EaJEE",
    initials: "RA",
    avatarGradient: "from-amber-500 to-orange-700",
    subject: "Chemistry",
    subBranch: "Organic",
    qualification: "B.Tech, Senior Kota Organic Mentor",
    experienceYears: "14+ Years",
    platforms: ["Physics Wallah (PW)", "Ex-Allen / Resonance Kota"],
    language: "Hinglish",
    targetLevel: "JEE Main + Advanced",
    teachingStyle:
      "Deep mechanistic clarity combined with 'Baba's Gyan' summary tables, handwritten EaJEE mindmaps, and intense multi-reagent conversion drills.",
    bestFor: "Students who want structured homework sheets and deep JEE Advanced reagent practice.",
    specialization: "Organic Reaction Mechanisms, Named Reactions & Multi-Step Conversions",
    achievements:
      "Author of PW's bestselling Organic Chemistry EaJEE Handwritten Notes book; transformed Organic Chemistry for lakhs of online aspirants.",
    signatureSeries: "Prayas & Lakshya Organic Chemistry Masterclasses",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Rohit+Agarwal+Sir+Organic+Chemistry+PW",
    authoredBookIds: ["eajee-organic-ra"],
  },
  {
    id: "faisal-razaq",
    name: "Faisal Razaq Sir",
    shortTitle: "Senior Physical Chemistry Educator & Author",
    initials: "FR",
    avatarGradient: "from-emerald-600 to-teal-800",
    subject: "Chemistry",
    subBranch: "Physical",
    qualification: "M.Sc. Chemistry, Senior Kota Physical Chemistry Educator",
    experienceYears: "14+ Years",
    platforms: ["Physics Wallah (PW)", "Ex-Motion / Resonance Kota"],
    language: "Hinglish",
    targetLevel: "JEE Main + Advanced",
    teachingStyle:
      "Concept-to-calculation clarity with visual graph tricks for Electrochemistry, Ionic Equilibrium, and Chemical Kinetics.",
    bestFor: "Overcoming calculation fear in Physical Chemistry and mastering conceptual NCERT/Advanced graphs.",
    specialization: "Electrochemistry, Thermodynamics, Ionic Equilibrium & Chemical Kinetics",
    achievements:
      "Author of Physical Chemistry EaJEE Handwritten Notes; widely praised for simplifying tough Physical Chemistry derivations.",
    signatureSeries: "Prayas & Lakshya Physical Chemistry Batches",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Faisal+Razaq+Sir+Physical+Chemistry+PW",
    authoredBookIds: ["eajee-physical-faisal"],
  },
  {
    id: "sakshi-vora",
    name: "Sakshi Vora Ma'am",
    shortTitle: "Co-Founder, Vora Classes",
    initials: "SV",
    avatarGradient: "from-rose-500 to-amber-600",
    subject: "Chemistry",
    subBranch: "All Chemistry",
    qualification: "B.Tech, IIT Roorkee",
    experienceYears: "10+ Years",
    platforms: ["Vora Classes (YouTube & App)", "Ex-Unacademy"],
    language: "Hinglish",
    targetLevel: "Foundation & Mains",
    teachingStyle:
      "Energetic, NCERT line-by-line decoding with memorable mnemonics, color-coded reaction maps, and high-yield JEE Main one-shots.",
    bestFor: "Rapid revision, Inorganic NCERT mastery, and scoring 85+ in JEE Main Chemistry.",
    specialization: "NCERT Inorganic Chemistry, Physical Chemistry & JEE Main BounceBack Revision",
    achievements:
      "Creator of the hugely popular BounceBack & Buland Chemistry series followed by lakhs of JEE Main & Advanced students.",
    signatureSeries: "BounceBack Chemistry & NCERT Line-by-Line Series",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Sakshi+Vora+Chemistry+JEE+lecture",
  },
  {
    id: "pankaj-sijairya",
    name: "Pankaj Sijairya Sir",
    shortTitle: "Senior Chemistry Educator",
    initials: "PS",
    avatarGradient: "from-emerald-600 to-cyan-700",
    subject: "Chemistry",
    subBranch: "Organic",
    qualification: "B.Tech, Senior Chemistry Mentor",
    experienceYears: "13+ Years",
    platforms: ["Physics Wallah (PW)", "Pankaj Sir Chemistry (YouTube)"],
    language: "Hinglish",
    targetLevel: "Foundation & Mains",
    teachingStyle:
      "Ultra-structured handwritten flowcharts, crisp reaction summaries, and rapid numerical shortcuts tailored to NTA trends.",
    bestFor: "Quick conceptual clarity, concise short notes, and high accuracy in JEE Main Chemistry.",
    specialization: "Organic Named Reactions, Physical Chemistry Numericals & Crash Courses",
    achievements:
      "Built one of India's largest dedicated Chemistry YouTube channels with millions of views on crash-course playlists.",
    signatureSeries: "Pankaj Sir Chemistry Crash Course & Named Reaction Flowcharts",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Pankaj+Sir+Chemistry+JEE+lecture",
  },
  {
    id: "amitabh-sharma",
    name: "Amitabh Sharma Sir (ATS Sir)",
    shortTitle: "Senior Inorganic Chemistry Mentor",
    initials: "ATS",
    avatarGradient: "from-teal-600 to-blue-700",
    subject: "Chemistry",
    subBranch: "Inorganic",
    qualification: "B.Tech, IIT Kharagpur",
    experienceYears: "18+ Years",
    platforms: ["Physics Wallah (PW)", "Ex-Allen Kota HOD"],
    language: "Hinglish",
    targetLevel: "JEE Main + Advanced",
    teachingStyle:
      "Logical periodic-trend derivations, VSEPR/MOT orbital diagrams, and structured Salt Analysis flowcharts.",
    bestFor: "Mastering Chemical Bonding, Coordination Compounds, and Block Chemistry without blind rote learning.",
    specialization: "Chemical Bonding, Coordination Chemistry, p/d/f-Block & Qualitative Salt Analysis",
    achievements:
      "Former Kota Inorganic HOD who has mentored multiple Top-10 and Top-100 JEE Advanced rankers.",
    signatureSeries: "Chemical Bonding & Coordination Compounds Deep-Dive",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Amitabh+Sharma+Sir+ATS+Inorganic+Chemistry",
  },
  {
    id: "ms-chouhan",
    name: "M.S. Chouhan Sir",
    shortTitle: "Director Vibrant Academy & Author",
    initials: "MSC",
    avatarGradient: "from-orange-500 to-rose-700",
    subject: "Chemistry",
    subBranch: "Organic",
    qualification: "Senior Kota Organic Chemistry Author & Educator",
    experienceYears: "22+ Years",
    platforms: ["Vibrant Academy Kota", "YouTube / Online Mentorship"],
    language: "Hinglish",
    targetLevel: "Advanced & Olympiad",
    teachingStyle:
      "Precision stereochemistry and multi-step reagent problem design focused on JEE Advanced tricky isomers and mechanisms.",
    bestFor: "High-level Organic Chemistry problem practice once basic NCERT & class notes are complete.",
    specialization: "JEE Advanced Organic Chemistry Problem Solving & Stereochemistry",
    achievements:
      "Author of India's most widely solved JEE Advanced Organic Chemistry problem book (Balaji Publications).",
    signatureSeries: "Advanced Problems in Organic Chemistry Video Solutions",
    demoVideoUrl: "https://www.youtube.com/results?search_query=MS+Chouhan+Sir+Organic+Chemistry+JEE",
    authoredBookIds: ["ms-chouhan-organic"],
  },
  {
    id: "narendra-awasthi",
    name: "Narendra Awasthi Sir (NA Sir)",
    shortTitle: "Director Vibrant Academy & Author",
    initials: "NA",
    avatarGradient: "from-teal-500 to-cyan-700",
    subject: "Chemistry",
    subBranch: "Physical",
    qualification: "Senior Kota Physical Chemistry Author & Educator",
    experienceYears: "22+ Years",
    platforms: ["Vibrant Academy Kota", "Online Mentorship"],
    language: "Hinglish",
    targetLevel: "JEE Main + Advanced",
    teachingStyle:
      "Graded numerical problem escalation from single-formula JEE Main drills to multi-concept JEE Advanced thermodynamics & electrochemistry.",
    bestFor: "Building 100% numerical accuracy across all Physical Chemistry chapters.",
    specialization: "Physical Chemistry Graded Numericals & Stoichiometry",
    achievements:
      "Author of 'Problems in Physical Chemistry' (Balaji), considered the gold standard for JEE Main & Advanced Physical practice.",
    signatureSeries: "Narendra Awasthi Physical Chemistry Graded Drills",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Narendra+Awasthi+Sir+Physical+Chemistry",
    authoredBookIds: ["narendra-awasthi-physical"],
  },

  // ================= MATHEMATICS =================
  {
    id: "mohit-tyagi",
    name: "Mohit Tyagi Sir",
    shortTitle: "Founder, Competishun",
    initials: "MT",
    avatarGradient: "from-purple-500 to-indigo-700",
    subject: "Mathematics",
    qualification: "B.Tech, IIT Delhi",
    experienceYears: "20+ Years",
    platforms: ["Competishun (App & YouTube)"],
    language: "Hinglish",
    targetLevel: "JEE Main + Advanced",
    teachingStyle:
      "Pure, rigorous, no-nonsense mathematical theory covering every edge case, domain restriction, and JEE Advanced proof.",
    bestFor: "Serious aspirants who want complete, classroom-grade Calculus, Algebra & Coordinate Geometry from scratch.",
    specialization: "Differential & Integral Calculus, Functions, Coordinate Geometry & Algebra",
    achievements:
      "Pioneer of free, full-syllabus JEE Advanced mathematics education on YouTube; mentored multiple Top-50 and Top-100 AIRs.",
    signatureSeries: "Complete JEE Mathematics Playlist (Mohit Tyagi Channel)",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Mohit+Tyagi+Sir+Calculus+JEE+Advanced",
  },
  {
    id: "nishant-vora",
    name: "Nishant Vora Sir (NV Sir)",
    shortTitle: "Co-Founder, Vora Classes",
    initials: "NV",
    avatarGradient: "from-violet-500 to-fuchsia-700",
    subject: "Mathematics",
    qualification: "B.Tech, IIT Patna",
    experienceYears: "10+ Years",
    platforms: ["Vora Classes (YouTube & App)", "Ex-Unacademy"],
    language: "Hinglish",
    targetLevel: "JEE Main + Advanced",
    teachingStyle:
      "Dynamic, intuition-heavy problem solving featuring graphical transformations, option-elimination tricks, and 'NV Style' shortcuts.",
    bestFor: "Turning lengthy NTA JEE Main algebra & calculus problems into fast 90-second solutions.",
    specialization: "Calculus, Vectors & 3D Geometry, Matrices & JEE Main Speed Strategies",
    achievements:
      "Mentored thousands of 99.5+ percentile scorers in JEE Main Mathematics through his BounceBack & JEE Brief series.",
    signatureSeries: "BounceBack Mathematics & JEE Brief One-Shots",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Nishant+Vora+Sir+JEE+Mathematics+lecture",
  },
  {
    id: "tarun-khandelwal",
    name: "Tarun Khandelwal Sir (TK Sir)",
    shortTitle: "Senior Mathematics Educator & Author",
    initials: "TK",
    avatarGradient: "from-blue-600 to-violet-700",
    subject: "Mathematics",
    qualification: "B.Tech, IIT Delhi",
    experienceYears: "13+ Years",
    platforms: ["Physics Wallah (PW)", "Ex-Resonance / Allen Kota"],
    language: "Hinglish",
    targetLevel: "JEE Main + Advanced",
    teachingStyle:
      "Crystal-clear visual explanations with calm pacing, smart pattern recognition, and curated 'TK Don't Miss' practice problems.",
    bestFor: "Students who want approachable, logical explanations that bridge NCERT basics to JEE Advanced smoothly.",
    specialization: "Coordinate Geometry, Differential Calculus & Algebra",
    achievements:
      "Author of Mathematics EaJEE Handwritten Notes; IIT Delhi graduate widely admired for making tough calculus & conics intuitive.",
    signatureSeries: "Arjuna & Lakshya Mathematics Full-Year Batches",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Tarun+Khandelwal+Sir+Maths+PW+lecture",
    authoredBookIds: ["eajee-maths-tk"],
  },
  {
    id: "sachin-jakhar",
    name: "Sachin Jakhar Sir",
    shortTitle: "Senior Mathematics Faculty & Author of Maths Made EJEE",
    initials: "SJ",
    avatarGradient: "from-sky-600 to-indigo-700",
    subject: "Mathematics",
    qualification: "B.Tech, NIT Kurukshetra",
    experienceYears: "10+ Years",
    platforms: ["Physics Wallah (PW)"],
    language: "Hinglish",
    targetLevel: "JEE Main + Advanced",
    teachingStyle:
      "Exam-temperament focused teaching emphasizing question selection, calculation accuracy, and latest NTA shift pattern analysis.",
    bestFor: "Mastering high-weightage JEE Main topics (Matrices, Determinants, Vectors & 3D, Differential Equations).",
    specialization: "Matrices & Determinants, Vectors & 3D Geometry, Differential Calculus",
    achievements:
      "Author of 'Maths Made EJEE' handwritten formula & concept book; mentored lakhs of JEE aspirants across Arjuna, Lakshya & Manzil.",
    signatureSeries: "Manzil Maths One-Shots & Lakshya JEE Batches",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Sachin+Jakhar+Sir+Maths+PW+JEE",
    authoredBookIds: ["maths-made-ejee-sachin"],
  },
  {
    id: "ashish-agarwal",
    name: "Ashish Agarwal Sir",
    shortTitle: "Senior Mathematics HOD & Author",
    initials: "AA",
    avatarGradient: "from-fuchsia-600 to-purple-800",
    subject: "Mathematics",
    qualification: "B.Tech, IIT Kanpur",
    experienceYears: "22+ Years",
    platforms: ["Physics Wallah (PW)", "Ex-Allen Kota Senior Faculty"],
    language: "Hinglish",
    targetLevel: "Advanced & Olympiad",
    teachingStyle:
      "Methodical, high-discipline Kota coaching pedagogy packed with 'Brain Teaser' illustrations and multi-concept JEE Advanced problems.",
    bestFor: "Disciplined students aiming for 80+ in JEE Main Maths and top ranks in JEE Advanced.",
    specialization: "Calculus, Algebra, Vectors & 3D Geometry (JEE Advanced)",
    achievements:
      "IIT Kanpur alumnus with 22+ years of Kota teaching experience; mentored multiple Top-10 and Top-100 JEE Advanced rankers.",
    signatureSeries: "Prayas & Lakshya JEE Advanced Maths Masterclasses",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Ashish+Agarwal+Sir+Physics+Wallah+Maths",
  },
  {
    id: "gavesh-bhardwaj",
    name: "Gavesh Bhardwaj Sir (GB Sir)",
    shortTitle: "Veteran Kota Mathematics Educator",
    initials: "GB",
    avatarGradient: "from-indigo-600 to-blue-800",
    subject: "Mathematics",
    qualification: "B.Tech, Senior Kota Mathematics Mentor",
    experienceYears: "20+ Years",
    platforms: ["Motion Kota", "Apni Kaksha", "Etoos India"],
    language: "Hinglish",
    targetLevel: "JEE Main + Advanced",
    teachingStyle:
      "Deep conceptual clarity mixed with memorable Kota analogies, step-by-step manipulation habits, and graded problem sets.",
    bestFor: "Building confidence in tough chapters like Integral Calculus, Conic Sections, and Permutation & Combination.",
    specialization: "Integral Calculus, Conic Sections, Combinatorics & Probability",
    achievements:
      "Two decades of Kota classroom & online leadership with numerous Top-50 JEE Advanced rankers.",
    signatureSeries: "Kota Complete Mathematics Lecture Series",
    demoVideoUrl: "https://www.youtube.com/results?search_query=GB+Sir+Mathematics+JEE+lecture",
  },
  {
    id: "vikas-gupta",
    name: "Vikas Gupta Sir (VG Sir)",
    shortTitle: "Director Vibrant Academy & Author of Black Book",
    initials: "VG",
    avatarGradient: "from-slate-600 to-purple-800",
    subject: "Mathematics",
    qualification: "B.Tech, IIT Guwahati",
    experienceYears: "22+ Years",
    platforms: ["Vibrant Academy Kota", "Apni Kaksha / Online"],
    language: "Hinglish",
    targetLevel: "Advanced & Olympiad",
    teachingStyle:
      "Ultra-compact, non-routine JEE Advanced problem crafting that tests deep synthesis across multiple chapters.",
    bestFor: "Top-500 JEE Advanced aspirants looking for high-yield, zero-repetition problem sets.",
    specialization: "Advanced Problems in Mathematics (Black Book, Yellow Book & Pink Book)",
    achievements:
      "Co-author of the iconic 'Black Book' (Advanced Problems in Mathematics), Yellow Book (Algebra), and Pink Book (Coordinate Geometry).",
    signatureSeries: "Black Book Selected JEE Advanced Discussions",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Vikas+Gupta+Sir+Black+Book+Mathematics+JEE",
    authoredBookIds: ["vg-black-book", "vg-yellow-pink-books"],
  },
  {
    id: "sameer-bansal",
    name: "Sameer Bansal Sir",
    shortTitle: "Director Bansal Classes Kota & Author",
    initials: "SB",
    avatarGradient: "from-indigo-500 to-cyan-700",
    subject: "Mathematics",
    qualification: "Senior Kota Calculus Educator & Author",
    experienceYears: "20+ Years",
    platforms: ["Bansal Classes Kota", "Unacademy / Online"],
    language: "Hinglish",
    targetLevel: "Advanced & Olympiad",
    teachingStyle:
      "Deep functional-equation, definite-integral, and differential-equation problem design tailored to JEE Advanced.",
    bestFor: "Mastering JEE Advanced Calculus (Limits, Continuity, Differentiability, Definite Integration & Area).",
    specialization: "JEE Advanced Differential & Integral Calculus",
    achievements:
      "Author of 'Problems in Calculus of One Variable' (GRB), one of India's top calculus problem books for JEE Advanced.",
    signatureSeries: "JEE Advanced Calculus Masterclasses",
    demoVideoUrl: "https://www.youtube.com/results?search_query=Sameer+Bansal+Sir+Calculus+JEE+Advanced",
    authoredBookIds: ["sameer-bansal-calculus"],
  },
];

export const BOOKS_DATABASE: BookResource[] = [
  // ================= PHYSICS BOOKS =================
  {
    id: "skc-physics-crush",
    title: "SKC — Physics Crush (Class 11 & 12 Handwritten Concept & Shortcut Book)",
    author: "Saleem Ahmed Sir (PW)",
    facultyId: "saleem-ahmed",
    publisher: "Physics Wallah Publications",
    subject: "Physics",
    subBranch: "All",
    category: "Faculty Handwritten Notes & Crush Books",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Rapid chapter revision, Saleemian shortcuts, constraint tricks & error-free formula recall",
    detailedExplanation:
      "Distills Saleem Ahmed Sir's Kota classroom notes into visual diagrams, KCL/nodal circuit tricks, constraint-motion shortcuts, and annotated exam traps.",
    howToUse:
      "Keep open beside you while solving PYQs; revise the highlighted 'Saleemian Tricks' boxes before every mock test.",
    mustDoSections: "Constraint Motion Diagrams, Circuit Symmetry Boxes & Rotational Rolling Shortcuts",
  },
  {
    id: "hc-verma",
    title: "Concepts of Physics (Vol. 1 & Vol. 2)",
    author: "Dr. H.C. Verma",
    publisher: "Bharati Bhawan",
    subject: "Physics",
    subBranch: "All",
    category: "Theory & Concept Building",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Crystal-clear conceptual foundation & removing rote formula habits",
    detailedExplanation:
      "India's gold-standard JEE Physics text. Builds physical intuition through lucid explanations and carefully sequenced conceptual questions.",
    howToUse:
      "Read every chapter's theory, solve Worked Out Examples, and never skip Objective I & Objective II (they expose subtle conceptual traps).",
    mustDoSections: "Objective I, Objective II & the last 20–25 Exercises of every chapter",
  },
  {
    id: "physics-galaxy-series",
    title: "Physics Galaxy Volume 1–4 (Mechanics, Thermodynamics, Electrostatics, Optics & Modern)",
    author: "Ashish Arora Sir",
    facultyId: "ashish-arora",
    publisher: "G.K. Publications",
    subject: "Physics",
    subBranch: "All",
    category: "Theory & Concept Building",
    targetLevel: "Advanced & Olympiad",
    bestFor: "Self-study aspirants targeting Top-500 JEE Advanced & Physics Olympiads",
    detailedExplanation:
      "Comprehensive theory paired with In-Depth Solved Examples, Discussion Questions, and Practice Exercises graded up to IPhO level.",
    howToUse:
      "Use alongside Physics Galaxy concept videos; attempt all Solved Examples without looking at solutions first.",
    mustDoSections: "In-Depth Solved Examples & Practice Exercise Section B (Multiple Correct)",
  },
  {
    id: "physics-galaxy-checklist",
    title: "Physics Galaxy — Revision Checklist & NCERT Short Notes",
    author: "Ashish Arora Sir",
    facultyId: "ashish-arora",
    publisher: "G.K. Publications",
    subject: "Physics",
    subBranch: "All",
    category: "Quick Revision & Formula Handbook",
    targetLevel: "JEE Main + Advanced",
    bestFor: "30-minute full-chapter revision & JEE Main assertion-reason NCERT coverage",
    detailedExplanation:
      "Maps every formula, limiting case, and NCERT experimental nuance onto structured one-page mindmaps.",
    howToUse:
      "Use in the final 45 days before JEE Main & Advanced to audit whether any sub-topic or limiting case is missing from your memory.",
    mustDoSections: "NCERT Experimental Nuances & Limiting Case Summary Tables",
  },
  {
    id: "dc-pandey-series",
    title: "Understanding Physics for JEE Main & Advanced (5-Book Series)",
    author: "D.C. Pandey",
    publisher: "Arihant Publications",
    subject: "Physics",
    subBranch: "All",
    category: "JEE Main Level Practice",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Structured self-study practice with graded Level 1 & Level 2 exercises",
    detailedExplanation:
      "Covers Mechanics (Part 1 & 2), Waves & Thermodynamics, Electricity & Magnetism, and Optics & Modern Physics with step-by-step solved examples.",
    howToUse:
      "Solve Introductory Exercises while watching lectures, then complete Level 1 (JEE Main) and selected Level 2 (JEE Advanced) problems.",
    mustDoSections: "Introductory Exercises, Level 1 Single Choice & Numerical Value Drills",
  },
  {
    id: "cengage-physics-bm-sharma",
    title: "Cengage Physics for JEE Advanced (6-Book Series)",
    author: "B.M. Sharma",
    publisher: "Cengage Learning India",
    subject: "Physics",
    subBranch: "All",
    category: "JEE Main Level Practice",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Huge bank of solved illustrations & DPP-style exercises for self-learners",
    detailedExplanation:
      "Contains hundreds of solved illustrations per chapter covering every possible variation asked in JEE Main and JEE Advanced.",
    howToUse:
      "If you don't have coaching sheets, treat Cengage Concept Application Exercises + Single Correct as your primary homework.",
    mustDoSections: "Concept Application Exercises & Multiple-Correct / Matrix-Match Banks",
  },
  {
    id: "ie-irodov",
    title: "Problems in General Physics",
    author: "I.E. Irodov",
    publisher: "Mir / CBS Publishers",
    subject: "Physics",
    subBranch: "All",
    category: "JEE Advanced Level Problem Solving",
    targetLevel: "Advanced & Olympiad",
    bestFor: "Calculus-intensive JEE Advanced Mechanics, Thermodynamics & Electrodynamics",
    detailedExplanation:
      "Classic Russian problem collection that trains mathematical modeling, differential equation setup, and deep physical insight.",
    howToUse:
      "Do NOT solve blindly cover-to-cover—use a curated JEE syllabus filter (Mechanics, Thermodynamics, Electrodynamics, Optics).",
    mustDoSections: "Part 1 (Mechanics), Part 2 (Thermodynamics) & Part 3 (Electrodynamics)",
  },
  {
    id: "pathfinder-physics",
    title: "Pathfinder for Olympiad and JEE (Advanced) Physics",
    author: "Arvind Tiwari & Sachin Singh",
    publisher: "Pearson India",
    subject: "Physics",
    subBranch: "All",
    category: "JEE Advanced Level Problem Solving",
    targetLevel: "Advanced & Olympiad",
    bestFor: "Top-200 AIR JEE Advanced & NSEP / INPhO Olympiad aspirants",
    detailedExplanation:
      "Features non-routine, multi-concept problems that build elite analytical stamina beyond standard coaching material.",
    howToUse:
      "Attempt 'Build Up Your Understanding' only after mastering HC Verma, coaching sheets, and JEE Advanced PYQs.",
    mustDoSections: "Methods of Physics & Build Up Your Understanding (Mechanics & Electromagnetism)",
  },
  {
    id: "sbt-physics",
    title: "Problems in Physics (Vol. 1 & Vol. 2)",
    author: "Shashi Bhushan Tiwari (SBT)",
    publisher: "Balaji Publications",
    subject: "Physics",
    subBranch: "All",
    category: "JEE Advanced Level Problem Solving",
    targetLevel: "Advanced & Olympiad",
    bestFor: "Modern JEE Advanced multi-concept problems with detailed step-by-step solutions",
    detailedExplanation:
      "Bridge between Irodov and modern JEE Advanced paper patterns, organized into Level 1, Level 2, and Level 3.",
    howToUse:
      "Solve Level 1 & Level 2 of high-weightage chapters (Rotation, Electrostatics, Magnetism, Ray Optics) during Class 12 revision.",
    mustDoSections: "Level 2 Subjective & Multi-Concept Problems",
  },
  {
    id: "krotov-physics",
    title: "Aptitude Test Problems in Physics",
    author: "S.S. Krotov",
    publisher: "Mir / CBS Publishers",
    subject: "Physics",
    subBranch: "All",
    category: "JEE Advanced Level Problem Solving",
    targetLevel: "Advanced & Olympiad",
    bestFor: "Olympiad-grade mechanics & electromagnetism intuition",
    detailedExplanation:
      "Compact Russian Olympiad problem book known for elegant conservation-law and symmetry arguments.",
    howToUse:
      "Attempt selected mechanics and electrostatics problems with a study group or mentor after finishing SBT/Irodov.",
    mustDoSections: "Mechanics & Electricity/Magnetism Selected Problems",
  },
  {
    id: "resnick-halliday",
    title: "Fundamentals of Physics (JEE Adapted Edition)",
    author: "Halliday, Resnick & Walker (Adapted by Amit Gupta)",
    publisher: "Wiley India",
    subject: "Physics",
    subBranch: "All",
    category: "Theory & Concept Building",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Deep conceptual reading & real-world physical visualizations",
    detailedExplanation:
      "World-renowned physics textbook adapted for JEE with checkpoint questions and graphical explanations.",
    howToUse:
      "Use selectively as a reference book whenever a topic in Rotations, Waves, or Electromagnetism feels abstract.",
    mustDoSections: "Checkpoints & Sample Problems",
  },
  {
    id: "disha-47-years-physics",
    title: "47 Years Chapter-wise Topic-wise JEE Advanced + Main Physics PYQs",
    author: "Disha Experts / Arihant",
    publisher: "Disha / Arihant",
    subject: "Physics",
    subBranch: "All",
    category: "PYQ Compendium",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Mandatory chapter-end exam calibration alongside Vajra PYQ Hub",
    detailedExplanation:
      "Compiles every JEE Main (2002–2025) and JEE Advanced / IIT-JEE (1978–2025) question sorted by topic.",
    howToUse:
      "Solve the last 5 years of JEE Main + all JEE Advanced PYQs immediately after completing each chapter.",
    mustDoSections: "2019–2025 NTA JEE Main Shifts & Subjective IIT-JEE Classics",
  },

  // ================= CHEMISTRY BOOKS =================
  {
    id: "ncert-chemistry",
    title: "NCERT Chemistry Class 11 & Class 12 (Part 1 & Part 2)",
    author: "NCERT",
    publisher: "NCERT",
    subject: "Chemistry",
    subBranch: "All",
    category: "Theory & Concept Building",
    targetLevel: "Foundation & Mains",
    bestFor: "Non-negotiable bible for Inorganic, Biomolecules & JEE Main Assertion-Reason",
    detailedExplanation:
      "Over 85% of JEE Main Inorganic, Environmental, and Biomolecules questions come directly from NCERT lines, tables, and graphs.",
    howToUse:
      "Highlight every color change, bond-angle exception, catalyst temperature/pressure, and solve all In-Text & Back Exercises.",
    mustDoSections: "d & f-Block Tables, Coordination Isomerism, Biomolecules & In-Text Questions",
  },
  {
    id: "eajee-organic-ra",
    title: "Organic Chemistry EaJEE — Handwritten Class Notes & Reaction Maps",
    author: "Rohit Agarwal Sir (RA Sir)",
    facultyId: "rohit-agarwal",
    publisher: "Physics Wallah Publications",
    subject: "Chemistry",
    subBranch: "Organic",
    category: "Faculty Handwritten Notes & Crush Books",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Structured mechanism flowcharts, 'Baba's Gyan' boxes & reagent roadmaps",
    detailedExplanation:
      "Captures Rohit Agarwal Sir's complete Organic Chemistry classroom notes with color-coded intermediates, stereochemistry rules, and conversion maps.",
    howToUse:
      "Use as your primary revision notebook for GOC, Hydrocarbons, Carbonyls, and Amines before attempting M.S. Chouhan.",
    mustDoSections: "Baba's Gyan Exception Boxes & Multi-Reagent Conversion Flowcharts",
  },
  {
    id: "eajee-physical-faisal",
    title: "Physical Chemistry EaJEE — Handwritten Notes & Formula Visuals",
    author: "Faisal Razaq Sir",
    facultyId: "faisal-razaq",
    publisher: "Physics Wallah Publications",
    subject: "Chemistry",
    subBranch: "Physical",
    category: "Faculty Handwritten Notes & Crush Books",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Crisp derivations, graph transformations & fast numerical problem templates",
    detailedExplanation:
      "Organizes all Class 11 & 12 Physical Chemistry chapters with step-by-step solved numerical archetypes and graph summaries.",
    howToUse:
      "Revise formulas and graph slopes from EaJEE before solving Narendra Awasthi Level 1 & 2.",
    mustDoSections: "Electrochemistry Nernst Cases, Ionic Equilibrium pH Map & Kinetics Graphs",
  },
  {
    id: "narendra-awasthi-physical",
    title: "Problems in Physical Chemistry for JEE (Main & Advanced)",
    author: "Narendra Awasthi Sir (NA Sir)",
    facultyId: "narendra-awasthi",
    publisher: "Balaji Publications",
    subject: "Chemistry",
    subBranch: "Physical",
    category: "JEE Main Level Practice",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Graded numerical mastery across Mole Concept, Thermodynamics, Equilibrium & Electrochemistry",
    detailedExplanation:
      "Divided into Level 1 (JEE Main single-choice), Level 2 (JEE Advanced multi-concept), and Level 3 (Matrix/Integer).",
    howToUse:
      "Complete Level 1 for every chapter during first learning; return to Level 2 & 3 during JEE Advanced revision.",
    mustDoSections: "Level 1 Full Exercise & Level 2 Selected Multi-Concept Numericals",
  },
  {
    id: "ms-chouhan-organic",
    title: "Advanced Problems in Organic Chemistry for JEE",
    author: "M.S. Chouhan Sir",
    facultyId: "ms-chouhan",
    publisher: "Balaji Publications",
    subject: "Chemistry",
    subBranch: "Organic",
    category: "JEE Advanced Level Problem Solving",
    targetLevel: "Advanced & Olympiad",
    bestFor: "JEE Advanced reaction mechanisms, stereochemistry & reagent selectivity",
    detailedExplanation:
      "India's premier Organic Chemistry problem book, featuring tricky rearrangement, stereoisomer counting, and multi-step synthesis problems.",
    howToUse:
      "Solve Level 1 thoroughly after finishing each organic chapter's class notes; keep the accompanying solution manual handy for mechanism verification.",
    mustDoSections: "GOC, Isomerism, Alkyl Halides, Aldehydes/Ketones & Amines Level 1",
  },
  {
    id: "vk-jaiswal-inorganic",
    title: "Problems in Inorganic Chemistry for JEE (Main & Advanced)",
    author: "V.K. Jaiswal",
    publisher: "Balaji Publications",
    subject: "Chemistry",
    subBranch: "Inorganic",
    category: "JEE Advanced Level Problem Solving",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Applying Chemical Bonding, Coordination Compounds & Salt Analysis concepts",
    detailedExplanation:
      "Trains students to apply VSEPR, MOT, hydrolysis, and qualitative salt-analysis rules rather than guessing.",
    howToUse:
      "Solve Level 1 & Level 2 for Periodic Table, Chemical Bonding, Coordination Chemistry, and Salt Analysis.",
    mustDoSections: "Chemical Bonding, Coordination Compounds & Qualitative Analysis",
  },
  {
    id: "jd-lee-sudarsan-guha",
    title: "Concise Inorganic Chemistry (JEE Adapted Edition)",
    author: "J.D. Lee (Adapted by Sudarsan Guha)",
    publisher: "Wiley India",
    subject: "Chemistry",
    subBranch: "Inorganic",
    category: "Theory & Concept Building",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Understanding 'why' behind Inorganic exceptions, MOT & Coordination Chemistry",
    detailedExplanation:
      "Adapted specifically for the JEE syllabus to explain back-bonding, bridge bonding, d-orbital splitting, and metallurgy.",
    howToUse:
      "Use as a reference alongside NCERT—do NOT memorize extra non-syllabus reactions outside JEE scope.",
    mustDoSections: "Chemical Bonding, Coordination Compounds, Metallurgy & p-Block Trends",
  },
  {
    id: "rc-mukherjee",
    title: "Modern Approach to Chemical Calculations",
    author: "R.C. Mukherjee",
    publisher: "Bharati Bhawan",
    subject: "Chemistry",
    subBranch: "Physical",
    category: "JEE Main Level Practice",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Equivalents, Redox Titrations, Mole Concept & Stoichiometry mastery",
    detailedExplanation:
      "Classic Indian problem book famous for its crystal-clear solved examples on stoichiometry, n-factor, and volumetric analysis.",
    howToUse:
      "Solve all solved examples in Stoichiometry, Redox, Chemical Equilibrium, and Electrochemistry.",
    mustDoSections: "Equivalent Concept, Redox Titrations & Gas Laws Solved Examples",
  },
  {
    id: "peter-sykes",
    title: "A Guidebook to Mechanism in Organic Chemistry",
    author: "Peter Sykes",
    publisher: "Pearson",
    subject: "Chemistry",
    subBranch: "Organic",
    category: "Theory & Concept Building",
    targetLevel: "Advanced & Olympiad",
    bestFor: "Deep electronic & orbital understanding of Organic reaction mechanisms",
    detailedExplanation:
      "Explains inductive/resonance effects, carbocation stability, SN1/SN2/E1/E2 competition, and aromatic substitution with unmatched clarity.",
    howToUse:
      "Read Chapters 1–6 selectively when you want deeper mechanistic intuition for JEE Advanced.",
    mustDoSections: "Structure & Reactivity, Carbocations, Nucleophilic Substitution & Carbonyls",
  },
  {
    id: "morrison-boyd",
    title: "Organic Chemistry (JEE Reference)",
    author: "Morrison & Boyd (Adapted by Bhattacharjee)",
    publisher: "Pearson India",
    subject: "Chemistry",
    subBranch: "Organic",
    category: "Theory & Concept Building",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Detailed stereochemistry & foundational organic theory reference",
    detailedExplanation:
      "Comprehensive organic textbook providing thorough explanations of chirality, conformations, and functional group chemistry.",
    howToUse:
      "Use strictly as a reference for Stereochemistry and Conformational Analysis alongside your teacher's notes.",
    mustDoSections: "Stereochemistry & Alkanes/Cycloalkanes Conformations",
  },
  {
    id: "neeraj-kumar-physical",
    title: "Advanced Problems in Physical Chemistry",
    author: "Neeraj Kumar",
    publisher: "Pearson India",
    subject: "Chemistry",
    subBranch: "Physical",
    category: "JEE Advanced Level Problem Solving",
    targetLevel: "Advanced & Olympiad",
    bestFor: "High-difficulty JEE Advanced Physical Chemistry multi-concept problems",
    detailedExplanation:
      "Features challenging thermodynamics, real-gas, chemical kinetics, and electrochemistry problems modeled on recent JEE Advanced papers.",
    howToUse:
      "Attempt selected problems after completing Narendra Awasthi Level 1 & 2.",
    mustDoSections: "Thermodynamics, Electrochemistry & Chemical Kinetics",
  },
  {
    id: "ncert-exemplar-chem",
    title: "NCERT Exemplar Problems — Class 11 & 12 Chemistry",
    author: "NCERT",
    publisher: "NCERT",
    subject: "Chemistry",
    subBranch: "All",
    category: "Quick Revision & Formula Handbook",
    targetLevel: "Foundation & Mains",
    bestFor: "Direct NTA JEE Main single-choice & assertion-reason question bank",
    detailedExplanation:
      "Official NCERT problem book whose exact questions and statements frequently appear verbatim in JEE Main shifts.",
    howToUse:
      "Solve every MCQ I, MCQ II, and Assertion-Reason question in Class 11 & 12 Chemistry before January attempt.",
    mustDoSections: "All Multiple Choice & Assertion-Reason Exercises",
  },

  // ================= MATHEMATICS BOOKS =================
  {
    id: "eajee-maths-tk",
    title: "Mathematics EaJEE — Handwritten Class Notes & Concept Maps",
    author: "Tarun Khandelwal Sir (TK Sir)",
    facultyId: "tarun-khandelwal",
    publisher: "Physics Wallah Publications",
    subject: "Mathematics",
    subBranch: "All",
    category: "Faculty Handwritten Notes & Crush Books",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Complete visual Class 11 & 12 Maths notes with 'TK Don't Miss' illustrations",
    detailedExplanation:
      "Distills Tarun Khandelwal Sir's structured Kota & PW classroom notes across Algebra, Coordinate Geometry, Calculus, and Vectors/3D.",
    howToUse:
      "Use as your daily formula & theorem handbook before solving PYQs or Cengage exercises.",
    mustDoSections: "Graph Transformations, Conic Tangents/Normals & Definite Integral Properties",
  },
  {
    id: "maths-made-ejee-sachin",
    title: "Maths Made EJEE — Handwritten Formula & Shortcut Book",
    author: "Sachin Jakhar Sir",
    facultyId: "sachin-jakhar",
    publisher: "Physics Wallah Publications",
    subject: "Mathematics",
    subBranch: "All",
    category: "Faculty Handwritten Notes & Crush Books",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Rapid JEE Main revision, standard results & time-saving substitution tricks",
    detailedExplanation:
      "Organizes high-yield JEE Main & Advanced results, standard series sums, 3D geometry distances, and calculus shortcuts in crisp handwritten format.",
    howToUse:
      "Revise 1 chapter daily in 20 minutes during mock-test weeks to maximize speed and recall.",
    mustDoSections: "Matrices/Determinants Identities, Vectors & 3D Shortest Distance & Area Shortcuts",
  },
  {
    id: "vg-black-book",
    title: "Advanced Problems in Mathematics for JEE (The Black Book)",
    author: "Vikas Gupta Sir & Pankaj Joshi",
    facultyId: "vikas-gupta",
    publisher: "Balaji Publications",
    subject: "Mathematics",
    subBranch: "All",
    category: "JEE Advanced Level Problem Solving",
    targetLevel: "Advanced & Olympiad",
    bestFor: "High-yield, non-repetitive JEE Advanced problem solving across all chapters",
    detailedExplanation:
      "Famous across Kota and Top-500 JEE Advanced circles for packing maximum conceptual depth into ~80–120 carefully chosen problems per chapter.",
    howToUse:
      "Solve Single Correct & One-or-More-Than-One Correct after completing your coaching sheet / Cengage basics.",
    mustDoSections: "Functions, Definite Integration, Conic Sections, Complex Numbers & Vectors/3D",
  },
  {
    id: "vg-yellow-pink-books",
    title: "Advanced Problems in Algebra (Yellow Book) & Coordinate Geometry (Pink Book)",
    author: "Vikas Gupta Sir",
    facultyId: "vikas-gupta",
    publisher: "Balaji Publications",
    subject: "Mathematics",
    subBranch: "Algebra",
    category: "JEE Advanced Level Problem Solving",
    targetLevel: "Advanced & Olympiad",
    bestFor: "Deepening JEE Advanced mastery in Algebra & Coordinate Geometry",
    detailedExplanation:
      "Companion volumes to the Black Book offering exhaustive JEE Advanced practice in Quadratic, Sequence & Series, P&C, Probability, and Conics.",
    howToUse:
      "Use selectively on chapters where you want extra JEE Advanced exposure beyond the Black Book.",
    mustDoSections: "Permutation & Combination, Probability, Parabola, Ellipse & Hyperbola",
  },
  {
    id: "sameer-bansal-calculus",
    title: "Problems in Calculus of One Variable",
    author: "Sameer Bansal Sir",
    facultyId: "sameer-bansal",
    publisher: "GRB Publications",
    subject: "Mathematics",
    subBranch: "Calculus",
    category: "JEE Advanced Level Problem Solving",
    targetLevel: "Advanced & Olympiad",
    bestFor: "Conquering JEE Advanced Functions, Limits, Continuity, Integration & Differential Equations",
    detailedExplanation:
      "Focuses on functional equations, sandwich theorem, King/Queen definite integral tricks, and differential equation modeling.",
    howToUse:
      "Attempt Level 1 & Level 2 of Limits, Differentiability, and Definite Integration during Class 12.",
    mustDoSections: "Functional Equations, Definite Integration & Area Under Curves",
  },
  {
    id: "cengage-maths-tewani",
    title: "Cengage Mathematics for JEE Main & Advanced (5-Book Series)",
    author: "G. Tewani",
    publisher: "Cengage Learning India",
    subject: "Mathematics",
    subBranch: "All",
    category: "Theory & Concept Building",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Complete self-study theory + hundreds of solved illustrations per chapter",
    detailedExplanation:
      "Covers Calculus, Coordinate Geometry, Algebra, Trigonometry, and Vectors & 3D with exhaustive worked examples.",
    howToUse:
      "Read theory and attempt Solved Examples before moving to Concept Application Exercises and Single Correct.",
    mustDoSections: "Solved Examples, Concept Application Exercises & Single Correct",
  },
  {
    id: "arihant-skills-maths",
    title: "Skills in Mathematics Series (7 Books)",
    author: "Dr. S.K. Goyal & Amit M. Agarwal",
    publisher: "Arihant Publications",
    subject: "Mathematics",
    subBranch: "All",
    category: "Theory & Concept Building",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Step-by-step concept building in Coordinate Geometry, Differential & Integral Calculus",
    detailedExplanation:
      "Especially renowned for Dr. S.K. Goyal's Coordinate Geometry and Amit M. Agarwal's Differential & Integral Calculus.",
    howToUse:
      "Use Coordinate Geometry (S.K. Goyal) and Play with Graphs (Amit M. Agarwal) to build strong visual intuition.",
    mustDoSections: "Play with Graphs, Coordinate Geometry & Integral Calculus",
  },
  {
    id: "a-das-gupta",
    title: "Problems Plus in IIT Mathematics",
    author: "A. Das Gupta",
    publisher: "Bharati Bhawan",
    subject: "Mathematics",
    subBranch: "All",
    category: "JEE Advanced Level Problem Solving",
    targetLevel: "Advanced & Olympiad",
    bestFor: "Classic subjective algebraic manipulation, trigonometry & calculus proofs",
    detailedExplanation:
      "Legendary problem book that builds strong algebraic manipulation stamina for subjective and integer-type JEE Advanced questions.",
    howToUse:
      "Solve selected subjective problems in Trigonometry, Quadratic Equations, Sequence & Series, and Calculus.",
    mustDoSections: "Algebraic Identities, Trigonometry & Definite Integral Subjective Sets",
  },
  {
    id: "sl-loney",
    title: "Plane Trigonometry (Part 1) & The Elements of Coordinate Geometry",
    author: "S.L. Loney",
    publisher: "Arihant / Cambridge",
    subject: "Mathematics",
    subBranch: "Coordinate",
    category: "Theory & Concept Building",
    targetLevel: "Foundation & Mains",
    bestFor: "Class 11 foundation in Trigonometric Identities & Straight Lines / Circles",
    detailedExplanation:
      "Timeless foundation texts that build rock-solid algebraic manipulation and locus derivation habits in early Class 11.",
    howToUse:
      "Solve selected exercises in Trigonometric Ratios/Identities and Straight Lines/Circles during early Class 11.",
    mustDoSections: "Trigonometric Identities & Straight Lines / Circle Locus Exercises",
  },
  {
    id: "hall-knight",
    title: "Higher Algebra",
    author: "H.S. Hall & S.R. Knight",
    publisher: "Arihant / Macmillan",
    subject: "Mathematics",
    subBranch: "Algebra",
    category: "Theory & Concept Building",
    targetLevel: "Foundation & Mains",
    bestFor: "Progressions, Binomial Theorem, Inequalities & Theory of Equations",
    detailedExplanation:
      "Classic algebra reference that sharpens series summation, mathematical induction, and inequality proofs.",
    howToUse:
      "Practice selected exercises on Arithmetic/Geometric/Harmonic Progressions and Binomial Coefficients.",
    mustDoSections: "Progressions, Series Summation & Theory of Equations",
  },
  {
    id: "arihant-47-years-maths",
    title: "47 Years Chapter-wise Topic-wise JEE Advanced + Main Mathematics PYQs",
    author: "Arihant / Disha Experts",
    publisher: "Arihant / Disha",
    subject: "Mathematics",
    subBranch: "All",
    category: "PYQ Compendium",
    targetLevel: "JEE Main + Advanced",
    bestFor: "Mastering recent 2020–2025 NTA Mathematics length & pattern",
    detailedExplanation:
      "Recent JEE Main Mathematics papers (2021–2025) are equivalent to classic JEE Advanced difficulty—solving them is mandatory.",
    howToUse:
      "Time yourself at 4 minutes per question while solving 2021–2025 JEE Main Mathematics PYQs.",
    mustDoSections: "2021–2025 JEE Main Shifts & JEE Advanced Matrix/Integer Questions",
  },
];
