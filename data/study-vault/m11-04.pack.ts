import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "linear-inequalities",
    overview: "Inequality manipulation rules, reciprocal & squaring traps, wavy curve (method of intervals), even/odd multiplicity & always-positive factors, rational inequalities, modulus & double-modulus inequalities, triangle equalities, irrational square-root inequalities, exp/log base flips, and 2-variable graphical regions.",
    flashcards: [
      fc(
        "Core Inequality Rules & Reciprocal Flip Trap",
        "Wavy Curve Method",
        "State when multiplying, squaring, or taking reciprocals preserves vs flips an inequality $a < b$.",
        "Adding/subtracting any real $c$ preserves the sign. Multiplying/dividing by $c > 0$ preserves; by **$c < 0$ flips**. **Reciprocal**: if $a, b$ share the **SAME sign** ($ab > 0$) and $a < b$, then **$\\frac{1}{a} > \\frac{1}{b}$**; if **$a < 0 < b$**, then **$\\frac{1}{a} < 0 < \\frac{1}{b}$** (sign does NOT flip!). **Squaring**: $0 \\le a < b \\implies a^2 < b^2$; if $a < 0 < b$, then $0 \\le x^2 < \\max(a^2, b^2)$!",
        [
          "Adding two same-direction inequalities ($a < b$ and $c < d$) gives $a + c < b + d$, but **NEVER subtract** or **divide** them term-by-term!",
          "For $x \\in (-3, 2)$: $x^2 \\in **[0,\\, 9)**$ (NOT $(4, 9)$ — always include $0$ when the interval crosses zero!).",
          "For $x \\in (-3, 2)$, $\\frac{1}{x} \\in (-\\infty, -\\frac{1}{3}) \\cup (\\frac{1}{2}, \\infty)$ (splits around the pole $x = 0$!)."
        ],
        {
          formulas: [f("Reciprocal Same Sign", "ab > 0,\\; a < b \\implies \\frac{1}{a} > \\frac{1}{b}"), f("Cross-Zero Square", "-3 < x < 2 \\implies 0 \\le x^2 < 9")],
          trap: "Squaring $-3 < x < 2$ to get $9 > x^2 > 4$ (misses $0 \\le x^2 \\le 4$!) or flipping $-2 < 3$ into $-1/2 > 1/3$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Basics", "Trap"]
        }
      ),
      fc(
        "Wavy Curve (Method of Intervals) 5-Step Algorithm",
        "Wavy Curve Method",
        "List the exact 5 steps of the Wavy Curve method to solve $\\frac{P(x)}{Q(x)} \\ge 0$ (or $< 0$).",
        "1) Move all terms to LHS so RHS is **$0$**, and combine into a single fraction $\\frac{P(x)}{Q(x)}$. 2) Factor completely into linear $(x - r_i)^{k_i}$ and irreducible quadratics. 3) Ensure the **coefficient of $x$ in every factor is $+1$** (pull out $-1$ and flip inequality if needed!). 4) Plot all critical points (zeros of $P$ and $Q$) in ascending order on the number line. 5) Start with **$+$** on the rightmost interval and move left: **flip sign at odd power $k_i$**, **keep sign at even power $k_i$**!",
        [
          "Always **hollow-circle (exclude)** every zero of the denominator $Q(x)$, even for $\\le$ or $\\ge$ inequalities!",
          "Pulling a minus sign out of $(2 - x)^3 = -(x - 2)^3$ flips the inequality; pulling out of $(2 - x)^2 = (x - 2)^2$ does NOT flip it!",
          "Quick sanity check: plug a huge number like $x = 1000$ to confirm the rightmost interval is truly positive."
        ],
        {
          formulas: [f("Factor Form", "\\frac{\\prod (x - a_i)^{p_i}}{\\prod (x - b_j)^{q_j}} \\ge 0"), f("Negative Factor", "(a - x)^{2k+1} = -(x - a)^{2k+1}")],
          trap: "Starting with $+$ on the right while a factor like $(3 - x)$ still has a negative coefficient of $x$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Wavy Curve", "High-Yield"]
        }
      ),
      fc(
        "Even Multiplicity & Isolated Point Traps",
        "Wavy Curve Method",
        "How do even-powered factors $(x - a)^{2k}$ behave in strict ($>, <$) vs non-strict ($\\ge, \\le$) inequalities?",
        "At an **even-powered numerator factor $(x - a)^{2k}$**, the sign does **NOT flip** across $x = a$: (1) In **$\\ge 0$**, **INCLUDE** isolated point $x = a$ even if both surrounding intervals are $-$! (2) In **$> 0$**, **EXCLUDE** $x = a$ even if both surrounding intervals are $+$! (3) In **$\\le 0$**, **INCLUDE** isolated point $x = a$ even if surrounded by $+$! (4) In **$< 0$**, **EXCLUDE** $x = a$!",
        [
          "Example 1: $(x - 2)^2(x - 5) \\le 0 \\implies (-\\infty,\\, 5]$ (already contains $2$); $(x - 2)^2(x - 5) \\ge 0 \\implies **\\{2\\} \\cup [5,\\, \\infty)**$ (don't miss the lonely point $\\{2\\}$!).",
          "Example 2: $(x - 2)^2(x - 5) < 0 \\implies **(-\\infty,\\, 2) \\cup (2,\\, 5)**$ (must punch out $x = 2$!).",
          "Never just erase $(x - a)^{2k}$ from an inequality — ALWAYS record $x = a$ separately as a candidate point (include for $\\ge/\\le$ in numerator, exclude for $>/<$/denominator)!"
        ],
        {
          formulas: [f("Isolated Zero", "(x - 2)^2(x - 5) \\ge 0 \\implies \\{2\\} \\cup [5, \\infty)"), f("Strict Hole", "(x - 2)^2(x - 5) < 0 \\implies (-\\infty, 2) \\cup (2, 5)")],
          trap: "Deleting $(x - 2)^2$ completely without restoring $\\{2\\}$ in $\\ge / \\le$ or punching out $\\{2\\}$ in strict $> / <$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Wavy Curve", "Trap"]
        }
      ),
      fc(
        "Always-Positive Factors & Cancellation Traps",
        "Wavy Curve Method",
        "Which factors can be safely dropped from an inequality, and why must common factors like $\\frac{x - 3}{x - 3}$ NOT vanish from the domain?",
        "Factors that are **strictly positive** for all $x \\in \\mathbb{R}$ can be safely discarded: **irreducible quadratics $ax^2 + bx + c$ with $a > 0$ and $D < 0$** (e.g. $x^2 + x + 1 > 0$, $x^2 + 4 > 0$), and **$e^{f(x)} > 0$**. **Never cancel a variable factor $(x - c)$** between numerator and denominator without recording **$x \\ne c$** (and in $\\ge / \\le$, denominator $x = c$ stays strictly excluded!).",
        [
          "For non-negative factors like $|x - c|$ or $\\sqrt{x - c}$: record the **domain** ($x \\ge c$ for $\\sqrt{x - c}$) AND test $x = c$ explicitly before dropping the positive part!",
          "For $2^{f(x)} - 1$: has the exact same sign as $f(x)$ (since $2^u - 1$ is strictly increasing with zero at $u = 0$!).",
          "If a factor is strictly negative ($a < 0$ and $D < 0$), drop it AND **flip the inequality sign**!"
        ],
        {
          formulas: [f("Strict Positive Quad", "ax^2 + bx + c > 0\\;\\forall x \\iff a > 0,\\; D < 0")],
          trap: "Cancelling $(x - 1)$ in $\\frac{(x - 1)(x - 3)}{x - 1} \\ge 0$ and keeping $x = 1$ inside the answer $[3, \\infty)$ or $[1, 3]$ — $x = 1$ makes the denominator $0$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Domain", "Trap"]
        }
      ),
      fc(
        "Why Cross-Multiplication Fails in Rational Inequalities",
        "Modulus & Rational Inequalities",
        "Explain why $\\frac{x + 2}{x - 1} < 3$ cannot be solved as $x + 2 < 3(x - 1)$ and show the exact method.",
        "The sign of $(x - 1)$ is **unknown** (positive for $x > 1$, negative for $x < 1$), so multiplying by $(x - 1)$ breaks the inequality for half the number line! Always **subtract RHS**: $\\frac{x + 2}{x - 1} - 3 < 0 \\implies \\frac{5 - 2x}{x - 1} < 0 \\implies \\frac{2x - 5}{x - 1} > 0 \\implies x \\in **(-\\infty, 1) \\cup (\\frac{5}{2}, \\infty)**$.",
        [
          "Only cross-multiply if the denominator is **proven strictly positive** for all $x$ in the domain (e.g. $x^2 + 1 > 0$).",
          "For double rational inequalities $a < \\frac{f(x)}{g(x)} < b$, split into TWO inequalities ($\\frac{f}{g} - a > 0$ AND $\\frac{f}{g} - b < 0$) and take the **intersection**!",
          "Always double-check whether endpoints satisfy the original inequality."
        ],
        {
          formulas: [f("Correct Rewrite", "\\frac{f(x)}{g(x)} < k \\iff \\frac{f(x) - k\\,g(x)}{g(x)} < 0")],
          trap: "Multiplying both sides of $\\frac{f(x)}{g(x)} < k$ by $g(x)$ when $g(x)$ can be negative!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Rational", "Core"]
        }
      ),
      fc(
        "Fundamental Modulus Inequalities ($|x| < a$, $|x| > a$, Annulus)",
        "Modulus & Rational Inequalities",
        "Write the exact solution sets for $|x| < a$, $|x| > a$, and $a \\le |x| \\le b$ — including the $a \\le 0$ edge cases!",
        "1) **$|x| < a$**: **$(-a,\\, a)$** if $a > 0$; **$\\emptyset$** if $a \\le 0$. 2) **$|x| \\le a$**: **$[-a,\\, a]$** if $a \\ge 0$ ($\\{0\\}$ at $a = 0$); **$\\emptyset$** if $a < 0$. 3) **$|x| > a$**: **$(-\\infty, -a) \\cup (a, \\infty)$** if $a > 0$; **$\\mathbb{R} \\setminus \\{0\\}$** if $a = 0$; **$\\mathbb{R}$** if $a < 0$. 4) **$a \\le |x| \\le b$** ($0 < a \\le b$): **$[-b,\\, -a] \\cup [a,\\, b]$**.",
        [
          "Remember **$|f(x)| < g(x)$** implies $g(x) > 0$ AND $-g(x) < f(x) < g(x)$ (equivalently $f(x)^2 < g(x)^2$ when $g(x) > 0$).",
          "Remember **$|f(x)| > g(x)$** means **$f(x) > g(x)$ OR $f(x) < -g(x)$** (automatically holds whenever $g(x) < 0$!).",
          "Quick check: $|x - 2| \\le 5 \\iff -3 \\le x \\le 7$ (distance from $2$ is at most $5$!)."
        ],
        {
          formulas: [f("Standard Mod", "|x| < a \\iff -a < x < a\\;(a > 0)"), f("Double Bound", "a \\le |x| \\le b \\iff x \\in [-b, -a] \\cup [a, b]")],
          trap: "Writing $\\mathbb{R}$ for $|x| > 0$ (must exclude **$x = 0$**: $\\mathbb{R} \\setminus \\{0\\}$!) or forgetting $-b \\le x \\le -a$ in $a \\le |x| \\le b$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Modulus", "High-Yield"]
        }
      ),
      fc(
        "Modulus Comparison ($|f| < |g|$) & Sign-Difference Tricks",
        "Modulus & Rational Inequalities",
        "Write the fastest algebraic rewrites for $|f(x)| < |g(x)|$ and $|f(x)| + |g(x)| = |f(x) + g(x)|$.",
        "1) **$|f(x)| < |g(x)|$**: both sides are non-negative, so square immediately: **$[f(x) - g(x)][f(x) + g(x)] < 0$**! 2) **$|f| + |g| = |f + g| \\iff f \\cdot g \\ge 0$**! 3) **$|f| + |g| = |f - g| \\iff f \\cdot g \\le 0$**! 4) **$|f| - |g| = |f - g| \\iff g(f - g) \\ge 0$** (i.e. $f, g$ same sign and $|f| \\ge |g|$)!",
        [
          "For **$|f(x)| = f(x) \\iff f(x) \\ge 0$**; **$|f(x)| = -f(x) \\iff f(x) \\le 0$**.",
          "Example: solve $|x^2 - 5x + 6| = -(x^2 - 5x + 6)$ in one second $\\implies x^2 - 5x + 6 \\le 0 \\implies x \\in [2, 3]$!",
          "Example: $|x - 1| + |x - 4| = 3$: since $(x-1) + (4-x) = 3$, this is $|A| + |B| = |A + B| \\implies (x-1)(4-x) \\ge 0 \\implies x \\in [1, 4]$!"
        ],
        {
          formulas: [f("Square Difference", "|f| < |g| \\iff (f - g)(f + g) < 0"), f("Triangle Equality", "|f| + |g| = |f + g| \\iff f g \\ge 0")],
          trap: "Using $f \\cdot g > 0$ instead of **$f \\cdot g \\ge 0$** — endpoints where $f = 0$ or $g = 0$ ALWAYS satisfy $|f| + |g| = |f + g|$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Modulus", "Shortcut"]
        }
      ),
      fc(
        "Multiple-Modulus Piecewise Solving & Graph Shortcut",
        "Modulus & Rational Inequalities",
        "Outline the critical-point piecewise method and fast distance-graph method for $|x - a| + |x - b| \\le c$.",
        "1) Mark critical points $a < b$ (zeros inside each modulus). 2) For **$|x - a| + |x - b|$**: min value is **$b - a$** (held flat across the entire interval **$[a, b]$**!). Outside $[a, b]$, value rises with slope **$\\pm 2$**! Thus: if $c < b - a$, **no solution ($\\emptyset$)**; if $c = b - a$, **$[a, b]$**; if $c > b - a$, extend **$\\frac{c - (b - a)}{2}$** past both ends: **$[a - \\frac{c-(b-a)}{2},\\; b + \\frac{c-(b-a)}{2}]$**!",
        [
          "Check $|x - 1| + |x - 5| \\le 8$: flat min $= 4$ on $[1, 5]$; excess $= 8 - 4 = 4 \\implies$ extend $4/2 = 2$ on each side $\\implies **[-1,\\, 7]**$!",
          "For **$|x - a| - |x - b|$** ($a < b$): range is strictly **$[-(b - a),\\; +(b - a)]$** (flat at $b - a$ for $x \\le a$, flat at $-(b - a)$ for $x \\ge b$, slope $-2$ between $a$ and $b$!).",
          "For $3+$ moduli, evaluate $f(x)$ at every critical point and check slopes on both outer rays — connect dots linearly!"
        ],
        {
          formulas: [f("Sum of 2 Moduli", "|x-a| + |x-b| \\ge |a - b|"), f("Diff of 2 Moduli", "|\\,|x-a| - |x-b|\\,| \\le |a - b|")],
          trap: "Forgetting that $|x - 1| + |x - 5|$ has slope **$\\pm 2$** (NOT $\\pm 1$!) outside $[1, 5]$ when finding endpoints!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Modulus", "Shortcut"]
        }
      ),
      fc(
        "Irrational (Square-Root) Inequalities",
        "Modulus & Rational Inequalities",
        "Write the exact equivalent systems for $\\sqrt{f(x)} < g(x)$ and $\\sqrt{f(x)} > g(x)$ (preventing squaring traps!).",
        "1) **$\\sqrt{f(x)} < g(x)$**: **$f(x) \\ge 0$ AND $g(x) > 0$ AND $f(x) < [g(x)]^2$**! 2) **$\\sqrt{f(x)} > g(x)$**: **Case 1**: ($f(x) \\ge 0$ AND $g(x) < 0$) **UNION Case 2**: ($g(x) \\ge 0$ AND $f(x) > [g(x)]^2$)! (For $\\ge$, change strict signs to $\\ge$ and in Case 2 $f \\ge g^2$.)",
        [
          "Why $\\sqrt{f} > g$ needs Case 1: whenever $g(x) < 0$, the non-negative root $\\sqrt{f(x)} \\ge 0$ is **automatically greater than negative $g(x)$** as long as $f(x)$ is defined ($f \\ge 0$)!",
          "Always remember **$\\sqrt{x^2} = |x|$**, NEVER just $x$!",
          "Example: $\\sqrt{x + 2} > x$: Case 1 ($x \\in [-2, 0)$) $\\cup$ Case 2 ($x \\ge 0$ and $x + 2 > x^2 \\implies x \\in [0, 2)$) $= **[-2,\\, 2)**$!"
        ],
        {
          formulas: [f("sqrt(f) < g", "f \\ge 0,\\; g > 0,\\; f < g^2"), f("sqrt(f) > g", "(f \\ge 0,\\; g < 0) \\cup (g \\ge 0,\\; f > g^2)")],
          trap: "Simply squaring $\\sqrt{x + 2} > x$ into $x + 2 > x^2$ (gives $(-1, 2)$, wrongly dropping $[-2, -1]$ where RHS is negative!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Irrational", "High-Yield"]
        }
      ),
      fc(
        "Exponential & Logarithmic Inequalities (Base Flip!)",
        "Modulus & Rational Inequalities",
        "State how base $a > 1$ vs $0 < a < 1$ controls $a^{f(x)} > a^{g(x)}$ and $\\log_a f(x) > \\log_a g(x)$, plus the critical domain check.",
        "**Base $a > 1$** (increasing): **PRESERVES** sign ($f > g$). **Base $0 < a < 1$** (decreasing): **FLIPS** sign ($f < g$)! For **logarithms**, ALWAYS intersect your solution with the strict domain: **$f(x) > 0$, $g(x) > 0$**, and if base is variable $h(x)$: **$h(x) > 0, h(x) \\ne 1$** (split into $0 < h(x) < 1$ and $h(x) > 1$!).",
        [
          "Sign of $\\log_a x$: positive when $a, x$ lie on the **same side of $1$** (both $> 1$ or both in $(0, 1)$); negative when on **opposite sides of $1$**!",
          "Wavy-curve trick for **$\\log_a b$**: has the exact same sign as **$(a - 1)(b - 1)$** (for $a > 0, a \\ne 1, b > 0$!)!",
          "Example: $\\log_{0.5}(x - 1) > 2 \\implies 0 < x - 1 < (0.5)^2 = 0.25 \\implies x \\in **(1,\\, 1.25)**$!"
        ],
        {
          formulas: [f("Log Sign Trick", "\\operatorname{sgn}(\\log_a b) = \\operatorname{sgn}((a-1)(b-1))"), f("0 < a < 1 Flip", "\\log_a f > k \\implies 0 < f < a^k")],
          trap: "Forgetting the lower domain bound **$f(x) > 0$** after flipping $\\log_{0.5}(x - 1) > 2$ into $x - 1 < 0.25$ (gives $(-\\infty, 1.25)$ instead of $(1, 1.25)$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Logarithmic", "High-Yield"]
        }
      ),
      fc(
        "Quadratic & Nested Wavy-Curve Inequalities",
        "Wavy Curve Method",
        "State how to solve $\\frac{P(x)}{Q(x)} \\ge 0$ when combined with modulus or GIF factors like $(|x| - 2)(x^2 - 1) \\le 0$.",
        "Break modulus into **$|x| - a$**: substitute $t = |x| \\ge 0$ first! Solve the resulting wavy curve for $t$ keeping only **$t \\ge 0$**, then translate each valid interval back to $x$ ($t \\in [0, a] \\to [-a, a]$; $t \\in [a, b] \\to [-b, -a] \\cup [a, b]$!).",
        [
          "Example: $\\frac{|x| - 2}{|x| - 5} \\ge 0$: put $t = |x| \\ge 0 \\implies t \\in [0, 2] \\cup (5, \\infty) \\implies x \\in **[-2, 2] \\cup (-\\infty, -5) \\cup (5, \\infty)**$!",
          "Note: for **$(|x| + c)$** with $c > 0$, it is strictly positive everywhere and can be dropped immediately!",
          "For **$(x^2 - 4)$** inside $\\frac{x^2 - 4}{x - 2}$, always factor completely to $\\frac{(x-2)(x+2)}{x-2}$ and exclude $x = 2$."
        ],
        {
          formulas: [f("Substitution", "t = |x| \\ge 0 \\implies \\text{keep only } t \\ge 0")],
          trap: "Including negative $t$ values when solving a wavy curve in $t = |x|$ (remember $|x|$ is never negative!)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Modulus", "Shortcut"]
        }
      ),
      fc(
        "Linear Inequalities in Two Variables & Feasible Region",
        "Wavy Curve Method",
        "Outline how to shade the solution region of a system of linear inequalities $ax + by \\le c$ in the $xy$-plane.",
        "1) Draw boundary line $ax + by = c$: **SOLID line** for $\\le, \\ge$ (slack); **DASHED/dotted line** for $<, >$ (strict). 2) Test a point NOT on the line — usually **$(0, 0)$**! If $(0, 0)$ satisfies the inequality, shade the origin's half-plane; otherwise shade the opposite side. 3) If the line passes through $(0, 0)$, pick $(1, 0)$ or $(0, 1)$ instead! 4) Final solution is the **intersection** of all shaded half-planes (feasible region).",
        [
          "Note that $|x| + |y| \\le a$ ($a > 0$) encloses a **square diamond** with vertices $(\\pm a, 0), (0, \\pm a)$ and area **$2a^2$**!",
          "For **$\\max(|x|, |y|) \\le a$**: encloses an axis-aligned square $[-a, a] \\times [-a, a]$ of area **$4a^2$**!",
          "Linear programming optimum always occurs at a **corner point (vertex)** of a bounded feasible region."
        ],
        {
          formulas: [f("Diamond Area", "\\text{Area}(|x|+|y| \\le a) = 2a^2"), f("Square Area", "\\text{Area}(\\max(|x|,|y|) \\le a) = 4a^2")],
          trap: "Testing $(0, 0)$ on a boundary line like $2x - 3y > 0$ that passes directly through the origin!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Graphical", "NCERT"]
        }
      )
    ],
    notes: [
      note(
        "Wavy Curve & Rational Inequality Rules",
        [
          "Always shift terms to LHS (RHS $= 0$), factor completely, make every $x$-coeff **$+1$**, exclude denominator roots, flip sign at odd multiplicity, keep sign at even multiplicity.",
          "Never cancel common factors without preserving domain holes ($x \\ne c$); restore isolated numerator even-power roots for $\\ge / \\le$ (punch out for $> / <$!).",
          "Never cross-multiply $\\frac{f}{g} < k$ unless $g(x) > 0$ everywhere; reciprocal flips only when $ab > 0$."
        ],
        {
          highYield: true,
          values: [v("Even-Power Zero", "Keep in >= / <=, punch out in > / <"), v("Cross-Zero Square", "-3<x<2 => 0 <= x^2 < 9")],
          formulas: [f("Rational Move", "\\frac{f(x) - k\\,g(x)}{g(x)} < 0"), f("Same-Sign Flip", "ab>0,\\; a<b \\implies \\frac{1}{a}>\\frac{1}{b}")]
        }
      ),
      note(
        "Modulus, Square-Root, Log & Graphical Inequalities",
        [
          "$|x| < a \\iff (-a, a)$; $a \\le |x| \\le b \\iff [-b, -a] \\cup [a, b]$; $|f| < |g| \\iff (f-g)(f+g) < 0$; $|f|+|g| = |f+g| \\iff fg \\ge 0$.",
          "$\\sqrt{f} < g \\iff f \\ge 0, g > 0, f < g^2$. $\\sqrt{f} > g \\iff (f \\ge 0, g < 0) \\cup (g \\ge 0, f > g^2)$.",
          "Log base $0 < a < 1$ **flips sign** — always keep argument $> 0$! $\\operatorname{sgn}(\\log_a b) = \\operatorname{sgn}((a-1)(b-1))$.",
          "Area of $|x| + |y| \\le a$ is **$2a^2$**; use solid line for $\\le/\\ge$, dashed for $</>$."
        ],
        {
          highYield: true,
          values: [v("Log Sign Trick", "(a - 1)(b - 1)"), v("|x| + |y| <= a Area", "2 a^2")],
          formulas: [f("sqrt(f) > g", "(f\\ge 0,\\;g<0)\\cup(g\\ge 0,\\;f>g^2)"), f("Mod Square", "|f|<|g|\\iff(f-g)(f+g)<0")]
        }
      )
    ],
    mindMap: [
      branch("Wavy Curve & Rational", "Multiplicity, domain holes & flips", [
        ["Wavy Curve", "RHS=0, +1 x-coeffs; odd flips, even keeps", "\\frac{P(x)}{Q(x)}\\ge 0", true],
        ["Traps", "Isolate even zeros; no cross-mult; ab>0 reciprocal flip", "ab>0\\implies 1/a>1/b", true]
      ]),
      branch("Modulus & Roots", "Distance bounds & squaring rules", [
        ["Modulus", "a<=|x|<=b; |f|<|g| => (f-g)(f+g)<0; |x-a|+|x-b|>=|a-b|", "|f|+|g|=|f+g|\\iff fg\\ge 0", true],
        ["Irrational Roots", "Split g<0 vs g>=0 for sqrt(f)>g", "f\\ge 0,\\;g>0,\\;f<g^2", true]
      ]),
      branch("Exp, Log & Graphs", "Base flips & half-planes", [
        ["Exp & Log", "0<a<1 flips; argument > 0; sgn((a-1)(b-1))", "0<f<a^k", true],
        ["2D Graphs", "Solid <=/>=, dashed </>; diamond area 2a^2", "A(|x|+|y|\\le a)=2a^2", false]
      ])
    ]
  },

  {
    slug: "mathematical-reasoning",
    overview: "Statements vs open sentences, logical connectives (AND, OR, NOT, conditional, biconditional), truth tables, tautology/contradiction/contingency, converse/inverse/contrapositive, De Morgan & negation of implications/biconditionals/quantifiers, algebra of statements, and JEE equivalence traps.",
    flashcards: [
      fc(
        "Mathematical Statement vs Non-Statement",
        "Truth Tables & Logical Connectives",
        "Define a mathematically acceptable statement and list the 4 types of sentences that are NOT statements.",
        "A **statement (proposition)** is a declarative sentence that is **unambiguously either TRUE or FALSE, but NOT both** (e.g. '7 is even' is a statement — it is False!). **NOT statements**: (1) **Questions** ('How are you?'), (2) **Commands / Exclamations** ('Close the door!'), (3) **Opinions / Subjective remarks** ('Maths is hard'), (4) **Open sentences with free variables** ('**$x + 5 = 9$**' or 'He is tall')!",
        [
          "Notice: a **false** fact (like 'The sum of interior angles of a triangle is $200^\\circ$') IS a valid mathematical statement!",
          "Time-dependent ambiguous sentences like 'Today is Monday' without fixing the date are treated as non-statements in NCERT.",
          "With a quantifier ('There exists $x \\in \\mathbb{R}$ such that $x + 5 = 9$'), an open sentence becomes a **valid statement**!"
        ],
        {
          formulas: [f("Truth Values", "p \\in \\{\\text{T},\\; \\text{F}\\}\\;(\\text{never both})")],
          trap: "Rejecting a mathematically false sentence as 'not a statement' — a sentence only needs a definite truth value (T **or** F)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Statements", "NCERT"]
        }
      ),
      fc(
        "Core Connectives: Negation, AND ($\\land$) & OR ($\\lor$)",
        "Truth Tables & Logical Connectives",
        "State the exact truth-table triggers for $\\sim p$, $p \\land q$, and $p \\lor q$, and contrast inclusive vs exclusive OR.",
        "**Negation ($\\sim p$)**: flips T $\\leftrightarrow$ F. **Conjunction ($p \\land q$, AND)**: **T only when BOTH $p$ and $q$ are T** (else F; words: *and, but, while, yet*). **Disjunction ($p \\lor q$, OR)**: **F only when BOTH $p$ and $q$ are F** (else T; standard mathematical OR is **INCLUSIVE** — allows both true!).",
        [
          "For $n$ distinct atomic statements ($p, q, r, \\dots$), a complete truth table has **$2^n$ rows** (and **$2^{2^n}$** distinct Boolean functions!).",
          "Watch **exclusive OR**: 'A number is either even or odd' (cannot be both simultaneously); standard $p \\lor q$ is inclusive unless stated otherwise.",
          "Note 'but' in English (e.g. '2 is even but 3 is odd') translates strictly to **AND ($p \\land q$)**!"
        ],
        {
          formulas: [f("Truth Table Rows", "\\text{Rows} = 2^n,\\quad \\text{Distinct Functions} = 2^{2^n}")],
          trap: "Treating English 'but' as negation or thinking $p \\lor q$ is False when both $p$ and $q$ are True!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Connectives", "Core"]
        }
      ),
      fc(
        "Conditional / Implication ($p \\to q$) & Rewrite Law",
        "Truth Tables & Logical Connectives",
        "State the ONLY row where $p \\to q$ is False, its disjunction rewrite, and the 4 English phrasings of $p \\to q$.",
        "**$p \\to q$** ('if $p$, then $q$') is **FALSE ONLY when $p = \\text{T}$ and $q = \\text{F}$** (vacuously TRUE whenever $p = \\text{F}$!). **Golden Rewrite**: **$p \\to q \\equiv (\\sim p) \\lor q$**! All 4 mean $p \\to q$: (1) **If $p$, then $q$**; (2) **$p$ only if $q$**; (3) **$p$ is sufficient for $q$**; (4) **$q$ is necessary for $p$**!",
        [
          "Remember **'only if' trap**: '$p$ only if $q$' translates to **$p \\to q$** (NOT $q \\to p$!), whereas '$p$ if $q$' translates to **$q \\to p$**!",
          "Because $p \\to q \\equiv \\sim p \\lor q$, converting every $\\to$ into $\\sim p \\lor q$ solves almost EVERY JEE Main equivalence MCQ algebraically in 15 seconds (no giant 8-row truth table needed!)!",
          "Memory check: think of $p \\to q$ as a promise ('if you pass, I buy a phone') — broken ONLY if you pass (T) and get no phone (F)!"
        ],
        {
          formulas: [f("Golden Rewrite", "p \\to q \\equiv (\\sim p) \\lor q"), f("Only False Case", "(\\text{T} \\to \\text{F}) \\equiv \\text{F}")],
          trap: "Translating '$p$ only if $q$' as $q \\to p$, or thinking $(\\text{F} \\to \\text{F})$ is False (it is **TRUE**!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Implication", "High-Yield"]
        }
      ),
      fc(
        "Biconditional ($p \\leftrightarrow q$) & Equivalent Forms",
        "Truth Tables & Logical Connectives",
        "State when $p \\leftrightarrow q$ is True, its two algebraic rewrites, and its negation (XOR form).",
        "**$p \\leftrightarrow q$** ('$p$ if and only if $q$', necessary & sufficient): **TRUE iff $p$ and $q$ have the SAME truth value** (both T or both F!). Rewrites: **$p \\leftrightarrow q \\equiv (p \\to q) \\land (q \\to p) \\equiv (p \\land q) \\lor (\\sim p \\land \\sim q)$**. **Negation**: **$\\sim(p \\leftrightarrow q) \\equiv (p \\land \\sim q) \\lor (q \\land \\sim p) \\equiv (p \\leftrightarrow \\sim q) \\equiv (\\sim p \\leftrightarrow q)$**!",
        [
          "Quick check: $(\\sim p) \\leftrightarrow (\\sim q) \\equiv p \\leftrightarrow q$ (negating both sides leaves biconditional identical!).",
          "Notice $p \\leftrightarrow q$ behaves like 'equality' of truth values, while $\\sim(p \\leftrightarrow q)$ behaves like XOR (true when inputs differ!).",
          "Biconditional is both commutative ($p \\leftrightarrow q \\equiv q \\leftrightarrow p$) and associative!"
        ],
        {
          formulas: [f("Biconditional", "p \\leftrightarrow q \\equiv (p \\land q) \\lor (\\sim p \\land \\sim q)"), f("Negation", "\\sim(p \\leftrightarrow q) \\equiv p \\leftrightarrow (\\sim q)")],
          trap: "Writing $\\sim(p \\leftrightarrow q) \\equiv (\\sim p) \\leftrightarrow (\\sim q)$ — flipping both sides keeps truth values equal instead of negating!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Biconditional", "High-Yield"]
        }
      ),
      fc(
        "Tautology, Contradiction (Fallacy) & Contingency",
        "Tautology, Contradiction & Contrapositive",
        "Define Tautology, Contradiction, and Contingency, and list 5 famous JEE tautologies & contradictions.",
        "**Tautology ($t$)**: **TRUE** in every row (all T). **Contradiction / Fallacy ($c$)**: **FALSE** in every row (all F). **Contingency**: mix of T and F. Classic **Tautologies**: (1) $p \\lor (\\sim p)$ (excluded middle), (2) $(p \\land q) \\to p$, (3) $p \\to (p \\lor q)$, (4) $[p \\land (p \\to q)] \\to q$ (modus ponens), (5) $[(p \\to q) \\land (q \\to r)] \\to (p \\to r)$ (syllogism). Classic **Contradiction**: $p \\land (\\sim p)$.",
        [
          "Fastest tautology test for $A \\to B$ (or $A \\lor B$): **try to make it FALSE!** For $A \\to B$, force $A = \\text{T}$ and $B = \\text{F}$; if you hit a contradiction, it is a **tautology**!",
          "Negation of a tautology is ALWAYS a contradiction ($\\sim t \\equiv c$) and vice versa ($\\sim c \\equiv t$).",
          "Note **$(p \\to q) \\lor (q \\to p)$** is a famous **tautology** (equals $\\sim p \\lor q \\lor \\sim q \\lor p \\equiv t$!)."
        ],
        {
          formulas: [f("Modus Ponens", "[p \\land (p \\to q)] \\to q \\equiv t"), f("Law of Excluded Middle", "p \\lor (\\sim p) \\equiv t,\\quad p \\land (\\sim p) \\equiv c")],
          trap: "Guessing $(p \\to q) \\lor (q \\to p)$ is a contingency — expanding gives $(\\sim p \\lor p) \\lor (\\sim q \\lor q) = \\mathbf{t}$ (always a **tautology**!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Tautology", "High-Yield"]
        }
      ),
      fc(
        "Converse, Inverse & Contrapositive (Equivalence Pairings)",
        "Tautology, Contradiction & Contrapositive",
        "Given $p \\to q$, write its Converse, Inverse, and Contrapositive, and pair the exact logically equivalent statements.",
        "Original: **$p \\to q$**. **Converse**: **$q \\to p$**. **Inverse**: **$\\sim p \\to \\sim q$**. **Contrapositive**: **$\\sim q \\to \\sim p$**. **EXACT EQUIVALENCES**: **Original $\\equiv$ Contrapositive** ($p \\to q \\equiv \\sim q \\to \\sim p$); **Converse $\\equiv$ Inverse** ($q \\to p \\equiv \\sim p \\to \\sim q$)!",
        [
          "Proof of equivalence: contrapositive $\\sim q \\to \\sim p \\equiv \\sim(\\sim q) \\lor (\\sim p) \\equiv q \\lor \\sim p \\equiv \\sim p \\lor q \\equiv p \\to q$!",
          "When finding the contrapositive of a compound implication like $(p \\land q) \\to r$, negate the entire RHS and LHS using De Morgan: **$\\sim r \\to (\\sim p \\lor \\sim q)$**!",
          "Neither converse nor inverse is equivalent to the original conditional statement."
        ],
        {
          formulas: [f("Equivalence Pairs", "p \\to q \\equiv (\\sim q \\to \\sim p),\\quad q \\to p \\equiv (\\sim p \\to \\sim q)")],
          trap: "Writing $\\sim p \\to \\sim q$ (the **inverse**!) when asked for the **contrapositive** (must **swap AND negate**: $\\sim q \\to \\sim p$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Contrapositive", "High-Yield"]
        }
      ),
      fc(
        "Negation of Compound Statements (De Morgan & Implication)",
        "Tautology, Contradiction & Contrapositive",
        "Write the exact negations of $p \\land q$, $p \\lor q$, $p \\to q$, and $p \\to (\\sim q \\lor r)$.",
        "**De Morgan**: $\\sim(p \\land q) \\equiv (\\sim p) \\lor (\\sim q)$; $\\sim(p \\lor q) \\equiv (\\sim p) \\land (\\sim q)$. **Negation of Implication**: **$\\sim(p \\to q) \\equiv p \\land (\\sim q)$** (**NO arrow left!**). **Double negation**: $\\sim(\\sim p) \\equiv p$. For $\\sim[p \\to (\\sim q \\lor r)] \\equiv p \\land \\sim(\\sim q \\lor r) \\equiv **p \\land q \\land (\\sim r)**$!",
        [
          "Remember $\\sim(p \\to q)$ is NOT '$\\text{if } p \\text{ then not } q$' ($p \\to \\sim q$)! It is **'$p$ AND NOT $q$'** ($p \\land \\sim q$ — the unique false row!).",
          "To negate 'If it rains, I stay home': '**It rains AND I do NOT stay home**' (NOT 'If it rains, I do not stay home'!).",
          "Quick check of $\\sim(p \\to q)$: $\\sim(\\sim p \\lor q) = \\sim(\\sim p) \\land \\sim q = p \\land \\sim q$."
        ],
        {
          formulas: [f("Negate Implication", "\\sim(p \\to q) \\equiv p \\land (\\sim q)"), f("De Morgan", "\\sim(p \\land q) \\equiv \\sim p \\lor \\sim q")],
          trap: "Negating $p \\to q$ as $p \\to \\sim q$ or $\\sim p \\to \\sim q$ — correct negation is **$p \\land (\\sim q)$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Negation", "Trap"]
        }
      ),
      fc(
        "Boolean Algebra Laws (Distributive, Absorption & Identity)",
        "Tautology, Contradiction & Contrapositive",
        "List the Identity, Domination, Idempotent, Distributive, and Absorption laws of logical statements ($t =$ tautology, $c =$ contradiction).",
        "**Identity**: $p \\land t \\equiv p$, $p \\lor c \\equiv p$. **Domination**: $p \\lor t \\equiv t$, $p \\land c \\equiv c$. **Idempotent**: $p \\land p \\equiv p$, $p \\lor p \\equiv p$. **Distributive**: $p \\lor (q \\land r) \\equiv (p \\lor q) \\land (p \\lor r)$; $p \\land (q \\lor r) \\equiv (p \\land q) \\lor (p \\land r)$. **Absorption**: **$p \\lor (p \\land q) \\equiv p$**, **$p \\land (p \\lor q) \\equiv p$**!",
        [
          "Set-theory map makes every law effortless: $\\land \\leftrightarrow \\cap$, $\\lor \\leftrightarrow \\cup$, $\\sim \\leftrightarrow '$, $t \\leftrightarrow U$, $c \\leftrightarrow \\emptyset$!",
          "Watch the **cancellation trap** with Absorption: $p \\lor (\\sim p \\land q) \\equiv **p \\lor q**$ (NOT $p$!) and $p \\land (\\sim p \\lor q) \\equiv **p \\land q**$ (expand via distributive law!).",
          "Note that $\\land$ and $\\lor$ are both commutative and associative."
        ],
        {
          formulas: [f("Absorption", "p \\lor (p \\land q) \\equiv p,\\quad p \\land (p \\lor q) \\equiv p"), f("Negated Mix", "p \\lor (\\sim p \\land q) \\equiv p \\lor q")],
          trap: "Simplifying $p \\lor (\\sim p \\land q)$ to $p$ instead of **$p \\lor q$** (use distributive: $(p \\lor \\sim p) \\land (p \\lor q) = t \\land (p \\lor q) = p \\lor q$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Algebra Laws", "High-Yield"]
        }
      ),
      fc(
        "Nested Implications & Precedence Order",
        "Tautology, Contradiction & Contrapositive",
        "Compare **$p \\to (q \\to r)$** vs **$(p \\to q) \\to r$** and state standard logical operator precedence.",
        "Standard precedence (tightest to loosest): **$\\sim$ (NOT) $>$ $\\land$ (AND) $>$ $\\lor$ (OR) $>$ $\\to$ (implies) $>$ $\\leftrightarrow$ (iff)**. **Exportation Law**: **$p \\to (q \\to r) \\equiv (p \\land q) \\to r \\equiv \\sim p \\lor \\sim q \\lor r$**! By contrast, **$(p \\to q) \\to r \\equiv (p \\land \\sim q) \\lor r$** (NOT associative — strictly different!).",
        [
          "Check $(p \\to q) \\to r$ at $p = \\text{F}, q = \\text{F}, r = \\text{F}$: LHS $= (\\text{T} \\to \\text{F}) = \\text{F}$; whereas $p \\to (q \\to r) = (\\text{F} \\to \\text{T}) = \\text{T}$!",
          "Watch **$(p \\to q) \\land (p \\to r) \\equiv p \\to (q \\land r)$** and **$(p \\to r) \\land (q \\to r) \\equiv (p \\lor q) \\to r$**!",
          "Algebraic rewrite of $p \\to q$ as $\\sim p \\lor q$ catches every non-associative arrow trap instantly."
        ],
        {
          formulas: [f("Exportation Law", "p \\to (q \\to r) \\equiv (p \\land q) \\to r"), f("Left-Grouped", "(p \\to q) \\to r \\equiv (p \\land \\sim q) \\lor r")],
          trap: "Assuming $\\to$ is associative ($p \\to (q \\to r) \\equiv (p \\to q) \\to r$) — **FALSE**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Equivalence", "PYQ"]
        }
      ),
      fc(
        "Quantifiers ($\\forall$, $\\exists$) & Their Negations",
        "Tautology, Contradiction & Contrapositive",
        "State how to negate universal ('for all', $\\forall$) and existential ('there exists', $\\exists$) statements, including nested pairs.",
        "**$\\sim(\\forall x,\\, P(x)) \\equiv \\exists x,\\, \\sim P(x)$** (flip quantifier AND negate predicate!). **$\\sim(\\exists x,\\, P(x)) \\equiv \\forall x,\\, \\sim P(x)$**. Example: negation of 'All primes are odd' is '**There exists a prime which is NOT odd**' (NOT 'All primes are even'!).",
        [
          "Nested quantifier negation (flip left-to-right, negate innermost predicate): $\\sim(\\forall x\\, \\exists y,\\, P(x,y)) \\equiv \\exists x\\, \\forall y,\\, \\sim P(x,y)$!",
          "Remember **order matters** for mixed quantifiers: $\\forall x\\, \\exists y\\, (x + y = 0)$ is TRUE, whereas $\\exists y\\, \\forall x\\, (x + y = 0)$ is FALSE!",
          "Negating '$\\forall x \\in \\mathbb{R},\\; x^2 \\ge 0$' gives '$\\exists x \\in \\mathbb{R},\\; x^2 < 0$' (don't negate the domain $x \\in \\mathbb{R}$!)."
        ],
        {
          formulas: [f("Quantifier Flip", "\\sim(\\forall x\\,P(x)) \\equiv \\exists x\\,\\sim P(x),\\quad \\sim(\\exists x\\,P(x)) \\equiv \\forall x\\,\\sim P(x)")],
          trap: "Negating 'Every student passed' as 'No student passed' — correct negation is **'At least one student did NOT pass'**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Quantifiers", "NCERT"]
        }
      ),
      fc(
        "Boolean Switching Circuits & Fast JEE Verification Trick",
        "Truth Tables & Logical Connectives",
        "Map series/parallel switches to logical connectives and state the fastest 10-second check for any JEE equivalence question.",
        "**Series switches** = **AND ($p \\land q$)** (current flows iff BOTH closed). **Parallel switches** = **OR ($p \\lor q$)** (current flows if EITHER closed). **10-Second JEE Check**: (1) Rewrite every $\\to$ as $\\sim p \\lor q$ and every $\\leftrightarrow$ as $(p\\land q)\\lor(\\sim p\\land\\sim q)$. (2) Simplify using De Morgan & Distributive laws (OR substitute **test rows** like $(T, F)$ and $(F, T)$ to eliminate 3 wrong options instantly!).",
        [
          "When translating a switching circuit with switches $S_1, S_1'$ (always opposite states), write $S_1 = p$ and $S_1' = \\sim p$; if the simplified expression equals $t$, the bulb is ALWAYS ON!",
          "Testing just 1–2 rows eliminates options fast: e.g. pick $p = \\text{T}, q = \\text{F}$ first because it separates $p \\to q$ (F), $q \\to p$ (T), $p \\land q$ (F), and $p \\lor q$ (T)!",
          "In proofs of $p \\implies q$: **Direct** (assume $p$, prove $q$); **Contrapositive** (assume $\\sim q$, prove $\\sim p$); **Contradiction** (assume $p \\land \\sim q$, hit absurdity!)."
        ],
        {
          formulas: [f("Proof Methods", "\\text{Contradiction}: \\text{assume } p \\land (\\sim q) \\to c")],
          trap: "Mixing up **series** (AND) and **parallel** (OR) switches when converting circuit diagrams to Boolean expressions!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Circuits", "Shortcut"]
        }
      )
    ],
    notes: [
      note(
        "Connectives, Rewrites & Equivalences",
        [
          "Rewrite **every arrow first**: $p \\to q \\equiv (\\sim p) \\lor q$ (false ONLY at $T \\to F$!). '$p$ only if $q$' $= p \\to q$; '$p$ if $q$' $= q \\to p$.",
          "Biconditional: $p \\leftrightarrow q \\equiv (p \\land q) \\lor (\\sim p \\land \\sim q)$ (true when same!). Negation: $\\sim(p \\leftrightarrow q) \\equiv p \\leftrightarrow (\\sim q)$.",
          "Precedence: $\\sim$ $>$ $\\land$ $>$ $\\lor$ $>$ $\\to$ $>$ $\\leftrightarrow$. **Exportation**: $p \\to (q \\to r) \\equiv (p \\land q) \\to r$ (NOT equal to $(p \\to q) \\to r$!)."
        ],
        {
          highYield: true,
          values: [v("Arrow Rewrite", "p -> q = (~p) v q"), v("p only if q", "p -> q (NOT q -> p!)")],
          formulas: [f("Negate Implication", "\\sim(p \\to q) \\equiv p \\land (\\sim q)"), f("Negate Iff", "\\sim(p \\leftrightarrow q) \\equiv p \\leftrightarrow (\\sim q)")]
        }
      ),
      note(
        "Tautology, Contrapositive, Algebra & Quantifiers",
        [
          "Original $p \\to q$ $\\equiv$ **Contrapositive $\\sim q \\to \\sim p$**. Converse $q \\to p$ $\\equiv$ Inverse $\\sim p \\to \\sim q$.",
          "Classic tautologies: $p \\lor \\sim p$, $[p \\land (p \\to q)] \\to q$, $(p \\to q) \\lor (q \\to p)$. Fast test: try forcing FALSE — impossibility proves tautology!",
          "Absorption: $p \\lor (p \\land q) \\equiv p$; Mixed: $p \\lor (\\sim p \\land q) \\equiv p \\lor q$.",
          "Quantifiers: $\\sim(\\forall x\\, P(x)) \\equiv \\exists x\\, \\sim P(x)$. Switches: series $= \\land$, parallel $= \\lor$."
        ],
        {
          highYield: true,
          values: [v("Contrapositive of p -> q", "~q -> ~p"), v("Negation of All A are B", "At least one A is NOT B")],
          formulas: [f("Mixed Law", "p \\lor (\\sim p \\land q) \\equiv p \\lor q"), f("Tautology", "(p \\to q) \\lor (q \\to p) \\equiv t")]
        }
      )
    ],
    mindMap: [
      branch("Connectives & Rewrites", "AND/OR, implication & iff", [
        ["Arrow Rewrite", "p->q = ~p v q; only false at T->F; 'only if' = ->", "p \\to q \\equiv (\\sim p) \\lor q", true],
        ["Biconditional", "Same value = T; ~(p<->q) = p<->~q", "\\sim(p\\leftrightarrow q)\\equiv p\\leftrightarrow\\sim q", true]
      ]),
      branch("Equivalence & Negation", "Contrapositive, De Morgan & algebra", [
        ["Contrapositive Pair", "Orig = Contrapos (~q->~p); Conv = Inv", "p\\to q\\equiv\\sim q\\to\\sim p", true],
        ["Negations & Export", "~(p->q) = p ^ ~q; p->(q->r) = (p^q)->r", "\\sim(p\\to q)\\equiv p\\land\\sim q", true]
      ]),
      branch("Tautology & Quantifiers", "All-T checks, laws & switching", [
        ["Tautologies & Laws", "Absorption; p v (~p ^ q) = p v q; force False test", "p\\lor(\\sim p\\land q)\\equiv p\\lor q", true],
        ["Quantifiers & Switches", "Flip forall<->exists; series=AND, parallel=OR", "\\sim(\\forall x\\,P)\\equiv\\exists x\\,\\sim P", true]
      ])
    ]
  },

  {
    slug: "introduction-to-3d-geometry",
    overview: "8 octants sign table, distances from coordinate planes/axes/origin, foot & image in planes/axes, 3D distance & triangle/collinearity tests, internal/external section formula, ratio cut by coordinate & general planes, centroid of triangle & tetrahedron, parallelogram 4th vertex, and 3D loci/spheres.",
    flashcards: [
      fc(
        "Coordinates in Space: 8 Octants Sign Table",
        "Coordinates in Space",
        "State the exact sign pattern $(x, y, z)$ of all 8 octants (I to VIII) and the equations of coordinate planes and axes.",
        "Upper half ($z > 0$): **I** $(+,+,+)$, **II** $(-,+,+)$, **III** $(-,-,+)$, **IV** $(+,-,+)$ (exact 2D quadrants!). Lower half ($z < 0$): **V** $(+,+,-)$, **VI** $(-,+,-)$, **VII** $(-,-,-)$, **VIII** $(+,-,-)$. **Planes**: $XY$ is **$z = 0$**; $YZ$ is **$x = 0$**; $ZX$ is **$y = 0$**. **Axes**: $x$-axis is **$y = 0, z = 0$**; $y$-axis is **$x = 0, z = 0$**; $z$-axis is **$x = 0, y = 0$**.",
        [
          "Memory trick: Octants I-IV match Quadrants I-IV with $+z$; simply add **$4$** to jump directly down to $-z$ (e.g. Q-III with $-z$ is $3 + 4 =$ **Octant VII**!).",
          "Any point on the $XY$-plane has the form $(x, y, 0)$; any point on the $z$-axis has the form $(0, 0, z)$.",
          "The three mutually perpendicular coordinate planes divide 3D space into $8$ octants."
        ],
        {
          formulas: [f("Plane Equations", "XY: z=0,\\quad YZ: x=0,\\quad ZX: y=0"), f("Axis Equations", "x\\text{-axis}: y=z=0")],
          trap: "Writing $x = 0$ for the $x$-axis (it is **$y = 0, z = 0$**; $x = 0$ is the entire **$YZ$-plane**!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Octants", "Core"]
        }
      ),
      fc(
        "Distances of $P(x, y, z)$ from Planes, Axes & Origin",
        "Coordinates in Space",
        "Write the perpendicular distance of $P(x, y, z)$ from each coordinate plane, each coordinate axis, and the origin.",
        "**From Origin**: $\\sqrt{x^2 + y^2 + z^2}$. **From Planes**: $XY$-plane **$|z|$**; $YZ$-plane **$|x|$**; $ZX$-plane **$|y|$** (keep the missing letter!). **From Axes**: $x$-axis **$\\sqrt{y^2 + z^2}$**; $y$-axis **$\\sqrt{x^2 + z^2}$**; $z$-axis **$\\sqrt{x^2 + y^2}$** (drop the named axis letter!).",
        [
          "For $P(-3, 4, -12)$: distance from $YZ$-plane $= 3$ (NOT $-3$ — always take $|\\cdot|$!); distance from $x$-axis $= \\sqrt{4^2 + (-12)^2} = \\sqrt{160} = 4\\sqrt{10}$; from origin $= 13$.",
          "Pythagorean check: $d(P, x\\text{-axis})^2 + x^2 = d(P, O)^2$ ($y^2 + z^2 + x^2 = OP^2$).",
          "Note: a point equidistant from the three coordinate planes satisfies $|x| = |y| = |z|$."
        ],
        {
          formulas: [f("From Axes", "d_x = \\sqrt{y^2+z^2},\\; d_y = \\sqrt{x^2+z^2},\\; d_z = \\sqrt{x^2+y^2}"), f("From Planes", "d_{XY}=|z|,\\; d_{YZ}=|x|,\\; d_{ZX}=|y|")],
          trap: "Writing $\\sqrt{x^2}$ instead of $\\sqrt{y^2 + z^2}$ for distance from the $x$-axis, or giving a negative distance like $-3$ from the $YZ$-plane!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Distance", "High-Yield"]
        }
      ),
      fc(
        "Foot of Perpendicular & Mirror Image Across Planes and Axes",
        "Coordinates in Space",
        "Write the foot of perpendicular and mirror image of $P(x, y, z)$ in the $XY$-plane vs about the $x$-axis.",
        "**Across $XY$-plane ($z = 0$)**: Foot **$(x, y, 0)$**; Image **$(x, y, -z)$** (only $z$ flips sign!). **Across $x$-axis ($y = z = 0$)**: Foot **$(x, 0, 0)$**; Image **$(x, -y, -z)$** (BOTH $y$ and $z$ flip signs!). Analogously for $YZ, ZX$ planes and $y, z$ axes.",
        [
          "Memory check: the midpoint of $P$ and its image $P'$ MUST equal the foot of the perpendicular!",
          "Image of $(2, -3, 5)$ in $ZX$-plane is $(2, +3, 5)$; image of $(2, -3, 5)$ in $y$-axis is $(-2, -3, -5)$.",
          "Distance between $P(x, y, z)$ and its image in the $z$-axis is **$2\\sqrt{x^2 + y^2}$** (twice distance to $z$-axis!)."
        ],
        {
          formulas: [f("XY-Plane Image", "P(x,y,z) \\to P'(x, y, -z)"), f("x-Axis Image", "P(x,y,z) \\to P'(x, -y, -z)")],
          trap: "Flipping only $x$ (instead of **$y$ and $z$**) when reflecting a point across the **$x$-axis**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Image & Foot", "Trap"]
        }
      ),
      fc(
        "3D Distance Formula, Collinearity & Triangle Classification",
        "Coordinates in Space",
        "Write the distance between $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$ and state the 3D collinearity and triangle tests.",
        "$AB = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$. **Collinearity**: compute $AB, BC, CA$ — collinear iff **sum of the two smaller lengths equals the largest** (e.g. $AB + BC = AC$), OR ratios $\\frac{x_2-x_1}{x_3-x_1} = \\frac{y_2-y_1}{y_3-y_1} = \\frac{z_2-z_1}{z_3-z_1}$!",
        [
          "Right-angled triangle test ($a \\le b \\le c$): $a^2 + b^2 = c^2$; acute: $a^2 + b^2 > c^2$; obtuse: $a^2 + b^2 < c^2$.",
          "Unlike 2D, in **3D an equilateral triangle CAN have all integer vertices** (classic example: $(1,0,0), (0,1,0), (0,0,1)$ has all sides $= \\sqrt{2}$!)!",
          "To prove 4 points $A, B, C, D$ form a **rectangle** (not just parallelogram): check opposite sides equal **AND diagonals $AC = BD$ equal**!"
        ],
        {
          formulas: [f("3D Distance", "AB = \\sqrt{(x_2-x_1)^2+(y_2-y_1)^2+(z_2-z_1)^2}"), f("Collinear Ratio", "\\frac{x_2-x_1}{x_3-x_1} = \\frac{y_2-y_1}{y_3-y_1} = \\frac{z_2-z_1}{z_3-z_1}")],
          trap: "Forgetting to check equal diagonals when distinguishing a rectangle from a general parallelogram, or assuming 3D equilateral triangles cannot have integer vertices!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Distance", "Core"]
        }
      ),
      fc(
        "Section Formula in 3D (Internal, External & Midpoint)",
        "Section Formula in 3D",
        "Write the internal, external, midpoint, and $k : 1$ section formulas for points $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$.",
        "**Internal ($m : n$)**: $\\left(\\frac{mx_2+nx_1}{m+n},\\; \\frac{my_2+ny_1}{m+n},\\; \\frac{mz_2+nz_1}{m+n}\\right)$. **External ($m : n$, $m \\ne n$)**: replace $+$ with **$-$** in numerator and denominator! **Midpoint**: $\\left(\\frac{x_1+x_2}{2},\\; \\frac{y_1+y_2}{2},\\; \\frac{z_1+z_2}{2}\\right)$. **$k : 1$ form** (best for finding an unknown ratio!): $\\left(\\frac{kx_2+x_1}{k+1},\\; \\frac{ky_2+y_1}{k+1},\\; \\frac{kz_2+z_1}{k+1}\\right)$ ($k > 0$ internal, $k < 0$ external!).",
        [
          "Always verify **order of points**! '$P$ divides $AB$ in $m:n$' puts **$m$ on $B$** and **$n$ on $A$** (cross-multiply!).",
          "Trisection points of $AB$: divide internally in **$1 : 2$** and **$2 : 1$**.",
          "If using $k : 1$ to test collinearity of $C$ with $AB$, solve $k$ from the $x$-coordinate and verify the **EXACT SAME $k$** satisfies both $y$- and $z$-coordinates!"
        ],
        {
          formulas: [f("Internal Section", "\\left(\\frac{mx_2+nx_1}{m+n},\\;\\frac{my_2+ny_1}{m+n},\\;\\frac{mz_2+nz_1}{m+n}\\right)"), f("k : 1 Form", "P = \\frac{k B + A}{k + 1}")],
          trap: "Multiplying $m$ by $A$ instead of $B$ in 'divides $AB$ in ratio $m : n$', or solving $k$ from $x$ without checking $y$ and $z$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Section Formula", "Core"]
        }
      ),
      fc(
        "Ratio in Which Coordinate Planes Divide Segment $AB$",
        "Section Formula in 3D",
        "Write the one-line ratio formulas in which the $XY$-, $YZ$-, and $ZX$-planes divide the segment joining $A(x_1, y_1, z_1)$ and $B(x_2, y_2, z_2)$.",
        "**$XY$-plane ($z = 0$)**: **$-z_1 : z_2$**. **$YZ$-plane ($x = 0$)**: **$-x_1 : x_2$**. **$ZX$-plane ($y = 0$)**: **$-y_1 : y_2$**. Sign interpretation: if **$-z_1 / z_2 > 0$** (opposite signs of $z_1, z_2$), division is **INTERNAL**; if **$< 0$** (same sign!), division is **EXTERNAL**!",
        [
          "Check example: $A(2, 4, -3)$ and $B(-1, 5, 6)$ cut by $XY$-plane: ratio $= -(-3) : 6 = 3 : 6 = **1 : 2$ internally**! (Intersection point has $z = 0$.)",
          "Same-side test: $A$ and $B$ lie on the **same side** of $XY$-plane iff **$z_1 z_2 > 0$**; opposite sides iff $z_1 z_2 < 0$.",
          "If $z_1 = z_2$, segment $AB$ is **parallel** to the $XY$-plane (never meets it!)."
        ],
        {
          formulas: [f("Coordinate Plane Ratios", "XY: -z_1:z_2,\\quad YZ: -x_1:x_2,\\quad ZX: -y_1:y_2")],
          trap: "Answering '$1:2$ externally' instead of **internally** because $z_1 = -3$ is negative — always apply the formula **$-z_1 : z_2$** (negative times negative = positive = internal!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ratio", "High-Yield"]
        }
      ),
      fc(
        "Ratio in Which a General Plane Divides Segment $AB$",
        "Section Formula in 3D",
        "Write the one-line ratio formula in which plane $L(x, y, z) = ax + by + cz + d = 0$ divides segment $AB$.",
        "Ratio **$k : 1 = -\\frac{L(A)}{L(B)} = -\\frac{ax_1 + by_1 + cz_1 + d}{ax_2 + by_2 + cz_2 + d}$**! Positive value $\\implies$ **internal** division ($A, B$ on opposite sides of plane); negative value $\\implies$ **external** division ($A, B$ on same side).",
        [
          "Notice coordinate-plane ratios ($-z_1/z_2$, $-x_1/x_2$, $-y_1/y_2$) are instant special cases of $-L(A)/L(B)$!",
          "If $L(A) = L(B)$, segment $AB$ is strictly **parallel** to the plane (no finite intersection).",
          "Once $k$ is found, plug straight into $\\frac{kB + A}{k + 1}$ to get the exact piercing point."
        ],
        {
          formulas: [f("General Plane Ratio", "\\frac{AP}{PB} = -\\frac{ax_1 + by_1 + cz_1 + d}{ax_2 + by_2 + cz_2 + d}")],
          trap: "Forgetting the **minus sign** in $-L(A)/L(B)$ (flips internal and external division!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Ratio", "PYQ"]
        }
      ),
      fc(
        "Centroid of a Triangle & Tetrahedron in 3D",
        "Section Formula in 3D",
        "Write the centroid formulas for a 3D triangle $ABC$ and a tetrahedron $ABCD$, plus the centroid-ratio theorem.",
        "**Triangle $ABC$**: $G = \\left(\\frac{x_1+x_2+x_3}{3},\\; \\frac{y_1+y_2+y_3}{3},\\; \\frac{z_1+z_2+z_3}{3}\\right)$ ($G$ divides each median in **$2 : 1$** from vertex). **Tetrahedron $ABCD$**: $G = \\left(\\frac{x_1+x_2+x_3+x_4}{4},\\; \\frac{y_1+y_2+y_3+y_4}{4},\\; \\frac{z_1+z_2+z_3+z_4}{4}\\right)$ ($G$ divides the segment from any vertex to the opposite face's centroid in **$3 : 1$**!).",
        [
          "Classic JEE shortcut: if a plane cuts the coordinate axes at $A(a,0,0), B(0,b,0), C(0,0,c)$ and $\\triangle ABC$ has centroid $(\\alpha, \\beta, \\gamma)$, then $a = 3\\alpha, b = 3\\beta, c = 3\\gamma$, so the plane is **$\\frac{x}{\\alpha} + \\frac{y}{\\beta} + \\frac{z}{\\gamma} = 3$**!",
          "In a tetrahedron, the 3 line segments joining midpoints of **opposite skew edges** all bisect each other strictly at the tetrahedron's **centroid $G$**!",
          "If a triangle's centroid is origin $(0,0,0)$, then $A + B + C = (0, 0, 0)$."
        ],
        {
          formulas: [f("Tetrahedron Centroid", "G = \\frac{A + B + C + D}{4}\\;(\\text{divides } 3:1)"), f("Intercept Centroid", "\\frac{x}{\\alpha} + \\frac{y}{\\beta} + \\frac{z}{\\gamma} = 3")],
          trap: "Using ratio $2 : 1$ instead of **$3 : 1$** for the centroid of a **tetrahedron**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Centroid", "High-Yield"]
        }
      ),
      fc(
        "Parallelogram, Rhombus & Midpoint 4th-Vertex Shortcuts",
        "Section Formula in 3D",
        "Given 3 consecutive vertices $A, B, C$ of a parallelogram in 3D, find vertex $D$, and handle the 'non-specified order' trap!",
        "Since diagonals $AC$ and $BD$ bisect each other ($A + C = B + D$): **$D = A + C - B$**! **Tricky wording**: if the order is **NOT** specified ('points $A, B, C, D$ form a parallelogram'), there are **3 possible positions** for $D$: **$A + B - C$, $B + C - A$, and $C + A - B$**!",
        [
          "Use the exact same formula $D = A + C - B$ for rectangles, rhombi, and squares in 3D!",
          "Side-midpoint recovery: if $P, Q, R$ are midpoints of sides $BC, CA, AB$ of $\\triangle ABC$, then vertex **$A = Q + R - P$** (and centroid of $\\triangle PQR$ equals centroid of $\\triangle ABC$!).",
          "Always verify $A, B, C$ are non-collinear first."
        ],
        {
          formulas: [f("4th Vertex (ABCD)", "D = A + C - B"), f("From Midpoints P,Q,R", "A = Q + R - P")],
          trap: "Using $D = A + B - C$ instead of **$A + C - B$** (must add the **two vertices diagonally opposite each other** and subtract the one opposite $D$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Parallelogram", "Shortcut"]
        }
      ),
      fc(
        "Incenter of a 3D Triangle & Angle Bisector Foot",
        "Section Formula in 3D",
        "Write the 3D coordinate formula for the Incenter $I$ of $\\triangle ABC$ and the point $D$ where the internal angle bisector of $\\angle A$ meets $BC$.",
        "Let $a = BC$, $b = CA$, $c = AB$ (opposite side lengths!). **Bisector foot $D$ on $BC$**: divides $BC$ internally in **$AB : AC = c : b$**, so **$D = \\frac{bB + cC}{b + c}$**! **Incenter $I$**: **$I = \\frac{aA + bB + cC}{a + b + c}$** (divides $AD$ internally in **$AI : ID = (b + c) : a$**!).",
        [
          "Always check coordinate-wise: $I_x = \\frac{ax_1 + bx_2 + cx_3}{a+b+c}$, same for $y$ and $z$!",
          "Notice the angle-bisector ratio trap: $BD : DC = AB : AC = c : b$ (NOT $b : c$ — $c$ multiplies $C$, and $b$ multiplies $B$!).",
          "In a right-angled or isosceles triangle, computing $a, b, c$ via the 3D distance formula takes seconds and gives $I$ directly without angle equations."
        ],
        {
          formulas: [f("3D Incenter", "I = \\frac{aA + bB + cC}{a + b + c}"), f("Angle Bisector Foot", "D = \\frac{bB + cC}{b + c}")],
          trap: "Putting $bC + cB$ instead of **$bB + cC$** for the foot of the internal angle bisector from $A$ onto $BC$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Incenter", "PYQ"]
        }
      ),
      fc(
        "Standard Loci & Sphere Equation in 3D Space",
        "Coordinates in Space",
        "Identify the 3D locus for $PA = PB$, $PA = r$, $PA^2 + PB^2 = k$, and $d(P, z\\text{-axis}) = r$, and write the standard sphere equation.",
        "1) **$PA = PB$**: **perpendicular bisecting plane** of segment $AB$. 2) **$PA = r$**: **sphere** centered at $A$ radius $r$ (**$(x-a)^2+(y-b)^2+(z-c)^2 = r^2$**). 3) **$PA^2 + PB^2 = k$**: **sphere** centered at midpoint of $AB$ (for $k > \\frac{AB^2}{2}$; **$k = AB^2$** gives sphere with **$AB$ as diameter**: $(x-x_1)(x-x_2)+(y-y_1)(y-y_2)+(z-z_1)(z-z_2)=0$!). 4) **$x^2 + y^2 = r^2$** in 3D: **right circular cylinder** along the $z$-axis!",
        [
          "Watch dimension trap: $x^2 + y^2 = r^2$ is a circle in 2D, but an infinite **CYLINDER** in 3D (because $z$ is free!).",
          "Sum-of-distances locus **$PA + PB = 2a$** ($2a > AB$) in 3D is a **prolate spheroid (ellipsoid of revolution)**, not just a flat 2D ellipse!",
          "General sphere $x^2 + y^2 + z^2 + 2ux + 2vy + 2wz + d = 0$ has center $(-u, -v, -w)$ and radius $\\sqrt{u^2 + v^2 + w^2 - d}$."
        ],
        {
          formulas: [f("Sphere Center/Radius", "C = (-u,-v,-w),\\quad r = \\sqrt{u^2+v^2+w^2-d}"), f("Diametric Sphere", "\\sum (x-x_1)(x-x_2) = 0")],
          trap: "Calling **$x^2 + y^2 = 9$** a circle in 3D space — with $z$ unrestricted, it is a **circular cylinder** around the $z$-axis!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Loci", "Sphere"]
        }
      )
    ],
    notes: [
      note(
        "Octants, Distances, Images & 3D Loci",
        [
          "Octants I-IV match 2D quadrants with $z > 0$; add 4 for $z < 0$ (VII is $(-,-,-)$). $XY$-plane: $z=0$; $x$-axis: $y=z=0$.",
          "Distances of $(x,y,z)$: from $XY$-plane $= |z|$; from $x$-axis $= \\sqrt{y^2+z^2}$; from origin $= \\sqrt{x^2+y^2+z^2}$.",
          "Images: across $XY$-plane $\\to (x,y,-z)$; across $x$-axis $\\to (x,-y,-z)$ (flip the other 2 coords!).",
          "In 3D, $x^2 + y^2 = r^2$ is a **cylinder**; $PA = PB$ is a **plane**; $(x-x_1)(x-x_2)+(y-y_1)(y-y_2)+(z-z_1)(z-z_2)=0$ is a sphere with $AB$ as diameter."
        ],
        {
          highYield: true,
          values: [v("Distance from x-axis", "sqrt(y^2 + z^2)"), v("3D x^2 + y^2 = r^2", "Circular cylinder")],
          formulas: [f("3D Distance", "AB = \\sqrt{\\sum (x_2-x_1)^2}"), f("Sphere Radius", "r = \\sqrt{u^2+v^2+w^2-d}")]
        }
      ),
      note(
        "Section Formula, Ratios & Centers in 3D",
        [
          "Internal section ($P$ splits $AB$ in $m:n$): $\\frac{mB+nA}{m+n}$; external: $\\frac{mB-nA}{m-n}$. $k:1$ form $\\frac{kB+A}{k+1}$.",
          "Coordinate plane ratios: **$XY: -z_1:z_2$**, **$YZ: -x_1:x_2$**, **$ZX: -y_1:y_2$**. General plane $L=0$: **$-L(A) : L(B)$** (positive = internal!).",
          "Triangle centroid $\\frac{A+B+C}{3}$ (2:1); **Tetrahedron centroid $\\frac{A+B+C+D}{4}$ (3:1)**; parallelogram 4th vertex $D = A + C - B$; incenter $\\frac{aA+bB+cC}{a+b+c}$."
        ],
        {
          highYield: true,
          values: [v("XY-Plane Ratio", "-z1 : z2 (+ internal, - external)"), v("Tetrahedron Centroid", "(A+B+C+D)/4 (ratio 3:1)")],
          formulas: [f("General Plane Ratio", "\\frac{AP}{PB} = -\\frac{L(A)}{L(B)}"), f("4th Vertex", "D = A + C - B")]
        }
      )
    ],
    mindMap: [
      branch("Coordinates & Distances", "Octants, planes, axes & images", [
        ["Octants & Axes", "I-IV (z>0), V-VIII (z<0); x-axis is y=z=0", "XY: z=0,\\; YZ: x=0", true],
        ["Distances & Images", "Axis sqrt(y^2+z^2); axis image flips 2 coords", "P(x,y,z)\\to(x,-y,-z)", true]
      ]),
      branch("Section & Centers", "Internal/external, plane ratios & centroids", [
        ["Section & Ratios", "mB+nA/(m+n); XY -z1:z2; plane -L(A)/L(B)", "\\frac{AP}{PB}=-\\frac{L(A)}{L(B)}", true],
        ["Centers & Vertex", "Tetrahedron (A+B+C+D)/4; D = A+C-B", "I=\\frac{aA+bB+cC}{a+b+c}", true]
      ]),
      branch("Loci & Spheres", "Planes, spheres & cylinders", [
        ["3D Loci", "PA=PB plane; x^2+y^2=r^2 cylinder", "r=\\sqrt{u^2+v^2+w^2-d}", true],
        ["Equilateral & Rect", "3D equilateral allows integer vertices; check AC=BD", "\\sum (x-x_1)(x-x_2)=0", false]
      ])
    ]
  }
];

export default PACK;