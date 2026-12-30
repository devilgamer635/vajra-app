import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "continuity-and-differentiability",
    overview: "Continuity at a point & intervals, removable vs non-removable discontinuities, algebra/composition/GIF continuity traps, IVT, differentiability (LHD = RHD), |f(x)| & product differentiability shortcuts, functional equations, chain/implicit/logarithmic/parametric differentiation, and higher-order derivatives.",
    flashcards: [
      fc(
        "Continuity at a Point & On Closed Intervals",
        "Continuity & Types of Discontinuity",
        "State the exact condition for continuity of $f(x)$ at an interior point $a$ and at endpoints of a closed interval $[a, b]$.",
        "At interior point $a$ (in domain of $f$): **$\\lim_{x\\to a^-} f(x) = \\lim_{x\\to a^+} f(x) = f(a)$** (all finite!). On closed interval **$[a, b]$**: continuous on $(a, b)$, **right-continuous at $a$** ($\\lim_{x\\to a^+} f(x) = f(a)$), AND **left-continuous at $b$** ($\\lim_{x\\to b^-} f(x) = f(b)$).",
        [
          "By convention, a function continuous everywhere on its domain (like $\\frac{1}{x}$ on $\\mathbb{R} \\setminus \\{0\\}$ or $\\tan x$ on its domain) is considered continuous on its domain, though discontinuous at excluded points in $\\mathbb{R}$.",
          "Always verify that **$f(a)$ is defined and finite** first — a matching limit $\\text{LHL} = \\text{RHL}$ alone does NOT imply continuity!",
          "For isolated points in a domain (like $x = 0$ in $\\sqrt{x(x - 1)}$? wait: $x(x-1) \\ge 0$ gives $(-\\infty,0]\\cup[1,\\infty)$; for $\\sqrt{-(x-1)^2}$, domain is $\\{1\\}$), a function is trivially continuous at every isolated point!"
        ],
        {
          formulas: [f("Continuity at a", "\\lim_{x\\to a^-} f(x) = \\lim_{x\\to a^+} f(x) = f(a)")],
          trap: "Claiming $f(x) = \\frac{x^2 - 4}{x - 2}$ is continuous at $x = 2$ because $\\lim_{x\\to 2} f(x) = 4$ — since $f(2)$ is undefined, it is **discontinuous** at $x = 2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Continuity", "Core"]
        }
      ),
      fc(
        "Types of Discontinuity (All 4 Categories)",
        "Continuity & Types of Discontinuity",
        "Classify the 4 types of discontinuity based on LHL, RHL, and $f(a)$ with one classic example each.",
        "1) **Removable**: $\\text{LHL} = \\text{RHL} =$ finite, yet $\\ne f(a)$ (or $f(a)$ undefined) — e.g. $\\frac{\\sin x}{x}$ at $0$. 2) **Jump (1st kind)**: both LHL and RHL are finite, yet **$\\text{LHL} \\ne \\text{RHL}$** (jump $= |\\text{RHL} - \\text{LHL}|$) — e.g. $[x]$ at integers, $\\operatorname{sgn}(x)$ at $0$. 3) **Infinite (2nd kind)**: at least one side is $\\pm\\infty$ — e.g. $\\frac{1}{x}$ at $0$. 4) **Oscillatory (2nd kind)**: limit oscillates without approaching any value — e.g. $\\sin(1/x)$ at $0$.",
        [
          "Removable discontinuity breaks into **missing-point** ($f(a)$ undefined) vs **isolated-point** ($f(a)$ defined but wrong value).",
          "Only **removable** discontinuities can be 'repaired' by redefining $f(a)$ at a single point.",
          "Remember **non-removable** covers jump, infinite, and oscillatory discontinuities."
        ],
        {
          formulas: [f("Jump Magnitude", "\\text{Jump} = \\left|\\lim_{x\\to a^+} f(x) - \\lim_{x\\to a^-} f(x)\\right|")],
          trap: "Calling $\\sin(1/x)$ at $x = 0$ a jump discontinuity — neither one-sided limit exists, so it is **oscillatory (2nd kind)**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Discontinuity", "High-Yield"]
        }
      ),
      fc(
        "Continuity of Algebra, Composition & Special-Function Traps",
        "Continuity & Types of Discontinuity",
        "State when $f + g$ or $f \\cdot g$ can be continuous despite discontinuous pieces, plus the classic $[f(x)]$ discontinuity rule.",
        "If $f, g$ are continuous at $a$, then $f \\pm g$, $fg$, $f/g$ ($g(a) \\ne 0$), and $|f|$ are continuous at $a$. **Traps**: (1) $f$ continuous + $g$ discontinuous $\\implies f + g$ is **definitely discontinuous**; (2) **two discontinuous** functions CAN have continuous $f + g$ or $fg$ (e.g. $[x] + \\{x\\} = x$, and $\\operatorname{sgn}(x) \\cdot \\operatorname{sgn}(x) = 1$ for $x\\ne 0$!); (3) **$f$ continuous at $a$ with $f(a) = 0$** can kill a jump discontinuity of $g$ in $f \\cdot g$ (e.g. $x\\operatorname{sgn}(x) = |x|$ is continuous at $0$!).",
        [
          "**$[f(x)]$ discontinuity check**: test every point where **$f(x) \\in \\mathbb{Z}$**! Exception: if $f(x)$ merely **touches** an integer $k$ as a local **minimum** (e.g. $[x^2]$ at $x = 0$!), check LHL vs RHL — $[x^2]$ is **CONTINUOUS at $x = 0$**, while $[\\sin x]$ is discontinuous at $x = \\pm\\pi/2$ (no! $[\\sin x] = 0$ near $\\pi/2^-$ and $\\pi/2^+$ since $\\sin x < 1$, wait: $[\\sin x]$ IS discontinuous at $x = \\pi/2$ because $f(\\pi/2) = 1$ while LHL $=$ RHL $= 0$ — **removable** discontinuity!)!",
          "**Composition trap**: for $g(f(x))$ to be continuous at $a$, check discontinuity points of $f(x)$ AND points where $f(x)$ equals a discontinuity point of $g$ (remember to check limits from both sides!).",
          "Classic JEE point-count: $[\\sin x]$ on $[0, 2\\pi]$ has discontinuities at $x = \\pi/2$ (removable), $\\pi$ (jump), and $2\\pi$ (jump)!"
        ],
        {
          formulas: [f("Zero-Kills-Jump", "f(a)=0\\;(\\text{cont}),\\; g\\text{ bounded} \\implies fg\\text{ cont at }a")],
          trap: "Assuming $[f(x)]$ is ALWAYS discontinuous wherever $f(x)$ is an integer — test $f(a)$, LHL, and RHL explicitly (e.g. $[\\cos x]$ at $x = \\pi$ is continuous because $\\cos x$ approaches $-1$ from above: $[-1^+]= -1 = f(\\pi)$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["GIF", "Trap"]
        }
      ),
      fc(
        "Intermediate Value Theorem (IVT) & Root Counting",
        "Continuity & Types of Discontinuity",
        "State the Intermediate Value Theorem and Bolzano's root-existence theorem for continuous functions on $[a, b]$.",
        "If $f$ is continuous on **$[a, b]$**, then $f$ takes **every value** strictly between $f(a)$ and $f(b)$ at least once in $(a, b)$. **Bolzano corollary**: if **$f(a)\\cdot f(b) < 0$**, then $f(x) = 0$ has **at least one real root** in $(a, b)$ (in fact, an **odd number** of roots counting multiplicity!).",
        [
          "Fixed-point theorem: any continuous function $f : [a, b] \\to [a, b]$ has at least one point $c \\in [a, b]$ with **$f(c) = c$** (apply IVT to $g(x) = f(x) - x$!).",
          "Warning: IVT requires continuity on the **entire closed interval $[a, b]$** — fails for $1/x$ on $[-1, 1]$ even though $f(-1) < 0 < f(1)$!",
          "Converse is false: a discontinuous function (like Darboux's $\\sin(1/x)$ with $f(0) = 0$) can satisfy the IVT property without being continuous."
        ],
        {
          formulas: [f("Bolzano Theorem", "f\\text{ cont on }[a,b],\\; f(a)f(b) < 0 \\implies \\exists c\\in(a,b): f(c)=0")],
          trap: "Concluding no root exists in $(a, b)$ when $f(a)f(b) > 0$ — there can be an **even number** of roots (e.g. $2$ roots of a parabola)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["IVT", "Concept"]
        }
      ),
      fc(
        "Differentiability at a Point (LHD = RHD = Finite)",
        "Differentiability at a Point",
        "Write the exact Left-Hand and Right-Hand Derivative definitions and list the 3 geometric ways differentiability fails.",
        "**$\\text{LHD} = f'(a^-) = \\lim_{h\\to 0^+} \\frac{f(a - h) - f(a)}{-h}$**; **$\\text{RHD} = f'(a^+) = \\lim_{h\\to 0^+} \\frac{f(a + h) - f(a)}{h}$**. Differentiable at $a$ iff **$\\text{LHD} = \\text{RHD} =$ finite**! Fails geometrically at: (1) **Discontinuity**, (2) **Sharp corner / cusp** (e.g. $|x|$ or $x^{2/3}$ at $0$), (3) **Vertical tangent** (infinite slope, e.g. $x^{1/3}$ at $0$!).",
        [
          "On a closed interval **$[a, b]$**: differentiable on $(a, b)$ plus finite **RHD at $a$** and finite **LHD at $b$**.",
          "Watch the **shortcut trap** ($f'(a^+) = \\lim_{x\\to a^+} f'(x)$): works ONLY when $f$ is **continuous at $a$** AND the limit of $f'(x)$ exists — fails for oscillatory derivatives like **$x^2\\sin(1/x)$** at $x = 0$ (use first principle: $f'(0) = 0$ exists, even though $\\lim_{x\\to 0} f'(x)$ does NOT exist!)!",
          "Always compute $f'(a)$ directly by **definition (first principle)** at piecewise junctions!"
        ],
        {
          formulas: [f("RHD / LHD", "f'(a^+) = \\lim_{h\\to 0^+}\\frac{f(a+h)-f(a)}{h},\\quad f'(a^-) = \\lim_{h\\to 0^+}\\frac{f(a-h)-f(a)}{-h}")],
          trap: "Using the piecewise derivative limit $\\lim_{x\\to a^+} f'(x)$ without checking continuity at $a$ first (fails even for a jump discontinuity like $f(x) = \\operatorname{sgn}(x)$ where $f'(x) = 0$ on both sides yet $f'(0)$ fails!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Differentiability", "High-Yield"]
        }
      ),
      fc(
        "Continuity vs Differentiability & $x^p \\sin(1/x)$ Rule",
        "Differentiability at a Point",
        "State the logical link between differentiability and continuity, plus the exact exponent rule for $f(x) = x^p \\sin(1/x)$ ($f(0) = 0$) at $x = 0$.",
        "**Differentiable $\\implies$ Continuous** (contrapositive: **Discontinuous $\\implies$ Non-differentiable**!). **Converse is FALSE** (e.g. $|x|$ is continuous at $0$ yet non-differentiable!). For **$f(x) = x^p \\sin(1/x)$** ($x \\ne 0$, $f(0) = 0$): **continuous at $0 \\iff p > 0$**; **differentiable at $0 \\iff p > 1$**; **$f'(x)$ continuous at $0 \\iff p > 2$**!",
        [
          "Check classic trio at $x = 0$: $|x|$ (cont, not diff); **$x|x|$** (diff with $f'(0)=0$, $f'$ cont, not twice diff); **$x^2\\sin(1/x)$** (diff with $f'(0)=0$, $f'$ **not** cont!).",
          "Note **Weierstrass function** is continuous everywhere on $\\mathbb{R}$ yet differentiable nowhere!",
          "For **$f(x) = |x| \\cdot \\phi(x)$** where $\\phi$ is continuous at $0$: $f$ is differentiable at $0$ iff **$\\phi(0) = 0$**!"
        ],
        {
          formulas: [f("x^p sin(1/x) Rule", "\\text{Cont}: p > 0,\\quad \\text{Diff}: p > 1,\\quad C^1: p > 2")],
          trap: "Saying $x\\sin(1/x)$ is differentiable at $0$ ($p = 1$, needs strict **$p > 1$**!) or saying $x^2\\sin(1/x)$ has a continuous derivative at $0$ (needs **$p > 2$**!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Differentiability", "PYQ"]
        }
      ),
      fc(
        "Differentiability of $|f(x)|$, $\\max(f, g)$ & Product Zero Trick",
        "Differentiability at a Point",
        "State the exact rules for differentiability of $|f(x)|$, $f(x)g(x)$ (one non-diff!), and $\\max\\{f(x), g(x)\\}$ / $\\min\\{f(x), g(x)\\}$.",
        "1) **$|f(x)|$** (when $f$ is diff at $a$): if $f(a) \\ne 0$, diff; if **$f(a) = 0$**, diff **iff $f'(a) = 0$**! (Thus $|(x - a)^k g(x)|$ is non-diff at $a$ iff **$k = 1$** and $g(a) \\ne 0$!) 2) **Product $f(x)g(x)$**: if $f$ is diff with **$f(a) = 0$** AND $g$ is **continuous** at $a$ (even non-diff!), then **$fg$ IS differentiable at $a$** with **$(fg)'(a) = f'(a)g(a)$**! (If $g$ has a jump, need $f'(a) = 0$ as well!) 3) **$\\max / \\min(f, g)$**: test non-diff points of $f, g$ AND crossover points where $f(a) = g(a)$ (diff iff **$f'(a) = g'(a)$**!).",
        [
          "Fast example: $f(x) = (x - 1)|x - 1| + (x - 2)|x - 3|$: $(x-1)|x-1|$ IS diff at $x = 1$ (since $f(1)=0$ kills the corner!); $(x-2)|x-3|$ is non-diff at $x = 3$ (since $x - 2 = 1 \\ne 0$!).",
          "Count non-diff points of $|x^2 - 4| + |x - 2| = |x - 2|(|x + 2| + 1)$: factor out $|x - 2|$ — since $|x+2|+1 \\ne 0$, **only $x = 2$** is non-diff (wait: check $x = -2$ too! $|x-2| = 4 \\ne 0$ and $|x+2|$ has a corner at $-2$, so **BOTH $x = 2$ and $x = -2$** are non-diff!).",
          "Always sketch $\\max(f, g)$ and $\\min(f, g)$ quickly — every sharp crossing where slopes differ is a non-differentiable kink!"
        ],
        {
          formulas: [f("|f(x)| Test", "f(a)=0 \\implies (|f|\\text{ diff at }a \\iff f'(a)=0)"), f("Smooth Zero Trick", "f(a)=0,\\; g\\text{ cont} \\implies (fg)'(a) = f'(a)g(a)")],
          trap: "Assuming **$|x - a| + |x - b|$** cancels corners, or forgetting that a **jump** in $g$ needs **$f'(a) = 0$** (not just $f(a) = 0$!) — e.g. $x\\operatorname{sgn}(x) = |x|$ is NOT diff at $0$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Modulus", "High-Yield"]
        }
      ),
      fc(
        "Functional Equations & Differentiability Shortcut",
        "Differentiability at a Point",
        "Outline the 3-step shortcut to find $f(x)$ from a functional equation like $f(x + y) = f(x) + f(y) + 2xy$ given $f'(0) = k$.",
        "1) Plug $x = y = 0$ to find **$f(0)$** (check if $f(0) = 0$). 2) Write first-principle definition: **$f'(x) = \\lim_{h\\to 0} \\frac{f(x + h) - f(x)}{h}$** and substitute the functional rule with $y = h$. 3) Separate known $f'(0)$ (using $\\lim_{h\\to 0} \\frac{f(h) - f(0)}{h} = f'(0)$) to obtain a simple ODE for $f'(x)$, then integrate and apply $f(0)$!",
        [
          "Alternative **partial-derivative trick** (when differentiability is given!): differentiate the identity w.r.t. **$y$** holding $x$ fixed, then set **$y = 0$** (or $y = 1$ for multiplicative $f(xy)$!)!",
          "Example: $f(x + y) = f(x)f(y)$ ($f(0) = 1, f'(0) = k$): diff w.r.t. $y$ at $y = 0 \\implies f'(x) = k f(x) \\implies f(x) = e^{kx}$!",
          "Classic global theorem: if $f(x + y) = f(x) + f(y)$ is differentiable at **just ONE point**, it is automatically differentiable **everywhere** with constant slope $f'(x) = f'(0)$!"
        ],
        {
          formulas: [f("Partial Diff Trick", "\\frac{\\partial}{\\partial y}[f(x+y)]_{y=0} = f'(x)")],
          trap: "Differentiating $f(x + y) = f(x)f(y)$ w.r.t. $x$ at $x = 0$ works too, but forgetting $f(0) = 1$ (checking the trivial $f \\equiv 0$ case) loses solutions!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Functional Eq", "PYQ"]
        }
      ),
      fc(
        "Chain Rule, Implicit & Logarithmic Differentiation",
        "Chain Rule, Implicit & Parametric Differentiation",
        "Write the one-line implicit differentiation formula using partial derivatives, and state when logarithmic differentiation is mandatory.",
        "**Implicit** ($F(x, y) = 0$): **$\\frac{dy}{dx} = -\\frac{\\partial F / \\partial x}{\\partial F / \\partial y}$** (differentiate top treating $y$ constant, bottom treating $x$ constant, put a **MINUS** sign!). **Logarithmic differentiation**: mandatory for **$[f(x)]^{g(x)}$** (variable base AND variable exponent!) and messy products/quotients: **$\\frac{d}{dx}(f^g) = f^g\\left(g'\\ln f + \\frac{gf'}{f}\\right)$**!",
        [
          "**CRITICAL SUM TRAP**: for **$y = u(x) + v(x)$** (like $y = x^{\\sin x} + (\\sin x)^x$), **NEVER take $\\ln y = \\ln u + \\ln v$**! Set $y = u + v$, find $u'$ and $v'$ separately via logs, then add $y' = u' + v'$!",
          "Infinite tower shortcut: for $y = x^{x^{x^{\\dots}}} \\implies y = x^y \\implies \\ln y = y\\ln x \\implies \\frac{dy}{dx} = \\frac{y^2}{x(1 - y\\ln x)}$ (converges for $e^{-e} \\le x \\le e^{1/e}$!).",
          "Infinite radical shortcut: for $y = \\sqrt{f(x) + \\sqrt{f(x) + \\dots}} \\implies y^2 = f(x) + y \\implies \\frac{dy}{dx} = \\frac{f'(x)}{2y - 1}$!"
        ],
        {
          formulas: [f("Implicit Shortcut", "\\frac{dy}{dx} = -\\frac{F_x}{F_y}"), f("Variable Power", "(f^g)' = f^g\\left(g'\\ln f + \\frac{g f'}{f}\\right)"), f("Infinite Radical", "y=\\sqrt{f+y} \\implies y' = \\frac{f'(x)}{2y - 1}")],
          trap: "Writing $\\ln(u + v) = \\ln u + \\ln v$, or forgetting the **leading minus sign** in $\\frac{dy}{dx} = -\\frac{F_x}{F_y}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Differentiation", "High-Yield"]
        }
      ),
      fc(
        "Parametric Differentiation & The 2nd-Derivative Trap!",
        "Chain Rule, Implicit & Parametric Differentiation",
        "Write $\\frac{dy}{dx}$ and the exact formula for **$\\frac{d^2 y}{dx^2}$** given $x = f(t)$ and $y = g(t)$.",
        "$\\frac{dy}{dx} = \\frac{dy/dt}{dx/dt} = \\frac{g'(t)}{f'(t)}$ ($f'(t) \\ne 0$). **Second derivative**: **$\\frac{d^2 y}{dx^2} = \\frac{d}{dt}\\left(\\frac{dy}{dx}\\right) \\cdot \\frac{1}{dx/dt} = \\frac{f'(t)g''(t) - g'(t)f''(t)}{[f'(t)]^3}$**! (Equivalently, $\\frac{d^2 y}{dx^2} = \\frac{y'' x' - x'' y'}{(x')^3}$.)",
        [
          "Watch **inverse-variable 2nd derivative** ($x$ as function of $y$): $\\frac{d^2 x}{dy^2} = -\\frac{d^2 y / dx^2}{(dy/dx)^3}$ (NOT the reciprocal of $d^2y/dx^2$!)!",
          "Derivative of $f(x)$ with respect to $g(x)$: $\\frac{df}{dg} = \\frac{f'(x)}{g'(x)}$ (for 2nd derivative $\\frac{d^2 f}{dg^2}$, divide $\\frac{d}{dx}(f'/g')$ by **$g'(x)$** again!).",
          "Classic check on cycloid $x = a(\\theta - \\sin\\theta), y = a(1 - \\cos\\theta)$: $\\frac{dy}{dx} = \\cot\\frac{\\theta}{2}$, so $\\frac{d^2 y}{dx^2} = \\frac{-\\frac{1}{2}\\csc^2(\\theta/2)}{2a\\sin^2(\\theta/2)} = -\\frac{1}{4a}\\csc^4\\frac{\\theta}{2}$!"
        ],
        {
          formulas: [f("Parametric 2nd Deriv", "\\frac{d^2 y}{dx^2} = \\frac{x' y'' - y' x''}{(x')^3}"), f("Inverse 2nd Deriv", "\\frac{d^2 x}{dy^2} = -\\frac{y''}{(y')^3}")],
          trap: "Writing $\\frac{d^2 y}{dx^2} = \\frac{d^2 y / dt^2}{d^2 x / dt^2}$ (one of the most classic exam blunders!) — MUST differentiate $\\frac{dy}{dx}$ w.r.t. $t$ and divide by **$dx/dt$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Parametric", "High-Yield"]
        }
      ),
      fc(
        "Inverse-Trig Derivatives & Piecewise Substitution Signs",
        "Chain Rule, Implicit & Parametric Differentiation",
        "List the 6 inverse-trig derivatives and show how domain branches flip the sign of $\\frac{d}{dx}\\left(\\arcsin\\frac{2x}{1+x^2}\\right)$.",
        "$(\\arcsin x)' = \\frac{1}{\\sqrt{1-x^2}}$; $(\\arccos x)' = \\frac{-1}{\\sqrt{1-x^2}}$; $(\\arctan x)' = \\frac{1}{1+x^2}$; $(\\operatorname{arccot} x)' = \\frac{-1}{1+x^2}$; **$(\\operatorname{arcsec} x)' = \\frac{1}{|x|\\sqrt{x^2-1}}$**; **$(\\operatorname{arccsc} x)' = \\frac{-1}{|x|\\sqrt{x^2-1}}$** (notice **$|x|$**, NOT $x$!). For **$\\arcsin\\frac{2x}{1+x^2}$**: derivative is **$+\\frac{2}{1+x^2}$** ($|x| < 1$), **$-\\frac{2}{1+x^2}$** ($|x| > 1$), **undefined** at $x = \\pm 1$!",
        [
          "Why $|x|$ is mandatory in $(\\operatorname{arcsec} x)'$: $\\operatorname{arcsec} x$ is strictly **increasing** for BOTH $x > 1$ and $x < -1$, so its derivative must be strictly **positive** even when $x < -1$!",
          "Always simplify $\\arctan\\left(\\frac{a + bx}{b - ax}\\right)$ by dividing by $b$: gives $\\arctan(a/b) + \\arctan x$, whose derivative is simply **$\\frac{1}{1 + x^2}$**!",
          "Check endpoints ($x = \\pm 1$): $\\arcsin\\frac{2x}{1+x^2}$ has sharp corners at $x = \\pm 1$ (not differentiable there!)."
        ],
        {
          formulas: [f("arcsec & arccsc", "(\\operatorname{arcsec} x)' = \\frac{1}{|x|\\sqrt{x^2 - 1}}"), f("Piecewise Slope", "\\frac{d}{dx}\\arcsin\\frac{2x}{1+x^2} = \\begin{cases} \\frac{2}{1+x^2}, & |x|<1 \\\\ -\\frac{2}{1+x^2}, & |x|>1 \\end{cases}")],
          trap: "Dropping the absolute value bars on **$|x|$** in $(\\operatorname{arcsec} x)'$ (gives negative slope for $x < -1$, impossible!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["ITF Derivatives", "Trap"]
        }
      ),
      fc(
        "Higher-Order Derivatives & Leibniz's $n^{\\text{th}}$-Derivative Theorem",
        "Chain Rule, Implicit & Parametric Differentiation",
        "Write the $n^{\\text{th}}$ derivatives of $e^{ax}\\sin(bx + c)$ and $\\ln(ax + b)$, plus Leibniz's rule for $(uv)^{(n)}$.",
        "**Leibniz's Rule**: **$(uv)_n = \\sum_{r=0}^n \\binom{n}{r} u_{n-r} v_r$** (pick $v$ as the polynomial so it terminates fast!). Standard $n^{\\text{th}}$ derivatives: $(e^{ax})_n = a^n e^{ax}$; $(\\ln(ax+b))_n = \\frac{(-1)^{n-1}(n-1)!\\,a^n}{(ax+b)^n}$; $(e^{ax}\\sin(bx+c))_n = **(a^2 + b^2)^{n/2} e^{ax}\\sin(bx + c + n\\phi)**$ where $\\tan\\phi = \\frac{b}{a}$!",
        [
          "Classic NCERT proof style: for $y = (\\arcsin x)^2$, differentiate twice & clear denominators to get **$(1 - x^2)y_2 - xy_1 - 2 = 0$** (then apply Leibniz directly to find $y_n(0)$!).",
          "Note $(\\sin(ax + b))_n = a^n \\sin\\left(ax + b + \\frac{n\\pi}{2}\\right)$ and $(\\cos(ax + b))_n = a^n \\cos\\left(ax + b + \\frac{n\\pi}{2}\\right)$.",
          "Quick check of $y_n$ for $y = \\frac{1}{ax + b}$: $\\frac{(-1)^n n!\\,a^n}{(ax + b)^{n+1}}$."
        ],
        {
          formulas: [f("Leibniz Rule", "(uv)_n = \\sum_{r=0}^{n} \\binom{n}{r} u_{n-r} v_r"), f("ln(ax+b) nth", "D^n[\\ln(ax+b)] = \\frac{(-1)^{n-1}(n-1)!\\,a^n}{(ax+b)^n}")],
          trap: "Using $(-1)^n n!$ instead of **$(-1)^{n-1}(n - 1)!$** in the $n^{\\text{th}}$ derivative of $\\ln(ax + b)$ (test $n = 1$: should give $+a/(ax+b)$!)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Higher Order", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "Continuity, Discontinuities & Differentiability",
        [
          "Continuous at $a$: $\\text{LHL} = \\text{RHL} = f(a)$ (finite). Removable ($\\text{LHL}=\\text{RHL}\\ne f(a)$), Jump ($\\text{LHL}\\ne\\text{RHL}$), Infinite, Oscillatory ($\\sin(1/x)$).",
          "Differentiable $\\implies$ Continuous (converse false: $|x|$). $x^p\\sin(1/x)$ at $0$: cont iff $p>0$, diff iff **$p>1$**, $C^1$ iff **$p>2$**.",
          "$|f(x)|$ at a zero $f(a)=0$: diff iff $f'(a)=0$. Smooth zero $f(a)=0$ with continuous $g$: $(fg)'(a) = f'(a)g(a)$.",
          "Always test piecewise junctions by **first principle** (not $\\lim f'(x)$ alone)."
        ],
        {
          highYield: true,
          values: [v("x^p sin(1/x) at 0", "Cont p>0, Diff p>1, C^1 p>2"), v("[cos x] at x = pi", "Continuous (approaches -1+)")],
          formulas: [f("RHD / LHD", "f'(a^\\pm) = \\lim_{h\\to 0^+}\\frac{f(a\\pm h)-f(a)}{\\pm h}")]
        }
      ),
      note(
        "Differentiation Methods & Traps",
        [
          "Implicit: $\\frac{dy}{dx} = -\\frac{F_x}{F_y}$. Sum of variable powers $u(x) + v(x)$: differentiate each piece separately via logs (never take $\\ln(u+v)$!).",
          "Parametric 2nd derivative: **$\\frac{d^2 y}{dx^2} = \\frac{x'y'' - y'x''}{(x')^3}$**. Inverse: $\\frac{d^2 x}{dy^2} = -\\frac{y''}{(y')^3}$.",
          "$(\\operatorname{arcsec} x)' = \\frac{1}{|x|\\sqrt{x^2-1}}$; $\\frac{d}{dx}\\arcsin\\frac{2x}{1+x^2} = \\pm\\frac{2}{1+x^2}$ ($+$ for $|x|<1$, $-$ for $|x|>1$).",
          "Infinite tower $y=x^y$: $y' = \\frac{y^2}{x(1-y\\ln x)}$. Infinite radical $y=\\sqrt{f+y}$: $y' = \\frac{f'}{2y-1}$."
        ],
        {
          highYield: true,
          values: [v("d/dx arcsec x", "1 / (|x| sqrt(x^2 - 1))"), v("Parametric d2y/dx2", "(x'y'' - y'x'') / (x')^3")],
          formulas: [f("Implicit", "\\frac{dy}{dx}=-\\frac{F_x}{F_y}"), f("Variable Power", "(f^g)'=f^g\\left(g'\\ln f+\\frac{gf'}{f}\\right)")]
        }
      )
    ],
    mindMap: [
      branch("Continuity & IVT", "Point/interval tests, discontinuities & GIF", [
        ["Discontinuities", "Removable, Jump, Infinite, Oscillatory", "\\lim_{x\\to a^\\pm}f(x)=f(a)", true],
        ["GIF & IVT", "Test f(x) in Z from both sides; f(a)f(b)<0", "f(a)f(b)<0", true]
      ]),
      branch("Differentiability", "LHD/RHD, |f| & functional equations", [
        ["Corner & x^p sin(1/x)", "Diff => Cont; p>0 cont, p>1 diff, p>2 C^1", "p>1\\;(\\text{diff at }0)", true],
        ["|f| & Smooth Zero", "f(a)=0 => |f| diff iff f'(a)=0; (fg)'=f'(a)g(a)", "(fg)'(a)=f'(a)g(a)", true]
      ]),
      branch("Differentiation Techniques", "Implicit, parametric, ITF & Leibniz", [
        ["Implicit & Parametric", "-F_x/F_y; d2y/dx2 = (x'y''-y'x'')/(x')^3", "\\frac{d^2y}{dx^2}=\\frac{x'y''-y'x''}{(x')^3}", true],
        ["ITF & Higher Order", "|x| in arcsec'; Leibniz (uv)_n", "\\frac{1}{|x|\\sqrt{x^2-1}}", true]
      ])
    ]
  },

  {
    slug: "application-of-derivatives",
    overview: "Related rates & differential approximations, tangents/normals/subtangent/subnormal, angle between curves & orthogonal intersection, shortest distance between curves, monotonicity & inequality proofs, Rolle's & Lagrange's/Cauchy's MVT, local/global extrema, points of inflection, and geometry optimization.",
    flashcards: [
      fc(
        "Rate of Change, Related Rates & Error Approximations",
        "Rate of Change & Tangents/Normals",
        "Write the linear approximation formula, percentage error rule for $y = k x_1^{a} x_2^{b}$, and related-rates workflow.",
        "Linear approximation: **$\\Delta y \\approx dy = f'(x)\\,\\Delta x$**, so **$f(x + \\Delta x) \\approx f(x) + f'(x)\\,\\Delta x$**. Percentage error for $y = k\\,x_1^a x_2^b / x_3^c$: **$\\left|\\frac{\\Delta y}{y}\\right| \\le |a|\\left|\\frac{\\Delta x_1}{x_1}\\right| + |b|\\left|\\frac{\\Delta x_2}{x_2}\\right| + |c|\\left|\\frac{\\Delta x_3}{x_3}\\right|$**. Related rates: link quantities geometrically first, then differentiate w.r.t. **$t$** *before* plugging in instantaneous values!",
        [
          "For a receding object (decreasing length/radius/height, like a sliding ladder top or leaking tank), keep $\\frac{dh}{dt}$ or $\\frac{dr}{dt}$ strictly **NEGATIVE**!",
          "Watch cone water-level problems: use **similar triangles** ($r/h = R/H$) to eliminate $r$ inside $V = \\frac{1}{3}\\pi r^2 h$ *before* differentiating!",
          "Check classic sphere volume rate: $\\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt} = (\\text{surface area}) \\times \\frac{dr}{dt}$."
        ],
        {
          formulas: [f("Linear Approx", "f(x + \\Delta x) \\approx f(x) + f'(x)\\,\\Delta x")],
          trap: "Substituting the instantaneous radius or height *before* differentiating w.r.t. time $t$ (turns everything into a constant with derivative $0$!)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Rates", "NCERT"]
        }
      ),
      fc(
        "Tangents, Normals & Subtangent / Subnormal Lengths",
        "Rate of Change & Tangents/Normals",
        "Write tangent/normal equations (including vertical tangent!) and all 4 length formulas: tangent, normal, subtangent, and subnormal.",
        "At $P(x_1, y_1)$ with $m = f'(x_1)$: **Tangent**: $y - y_1 = m(x - x_1)$ (**$x = x_1$ if $m = \\infty$**!). **Normal**: $y - y_1 = -\\frac{1}{m}(x - x_1)$ (**$y = y_1$ if $m = 0$**; $x = x_1$ if $m = \\infty$ -> normal is $y = y_1$!). **Lengths**: **Subtangent $= \\left|\\frac{y_1}{m}\\right|$**; **Subnormal $= |y_1 m|$**; **Tangent $= \\left|\\frac{y_1\\sqrt{1 + m^2}}{m}\\right|$**; **Normal $= |y_1\\sqrt{1 + m^2}|$**.",
        [
          "Curve properties: for parabola **$y^2 = 4ax$**, **subnormal $= 2a$** (strictly CONSTANT!); for exponential **$y = be^{ax}$**, **subtangent $= |1/a|$** (strictly CONSTANT!)!",
          "If a tangent passes through an **external** point $(h, k)$, do NOT plug $(h, k)$ as $(x_1, y_1)$! Set contact as $(t, f(t))$ and force $k - f(t) = f'(t)(h - t)$!",
          "Note: **$x$-intercept** of tangent $= x_1 - \\frac{y_1}{m}$; **$y$-intercept** $= y_1 - m x_1$."
        ],
        {
          formulas: [f("Subtangent / Subnormal", "ST = \\left|\\frac{y_1}{m}\\right|,\\quad SN = |y_1 m|"), f("Tangent / Normal Len", "T = \\left|\\frac{y_1}{m}\\right|\\sqrt{1+m^2},\\quad N = |y_1|\\sqrt{1+m^2}")],
          trap: "Swapping subtangent ($|y_1/m|$) and subnormal ($|y_1 m|$), or using $(h, k)$ directly inside $f'(x)$ for a tangent drawn from an *external* point!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Tangents", "High-Yield"]
        }
      ),
      fc(
        "Angle of Intersection & Orthogonal Curves",
        "Rate of Change & Tangents/Normals",
        "Write the angle between two intersecting curves, the orthogonality condition, and the condition for two curves to touch.",
        "Find **all points of intersection** $(x_0, y_0)$ first! Compute slopes $m_1 = f'(x_0), m_2 = g'(x_0)$: **$\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|$** (if $m_1 = \\infty$ and $m_2$ finite, $\\tan\\theta = |1/m_2|$). **Orthogonal**: **$m_1 m_2 = -1$** (or vertical $\\cap$ horizontal!). **Touch (common tangent)**: $f(x_0) = g(x_0)$ AND **$m_1 = m_2$**!",
        [
          "Classic JEE orthogonality theorem: **$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$** and **$\\frac{x^2}{A^2} + \\frac{y^2}{B^2} = 1$** cut orthogonally iff **$a^2 - b^2 = A^2 - B^2$** (i.e. they are **confocal** — same foci!)!",
          "Similarly, **$ax^2 + by^2 = 1$** and **$a'x^2 + b'y^2 = 1$** cut orthogonally iff **$\\frac{1}{a} - \\frac{1}{b} = \\frac{1}{a'} - \\frac{1}{b'}$**!",
          "Check parabola pair $y^2 = 4ax$ and $x^2 = 4by$: cut at $(0, 0)$ orthogonally ($x$-axis $\\perp$ $y$-axis!) AND at $(4a^{1/3}b^{2/3}, 4a^{2/3}b^{1/3})$ with $\\tan\\theta = \\frac{3a^{1/3}b^{1/3}}{2(a^{2/3}+b^{2/3})}$."
        ],
        {
          formulas: [f("Orthogonal Conics", "\\frac{1}{a} - \\frac{1}{b} = \\frac{1}{a'} - \\frac{1}{b'}"), f("Angle Formula", "\\tan\\theta = \\left|\\frac{m_1 - m_2}{1 + m_1 m_2}\\right|")],
          trap: "Writing $\\theta = 0$ when $m_1 = \\infty$ and $m_2 = 0$ — a vertical tangent and horizontal tangent intersect at **$90^\\circ$ (orthogonal)**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Orthogonal", "PYQ"]
        }
      ),
      fc(
        "Shortest Distance Between Two Curves (Common Normal!)",
        "Rate of Change & Tangents/Normals",
        "State the geometric theorem for shortest distance between two non-intersecting smooth curves (and between a point and a curve).",
        "The **shortest distance** between two non-intersecting smooth curves ALWAYS lies along their **COMMON NORMAL**! If one curve is a **circle** $(C, r)$, minimize distance from **center $C$** to the other curve and **subtract $r$**! If one curve is a **straight line $L$**, find the point $P$ on the curve where **tangent slope $f'(x_1) =$ slope of $L$**, then compute perpendicular distance from $P$ to $L$!",
        [
          "Check circle shortcut: shortest distance from parabola $y^2 = 4x$ to circle $(x - 6)^2 + y^2 = 1$: minimize $d(C, (t^2, 2t))^2 = (t^2 - 6)^2 + 4t^2 = (t^2 - 4)^2 + 20 \\implies d_{\\min} = \\sqrt{20} - 1 = **2\\sqrt{5} - 1**$!",
          "Between two smooth curves $y = f(x)$ and $y = g(x)$: write parallel tangents $f'(x_1) = g'(x_2) = m$, and require segment slope $\\frac{f(x_1) - g(x_2)}{x_1 - x_2} = -\\frac{1}{m}$!",
          "Always verify the curves do not intersect (if they intersect, shortest distance $= 0$!)."
        ],
        {
          formulas: [f("Common Normal", "f'(x_1) = g'(x_2) = m,\\quad \\frac{y_1 - y_2}{x_1 - x_2} = -\\frac{1}{m}"), f("To Circle", "d_{\\min} = \\min d(P, C) - r")],
          trap: "Using a point on the curve closest to the circle's *boundary* via brute-force 2-variable calculus instead of minimizing distance to the **center $C$** and subtracting $r$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortest Distance", "High-Yield"]
        }
      ),
      fc(
        "Monotonicity: Increasing vs Strictly Increasing & Critical Traps",
        "Monotonicity (Increasing/Decreasing)",
        "Distinguish increasing vs strictly increasing, give the exact $f'(x)$ conditions, and state how to test disconnected intervals.",
        "**Strictly increasing**: $x_1 < x_2 \\implies f(x_1) < f(x_2)$. Calculus test on an **interval $I$**: **$f'(x) \\ge 0$** everywhere on $I$ with **$f'(x) = 0$ only at isolated points** (no flat sub-interval!) $\\implies$ **strictly increasing**! **Non-decreasing (increasing)**: $f'(x) \\ge 0$ (flat segments allowed!). **Strictly decreasing**: $f'(x) \\le 0$ with isolated zeros only.",
        [
          "**Cubic always increasing on $\\mathbb{R}$** ($a > 0$): $f'(x) = 3ax^2 + 2bx + c \\ge 0\\;\\forall x \\iff **b^2 - 3ac \\le 0**$ (notice $\\le$, NOT strict $<$!).",
          "**Disconnected-interval trap**: $f(x) = -1/x$ has $f'(x) = 1/x^2 > 0$ on $(-\\infty, 0)$ AND $(0, \\infty)$ — yet it is **NOT increasing on $\\mathbb{R} \\setminus \\{0\\}$** (check $-1 < 1$, yet $f(-1) = 1 > f(1) = -1$!)!",
          "Always list intervals with **commas** or 'and' — never write a union symbol $\\cup$ claiming a function increases across a vertical asymptote!"
        ],
        {
          formulas: [f("Cubic Monotonic", "ax^3+bx^2+cx+d\\text{ always inc }(a>0) \\iff b^2 - 3ac \\le 0")],
          trap: "Writing $b^2 - 3ac < 0$ instead of **$\\le 0$** (misses $x^3$, which IS strictly increasing on $\\mathbb{R}$!), or joining $(-\\infty, 0) \\cup (0, \\infty)$ for $-1/x$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Monotonicity", "High-Yield"]
        }
      ),
      fc(
        "Proving Inequalities & Counting Roots via Monotonicity",
        "Monotonicity (Increasing/Decreasing)",
        "List the 4 classic calculus inequalities for $x > 0$ and the golden $\\frac{\\ln x}{x}$ comparison rule for $a^b$ vs $b^a$.",
        "For $x > 0$: (1) **$\\sin x < x < \\tan x$** ($0 < x < \\frac{\\pi}{2}$); (2) **$\\frac{x}{1 + x} < \\ln(1 + x) < x$**; (3) **$e^x > 1 + x$** ($x \\ne 0$); (4) **$\\ln x < x - 1$** ($x \\ne 1$). **Golden comparison function $f(x) = \\frac{\\ln x}{x}$**: strictly **increases on $(0, e)$**, peaks at **$x = e$**, strictly **decreases on $(e, \\infty)$**! Thus for **$e \\le a < b$**, **$a^b > b^a$**!",
        [
          "Check $\\pi^e$ vs $e^\\pi$: since $e < \\pi$, we get **$e^\\pi > \\pi^e$** in 1 second!",
          "Note **$\\frac{\\sin x}{x}$** is strictly **decreasing** on $(0, \\frac{\\pi}{2})$, while **$\\frac{\\tan x}{x}$** is strictly **increasing** on $(0, \\frac{\\pi}{2})$ (so $\\sin x > \\frac{2}{\\pi}x$, Jordan's inequality!).",
          "To prove $g(x) > h(x)$ for $x > a$, set $F(x) = g(x) - h(x)$, show $F(a) \\ge 0$, and show $F'(x) > 0$ for $x > a$!"
        ],
        {
          formulas: [f("ln(1+x) Bounds", "\\frac{x}{1+x} < \\ln(1+x) < x\\;(x > 0)"), f("e^pi vs pi^e", "e < a < b \\implies a^b > b^a\\;(e^\\pi > \\pi^e)")],
          trap: "Applying $a^b > b^a$ to $a = 2, b = 3$ — since $2 < e$, $2^3 (8) < 3^2 (9)$ (remember to compare against **$e \\approx 2.718$**!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Inequalities", "PYQ"]
        }
      ),
      fc(
        "Rolle's Theorem & Root-Counting Corollary",
        "Monotonicity (Increasing/Decreasing)",
        "State all 3 exact conditions of Rolle's theorem, its conclusion, and the root-counting link between $f$ and $f'$.",
        "If $f$ is: (1) **continuous on $[a, b]$**, (2) **differentiable on $(a, b)$**, and (3) **$f(a) = f(b)$**, then there exists at least one **$c \\in (a, b)$** with **$f'(c) = 0$**! **Corollary**: between any 2 distinct real roots of $f$, there lies at least 1 root of $f'$; thus if $f'$ has $k$ real roots, **$f$ has AT MOST $k + 1$ real roots**!",
        [
          "To find the right auxiliary function $h(x)$ when asked 'show $f'(c) + g'(c)f(c) = 0$': recognize the integrating factor $\\implies **h(x) = e^{g(x)} f(x)**$!",
          "For '$\\alpha f'(c) + \\beta f(c) = 0$': set $h(x) = e^{(\\beta/\\alpha)x} f(x)$! For '$x f'(c) + n f(c) = 0$': set $h(x) = x^n f(x)$!",
          "Rolle's fails for $|x|$ on $[-1, 1]$ (not differentiable at $0$) and for $\\{x\\}$ on $[0, 1]$ (not continuous at $1$)."
        ],
        {
          formulas: [f("Auxiliary Function", "f'(c) + g'(c)f(c) = 0 \\implies h(x) = e^{g(x)}f(x)"), f("Root Bound", "\\#\\text{roots}(f) \\le \\#\\text{roots}(f') + 1")],
          trap: "Using Rolle's theorem to claim a *unique* $c$ exists — Rolle guarantees **at least one** $c \\in (a, b)$ (open interval!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Rolle's Theorem", "High-Yield"]
        }
      ),
      fc(
        "Lagrange's MVT (LMVT) & Cauchy's MVT",
        "Monotonicity (Increasing/Decreasing)",
        "State Lagrange's MVT, its geometric meaning, bounding corollary, and Cauchy's MVT.",
        "**LMVT**: if $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then $\\exists\\, c \\in (a, b)$ such that **$f'(c) = \\frac{f(b) - f(a)}{b - a}$** (tangent at $c$ parallel to secant chord $AB$!). **Bounding corollary**: if $m \\le f'(x) \\le M$ on $(a, b)$, then **$m(b - a) \\le f(b) - f(a) \\le M(b - a)$**. **Cauchy's MVT** ($g'(x) \\ne 0$): **$\\frac{f(b) - f(a)}{g(b) - g(a)} = \\frac{f'(c)}{g'(c)}$**.",
        [
          "For ANY **quadratic** $f(x) = ax^2 + bx + c$ on $[p, q]$, the LMVT point $c$ is **always the exact midpoint $\\frac{p + q}{2}$**!",
          "For Cauchy's MVT, both $f'(c)$ and $g'(c)$ MUST be evaluated at the **exact SAME point $c$** (applying LMVT separately gives different $c_1, c_2$!).",
          "If $f'(x) = 0$ everywhere on $(a, b)$, LMVT proves $f(x)$ is strictly **constant** on $[a, b]$."
        ],
        {
          formulas: [f("LMVT", "f'(c) = \\frac{f(b) - f(a)}{b - a}"), f("Cauchy MVT", "\\frac{f(b) - f(a)}{g(b) - g(a)} = \\frac{f'(c)}{g'(c)}")],
          trap: "Applying LMVT separately to numerator and denominator instead of Cauchy's MVT (gives two unrelated points $c_1 \\ne c_2$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["LMVT", "High-Yield"]
        }
      ),
      fc(
        "Local Extrema: First- & Second-Derivative Tests",
        "Maxima & Minima",
        "Contrast the First-Derivative sign-change test and the Second-Derivative test — noting critical points where $f'$ fails to exist!",
        "**Critical points** of $f$: points in the domain where **$f'(x) = 0$ OR $f'(x)$ does NOT exist**! **1st Derivative Test** (works even at sharp corners!): $f'$ flips **$+ \\to -$** = **local max**; **$- \\to +$** = **local min**; **no flip** = neither! **2nd Derivative Test** (requires $f'(c) = 0$ and $f''(c)$ exists): **$f''(c) < 0 \\implies$ local max**; **$f''(c) > 0 \\implies$ local min**; **$f''(c) = 0 \\implies$ INCONCLUSIVE** (go back to 1st-deriv or higher-order test!).",
        [
          "Remember **local max does NOT have to exceed local min** (e.g. $f(x) = x + 1/x$ has local max $-2$ at $x = -1$ and local min $+2$ at $x = +1$!)!",
          "Sharp-corner extrema (like $|x|$ at $x = 0$) are **valid local minima** even though $f'(0)$ does not exist!",
          "Isolated point-extrema note: in JEE, extrema are normally tested at interior points; on closed intervals $[a, b]$, compare endpoint values too for **global** extrema."
        ],
        {
          formulas: [f("2nd Deriv Test", "f'(c)=0,\\; f''(c)<0\\to\\text{Max};\\quad f''(c)>0\\to\\text{Min}")],
          trap: "Claiming $f'(c) = f''(c) = 0$ implies a point of inflection — check $f(x) = x^4$ at $0$: $f''(0) = 0$, yet $x = 0$ is a **local MINIMUM**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Extrema", "High-Yield"]
        }
      ),
      fc(
        "Higher-Order Derivative Test & Point of Inflection",
        "Maxima & Minima",
        "State the $n^{\\text{th}}$-derivative test when $f'(c) = \\dots = f^{(n-1)}(c) = 0$ and $f^{(n)}(c) \\ne 0$, and define a Point of Inflection.",
        "Let $n \\ge 2$ be the order of the **first non-zero derivative** at $c$ ($f'(c) = \\dots = f^{(n-1)}(c) = 0, f^{(n)}(c) \\ne 0$): **If $n$ is EVEN**: $f^{(n)}(c) < 0 \\implies$ **local max**; $f^{(n)}(c) > 0 \\implies$ **local min**! **If $n$ is ODD**: **neither** (saddle / stationary inflection!). **Point of Inflection**: point on the curve where **concavity flips** ($f''$ **changes sign**, NOT merely $f''(c) = 0$!).",
        [
          "Test $x^4$ at $0$: $f'=f''=f'''=0$, $f^{(4)}(0) = 24 > 0$ ($n = 4$ even, positive $\\implies$ **local min**!).",
          "Test $x^3$ at $0$: $f'=f''=0$, $f'''(0) = 6 \\ne 0$ ($n = 3$ odd $\\implies$ **point of inflection**!).",
          "Note: a point of inflection does **NOT** need $f'(c) = 0$ (e.g. $y = \\sin x$ inflects at $x = 0$ with slope $f'(0) = 1$, and $y = x^{1/3}$ inflects at $0$ with vertical tangent!)."
        ],
        {
          formulas: [f("First Non-Zero f^(n)", "n\\text{ even}:\\text{extremum};\\quad n\\text{ odd}:\\text{inflection}")],
          trap: "Equating '$f''(c) = 0$' with 'point of inflection' without checking that **$f''(x)$ actually changes sign** across $c$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Inflection", "Trap"]
        }
      ),
      fc(
        "Global (Absolute) Extrema & Cubic Root Conditions",
        "Maxima & Minima",
        "State how to find global max/min on $[a, b]$ and the exact condition for a cubic $f(x) = 0$ to have 3 distinct real roots.",
        "**Global Extrema on $[a, b]$** (continuous $f$): evaluate $f$ at **ALL critical points in $(a, b)$** AND at **both endpoints $a, b$** — largest value is global max, smallest is global min! **Cubic 3-Distinct-Roots Theorem**: let $f(x) = ax^3 + bx^2 + cx + d$ have local extrema at $\\alpha, \\beta$ (real distinct roots of $f'(x) = 0$, i.e. $b^2 - 3ac > 0$): **3 distinct real roots iff $f(\\alpha)\\cdot f(\\beta) < 0$**; 1 repeated root iff $f(\\alpha)f(\\beta) = 0$; 1 real root iff $f(\\alpha)f(\\beta) > 0$!",
        [
          "Watch **open intervals $(a, b)$** or unbounded domains: check limits $\\lim_{x\\to a^+}, \\lim_{x\\to b^-}, \\lim_{x\\to \\pm\\infty}$ — if a limit exceeds all interior values, no global max/min exists!",
          "For classic cubic $x^3 + px + q = 0$: discriminant test gives **3 distinct real roots iff $4p^3 + 27q^2 < 0$**!",
          "Always verify $b^2 - 3ac > 0$ first so $\\alpha, \\beta$ are real before testing $f(\\alpha)f(\\beta)$."
        ],
        {
          formulas: [f("Cubic 3 Roots", "f(\\alpha)\\cdot f(\\beta) < 0"), f("Depressed Cubic", "4p^3 + 27q^2 < 0 \\iff 3\\text{ distinct real roots}")],
          trap: "Checking only critical points inside $(a, b)$ and skipping endpoints $f(a), f(b)$ when asked for global max/min on $[a, b]$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Global Extrema", "High-Yield"]
        }
      ),
      fc(
        "Classic Geometry Optimization Shortcuts (Cone, Cylinder, Box)",
        "Maxima & Minima",
        "Memorize the 3 most-repeated NCERT geometry extrema ratios (max cylinder in sphere, max cone in sphere, open-top box).",
        "1) **Largest cylinder inside sphere ($R$)**: height **$h = \\frac{2R}{\\sqrt{3}}$**, max volume $= \\frac{4}{3\\sqrt{3}}\\pi R^3 = **\\frac{1}{\\sqrt{3}} V_{\\text{sphere}}**$. 2) **Largest right circular cone inside sphere ($R$)**: height **$h = \\frac{4R}{3}$**, max volume $= **\\frac{8}{27} V_{\\text{sphere}}**$. 3) **Largest rectangle inside circle ($R$)**: square of side **$R\\sqrt{2}$**, area **$2R^2$**. 4) **Closed cylinder of fixed volume ($V$) with min surface area**: **$h = 2r$** (height $=$ diameter!).",
        [
          "Bonus NCERT classic: **cone of fixed curved surface area with max volume** has semi-vertical angle **$\\sin\\theta = \\frac{1}{\\sqrt{3}}$** (i.e. $\\tan\\theta = \\frac{1}{\\sqrt{2}}$)! **Cone of fixed slant height $l$ with max volume** has semi-vertical angle **$\\tan\\theta = \\sqrt{2}$**!",
          "Open-top cylinder of fixed volume $V$ with min surface area: **$h = r$** (height $=$ radius!).",
          "Always verify the 2nd derivative (or endpoint behavior) and express volume in **one variable** before differentiating."
        ],
        {
          formulas: [f("Cone in Sphere", "h = \\frac{4R}{3},\\quad V_{\\max} = \\frac{8}{27} V_{\\text{sphere}}"), f("Cylinder in Sphere", "h = \\frac{2R}{\\sqrt{3}},\\quad V_{\\max} = \\frac{1}{\\sqrt{3}} V_{\\text{sphere}}")],
          trap: "Mixing up **fixed curved surface area** ($\\tan\\theta = 1/\\sqrt{2}$, i.e. $\\sin\\theta = 1/\\sqrt{3}$) with **fixed slant height** ($\\tan\\theta = \\sqrt{2}$) for max-volume cones!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Optimization", "NCERT"]
        }
      )
    ],
    notes: [
      note(
        "Tangents, Normals, Angles & Shortest Distance",
        [
          "Subtangent $= |y_1/m|$, Subnormal $= |y_1 m|$, Tangent $= |y_1\\sqrt{1+m^2}/m|$, Normal $= |y_1\\sqrt{1+m^2}|$.",
          "For $y^2 = 4ax$, subnormal $= 2a$ (constant); for $y = be^{ax}$, subtangent $= |1/a|$ (constant).",
          "Orthogonal conics: $ax^2 + by^2 = 1$ and $a'x^2 + b'y^2 = 1$ iff **$\\frac{1}{a}-\\frac{1}{b} = \\frac{1}{a'}-\\frac{1}{b'}$**.",
          "Shortest distance between two curves lies along the **common normal** (for a circle, minimize distance to center $C$ and subtract $r$)."
        ],
        {
          highYield: true,
          values: [v("Subtangent / Subnormal", "|y1 / m| / |y1 * m|"), v("Circle Min Distance", "min d(P, C) - r")],
          formulas: [f("Orthogonal Curves", "\\frac{1}{a}-\\frac{1}{b}=\\frac{1}{a'}-\\frac{1}{b'}")]
        }
      ),
      note(
        "Monotonicity, MVT & Extrema",
        [
          "Cubic ($a>0$) always increasing on $\\mathbb{R}$ iff **$b^2 - 3ac \\le 0$**; never join disconnected intervals like $(-\\infty,0)\\cup(0,\\infty)$ for $-1/x$.",
          "$\\frac{\\ln x}{x}$ peaks at $x = e$ ($e^\\pi > \\pi^e$). Rolle auxiliary: $f' + g'f = 0 \\to e^{g(x)}f(x)$. **Cauchy MVT**: $\\frac{f(b)-f(a)}{g(b)-g(a)} = \\frac{f'(c)}{g'(c)}$.",
          "First non-zero $f^{(n)}(c)$: **even $n$** = extremum, **odd $n$** = inflection ($f''$ must change sign!).",
          "Cubic $x^3+px+q=0$ has 3 distinct real roots iff **$4p^3 + 27q^2 < 0$** (general: $f(\\alpha)f(\\beta) < 0$)."
        ],
        {
          highYield: true,
          values: [v("Max Cylinder / Cone in Sphere", "V/sqrt(3) / (8/27) V"), v("Closed Min-Area Cylinder", "h = 2r")],
          formulas: [f("Cauchy MVT", "\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f'(c)}{g'(c)}"), f("Depressed Cubic", "4p^3+27q^2 < 0")]
        }
      )
    ],
    mindMap: [
      branch("Tangents, Normals & Distance", "Lengths, angles & common normal", [
        ["Tangents & Lengths", "ST=|y/m|, SN=|ym|; external uses (t, f(t))", "ST=\\left|\\frac{y_1}{m}\\right|,\\; SN=|y_1 m|", true],
        ["Angles & Distance", "Orthogonal 1/a-1/b=1/a'-1/b'; common normal", "d_{\\min}=\\min d(P,C)-r", true]
      ]),
      branch("Monotonicity & MVT", "Intervals, inequalities & Rolle/LMVT", [
        ["Monotonicity", "Cubic b^2-3ac<=0; e^pi > pi^e via ln(x)/x", "b^2-3ac\\le 0", true],
        ["Rolle, LMVT & Cauchy", "e^g f auxiliary; Cauchy single c", "\\frac{f(b)-f(a)}{g(b)-g(a)}=\\frac{f'(c)}{g'(c)}", true]
      ]),
      branch("Extrema & Optimization", "Derivative tests, cubics & 3D shapes", [
        ["Tests & Inflection", "Even n extremum, odd n inflection; check endpoints", "4p^3+27q^2<0", true],
        ["Geometry Ratios", "Cone (8/27)V, cyl V/sqrt(3), closed h=2r", "h_{\\text{cone}}=\\frac{4R}{3}", true]
      ])
    ]
  },

  {
    slug: "indefinite-integrals",
    overview: "Fundamental antiderivatives & +C/abs traps, substitution & trig/hyperbolic patterns, twin integrals (x^2+-1)/(x^4+kx^2+1), 6 quadratic/sqrt standard forms, linear/quadratic & trig-linear splits, IBP (ILATE & tabular DI), e^x[f+f'] cancellations, partial fractions (Heaviside), reduction formulas, irrational substitutions, and Chebyshev's theorem.",
    flashcards: [
      fc(
        "Core Antiderivatives & The $|x|$ / Chain-Scale Traps",
        "Integration by Substitution",
        "Write the standard integrals for $\\frac{1}{x}, \\tan x, \\cot x, \\sec x, \\csc x, a^x$ — highlighting the absolute-value and alternate forms!",
        "$\\int \\frac{dx}{x} = **\\ln|x|** + C$; $\\int a^x dx = \\frac{a^x}{\\ln a} + C$; $\\int \\tan x\\,dx = \\ln|\\sec x| + C$; $\\int \\cot x\\,dx = \\ln|\\sin x| + C$; **$\\int \\sec x\\,dx = \\ln|\\sec x + \\tan x| = \\ln\\left|\\tan\\left(\\frac{\\pi}{4} + \\frac{x}{2}\\right)\\right| + C$**; **$\\int \\csc x\\,dx = \\ln|\\csc x - \\cot x| = \\ln\\left|\\tan\\frac{x}{2}\\right| + C$**.",
        [
          "Linear argument rule: **$\\int f(ax + b)\\,dx = \\frac{1}{a} F(ax + b) + C$** (only works for **linear** $ax + b$, never quadratic!).",
          "Remember constant $C$ can differ on disconnected intervals (e.g. $x > 0$ vs $x < 0$ in $\\int \\frac{dx}{x}$), and two valid antiderivatives of the same function can look totally different while differing by a constant (e.g. $\\sin^2 x$ vs $-\\cos^2 x$!).",
          "Always verify in MCQs by **differentiating the options** if stuck!"
        ],
        {
          formulas: [f("sec & csc", "\\int\\sec x\\,dx = \\ln\\left|\\tan\\left(\\frac{\\pi}{4}+\\frac{x}{2}\\right)\\right|,\\; \\int\\csc x\\,dx = \\ln\\left|\\tan\\frac{x}{2}\\right|")],
          trap: "Writing $\\int \\frac{dx}{x} = \\ln x$ without $|x|$, or forgetting to divide by **$a$** in $\\int \\sin(ax + b)\\,dx = -\\frac{\\cos(ax+b)}{a} + C$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Core", "Formulas"]
        }
      ),
      fc(
        "Classic Substitution Patterns ($f'/f$, Powers & $\\sin+\\cos$)",
        "Integration by Substitution",
        "List the 4 instant substitution triggers for $\\frac{f'}{f}$, $\\sin^m x\\cos^n x$, $\\frac{1}{\\sin(x-a)\\sin(x-b)}$, and $\\sin x \\pm \\cos x$.",
        "1) **$\\int \\frac{f'(x)}{f(x)}dx = \\ln|f(x)| + C$**; **$\\int \\frac{f'(x)}{\\sqrt{f(x)}}dx = 2\\sqrt{f(x)} + C$**. 2) **$\\int \\sin^m x\\cos^n x\\,dx$**: if **$m$ odd**, put $t = \\cos x$; if **$n$ odd**, put $t = \\sin x$; if **both even**, use double angles; if **$m + n$ is a negative even integer**, pull out $\\sec^{2k} x$ and put **$t = \\tan x$**! 3) **$\\int \\frac{dx}{\\sin(x-a)\\sin(x-b)}$**: multiply & divide by **$\\sin(b - a)$**! 4) **$\\sin x \\pm \\cos x$**: rewrite numerator in terms of $\\cos x \\mp \\sin x$ (its derivative!), noting **$(\\sin x \\mp \\cos x)^2 = 1 \\mp \\sin 2x$**!",
        [
          "For **$\\int \\frac{dx}{\\cos(x-a)\\cos(x-b)}$**: multiply & divide by $\\sin(b - a)$ (gives $\\tan$ difference!).",
          "For **$\\int \\frac{dx}{\\sin(x-a)\\cos(x-b)}$**: multiply & divide by **$\\cos(a - b)$** (write numerator as $\\cos[(x-b)-(x-a)]$ = $\\cos(x-b)\\cos(x-a) + \\sin(x-b)\\sin(x-a)$!).",
          "When integrating $\\int \\frac{\\sin x + \\cos x}{\\sqrt{\\sin 2x}}dx$: put $t = \\sin x - \\cos x$, then $\\sin 2x = 1 - t^2$!"
        ],
        {
          formulas: [f("sin x +- cos x Trick", "t = \\sin x \\mp \\cos x \\implies t^2 = 1 \\mp \\sin 2x"), f("Product Angle", "\\frac{\\sin(b-a)}{\\sin(x-a)\\sin(x-b)} = \\cot(x-b) - \\cot(x-a)")],
          trap: "Using $\\sin(a - b)$ instead of **$\\cos(a - b)$** for the mixed product $\\frac{1}{\\sin(x - a)\\cos(x - b)}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Substitution", "High-Yield"]
        }
      ),
      fc(
        "The Twin Algebraic Integrals ($\\frac{x^2 \\pm 1}{x^4 + kx^2 + 1}$)",
        "Integration by Substitution",
        "Write the exact substitution for both $\\int \\frac{x^2 + 1}{x^4 + kx^2 + 1}dx$ and $\\int \\frac{x^2 - 1}{x^4 + kx^2 + 1}dx$, and how to solve $\\int \\sqrt{\\tan x}\\,dx$.",
        "Divide numerator and denominator by **$x^2$**: 1) **$\\frac{x^2 + 1}{x^4 + kx^2 + 1}$** $\\to \\frac{1 + 1/x^2}{(x - 1/x)^2 + (k + 2)}$: put **$t = x - \\frac{1}{x}$**! 2) **$\\frac{x^2 - 1}{x^4 + kx^2 + 1}$** $\\to \\frac{1 - 1/x^2}{(x + 1/x)^2 + (k - 2)}$: put **$t = x + \\frac{1}{x}$**! For $\\int \\frac{dx}{x^4 + 1}$ or $\\int \\frac{x^2}{x^4 + 1}dx$: write $2 = (x^2 + 1) - (x^2 - 1)$ or $2x^2 = (x^2 + 1) + (x^2 - 1)$!",
        [
          "Same trick kills **$\\int \\sqrt{\\tan x}\\,dx$**: put $t^2 = \\tan x \\implies dx = \\frac{2t\\,dt}{1 + t^4} \\implies \\int \\frac{2t^2}{t^4 + 1}dt$, then split into the two twins!",
          "For **$\\int (\\sqrt{\\tan x} + \\sqrt{\\cot x})dx$**: combine as $\\sqrt{2}\\int \\frac{\\sin x + \\cos x}{\\sqrt{\\sin 2x}}dx = \\sqrt{2}\\arcsin(\\sin x - \\cos x) + C$ in 2 lines!",
          "Watch signs: numerator **$+1$** pairs with **$(x - 1/x)^2 + (k + 2)$**; numerator **$-1$** pairs with **$(x + 1/x)^2 + (k - 2)$**!"
        ],
        {
          formulas: [f("Twin (+)", "\\frac{1+1/x^2}{(x-1/x)^2+(k+2)}\\;\\left(t=x-\\frac{1}{x}\\right)"), f("Twin (-)", "\\frac{1-1/x^2}{(x+1/x)^2+(k-2)}\\;\\left(t=x+\\frac{1}{x}\\right)")],
          trap: "Using $k - 2$ with $t = x - 1/x$ — remember $(x - 1/x)^2 = x^2 - 2 + 1/x^2$, so you must **ADD $+2$** (i.e. $k + 2$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Twin Integrals", "High-Yield"]
        }
      ),
      fc(
        "The 6 Golden Quadratic & Square-Root Forms (+ 3 Numerator Forms)",
        "Integration by Substitution",
        "Write all 6 denominator forms ($x^2 \\pm a^2, a^2 - x^2$, with and without $\\sqrt{\\cdot}$) and the 3 numerator square-root forms.",
        "1) $\\int \\frac{dx}{x^2 - a^2} = \\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|$. 2) $\\int \\frac{dx}{a^2 - x^2} = \\frac{1}{2a}\\ln\\left|\\frac{a+x}{a-x}\\right|$. 3) $\\int \\frac{dx}{x^2 + a^2} = \\frac{1}{a}\\arctan\\frac{x}{a}$. 4) $\\int \\frac{dx}{\\sqrt{a^2 - x^2}} = \\arcsin\\frac{x}{a}$. 5) $\\int \\frac{dx}{\\sqrt{x^2 \\pm a^2}} = \\ln|x + \\sqrt{x^2 \\pm a^2}|$. **Numerator**: $\\int \\sqrt{a^2-x^2}\\,dx = \\frac{x}{2}\\sqrt{a^2-x^2} + \\frac{a^2}{2}\\arcsin\\frac{x}{a}$; $\\int \\sqrt{x^2 \\pm a^2}\\,dx = \\frac{x}{2}\\sqrt{x^2 \\pm a^2} \\pm \\frac{a^2}{2}\\ln|x + \\sqrt{x^2 \\pm a^2}|$.",
        [
          "Always complete the square carefully when $x^2$ has a coefficient $a \\ne 1$ — pull **$a$** out (or **$\\sqrt{a}$** out from under a radical!) BEFORE applying the formula!",
          "Watch the sign in #1 vs #2: differentiate $\\ln\\left|\\frac{x-a}{x+a}\\right|$ at $x = 2a$ ($> 0$, matches $x^2 - a^2 > 0$!).",
          "Remember all 3 numerator forms have pattern $\\frac{x}{2}(\\text{same root}) + \\frac{\\text{coeff of }a^2}{2}(\\text{integral of }\\frac{1}{\\text{same root}})$!"
        ],
        {
          formulas: [f("x^2 - a^2 vs a^2 - x^2", "\\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|,\\quad \\frac{1}{2a}\\ln\\left|\\frac{a+x}{a-x}\\right|"), f("Numerator Root", "\\int\\sqrt{x^2\\pm a^2}\\,dx = \\frac{x}{2}\\sqrt{x^2\\pm a^2} \\pm \\frac{a^2}{2}\\ln|x+\\sqrt{x^2\\pm a^2}|")],
          trap: "Writing $\\frac{1}{2a}\\ln\\left|\\frac{x+a}{x-a}\\right|$ for $\\int \\frac{dx}{x^2 - a^2}$ (negative of the true answer!) or forgetting $\\frac{1}{a}$ in $\\frac{1}{a}\\arctan(x/a)$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Standard Forms", "High-Yield"]
        }
      ),
      fc(
        "Linear/Quadratic & Trigonometric Linear Forms",
        "Integration by Substitution",
        "Write the exact decomposition trick for: (1) $\\frac{px+q}{ax^2+bx+c}$, (2) $\\frac{1}{a+b\\cos x}$, (3) $\\frac{1}{a+b\\cos^2 x}$, and (4) $\\frac{a\\sin x+b\\cos x}{c\\sin x+d\\cos x}$.",
        "1) **$\\frac{px+q}{Q}$** (or $\\frac{px+q}{\\sqrt{Q}}$): write **$px + q = A\\cdot Q'(x) + B$**! 2) **$\\frac{1}{a + b\\cos x + c\\sin x}$**: Weierstrass **$t = \\tan(x/2)$**, $\\sin x = \\frac{2t}{1+t^2}$, $\\cos x = \\frac{1-t^2}{1+t^2}$, $dx = \\frac{2dt}{1+t^2}$! 3) **$\\frac{1}{a + b\\cos^2 x + c\\sin^2 x}$**: divide top & bottom by **$\\cos^2 x$**, put **$t = \\tan x$**! 4) **$\\frac{a\\sin x+b\\cos x}{c\\sin x+d\\cos x}$**: write **$\\text{Num} = A(\\text{Den}) + B(\\text{Den}')$**!",
        [
          "If a constant term $e$ sits in the denominator of #4 ($\\frac{a\\sin x+b\\cos x+k}{c\\sin x+d\\cos x+e}$), write $\\text{Num} = A(\\text{Den}) + B(\\text{Den}') + C$ (and use $t = \\tan(x/2)$ for the leftover $C/\\text{Den}$!).",
          "Quick check of **$\\int \\frac{dx}{a^2\\cos^2 x + b^2\\sin^2 x}$** ($a, b > 0$): $= \\frac{1}{ab}\\arctan\\left(\\frac{b\\tan x}{a}\\right) + C$!",
          "For **Weierstrass substitution**, $\\sin x = \\frac{2t}{1+t^2}$ and $\\cos x = \\frac{1-t^2}{1+t^2}$ are exact rational conversions."
        ],
        {
          formulas: [f("Weierstrass", "t=\\tan\\frac{x}{2},\\; \\sin x=\\frac{2t}{1+t^2},\\; \\cos x=\\frac{1-t^2}{1+t^2},\\; dx=\\frac{2dt}{1+t^2}"), f("Linear Split", "\\text{Num} = A(\\text{Den}) + B(\\text{Den}')")],
          trap: "Using $t = \\tan(x/2)$ on $\\frac{1}{a + b\\cos^2 x}$ (produces a messy quartic!) — divide by **$\\cos^2 x$** and use **$t = \\tan x$** instead!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Trig Forms", "High-Yield"]
        }
      ),
      fc(
        "Integration by Parts (ILATE) & Tabular DI Shortcut",
        "Integration by Parts",
        "Write the IBP formula, state the **ILATE** priority order for choosing $u$ (1st function), and describe the Tabular DI shortcut.",
        "**$\\int u\\,dv = uv - \\int v\\,du$** (or $\\int u\\,v\\,dx = u\\int v - \\int(u'\\int v)$). **ILATE** priority for **$u$** (function to differentiate!): **I**nverse trig $>$ **L**ogarithmic $>$ **A**lgebraic $>$ **T**rigonometric $>$ **E**xponential. For $\\int P(x)\\,g(x)\\,dx$ (polynomial $\\times$ easily integrated $e^{ax}, \\sin ax, \\cos ax$), use **Tabular DI**: differentiate $P(x)$ down to $0$, integrate $g(x)$ down, multiply diagonals with alternating **$+, -, +, -$** signs!",
        [
          "Remember **$\\int \\ln x\\,dx = x\\ln x - x + C$** and **$\\int \\arctan x\\,dx = x\\arctan x - \\frac{1}{2}\\ln(1+x^2) + C$** (multiply by $1$ as the second function $v = 1$!).",
          "Classic check: $\\int x^2 e^x\\,dx = (x^2 - 2x + 2)e^x + C$ (takes 3 seconds via Tabular DI!).",
          "ILATE is a heuristic, not a rigid law: in $\\int x^3 e^{x^2}\\,dx$, substitute $t = x^2$ first so you integrate $\\frac{1}{2}\\int t e^t\\,dt$!"
        ],
        {
          formulas: [f("IBP", "\\int u\\,v\\,dx = u\\int v\\,dx - \\int\\left(u'\\int v\\,dx\\right)dx"), f("ln x Integral", "\\int \\ln x\\,dx = x\\ln x - x + C")],
          trap: "Choosing $e^x$ as $u$ and $x^2$ as $v$ (power of $x$ grows instead of dropping!), or forgetting to alternate signs $+, -, +$ in Tabular DI!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["IBP", "Core"]
        }
      ),
      fc(
        "Magic Cancellation Forms: $e^x[f + f']$ & $[f + xf']$",
        "Integration by Parts",
        "Write the 4 instant IBP cancellation formulas involving $e^x$, $e^{ax}$, $x$, and $\\ln x$.",
        "1) **$\\int e^x[f(x) + f'(x)]\\,dx = e^x f(x) + C$**. 2) **$\\int e^{ax}[a f(x) + f'(x)]\\,dx = e^{ax} f(x) + C$**. 3) **$\\int [f(x) + x f'(x)]\\,dx = x f(x) + C$**! 4) **$\\int \\left[f(\\ln x) + f'(\\ln x)\\right]\\,dx = x f(\\ln x) + C$** (just put $t = \\ln x \\implies dx = e^t dt$!).",
        [
          "Classic hidden $e^x[f+f']$ example: $\\int e^x \\frac{x}{(x+1)^2}dx = \\int e^x\\left(\\frac{1}{x+1} - \\frac{1}{(x+1)^2}\\right)dx = **\\frac{e^x}{x + 1} + C**$!",
          "Classic hidden $[f + xf']$ example: $\\int \\left(\\frac{1}{\\ln x} - \\frac{1}{(\\ln x)^2}\\right)dx = **\\frac{x}{\\ln x} + C$** (here $f(t) = 1/t$, $f'(t) = -1/t^2$!)!",
          "Another frequent variant: $\\int [f(x) - f'(x)] e^{-x}\\,dx = -e^{-x} f(x) + C$."
        ],
        {
          formulas: [f("e^x Magic", "\\int e^x[f(x) + f'(x)]\\,dx = e^x f(x) + C"), f("x Magic", "\\int [f(x) + x f'(x)]\\,dx = x f(x) + C"), f("ln x Magic", "\\int [f(\\ln x) + f'(\\ln x)]\\,dx = x f(\\ln x) + C")],
          trap: "Failing to notice $\\int \\left(\\frac{1}{\\ln x} - \\frac{1}{(\\ln x)^2}\\right)dx$ is literally $x f(\\ln x)$ via $t = \\ln x, dx = e^t dt$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Cancellation", "High-Yield"]
        }
      ),
      fc(
        "Exponential-Trig Integrals ($e^{ax}\\sin bx$ & $e^{ax}\\cos bx$)",
        "Integration by Parts",
        "Write the exact closed-form integrals for $\\int e^{ax}\\sin bx\\,dx$ and $\\int e^{ax}\\cos bx\\,dx$ (memorize the sign pattern!).",
        "1) **$\\int e^{ax}\\sin bx\\,dx = \\frac{e^{ax}}{a^2 + b^2}(a\\sin bx - b\\cos bx) + C$**. 2) **$\\int e^{ax}\\cos bx\\,dx = \\frac{e^{ax}}{a^2 + b^2}(a\\cos bx + b\\sin bx) + C$**.",
        [
          "Memory check: always put **$a \\times (\\text{same trig}) + \\frac{1}{b} \\times (\\text{deriv of same trig}) \\cdot b$** — wait: even simpler! **Keep $a\\cdot f + f'$**! For $f = \\sin bx$: $a\\sin bx - b\\cos bx$? NO — derivative of $\\sin bx$ is $+b\\cos bx$, so remember **MINUS** $f'$: **$a\\cdot\\text{trig} - (\\text{trig})'$**! Check $\\cos bx$: $a\\cos bx - (-b\\sin bx) = a\\cos bx + b\\sin bx$! **Exact for BOTH!**",
          "Phase-angle alternate form: $\\frac{e^{ax}}{\\sqrt{a^2 + b^2}}\\sin(bx - \\phi)$ where $\\tan\\phi = \\frac{b}{a}$.",
          "Never forget the denominator is **$a^2 + b^2$** (NOT $\\sqrt{a^2 + b^2}$ unless using the single-trig phase form!)."
        ],
        {
          formulas: [f("e^ax sin bx", "\\frac{e^{ax}}{a^2+b^2}(a\\sin bx - b\\cos bx) + C"), f("e^ax cos bx", "\\frac{e^{ax}}{a^2+b^2}(a\\cos bx + b\\sin bx) + C")],
          trap: "Using $+b\\cos bx$ in $e^{ax}\\sin bx$ or dividing by $\\sqrt{a^2 + b^2}$ instead of **$a^2 + b^2$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["IBP", "High-Yield"]
        }
      ),
      fc(
        "Partial Fractions (All 4 Forms & Heaviside Cover-Up)",
        "Partial Fractions",
        "State the proper-fraction requirement, all 4 partial-fraction templates, and the instant Heaviside Cover-Up trick.",
        "**Mandatory Step 0**: if $\\deg P \\ge \\deg Q$, do **polynomial long division first**! Templates: (1) Distinct linear $(x-a)(x-b)$ $\\to \\frac{A}{x-a} + \\frac{B}{x-b}$; (2) Repeated linear $(x-a)^k \\to \\frac{A_1}{x-a} + \\dots + \\frac{A_k}{(x-a)^k}$; (3) Irreducible quadratic $(ax^2+bx+c) \\to \\frac{Bx + C}{ax^2+bx+c}$. **Heaviside Cover-Up** (for distinct linear factor $(x - r)$): cover $(x - r)$ in the fraction and plug **$x = r$** into everything else to get its coefficient instantly!",
        [
          "Even-power shortcut: in $\\int \\frac{x^2\\,dx}{(x^2 + a^2)(x^2 + b^2)}$, **temporarily put $u = x^2$** (do NOT differentiate!) to split $\\frac{u}{(u+a^2)(u+b^2)}$ via Cover-Up into $\\frac{A}{x^2+a^2} + \\frac{B}{x^2+b^2}$!",
          "For **$\\int \\frac{dx}{x(x^n + 1)}$**: multiply top & bottom by **$x^{n-1}$**, put **$t = x^n$** $\\implies \\frac{1}{n}\\int \\frac{dt}{t(t + 1)} = \\mathbf{\\frac{1}{n}\\ln\\left|\\frac{x^n}{x^n + 1}\\right| + C}$!",
          "Check Cover-Up works for the **highest** power $(x - a)^k$ of a repeated factor too!"
        ],
        {
          formulas: [f("x(x^n + 1) Trick", "\\int \\frac{dx}{x(x^n + 1)} = \\frac{1}{n}\\ln\\left|\\frac{x^n}{x^n + 1}\\right| + C")],
          trap: "Writing $\\frac{A}{x^2 + 1}$ instead of **$\\frac{Ax + B}{x^2 + 1}$** for an irreducible quadratic factor, or forgetting long division when $\\deg P \\ge \\deg Q$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Partial Fractions", "High-Yield"]
        }
      ),
      fc(
        "Reduction Formulas ($\\sin^n, \\cos^n, \\tan^n, \\sec^n$)",
        "Integration by Parts",
        "Write the exact recurrence reduction formulas for $I_n = \\int \\sin^n x\\,dx$, $\\int \\tan^n x\\,dx$, $\\int \\cot^n x\\,dx$, and $\\int \\sec^n x\\,dx$.",
        "1) **$\\int \\sin^n x\\,dx = -\\frac{\\sin^{n-1} x\\cos x}{n} + \\frac{n - 1}{n} I_{n-2}$**. 2) **$\\int \\tan^n x\\,dx = \\frac{\\tan^{n-1} x}{n - 1} - I_{n-2}$**. 3) **$\\int \\cot^n x\\,dx = -\\frac{\\cot^{n-1} x}{n - 1} - I_{n-2}$**. 4) **$\\int \\sec^n x\\,dx = \\frac{\\sec^{n-2} x\\tan x}{n - 1} + \\frac{n - 2}{n - 1} I_{n-2}$**.",
        [
          "For **$\\int \\cos^n x\,dx$**: $+\\frac{\\cos^{n-1} x\\sin x}{n} + \\frac{n-1}{n}I_{n-2}$.",
          "Notice the fast $\\tan^n x$ trick: $I_n + I_{n-2} = \\frac{\\tan^{n-1} x}{n - 1}$ (heavily tested in JEE Main definite/indefinite problems!).",
          "Quick check of $\\int \\sec^3 x\\,dx$: $\\frac{1}{2}\\sec x\\tan x + \\frac{1}{2}\\ln|\\sec x + \\tan x| + C$!"
        ],
        {
          formulas: [f("tan^n Recurrence", "I_n + I_{n-2} = \\frac{\\tan^{n-1} x}{n - 1}"), f("sec^n Recurrence", "I_n = \\frac{\\sec^{n-2} x\\tan x}{n-1} + \\frac{n-2}{n-1}I_{n-2}")],
          trap: "Writing $\\frac{n - 1}{n} I_{n-2}$ instead of **$\\frac{n - 2}{n - 1} I_{n-2}$** in the $\\sec^n x$ reduction formula!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Reduction", "PYQ"]
        }
      ),
      fc(
        "Irrational Integrals ($\\frac{1}{L\\sqrt{Q}}$ & $\\frac{1}{Q_1\\sqrt{Q_2}}$)",
        "Integration by Substitution",
        "List the 4 standard reciprocal substitutions for integrating rational combinations with square roots of linear ($L$) or pure quadratic ($Q$) factors.",
        "1) **$\\frac{1}{L\\sqrt{L'}}$**: put **$L' = t^2$**. 2) **$\\frac{1}{L\\sqrt{Q}}$** (linear outside, quadratic inside): put **$L = \\frac{1}{t}$**! 3) **$\\frac{1}{Q\\sqrt{L}}$** (quadratic outside, linear inside): put **$L = t^2$**! 4) **$\\frac{1}{(ax^2+b)\\sqrt{cx^2+d}}$** (pure $x^2$ both): put **$x = \\frac{1}{t}$** (then $u^2 = c + dt^2$)! ",
        [
          "Example of #2: $\\int \\frac{dx}{(x + 1)\\sqrt{x^2 + 2x + 2}}$: put $x + 1 = \\frac{1}{t} \\implies dx = -\\frac{dt}{t^2}$, collapses immediately to $-\\int \\frac{dt}{\\sqrt{1 + t^2}}$!",
          "Watch **sign of $t$** when pulling $t^2$ out of $\\sqrt{1/t^2}$: strictly write $\\sqrt{t^2} = |t|$ if $x$ can cross the root of $L$!",
          "For $\\int \\frac{dx}{x^{1/2} + x^{1/3}}$: substitute **$x = t^6$** ($6 = \\operatorname{LCM}(2, 3)$!)."
        ],
        {
          formulas: [f("Substitution Map", "\\frac{1}{L\\sqrt{Q}}:\\; L=\\frac{1}{t};\\quad \\frac{1}{(ax^2+b)\\sqrt{cx^2+d}}:\\; x=\\frac{1}{t}")],
          trap: "Putting $Q = t^2$ in $\\frac{1}{L\\sqrt{Q}}$ instead of **$L = \\frac{1}{t}$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Irrational", "High-Yield"]
        }
      ),
      fc(
        "Binomial Differentials & Chebyshev's 3 Integrability Cases",
        "Integration by Substitution",
        "State Chebyshev's 3 exact cases where $\\int x^m (a + bx^n)^p\\,dx$ reduces to an elementary function (plus the classic pull-out trick!).",
        "For $m, n, p \\in \\mathbb{Q}$: 1) **$p \\in \\mathbb{Z}$**: put **$x = t^k$** ($k = \\operatorname{LCM}$ of denominators of $m, n$). 2) **$\\frac{m + 1}{n} \\in \\mathbb{Z}$**: put **$a + bx^n = t^s$** ($s =$ denominator of $p$). 3) **$\\frac{m + 1}{n} + p \\in \\mathbb{Z}$**: put **$ax^{-n} + b = t^s$** ($s =$ denominator of $p$; equivalently pull out $x^n$!).",
        [
          "Shortcut for **$\\int \\frac{dx}{(x^n + 1)^{(n+1)/n}}$** (or $\\int \\frac{dx}{x^2(x^4+1)^{3/4}}$): pull the **HIGHEST power of $x$** out of the parenthesis: $(x^4 + 1)^{3/4} = x^3(1 + x^{-4})^{3/4}$, put **$t = 1 + x^{-4}$** ($dt = -4x^{-5}dx$)! ",
          "Verify $\\int \\frac{dx}{x^2(x^4 + 1)^{3/4}}$: $m=-2, n=4, p=-3/4 \\implies \\frac{m+1}{n} + p = -\\frac{1}{4} - \\frac{3}{4} = -1 \\in \\mathbb{Z}$ (Case 3!). Result: $-\\frac{(x^4+1)^{1/4}}{x} + C$!",
          "Note: if none of the 3 conditions holds (e.g. $\\int e^{x^2}dx, \\int \\frac{\\sin x}{x}dx, \\int \\frac{dx}{\\ln x}$), no elementary antiderivative exists!"
        ],
        {
          formulas: [f("Chebyshev Cases", "p\\in\\mathbb{Z},\\quad \\frac{m+1}{n}\\in\\mathbb{Z},\\quad \\frac{m+1}{n}+p\\in\\mathbb{Z}")],
          trap: "Forgetting to pull out $x^n$ before putting $t = 1 + a x^{-n}$ in **Case 3** (leaves stray powers of $x$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["JEE Adv", "Shortcut"]
        }
      )
    ],
    notes: [
      note(
        "Substitution, Twin Integrals & Standard Forms",
        [
          "Use $|x|$ in $\\ln|x|$; $\\int\\sec x\\,dx = \\ln|\\tan(\\frac{\\pi}{4}+\\frac{x}{2})|$; $\\int\\csc x\\,dx = \\ln|\\tan\\frac{x}{2}|$.",
          "Twin integrals: divide by $x^2$; $\\frac{x^2+1}{x^4+kx^2+1}$ uses **$t = x - 1/x$** ($+k+2$); $\\frac{x^2-1}{x^4+kx^2+1}$ uses **$t = x + 1/x$** ($+k-2$).",
          "$\\frac{1}{x^2-a^2} \\to \\frac{1}{2a}\\ln|\\frac{x-a}{x+a}|$; $\\frac{1}{a^2-x^2} \\to \\frac{1}{2a}\\ln|\\frac{a+x}{a-x}|$; $\\frac{1}{a+b\\cos x}$ uses $t=\\tan(x/2)$; $\\frac{1}{a+b\\cos^2 x}$ divides by $\\cos^2 x$ ($t=\\tan x$)."
        ],
        {
          highYield: true,
          values: [v("sin x + cos x Sub", "t = sin x - cos x (t^2 = 1 - sin 2x)"), v("Mixed sin(x-a)cos(x-b)", "Multiply by cos(a - b)")],
          formulas: [f("Twin (+)", "t=x-\\frac{1}{x}\\to\\frac{dt}{t^2+(k+2)}"), f("Weierstrass", "t=\\tan\\frac{x}{2},\\; dx=\\frac{2dt}{1+t^2}")]
        }
      ),
      note(
        "IBP, Cancellation, Partial Fractions & Irrational",
        [
          "IBP **ILATE**; $e^x[f+f'] \\to e^x f$; $[f+xf'] \\to x f$; $[f(\\ln x)+f'(\\ln x)] \\to x f(\\ln x)$.",
          "$\\int e^{ax}\\sin bx\\,dx = \\frac{e^{ax}}{a^2+b^2}(a\\sin bx - b\\cos bx)$; $\\int e^{ax}\\cos bx\\,dx = \\frac{e^{ax}}{a^2+b^2}(a\\cos bx + b\\sin bx)$.",
          "Partial fractions: long-divide if $\\deg P \\ge \\deg Q$; Heaviside cover-up for linear; **$\\int \\frac{dx}{x(x^n+1)} = \\frac{1}{n}\\ln|\\frac{x^n}{x^n+1}|$**.",
          "Reduction: $\\tan^n x$: $I_n + I_{n-2} = \\frac{\\tan^{n-1}x}{n-1}$. Irrational: $\\frac{1}{L\\sqrt{Q}}$ uses $L=1/t$; Chebyshev Case 3 pulls out $x^n$."
        ],
        {
          highYield: true,
          values: [v("x^n Cancellation", "1/(x(x^n+1)) -> (1/n) ln|x^n/(x^n+1)|"), v("1 / (L sqrt(Q))", "Sub L = 1 / t")],
          formulas: [f("e^x Magic", "\\int e^x[f+f']\\,dx = e^x f + C"), f("e^ax sin bx", "\\frac{e^{ax}}{a^2+b^2}(a\\sin bx - b\\cos bx)")]
        }
      )
    ],
    mindMap: [
      branch("Substitution & Standard Forms", "Trig, twins & quadratic forms", [
        ["Trig & Twins", "x^2+-1 -> t=x-+1/x; tan(x/2) vs tan x", "\\frac{1\\pm 1/x^2}{(x\\mp 1/x)^2+(k\\pm 2)}", true],
        ["6 Quadratic & 3 Root", "1/(x^2-a^2); sqrt(x^2+-a^2)", "\\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|", true]
      ]),
      branch("IBP & Cancellation", "ILATE, e^x[f+f'] & reduction", [
        ["Magic Forms", "e^x[f+f']->e^x f; [f+xf']->xf; e^(ax) sin bx", "\\int e^x[f+f']dx=e^x f", true],
        ["Reduction", "tan^n: I_n + I_(n-2) = tan^(n-1)/(n-1)", "I_n+I_{n-2}=\\frac{\\tan^{n-1}x}{n-1}", true]
      ]),
      branch("Partial Frac & Irrational", "Cover-up, L=1/t & Chebyshev", [
        ["Partial Fractions", "Long div first; 1/(x(x^n+1)) shortcut", "\\frac{1}{n}\\ln\\left|\\frac{x^n}{x^n+1}\\right|", true],
        ["Irrational & Chebyshev", "L=1/t; Case 3 pull x^n out", "\\frac{m+1}{n}+p\\in\\mathbb{Z}", true]
      ])
    ]
  }
];

export default PACK;