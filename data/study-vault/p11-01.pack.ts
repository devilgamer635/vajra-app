import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "motion-in-a-straight-line",
    overview: "1D kinematics covering distance vs displacement, calculus-based motion, constant acceleration equations, free fall, graphs, and 1D relative velocity.",
    flashcards: [
      fc(
        "Distance vs Displacement",
        "Basic Definitions",
        "When is the magnitude of displacement strictly equal to distance travelled?",
        "Only when a particle moves along a straight line without reversing its direction of motion: $\\text{Distance} \\ge |\\Delta \\vec{r}|$.",
        [
          "Distance is a path-dependent scalar and is always non-negative ($\\ge 0$).",
          "Displacement $\\Delta \\vec{r} = \\vec{r}_f - \\vec{r}_i$ depends only on initial and final positions.",
          "If a body returns to its starting point, displacement is zero while distance is non-zero."
        ],
        {
          formulas: [f("Inequality", "\\text{Distance} \\ge |\\Delta \\vec{r}|"), f("Average Velocity vs Speed", "v_{\\text{avg, speed}} \\ge |\\vec{v}_{\\text{avg}}|")],
          trap: "Using $s = ut + \\frac{1}{2}at^2$ directly for distance when velocity reverses sign ($v = 0$ inside the interval).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Concept", "Trap"]
        }
      ),
      fc(
        "Average Speed Shortcuts",
        "Average Velocity & Speed",
        "What are the formulas for average speed over equal distances vs equal time intervals?",
        "Equal distances give the harmonic mean $v_{\\text{avg}} = \\frac{2v_1 v_2}{v_1 + v_2}$, while equal time intervals give the arithmetic mean $v_{\\text{avg}} = \\frac{v_1 + v_2}{2}$.",
        [
          "For $n$ equal distances: $\\frac{n}{v_{\\text{avg}}} = \\frac{1}{v_1} + \\frac{1}{v_2} + \\dots + \\frac{1}{v_n}$.",
          "For $n$ equal time intervals: $v_{\\text{avg}} = \\frac{v_1 + v_2 + \\dots + v_n}{n}$.",
          "Always satisfies $\\text{AM} \\ge \\text{HM}$, so equal-time average $\\ge$ equal-distance average for positive speeds."
        ],
        {
          formulas: [f("Equal Distances", "v_{\\text{avg}} = \\frac{2v_1 v_2}{v_1 + v_2}"), f("Equal Times", "v_{\\text{avg}} = \\frac{v_1 + v_2}{2}")],
          trap: "Applying $(v_1+v_2)/2$ when the problem says 'first half of the distance' instead of 'first half of the time'.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "High-Yield"]
        }
      ),
      fc(
        "Calculus Definitions of Motion",
        "Instantaneous Kinematics",
        "Write the differential relations connecting position $x$, velocity $v$, and acceleration $a$.",
        "$v = \\frac{dx}{dt}$ and $a = \\frac{dv}{dt} = \\frac{d^2 x}{dt^2} = v\\frac{dv}{dx}$.",
        [
          "Use $a = \\frac{dv}{dt}$ when $v$ or $a$ is given as a function of time $t$.",
          "Use $a = v\\frac{dv}{dx}$ when $v$ or $a$ is given as a function of position $x$.",
          "When $t = f(x)$, note that $v = \\frac{1}{dt/dx}$ and $a = -v^3 \\frac{d^2 t}{dx^2}$."
        ],
        {
          formulas: [f("Velocity", "v = \\frac{dx}{dt}"), f("Spatial Acceleration", "a = v\\frac{dv}{dx}"), f("Inverse Time Relation", "a = -v^3 \\frac{d^2 t}{dx^2}")],
          trap: "Forgetting the minus sign in $a = -v^3 \\frac{d^2 t}{dx^2}$ when given $t = \\alpha x^2 + \\beta x$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Calculus", "JEE Main"]
        }
      ),
      fc(
        "Speeding Up vs Slowing Down",
        "Acceleration Sign Rules",
        "Does negative acceleration ($a < 0$) always mean the particle is slowing down?",
        "No! Speed increases whenever $v$ and $a$ have the SAME sign ($v \\cdot a > 0$) and decreases whenever they have OPPOSITE signs ($v \\cdot a < 0$).",
        [
          "Since $\\frac{d|v|}{dt} = \\frac{v \\cdot a}{|v|}$, rate of change of speed depends on the sign of $v \\cdot a$.",
          "If $v = -5\\,\\text{m/s}$ and $a = -2\\,\\text{m/s}^2$, the particle is speeding up in the negative direction.",
          "Retardation specifically means $a$ opposes $v$, not necessarily $a < 0$."
        ],
        {
          formulas: [f("Speeding Up", "\\vec{v}\\cdot\\vec{a} > 0"), f("Slowing Down", "\\vec{v}\\cdot\\vec{a} < 0")],
          trap: "Equating negative acceleration with deceleration without checking the sign of velocity.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Concept"]
        }
      ),
      fc(
        "Constant Acceleration Equations",
        "Kinematics Equations",
        "List all 5 standard equations for uniformly accelerated rectilinear motion.",
        "$v = u + at$, $s = ut + \\frac{1}{2}at^2$, $v^2 = u^2 + 2as$, $s = \\left(\\frac{u+v}{2}\\right)t$, and $s_n = u + \\frac{a}{2}(2n - 1)$.",
        [
          "Valid ONLY when acceleration $\\vec{a}$ is strictly constant in both magnitude and direction.",
          "All quantities ($u, v, a, s$) are signed 1D vectors; fix one positive direction first.",
          "$s_n$ is the displacement in the $n^{\\text{th}}$ second (between $t = n - 1$ and $t = n$)."
        ],
        {
          formulas: [f("Displacement", "s = ut + \\frac{1}{2}at^2"), f("Velocity-Position", "v^2 - u^2 = 2as"), f("nth Second", "s_n = u + \\frac{a}{2}(2n - 1)")],
          trap: "Applying $v^2 = u^2 + 2as$ when acceleration depends on time or position.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "Core"]
        }
      ),
      fc(
        "Stopping Distance & Reaction Time",
        "Kinematics Applications",
        "How does stopping distance scale with initial speed $u$, and how does reaction time $t_r$ modify it?",
        "Under constant braking retardation $a$, braking distance $d_b = \\frac{u^2}{2a} \\propto u^2$, and total stopping distance with reaction time $t_r$ is $d = ut_r + \\frac{u^2}{2a}$.",
        [
          "Doubling speed quadruples braking distance ($4\\times$) if reaction time is zero.",
          "During reaction time $t_r$, the vehicle continues at constant speed $u$ ($a = 0$).",
          "Braking time $t_b = \\frac{u}{a}$ scales linearly with $u$."
        ],
        {
          formulas: [f("Braking Distance", "d_b = \\frac{u^2}{2a}"), f("Total Stopping Distance", "d = u t_r + \\frac{u^2}{2a}")],
          trap: "Forgetting that deceleration does not start until after reaction time $t_r$ elapses.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Formula", "NCERT"]
        }
      ),
      fc(
        "Midpoint Speed Shortcut",
        "Kinematics Equations",
        "A particle accelerates uniformly from speed $u$ to $v$ over distance $s$. What is its speed at the midpoint $s/2$?",
        "The midpoint speed is $v_{\\text{mid}} = \\sqrt{\\frac{u^2 + v^2}{2}}$ (RMS of $u$ and $v$), independent of $a$ and $s$.",
        [
          "Derived from $v_{\\text{mid}}^2 - u^2 = 2a(s/2)$ and $v^2 - v_{\\text{mid}}^2 = 2a(s/2)$.",
          "At the half-time instant ($t/2$), the speed is the arithmetic mean $\\frac{u + v}{2}$.",
          "Since $\\text{RMS} \\ge \\text{AM}$, midpoint speed is always greater than half-time speed for $u \\ne v$."
        ],
        {
          formulas: [f("Spatial Midpoint Speed", "v_{\\text{mid}} = \\sqrt{\\frac{u^2 + v^2}{2}}"), f("Temporal Midpoint Speed", "v_{t/2} = \\frac{u + v}{2}")],
          trap: "Confusing midpoint of distance ($\\sqrt{(u^2+v^2)/2}$) with midpoint of time ($(u+v)/2$).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortcut", "PYQ"]
        }
      ),
      fc(
        "Vertical Projection Upward",
        "Motion Under Gravity",
        "For a body thrown vertically upward with speed $u$ (no air resistance), find $H_{\\max}$, $t_{\\text{up}}$, and total flight time $T$.",
        "$H_{\\max} = \\frac{u^2}{2g}$, $t_{\\text{up}} = t_{\\text{down}} = \\frac{u}{g}$, and total time of flight $T = \\frac{2u}{g}$.",
        [
          "At the highest point, velocity $v = 0$, but acceleration is STILL $g$ downward (never zero!).",
          "Speed at any given height is identical while going up and coming down.",
          "If a body crosses height $h$ at instants $t_1$ and $t_2$, then $t_1 + t_2 = \\frac{2u}{g}$ and $h = \\frac{1}{2}g t_1 t_2$."
        ],
        {
          formulas: [f("Max Height", "H_{\\max} = \\frac{u^2}{2g}"), f("Flight Time", "T = \\frac{2u}{g}"), f("Two-Time Height", "h = \\frac{1}{2} g t_1 t_2")],
          trap: "Saying acceleration is zero at the highest point of vertical throw.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "Gravity"]
        }
      ),
      fc(
        "Galileo's Law of Odd Numbers",
        "Motion Under Gravity",
        "For a particle starting from rest with constant acceleration, what are the ratios of distances in equal time intervals and times for equal distances?",
        "Distances in successive equal time intervals follow $1 : 3 : 5 : 7 : \\dots$, while times for successive equal distances follow $1 : (\\sqrt{2}-1) : (\\sqrt{3}-\\sqrt{2}) : \\dots$.",
        [
          "Applies to ANY motion from rest ($u = 0$) with constant acceleration, not just free fall.",
          "Total distance in $n$ intervals scales as $1 : 4 : 9 : 16 : \\dots$ ($\\propto n^2$).",
          "In free fall, distance covered in the last $1\\,\\text{s}$ before hitting ground equals $g(2T - 1)/2$."
        ],
        {
          formulas: [f("Equal Time Ratio", "\\Delta s_1 : \\Delta s_2 : \\Delta s_3 = 1 : 3 : 5"), f("Equal Distance Time Ratio", "\\Delta t_1 : \\Delta t_2 : \\Delta t_3 = 1 : (\\sqrt{2}-1) : (\\sqrt{3}-\\sqrt{2})")],
          trap: "Applying $1:3:5$ when initial velocity $u \\ne 0$.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Shortcut", "NCERT"]
        }
      ),
      fc(
        "Vertical Throw with Air Drag",
        "Motion Under Gravity",
        "With constant air resistance producing deceleration $a_d$, compare ascent time $t_{\\text{up}}$ and descent time $t_{\\text{down}}$.",
        "Ascent has net downward acceleration $g + a_d$, while descent has $g - a_d$, so $t_{\\text{down}} > t_{\\text{up}}$ and return speed $v_f < u$.",
        [
          "$H_{\\max} = \\frac{u^2}{2(g + a_d)}$, which is smaller than the vacuum height $\\frac{u^2}{2g}$.",
          "Ratio of times: $\\frac{t_{\\text{up}}}{t_{\\text{down}}} = \\sqrt{\\frac{g - a_d}{g + a_d}} < 1$.",
          "Air drag always opposes instantaneous velocity: downward during ascent, upward during descent."
        ],
        {
          formulas: [f("Ascent vs Descent Time", "\\frac{t_{\\text{up}}}{t_{\\text{down}}} = \\sqrt{\\frac{g - a_d}{g + a_d}}"), f("Return Speed", "v_f = u\\sqrt{\\frac{g - a_d}{g + a_d}}")],
          trap: "Assuming air drag acts downward during descent too.",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["Concept", "JEE Adv"]
        }
      ),
      fc(
        "Tower Throw Time Relation",
        "Motion Under Gravity",
        "From a tower of height $H$, stones thrown up with $u$, thrown down with $u$, and dropped from rest hit ground in $t_1, t_2, t_0$. Relate them.",
        "$t_0 = \\sqrt{t_1 t_2}$, tower height $H = \\frac{1}{2}g t_1 t_2$, and initial speed $u = \\frac{g(t_1 - t_2)}{2}$.",
        [
          "Taking downward as positive: $H = -ut_1 + \\frac{1}{2}gt_1^2$ and $H = ut_2 + \\frac{1}{2}gt_2^2$.",
          "Eliminating $u$ gives $H = \\frac{1}{2}g t_1 t_2 = \\frac{1}{2}g t_0^2 \\implies t_0 = \\sqrt{t_1 t_2}$.",
          "Works for any height $H$ and any launch speed $u$ (ignoring air drag)."
        ],
        {
          formulas: [f("Drop Time", "t_0 = \\sqrt{t_1 t_2}"), f("Tower Height", "H = \\frac{1}{2}g t_1 t_2"), f("Launch Speed", "u = \\frac{g(t_1 - t_2)}{2}")],
          trap: "Using $t_0 = (t_1 + t_2)/2$ instead of the geometric mean $\\sqrt{t_1 t_2}$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortcut", "PYQ"]
        }
      ),
      fc(
        "Position-Time ($x$-$t$) Graph",
        "Kinematic Graphs",
        "What do the slope and concavity of a position-time ($x$-$t$) graph represent?",
        "Slope $\\frac{dx}{dt}$ gives instantaneous velocity $v$, and concavity $\\frac{d^2 x}{dt^2}$ gives the sign of acceleration $a$.",
        [
          "Concave UP ($\\cup$) means $a > 0$; concave DOWN ($\\cap$) means $a < 0$; straight line means $a = 0$.",
          "A turning point (local max or min) on an $x$-$t$ graph means instantaneous $v = 0$ and direction reversal.",
          "The chord joining two points gives average velocity; a single particle cannot have two positions at the same $t$."
        ],
        {
          formulas: [f("Slope", "\\tan\\theta = \\frac{dx}{dt} = v"), f("Concavity", "\\frac{d^2 x}{dt^2} = a")],
          trap: "Drawing a vertical line or backward-looping curve on an $x$-$t$ graph (physically impossible).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Graphs"]
        }
      ),
      fc(
        "Velocity-Time ($v$-$t$) Graph",
        "Kinematic Graphs",
        "How do you extract acceleration, displacement, and total distance from a $v$-$t$ graph?",
        "Slope gives acceleration $a = \\frac{dv}{dt}$, signed area gives displacement $\\Delta x$, and sum of absolute areas gives total distance.",
        [
          "Where the $v$-$t$ curve crosses the time axis ($v = 0$), the particle reverses direction.",
          "A straight line $v$-$t$ graph implies constant acceleration.",
          "The area under an $a$-$t$ graph gives change in velocity $\\Delta v = v_f - v_i$ (NOT final velocity $v_f$ unless $v_i = 0$)."
        ],
        {
          formulas: [f("Displacement", "\\Delta x = \\int_{t_1}^{t_2} v\\,dt"), f("Distance", "d = \\int_{t_1}^{t_2} |v|\\,dt"), f("Velocity Change", "\\Delta v = \\int_{t_1}^{t_2} a\\,dt")],
          trap: "Reading the area under an $a$-$t$ graph as final velocity instead of $\\Delta v = v_f - v_i$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Graphs", "High-Yield"]
        }
      ),
      fc(
        "Non-Standard Graphs ($a$-$x$ & $v$-$x$)",
        "Kinematic Graphs",
        "What do the area under an $a$-$x$ graph and the slope of a $v$-$x$ graph give?",
        "Area under $a$-$x$ graph equals $\\frac{v^2 - u^2}{2}$, and on a $v$-$x$ graph acceleration is $a = v \\times (\\text{slope}) = v\\frac{dv}{dx}$.",
        [
          "Since $a\\,dx = v\\,dv$, integrating gives $\\int_{x_1}^{x_2} a\\,dx = \\frac{v_2^2 - v_1^2}{2}$.",
          "On a $v^2$-$x$ graph, the slope equals $2a$ (so a straight line means constant acceleration).",
          "On a $v$-$x$ graph, if $v$ decreases linearly with $x$, acceleration is negative and decreases in magnitude as $v \\to 0$."
        ],
        {
          formulas: [f("Area under a-x", "\\int_{x_1}^{x_2} a\\,dx = \\frac{v_2^2 - v_1^2}{2}"), f("From v-x Graph", "a = v\\frac{dv}{dx}")],
          trap: "Taking the slope of a $v$-$x$ graph directly as acceleration instead of multiplying by $v$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Graphs", "JEE Main"]
        }
      ),
      fc(
        "1D Relative Motion & Overtaking",
        "Relative Motion in 1D",
        "How do relative velocity and relative acceleration simplify 1D chasing and free-fall meeting problems?",
        "Write $v_{AB} = v_A - v_B$ and $a_{AB} = a_A - a_B$; for two bodies both in free fall, $a_{AB} = (-g) - (-g) = 0$.",
        [
          "If body A is dropped from height $h$ and body B is thrown up with $u$ simultaneously, they meet at $t = \\frac{h}{u}$.",
          "Minimum separation during a chase occurs when $v_{\\text{rel}} = 0$ (both speeds become equal).",
          "To just avoid collision with a slower car ahead (distance $d$, deceleration $a$), require $v_{\\text{rel}}^2 \\le 2ad$."
        ],
        {
          formulas: [f("Relative Kinematics", "s_{AB} = u_{AB}t + \\frac{1}{2}a_{AB}t^2"), f("Free-Fall Meeting Time", "t = \\frac{h}{u}"), f("No-Collision Limit", "a_{\\min} = \\frac{(v_1 - v_2)^2}{2d}")],
          trap: "Forgetting that $a_{AB} = 0$ for any two objects simultaneously moving under gravity alone.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Relative Motion"]
        }
      )
    ],
    notes: [
      note(
        "Distance, Displacement & Average Speed",
        [
          "Position is defined relative to an origin; displacement $\\Delta x = x_f - x_i$ is signed, whereas distance is total path length ($\\ge |\\Delta x|$).",
          "Average velocity $\\vec{v}_{\\text{avg}} = \\frac{\\Delta \\vec{r}}{\\Delta t}$ depends only on endpoints; average speed $= \\frac{\\text{Total Distance}}{\\Delta t} \\ge |\\vec{v}_{\\text{avg}}|$.",
          "For two equal distance segments with speeds $v_1, v_2$: $v_{\\text{avg}} = \\frac{2v_1 v_2}{v_1 + v_2}$ (harmonic mean).",
          "For two equal time intervals with speeds $v_1, v_2$: $v_{\\text{avg}} = \\frac{v_1 + v_2}{2}$ (arithmetic mean).",
          "Always split distance calculations at instants where velocity becomes zero ($v = 0$) and changes sign.",
          "Instantaneous speed always equals the magnitude of instantaneous velocity: $|\\vec{v}| = \\frac{ds}{dt}$."
        ],
        {
          highYield: true,
          values: [v("Unidirectional Rule", "Distance = |Displacement| only if v never changes sign"), v("AM-HM Order", "Equal-time avg speed >= Equal-distance avg speed")],
          formulas: [f("Harmonic Mean", "v_{\\text{avg}} = \\frac{2v_1 v_2}{v_1 + v_2}"), f("Arithmetic Mean", "v_{\\text{avg}} = \\frac{v_1 + v_2}{2}")]
        }
      ),
      note(
        "Calculus in 1D Kinematics",
        [
          "Differentiation moves forward: $x(t) \\xrightarrow{d/dt} v(t) \\xrightarrow{d/dt} a(t)$.",
          "Integration moves backward: $a(t) \\xrightarrow{\\int dt} \\Delta v$, and $v(t) \\xrightarrow{\\int dt} \\Delta x$.",
          "When acceleration is given as $a(x)$, separate variables using $v\\,dv = a(x)\\,dx \\implies \\frac{v^2 - u^2}{2} = \\int_{x_0}^{x} a(x)\\,dx$.",
          "When time is given as $t = f(x)$, compute $v = (dt/dx)^{-1}$ and $a = -v^3 (d^2 t / dx^2)$.",
          "Speed increases if $v \\cdot a > 0$ (same sign) and decreases if $v \\cdot a < 0$ (opposite signs).",
          "At an extreme position ($x_{\\max}$ or $x_{\\min}$), $v = 0$; at maximum velocity, $a = 0$."
        ],
        {
          highYield: true,
          values: [v("Turning Point", "v = 0 and v changes sign"), v("Max Speed Condition", "dv/dt = a = 0")],
          formulas: [f("Spatial Chain Rule", "a = v\\frac{dv}{dx}"), f("Integral Form", "\\frac{v^2 - u^2}{2} = \\int_{x_1}^{x_2} a\\,dx")]
        }
      ),
      note(
        "Uniformly Accelerated Motion (Constant a)",
        [
          "Pick one positive axis before plugging values into $v = u + at$, $s = ut + \\frac{1}{2}at^2$, and $v^2 = u^2 + 2as$.",
          "Average velocity under constant $a$ is simply $\\frac{u + v}{2}$, giving $s = \\left(\\frac{u + v}{2}\\right)t$.",
          "Displacement in the $n^{\\text{th}}$ second is $s_n = u + \\frac{a}{2}(2n - 1)$ (check for velocity reversal inside that second!).",
          "Speed at the spatial midpoint of a segment is $v_{\\text{mid}} = \\sqrt{\\frac{u^2 + v^2}{2}}$ (RMS speed).",
          "Braking distance from speed $u$ under constant deceleration $a$ is $d_b = \\frac{u^2}{2a}$; add $ut_r$ for human reaction time $t_r$.",
          "If a body accelerates from rest at $\\alpha$ then decelerates at $\\beta$ to rest in total time $T$: $v_{\\max} = \\frac{\\alpha\\beta T}{\\alpha + \\beta}$ and $S = \\frac{\\alpha\\beta T^2}{2(\\alpha + \\beta)}$."
        ],
        {
          highYield: true,
          values: [v("Max Velocity (Alpha-Beta)", "v_max = (alpha * beta * T) / (alpha + beta)"), v("Total Distance (Alpha-Beta)", "S = (alpha * beta * T^2) / (2(alpha + beta))")],
          formulas: [f("nth Second", "s_n = u + \\frac{a}{2}(2n - 1)"), f("Midpoint Speed", "v_{\\text{mid}} = \\sqrt{\\frac{u^2 + v^2}{2}}")]
        }
      ),
      note(
        "Free Fall & Vertical Projection",
        [
          "Near Earth's surface (no air drag), every body has downward acceleration $g \\approx 9.8\\,\\text{m/s}^2$ (often $10\\,\\text{m/s}^2$ in JEE) independent of mass.",
          "For upward throw at speed $u$: $H_{\\max} = \\frac{u^2}{2g}$, $t_{\\text{up}} = t_{\\text{down}} = \\frac{u}{g}$, and $T = \\frac{2u}{g}$.",
          "From rest ($u = 0$), distances in consecutive equal time intervals obey Galileo's odd ratio $1 : 3 : 5 : 7$.",
          "Crossing the same height $h$ at times $t_1$ and $t_2$ gives $T = t_1 + t_2$ and $h = \\frac{1}{2}g t_1 t_2$.",
          "From a tower of height $H$: throwing up ($t_1$), throwing down ($t_2$), and dropping ($t_0$) satisfy $t_0 = \\sqrt{t_1 t_2}$ and $H = \\frac{1}{2}gt_1 t_2$.",
          "With constant air drag $a_d$: $a_{\\text{up}} = g + a_d$ and $a_{\\text{down}} = g - a_d$, so $t_{\\text{down}} > t_{\\text{up}}$ and return speed $< u$."
        ],
        {
          highYield: true,
          values: [v("Standard g", "9.8 m/s^2 (or 10 m/s^2 when stated)"), v("Highest Point", "v = 0, a = g downward")],
          formulas: [f("Max Height", "H_{\\max} = \\frac{u^2}{2g}"), f("Tower Drop Time", "t_0 = \\sqrt{t_1 t_2}")]
        }
      ),
      note(
        "Standard Kinematic Graphs (x-t, v-t, a-t)",
        [
          "On an $x$-$t$ graph: tangent slope $= v$, secant slope $= v_{\\text{avg}}$, concave up ($\\cup$) $\\Rightarrow a > 0$, concave down ($\\cap$) $\\Rightarrow a < 0$.",
          "On a $v$-$t$ graph: slope $= a$, signed area $= \\Delta x$ (displacement), sum of $|\\text{area}| = \\text{distance}$.",
          "On an $a$-$t$ graph: signed area $= \\Delta v = v_f - v_i$ (always add $v_i$ to get $v_f$).",
          "Constant acceleration gives a parabolic $x$-$t$ curve, an inclined straight $v$-$t$ line, and a horizontal $a$-$t$ line.",
          "Impossible graphs: vertical tangent on $x$-$t$ (infinite speed), negative distance/speed on distance-time or speed-time plots, or multi-valued $x(t)$."
        ],
        {
          highYield: true,
          values: [v("x-t Slope", "Instantaneous velocity v"), v("v-t Area", "Signed = displacement; Unsigned = distance")],
          formulas: [f("Displacement", "\\Delta x = \\int v\\,dt"), f("Velocity Change", "\\Delta v = \\int a\\,dt")]
        }
      ),
      note(
        "Non-Standard Graphs (a-x, v-x, v^2-x)",
        [
          "Area under an $a$-$x$ graph equals $\\frac{v^2 - u^2}{2}$ because $\\int a\\,dx = \\int v\\,dv$.",
          "From a $v$-$x$ graph, acceleration at any point is $a = v \\cdot \\frac{dv}{dx}$ (value times slope).",
          "A linear $v$-$x$ graph ($v = mx + c$) yields $a = m(mx + c)$, which is NOT constant acceleration.",
          "A straight line on a $v^2$-$x$ graph DOES represent constant acceleration with $a = \\frac{1}{2}(\\text{slope})$.",
          "For $1/v$ vs $x$ graph, the area under the curve equals elapsed time $\\Delta t = \\int \\frac{dx}{v}$."
        ],
        {
          highYield: false,
          values: [v("v^2-x Slope", "Equals 2a"), v("1/v vs x Area", "Equals time elapsed delta t")],
          formulas: [f("a-x Area", "\\int_{x_1}^{x_2} a\\,dx = \\frac{v_2^2 - v_1^2}{2}"), f("Time Integral", "\\Delta t = \\int_{x_1}^{x_2} \\frac{dx}{v}")]
        }
      ),
      note(
        "1D Relative Velocity & Chase Problems",
        [
          "Define relative quantities as $x_{AB} = x_A - x_B$, $v_{AB} = v_A - v_B$, and $a_{AB} = a_A - a_B$.",
          "When both bodies have constant accelerations, $s_{AB} = u_{AB}t + \\frac{1}{2}a_{AB}t^2$ solves overtaking in one step.",
          "For two bodies in free fall simultaneously, $a_{\\text{rel}} = 0$, so their relative motion is uniform straight-line motion.",
          "In a chase where the rear car brakes to avoid hitting a slower front car separated by $d$, minimum deceleration is $a_{\\min} = \\frac{(v_1 - v_2)^2}{2d}$.",
          "Minimum separation between two vehicles on the same track always happens at the instant $v_A = v_B$ ($v_{\\text{rel}} = 0$)."
        ],
        {
          highYield: false,
          values: [v("Free-Fall Relative Accel", "a_rel = 0"), v("Closest Approach in 1D", "Occurs when v_A = v_B")],
          formulas: [f("Relative Velocity", "v_{AB} = v_A - v_B"), f("No-Collision Deceleration", "a_{\\min} = \\frac{(v_1 - v_2)^2}{2d}")]
        }
      )
    ],
    mindMap: [
      branch("Core Definitions", "Scalar vs vector motion quantities", [
        ["Distance & Displacement", "Path length >= |delta r|; equal only without reversal", "\\text{Distance} \\ge |\\Delta \\vec{r}|", true],
        ["Average Speed", "HM for equal distances, AM for equal times", "v_{\\text{avg}} = \\frac{2v_1 v_2}{v_1 + v_2}", true],
        ["Calculus Forms", "Time and position derivatives of motion", "a = \\frac{dv}{dt} = v\\frac{dv}{dx}", true]
      ]),
      branch("Constant Acceleration", "Equations valid strictly for constant a", [
        ["Core 3 Equations", "Links u, v, a, t, and signed displacement s", "v^2 = u^2 + 2as", true],
        ["nth Second Formula", "Displacement between t = n-1 and t = n", "s_n = u + \\frac{a}{2}(2n-1)", false],
        ["Midpoint Speed", "RMS speed at halfway distance s/2", "v_{\\text{mid}} = \\sqrt{\\frac{u^2+v^2}{2}}", true],
        ["Stopping Distance", "Braking distance scales as u^2 plus reaction drift", "d = u t_r + \\frac{u^2}{2a}", false]
      ]),
      branch("Motion Under Gravity", "Vertical 1D motion with a = -g", [
        ["Upward Throw", "Symmetric ascent & descent in vacuum", "H_{\\max} = \\frac{u^2}{2g}", true],
        ["Galileo Odd Ratio", "Successive equal-time distances from rest: 1:3:5:7", "", false],
        ["Tower Relation", "Drop time is geometric mean of up/down throw times", "t_0 = \\sqrt{t_1 t_2}", true],
        ["With Air Drag", "a_up = g + a_d, a_down = g - a_d => t_down > t_up", "", false]
      ]),
      branch("Kinematic Graphs", "Slopes and areas across graph types", [
        ["x-t Graph", "Slope = v, concavity = sign of a", "v = \\frac{dx}{dt}", false],
        ["v-t Graph", "Slope = a, signed area = displacement, |area| = distance", "\\Delta x = \\int v\\,dt", true],
        ["a-x & v-x Graphs", "Area of a-x is (v^2-u^2)/2; a = v(dv/dx)", "\\int a\\,dx = \\frac{v^2-u^2}{2}", true]
      ]),
      branch("1D Relative Motion", "Frame transformation along a line", [
        ["Relative Equations", "Subtract positions, velocities, accelerations", "v_{AB} = v_A - v_B", false],
        ["Chase & Free Fall", "a_rel = 0 in free fall; min gap when v_rel = 0", "t = \\frac{h}{u}", true]
      ])
    ]
  },

  {
    slug: "motion-in-a-plane",
    overview: "2D vectors, ground and inclined-plane projectiles, 2D relative velocity (river-boat, rain-man, closest approach), and circular kinematics.",
    flashcards: [
      fc(
        "Vector Addition & Resultant Bounds",
        "Vector Algebra",
        "State the magnitude and direction of $\\vec{R} = \\vec{A} + \\vec{B}$ and its minimum/maximum bounds.",
        "$R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}$, $\\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}$, and $|A - B| \\le R \\le A + B$.",
        [
          "$\\theta$ is the angle between the tails of $\\vec{A}$ and $\\vec{B}$; $\\alpha$ is the angle of $\\vec{R}$ with $\\vec{A}$.",
          "For equal magnitudes $A = B = a$: $|\\vec{A} + \\vec{B}| = 2a\\cos(\\theta/2)$ and $|\\vec{A} - \\vec{B}| = 2a\\sin(\\theta/2)$.",
          "Three vectors can sum to zero iff they satisfy the triangle inequality ($A + B \\ge C$)."
        ],
        {
          formulas: [f("Resultant", "R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}"), f("Equal Magnitude Sum", "|\\vec{A}+\\vec{B}| = 2a\\cos\\frac{\\theta}{2}"), f("Equal Magnitude Diff", "|\\vec{A}-\\vec{B}| = 2a\\sin\\frac{\\theta}{2}")],
          trap: "Using head-to-tail interior angle instead of the tail-to-tail angle $\\theta$ in $\\cos\\theta$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Vectors", "Formula"]
        }
      ),
      fc(
        "Dot Product & Projection",
        "Vector Products",
        "How do you find the angle between two vectors and the projection of $\\vec{A}$ onto $\\vec{B}$?",
        "$\\cos\\theta = \\frac{\\vec{A}\\cdot\\vec{B}}{AB}$ and the scalar projection of $\\vec{A}$ along $\\vec{B}$ is $\\vec{A}\\cdot\\hat{B} = \\frac{\\vec{A}\\cdot\\vec{B}}{B}$.",
        [
          "$\\vec{A}\\cdot\\vec{B} = A_x B_x + A_y B_y + A_z B_z$ (commutative scalar).",
          "Two non-zero vectors are perpendicular iff $\\vec{A}\\cdot\\vec{B} = 0$.",
          "Vector component of $\\vec{A}$ parallel to $\\vec{B}$ is $(\\vec{A}\\cdot\\hat{B})\\hat{B}$."
        ],
        {
          formulas: [f("Dot Product", "\\vec{A}\\cdot\\vec{B} = AB\\cos\\theta"), f("Projection", "\\text{Proj}_{\\vec{B}}\\vec{A} = \\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|}")],
          trap: "Dividing by $|\\vec{A}|$ instead of $|\\vec{B}|$ when asked for projection of $\\vec{A}$ on $\\vec{B}$.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Vectors"]
        }
      ),
      fc(
        "Cross Product & Lami's Theorem",
        "Vector Products",
        "What are the geometric meaning of $|\\vec{A}\\times\\vec{B}|$ and Lami's theorem for 3 concurrent forces?",
        "$|\\vec{A}\\times\\vec{B}| = AB\\sin\\theta$ equals the parallelogram area (triangle area $= \\frac{1}{2}|\\vec{A}\\times\\vec{B}|$); Lami's theorem states $\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}$.",
        [
          "Cross product is anti-commutative: $\\vec{A}\\times\\vec{B} = -(\\vec{B}\\times\\vec{A})$.",
          "Two non-zero vectors are parallel/anti-parallel iff $\\vec{A}\\times\\vec{B} = \\vec{0}$.",
          "Unit vector perpendicular to both $\\vec{A}$ and $\\vec{B}$ is $\\pm\\frac{\\vec{A}\\times\\vec{B}}{|\\vec{A}\\times\\vec{B}|}$."
        ],
        {
          formulas: [f("Cross Magnitude", "|\\vec{A}\\times\\vec{B}| = AB\\sin\\theta"), f("Lami's Theorem", "\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}")],
          trap: "Forgetting the factor of $\\frac{1}{2}$ when computing the area of a triangle from $|\\vec{A}\\times\\vec{B}|$.",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["Vectors", "Equilibrium"]
        }
      ),
      fc(
        "Ground-to-Ground Projectile Core",
        "Projectile Motion",
        "Write Time of Flight $T$, Max Height $H$, and Horizontal Range $R$ for launch speed $u$ at angle $\\theta$.",
        "$T = \\frac{2u\\sin\\theta}{g}$, $H = \\frac{u^2\\sin^2\\theta}{2g}$, and $R = \\frac{u^2\\sin 2\\theta}{g} = \\frac{2 u_x u_y}{g}$.",
        [
          "Horizontal motion has $a_x = 0 \\implies v_x = u\\cos\\theta$ stays constant throughout.",
          "At the highest point, speed is minimum ($v = u\\cos\\theta$), KE $= K_0\\cos^2\\theta$, and $\\vec{v} \\perp \\vec{g}$.",
          "Maximum range on level ground is $R_{\\max} = \\frac{u^2}{g}$ at $\\theta = 45^\\circ$, where $H = \\frac{R_{\\max}}{4}$."
        ],
        {
          formulas: [f("Time of Flight", "T = \\frac{2u\\sin\\theta}{g}"), f("Max Height", "H = \\frac{u^2\\sin^2\\theta}{2g}"), f("Range", "R = \\frac{u^2\\sin 2\\theta}{g}")],
          trap: "Saying velocity or kinetic energy is zero at the highest point of a projectile.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "High-Yield"]
        }
      ),
      fc(
        "Complementary Angles & R-H Relation",
        "Projectile Motion",
        "List the exact identities linking $R$, $H$, and complementary launch angles $\\theta$ and $90^\\circ - \\theta$.",
        "$R\\tan\\theta = 4H$, same range $R$ for both angles, $R = 4\\sqrt{H_1 H_2}$, $H_1 + H_2 = \\frac{u^2}{2g}$, and $T_1 T_2 = \\frac{2R}{g}$.",
        [
          "Ratio of max heights for complementary angles: $\\frac{H_1}{H_2} = \\tan^2\\theta$.",
          "Ratio of flight times: $\\frac{T_1}{T_2} = \\tan\\theta$.",
          "If $R = H$, then $\\tan\\theta = 4 \\implies \\theta = \\tan^{-1}(4) \\approx 76^\\circ$."
        ],
        {
          formulas: [f("R-H Identity", "R\\tan\\theta = 4H"), f("Complementary Heights", "R = 4\\sqrt{H_1 H_2}"), f("Time Product", "T_1 T_2 = \\frac{2R}{g}")],
          trap: "Thinking $R = H$ occurs at $45^\\circ$; at $45^\\circ$, $R = 4H$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortcut", "PYQ"]
        }
      ),
      fc(
        "Equation of Trajectory",
        "Projectile Motion",
        "Write both standard forms of the projectile trajectory equation $y(x)$.",
        "$y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}$ and the range form $y = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)$.",
        [
          "Comparing $y = ax - bx^2$ directly gives $\\tan\\theta = a$, $R = \\frac{a}{b}$, and $H = \\frac{a^2}{4b}$.",
          "If a projectile passes through $(x, y)$ on its way up and $(R-x, y)$ on its way down, both heights are equal.",
          "The range form $y = x\\tan\\theta(1 - x/R)$ solves wall-clearance problems without finding $u$."
        ],
        {
          formulas: [f("Standard Form", "y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta}"), f("Range Form", "y = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)")],
          trap: "Forgetting $\\cos^2\\theta$ in the denominator of the $x^2$ term.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "JEE Main"]
        }
      ),
      fc(
        "Velocity Angle & Radius of Curvature",
        "Projectile Motion",
        "Find the instantaneous velocity direction $\\beta$ and radius of curvature $R_c$ at any point on a projectile's path.",
        "$\\tan\\beta = \\frac{u\\sin\\theta - gt}{u\\cos\\theta}$, $v = \\frac{u\\cos\\theta}{\\cos\\beta}$, and $R_c = \\frac{v^2}{a_\\perp} = \\frac{v^2}{g\\cos\\beta}$.",
        [
          "At the highest point ($\\beta = 0$): $R_{c,\\min} = \\frac{u^2\\cos^2\\theta}{g}$.",
          "At the point of launch ($\\beta = \\theta$): $R_c = \\frac{u^2}{g\\cos\\theta}$.",
          "Velocity becomes perpendicular to initial velocity at $t = \\frac{u}{g\\sin\\theta}$ (only possible if $\\theta > 45^\\circ$ before hitting ground, wait: $t < T = \\frac{2u\\sin\\theta}{g} \\iff \\sin^2\\theta > \\frac{1}{2} \\iff \\theta > 45^\\circ$)."
        ],
        {
          formulas: [f("Radius of Curvature", "R_c = \\frac{v^2}{g\\cos\\beta}"), f("At Apex", "R_{c,\\min} = \\frac{u^2\\cos^2\\theta}{g}"), f("Perpendicular Velocity Time", "t = \\frac{u}{g\\sin\\theta}")],
          trap: "Dividing $v^2$ by $g$ instead of the normal component $a_\\perp = g\\cos\\beta$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["JEE Adv", "Concept"]
        }
      ),
      fc(
        "Horizontal Projectile from Height h",
        "Projectile Motion",
        "A body is projected horizontally with speed $u$ from height $h$. Find $T$, range $R$, and impact speed $v$.",
        "$T = \\sqrt{\\frac{2h}{g}}$ (independent of $u$), $R = u\\sqrt{\\frac{2h}{g}}$, and $v = \\sqrt{u^2 + 2gh}$.",
        [
          "A dropped ball and a horizontally thrown ball from the same height hit the ground simultaneously.",
          "Angle of velocity with horizontal at time $t$ is $\\tan\\beta = \\frac{gt}{u}$.",
          "Trajectory equation (downward $y$ positive): $y = \\frac{gx^2}{2u^2}$."
        ],
        {
          formulas: [f("Flight Time", "T = \\sqrt{\\frac{2h}{g}}"), f("Horizontal Range", "R = u\\sqrt{\\frac{2h}{g}}"), f("Impact Speed", "v = \\sqrt{u^2 + 2gh}")],
          trap: "Assuming a faster horizontal launch stays in the air longer.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Formula"]
        }
      ),
      fc(
        "Projectile Up an Inclined Plane",
        "Inclined Plane Projectile",
        "For a projectile launched at angle $\\alpha$ above an incline of angle $\\beta$, find $T$, $R$, and $R_{\\max}$.",
        "$T = \\frac{2u\\sin\\alpha}{g\\cos\\beta}$, $R = \\frac{u^2}{g\\cos^2\\beta}[\\sin(2\\alpha + \\beta) - \\sin\\beta]$, and $R_{\\max} = \\frac{u^2}{g(1 + \\sin\\beta)}$ at $\\alpha = \\frac{\\pi}{4} - \\frac{\\beta}{2}$.",
        [
          "Resolve axes ALONG the incline ($a_x = -g\\sin\\beta$) and PERPENDICULAR to it ($a_y = -g\\cos\\beta$).",
          "For down the incline, replace $\\beta \\to -\\beta$: $R_{\\max,\\text{down}} = \\frac{u^2}{g(1 - \\sin\\beta)}$ at $\\alpha = \\frac{\\pi}{4} + \\frac{\\beta}{2}$.",
          "Optimal launch direction bisects the angle between the incline and the vertical."
        ],
        {
          formulas: [f("Time of Flight", "T = \\frac{2u\\sin\\alpha}{g\\cos\\beta}"), f("Max Range Up", "R_{\\max,\\text{up}} = \\frac{u^2}{g(1 + \\sin\\beta)}"), f("Max Range Down", "R_{\\max,\\text{down}} = \\frac{u^2}{g(1 - \\sin\\beta)}")],
          trap: "Measuring $\\alpha$ from the horizontal instead of from the inclined plane in these formulas.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["JEE Main", "Inclined"]
        }
      ),
      fc(
        "Perpendicular Strike on Incline",
        "Inclined Plane Projectile",
        "When does a projectile launched up an incline (angle $\\beta$) at angle $\\alpha$ to the incline strike the plane perpendicularly?",
        "It strikes perpendicularly when velocity along the incline becomes zero at $t = T$: $\\cot\\beta = 2\\tan\\alpha$.",
        [
          "Condition: $v_x(T) = u\\cos\\alpha - (g\\sin\\beta)T = 0$ with $T = \\frac{2u\\sin\\alpha}{g\\cos\\beta}$.",
          "Substituting $T$ directly gives $\\cos\\alpha = 2\\sin\\alpha\\tan\\beta \\implies \\cot\\beta = 2\\tan\\alpha$.",
          "If it strikes the incline horizontally, $v_y(\\text{ground}) = 0$ at $t = T$, giving $\\tan(\\alpha + \\beta) = 2\\tan\\beta$."
        ],
        {
          formulas: [f("Normal Strike Condition", "\\cot\\beta = 2\\tan\\alpha")],
          trap: "Confusing striking the incline perpendicularly with striking it horizontally.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["JEE Adv", "Shortcut"]
        }
      ),
      fc(
        "River-Boat: Shortest Time vs Shortest Path",
        "Relative Motion in 2D",
        "For river width $d$, boat speed $v_{br}$ in still water, and flow $v_r$, compare shortest time and shortest path crossings.",
        "Shortest time: aim perpendicular to banks, $t_{\\min} = \\frac{d}{v_{br}}$, drift $= v_r t_{\\min}$. Shortest path (zero drift, $v_{br} > v_r$): aim upstream at $\\sin\\theta = \\frac{v_r}{v_{br}}$, $t = \\frac{d}{\\sqrt{v_{br}^2 - v_r^2}}$.",
        [
          "Ground velocity of boat is $\\vec{v}_b = \\vec{v}_{br} + \\vec{v}_r$.",
          "Crossing time depends ONLY on the velocity component perpendicular to the river banks: $t = \\frac{d}{v_{br}\\cos\\theta}$.",
          "If $v_{br} < v_r$, zero drift is impossible; minimum drift $x_{\\min} = d\\frac{\\sqrt{v_r^2 - v_{br}^2}}{v_{br}}$ occurs at $\\sin\\theta = \\frac{v_{br}}{v_r}$ upstream."
        ],
        {
          formulas: [f("Shortest Time", "t_{\\min} = \\frac{d}{v_{br}}"), f("Zero Drift Angle", "\\sin\\theta = \\frac{v_r}{v_{br}}"), f("Min Drift (v_br < v_r)", "x_{\\min} = d\\frac{\\sqrt{v_r^2 - v_{br}^2}}{v_{br}}")],
          trap: "Putting $\\sin\\theta = v_r / v_{br}$ when $v_{br} < v_r$ (gives $\\sin\\theta > 1$, impossible!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Relative Motion", "High-Yield"]
        }
      ),
      fc(
        "Rain-Man Umbrella Rule",
        "Relative Motion in 2D",
        "How do you find the tilt angle of an umbrella for a person moving at $\\vec{v}_m$ in rain falling at $\\vec{v}_r$?",
        "Compute $\\vec{v}_{rm} = \\vec{v}_r - \\vec{v}_m$; hold the umbrella directly opposite to $\\vec{v}_{rm}$ (for vertical rain, $\\tan\\theta = \\frac{v_m}{v_r}$ forward of vertical).",
        [
          "Always write $\\vec{v}_r$ and $\\vec{v}_m$ in $\\hat{i}, \\hat{j}$ components before subtracting.",
          "If rain falls at an angle, $\\vec{v}_{rm}$ becomes vertical when the man's speed equals the horizontal component of rain velocity.",
          "The umbrella points along $-\\vec{v}_{rm}$ to intercept incoming raindrops."
        ],
        {
          formulas: [f("Relative Rain Velocity", "\\vec{v}_{rm} = \\vec{v}_r - \\vec{v}_m"), f("Vertical Rain Tilt", "\\tan\\theta = \\frac{v_m}{v_r}")],
          trap: "Adding $\\vec{v}_r + \\vec{v}_m$ instead of subtracting $\\vec{v}_r - \\vec{v}_m$.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Relative Motion"]
        }
      ),
      fc(
        "Closest Approach in 2D",
        "Relative Motion in 2D",
        "Two particles move with constant velocities $\\vec{v}_A, \\vec{v}_B$ from initial separation $\\vec{r}_0 = \\vec{r}_A - \\vec{r}_B$. Find $d_{\\min}$ and time $t$.",
        "Switch to B's rest frame: $t = -\\frac{\\vec{r}_0 \\cdot \\vec{v}_{AB}}{|\\vec{v}_{AB}|^2}$ (if $\\vec{r}_0\\cdot\\vec{v}_{AB} < 0$) and $d_{\\min} = \\frac{|\\vec{r}_0 \\times \\vec{v}_{AB}|}{|\\vec{v}_{AB}|}$.",
        [
          "At closest approach, relative position is perpendicular to relative velocity: $\\vec{r}_{AB} \\cdot \\vec{v}_{AB} = 0$.",
          "They collide iff $\\vec{v}_{AB}$ points directly opposite to $\\vec{r}_0$ ($d_{\\min} = 0$ and $\\vec{r}_0\\cdot\\vec{v}_{AB} < 0$).",
          "Works identically for two simultaneous projectiles since $\\vec{a}_{AB} = \\vec{g} - \\vec{g} = \\vec{0}$."
        ],
        {
          formulas: [f("Closest Distance", "d_{\\min} = \\frac{|\\vec{r}_0 \\times \\vec{v}_{AB}|}{|\\vec{v}_{AB}|}"), f("Time of Closest Approach", "t = -\\frac{\\vec{r}_0 \\cdot \\vec{v}_{AB}}{|\\vec{v}_{AB}|^2}")],
          trap: "Forgetting that if $\\vec{r}_0 \\cdot \\vec{v}_{AB} \\ge 0$, the particles are already moving apart and $d_{\\min} = |\\vec{r}_0|$ at $t = 0$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Relative Motion", "JEE Main"]
        }
      ),
      fc(
        "Simultaneous Projectile Collision",
        "Projectile Motion",
        "Under what condition do two projectiles launched simultaneously in the same vertical plane collide in mid-air?",
        "Since $\\vec{a}_{\\text{rel}} = \\vec{0}$, they collide iff their initial relative velocity $\\vec{v}_{12}$ is directed along the line joining 1 to 2 (i.e. $u_1\\sin\\theta_1 = u_2\\sin\\theta_2$ if launched from the same level).",
        [
          "In the frame of projectile 2, projectile 1 moves in a straight line at constant velocity $\\vec{v}_1 - \\vec{v}_2$.",
          "If launched from same horizontal ground separated by $d$: $u_1\\sin\\theta_1 = u_2\\sin\\theta_2$ and $t_{\\text{collide}} = \\frac{d}{u_1\\cos\\theta_1 + u_2\\cos\\theta_2}$.",
          "For hunter-monkey problem: always aim straight at the monkey's initial position because both fall by $\\frac{1}{2}gt^2$."
        ],
        {
          formulas: [f("Same-Level Condition", "u_1\\sin\\theta_1 = u_2\\sin\\theta_2"), f("Collision Time", "t = \\frac{d}{u_1\\cos\\theta_1 + u_2\\cos\\theta_2}")],
          trap: "Trying to solve quadratic $y_1(t) = y_2(t)$ from scratch instead of using $\\vec{a}_{\\text{rel}} = \\vec{0}$.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Projectile", "Shortcut"]
        }
      ),
      fc(
        "Circular Motion Kinematics",
        "Circular Motion",
        "Distinguish centripetal ($a_c$), tangential ($a_t$), and total acceleration ($a_{\\text{net}}$) in circular motion of radius $R$.",
        "$a_c = \\frac{v^2}{R} = \\omega^2 R$ changes velocity DIRECTION (radially inward); $a_t = \\frac{dv}{dt} = \\alpha R$ changes SPEED (tangential); $a_{\\text{net}} = \\sqrt{a_c^2 + a_t^2}$.",
        [
          "In Uniform Circular Motion (UCM): $a_t = 0$, speed is constant, velocity & acceleration vectors continuously change direction.",
          "Angle $\\phi$ of $\\vec{a}_{\\text{net}}$ with radius satisfies $\\tan\\phi = \\frac{a_t}{a_c}$.",
          "Magnitude of velocity change in UCM over angle $\\Delta\\theta$ is $|\\Delta\\vec{v}| = 2v\\sin(\\Delta\\theta/2)$."
        ],
        {
          formulas: [f("Centripetal", "a_c = \\frac{v^2}{R} = \\omega^2 R"), f("Tangential", "a_t = \\frac{dv}{dt} = \\alpha R"), f("Net Acceleration", "a_{\\text{net}} = \\sqrt{a_c^2 + a_t^2}")],
          trap: "Confusing $\\left|\\frac{d\\vec{v}}{dt}\\right|$ (net acceleration $a_{\\text{net}}$) with $\\frac{d|\\vec{v}|}{dt}$ (tangential acceleration $a_t$).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Circular Motion", "Trap"]
        }
      ),
      fc(
        "Angular Velocity of a Moving Line",
        "Circular Motion",
        "How do you compute the angular velocity $\\omega$ of the line joining two moving particles A and B?",
        "$\\omega_{AB} = \\frac{v_{\\perp,\\text{rel}}}{r}$, where $v_{\\perp,\\text{rel}}$ is the component of $\\vec{v}_A - \\vec{v}_B$ perpendicular to the separation vector $\\vec{r}_{AB}$.",
        [
          "Vector relations in circular motion: $\\vec{v} = \\vec{\\omega}\\times\\vec{r}$ and $\\vec{a} = \\vec{\\alpha}\\times\\vec{r} + \\vec{\\omega}\\times(\\vec{\\omega}\\times\\vec{r})$.",
          "Angular velocity of a point on a circle about a point on the circumference is HALF its angular velocity about the center ($\\omega_{\\text{circum}} = \\frac{\\omega_{\\text{center}}}{2}$).",
          "Angular kinematics for constant $\\alpha$: $\\omega = \\omega_0 + \\alpha t$, $\\theta = \\omega_0 t + \\frac{1}{2}\\alpha t^2$, $\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$."
        ],
        {
          formulas: [f("Relative Angular Velocity", "\\omega_{AB} = \\frac{v_{\\perp,\\text{rel}}}{r}"), f("Vector Velocity", "\\vec{v} = \\vec{\\omega} \\times \\vec{r}")],
          trap: "Using total relative speed $v_{\\text{rel}}$ instead of only the perpendicular component $v_{\\perp,\\text{rel}}$.",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["Circular Motion", "JEE Adv"]
        }
      )
    ],
    notes: [
      note(
        "Vectors: Addition, Resolution & Products",
        [
          "Resultant of $\\vec{A}$ and $\\vec{B}$ at tail-to-tail angle $\\theta$: $R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}$, direction $\\tan\\alpha = \\frac{B\\sin\\theta}{A + B\\cos\\theta}$.",
          "Bounds: $|A - B| \\le |\\vec{A} + \\vec{B}| \\le A + B$; for $A = B = a$, $|\\vec{A}+\\vec{B}| = 2a\\cos(\\theta/2)$ and $|\\vec{A}-\\vec{B}| = 2a\\sin(\\theta/2)$.",
          "Unit vector along $\\vec{A}$ is $\\hat{A} = \\frac{\\vec{A}}{|\\vec{A}|}$; direction cosines satisfy $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$.",
          "Dot product: $\\vec{A}\\cdot\\vec{B} = AB\\cos\\theta = A_x B_x + A_y B_y + A_z B_z$; perpendicular iff $\\vec{A}\\cdot\\vec{B} = 0$.",
          "Cross product: $|\\vec{A}\\times\\vec{B}| = AB\\sin\\theta$ (parallelogram area); parallel iff $\\vec{A}\\times\\vec{B} = \\vec{0}$; direction via right-hand thumb rule.",
          "Lami's Theorem for 3 coplanar equilibrium forces: $\\frac{F_1}{\\sin\\alpha} = \\frac{F_2}{\\sin\\beta} = \\frac{F_3}{\\sin\\gamma}$."
        ],
        {
          highYield: true,
          values: [v("Direction Cosines", "l^2 + m^2 + n^2 = 1"), v("Triangle Area", "(1/2)|A x B|")],
          formulas: [f("Resultant", "R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}"), f("Projection", "\\text{Proj}_{\\vec{B}}\\vec{A} = \\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|}")]
        }
      ),
      note(
        "Ground-to-Ground Projectile Motion",
        [
          "Decompose into independent horizontal ($a_x = 0, v_x = u\\cos\\theta$) and vertical ($a_y = -g, v_y = u\\sin\\theta - gt$) motions.",
          "Core triad: $T = \\frac{2u\\sin\\theta}{g}$, $H = \\frac{u^2\\sin^2\\theta}{2g}$, and $R = \\frac{u^2\\sin 2\\theta}{g} = \\frac{2u_x u_y}{g}$.",
          "Maximum range is $R_{\\max} = \\frac{u^2}{g}$ at $\\theta = 45^\\circ$, giving $H = \\frac{R_{\\max}}{4}$ and $T = \\frac{\\sqrt{2}u}{g}$.",
          "Complementary angles $\\theta$ and $90^\\circ - \\theta$ produce identical range $R$, with $R = 4\\sqrt{H_1 H_2}$, $H_1 + H_2 = \\frac{u^2}{2g}$, and $T_1 T_2 = \\frac{2R}{g}$.",
          "Universal identity: $R\\tan\\theta = 4H$ (so $R = H \\implies \\tan\\theta = 4$).",
          "At highest point: speed $= u\\cos\\theta$, momentum $= mu\\cos\\theta$, kinetic energy $= K_0\\cos^2\\theta$, and potential energy $= K_0\\sin^2\\theta$."
        ],
        {
          highYield: true,
          values: [v("Max Range Angle", "45 deg (R_max = u^2 / g)"), v("R = H Angle", "tan(theta) = 4 (~76 deg)")],
          formulas: [f("Range", "R = \\frac{u^2\\sin 2\\theta}{g}"), f("R-H Link", "R\\tan\\theta = 4H")]
        }
      ),
      note(
        "Trajectory, Velocity & Radius of Curvature",
        [
          "Trajectory equations: $y = x\\tan\\theta - \\frac{gx^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)$.",
          "If given $y = px - qx^2$, read off directly: $\\tan\\theta = p$, $R = \\frac{p}{q}$, and $H = \\frac{p^2}{4q}$.",
          "Instantaneous speed $v = \\sqrt{u^2 - 2gy}$ and angle $\\beta$ with horizontal satisfies $v\\cos\\beta = u\\cos\\theta$.",
          "Radius of curvature at any point is $R_c = \\frac{v^2}{a_\\perp} = \\frac{v^2}{g\\cos\\beta} = \\frac{u^2\\cos^2\\theta}{g\\cos^3\\beta}$.",
          "Minimum radius of curvature occurs at the highest point: $R_{c,\\min} = \\frac{u^2\\cos^2\\theta}{g}$.",
          "Velocity becomes perpendicular to launch velocity at $t = \\frac{u}{g\\sin\\theta}$ (requires $\\theta > 45^\\circ$ to occur before landing)."
        ],
        {
          highYield: true,
          values: [v("Min Curvature Radius", "R_c,min = u^2 cos^2(theta) / g at apex"), v("From y = px - qx^2", "R = p/q, H = p^2/(4q)")],
          formulas: [f("Trajectory", "y = x\\tan\\theta\\left(1 - \\frac{x}{R}\\right)"), f("Curvature Radius", "R_c = \\frac{v^2}{g\\cos\\beta}")]
        }
      ),
      note(
        "Horizontal & Inclined Plane Projectiles",
        [
          "Horizontal throw from height $h$: $T = \\sqrt{\\frac{2h}{g}}$, $R = u\\sqrt{\\frac{2h}{g}}$, impact speed $v = \\sqrt{u^2 + 2gh}$.",
          "For an incline of angle $\\beta$, align $x$-axis along incline ($a_x = \\mp g\\sin\\beta$) and $y$-axis normal to incline ($a_y = -g\\cos\\beta$).",
          "Time of flight for launch angle $\\alpha$ measured from the incline: $T = \\frac{2u\\sin\\alpha}{g\\cos\\beta}$ (same for up or down!).",
          "Max range UP incline: $R_{\\max,\\text{up}} = \\frac{u^2}{g(1 + \\sin\\beta)}$ at $\\alpha = 45^\\circ - \\frac{\\beta}{2}$.",
          "Max range DOWN incline: $R_{\\max,\\text{down}} = \\frac{u^2}{g(1 - \\sin\\beta)}$ at $\\alpha = 45^\\circ + \\frac{\\beta}{2}$.",
          "Projectile strikes the incline perpendicularly when $\\cot\\beta = 2\\tan\\alpha$."
        ],
        {
          highYield: true,
          values: [v("Normal Strike", "cot(beta) = 2 tan(alpha)"), v("Optimal Launch", "Bisects vertical & inclined plane")],
          formulas: [f("Incline T", "T = \\frac{2u\\sin\\alpha}{g\\cos\\beta}"), f("Max Range Up/Down", "R_{\\max} = \\frac{u^2}{g(1 \\pm \\sin\\beta)}")]
        }
      ),
      note(
        "River-Boat & Rain-Man Problems",
        [
          "Ground velocity of boat: $\\vec{v}_b = \\vec{v}_{br} + \\vec{v}_r$; crossing time $t = \\frac{d}{v_{br}\\cos\\theta}$ where $\\theta$ is angle with bank normal.",
          "Shortest time crossing: steer straight across ($\\theta = 0$), $t_{\\min} = \\frac{d}{v_{br}}$, downstream drift $x = v_r \\frac{d}{v_{br}}$.",
          "Shortest path (zero drift, needs $v_{br} > v_r$): steer upstream at $\\sin\\theta = \\frac{v_r}{v_{br}}$, time $t = \\frac{d}{\\sqrt{v_{br}^2 - v_r^2}}$.",
          "If $v_{br} < v_r$, minimum possible drift is $x_{\\min} = d\\frac{\\sqrt{v_r^2 - v_{br}^2}}{v_{br}}$ at upstream angle $\\sin\\theta = \\frac{v_{br}}{v_r}$.",
          "Rain-Man: $\\vec{v}_{rm} = \\vec{v}_r - \\vec{v}_m$; hold umbrella along $-\\vec{v}_{rm}$ (tilt $\\tan\\theta = v_m/v_r$ for vertical rain).",
          "Flag on a moving ship flutters along the direction of wind relative to the ship: $\\vec{v}_{ws} = \\vec{v}_w - \\vec{v}_s$."
        ],
        {
          highYield: true,
          values: [v("Shortest Time", "Steer perpendicular to river flow"), v("Zero Drift Condition", "Requires v_br > v_r")],
          formulas: [f("Shortest Time", "t_{\\min} = \\frac{d}{v_{br}}"), f("Zero Drift Time", "t = \\frac{d}{\\sqrt{v_{br}^2 - v_r^2}}")]
        }
      ),
      note(
        "Closest Approach & Mid-Air Collisions",
        [
          "Freeze one particle (B) by giving A relative velocity $\\vec{v}_{AB} = \\vec{v}_A - \\vec{v}_B$ and relative acceleration $\\vec{a}_{AB} = \\vec{a}_A - \\vec{a}_B$.",
          "For uniform relative velocity, shortest distance is the perpendicular from B to A's relative path: $d_{\\min} = \\frac{|\\vec{r}_0 \\times \\vec{v}_{AB}|}{|\\vec{v}_{AB}|}$.",
          "Time to closest approach is $t = -\\frac{\\vec{r}_0 \\cdot \\vec{v}_{AB}}{|\\vec{v}_{AB}|^2}$ (valid only if $\\vec{r}_0 \\cdot \\vec{v}_{AB} < 0$).",
          "Two projectiles launched simultaneously always have $\\vec{a}_{AB} = \\vec{0}$, so their relative path is a straight line.",
          "Same-level projectiles collide iff $u_1\\sin\\theta_1 = u_2\\sin\\theta_2$ and they move toward each other."
        ],
        {
          highYield: false,
          values: [v("Closest Approach Condition", "r_AB dot v_AB = 0"), v("Mid-Air Collision", "v_rel points along initial separation")],
          formulas: [f("Min Distance", "d_{\\min} = \\frac{|\\vec{r}_0 \\times \\vec{v}_{AB}|}{|\\vec{v}_{AB}|}"), f("Time", "t = -\\frac{\\vec{r}_0 \\cdot \\vec{v}_{AB}}{|\\vec{v}_{AB}|^2}")]
        }
      ),
      note(
        "Circular Motion Kinematics",
        [
          "Linear-angular links: $s = R\\theta$, $v = \\omega R$, $a_t = \\alpha R = \\frac{dv}{dt}$, and $a_c = \\frac{v^2}{R} = \\omega^2 R = \\omega v$.",
          "Total acceleration magnitude is $a_{\\text{net}} = \\sqrt{a_c^2 + a_t^2}$, making angle $\\phi = \\tan^{-1}(a_t / a_c)$ with the inward radius.",
          "In UCM ($a_t = 0$), speed and kinetic energy stay constant while $\\vec{v}$ and $\\vec{a}_c$ rotate continuously.",
          "Never confuse $|d\\vec{v}/dt|$ (total acceleration) with $d|\\vec{v}|/dt$ (tangential acceleration only).",
          "Vector forms: $\\vec{v} = \\vec{\\omega}\\times\\vec{r}$ and $\\vec{a} = \\vec{\\alpha}\\times\\vec{r} + \\vec{\\omega}\\times(\\vec{\\omega}\\times\\vec{r})$.",
          "Angular velocity of line AB is $\\omega_{AB} = \\frac{v_{\\perp,\\text{rel}}}{r}$."
        ],
        {
          highYield: true,
          values: [v("UCM Property", "a_t = 0, |a_c| = const, a_c perp v"), v("Velocity Change in UCM", "|delta v| = 2v sin(theta/2)")],
          formulas: [f("Net Acceleration", "a_{\\text{net}} = \\sqrt{\\left(\\frac{v^2}{R}\\right)^2 + \\left(\\frac{dv}{dt}\\right)^2}"), f("Relative Omega", "\\omega_{AB} = \\frac{v_{\\perp,\\text{rel}}}{r}")]
        }
      )
    ],
    mindMap: [
      branch("Vectors", "Algebra, resolution & products", [
        ["Addition Law", "Parallelogram law & bounds |A-B| <= R <= A+B", "R = \\sqrt{A^2+B^2+2AB\\cos\\theta}", true],
        ["Dot Product", "Angle & projection; zero for orthogonal vectors", "\\vec{A}\\cdot\\vec{B} = AB\\cos\\theta", false],
        ["Cross Product", "Area & normal vector; anti-commutative", "|\\vec{A}\\times\\vec{B}| = AB\\sin\\theta", false]
      ]),
      branch("Ground Projectile", "Independent x and y motions", [
        ["Core Triad", "Time of flight, max height & horizontal range", "R = \\frac{u^2\\sin 2\\theta}{g}", true],
        ["Complementary Angles", "Same R; R = 4*sqrt(H1*H2), T1*T2 = 2R/g", "R\\tan\\theta = 4H", true],
        ["Trajectory & Curvature", "Parabolic y(x) and min R_c at highest point", "R_c = \\frac{v^2}{g\\cos\\beta}", true]
      ]),
      branch("Inclined Projectile", "Rotated axes along & normal to plane", [
        ["Flight Time", "Depends on normal component u*sin(alpha) & g*cos(beta)", "T = \\frac{2u\\sin\\alpha}{g\\cos\\beta}", false],
        ["Max Range", "Up: 1 + sin(beta), Down: 1 - sin(beta)", "R_{\\max} = \\frac{u^2}{g(1\\pm\\sin\\beta)}", true],
        ["Normal Strike", "Velocity along incline vanishes at landing", "\\cot\\beta = 2\\tan\\alpha", false]
      ]),
      branch("2D Relative Motion", "Frame shifts in plane", [
        ["River-Boat", "Shortest time (theta=0) vs zero drift (sin theta = v_r/v_br)", "t_{\\min} = \\frac{d}{v_{br}}", true],
        ["Rain-Man", "Umbrella opposite to v_rm = v_r - v_m", "\\tan\\theta = \\frac{v_m}{v_r}", false],
        ["Closest Approach", "r_AB perpendicular to v_AB", "d_{\\min} = \\frac{|\\vec{r}_0\\times\\vec{v}_{AB}|}{|\\vec{v}_{AB}|}", true]
      ]),
      branch("Circular Kinematics", "Centripetal & tangential components", [
        ["Centripetal vs Tangential", "a_c changes direction; a_t changes speed", "a_{\\text{net}} = \\sqrt{a_c^2 + a_t^2}", true],
        ["Angular Line Speed", "Perpendicular relative velocity over distance", "\\omega_{AB} = \\frac{v_{\\perp,\\text{rel}}}{r}", false]
      ])
    ]
  },

  {
    slug: "laws-of-motion",
    overview: "Newton's laws, impulse, FBD, pulleys & constraints, springs, pseudo forces, static/kinetic friction, and circular dynamics (banking & death well).",
    flashcards: [
      fc(
        "Newton's 1st & 2nd Laws (Variable Mass)",
        "Newton's Laws",
        "State the general form of Newton's 2nd Law including variable-mass systems like rockets.",
        "$\\vec{F}_{\\text{ext}} = \\frac{d\\vec{p}}{dt}$; for a variable-mass body, $m\\frac{d\\vec{v}}{dt} = \\vec{F}_{\\text{ext}} + \\vec{v}_{\\text{rel}}\\frac{dm}{dt}$ where $\\vec{F}_{\\text{thrust}} = \\vec{v}_{\\text{rel}}\\frac{dm}{dt}$.",
        [
          "1st Law defines inertial reference frames and inertia (measured by mass $m$).",
          "For constant mass: $\\vec{F}_{\\text{net}} = m\\vec{a}$ (holds strictly in inertial frames).",
          "For a rocket ejecting fuel at rate $\\mu = -dm/dt$ with exhaust speed $u_{\\text{rel}}$: $F_{\\text{thrust}} = u_{\\text{rel}} \\mu$."
        ],
        {
          formulas: [f("General 2nd Law", "\\vec{F}_{\\text{ext}} = \\frac{d\\vec{p}}{dt}"), f("Rocket Thrust", "F_{\\text{thrust}} = v_{\\text{rel}}\\left|\\frac{dm}{dt}\\right|")],
          trap: "Writing $F = m\\frac{dv}{dt} + v\\frac{dm}{dt}$ using ground velocity $v$ instead of relative velocity $v_{\\text{rel}}$ (violates Galilean invariance!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Variable Mass"]
        }
      ),
      fc(
        "Impulse-Momentum Theorem",
        "Impulse & Momentum",
        "Define impulse $\\vec{J}$ and explain how to compute average force during a bounce.",
        "$\\vec{J} = \\int \\vec{F}\\,dt = \\Delta\\vec{p} = m(\\vec{v}_f - \\vec{v}_i)$, equal to the signed area under the $F$-$t$ graph; $\\vec{F}_{\\text{avg}} = \\frac{\\Delta\\vec{p}}{\\Delta t}$.",
        [
          "Impulse is a vector; if a ball of mass $m$ rebounds perpendicularly with same speed $v$, $|\\Delta p| = 2mv$ (NOT zero!).",
          "If it strikes a wall at angle $\\theta$ to the normal and rebounds elastically, $|\\Delta p| = 2mv\\cos\\theta$ normal to the wall.",
          "Impulsive forces (tension jerk, collision normal) are huge over tiny $\\Delta t$; gravity and spring force are non-impulsive."
        ],
        {
          formulas: [f("Impulse", "\\vec{J} = \\int_{t_1}^{t_2} \\vec{F}\\,dt = \\Delta\\vec{p}"), f("Oblique Bounce", "|\\Delta p| = 2mv\\cos\\theta")],
          trap: "Taking $|\\Delta p| = 0$ for an elastic bounce by subtracting speeds instead of velocity vectors.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "PYQ"]
        }
      ),
      fc(
        "Newton's Third Law Rules",
        "Newton's Laws",
        "Why do action and reaction forces never cancel each other out?",
        "Because an action-reaction pair ($\\vec{F}_{AB} = -\\vec{F}_{BA}$) ALWAYS acts on TWO DIFFERENT bodies.",
        [
          "Both forces are strictly equal in magnitude, opposite in direction, simultaneous, and of the SAME physical nature.",
          "Normal force $N$ and weight $mg$ on a resting block are NOT an action-reaction pair (both act on the block and have different natures!).",
          "The reaction to Earth's gravitational pull on a block is the block's upward gravitational pull on Earth."
        ],
        {
          formulas: [f("Action-Reaction", "\\vec{F}_{AB} = -\\vec{F}_{BA}")],
          trap: "Calling $N$ and $mg$ on a block an action-reaction pair.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Concept", "NCERT"]
        }
      ),
      fc(
        "Atwood Machine & Pulley Load",
        "Pulley Systems",
        "For masses $m_1 < m_2$ hung over an ideal massless frictionless pulley, find $a$, tension $T$, and ceiling hinge force.",
        "$a = \\frac{m_2 - m_1}{m_1 + m_2}g$, $T = \\frac{2m_1 m_2}{m_1 + m_2}g$, and pulley hinge force $F_{\\text{hinge}} = 2T = \\frac{4m_1 m_2}{m_1 + m_2}g$.",
        [
          "Notice $2T \\le (m_1 + m_2)g$ (equality only when $m_1 = m_2$); a pulley holding accelerating masses feels LESS load than total weight!",
          "For a block $m_1$ on a smooth horizontal table connected over a pulley to hanging $m_2$: $a = \\frac{m_2 g}{m_1 + m_2}$, $T = \\frac{m_1 m_2 g}{m_1 + m_2}$.",
          "In a massless frictionless string, tension is identical everywhere along one continuous string."
        ],
        {
          formulas: [f("Atwood Accel", "a = \\frac{m_2 - m_1}{m_1 + m_2}g"), f("Atwood Tension", "T = \\frac{2m_1 m_2}{m_1 + m_2}g")],
          trap: "Assuming ceiling force on the pulley equals $(m_1 + m_2)g$ while the masses accelerate.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Pulley", "Formula"]
        }
      ),
      fc(
        "Massive Rope Tension Gradient",
        "Tension & Connected Bodies",
        "A uniform rope of mass $M$ and length $L$ is pulled horizontally on a smooth floor by force $F$. Find tension at distance $x$ from the pulled end.",
        "$T(x) = F\\left(1 - \\frac{x}{L}\\right)$ (decreases linearly from $F$ at the pulled end to $0$ at the free end).",
        [
          "If $x$ is measured from the FREE end, $T(x) = F\\frac{x}{L}$.",
          "For a vertical hanging uniform rope of mass $M$, tension at distance $y$ from the bottom end is $T(y) = \\frac{My}{L}g$.",
          "If pulled horizontally from both ends by $F_1$ (at $x=0$) and $F_2$ (at $x=L$): $T(x) = F_1\\left(1 - \\frac{x}{L}\\right) + F_2\\frac{x}{L}$."
        ],
        {
          formulas: [f("Pulled Rope", "T(x) = F\\left(1 - \\frac{x}{L}\\right)"), f("Two-End Pull", "T(x) = F_1\\left(1 - \\frac{x}{L}\\right) + F_2\\frac{x}{L}")],
          trap: "Assuming tension is uniform throughout a rope that has non-zero mass.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Tension", "PYQ"]
        }
      ),
      fc(
        "String & Wedge Constraints",
        "Constraint Motion",
        "State the virtual work method and movable pulley relation for constrained systems.",
        "For ideal inextensible strings and rigid smooth contacts: $\\sum \\vec{T}\\cdot\\vec{a} = 0$, $\\sum \\vec{N}\\cdot\\vec{a} = 0$, and for a movable pulley $\\vec{a}_p = \\frac{\\vec{a}_1 + \\vec{a}_2}{2}$.",
        [
          "Also holds for velocities and displacements: $\\sum \\vec{T}\\cdot\\vec{v} = 0$ and $\\sum \\vec{T}\\cdot\\vec{x} = 0$.",
          "Along any taut string or rigid rod connecting two points: $v_1\\cos\\theta_1 = v_2\\cos\\theta_2$.",
          "Wait: do NOT write $a_1\\cos\\theta_1 = a_2\\cos\\theta_2$ if the string angle $\\theta$ is changing (differentiate $v_1\\cos\\theta_1 = v_2\\cos\\theta_2$ carefully!)."
        ],
        {
          formulas: [f("Virtual Work", "\\sum \\vec{T}\\cdot\\vec{a} = 0"), f("Movable Pulley", "a_p = \\frac{a_1 + a_2}{2}"), f("String Velocity", "v_1\\cos\\theta_1 = v_2\\cos\\theta_2")],
          trap: "Applying $a_1\\cos\\theta_1 = a_2\\cos\\theta_2$ directly when $\\theta$ varies with time (misses the $\\dot{\\theta}$ term).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Constraints", "High-Yield"]
        }
      ),
      fc(
        "Springs: Series, Parallel & Cutting",
        "Spring Force",
        "State the equivalent spring constants and what happens instantaneously when a string vs a spring is cut.",
        "Series: $\\frac{1}{k_{\\text{eq}}} = \\frac{1}{k_1} + \\frac{1}{k_2}$; Parallel: $k_{\\text{eq}} = k_1 + k_2$; cutting a string drops $T \\to 0$ instantly, while an UNCUT spring's force stays unchanged at $t = 0^+$.",
        [
          "Spring force $F_s = kx$ depends on extension $x$, which cannot jump discontinuously unless the spring itself is cut.",
          "Cutting a spring of stiffness $k$ and length $L$ into parts $L_1, L_2$ satisfies $k_1 L_1 = k_2 L_2 = kL$ (shorter piece is stiffer!).",
          "To find acceleration right after cutting a string: first find equilibrium spring force BEFORE cut, then keep that spring force identical at $t = 0^+$."
        ],
        {
          formulas: [f("Series", "\\frac{1}{k_{\\text{eq}}} = \\frac{1}{k_1} + \\frac{1}{k_2}"), f("Parallel", "k_{\\text{eq}} = k_1 + k_2"), f("Spring Cut Law", "k_1 L_1 = k_2 L_2 = kL")],
          trap: "Setting an uncut spring's force to zero immediately after a supporting string is snipped.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Springs", "PYQ"]
        }
      ),
      fc(
        "Pseudo Force & Lift Apparent Weight",
        "Non-Inertial Frames",
        "When do you apply a pseudo force, what is its formula, and what is apparent weight in an accelerating lift?",
        "In a frame accelerating at $\\vec{a}_f$, apply $\\vec{F}_{\\text{pseudo}} = -m\\vec{a}_f$ on every mass $m$; in a lift, $N = m(g + a)$ accelerating up and $N = m(g - a)$ accelerating down.",
        [
          "Weightlessness ($N = 0$) occurs in free fall ($a = g$ downward), regardless of whether the lift is moving up or down while decelerating at $g$.",
          "A pendulum inside a car accelerating horizontally at $a$ tilts backward by $\\tan\\theta = \\frac{a}{g}$, with $T = m\\sqrt{g^2 + a^2}$.",
          "Effective gravity in an accelerating frame is $\\vec{g}_{\\text{eff}} = \\vec{g} - \\vec{a}_f$."
        ],
        {
          formulas: [f("Pseudo Force", "\\vec{F}_{\\text{pseudo}} = -m\\vec{a}_{\\text{frame}}"), f("Lift Normal", "N = m(g \\pm a)"), f("Car Pendulum", "\\tan\\theta = \\frac{a}{g}")],
          trap: "Applying a pseudo force inside an inertial (ground) frame FBD, double-counting acceleration.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Pseudo Force", "Formula"]
        }
      ),
      fc(
        "Block on Smooth Accelerating Wedge",
        "Non-Inertial Frames",
        "What horizontal acceleration $a$ must a smooth wedge (angle $\\theta$) have so a block on it does not slip?",
        "$a = g\\tan\\theta$ toward the wedge's thinner side, and the normal reaction is $N = \\frac{mg}{\\cos\\theta}$.",
        [
          "In the wedge frame, pseudo force $ma$ balances down-incline gravity: $ma\\cos\\theta = mg\\sin\\theta \\implies a = g\\tan\\theta$.",
          "Normal reaction: $N = mg\\cos\\theta + ma\\sin\\theta = mg\\left(\\cos\\theta + \\frac{\\sin^2\\theta}{\\cos\\theta}\\right) = \\frac{mg}{\\cos\\theta}$.",
          "If $a$ is reversed (away from the block), block loses contact with wedge when $a \\ge g\\cot\\theta$."
        ],
        {
          formulas: [f("No-Slip Acceleration", "a = g\\tan\\theta"), f("Normal Force", "N = \\frac{mg}{\\cos\\theta}"), f("Lift-Off Limit", "a_{\\text{rev}} \\ge g\\cot\\theta")],
          trap: "Writing $N = mg\\cos\\theta$ instead of $mg/\\cos\\theta$ (missing the $+ma\\sin\\theta$ normal component of pseudo force!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Wedge", "Trap"]
        }
      ),
      fc(
        "Static vs Kinetic Friction",
        "Friction",
        "How does static friction $f_s$ differ fundamentally from kinetic friction $f_k$?",
        "Static friction is self-adjusting ($0 \\le f_s \\le \\mu_s N$) and equals only what is needed to prevent slipping; kinetic friction is approximately constant at $f_k = \\mu_k N$ opposing relative motion.",
        [
          "Generally $\\mu_k < \\mu_s$ (sometimes a single $\\mu$ is given, implying $\\mu_s = \\mu_k = \\mu$).",
          "Friction opposes RELATIVE motion (or tendency of relative motion) between surfaces — it can accelerate a body forward (e.g., walking or top block in a 2-block stack!).",
          "Friction is independent of macroscopic contact area for rigid dry surfaces."
        ],
        {
          formulas: [f("Static Bound", "0 \\le f_s \\le \\mu_s N"), f("Kinetic Friction", "f_k = \\mu_k N")],
          trap: "Plugging $f_s = \\mu_s N$ automatically when the applied force is LESS than $\\mu_s N$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Friction", "Trap"]
        }
      ),
      fc(
        "Angle of Friction & Angle of Repose",
        "Friction",
        "Define angle of friction $\\lambda$ and angle of repose $\\theta_r$, and state the maximum total contact force.",
        "$\\tan\\lambda = \\mu_s$ and $\\tan\\theta_r = \\mu_s$ (so $\\theta_r = \\lambda$); total contact force is $R = \\sqrt{N^2 + f^2} \\le N\\sqrt{1 + \\mu_s^2}$.",
        [
          "Angle of friction $\\lambda$ is the maximum angle between total contact force $\\vec{R}$ and normal $\\vec{N}$.",
          "Angle of repose $\\theta_r$ is the steepest incline angle at which a block just stays at rest.",
          "Total contact force always lies between $N$ (when $f = 0$) and $N\\sqrt{1 + \\mu_s^2}$ (at impending slip)."
        ],
        {
          formulas: [f("Angle Identity", "\\tan\\lambda = \\tan\\theta_r = \\mu_s"), f("Contact Force", "R = \\sqrt{N^2 + f^2}")],
          trap: "Using $\\mu_k$ instead of $\\mu_s$ for angle of repose (slipping begins at $\\tan\\theta = \\mu_s$).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Friction", "NCERT"]
        }
      ),
      fc(
        "Minimum Pulling Force & Push Lock-Up",
        "Friction Applications",
        "What is the minimum force needed to pull a block of mass $m$ on a rough horizontal floor, and when can a push NEVER move it?",
        "$F_{\\min} = \\frac{\\mu_s mg}{\\sqrt{1 + \\mu_s^2}} = mg\\sin\\lambda$ pulled at angle $\\theta = \\tan^{-1}(\\mu_s)$ above horizontal; a downward push at angle $\\alpha$ below horizontal can NEVER move the block if $\\tan\\alpha \\ge \\frac{1}{\\mu_s}$.",
        [
          "Pulling upward at $\\theta$ reduces normal reaction ($N = mg - F\\sin\\theta$), making it easier than pushing ($N = mg + F\\sin\\theta$).",
          "For pushing: $F\\cos\\alpha > \\mu_s(mg + F\\sin\\alpha) \\implies F(\\cos\\alpha - \\mu_s\\sin\\alpha) > \\mu_s mg$, impossible if $\\cot\\alpha \\le \\mu_s$.",
          "Notice $F_{\\min} < \\mu_s mg$ because $\\sqrt{1+\\mu_s^2} > 1$."
        ],
        {
          formulas: [f("Min Pull Force", "F_{\\min} = \\frac{\\mu_s mg}{\\sqrt{1 + \\mu_s^2}}"), f("Push Lock Condition", "\\tan\\alpha \\ge \\frac{1}{\\mu_s}")],
          trap: "Saying minimum horizontal-floor pulling force is $\\mu_s mg$ (that's only for a purely horizontal pull!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Friction", "JEE Main"]
        }
      ),
      fc(
        "Block on a Rough Inclined Plane",
        "Friction on Inclines",
        "State the acceleration and up-incline holding/moving force limits for a block on a rough incline ($\\theta, \\mu$).",
        "Sliding down: $a = g(\\sin\\theta - \\mu_k\\cos\\theta)$; moving up: $a = -g(\\sin\\theta + \\mu_k\\cos\\theta)$; for $\\theta > \\theta_r$, stationary force range up the incline is $mg(\\sin\\theta - \\mu_s\\cos\\theta) \\le F \\le mg(\\sin\\theta + \\mu_s\\cos\\theta)$.",
        [
          "Minimum force to just PREVENT sliding down: friction helps UP the incline $\\Rightarrow F_{\\min} = mg(\\sin\\theta - \\mu_s\\cos\\theta)$.",
          "Minimum force to just START moving UP: friction opposes DOWN the incline $\\Rightarrow F_{\\max} = mg(\\sin\\theta + \\mu_s\\cos\\theta)$.",
          "Stopping distance going up is smaller than going down because both gravity and friction oppose upward motion."
        ],
        {
          formulas: [f("Slide Down", "a = g(\\sin\\theta - \\mu_k\\cos\\theta)"), f("Hold vs Move Up", "F \\in [mg(\\sin\\theta - \\mu_s\\cos\\theta),\\; mg(\\sin\\theta + \\mu_s\\cos\\theta)]")],
          trap: "Forgetting that friction flips direction between preventing downward slip and initiating upward slip.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Friction", "High-Yield"]
        }
      ),
      fc(
        "Two-Block Stack (Block-on-Block)",
        "Friction Systems",
        "What is the universal 3-step algorithm to solve two-block friction problems without guessing?",
        "1) Assume no slipping and compute $a_c = \\frac{F_{\\text{net}}}{m_1 + m_2}$. 2) Find required interface friction $f_{\\text{req}}$ on the unpushed block. 3) If $f_{\\text{req}} \\le \\mu_s N$, they move together; else slip occurs with $f_k = \\mu_k N$.",
        [
          "If floor is smooth and force $F$ pulls LOWER block $m_2$: max acceleration of upper block $m_1$ is $\\mu_s g$, so $F_{\\max} = \\mu_s (m_1 + m_2)g$.",
          "If floor is smooth and force $F$ pulls UPPER block $m_1$: max acceleration of lower block $m_2$ is $\\frac{\\mu_s m_1 g}{m_2}$, so $F_{\\max} = \\mu_s m_1 g\\left(1 + \\frac{m_1}{m_2}\\right)$.",
          "Always draw separate FBDs and apply equal-and-opposite friction pairs at the interface."
        ],
        {
          formulas: [f("Common Accel", "a_c = \\frac{F_{\\text{net}}}{m_1 + m_2}"), f("No-Slip Check", "f_{\\text{req}} \\le \\mu_s N_{\\text{interface}}")],
          trap: "Using $(m_1 + m_2)g$ instead of $m_1 g$ for the normal force at the interface between upper and lower blocks.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Friction", "JEE Main"]
        }
      ),
      fc(
        "Chain Hanging Over Rough Table",
        "Friction Equilibrium",
        "What is the maximum fraction of a uniform chain that can hang over the edge of a rough horizontal table without slipping?",
        "Maximum hanging fraction is $\\frac{x_{\\max}}{L} = \\frac{\\mu_s}{1 + \\mu_s}$.",
        [
          "Hanging weight $= \\frac{x}{L}Mg$; max friction on remaining part $= \\mu_s \\frac{L-x}{L}Mg$.",
          "Equating gives $x = \\mu_s(L - x) \\implies \\frac{x}{L} = \\frac{\\mu_s}{1 + \\mu_s}$.",
          "For $\\mu_s = 0.25$, max overhang is $20\\%$ (i.e. $L/5$), NOT $25\\%$."
        ],
        {
          formulas: [f("Max Overhang Fraction", "\\frac{x_{\\max}}{L} = \\frac{\\mu_s}{1 + \\mu_s}")],
          trap: "Writing $\\frac{x}{L} = \\mu_s$ by forgetting that the hanging portion reduces the mass left on the table.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Shortcut", "Friction"]
        }
      ),
      fc(
        "Level & Banked Curved Roads",
        "Circular Dynamics",
        "Write the safe speed formulas for a level rough turn and a banked rough turn (angle $\\theta$, radius $R$).",
        "Level turn: $v_{\\max} = \\sqrt{\\mu_s R g}$. Ideal banked turn: $v_0 = \\sqrt{Rg\\tan\\theta}$. Rough banked turn: $v_{\\max} = \\sqrt{Rg\\frac{\\tan\\theta + \\mu_s}{1 - \\mu_s\\tan\\theta}}$, $v_{\\min} = \\sqrt{Rg\\frac{\\tan\\theta - \\mu_s}{1 + \\mu_s\\tan\\theta}}$.",
        [
          "At ideal speed $v_0 = \\sqrt{Rg\\tan\\theta}$, friction needed is ZERO (minimal tyre wear).",
          "For $v > v_0$, car tends to skid outward $\\Rightarrow$ friction acts DOWN the incline.",
          "For $v < v_0$, car tends to slip inward $\\Rightarrow$ friction acts UP the incline (if $\\tan\\theta \\le \\mu_s$, $v_{\\min} = 0$)."
        ],
        {
          formulas: [f("Ideal Banking", "v_0 = \\sqrt{Rg\\tan\\theta}"), f("Banked Max Speed", "v_{\\max} = \\sqrt{Rg\\frac{\\tan\\theta + \\mu_s}{1 - \\mu_s\\tan\\theta}}"), f("Banked Min Speed", "v_{\\min} = \\sqrt{Rg\\frac{\\tan\\theta - \\mu_s}{1 + \\mu_s\\tan\\theta}}")],
          trap: "Forgetting that $v_{\\max} \\to \\infty$ mathematically when $\\mu_s\\tan\\theta \\ge 1$ (car won't skid out at any speed, though it may topple).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Circular Motion", "NCERT"]
        }
      ),
      fc(
        "Conical Pendulum",
        "Circular Dynamics",
        "Derive the angle $\\theta$, tension $T$, and time period $T_p$ of a conical pendulum of length $L$ rotating at $\\omega$.",
        "$T\\cos\\theta = mg$ and $T\\sin\\theta = m\\omega^2 L\\sin\\theta \\implies \\cos\\theta = \\frac{g}{\\omega^2 L}$, $T = m\\omega^2 L$, and $T_p = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}$.",
        [
          "Requires $\\omega > \\sqrt{g/L}$ to lift off the vertical ($\\theta > 0$).",
          "Notice $T_p = 2\\pi\\sqrt{h/g}$ depends ONLY on vertical height $h = L\\cos\\theta$ below the pivot, not on $m$ or $L$ separately.",
          "Centripetal force is provided by the horizontal component $T\\sin\\theta$ (radius is $r = L\\sin\\theta$, NOT $L$!)."
        ],
        {
          formulas: [f("Equilibrium Angle", "\\cos\\theta = \\frac{g}{\\omega^2 L}"), f("Time Period", "T_p = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}"), f("Tension", "T = m\\omega^2 L")],
          trap: "Using circle radius $R = L$ instead of $r = L\\sin\\theta$ in $m\\omega^2 r$.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Circular Motion"]
        }
      ),
      fc(
        "Rotor (Death Well) & Cyclist Leaning",
        "Circular Dynamics",
        "Find the minimum speed to stay stuck on a vertical rotating drum (radius $R$, friction $\\mu_s$) and cyclist lean angle.",
        "Rotor: $N = \\frac{mv^2}{R}$ and $f_s = mg \\le \\mu_s N \\implies v_{\\min} = \\sqrt{\\frac{Rg}{\\mu_s}}$, $\\omega_{\\min} = \\sqrt{\\frac{g}{\\mu_s R}}$. Cyclist lean from vertical: $\\tan\\theta = \\frac{v^2}{Rg}$.",
        [
          "In the death well, normal force $N$ (from the wall) supplies the centripetal force, while upward static friction balances weight $mg$.",
          "Minimum speed $v_{\\min} = \\sqrt{Rg/\\mu_s}$ is independent of the rider's mass $m$.",
          "For a cyclist leaning at $\\theta$ on a level road, $\\tan\\theta = \\frac{v^2}{Rg} \\le \\mu_s$ to avoid skidding."
        ],
        {
          formulas: [f("Rotor Min Speed", "v_{\\min} = \\sqrt{\\frac{Rg}{\\mu_s}}"), f("Rotor Min Omega", "\\omega_{\\min} = \\sqrt{\\frac{g}{\\mu_s R}}"), f("Cyclist Lean", "\\tan\\theta = \\frac{v^2}{Rg}")],
          trap: "Confusing level-road $v_{\\max} = \\sqrt{\\mu_s Rg}$ with death-well $v_{\\min} = \\sqrt{Rg/\\mu_s}$ ($\\mu_s$ is in the denominator!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Circular Motion", "Trap"]
        }
      )
    ],
    notes: [
      note(
        "Newton's Laws & Impulse-Momentum",
        [
          "1st Law defines inertial frames; 2nd Law: $\\vec{F}_{\\text{ext}} = \\frac{d\\vec{p}}{dt}$ ($= m\\vec{a}$ for constant mass).",
          "For variable mass (rockets, sand belts): $m\\frac{d\\vec{v}}{dt} = \\vec{F}_{\\text{ext}} + \\vec{v}_{\\text{rel}}\\frac{dm}{dt}$ with thrust $F_{\\text{th}} = v_{\\text{rel}}\\left|\\frac{dm}{dt}\\right|$.",
          "Impulse $\\vec{J} = \\int \\vec{F}\\,dt = \\Delta\\vec{p} = m(\\vec{v}_f - \\vec{v}_i)$ equals signed area under the $F$-$t$ curve.",
          "Oblique elastic bounce at angle $\\theta$ to normal imparts impulse $2mv\\cos\\theta$ normal to the surface.",
          "3rd Law pairs ($\\vec{F}_{AB} = -\\vec{F}_{BA}$) act on two DIFFERENT bodies, are simultaneous, and share the same physical nature.",
          "Normal reaction $N$ and weight $mg$ on a block are NOT an action-reaction pair."
        ],
        {
          highYield: true,
          values: [v("Rocket Thrust", "v_rel * |dm/dt|"), v("Normal Rebound Impulse", "2mv (not 0)")],
          formulas: [f("Impulse", "\\vec{J} = \\int \\vec{F}\\,dt = \\Delta\\vec{p}"), f("Rocket Force", "F_{\\text{thrust}} = v_{\\text{rel}}\\left|\\frac{dm}{dt}\\right|")]
        }
      ),
      note(
        "FBD, Connected Bodies & Atwood Machine",
        [
          "Isolate one body, draw ONLY external forces acting ON it (weight, normal, tension, friction, spring, applied), then resolve along acceleration.",
          "Atwood machine ($m_2 > m_1$): $a = \\frac{m_2 - m_1}{m_1 + m_2}g$, $T = \\frac{2m_1 m_2}{m_1 + m_2}g$, pulley hinge force $= 2T < (m_1 + m_2)g$.",
          "Smooth table + hanging block: $a = \\frac{m_{\\text{hang}}}{m_{\\text{total}}}g$.",
          "Massive uniform rope pulled by $F$: tension varies linearly as $T(x) = F(1 - x/L)$ from the pulled end.",
          "For blocks pushed in contact on a smooth floor, find system $a = F/M_{\\text{total}}$ first, then isolate rear blocks to get contact forces."
        ],
        {
          highYield: true,
          values: [v("Ideal String", "Same T everywhere"), v("Pulley Reaction", "2T for parallel vertical strings")],
          formulas: [f("Atwood a", "a = \\frac{m_2 - m_1}{m_1 + m_2}g"), f("Atwood T", "T = \\frac{2m_1 m_2}{m_1 + m_2}g")]
        }
      ),
      note(
        "String, Pulley & Wedge Constraints",
        [
          "Virtual work method (fastest for multi-pulley systems): $\\sum \\vec{T}\\cdot\\vec{x} = 0$, $\\sum \\vec{T}\\cdot\\vec{v} = 0$, and $\\sum \\vec{T}\\cdot\\vec{a} = 0$.",
          "Single movable pulley with parallel strings: $x_p = \\frac{x_1 + x_2}{2}$, $v_p = \\frac{v_1 + v_2}{2}$, $a_p = \\frac{a_1 + a_2}{2}$ (use consistent signs!).",
          "Component of velocities along a taut inextensible string/rod must match at both ends: $v_1\\cos\\theta_1 = v_2\\cos\\theta_2$.",
          "Wedge contact constraint: components of block and wedge velocities perpendicular to the common surface must be equal.",
          "If string angle $\\theta$ changes during motion, differentiate $v_1\\cos\\theta_1 = v_2\\cos\\theta_2$ to relate accelerations — never just replace $v$ with $a$."
        ],
        {
          highYield: true,
          values: [v("Virtual Work Sign", "+T*a if T and a same direction, else -T*a"), v("Wedge Contact", "v_block,perp = v_wedge,perp")],
          formulas: [f("Tension Constraint", "\\sum \\vec{T}\\cdot\\vec{a} = 0"), f("Movable Pulley", "a_p = \\frac{a_1 + a_2}{2}")]
        }
      ),
      note(
        "Spring Systems & Instantaneous Cut Problems",
        [
          "Ideal spring force $F_s = kx$ (restoring); equivalent stiffness: series $\\frac{1}{k_{\\text{eq}}} = \\sum \\frac{1}{k_i}$, parallel $k_{\\text{eq}} = \\sum k_i$.",
          "Cutting a spring of length $L$ obeys $kL = \\text{constant}$ (cutting in half doubles $k$ for each piece).",
          "A spring balance reads the tension $T$ at its hook (same reading $T$ when pulled by $T$ on both ends, NOT $2T$!).",
          "String cut vs Spring cut rule: cutting a string drops its tension to $0$ instantaneously; an UNCUT spring retains its exact pre-cut force at $t = 0^+$.",
          "Solve cut problems in two snapshots: (1) static equilibrium at $t = 0^-$ to find all spring forces, (2) FBD at $t = 0^+$ with cut string $T = 0$ and unchanged spring forces."
        ],
        {
          highYield: true,
          values: [v("Spring Balance Reading", "Equals tension T (in kgf: T/g)"), v("At t = 0+ After Cut", "Uncut spring force stays constant")],
          formulas: [f("Cut Law", "k_1 L_1 = k_2 L_2 = kL"), f("Series k", "k_{\\text{eq}} = \\frac{k_1 k_2}{k_1 + k_2}")]
        }
      ),
      note(
        "Non-Inertial Frames & Pseudo Force",
        [
          "In a frame accelerating at $\\vec{a}_f$, add $\\vec{F}_{\\text{pseudo}} = -m\\vec{a}_f$ to every body's FBD and then apply $\\sum \\vec{F} = m\\vec{a}_{\\text{rel}}$.",
          "Apparent weight in lift: $N = m(g + a)$ accelerating up, $N = m(g - a)$ accelerating down, $N = 0$ in free fall ($a = g$).",
          "Plumb line in horizontally accelerating vehicle tilts back at $\\theta = \\tan^{-1}(a/g)$, with string tension $T = m\\sqrt{g^2 + a^2}$.",
          "Block on smooth accelerating wedge (angle $\\theta$) stays stationary relative to wedge when $a = g\\tan\\theta$, giving $N = \\frac{mg}{\\cos\\theta}$.",
          "Never mix ground-frame acceleration with pseudo forces in the same equation."
        ],
        {
          highYield: true,
          values: [v("Effective Gravity", "g_eff = g - a_frame"), v("Wedge No-Slip Normal", "N = mg / cos(theta)")],
          formulas: [f("Pseudo Force", "\\vec{F}_p = -m\\vec{a}_f"), f("Wedge No-Slip", "a = g\\tan\\theta")]
        }
      ),
      note(
        "Static & Kinetic Friction Laws",
        [
          "Static friction adjusts from $0$ up to $f_{s,\\max} = \\mu_s N$ to prevent relative slipping; never assume $f_s = \\mu_s N$ unless motion is impending.",
          "Kinetic friction is constant $f_k = \\mu_k N$ ($\\mu_k < \\mu_s$) and opposes the direction of relative velocity.",
          "Angle of friction $\\lambda$ and angle of repose $\\theta_r$ both satisfy $\\tan\\lambda = \\tan\\theta_r = \\mu_s$.",
          "Total contact force $R = \\sqrt{N^2 + f^2}$ satisfies $N \\le R \\le N\\sqrt{1 + \\mu_s^2}$.",
          "Minimum force to pull a block on a rough horizontal floor is $F_{\\min} = \\frac{\\mu_s mg}{\\sqrt{1 + \\mu_s^2}}$ at elevation angle $\\theta = \\tan^{-1}(\\mu_s)$.",
          "A push directed downward at angle $\\alpha$ below horizontal locks the block permanently if $\\tan\\alpha \\ge \\frac{1}{\\mu_s}$."
        ],
        {
          highYield: true,
          values: [v("Self-Adjusting", "0 <= f_s <= mu_s * N"), v("Max Chain Overhang", "x / L = mu_s / (1 + mu_s)")],
          formulas: [f("Min Pull", "F_{\\min} = \\frac{\\mu_s mg}{\\sqrt{1 + \\mu_s^2}}"), f("Repose", "\\tan\\theta_r = \\mu_s")]
        }
      ),
      note(
        "Inclined Plane & Two-Block Friction",
        [
          "On a rough incline ($\\theta$): downward slide $a = g(\\sin\\theta - \\mu_k\\cos\\theta)$; upward slide $a = -g(\\sin\\theta + \\mu_k\\cos\\theta)$.",
          "When $\\theta > \\theta_r$, a block stays at rest for any up-incline force in $[mg(\\sin\\theta - \\mu_s\\cos\\theta),\\; mg(\\sin\\theta + \\mu_s\\cos\\theta)]$.",
          "For two stacked blocks: (1) assume no slip and find $a_c = F_{\\text{net}}/(m_1+m_2)$, (2) find required friction $f_{\\text{req}}$ on the passive block, (3) compare with $\\mu_s N_{\\text{interface}}$.",
          "If $f_{\\text{req}} > \\mu_s N_{\\text{interface}}$, slipping occurs: set interface friction to $f_k = \\mu_k N_{\\text{interface}}$ and solve each block's acceleration separately.",
          "Remember: upper block's interface normal is $m_1 g$, while the floor normal under lower block is $(m_1 + m_2)g$."
        ],
        {
          highYield: true,
          values: [v("Lower Pull Max F (Smooth Floor)", "F_max = mu_s (m1 + m2) g"), v("Upper Pull Max F (Smooth Floor)", "F_max = mu_s m1 g (1 + m1/m2)")],
          formulas: [f("Incline Down", "a = g(\\sin\\theta - \\mu_k\\cos\\theta)"), f("Common Accel", "a_c = \\frac{F_{\\text{net}}}{m_1 + m_2}")]
        }
      ),
      note(
        "Circular Dynamics: Banking, Pendulum & Rotor",
        [
          "Centripetal force is NOT a new force — it is the radial inward net sum of real forces: $\\sum F_{\\text{inward}} = \\frac{mv^2}{R} = m\\omega^2 R$.",
          "Level rough turn: $v_{\\max} = \\sqrt{\\mu_s R g}$; leaning cyclist: $\\tan\\theta = \\frac{v^2}{Rg}$.",
          "Ideal banked road (zero friction): $v_0 = \\sqrt{Rg\\tan\\theta}$.",
          "Rough banked road: $v_{\\max} = \\sqrt{Rg\\frac{\\tan\\theta + \\mu_s}{1 - \\mu_s\\tan\\theta}}$ and $v_{\\min} = \\sqrt{Rg\\frac{\\tan\\theta - \\mu_s}{1 + \\mu_s\\tan\\theta}}$.",
          "Conical pendulum: $\\cos\\theta = \\frac{g}{\\omega^2 L}$, $T = m\\omega^2 L$, period $T_p = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}$.",
          "Death well (vertical rotor): $N = m\\omega^2 R$ and $mg \\le \\mu_s N \\implies v_{\\min} = \\sqrt{\\frac{Rg}{\\mu_s}}$."
        ],
        {
          highYield: true,
          values: [v("Zero-Friction Banking", "v_0 = sqrt(Rg tan theta)"), v("Death Well", "v_min = sqrt(Rg / mu_s)")],
          formulas: [f("Banked Max", "v_{\\max} = \\sqrt{Rg\\frac{\\tan\\theta + \\mu_s}{1 - \\mu_s\\tan\\theta}}"), f("Conical Period", "T_p = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}")]
        }
      )
    ],
    mindMap: [
      branch("Newton's Laws", "Momentum, impulse & action-reaction", [
        ["2nd Law & Thrust", "F_ext = dp/dt; rocket thrust = v_rel |dm/dt|", "F_{\\text{th}} = v_{\\text{rel}}\\left|\\frac{dm}{dt}\\right|", true],
        ["Impulse Theorem", "Area under F-t graph = m(v_f - v_i)", "\\vec{J} = \\Delta\\vec{p}", true],
        ["3rd Law Pairs", "Equal, opposite, same nature, on 2 different bodies", "\\vec{F}_{AB} = -\\vec{F}_{BA}", false]
      ]),
      branch("Constraints & Springs", "Pulleys, strings & instantaneous cuts", [
        ["Atwood Machine", "a = (m2-m1)g/(m1+m2), hinge load = 2T", "T = \\frac{2m_1 m_2}{m_1+m_2}g", true],
        ["Virtual Work", "Zero net work by ideal tension & normal", "\\sum \\vec{T}\\cdot\\vec{a} = 0", true],
        ["Spring Cuts", "kL = const; uncut spring force stays fixed at t = 0+", "k_1 L_1 = k_2 L_2", true]
      ]),
      branch("Non-Inertial Frames", "Pseudo force analysis", [
        ["Pseudo Force", "F_p = -m a_frame in accelerating frames", "\\vec{F}_p = -m\\vec{a}_f", true],
        ["Lift & Wedge", "N = m(g +/- a); smooth wedge no-slip a = g tan(theta)", "N = \\frac{mg}{\\cos\\theta}", true]
      ]),
      branch("Friction", "Static, kinetic, inclines & stacks", [
        ["Static vs Kinetic", "0 <= f_s <= mu_s N (self-adjusting); f_k = mu_k N", "f_k = \\mu_k N", true],
        ["Min Pull & Lock", "Pull at angle lambda; push locks if tan(alpha) >= 1/mu_s", "F_{\\min} = \\frac{\\mu_s mg}{\\sqrt{1+\\mu_s^2}}", true],
        ["Two-Block Method", "Assume common a_c, test f_req <= mu_s N_interface", "a_c = \\frac{F}{m_1+m_2}", true]
      ]),
      branch("Circular Dynamics", "Radial net force = mv^2 / R", [
        ["Banked Roads", "Ideal v0 = sqrt(Rg tan theta); rough v_max & v_min", "v_{\\max} = \\sqrt{Rg\\frac{\\tan\\theta+\\mu_s}{1-\\mu_s\\tan\\theta}}", true],
        ["Conical Pendulum", "cos(theta) = g/(omega^2 L), T_p = 2 pi sqrt(h/g)", "T_p = 2\\pi\\sqrt{\\frac{L\\cos\\theta}{g}}", false],
        ["Death Well Rotor", "Wall N supplies mv^2/R; friction holds mg", "v_{\\min} = \\sqrt{\\frac{Rg}{\\mu_s}}", true]
      ])
    ]
  },

  {
    slug: "work-energy-and-power",
    overview: "Work by constant/variable forces, work-energy theorem, conservative forces & potential energy stability, vertical circular motion, and power.",
    flashcards: [
      fc(
        "Work Done by Constant & Variable Forces",
        "Work Definition",
        "Write the general formula for work done by a force and state whether work is frame-dependent.",
        "$W = \\int \\vec{F}\\cdot d\\vec{r}$ (for constant $\\vec{F}$: $W = \\vec{F}\\cdot\\vec{s} = Fs\\cos\\theta$); YES, work is strictly reference-frame dependent because $d\\vec{r}$ depends on the frame!",
        [
          "In 1D, work equals the signed area under the $F_x$-$x$ graph.",
          "In Cartesian form: $W = \\int (F_x\\,dx + F_y\\,dy + F_z\\,dz)$.",
          "A force perpendicular to instantaneous velocity ($\\vec{F}\\perp\\vec{v}$, e.g. magnetic Lorentz force or centripetal force) always does ZERO work."
        ],
        {
          formulas: [f("General Work", "W = \\int \\vec{F}\\cdot d\\vec{r}"), f("Constant Force", "W = Fs\\cos\\theta")],
          trap: "Assuming work done by a force is the same in all inertial frames (force is invariant, displacement is NOT!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Concept"]
        }
      ),
      fc(
        "Work by Gravity & Spring Force",
        "Work by Specific Forces",
        "Write the exact work done by uniform gravity and by an ideal spring stretched from $x_i$ to $x_f$.",
        "$W_g = -mg(h_f - h_i) = -mg\\Delta h$ and $W_{\\text{spring}} = -\\frac{1}{2}k(x_f^2 - x_i^2)$ (both depend only on endpoints).",
        [
          "Both gravity and spring force are conservative: $W_c = -\\Delta U = U_i - U_f$.",
          "$x_i$ and $x_f$ MUST be measured from the spring's NATURAL (unstretched) length, NOT from equilibrium!",
          "External agent slowly stretching a spring from $x_1$ to $x_2$ does positive work $+\\frac{1}{2}k(x_2^2 - x_1^2)$."
        ],
        {
          formulas: [f("Gravity Work", "W_g = -mg\\Delta h"), f("Spring Work", "W_{\\text{sp}} = -\\frac{1}{2}k(x_f^2 - x_i^2)")],
          trap: "Forgetting the minus sign in $W_{\\text{spring}}$ or writing $-\\frac{1}{2}k(x_f - x_i)^2$ instead of $-\\frac{1}{2}k(x_f^2 - x_i^2)$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "Trap"]
        }
      ),
      fc(
        "Work Done by Friction & Normal Force",
        "Work by Specific Forces",
        "Can static friction or normal force do positive work? What about total work by kinetic friction on a two-body system?",
        "YES — static friction and normal force can each do positive, negative, or zero work on ONE body; however, total work by static friction on a non-slipping system is ZERO, while total work by kinetic friction on a system is ALWAYS NEGATIVE.",
        [
          "Example of positive $W_{f_s}$: upper block accelerated forward by static friction on a moving lower block.",
          "Example of positive $W_N$: lift floor pushing a passenger upward.",
          "Total kinetic friction work on two sliding bodies equals $-f_k d_{\\text{rel}} < 0$ (frame-independent thermal dissipation!)."
        ],
        {
          formulas: [f("System Static Friction", "W_{f_s,\\text{sys}} = 0"), f("System Kinetic Friction", "W_{f_k,\\text{sys}} = -f_k d_{\\text{rel}} < 0")],
          trap: "Claiming 'friction always does negative work' or 'normal force always does zero work'.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Concept", "JEE Main"]
        }
      ),
      fc(
        "Work-Energy Theorem (Universal Form)",
        "Work-Energy Theorem",
        "State the Work-Energy Theorem and clarify whether it holds in non-inertial frames and with friction.",
        "$W_{\\text{all}} = W_c + W_{nc} + W_{\\text{ext}} + W_{\\text{pseudo}} = \\Delta K = K_f - K_i$; it holds universally in ALL frames (just include $W_{\\text{pseudo}}$ in non-inertial frames).",
        [
          "Works even with friction, air drag, time-varying forces, and curved paths.",
          "For a block sliding down a curved rough surface of horizontal projection $L$ (friction $\\mu$): $W_f = -\\mu mg L$ ONLY if normal reaction $N \\approx mg\\cos\\theta$ (slowly/quasi-statically, no centrifugal $mv^2/R$ extra normal!).",
          "When sliding on a flat rough incline of horizontal base $L$: $W_f = -\\mu mg L$ is exact because $N = mg\\cos\\theta$."
        ],
        {
          formulas: [f("WET", "W_{\\text{all}} = K_f - K_i"), f("Flat Incline Friction Work", "W_f = -\\mu mg L_{\\text{horiz}}")],
          trap: "Using $W_f = -\\mu mg L$ on a fast-curved track where $N = mg\\cos\\theta \\pm mv^2/R$ changes friction.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "High-Yield"]
        }
      ),
      fc(
        "Kinetic Energy & Momentum Relation",
        "Kinetic Energy",
        "Relate kinetic energy $K$ and linear momentum $p$, and give the percentage-change shortcut.",
        "$K = \\frac{p^2}{2m}$ and $p = \\sqrt{2mK}$; for small changes ($< 5\\%$), $\\frac{\\Delta K}{K} \\approx 2\\frac{\\Delta p}{p}$, whereas for large changes use exact ratios.",
        [
          "If $p$ increases by $100\\%$ ($p \\to 2p$), $K$ becomes $4K$ (a $300\\%$ increase, NOT $200\\%$!).",
          "For equal momenta, the lighter body has GREATER kinetic energy ($K \\propto 1/m$).",
          "For equal kinetic energies, the heavier body has GREATER momentum ($p \\propto \\sqrt{m}$)."
        ],
        {
          formulas: [f("K-p Link", "K = \\frac{p^2}{2m}"), f("Exact Ratio", "\\frac{K_2}{K_1} = \\left(\\frac{p_2}{p_1}\\right)^2")],
          trap: "Using the small-change approximation $\\Delta K/K = 2\\Delta p/p$ when $\\Delta p/p$ is large (e.g. $20\\%$ or $50\\%$).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Formula", "PYQ"]
        }
      ),
      fc(
        "Conservative Force Tests",
        "Conservative Forces",
        "What are the mathematical tests to check whether a given 2D/3D force field $\\vec{F}(x,y,z)$ is conservative?",
        "Work over any closed loop is zero ($\\oint \\vec{F}\\cdot d\\vec{r} = 0$), work is path-independent, and curl vanishes: $\\frac{\\partial F_x}{\\partial y} = \\frac{\\partial F_y}{\\partial x}$ (plus cyclic pairs in 3D).",
        [
          "Every central force $\\vec{F} = f(r)\\hat{r}$ and every constant force is conservative.",
          "Examples of conservative forces: gravity, electrostatic force, ideal spring force.",
          "Examples of non-conservative forces: friction, viscous drag, induced electric field."
        ],
        {
          formulas: [f("Closed Loop", "\\oint \\vec{F}_c \\cdot d\\vec{r} = 0"), f("2D Curl Test", "\\frac{\\partial F_x}{\\partial y} = \\frac{\\partial F_y}{\\partial x}")],
          trap: "Checking only that $\\vec{F}$ depends on position $(x,y)$ — e.g. $\\vec{F} = y\\hat{i} - x\\hat{j}$ depends on position but is NON-conservative!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Concept", "JEE Main"]
        }
      ),
      fc(
        "Potential Energy & Force Gradient",
        "Potential Energy",
        "How do you recover conservative force $\\vec{F}_c$ from potential energy $U(x,y,z)$?",
        "$\\vec{F}_c = -\\nabla U = -\\left(\\frac{\\partial U}{\\partial x}\\hat{i} + \\frac{\\partial U}{\\partial y}\\hat{j} + \\frac{\\partial U}{\\partial z}\\hat{k}\\right)$; in 1D, $F = -\\frac{dU}{dx}$.",
        [
          "Potential energy is defined ONLY for conservative forces, and only differences $\\Delta U = -W_c$ are physically meaningful.",
          "Force always points in the direction of DECREASING potential energy.",
          "In polar/radial form for central forces: $F_r = -\\frac{dU}{dr}$."
        ],
        {
          formulas: [f("1D Force", "F = -\\frac{dU}{dx}"), f("3D Gradient", "\\vec{F} = -\\frac{\\partial U}{\\partial x}\\hat{i} - \\frac{\\partial U}{\\partial y}\\hat{j} - \\frac{\\partial U}{\\partial z}\\hat{k}")],
          trap: "Dropping the leading MINUS sign when differentiating $U(x)$ to find $F(x)$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formula", "High-Yield"]
        }
      ),
      fc(
        "Equilibrium Stability from U(x)",
        "Potential Energy Curves",
        "Classify stable, unstable, and neutral equilibrium using the derivatives of $U(x)$.",
        "Equilibrium occurs where $F = -\\frac{dU}{dx} = 0$: STABLE if $\\frac{d^2 U}{dx^2} > 0$ ($U$ min), UNSTABLE if $\\frac{d^2 U}{dx^2} < 0$ ($U$ max), NEUTRAL if $\\frac{d^2 U}{dx^2} = 0$ ($U$ flat).",
        [
          "For $U(r) = \\frac{A}{r^2} - \\frac{B}{r}$: equilibrium at $r_0 = \\frac{2A}{B}$ is stable ($U_{\\min} = -\\frac{B^2}{4A}$).",
          "At stable equilibrium, small displacements produce a restoring force $F \\approx -k_{\\text{eff}}\\Delta x$ with $k_{\\text{eff}} = \\left.\\frac{d^2 U}{dx^2}\\right|_{x_0}$.",
          "Allowed motion region on an energy diagram satisfies $K = E - U(x) \\ge 0$, with turning points where $U(x) = E$."
        ],
        {
          formulas: [f("Equilibrium", "\\frac{dU}{dx} = 0"), f("Stable", "\\frac{d^2 U}{dx^2} > 0"), f("Unstable", "\\frac{d^2 U}{dx^2} < 0")],
          trap: "Reversing the sign test and calling $d^2 U/dx^2 > 0$ unstable (remember $U$ is MINIMUM for stability!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Graphs", "PYQ"]
        }
      ),
      fc(
        "Mechanical Energy Conservation",
        "Conservation of Energy",
        "When is total mechanical energy $E = K + U$ conserved, and what is the equation when it is NOT conserved?",
        "$K_i + U_i = K_f + U_f$ holds ONLY when $W_{nc} + W_{\\text{ext}} = 0$; in general, $W_{nc} + W_{\\text{ext}} = \\Delta E_{\\text{mech}} = (K_f + U_f) - (K_i + U_i)$.",
        [
          "When friction acts, mechanical energy decreases by the magnitude of friction work: $\\Delta E = W_{f_k} < 0$.",
          "You can pick $U = 0$ at any convenient reference height, as long as you keep it consistent across initial and final states.",
          "Include BOTH gravitational ($mgh$) and elastic ($\\frac{1}{2}kx^2$) terms in $U$."
        ],
        {
          formulas: [f("Conserved", "K_i + U_i = K_f + U_f"), f("Generalized", "W_{nc} + W_{\\text{ext}} = \\Delta K + \\Delta U")],
          trap: "Applying $K_i + U_i = K_f + U_f$ when kinetic friction or an external pulling force is doing work.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Core"]
        }
      ),
      fc(
        "Vertical Circle: Speed & Tension",
        "Vertical Circular Motion",
        "For a mass $m$ on a string of length $L$ launched horizontally at bottom with speed $u$, write $v(\\theta)$ and $T(\\theta)$.",
        "$v^2 = u^2 - 2gL(1 - \\cos\\theta)$ and $T = \\frac{mv^2}{L} + mg\\cos\\theta = \\frac{mu^2}{L} - 2mg + 3mg\\cos\\theta$ ($\\theta$ from lowest point).",
        [
          "At bottom ($\\theta = 0$): $T_{\\text{bot}} = \\frac{mu^2}{L} + mg$.",
          "At top ($\\theta = 180^\\circ$): $T_{\\text{top}} = \\frac{mu^2}{L} - 5mg$.",
          "Tension difference between lowest and highest points is ALWAYS $T_{\\text{bot}} - T_{\\text{top}} = 6mg$ (independent of $u$ as long as string stays taut!)."
        ],
        {
          formulas: [f("Tension at Angle", "T = \\frac{mu^2}{L} - 2mg + 3mg\\cos\\theta"), f("Bottom-Top Diff", "T_{\\text{bot}} - T_{\\text{top}} = 6mg")],
          trap: "Saying $T_{\\text{bot}} - T_{\\text{top}} = 2mg$ (missing the $4mg$ kinetic energy change from height $2L$!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Vertical Circle", "High-Yield"]
        }
      ),
      fc(
        "Critical Speeds: String vs Rigid Rod",
        "Vertical Circular Motion",
        "Compare the minimum bottom speeds to complete a vertical circle of radius $L$ for a STRING vs a MASSLESS RIGID ROD.",
        "String (or inner loop track): $u_{\\min} = \\sqrt{5gL}$ ($v_{\\text{top}} = \\sqrt{gL}$, $T_{\\text{top}} = 0$). Rigid rod (or bead on wire): $u_{\\min} = \\sqrt{4gL} = 2\\sqrt{gL}$ ($v_{\\text{top}} = 0$).",
        [
          "For a string with $u = \\sqrt{5gL}$: $v_{\\text{bot}} = \\sqrt{5gL}$, $v_{\\text{mid}} = \\sqrt{3gL}$, $v_{\\text{top}} = \\sqrt{gL}$, and $T_{\\text{bot}} = 6mg, T_{\\text{mid}} = 3mg, T_{\\text{top}} = 0$.",
          "For a string with $u \\le \\sqrt{2gL}$: bob oscillates below the horizontal ($v = 0$ before $T = 0$).",
          "For a string with $\\sqrt{2gL} < u < \\sqrt{5gL}$: string slackens in the upper half where $\\cos\\theta = \\frac{2gL - u^2}{3gL}$ and bob enters projectile motion."
        ],
        {
          formulas: [f("String Critical", "u_{\\min,\\text{string}} = \\sqrt{5gL}"), f("Rod Critical", "u_{\\min,\\text{rod}} = \\sqrt{4gL}"), f("Slackening Angle", "\\cos\\theta = \\frac{2gL - u^2}{3gL}")],
          trap: "Using $\\sqrt{5gL}$ for a rigid rod or a bead threaded on a smooth circular ring (rod/ring can push outward, so $v_{\\text{top}} = 0$ suffices!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Vertical Circle", "Trap"]
        }
      ),
      fc(
        "Sliding Off a Smooth Hemisphere",
        "Vertical Circular Motion",
        "A small block starts from rest at the top of a fixed smooth hemisphere of radius $R$. Where does it lose contact?",
        "It loses contact ($N = 0$) at angle $\\phi = \\cos^{-1}(2/3) \\approx 48.2^\\circ$ from vertical, height $h = \\frac{2R}{3}$ above the base, and speed $v = \\sqrt{\\frac{2gR}{3}}$.",
        [
          "Radial equation: $mg\\cos\\phi - N = \\frac{mv^2}{R}$, energy: $\\frac{1}{2}mv^2 = mgR(1 - \\cos\\phi)$.",
          "Setting $N = 0$ yields $mg\\cos\\phi = 2mg(1 - \\cos\\phi) \\implies \\cos\\phi = \\frac{2}{3}$.",
          "If launched with initial horizontal speed $v_0$ at top: $\\cos\\phi = \\frac{2}{3} + \\frac{v_0^2}{3gR}$ (leaves immediately at top if $v_0 \\ge \\sqrt{gR}$)."
        ],
        {
          formulas: [f("Break-Off Angle", "\\cos\\phi = \\frac{2}{3}"), f("Break-Off Height", "h = \\frac{2R}{3}"), f("With Initial Speed", "\\cos\\phi = \\frac{2}{3} + \\frac{v_0^2}{3gR}")],
          trap: "Thinking the block leaves at the equator ($\\phi = 90^\\circ$) instead of $\\cos\\phi = 2/3$.",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Vertical Circle", "PYQ"]
        }
      ),
      fc(
        "Spring-Mass Drop & Max Compression",
        "Energy Applications",
        "Compare static equilibrium extension $x_{\\text{eq}}$ vs maximum extension $x_{\\max}$ when mass $m$ is released from rest on an unstretched vertical spring $k$.",
        "$x_{\\text{eq}} = \\frac{mg}{k}$ (from $F = 0$), whereas $x_{\\max} = \\frac{2mg}{k} = 2x_{\\text{eq}}$ (from energy conservation $mgx_{\\max} = \\frac{1}{2}kx_{\\max}^2$).",
        [
          "At $x = x_{\\text{eq}}$, speed is MAXIMUM (not zero!), so inertia carries the block to $2x_{\\text{eq}}$.",
          "If dropped from height $h$ above a vertical spring: $\\frac{1}{2}kx_{\\max}^2 = mg(h + x_{\\max})$ (don't forget the extra drop $x_{\\max}$!).",
          "Maximum kinetic energy occurs at $x = x_{\\text{eq}}$, where $K_{\\max} = mgh + \\frac{m^2 g^2}{2k}$."
        ],
        {
          formulas: [f("Sudden Release Max", "x_{\\max} = \\frac{2mg}{k}"), f("Drop from Height h", "\\frac{1}{2}kx_{\\max}^2 = mg(h + x_{\\max})")],
          trap: "Writing $\\frac{1}{2}kx_{\\max}^2 = mgh$ and forgetting the gravitational PE lost during the spring compression $x_{\\max}$ itself!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Springs", "Trap"]
        }
      ),
      fc(
        "Pulling a Hanging Chain onto a Table",
        "Energy Applications",
        "A uniform chain of mass $M$ and length $L$ has fraction $1/n$ hanging over a smooth table edge. Find the minimum work to pull it up.",
        "$W = \\frac{MgL}{2n^2}$, equal to the rise in gravitational potential energy of the hanging portion's center of mass.",
        [
          "Hanging mass $= \\frac{M}{n}$; its center of mass sits at depth $\\frac{L}{2n}$ below the table.",
          "Minimum work $= \\left(\\frac{M}{n}\\right)g\\left(\\frac{L}{2n}\\right) = \\frac{MgL}{2n^2}$.",
          "If a hanging fraction $1/n$ slips off smoothly from rest, its KE when the tail leaves the edge is $\\frac{MgL}{2}\\left(1 - \\frac{1}{n^2}\\right)$."
        ],
        {
          formulas: [f("Pull-Up Work", "W = \\frac{MgL}{2n^2}"), f("Slip-Off KE", "K = \\frac{MgL}{2}\\left(1 - \\frac{1}{n^2}\\right)")],
          trap: "Using depth $L/n$ instead of center-of-mass depth $L/(2n)$ (off by a factor of $2$!).",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Shortcut", "PYQ"]
        }
      ),
      fc(
        "Instantaneous & Average Power",
        "Power",
        "Write the formulas for instantaneous power, average power, and work from a $P$-$t$ graph.",
        "$P_{\\text{inst}} = \\frac{dW}{dt} = \\vec{F}\\cdot\\vec{v} = Fv\\cos\\theta$, $P_{\\text{avg}} = \\frac{W}{\\Delta t} = \\frac{\\Delta K}{\\Delta t}$, and $W = \\int P\\,dt$ (area under $P$-$t$ graph).",
        [
          "SI unit: Watt ($1\\,\\text{W} = 1\\,\\text{J/s}$); $1\\,\\text{hp} = 746\\,\\text{W}$.",
          "For a water pump lifting mass rate $\\mu = \\frac{dm}{dt}$ through height $h$ and ejecting at speed $v$: $P = \\mu gh + \\frac{1}{2}\\mu v^2$.",
          "For a water jet of area $A$, density $\\rho$, speed $v$: $\\mu = \\rho A v \\implies P = \\frac{1}{2}\\rho A v^3 \\propto v^3$."
        ],
        {
          formulas: [f("Instantaneous Power", "P = \\vec{F}\\cdot\\vec{v}"), f("Pump Power", "P = \\frac{dm}{dt}\\left(gh + \\frac{1}{2}v^2\\right)"), f("Jet Power", "P = \\frac{1}{2}\\rho A v^3")],
          trap: "Forgetting the kinetic energy power $\\frac{1}{2}\\mu v^2$ when a pump both lifts water AND ejects it at speed $v$.",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Power", "Formula"]
        }
      ),
      fc(
        "Constant-Power Motion Scaling Laws",
        "Power",
        "A body of mass $m$ starts from rest under constant power $P$. How do $v$, $a$, and $x$ scale with time $t$?",
        "$v = \\sqrt{\\frac{2Pt}{m}} \\propto t^{1/2}$, $a = \\sqrt{\\frac{P}{2mt}} \\propto t^{-1/2}$, $x = \\sqrt{\\frac{8P}{9m}}\\,t^{3/2} \\propto t^{3/2}$, and $v \\propto x^{1/3}$.",
        [
          "From $W = Pt = \\frac{1}{2}mv^2$, immediately get $v = \\sqrt{2Pt/m}$.",
          "Integrating $v(t)$ gives $x = \\frac{2}{3}\\sqrt{\\frac{2P}{m}}\\,t^{3/2} = \\sqrt{\\frac{8P}{9m}}\\,t^{3/2}$.",
          "Force decreases with time as $F = ma = \\sqrt{\\frac{mP}{2t}} \\propto t^{-1/2}$."
        ],
        {
          formulas: [f("Velocity", "v = \\sqrt{\\frac{2Pt}{m}}"), f("Displacement", "x = \\sqrt{\\frac{8P}{9m}}\\,t^{3/2}"), f("Force", "F = \\sqrt{\\frac{mP}{2t}}")],
          trap: "Applying constant-acceleration equations ($x = \\frac{1}{2}at^2$) when power is constant (acceleration is NOT constant!).",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Power", "JEE Main"]
        }
      )
    ],
    notes: [
      note(
        "Work Done by Constant, Variable & Specific Forces",
        [
          "Work is a scalar defined by $W = \\int \\vec{F}\\cdot d\\vec{r}$; for constant force, $W = Fs\\cos\\theta$; in 1D, $W = \\text{signed area under } F_x\\text{-}x$ graph.",
          "Work depends on the reference frame because displacement $d\\vec{r}$ is frame-dependent.",
          "Gravity work: $W_g = -mg\\Delta h$ (path-independent); Spring work: $W_{\\text{sp}} = -\\frac{1}{2}k(x_f^2 - x_i^2)$ where $x$ is measured from natural length.",
          "Static friction and normal force CAN do positive, negative, or zero work on individual bodies.",
          "Total work by static friction on a non-slipping two-body system is $0$; total work by kinetic friction on a sliding system is ALWAYS $-f_k d_{\\text{rel}} < 0$."
        ],
        {
          highYield: true,
          values: [v("Zero Work Case", "F perpendicular to instantaneous v"), v("Kinetic Friction Heat", "Q = f_k * d_rel (frame-independent)")],
          formulas: [f("Work", "W = \\int \\vec{F}\\cdot d\\vec{r}"), f("Spring Work", "W_{\\text{sp}} = -\\frac{1}{2}k(x_f^2 - x_i^2)")]
        }
      ),
      note(
        "Work-Energy Theorem & Kinetic Energy",
        [
          "Universal WET: $W_{\\text{all}} = W_c + W_{nc} + W_{\\text{ext}} + W_{\\text{pseudo}} = K_f - K_i$ (valid in inertial & non-inertial frames).",
          "Kinetic energy and momentum satisfy $K = \\frac{p^2}{2m}$ and $p = \\sqrt{2mK}$.",
          "For small changes: $\\frac{\\Delta K}{K} \\approx 2\\frac{\\Delta p}{p}$; for large changes, always use exact ratio $K_2/K_1 = (p_2/p_1)^2$.",
          "On a flat rough incline of horizontal base $L$, friction work is simply $W_f = -\\mu mg L$ (independent of slope angle $\\theta$).",
          "Uniform chain (mass $M$, length $L$, hanging fraction $1/n$) requires minimum work $W = \\frac{MgL}{2n^2}$ to pull onto a smooth table."
        ],
        {
          highYield: true,
          values: [v("Same p", "Lighter body has larger KE"), v("Same KE", "Heavier body has larger p")],
          formulas: [f("WET", "W_{\\text{all}} = \\Delta K"), f("K-p Link", "K = \\frac{p^2}{2m}")]
        }
      ),
      note(
        "Conservative Forces & Potential Energy",
        [
          "A force is conservative iff $\\oint \\vec{F}\\cdot d\\vec{r} = 0$ (path-independent) $\\iff \\frac{\\partial F_x}{\\partial y} = \\frac{\\partial F_y}{\\partial x}$ (and cyclic pairs in 3D).",
          "Potential energy change is defined strictly for conservative forces: $\\Delta U = U_f - U_i = -W_c = -\\int_i^f \\vec{F}_c\\cdot d\\vec{r}$.",
          "Inverse gradient relation: $\\vec{F}_c = -\\nabla U = -\\frac{\\partial U}{\\partial x}\\hat{i} - \\frac{\\partial U}{\\partial y}\\hat{j} - \\frac{\\partial U}{\\partial z}\\hat{k}$ (never drop the minus sign!).",
          "Mechanical energy $E = K + U$ is conserved iff $W_{nc} + W_{\\text{ext}} = 0$; otherwise $W_{nc} + W_{\\text{ext}} = \\Delta(K + U)$.",
          "Drop mass $m$ from height $h$ onto vertical spring $k$: $\\frac{1}{2}kx_{\\max}^2 = mg(h + x_{\\max})$; sudden release from $h = 0$ gives $x_{\\max} = \\frac{2mg}{k}$."
        ],
        {
          highYield: true,
          values: [v("Sudden Spring Release", "x_max = 2mg/k = 2 * x_eq"), v("Max KE Position", "At equilibrium x_eq = mg/k")],
          formulas: [f("1D Force", "F = -\\frac{dU}{dx}"), f("Generalized Energy", "W_{nc} + W_{\\text{ext}} = \\Delta K + \\Delta U")]
        }
      ),
      note(
        "Equilibrium & Potential Energy Graphs",
        [
          "Equilibrium positions occur where $F = -\\frac{dU}{dx} = 0$ (horizontal tangent on the $U$-$x$ curve).",
          "Stable equilibrium: $U$ is a local minimum ($\\frac{d^2 U}{dx^2} > 0$); restoring force pulls particle back.",
          "Unstable equilibrium: $U$ is a local maximum ($\\frac{d^2 U}{dx^2} < 0$); slight nudge drives particle away.",
          "Neutral equilibrium: $U$ is locally flat ($\\frac{d^2 U}{dx^2} = 0$).",
          "Since $K = E - U(x) \\ge 0$, motion is allowed ONLY where $U(x) \\le E$; intersections $U(x) = E$ are turning points ($v = 0$)."
        ],
        {
          highYield: true,
          values: [v("Stable", "dU/dx = 0 and d^2U/dx^2 > 0"), v("Unstable", "dU/dx = 0 and d^2U/dx^2 < 0")],
          formulas: [f("Small Oscillation Stiffness", "k_{\\text{eff}} = \\left.\\frac{d^2 U}{dx^2}\\right|_{x_0}"), f("Kinetic Energy", "K(x) = E - U(x)")]
        }
      ),
      note(
        "Vertical Circular Motion (String vs Rod)",
        [
          "With launch speed $u$ at bottom ($\\theta = 0$): $v^2 = u^2 - 2gL(1 - \\cos\\theta)$ and $T = \\frac{mu^2}{L} - 2mg + 3mg\\cos\\theta$.",
          "Always $T_{\\text{bot}} - T_{\\text{top}} = 6mg$ for any complete vertical circle.",
          "String / inner track minimum bottom speed: $u_{\\min} = \\sqrt{5gL}$ ($v_{\\text{mid}} = \\sqrt{3gL}$, $v_{\\text{top}} = \\sqrt{gL}$, $T_{\\text{top}} = 0$).",
          "String regimes: $u \\le \\sqrt{2gL}$ oscillates below $90^\\circ$; $\\sqrt{2gL} < u < \\sqrt{5gL}$ goes slack at $\\cos\\theta = \\frac{2gL - u^2}{3gL}$ then follows a parabola.",
          "Massless rigid rod / bead on wire: only needs $v_{\\text{top}} \\ge 0$, so $u_{\\min} = \\sqrt{4gL} = 2\\sqrt{gL}$."
        ],
        {
          highYield: true,
          values: [v("String u_min", "sqrt(5gL)"), v("Rod / Bead u_min", "sqrt(4gL) = 2 sqrt(gL)"), v("T_bot - T_top", "Always 6mg")],
          formulas: [f("Tension", "T = \\frac{mu^2}{L} - 2mg + 3mg\\cos\\theta"), f("Slack Angle", "\\cos\\theta = \\frac{2gL - u^2}{3gL}")]
        }
      ),
      note(
        "Hemisphere Break-Off & Loop-the-Loop",
        [
          "Block released from rest at top of smooth hemisphere (radius $R$): loses contact at $\\cos\\phi = \\frac{2}{3}$ (height $\\frac{2R}{3}$ from base, speed $\\sqrt{\\frac{2gR}{3}}$).",
          "With initial horizontal speed $v_0$ at top of hemisphere: $\\cos\\phi = \\frac{2}{3} + \\frac{v_0^2}{3gR}$; leaves at top if $v_0 \\ge \\sqrt{gR}$.",
          "Loop-the-loop minimum release height from rest to complete a vertical circular loop of radius $R$ is $H_{\\min} = \\frac{5R}{2}$ (from $mgH = \\frac{1}{2}m(5gR)$).",
          "For a block sliding inside a smooth vertical circular bowl of radius $R$ released from rim, normal reaction at bottom is $N = 3mg$."
        ],
        {
          highYield: false,
          values: [v("Hemisphere Leave Angle", "cos(phi) = 2/3 (~48.2 deg)"), v("Loop-the-Loop Height", "H_min = 2.5 R")],
          formulas: [f("Loop Height", "H_{\\min} = \\frac{5R}{2}"), f("Bowl Bottom N", "N = mg + \\frac{m(2gR)}{R} = 3mg")]
        }
      ),
      note(
        "Power & Constant-Power Dynamics",
        [
          "Instantaneous power $P = \\frac{dW}{dt} = \\vec{F}\\cdot\\vec{v} = Fv\\cos\\theta$; average power $P_{\\text{avg}} = \\frac{W}{\\Delta t}$.",
          "Work done equals area under the $P$-$t$ graph: $W = \\int P\\,dt = \\Delta K$.",
          "Under constant power $P$ starting from rest: $v = \\sqrt{\\frac{2Pt}{m}} \\propto t^{1/2}$, $x = \\sqrt{\\frac{8P}{9m}}t^{3/2} \\propto t^{3/2}$, $a \\propto t^{-1/2}$, $v \\propto x^{1/3}$.",
          "Water pump power: $P = \\frac{dm}{dt}\\left(gh + \\frac{1}{2}v^2\\right)$; horizontal water jet power: $P = \\frac{1}{2}\\rho A v^3$.",
          "Vehicle at constant max velocity $v_{\\max}$ against resistive force $F_r$: $P_{\\text{engine}} = F_r v_{\\max}$."
        ],
        {
          highYield: true,
          values: [v("1 Horsepower", "746 W"), v("Constant Power Scaling", "v ~ t^(1/2), x ~ t^(3/2), a ~ t^(-1/2)")],
          formulas: [f("Instantaneous Power", "P = \\vec{F}\\cdot\\vec{v}"), f("Const-Power x(t)", "x = \\sqrt{\\frac{8P}{9m}}\\,t^{3/2}")]
        }
      )
    ],
    mindMap: [
      branch("Work & WET", "Scalar integral & universal theorem", [
        ["Work Integral", "Frame-dependent area under F_x-x graph", "W = \\int \\vec{F}\\cdot d\\vec{r}", true],
        ["Gravity & Spring", "Path-independent; x from natural length", "W_{\\text{sp}} = -\\frac{1}{2}k(x_f^2 - x_i^2)", true],
        ["Friction Work", "System static = 0; system kinetic = -f_k d_rel < 0", "", false],
        ["Work-Energy Theorem", "Valid in all frames (include W_pseudo)", "W_{\\text{all}} = \\Delta K", true]
      ]),
      branch("Potential Energy", "Conservative fields & stability", [
        ["Curl Test", "Path-independent; dFx/dy = dFy/dx", "\\oint \\vec{F}_c\\cdot d\\vec{r} = 0", false],
        ["Force Gradient", "Negative derivative of U(x,y,z)", "\\vec{F}_c = -\\nabla U", true],
        ["Stability Rules", "Stable: d^2U/dx^2 > 0; Unstable: < 0", "\\frac{dU}{dx} = 0", true]
      ]),
      branch("Energy Conservation", "Springs, chains & K-p relation", [
        ["Mechanical Energy", "W_nc + W_ext = delta(K + U)", "K_i + U_i = K_f + U_f", true],
        ["Spring Drop", "Sudden release x_max = 2mg/k", "\\frac{1}{2}kx^2 = mg(h+x)", true],
        ["K-p Link", "K = p^2 / (2m); exact ratios for big %", "K = \\frac{p^2}{2m}", false]
      ]),
      branch("Vertical Circle", "String, rod & hemisphere break-off", [
        ["Tension Law", "T_bot - T_top = 6mg always", "T = \\frac{mu^2}{L} - 2mg + 3mg\\cos\\theta", true],
        ["String vs Rod", "String needs sqrt(5gL); rod needs sqrt(4gL)", "u_{\\min} = \\sqrt{5gL}", true],
        ["Hemisphere Drop", "Leaves at cos(phi) = 2/3, h = 2R/3", "\\cos\\phi = \\frac{2}{3}", true]
      ]),
      branch("Power", "Rate of work & constant-P motion", [
        ["Instantaneous Power", "Dot product of F and v; P-t area = W", "P = \\vec{F}\\cdot\\vec{v}", false],
        ["Const-Power Scaling", "v ~ t^(1/2), x ~ t^(3/2), F ~ t^(-1/2)", "x = \\sqrt{\\frac{8P}{9m}}t^{3/2}", true],
        ["Pump & Jet", "Lift + KE rate; jet scales as v^3", "P = \\frac{1}{2}\\rho A v^3", false]
      ])
    ]
  }
];

export default PACK;