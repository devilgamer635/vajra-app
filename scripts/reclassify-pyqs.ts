// ===== [SECTION: SCRIPTS / reclassify-pyqs] =====
import { createRequire } from "module";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { createClient } from "@supabase/supabase-js";
import { FULL_SYLLABUS, type SubjectSlug } from "../src/config/syllabus.config";

const require = createRequire(import.meta.url);
const WebSocket = require("ws");
(globalThis as Record<string, unknown>).WebSocket = WebSocket;

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const CHAPTER_PATTERNS: Record<string, RegExp[]> = {
  // Physics (29)
  "units-and-measurements": [
    /\bdimension(al|s)?\s*(formula|analysis|equation)?\b/i,
    /\bvernier\b/i,
    /\bscrew\s*gauge\b/i,
    /\bsignificant\s*figure/i,
    /\bpercentage\s*error\b/i,
    /\bleast\s*count\b/i,
    /\bSI\s*unit/i,
  ],
  "motion-in-a-straight-line": [
    /\brectilinear\b/i,
    /\bfree\s*fall\b/i,
    /\buniform\s*acceleration\b/i,
    /\bvelocity[\s-]time\b/i,
    /\bdisplacement\b/i,
    /\bretardation\b/i,
    /\bkinematic/i,
    /\binitial\s*velocity\b/i,
    /\bfinal\s*velocity\b/i,
  ],
  "motion-in-a-plane": [
    /\bprojectile\b/i,
    /\btrajectory\b/i,
    /\bhorizontal\s*range\b/i,
    /\btime\s*of\s*flight\b/i,
    /\briver\b/i,
    /\brain\b/i,
    /\brelative\s*velocity\b/i,
    /\bangle\s*of\s*projection\b/i,
  ],
  "laws-of-motion": [
    /\bfriction\b/i,
    /\bpulley\b/i,
    /\btension\b/i,
    /\bbanking\b/i,
    /\bcentripetal\b/i,
    /\binclined\s*plane\b/i,
    /\bnewton'?s\s*(first|second|third|law)/i,
    /\bnormal\s*reaction\b/i,
    /\bcoefficient\s*of\s*(static|kinetic)?\s*friction\b/i,
  ],
  "work-energy-and-power": [
    /\bkinetic\s*energy\b/i,
    /\bpotential\s*energy\b/i,
    /\bwork\s*done\b/i,
    /\bwork[\s-]energy\b/i,
    /\bspring\s*constant\b/i,
    /\bvertical\s*circle\b/i,
    /\bconservative\s*force\b/i,
  ],
  "center-of-mass-and-collisions": [
    /\bcen(ter|tre)\s*of\s*mass\b/i,
    /\bcollision\b/i,
    /\brestitution\b/i,
    /\bimpulse\b/i,
    /\blinear\s*momentum\b/i,
    /\belastic\s*impact\b/i,
    /\bconservation\s*of\s*momentum\b/i,
  ],
  "rotational-motion": [
    /\bmoment\s*of\s*inertia\b/i,
    /\btorque\b/i,
    /\bangular\s*momentum\b/i,
    /\brolling\b/i,
    /\bgyration\b/i,
    /\bangular\s*velocity\b/i,
    /\bangular\s*acceleration\b/i,
    /\brigid\s*body\b/i,
  ],
  "gravitation": [
    /\bescape\s*velocity\b/i,
    /\borbital\b/i,
    /\bsatellite\b/i,
    /\bkepler\b/i,
    /\bgravitational\b/i,
    /\bacceleration\s*due\s*to\s*gravity\b/i,
  ],
  "mechanical-properties-of-solids": [
    /\byoung'?s\s*modulus\b/i,
    /\bbulk\s*modulus\b/i,
    /\bshear\s*modulus\b/i,
    /\bpoisson/i,
    /\bhooke'?s\s*law\b/i,
    /\bbreaking\s*stress\b/i,
    /\belastic\s*limit\b/i,
    /\bstrain\b/i,
  ],
  "mechanical-properties-of-fluids": [
    /\bbernoulli\b/i,
    /\bviscosity\b/i,
    /\bstokes\b/i,
    /\bsurface\s*tension\b/i,
    /\bcapillar/i,
    /\bbuoyanc/i,
    /\bterminal\s*velocity\b/i,
    /\bventurimeter\b/i,
    /\barchimedes\b/i,
    /\bfluid\b/i,
  ],
  "thermal-properties-of-matter": [
    /\bcalorimetr/i,
    /\blatent\s*heat\b/i,
    /\bspecific\s*heat\b/i,
    /\bthermal\s*conductivity\b/i,
    /\bstefan\b/i,
    /\bwien\b/i,
    /\bthermal\s*expansion\b/i,
    /\bblack\s*body\b/i,
  ],
  "thermodynamics-physics": [
    /\bcarnot\b/i,
    /\badiabatic\b/i,
    /\bisothermal\b/i,
    /\bisobaric\b/i,
    /\bisochoric\b/i,
    /\bheat\s*engine\b/i,
    /\bindicator\s*diagram\b/i,
    /\bideal\s*gas\b/i,
  ],
  "kinetic-theory-of-gases": [
    /\brms\s*speed\b/i,
    /\bmean\s*free\s*path\b/i,
    /\bdegrees\s*of\s*freedom\b/i,
    /\bequipartition\b/i,
    /\bmonoatomic\b/i,
    /\bdiatomic\b/i,
    /\bkinetic\s*theory\b/i,
  ],
  "oscillations": [
    /\bshm\b/i,
    /\bsimple\s*harmonic\b/i,
    /\bpendulum\b/i,
    /\btime\s*period\b/i,
    /\boscillat/i,
    /\brestoring\s*force\b/i,
  ],
  "waves": [
    /\bdoppler\b/i,
    /\bstanding\s*wave\b/i,
    /\borgan\s*pipe\b/i,
    /\bbeats\b/i,
    /\bsonometer\b/i,
    /\bprogressive\s*wave\b/i,
    /\bsound\s*wave\b/i,
    /\blongitudinal\s*wave\b/i,
    /\bwavelength\b/i,
  ],
  "electric-charges-and-fields": [
    /\bcoulomb/i,
    /\bgauss'?s?\s*law\b/i,
    /\belectric\s*flux\b/i,
    /\belectric\s*dipole\b/i,
    /\belectric\s*field\b/i,
    /\bcharge\s*density\b/i,
    /\bpoint\s*charge/i,
  ],
  "electrostatic-potential-and-capacitance": [
    /\bcapacitor\b/i,
    /\bcapacitance\b/i,
    /\bdielectric\b/i,
    /\bequipotential\b/i,
    /\belectrostatic\s*potential\b/i,
    /\bparallel\s*plate\b/i,
  ],
  "current-electricity": [
    /\bresistor\b/i,
    /\bresistance\b/i,
    /\bkirchhoff\b/i,
    /\bwheatstone\b/i,
    /\bmeter\s*bridge\b/i,
    /\bpotentiometer\b/i,
    /\bgalvanometer\b/i,
    /\bdrift\s*velocity\b/i,
    /\bohm'?s\s*law\b/i,
    /\binternal\s*resistance\b/i,
    /\bemf\b/i,
  ],
  "moving-charges-and-magnetism": [
    /\bbiot[\s-]savart\b/i,
    /\bampere'?s\s*law\b/i,
    /\bsolenoid\b/i,
    /\btoroid\b/i,
    /\bcyclotron\b/i,
    /\blorentz\b/i,
    /\bmagnetic\s*field\b/i,
    /\bmoving\s*charge\b/i,
  ],
  "magnetism-and-matter": [
    /\bdiamagnetic\b/i,
    /\bparamagnetic\b/i,
    /\bferromagnetic\b/i,
    /\bsusceptibility\b/i,
    /\bcurie\b/i,
    /\bbar\s*magnet\b/i,
    /\bmagnetic\s*dip\b/i,
  ],
  "electromagnetic-induction": [
    /\bfaraday'?s\s*law\b/i,
    /\blenz'?s\s*law\b/i,
    /\binductance\b/i,
    /\binductor\b/i,
    /\bmotional\s*emf\b/i,
    /\bmagnetic\s*flux\b/i,
    /\bmutual\s*inductance\b/i,
  ],
  "alternating-current": [
    /\blcr\b/i,
    /\bimpedance\b/i,
    /\breactance\b/i,
    /\bpower\s*factor\b/i,
    /\btransformer\b/i,
    /\brms\s*current\b/i,
    /\balternating\s*current\b/i,
    /\bchoke\s*coil\b/i,
  ],
  "electromagnetic-waves": [
    /\bdisplacement\s*current\b/i,
    /\bpoynting\b/i,
    /\belectromagnetic\s*wave\b/i,
    /\bmicrowave\b/i,
    /\bultraviolet\b/i,
    /\binfrared\b/i,
    /\bgamma\s*ray\b/i,
  ],
  "ray-optics-and-optical-instruments": [
    /\bconvex\s*lens\b/i,
    /\bconcave\s*(lens|mirror)\b/i,
    /\bprism\b/i,
    /\brefractive\s*index\b/i,
    /\btotal\s*internal\s*reflection\b/i,
    /\bmicroscope\b/i,
    /\btelescope\b/i,
    /\bfocal\s*length\b/i,
    /\bsnell\b/i,
    /\blens\b/i,
    /\bmirror\b/i,
  ],
  "wave-optics": [
    /\byoung'?s\s*double\b/i,
    /\bydse\b/i,
    /\bfringe\s*width\b/i,
    /\bdiffraction\b/i,
    /\bpolarization\b/i,
    /\bbrewster\b/i,
    /\binterference\b/i,
    /\bhuygens\b/i,
  ],
  "dual-nature-of-radiation-and-matter": [
    /\bphotoelectric\b/i,
    /\bwork\s*function\b/i,
    /\bde\s*broglie\b/i,
    /\bstopping\s*potential\b/i,
    /\bthreshold\s*frequency\b/i,
    /\bphoton\b/i,
  ],
  "atoms": [
    /\bbohr\b/i,
    /\brydberg\b/i,
    /\blyman\b/i,
    /\bbalmer\b/i,
    /\bpaschen\b/i,
    /\bhydrogen\s*spectrum\b/i,
    /\bx[\s-]ray/i,
    /\brutherford\b/i,
  ],
  "nuclei": [
    /\bhalf[\s-]life\b/i,
    /\bradioactive\b/i,
    /\bbinding\s*energy\b/i,
    /\bmass\s*defect\b/i,
    /\bfission\b/i,
    /\bfusion\b/i,
    /\bdecay\s*constant\b/i,
    /\bnucleus\b/i,
    /\balpha\s*decay\b/i,
  ],
  "semiconductor-electronics": [
    /\bdiode\b/i,
    /\bzener\b/i,
    /\brectifier\b/i,
    /\blogic\s*gate\b/i,
    /\bnand\b/i,
    /\bnor\b/i,
    /\btransistor\b/i,
    /\bp[\s-]n\s*junction\b/i,
    /\bsemiconductor\b/i,
  ],

  // Chemistry (30)
  "some-basic-concepts-of-chemistry": [
    /\bmole\b/i,
    /\bmolarity\b/i,
    /\bmolality\b/i,
    /\bstoichiometr/i,
    /\blimiting\s*reagent\b/i,
    /\bempirical\s*formula\b/i,
    /\bmolar\s*mass\b/i,
    /\bavogadro\b/i,
  ],
  "structure-of-atom": [
    /\bquantum\s*number\b/i,
    /\borbital\b/i,
    /\bheisenberg\b/i,
    /\bradial\s*node\b/i,
    /\bangular\s*node\b/i,
    /\baufbau\b/i,
    /\bhund'?s\s*rule\b/i,
    /\bpauli\b/i,
  ],
  "classification-of-elements-and-periodicity": [
    /\bionization\s*enthalpy\b/i,
    /\belectronegativity\b/i,
    /\belectron\s*gain\b/i,
    /\bionic\s*radi/i,
    /\bperiodic\s*table\b/i,
    /\bisoelectronic\b/i,
  ],
  "chemical-bonding-and-molecular-structure": [
    /\bhybridization\b/i,
    /\bvsepr\b/i,
    /\bbond\s*order\b/i,
    /\bmolecular\s*orbital\b/i,
    /\bdipole\s*moment\b/i,
    /\bhydrogen\s*bond\b/i,
    /\bbond\s*angle\b/i,
  ],
  "chemical-thermodynamics": [
    /\benthalpy\b/i,
    /\bentropy\b/i,
    /\bgibbs\b/i,
    /\bhess'?s\s*law\b/i,
    /\bspontaneous\b/i,
    /\bbond\s*dissociation\b/i,
  ],
  "equilibrium": [
    /\bbuffer\b/i,
    /\bsolubility\s*product\b/i,
    /\bk_?sp\b/i,
    /\bpH\b/,
    /\bpOH\b/,
    /\ble\s*chatelier\b/i,
    /\bequilibrium\s*constant\b/i,
    /\bhydrolysis\b/i,
    /\bconjugate\s*(acid|base)\b/i,
  ],
  "redox-reactions": [
    /\boxidation\s*(state|number)\b/i,
    /\bdisproportionation\b/i,
    /\bredox\b/i,
    /\bn[\s-]factor\b/i,
    /\boxidizing\s*agent\b/i,
    /\breducing\s*agent\b/i,
  ],
  "p-block-elements-11": [
    /\bborax\b/i,
    /\bdiborane\b/i,
    /\bboric\s*acid\b/i,
    /\bsilicate\b/i,
    /\bsilicone\b/i,
    /\bfullerene\b/i,
    /\bgroup\s*1[34]\b/i,
  ],
  "organic-chemistry-basic-principles": [
    /\biupac\b/i,
    /\bisomer/i,
    /\bcarbocation\b/i,
    /\bcarbanion\b/i,
    /\binductive\s*effect\b/i,
    /\bhyperconjugation\b/i,
    /\btautomer/i,
    /\bkjeldahl\b/i,
    /\bdumas\b/i,
    /\bchiral\b/i,
  ],
  "hydrocarbons": [
    /\balkane\b/i,
    /\balkene\b/i,
    /\balkyne\b/i,
    /\bbenzene\b/i,
    /\bozonolysis\b/i,
    /\bmarkovnikov\b/i,
    /\bfriedel[\s-]crafts\b/i,
    /\baromatic\b/i,
  ],
  "states-of-matter": [
    /\bvan\s*der\s*waals\b/i,
    /\bcompressibility\s*factor\b/i,
    /\bgraham'?s\s*law\b/i,
    /\bdiffusion\b/i,
    /\bboyle'?s\s*law\b/i,
    /\bcharles'?s?\s*law\b/i,
  ],
  "hydrogen": [
    /\bheavy\s*water\b/i,
    /\bhydrogen\s*peroxide\b/i,
    /\bH_?2O_?2\b/,
    /\bhydride\b/i,
    /\bhardness\s*of\s*water\b/i,
  ],
  "s-block-elements": [
    /\balkali\s*metal\b/i,
    /\balkaline\s*earth\b/i,
    /\bplaster\s*of\s*paris\b/i,
    /\bwashing\s*soda\b/i,
    /\bsolvay\b/i,
    /\bberyllium\b/i,
  ],
  "environmental-chemistry": [
    /\bsmog\b/i,
    /\bozone\b/i,
    /\beutrophication\b/i,
    /\bbod\b/i,
    /\bgreenhouse\b/i,
    /\bacid\s*rain\b/i,
  ],
  "solutions": [
    /\braoult\b/i,
    /\bcolligative\b/i,
    /\bosmotic\s*pressure\b/i,
    /\belevation\s*in\s*boiling\b/i,
    /\bdepression\s*in\s*freezing\b/i,
    /\bvan\s*'?t\s*hoff\b/i,
    /\bhenry'?s\s*law\b/i,
  ],
  "electrochemistry": [
    /\bnernst\b/i,
    /\bfaraday'?s\s*law\s*of\s*electrolysis\b/i,
    /\bmolar\s*conductivity\b/i,
    /\bkohlrausch\b/i,
    /\bgalvanic\b/i,
    /\belectrode\s*potential\b/i,
    /\belectrolysis\b/i,
    /\bcell\s*potential\b/i,
  ],
  "chemical-kinetics": [
    /\brate\s*constant\b/i,
    /\border\s*of\s*reaction\b/i,
    /\barrhenius\b/i,
    /\bactivation\s*energy\b/i,
    /\bfirst[\s-]order\b/i,
    /\bzero[\s-]order\b/i,
    /\bmolecularity\b/i,
  ],
  "d-and-f-block-elements": [
    /\blanthanoid\b/i,
    /\bactinoid\b/i,
    /\bKMnO_?4\b/,
    /\bK_?2Cr_?2O_?7\b/,
    /\btransition\s*metal\b/i,
    /\bdichromate\b/i,
    /\bpermanganate\b/i,
    /\bspin[\s-]only\b/i,
  ],
  "coordination-compounds": [
    /\bligand\b/i,
    /\bcrystal\s*field\b/i,
    /\bcfse\b/i,
    /\bwerner\b/i,
    /\bchelate\b/i,
    /\bcoordination\s*(number|compound|complex)\b/i,
    /\bspectrochemical\b/i,
  ],
  "p-block-elements-12": [
    /\boxoacid\b/i,
    /\binterhalogen\b/i,
    /\bxenon\b/i,
    /\bXeF/i,
    /\bammonia\b/i,
    /\bnitric\s*acid\b/i,
    /\bsulfuric\s*acid\b/i,
    /\boleum\b/i,
    /\bgroup\s*1[5678]\b/i,
  ],
  "haloalkanes-and-haloarenes": [
    /\bSN1\b/i,
    /\bSN2\b/i,
    /\balkyl\s*halide\b/i,
    /\baryl\s*halide\b/i,
    /\bwurtz\b/i,
    /\bfinkelstein\b/i,
    /\bswarts\b/i,
    /\bchloroform\b/i,
    /\bhaloalkane\b/i,
  ],
  "alcohols-phenols-and-ethers": [
    /\bphenol\b/i,
    /\bether\b/i,
    /\bwilliamson\b/i,
    /\blucas\b/i,
    /\breimer[\s-]tiemann\b/i,
    /\bkolbe\b/i,
    /\balcohol\b/i,
  ],
  "aldehydes-ketones-and-carboxylic-acids": [
    /\baldol\b/i,
    /\bcannizzaro\b/i,
    /\btollens\b/i,
    /\bfehling\b/i,
    /\bcarbonyl\b/i,
    /\baldehyde\b/i,
    /\bketone\b/i,
    /\bcarboxylic\b/i,
    /\bclemmensen\b/i,
    /\bwolff[\s-]kishner\b/i,
  ],
  "amines": [
    /\bamine\b/i,
    /\bdiazonium\b/i,
    /\bgabriel\b/i,
    /\bhoffmann\s*bromamide\b/i,
    /\bcarbylamine\b/i,
    /\baniline\b/i,
    /\bbasicity\b/i,
  ],
  "biomolecules": [
    /\bglucose\b/i,
    /\bfructose\b/i,
    /\bamino\s*acid\b/i,
    /\bprotein\b/i,
    /\bpeptide\b/i,
    /\bDNA\b/,
    /\bRNA\b/,
    /\bvitamin\b/i,
    /\bcarbohydrate\b/i,
    /\bsucrose\b/i,
  ],
  "principles-related-to-practical-chemistry": [
    /\bsalt\s*analysis\b/i,
    /\bchromyl\s*chloride\b/i,
    /\bbrown\s*ring\b/i,
    /\blassaigne\b/i,
    /\bnessler\b/i,
  ],
  "solid-state": [
    /\bunit\s*cell\b/i,
    /\bbcc\b/i,
    /\bfcc\b/i,
    /\bpacking\s*efficiency\b/i,
    /\bschottky\b/i,
    /\bfrenkel\b/i,
    /\bbragg\b/i,
  ],
  "surface-chemistry": [
    /\badsorption\b/i,
    /\bfreundlich\b/i,
    /\bcolloid\b/i,
    /\btyndall\b/i,
    /\bcoagulation\b/i,
    /\bcatalyst\b/i,
    /\bemulsion\b/i,
  ],
  "metallurgy": [
    /\bellingham\b/i,
    /\bfroth\s*floatation\b/i,
    /\broasting\b/i,
    /\bcalcination\b/i,
    /\bblast\s*furnace\b/i,
    /\bzone\s*refining\b/i,
    /\bbauxite\b/i,
  ],
  "polymers-and-everyday-life": [
    /\bpolymer\b/i,
    /\bnylon\b/i,
    /\bbakelite\b/i,
    /\bteflon\b/i,
    /\bantacid\b/i,
    /\bantibiotic\b/i,
    /\banalgesic\b/i,
    /\bdetergent\b/i,
  ],

  // Mathematics (28)
  "sets-relations-and-functions": [
    /\bsubset\b/i,
    /\bvenn\b/i,
    /\bdomain\b/i,
    /\bequivalence\s*relation\b/i,
    /\breflexive\b/i,
    /\btransitive\b/i,
  ],
  "complex-numbers-and-quadratic-equations": [
    /\bcomplex\s*number\b/i,
    /\bargand\b/i,
    /\b\\omega\b/,
    /\bcube\s*root\s*of\s*unity\b/i,
    /\bquadratic\b/i,
    /\bdiscriminant\b/i,
    /\blocation\s*of\s*roots\b/i,
    /\bIm\(z\)/i,
    /\bRe\(z\)/i,
  ],
  "permutations-and-combinations": [
    /\bpermutation\b/i,
    /\bcombination\b/i,
    /\bderangement\b/i,
    /\bnumber\s*of\s*ways\b/i,
    /\bcommittee\b/i,
    /\b\\binom\b/,
    /\b\^nC_r\b/,
    /\b\^nP_r\b/i,
  ],
  "binomial-theorem": [
    /\bbinomial\s*(theorem|expansion|coefficient)\b/i,
    /\bindependent\s*of\s*x\b/i,
    /\bmiddle\s*term\b/i,
  ],
  "sequences-and-series": [
    /\barithmetic\s*progression\b/i,
    /\bgeometric\s*progression\b/i,
    /\bharmonic\s*progression\b/i,
    /\bA\.M\.\b/,
    /\bG\.M\.\b/,
    /\b\\sum_/,
  ],
  "trigonometric-functions": [
    /\btrigonometric\b/i,
    /\bprincipal\s*solution\b/i,
    /\bgeneral\s*solution\b/i,
    /\b\\sin\b/,
    /\b\\cos\b/,
    /\b\\tan\b/,
  ],
  "straight-lines": [
    /\bstraight\s*line\b/i,
    /\borthocen(ter|tre)\b/i,
    /\bcentroid\b/i,
    /\bincen(ter|tre)\b/i,
    /\bcircumcen(ter|tre)\b/i,
    /\bslope\b/i,
  ],
  "circles": [
    /\bcircle\b/i,
    /\bradical\s*axis\b/i,
    /\borthogonal\s*circle/i,
    /\bdirector\s*circle\b/i,
    /\bchord\s*of\s*contact\b/i,
  ],
  "conic-sections": [
    /\bparabola\b/i,
    /\bellipse\b/i,
    /\bhyperbola\b/i,
    /\beccentricity\b/i,
    /\bdirectrix\b/i,
    /\blatus\s*rectum\b/i,
    /\basymptote\b/i,
  ],
  "limits-and-derivatives": [
    /\\lim_/,
    /\bl'?hopital\b/i,
    /\bfirst\s*principle\b/i,
  ],
  "statistics": [
    /\bvariance\b/i,
    /\bstandard\s*deviation\b/i,
    /\bmean\s*deviation\b/i,
    /\bmedian\b/i,
  ],
  "probability-11": [
    /\bsample\s*space\b/i,
    /\bmutually\s*exclusive\b/i,
    /\bfair\s*die\b/i,
    /\btossed\b/i,
  ],
  "linear-inequalities": [
    /\bwavy\s*curve\b/i,
    /\blinear\s*inequalit/i,
  ],
  "mathematical-reasoning": [
    /\btautology\b/i,
    /\bcontradiction\b/i,
    /\bcontrapositive\b/i,
    /\btruth\s*table\b/i,
    /\bnegation\s*of\b/i,
  ],
  "introduction-to-3d-geometry": [
    /\boctant\b/i,
    /\bsection\s*formula\b/i,
  ],
  "relations-and-functions-12": [
    /\bbijective\b/i,
    /\binjective\b/i,
    /\bsurjective\b/i,
    /\bone[\s-]one\b/i,
    /\bonto\b/i,
    /\binvertible\b/i,
  ],
  "inverse-trigonometric-functions": [
    /\\arcsin\b/,
    /\\arccos\b/,
    /\\arctan\b/,
    /\\sin\^\{?-1\}?/,
    /\\cos\^\{?-1\}?/,
    /\\tan\^\{?-1\}?/,
    /\binverse\s*trigonometric\b/i,
  ],
  "matrices": [
    /\bmatrix\b/i,
    /\bmatrices\b/i,
    /\bskew[\s-]symmetric\b/i,
    /\badjoint\b/i,
    /\\begin\{pmatrix\}/,
    /\\begin\{bmatrix\}/,
  ],
  "determinants": [
    /\bdeterminant\b/i,
    /\bcramer\b/i,
    /\bcofactor\b/i,
    /\bsystem\s*of\s*linear\s*equations\b/i,
    /\\begin\{vmatrix\}/,
  ],
  "continuity-and-differentiability": [
    /\bcontinuous\b/i,
    /\bcontinuity\b/i,
    /\bdifferentiable\b/i,
    /\bdifferentiability\b/i,
    /\brolle'?s\b/i,
    /\blagrange'?s\s*mean\b/i,
  ],
  "application-of-derivatives": [
    /\bmaxima\b/i,
    /\bminima\b/i,
    /\bmonotonic\b/i,
    /\bstrictly\s*(increasing|decreasing)\b/i,
    /\btangent\s*and\s*normal\b/i,
    /\brate\s*of\s*change\b/i,
  ],
  "indefinite-integrals": [
    /\bindefinite\s*integral\b/i,
    /\bintegration\s*by\s*parts\b/i,
    /\bpartial\s*fraction\b/i,
    /\bconstant\s*of\s*integration\b/i,
  ],
  "definite-integrals": [
    /\\int_/,
    /\bdefinite\s*integral\b/i,
    /\bleibniz\b/i,
    /\blimit\s*of\s*a\s*sum\b/i,
  ],
  "application-of-integrals": [
    /\barea\s*(bounded|enclosed|under)\b/i,
    /\bregion\s*bounded\b/i,
  ],
  "differential-equations": [
    /\bdifferential\s*equation\b/i,
    /\bintegrating\s*factor\b/i,
    /\border\s*and\s*degree\b/i,
    /\bvariable\s*separable\b/i,
    /\\frac\{dy\}\{dx\}/,
  ],
  "vector-algebra": [
    /\bdot\s*product\b/i,
    /\bcross\s*product\b/i,
    /\bscalar\s*triple\s*product\b/i,
    /\bcoplanar\s*vector/i,
    /\\vec\{/,
    /\\hat\{[ijk]\}/,
  ],
  "three-dimensional-geometry": [
    /\bdirection\s*(cosine|ratio)/i,
    /\bskew\s*lines\b/i,
    /\bshortest\s*distance\b/i,
    /\bfoot\s*of\s*(the\s*)?perpendicular\b/i,
    /\bequation\s*of\s*(the\s*)?plane\b/i,
  ],
  "probability-12": [
    /\bconditional\s*probability\b/i,
    /\bbayes'?s?\s*theorem\b/i,
    /\bbinomial\s*distribution\b/i,
    /\brandom\s*variable\b/i,
    /\bindependent\s*events\b/i,
    /\bprobability\b/i,
  ],
};

// Physical & chemical real-world signals prevent Physics/Chem questions with \sin, \cos, or \int from being misrouted to Maths
const PHYSICS_REAL_WORLD_SIGNALS = [
  /\b(velocity|speed|acceleration|momentum|torque|inertia|friction|pulley|tension|pendulum|capacitor|resistor|resistance|inductor|solenoid|magnetic\s*field|electric\s*field|refractive|lens|mirror|prism|diffraction|interference|photoelectric|half[\s-]life|radioactive|diode|transistor|carnot|adiabatic|isothermal|bernoulli|viscosity|projectile|satellite|escape\s*velocity|emf|current|voltage)\b/i,
  /\b(m\/s|km\/h|kg|N\/m|rad\/s|Volt|Ampere|Ohm|Tesla|Weber|Henry|Farad|Hz|eV|MeV|cm|mm)\b/,
];

const CHEMISTRY_REAL_WORLD_SIGNALS = [
  /\b(mole|molar|molal|enthalpy|entropy|gibbs|orbital|hybridization|ligand|isomer|alkane|alkene|alkyne|benzene|phenol|aldehyde|ketone|carboxylic|amine|electrolysis|nernst|anode|cathode|reagent|catalyst|oxide|acid|base|salt|titration|buffer|solubility|oxidation|reduction|polymer|glucose)\b/i,
  /\b(H_?2SO_?4|NaOH|HCl|HNO_?3|KMnO_?4|K_?2Cr_?2O_?7|NH_?3|CH_?3|C_?6H_?6|CO_?2|H_?2O|pH|pOH|atm|kJ)\b/,
];

const PURE_MATH_SIGNALS = [
  /\b(matrix|matrices|determinant|parabola|ellipse|hyperbola|differentiable|continuous|monotonic|maxima|minima|probability|permutation|combination|complex\s*number|quadratic|differential\s*equation|arithmetic\s*progression|geometric\s*progression|locus|tangent\s*to\s*the\s*curve|roots\s*of\s*the\s*equation)\b/i,
  /(\\lim_|\\binom|\\begin\{[pbv]matrix\}|\\arcsin|\\arccos|\\arctan)/,
];

function classifyQuestion(fullText: string): {
  subjectSlug: SubjectSlug;
  chapterSlug: string;
  topicName: string;
} {
  let physScore = 0;
  let chemScore = 0;
  let mathScore = 0;

  for (const rx of PHYSICS_REAL_WORLD_SIGNALS) if (rx.test(fullText)) physScore += 6;
  for (const rx of CHEMISTRY_REAL_WORLD_SIGNALS) if (rx.test(fullText)) chemScore += 6;
  for (const rx of PURE_MATH_SIGNALS) if (rx.test(fullText)) mathScore += 6;

  const chapterScores: {
    subject: SubjectSlug;
    slug: string;
    name: string;
    topics: string[];
    score: number;
  }[] = [];

  for (const sub of ["physics", "chemistry", "mathematics"] as SubjectSlug[]) {
    for (const ch of FULL_SYLLABUS[sub]) {
      let score = 0;
      const patterns = CHAPTER_PATTERNS[ch.slug] ?? [];
      for (const rx of patterns) {
        if (rx.test(fullText)) score += 5;
      }
      for (const tp of ch.topics) {
        if (fullText.toLowerCase().includes(tp.toLowerCase())) score += 3;
      }

      if (score > 0) {
        if (sub === "physics") physScore += score;
        if (sub === "chemistry") chemScore += score;
        if (sub === "mathematics") mathScore += score;
      }

      chapterScores.push({
        subject: sub,
        slug: ch.slug,
        name: ch.name,
        topics: ch.topics,
        score,
      });
    }
  }

  let winningSubject: SubjectSlug = "mathematics";
  if (physScore > chemScore && physScore >= mathScore) {
    winningSubject = "physics";
  } else if (chemScore > physScore && chemScore >= mathScore) {
    winningSubject = "chemistry";
  } else {
    winningSubject = "mathematics";
  }

  const subjectCandidates = chapterScores
    .filter((c) => c.subject === winningSubject)
    .sort((a, b) => b.score - a.score);

  const fallbackChapterSlug: Record<SubjectSlug, string> = {
    physics: "motion-in-a-straight-line",
    chemistry: "some-basic-concepts-of-chemistry",
    mathematics: "sets-relations-and-functions",
  };

  const chosen =
    subjectCandidates[0] && subjectCandidates[0].score > 0
      ? subjectCandidates[0]
      : subjectCandidates.find((c) => c.slug === fallbackChapterSlug[winningSubject]) ??
        subjectCandidates[0];

  const matchedTopic =
    chosen.topics.find((t) => fullText.toLowerCase().includes(t.toLowerCase())) ??
    chosen.topics[0] ??
    chosen.name;

  return {
    subjectSlug: winningSubject,
    chapterSlug: chosen.slug,
    topicName: matchedTopic,
  };
}

async function main() {
  console.log("Loading syllabus lookup maps from Supabase...");
  const [{ data: subjects }, { data: chapters }, { data: topics }] = await Promise.all([
    supabase.from("subjects").select("id, exam_id, slug"),
    supabase.from("chapters").select("id, subject_id, slug, name"),
    supabase.from("topics").select("id, chapter_id, name"),
  ]);

  const subjectIdByExamAndSlug = new Map<string, string>(
    (subjects ?? []).map((s) => [`${s.exam_id}:${s.slug}`, s.id])
  );
  const subjectSlugById = new Map<string, string>(
    (subjects ?? []).map((s) => [s.id, s.slug])
  );
  const chapterIdBySubjectAndSlug = new Map<string, string>(
    (chapters ?? []).map((c) => [`${c.subject_id}:${c.slug}`, c.id])
  );
  const chapterNameById = new Map<string, string>(
    (chapters ?? []).map((c) => [c.id, c.name])
  );
  const topicIdByChapterAndName = new Map<string, string>(
    (topics ?? []).map((t) => [`${t.chapter_id}:${t.name.toLowerCase()}`, t.id])
  );

  // Fetch ALL questions deterministically ordered by ID
  const allQuestions: {
    id: string;
    exam_id: string;
    subject_id: string;
    chapter_id: string;
    question_latex: string;
    options: { text?: string }[] | null;
    solution_latex: string | null;
  }[] = [];

  let offset = 0;
  const pageSize = 1000;
  while (true) {
    const { data, error } = await supabase
      .from("questions")
      .select("id, exam_id, subject_id, chapter_id, question_latex, options, solution_latex")
      .order("id", { ascending: true })
      .range(offset, offset + pageSize - 1);

    if (error) {
      throw new Error(`Failed fetching questions at offset ${offset}: ${error.message}`);
    }
    if (!data || data.length === 0) break;
    allQuestions.push(...data);
    offset += data.length;
    if (data.length < pageSize) break;
  }

  console.log(`Fetched ${allQuestions.length} total PYQs in deterministic order. Reclassifying...`);

  let updatedCount = 0;
  const subjectTotals: Record<string, number> = { physics: 0, chemistry: 0, mathematics: 0 };
  const chapterTotals = new Map<string, number>();

  for (let i = 0; i < allQuestions.length; i++) {
    const q = allQuestions[i];
    const optText = Array.isArray(q.options) ? q.options.map((o) => o.text ?? "").join(" ") : "";
    const combinedText = `${q.question_latex} ${optText} ${q.solution_latex ?? ""}`;

    const { subjectSlug, chapterSlug, topicName } = classifyQuestion(combinedText);
    const targetSubjectId = subjectIdByExamAndSlug.get(`${q.exam_id}:${subjectSlug}`);
    if (!targetSubjectId) continue;

    const targetChapterId = chapterIdBySubjectAndSlug.get(`${targetSubjectId}:${chapterSlug}`);
    if (!targetChapterId) continue;

    const targetTopicId =
      topicIdByChapterAndName.get(`${targetChapterId}:${topicName.toLowerCase()}`) ?? null;

    subjectTotals[subjectSlug] = (subjectTotals[subjectSlug] ?? 0) + 1;
    const chLabel = `${subjectSlug.toUpperCase()} :: ${chapterNameById.get(targetChapterId) ?? chapterSlug}`;
    chapterTotals.set(chLabel, (chapterTotals.get(chLabel) ?? 0) + 1);

    if (q.subject_id !== targetSubjectId || q.chapter_id !== targetChapterId) {
      const { error: upErr } = await supabase
        .from("questions")
        .update({
          subject_id: targetSubjectId,
          chapter_id: targetChapterId,
          topic_id: targetTopicId,
        })
        .eq("id", q.id);

      if (!upErr) updatedCount++;
    }

    if ((i + 1) % 500 === 0) {
      console.log(`   Processed ${i + 1} / ${allQuestions.length} (${updatedCount} updated)...`);
    }
  }

  console.log(`\nReclassification complete: ${updatedCount} PYQs aligned!`);
  console.log("Subject Distribution:", subjectTotals);

  const sortedChapters = Array.from(chapterTotals.entries()).sort((a, b) => b[1] - a[1]);
  console.log("\nTop 10 Populated Chapters:");
  for (const [label, count] of sortedChapters.slice(0, 10)) {
    console.log(`   ${label}: ${count}`);
  }
}

main().catch((err) => {
  console.error("Reclassification failed:", err);
  process.exit(1);
});
// ===== [END SECTION] =====