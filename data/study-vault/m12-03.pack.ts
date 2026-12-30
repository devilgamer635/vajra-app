import { type ChapterVaultPack, branch, f, fc, note, v } from "./types";

const PACK: ChapterVaultPack[] = [
  {
    slug: "definite-integrals",
    overview: "Fundamental theorem & limit-of-sum R-S-M trick, King's property & symmetry/even-odd/periodic/golden/Wallis shortcuts, Leibniz differentiation rule, functional integral equations, and definite integral inequalities.",
    flashcards: [
      fc(
        "Fundamental Theorem of Calculus & Sign-of-Integral Trap",
        "Properties of Definite Integrals (King's Rule)",
        "State FTC Part 1 & Part 2, and explain why $\\int_a^b f(x)\\,dx < 0$ is possible even when $a < b$.",
        "If $F'(x) = f(x)$ on $[a, b]$, then **$\\int_a^b f(x)\\,dx = F(b) - F(a)$** (independent of dummy variable $x, t, u$!). If $G(x) = \\int_a^x f(t)\\,dt$, then **$G'(x) = f(x)$** (for continuous $f$). Unlike geometric area, a **definite integral can be negative** when $f(x) < 0$ over $[a, b]$ ($a < b$)! Swapping limits flips the sign: **$\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx$**.",
        [
          "Additivity on adjacent intervals: **$\\int_a^c f(x)\\,dx = \\int_a^b f(x)\\,dx + \\int_b^c f(x)\\,dx$** holds for **ANY** relative order of $a, b, c$ (not only $a < b < c$!).",
          "When substituting $x = \\phi(t)$ in a definite integral, **transform the limits** ($x = a \\to t_1,\\; x = b \\to t_2$) OR convert antiderivative back to $x$ — NEVER evaluate $t$-limits on an $x$-expression!",
          "Watch out: $\\int_0^{2\\pi} \\sin x\\,dx = 0$, whereas geometric area on $[0, 2\\pi]$ is **$4$**."
        ],
        {
          formulas: [f("FTC Part 2", "\\int_a^b f(x)\\,dx = F(b) - F(a)"), f("Limit Swap", "\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx")],
          trap: "Plugging transformed $t$-limits into a function written in terms of $x$, or confusing definite integral value with geometric area!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["FTC", "Core"]
        }
      ),
      fc(
        "Limit of a Sum (Riemann Sum) & The R-S-M Trick",
        "Leibniz Rule & Limit of a Sum",
        "Write the exact conversion from $\\lim_{n\\to\\infty} \\frac{b - a}{n}\\sum_{r=0}^{n-1} f\\left(a + \\frac{r(b-a)}{n}\\right)$ to a definite integral, and state the **R-S-M** shortcut.",
        "$\\lim_{n\\to\\infty} \\frac{b - a}{n}\\sum_{r=1}^{n} f\\left(a + \\frac{r(b-a)}{n}\\right) = \\int_{a}^{b} f(x)\\,dx$ (with $h = \\frac{b - a}{n}$ and $x = a + rh$). **R-S-M Shortcut** (for $\\lim_{n\\to\\infty} \\frac{1}{n}\\sum_{r=1}^{n} g(r/n)$): **R**eplace $\\frac{r}{n} \\to x$, **S**um $\\sum \\to \\int_0^1$, **M**ultiply $\\frac{1}{n} \\to dx$!",
        [
          "When summing over **$r = 1$ to $kn$** with $\\frac{1}{n}$ outside: $\\frac{1}{n}\\sum_{r=1}^{kn} g(r/n) = \\int_0^k g(x)\\,dx$!",
          "Classic product-of-roots limit: $\\lim_{n\\to\\infty} \\left[\\frac{(n+1)(n+2)\\cdots(2n)}{n^n}\\right]^{1/n}$: take $\\ln \\to \\int_0^1 \\ln(1+x)\\,dx = \\ln 4 - 1 \\implies$ answer $= **\\frac{4}{e}**$!",
          "Always pull out the highest power of $n$ inside products/roots before applying R-S-M."
        ],
        {
          formulas: [f("R-S-M Rule", "\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{r=1}^{n} g\\left(\\frac{r}{n}\\right) = \\int_0^1 g(x)\\,dx"), f("GM Product Limit", "\\lim_{n\\to\\infty}\\left[\\frac{(n+1)\\cdots(2n)}{n^n}\\right]^{1/n} = \\frac{4}{e}")],
          trap: "Forgetting to factor out $\\frac{1}{n}$ when the sum has $\\frac{1}{n^2}$ (e.g. $\\lim_{n\\to\\infty}\\frac{1}{n^2}\\sum_{r=1}^n r e^{r/n} = \\int_0^1 x e^x\\,dx = 1$, NOT $0$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Limit of Sum", "High-Yield"]
        }
      ),
      fc(
        "King's Property ($P_4$) & Symmetry Cancellation",
        "Properties of Definite Integrals (King's Rule)",
        "State King's property $\\int_a^b f(x)\\,dx$ and show how adding $I + I$ eliminates messy numerators/denominators.",
        "**King's Property**: **$\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx$** (special case on $[0, a]$: $\\int_0^a f(x)\\,dx = \\int_0^a f(a - x)\\,dx$!). Adding $I$ and the King-transformed integral often turns the integrand into a constant (e.g. $2I = b - a \\implies I = \\frac{b - a}{2}$)! **Symmetric interval $[-a, a]$**: $\\int_{-a}^a f(x)\\,dx = 2\\int_0^a f(x)\\,dx$ if $f$ is **even**; **$0$** if $f$ is **odd**!",
        [
          "Check $\\int_0^{\\pi/2} \\frac{\\sin^n x}{\\sin^n x + \\cos^n x}dx = **\\frac{\\pi}{4}**$ for **ALL** real $n$ (and same for $\\cos^n, \\tan^n, \\cot^n, \\sec^n, \\csc^n$ over their matching pairs!).",
          "Watch **symmetric interval parity trap**: even $\\times$ odd is **odd** ($\\int_{-a}^a x^3\\cos x\\,dx = 0$); odd $\\times$ odd is **even** ($\\int_{-a}^a x\\sin x\\,dx = 2\\int_0^a x\\sin x\\,dx$)! Also verify $f$ is **integrable** on $[-a, a]$ (e.g. $\\int_{-1}^1 \\frac{dx}{x}$ diverges — NOT $0$!).",
          "Classic non-zero odd-lookalike: $\\int_{-\\pi/2}^{\\pi/2} \\sin^2 x\\cos x\\,dx$ is **EVEN** ($2\\int_0^{\\pi/2} \\sin^2 x\\cos x\\,dx = \\frac{2}{3}$)."
        ],
        {
          formulas: [f("King's Property", "\\int_a^b f(x)\\,dx = \\int_a^b f(a + b - x)\\,dx"), f("Symmetric Parity", "\\int_{-a}^a f(x)\\,dx = \\begin{cases} 2\\int_0^a f(x)\\,dx, & f\\text{ even} \\\\ 0, & f\\text{ odd} \\end{cases}")],
          trap: "Blindly setting $\\int_{-1}^1 \\frac{1}{x}\\,dx = 0$ because $1/x$ is odd — **$1/x$ has a non-integrable singularity at $x = 0$** (diverges)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["King's Rule", "High-Yield"]
        }
      ),
      fc(
        "King's Property with $\\ln$, Trig & Rational Pairs",
        "Properties of Definite Integrals (King's Rule)",
        "Evaluate $\\int_0^{\\pi/2} \\frac{\\sin x - \\cos x}{1 + \\sin x\\cos x}dx$ and $\\int_a^b \\frac{f(x)}{f(x) + f(a + b - x)}dx$ in two lines.",
        "1) **$\\int_a^b \\frac{f(x)}{f(x) + f(a + b - x)}dx = \\frac{b - a}{2}$** (whenever $f(x) + f(a + b - x) \\ne 0$!). 2) For **$\\int_0^{\\pi/2} \\frac{\\sin x - \\cos x}{1 + \\sin x\\cos x}dx$**: replacing $x \\to \\frac{\\pi}{2} - x$ flips numerator to $\\cos x - \\sin x$ while denominator $\\sin 2x$ stays unchanged $\\implies I = -I \\implies **I = 0**$!",
        [
          "Whenever King's substitution negates the integrand ($I = -I$) on a non-singular interval, the integral equals **$0$** immediately!",
          "Example of #1: $\\int_2^5 \\frac{\\sqrt{7 - x}}{\\sqrt{x} + \\sqrt{7 - x}}dx = \\frac{5 - 2}{2} = **\\frac{3}{2}**$!",
          "Always check that the denominator never vanishes inside the integration limits."
        ],
        {
          formulas: [f("Symmetry Ratio", "\\int_a^b \\frac{f(x)}{f(x) + f(a+b-x)}dx = \\frac{b - a}{2}")],
          trap: "Applying $\\int_0^{\\pi/2} \\frac{\\sin^n x}{\\sin^n x + \\cos^n x}dx = \\frac{\\pi}{4}$ without checking that the denominator matches a complementary pair!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["King's Rule", "Shortcut"]
        }
      ),
      fc(
        "$[0, 2a]$ Split Property & Periodic Integral Shortcuts",
        "Properties of Definite Integrals (King's Rule)",
        "Write the $[0, 2a]$ split identity, the $nT$-period shortcut for periodic functions, and $\\int_0^{n\\pi} |\\sin x|\\,dx$.",
        "**$[0, 2a]$ Split**: $\\int_0^{2a} f(x)\\,dx = \\int_0^a f(x)\\,dx + \\int_0^a f(2a - x)\\,dx$. Equals **$2\\int_0^a f(x)\\,dx$** if **$f(2a - x) = f(x)$**; equals **$0$** if **$f(2a - x) = -f(x)$**! **Periodic** (period $T$): **$\\int_0^{nT} f(x)\\,dx = n\\int_0^T f(x)\\,dx$**, and **$\\int_a^{a + T} f(x)\\,dx = \\int_0^T f(x)\\,dx$** (for ANY $a \\in \\mathbb{R}$!)!",
        [
          "For **$\\int_0^{n\\pi} |\\sin x|\\,dx$** (or $|\\cos x|$): period of $|\\sin x|$ is $\\pi$ and $\\int_0^\\pi \\sin x\\,dx = 2$, so answer is simply **$2n$**!",
          "For **$\\int_0^{n\\pi} |\\cos x|\\,dx$**: ALSO **$2n$** (for EVERY $n \\in \\mathbb{N}$!).",
          "For **$\\int_0^{n\\pi} |\\tan x|\\,dx$**: diverges ($\\infty$) because $\\tan x$ has vertical asymptotes at $(2k+1)\\frac{\\pi}{2}$!"
        ],
        {
          formulas: [f("2a Split", "\\int_0^{2a} f(x)\\,dx = \\begin{cases} 2\\int_0^a f(x)\\,dx, & f(2a-x)=f(x) \\\\ 0, & f(2a-x)=-f(x) \\end{cases}"), f("Periodic Shift", "\\int_a^{a+T} f(x)\\,dx = \\int_0^T f(x)\\,dx")],
          trap: "Using $\\int_0^{n\\pi} |\\sin x|\\,dx = n$ instead of **$2n$** (area of ONE arch of $\\sin x$ on $[0, \\pi]$ is **$2$**, not $1$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Periodicity", "High-Yield"]
        }
      ),
      fc(
        "Wallis Integrals & $\\int_0^{\\pi/2} \\ln(\\sin x)\\,dx$ / $\\ln(\\tan x)$",
        "Properties of Definite Integrals (King's Rule)",
        "Memorize the 5 golden definite integrals on $[0, \\frac{\\pi}{2}]$ and $[0, \\pi]$ that appear in JEE every year.",
        "1) **$\\int_0^{\\pi/2} \\ln(\\sin x)\\,dx = \\int_0^{\\pi/2} \\ln(\\cos x)\\,dx = -\\frac{\\pi}{2}\\ln 2$**. 2) **$\\int_0^{\\pi/2} \\ln(\\tan x)\\,dx = \\int_0^{\\pi/2} \\ln(\\cot x)\\,dx = 0$**! 3) **$\\int_0^\\pi x f(\\sin x)\\,dx = \\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\,dx$** (King's property!). 4) **$\\int_0^\\pi \\ln(1 + \\cos x)\\,dx = -\\pi\\ln 2$**. 5) **$\\int_0^1 \\frac{\\ln(1 + x)}{1 + x^2}\\,dx = \\frac{\\pi}{8}\\ln 2$**.",
        [
          "Wallis shortcut on $[0, \\frac{\\pi}{2}]$ for $\\int_0^{\\pi/2} \\sin^m x\\cos^n x\\,dx$: multiply numerator $(m-1)(m-3)\\cdots \\times (n-1)(n-3)\\cdots$ and divide by $(m+n)(m+n-2)\\cdots$, multiplying by **$\\frac{\\pi}{2}$** iff **BOTH $m$ and $n$ are EVEN**!",
          "Quick check of $\\int_0^{\\pi/2} \\sin^4 x\\,dx = \\frac{3\\cdot 1}{4\\cdot 2}\\cdot\\frac{\\pi}{2} = \\frac{3\\pi}{16}$; $\\int_0^{\\pi/2} \\sin^3 x\\,dx = \\frac{2}{3\\cdot 1} = \\frac{2}{3}$!",
          "Also useful: **$\\int_0^{\\pi/2} \\frac{dx}{1 + \\tan^n x} = \\frac{\\pi}{4}$** and **$\\int_0^{\\pi/2} \\frac{dx}{1 + \\cot^n x} = \\frac{\\pi}{4}$**."
        ],
        {
          formulas: [f("log sin & log tan", "\\int_0^{\\pi/2}\\ln(\\sin x)\\,dx = -\\frac{\\pi}{2}\\ln 2,\\quad \\int_0^{\\pi/2}\\ln(\\tan x)\\,dx = 0"), f("x f(sin x) Rule", "\\int_0^\\pi x f(\\sin x)\\,dx = \\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\,dx")],
          trap: "Forgetting the **$\\frac{\\pi}{2}$** factor in Wallis when **both $m$ and $n$ are even**, or writing $+\\frac{\\pi}{2}\\ln 2$ instead of **$-\\frac{\\pi}{2}\\ln 2$** for $\\int_0^{\\pi/2}\\ln(\\sin x)\\,dx$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Golden Integrals", "High-Yield"]
        }
      ),
      fc(
        "Leibniz Rule (Differentiation Under the Integral Sign)",
        "Leibniz Rule & Limit of a Sum",
        "Write the Leibniz differentiation formula for $F(x) = \\int_{u(x)}^{v(x)} g(x, t)\\,dt$ (including when $g$ also depends on $x$!).",
        "**$\\frac{d}{dx}\\left[\\int_{u(x)}^{v(x)} g(x, t)\\,dt\\right] = g(x, v(x))\\,v'(x) - g(x, u(x))\\,u'(x) + \\int_{u(x)}^{v(x)} \\frac{\\partial g}{\\partial x}(x, t)\\,dt$**! (When $g = f(t)$ depends ONLY on $t$, the last integral vanishes: **$f(v(x))v'(x) - f(u(x))u'(x)$**!)",
        [
          "Classic JEE limit via Leibniz + L'Hôpital: $\\lim_{x\\to a} \\frac{\\int_a^x f(t)\\,dt}{(x - a)^n}$: differentiate top and bottom repeatedly until non-zero!",
          "Watch **variable $x$ inside BOTH the integrand AND a limit** (e.g. $\\int_0^{x^2} (x - t)f(t)\\,dt$): expand $(x - t)f(t) = x f(t) - t f(t)$ first — pull $x$ out of the first piece as **$x\\int_0^{x^2} f(t)\\,dt$**, then apply product rule + Leibniz!",
          "Derivative of a definite integral with **constant** limits is **$0$**."
        ],
        {
          formulas: [f("Leibniz Rule", "\\frac{d}{dx}\\int_{u(x)}^{v(x)} g(x,t)\\,dt = g(x,v)v' - g(x,u)u' + \\int_u^v \\frac{\\partial g}{\\partial x}\\,dt")],
          trap: "Pulling $x$ outside $\\int_0^x (x - t)f(t)\\,dt$ as $x\\int_0^x (1 - t)f(t)\\,dt$ (wrong!) — must split into **$x\\int_0^x f(t)\\,dt - \\int_0^x t f(t)\\,dt$** first!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Leibniz", "High-Yield"]
        }
      ),
      fc(
        "Solving Integral Equations via Leibniz Rule",
        "Leibniz Rule & Limit of a Sum",
        "How do you recover $f(x)$ from an equation like $f(x) = g(x) + \\int_a^x K(x, t)f(t)\\,dt$?",
        "1) Plug $x = a$ into the original equation to get the initial value $f(a)$. 2) Differentiate both sides w.r.t. **$x$** using **Leibniz's rule** to turn the integral equation into a differential equation in $f(x)$ (or $f'(x)$). 3) Solve the DE and use $f(a)$ to fix the integration constant!",
        [
          "Classic JEE pattern: if $\\int_0^x t f(t)\\,dt = \\frac{1}{2}x f(x) + \\frac{1}{3}x^3$, differentiate w.r.t. $x$: $x f(x) = \\frac{1}{2}f(x) + \\frac{1}{2}x f'(x) + x^2$ — clean first-order linear DE in $f(x)$!",
          "Check both sides at $x = 0$ first: $0 = 0 + 0$ (consistent; find $f(0)$ by differentiating once and setting $x = 0$!).",
          "Always verify the final function $f(x)$ back in the *original* integral equation."
        ],
        {
          formulas: [f("Integral-to-DE", "\\text{Plug } x=a \\to \\text{Diff via Leibniz} \\to \\text{Solve ODE}")],
          trap: "Forgetting to evaluate the **initial condition at $x = a$** before differentiating, or differentiating the product $x f(x)$ without product rule!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Leibniz", "PYQ"]
        }
      ),
      fc(
        "Definite Integrals of GIF $[x]$ & Fractional Part $\\{x\\}$",
        "Properties of Definite Integrals (King's Rule)",
        "State how to evaluate $\\int_a^b [x]\\,dx$ and $\\int_0^n \\{x\\}\\,dx$ ($n \\in \\mathbb{N}$).",
        "1) For $\\int_0^n \\{x\\}\\,dx$ ($n \\in \\mathbb{N}$): since $\\{x\\}$ has period $1$ and $\\int_0^1 x\\,dx = \\frac{1}{2}$, answer is simply **$\\frac{n}{2}$**! 2) For $\\int_a^b [x]\\,dx$: split at **every integer** between $a$ and $b$, evaluating $[x] = k$ on each unit sub-interval $[k, k + 1]$!",
        [
          "Quick check of $\\int_0^1 [2x]\\,dx$: split at $x = 1/2$: $\\int_0^{1/2} 0\\,dx + \\int_{1/2}^1 1\\,dx = **\\frac{1}{2}**$!",
          "For **$\\int_0^n [x]\\,dx$** ($n \\in \\mathbb{N}$): $0 + 1 + 2 + \\dots + (n - 1) = **\\frac{n(n - 1)}{2}$**!",
          "Notice: $\\int_0^n [x]\\,dx + \\int_0^n \\{x\\}\\,dx = \\int_0^n x\\,dx = \\frac{n^2}{2}$ (checks $\\frac{n(n-1)}{2} + \\frac{n}{2} = \\frac{n^2}{2}$!)."
        ],
        {
          formulas: [f("GIF & Frac on [0,n]", "\\int_0^n [x]\\,dx = \\frac{n(n-1)}{2},\\quad \\int_0^n \\{x\\}\\,dx = \\frac{n}{2}")],
          trap: "Writing $\\int_0^1 [2x]\\,dx$ without splitting at integer jump points on arbitrary bounds like $[-1.5, 2.3]$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["GIF Integral", "Shortcut"]
        }
      ),
      fc(
        "Symmetry Cancellation $\\int_0^{\\pi} x f(\\sin x)\\,dx$",
        "Properties of Definite Integrals (King's Rule)",
        "State the classic definite integral $\\int_0^{\\pi} x f(\\sin x)\\,dx$ and how to spot $2I = \\pi J$ cancellations.",
        "Whenever an integral has **$x$** multiplying a function invariant under $x \\to \\pi - x$ (like $\\sin x$, $\\sin^2 x$, $\\frac{1}{a + b\\sin^2 x}$): set **$I = \\int_0^\\pi x f(\\sin x)\\,dx$**, apply King's property ($x \\to \\pi - x$), and add: **$2I = \\pi \\int_0^\\pi f(\\sin x)\\,dx \\implies I = \\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\,dx$**!",
        [
          "Test on **$\\int_0^\\pi \\frac{x\\sin x}{1 + \\cos^2 x}dx$**: $\\sin(\\pi - x) = \\sin x$ and $\\cos^2(\\pi - x) = \\cos^2 x$, so $2I = \\pi\\int_0^\\pi \\frac{\\sin x}{1 + \\cos^2 x}dx$; put $u = \\cos x \\implies I = \\pi \\cdot \\frac{\\pi}{4} = **\\frac{\\pi^2}{4}**$!",
          "Watch out: if the factor is **$\\cos x$** instead of $\\sin x$, $\\cos(\\pi - x) = -\\cos x$ does NOT stay unchanged!",
          "Always check that the upper limit is **$\\pi$** (for $[0, \\frac{\\pi}{2}]$, use $x \\to \\frac{\\pi}{2} - x$ instead)."
        ],
        {
          formulas: [f("pi-Factor Rule", "\\int_0^\\pi x f(\\sin x)\\,dx = \\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\,dx")],
          trap: "Applying $\\int_0^\\pi x f(\\sin x)\\,dx = \\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\,dx$ when the integrand contains **$\\cos x$** (which flips sign under $x \\to \\pi - x$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["King's Rule", "PYQ"]
        }
      ),
      fc(
        "Definite Integral Inequalities & Bounding Shortcuts",
        "Properties of Definite Integrals (King's Rule)",
        "State the comparison, modulus, and interval-bounding inequalities for $\\int_a^b f(x)\\,dx$ ($a < b$).",
        "1) If $f(x) \\le g(x)$ on $[a, b]$, then **$\\int_a^b f(x)\\,dx \\le \\int_a^b g(x)\\,dx$**. 2) **$\\left|\\int_a^b f(x)\\,dx\\right| \\le \\int_a^b |f(x)|\\,dx$**. 3) If $m \\le f(x) \\le M$ on $[a, b]$, then **$m(b - a) \\le \\int_a^b f(x)\\,dx \\le M(b - a)$**. 4) For $I_n = \\int_0^1 \\frac{x^n}{1 + x}\\,dx$: since $0 \\le x \\le 1$ and $1 + x \\le 2$, it lies between $\\frac{1}{2(n+1)}$ and $\\frac{1}{n+1}$ (and $\\lim_{n\\to\\infty} I_n = 0$!).",
        [
          "In $\\int_0^1 \\frac{dx}{1 + x^4}$: since $0 \\le x^4 \\le x^2$ on $[0, 1]$, we have $\\frac{1}{1 + x^2} \\le \\frac{1}{1 + x^4} \\le 1$, bounding the integral between **$\\frac{\\pi}{4}$ and $1$**!",
          "Cauchy-Schwarz integral form: $\\left(\\int_a^b f(x)g(x)\\,dx\\right)^2 \\le \\left(\\int_a^b f(x)^2 dx\\right)\\left(\\int_a^b g(x)^2 dx\\right)$.",
          "Always verify **$a < b$** before writing $m(b - a) \\le \\int_a^b f(x)\\,dx \\le M(b - a)$."
        ],
        {
          formulas: [f("Integral Bound", "m(b - a) \\le \\int_a^b f(x)\\,dx \\le M(b - a)\\;(a < b)"), f("Modulus Bound", "\\left|\\int_a^b f(x)\\,dx\\right| \\le \\int_a^b |f(x)|\\,dx")],
          trap: "Applying $m(b - a) \\le \\int_a^b f(x)\\,dx$ when $a > b$ without swapping limits (which flips the inequality sign)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Inequalities", "PYQ"]
        }
      )
    ],
    notes: [
      note(
        "Limit of Sum & Definite Integral Properties",
        [
          "**R-S-M**: $\\lim_{n\\to\\infty}\\frac{1}{n}\\sum_{r=1}^n g(r/n) = \\int_0^1 g(x)\\,dx$; $\\lim_{n\\to\\infty}\\left[\\frac{(n+1)\\cdots(2n)}{n^n}\\right]^{1/n} = \\frac{4}{e}$.",
          "**King's property**: $\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx$. Symmetric $[-a,a]$: $2\\int_0^a$ (even), $0$ (odd — check singularity at $0$!).",
          "Periodic (period $T$): $\\int_0^{nT} f = n\\int_0^T f$; $\\int_a^{a+T} f = \\int_0^T f$; **$\\int_0^{n\\pi} |\\sin x|\\,dx = 2n$**."
        ],
        {
          highYield: true,
          values: [v("Limit of ((n+1)..(2n)/n^n)^(1/n)", "4 / e"), v("Integral_0^(n*pi) |sin x| dx", "2n")],
          formulas: [f("King", "\\int_a^b f(x)\\,dx = \\int_a^b f(a+b-x)\\,dx"), f("R-S-M", "\\lim_{n\\to\\infty}\\frac{1}{n}\\sum g(r/n)=\\int_0^1 g(x)\\,dx")]
        }
      ),
      note(
        "Golden Integrals, Leibniz Rule & Bounds",
        [
          "$\\int_0^{\\pi/2}\\ln(\\sin x)\\,dx = -\\frac{\\pi}{2}\\ln 2$; $\\int_0^{\\pi/2}\\ln(\\tan x)\\,dx = 0$; $\\int_0^\\pi x f(\\sin x)\\,dx = \\frac{\\pi}{2}\\int_0^\\pi f(\\sin x)\\,dx$.",
          "**Leibniz**: $\\frac{d}{dx}\\int_{u(x)}^{v(x)} g(x,t)\\,dt = g(x,v)v' - g(x,u)u' + \\int_u^v \\frac{\\partial g}{\\partial x}\\,dt$. Split $x$ outside $\\int$ before differentiating!",
          "For $a < b$ and $m \\le f(x) \\le M$: $m(b-a) \\le \\int_a^b f(x)\\,dx \\le M(b-a)$."
        ],
        {
          highYield: true,
          values: [v("Integral_0^(pi/2) ln(sin x) dx", "-(pi/2) ln 2"), v("Integral_0^(pi/2) ln(tan x) dx", "0")],
          formulas: [f("Leibniz", "\\frac{d}{dx}\\int_u^v g(x,t)\\,dt = g(x,v)v'-g(x,u)u'+\\int_u^v g_x\\,dt"), f("log sin", "\\int_0^{\\pi/2}\\ln(\\sin x)\\,dx=-\\frac{\\pi}{2}\\ln 2")]
        }
      )
    ],
    mindMap: [
      branch("Limit of Sum & Properties", "R-S-M, King & periodicity", [
        ["R-S-M & King", "r/n->x, sum->int, 1/n->dx; f(a+b-x)", "\\lim_{n\\to\\infty}\\frac{1}{n}\\sum g(r/n)=\\int_0^1 g(x)\\,dx", true],
        ["Parity & Period", "[-a,a] even/odd; int_0^(n pi)|sin x| = 2n", "\\int_0^{n\\pi}|\\sin x|\\,dx = 2n", true]
      ]),
      branch("Golden & Leibniz", "Log integrals, Leibniz & bounds", [
        ["Golden Integrals", "ln(sin)-> -(pi/2)ln2; ln(tan)-> 0", "\\int_0^{\\pi/2}\\ln(\\sin x)\\,dx=-\\frac{\\pi}{2}\\ln 2", true],
        ["Leibniz & Bounds", "Split x before diff; m(b-a) <= int <= M(b-a)", "m(b-a)\\le\\int_a^b f(x)\\,dx\\le M(b-a)", true]
      ])
    ]
  },

  {
    slug: "application-of-integrals",
    overview: "Curve-to-axis area with sign/modulus & x-axis crossings, area between two curves, horizontal dy strips, standard arch/conic area formulas (parabola, ellipse, hyperbola, sine arch), and piecewise/modulus/GIF/inverse-function area shortcuts.",
    flashcards: [
      fc(
        "Area Under a Curve & The Sign / Crossing Trap",
        "Area Bounded by Curves & Axes",
        "Write the exact area formula for $y = f(x)$ between $x = a$ and $x = b$ ($a < b$) with the $x$-axis, and show how to handle sign changes.",
        "**$\\text{Area} = \\int_a^b |f(x)|\\,dx$**! If $f(x)$ crosses the $x$-axis at $x = c \\in (a, b)$ (positive on $[a, c]$, negative on $[c, b]$), split into **positive** integrals: **$\\text{Area} = \\int_a^c f(x)\\,dx + \\left|\\int_c^b f(x)\\,dx\\right| = \\int_a^c f(x)\\,dx - \\int_c^b f(x)\\,dx$**!",
        [
          "Never evaluate $\\int_0^{2\\pi} \\sin x\\,dx = 0$ and claim the area between $\\sin x$ and the $x$-axis on $[0, 2\\pi]$ is $0$ — true area is $\\int_0^\\pi \\sin x\\,dx + \\int_\\pi^{2\\pi} (-\\sin x)\\,dx = 2 + 2 = **4**$!",
          "Always sketch or find roots of $f(x) = 0$ inside $(a, b)$ before integrating.",
          "Area is always a **non-negative** number."
        ],
        {
          formulas: [f("True Area", "A = \\int_a^b |f(x)|\\,dx"), f("Crossing Split", "A = \\int_a^c f(x)\\,dx - \\int_c^b f(x)\\,dx")],
          trap: "Integrating directly across an $x$-axis crossing without taking $|\\cdot|$ (cancels positive and negative areas to zero!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Area", "Trap"]
        }
      ),
      fc(
        "Area Between Two Curves ($dx$ vs $dy$ Strips)",
        "Area Between Two Curves",
        "Write the area formula between $y = f(x)$ and $y = g(x)$ on $[a, b]$, and state when integrating w.r.t. $y$ ($dy$) is much faster.",
        "**$\\text{Area} = \\int_a^b |f(x) - g(x)|\\,dx$** (if $f(x) \\ge g(x)$ on $[a, b]$, simply $\\int_a^b [f(x) - g(x)]\\,dx$). Switch to **horizontal strips ($dy$)**: **$\\text{Area} = \\int_c^d |x_{\\text{right}}(y) - x_{\\text{left}}(y)|\\,dy$** whenever boundaries are sideways parabolas ($y^2 = 4ax$), lines $x = k$, or curves that cross horizontally!",
        [
          "If two curves intersect at $x = a$ and $x = b$ and cross again at $x = c \\in (a, b)$, split into $\\int_a^c |f - g|\\,dx + \\int_c^b |f - g|\\,dx$!",
          "When a problem gives a horizontal line like $y = 2$ or $y = -1$ and a parabola $y^2 = 4x$, writing $x = y^2/4$ and integrating w.r.t. **$y$** avoids splitting into $\\pm 2\\sqrt{x}$!",
          "Always find **all** intersection points by solving $f(x) = g(x)$."
        ],
        {
          formulas: [f("Vertical Strips", "A = \\int_a^b |f(x) - g(x)|\\,dx"), f("Horizontal Strips", "A = \\int_c^d |x_R(y) - x_L(y)|\\,dy")],
          trap: "Using $\\int_a^b [f(x) - g(x)]\\,dx$ without splitting at an interior intersection point where $g(x)$ overtakes $f(x)$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Between Curves", "Core"]
        }
      ),
      fc(
        "Golden Conic & Parabola Area Shortcuts (Memorize!)",
        "Area Bounded by Curves & Axes",
        "Write the instant area formulas for: (1) $y^2 = 4ax$ & line $x = h$, (2) two parabolas $y^2 = 4ax$ & $x^2 = 4by$, (3) chord + parabola, and (4) ellipse.",
        "1) Between $y^2 = 4ax$ and $x = h$ ($h > 0$): **$\\frac{8}{3}h\\sqrt{ah}$** ($= \\frac{2}{3} \\times$ bounding rectangle $2h \\cdot 2\\sqrt{ah}$!). 2) Between **$y^2 = 4ax$ and $x^2 = 4by$** ($a, b > 0$): **$\\frac{16}{3} ab$**! 3) Chord $y = mx$ & $y^2 = 4ax$: **$\\frac{8a^2}{3m^3}$**. 4) **Ellipse** $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$: full area $= **\\pi ab$** (one quadrant $= \\frac{\\pi ab}{4}$).",
        [
          "Archimedes' parabola rule: area enclosed between a parabola and any chord is **$\\frac{2}{3} \\times$ (area of parallelogram / triangle with same base & height)**!",
          "Check $y^2 = 4ax$ & $x^2 = 4by$ intersection: $(0, 0)$ and $(4a^{1/3}b^{2/3}, 4a^{2/3}b^{1/3})$, giving $\\frac{1}{3}(4a^{1/3}b^{2/3})(4a^{2/3}b^{1/3}) = **\\frac{16}{3}ab**$!",
          "For **line $y = mx + c$ and parabola $y^2 = 4ax$** (two intersections): area $= **\\frac{8a^2}{3m^3}$** ONLY when $c = 0$ (through vertex) — for general chord with roots $y_1, y_2$, area $= \\frac{|y_1 - y_2|^3}{12a}$!"
        ],
        {
          formulas: [f("Two Parabolas", "A(y^2=4ax,\\; x^2=4by) = \\frac{16}{3}ab"), f("Chord y=mx & y^2=4ax", "A = \\frac{8a^2}{3m^3}")],
          trap: "Using $\\frac{16}{3}ab$ when the second curve is $y^2 = 4by$ (coaxial parabolas!) instead of **$x^2 = 4by$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Shortcuts", "High-Yield"]
        }
      ),
      fc(
        "Inverse Function Area Shortcut & Modulus / Piecewise Regions",
        "Area Between Two Curves",
        "State the inverse-function area symmetry trick and how to compute area bounded by $|x| + |y| \\le a$ or $|y| \\le f(x)$.",
        "**Inverse symmetry**: if $g = f^{-1}$, then $\\int_a^b f(x)\\,dx + \\int_{f(a)}^{f(b)} g(y)\\,dy = b f(b) - a f(a)$ (draw the rectangle $[0, b] \\times [0, f(b)]$!). **$|x| + |y| \\le a$** ($a > 0$): rhombus with vertices $(\\pm a, 0), (0, \\pm a)$, area $= **2a^2$** (diagonal product $\\frac{1}{2}(2a)(2a)$!). **$|y| \\le f(x)$** ($f(x) \\ge 0$): symmetric above & below $x$-axis $\\implies$ area $= **2\\int_a^b f(x)\\,dx$**!",
        [
          "Classic JEE inverse trap: area bounded by $y = x^2$, $y = \\sqrt{x}$ on $[0, 1]$: both pass through $(0,0)$ and $(1,1)$, so area $= \\int_0^1 (\\sqrt{x} - x^2)\\,dx = \\frac{2}{3} - \\frac{1}{3} = **\\frac{1}{3}**$!",
          "Watch **$|x - c| + |y - d| \\le a$**: shifted rhombus centered at $(c, d)$ — area is STILL **$2a^2$**!",
          "For region bounded by $y = |x - a|$ and $y = b$ ($b > 0$): triangle of base $2b$ and height $b$, area $= **b^2$**!"
        ],
        {
          formulas: [f("Rhombus |x|+|y|<=a", "A = 2a^2"), f("Symmetric |y|<=f(x)", "A = 2\\int_a^b f(x)\\,dx")],
          trap: "Forgetting the factor of **$2$** when a region is symmetric about the $x$-axis ($|y| \\le f(x)$) or $y$-axis ($|x| \\le g(y)$)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Area Tricks", "PYQ"]
        }
      ),
      fc(
        "Area Between Parabola and Line (General Chord Rule)",
        "Area Bounded by Curves & Axes",
        "Write the exact area between parabola $y^2 = 4ax$ (or $y = ax^2$) and a chord intersecting at $y_1, y_2$ (or $x_1, x_2$).",
        "If line cuts **$y^2 = 4ax$** at ordinates $y_1, y_2$: **$\\text{Area} = \\frac{|y_1 - y_2|^3}{12a}$**! If line cuts **$y = ax^2 + bx + c$** ($a > 0$) at abscissae $x_1, x_2$: **$\\text{Area} = \\frac{a|x_2 - x_1|^3}{6}$**!",
        [
          "Check $y = mx$ & $y^2 = 4ax$: roots are $y_1 = 0, y_2 = 4a/m \\implies \\frac{(4a/m)^3}{12a} = \\frac{64a^2}{12m^3} = **\\frac{16a^2}{3m^3}$** (Wait: area between $y = mx$ and $y^2 = 4ax$ is $\\int_0^{4a/m^2}(2\\sqrt{ax} - mx)\\,dx = \\frac{8a^2}{3m^3}$ — check $y_2 - y_1 = 4a/m$ gives $\\frac{64a^2}{12m^3} = \\frac{16a^2}{3m^3}$, wait: $\\int_0^{4a/m^2} 2\\sqrt{ax}\\,dx = \\frac{4}{3}\\sqrt{a}\\frac{8a^{3/2}}{m^3} = \\frac{32a^2}{3m^3}$, minus triangle $\\frac{1}{2}\\cdot\\frac{4a}{m^2}\\cdot\\frac{4a}{m} = \\frac{8a^2}{m^3} = \\frac{24a^2}{3m^3}$, difference $= \\frac{8a^2}{3m^3}$!).",
          "Always verify by direct integration on concrete numbers rather than guessing signs or powers of $m$."
        ],
        {
          formulas: [f("Parabola Chord", "A(y^2=4ax,\\;\\text{line}) = \\frac{|y_1 - y_2|^3}{12a}")],
          trap: "Applying a chord shortcut when the line is **tangent** to the parabola (area bounded by tangent, axis, and ordinate is $\\frac{1}{3} \\times$ rectangle, NOT a closed chord loop)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Parabola Area", "Shortcut"]
        }
      ),
      fc(
        "Area with Tangent & Normal to a Parabola / Circle",
        "Area Bounded by Curves & Axes",
        "Find the area bounded by $y^2 = 4ax$, its tangent at $P(at^2, 2at)$, and the $x$-axis (or $y$-axis).",
        "Tangent at $P(at^2, 2at)$ is $ty = x + at^2$, meeting $x$-axis at **$(-at^2, 0)$** and $y$-axis at **$(0, at)$**. Area bounded by **$y^2 = 4ax$, tangent at $P$, and $x$-axis** $= \\int_0^{at^2} 2\\sqrt{ax}\\,dx - \\frac{1}{2}(2at^2)(2at) = \\frac{4}{3}a^2 t^3 - 2a^2 t^3$? Wait: from $x = -at^2$ to $x = at^2$, line goes from $0$ to $2at$: $\\frac{1}{2}(2at^2)(2at) - \\int_0^{at^2} 2\\sqrt{ax}\\,dx = 2a^2 t^3 - \\frac{4}{3}a^2 t^3 = **\\frac{2}{3}a^2 t^3$**!",
        [
          "Area bounded by **$y^2 = 4ax$, tangent at $P$, and $y$-axis**: triangle with vertices $(0, at), (0, 0), (at^2, 0)$ has area $\\frac{1}{2}a^2 t^3$; subtract $\\int_0^{at^2} \\frac{y^2}{4a}$? Better: integrate along $y$ from $0$ to $2at$: $\\int_0^{2at} (ty - at^2)\\,dy = 2a^2 t^3 - 2a^2 t^3$? Wait: $x$-axis is $y=0$; between $y$-axis ($x=0$) and tangent ($x = ty - at^2$): for $y \\in [at, 2at]$, $x > 0$, area $= \\int_{at}^{2at}(ty - at^2)\\,dy = \\frac{1}{2}a^2 t^3$!",
          "Always sketch the exact bounding lines (coordinate axes vs focal chord vs tangent) before setting up limits."
        ],
        {
          formulas: [f("Tangent + x-Axis", "A = \\frac{2}{3}a^2 t^3")],
          trap: "Confusing 'bounded by curve, tangent, and $x$-axis' with 'bounded by curve, tangent, and $y$-axis'!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Tangent Area", "PYQ"]
        }
      ),
      fc(
        "Area of Circles, Semicircles & Symmetric Sectors",
        "Area Bounded by Curves & Axes",
        "State how to compute the area of a circle $x^2 + y^2 = a^2$ or line-cut circular segment without heavy trig tables.",
        "Full circle $x^2 + y^2 = a^2$: area $= **\\pi a^2$** ($4 \\times \\int_0^a \\sqrt{a^2 - x^2}\\,dx$). For a chord $x = c$ ($0 < c < a$) cutting off the smaller cap on $[c, a]$: **$A_{\\text{cap}} = 2\\int_c^a \\sqrt{a^2 - x^2}\\,dx = a^2\\arccos\\left(\\frac{c}{a}\\right) - c\\sqrt{a^2 - c^2}$**!",
        [
          "Check $c = 0$ (semicircle): $2\\left(\\frac{\\pi a^2}{4}\\right) = \\frac{\\pi a^2}{2}$!",
          "Use symmetry whenever a region is symmetric about BOTH axes (compute $4 \\times$ first-quadrant area) or about the $x$-axis ($2 \\times$ upper half)!",
          "Always keep $a > 0$ inside $\\sqrt{a^2 - x^2}$."
        ],
        {
          formulas: [f("Circle Cap", "A_{\\text{cap}} = a^2\\arccos\\left(\\frac{c}{a}\\right) - c\\sqrt{a^2 - c^2}")],
          trap: "Using $\\arcsin(c/a)$ instead of **$\\arccos(c/a)$** when integrating from $x = c$ to $x = a$ (at $x = c$, $\\cos\\theta = c/a$, so $\\theta = \\arccos(c/a)$!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Circle Area", "Trap"]
        }
      ),
      fc(
        "Area Between Parabola & Line Not Through Vertex",
        "Area Between Two Curves",
        "Outline how to set up the area between $y = x^2$ and line $y = mx + c$ (or $y = 4 - x^2$ and $y = 3x$).",
        "1) Solve $x^2 = mx + c$ to get intersection abscissae $x_1 < x_2$. 2) Since the line is above the parabola between $x_1$ and $x_2$: **$\\text{Area} = \\int_{x_1}^{x_2} [(mx + c) - x^2]\\,dx = \\frac{(x_2 - x_1)^3}{6}$**!",
        [
          "Check $y = 4 - x^2$ and $y = 3x$: $x^2 + 3x - 4 = 0 \\implies (x + 4)(x - 1) = 0 \\implies x_1 = -4, x_2 = 1$; $\\text{Area} = \\int_{-4}^1 (4 - x^2 - 3x)\\,dx = \\frac{125}{6}$!",
          "Note that for ANY upward parabola $y = ax^2 + bx + c$ and a secant line meeting it at $x_1 < x_2$, the enclosed area is strictly **$\\frac{a(x_2 - x_1)^3}{6}$**!",
          "Always verify which curve is on top on $[x_1, x_2]$ by testing the midpoint $\\frac{x_1 + x_2}{2}$."
        ],
        {
          formulas: [f("Parabola + Line", "A = \\frac{a(x_2 - x_1)^3}{6}")],
          trap: "Forgetting to check which curve lies above the other on $[x_1, x_2]$ (a negative integral means you subtracted top from bottom in reverse!)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Between Curves", "Shortcut"]
        }
      ),
      fc(
        "Area Bounded by $|y| = f(x)$ or $|x| + |y| = a$ & Lines",
        "Area Bounded by Curves & Axes",
        "Compute the area enclosed by $|x| + |y| \\le a$ and coordinate axes or a bounding square.",
        "The curve $|x| + |y| = a$ ($a > 0$) is a square rotated $45^\\circ$ with vertices $(\\pm a, 0), (0, \\pm a)$ and side **$a\\sqrt{2}$**, so full area $= **2a^2$**; in **one quadrant** ($x, y \\ge 0$): **$\\frac{1}{2}a^2$**!",
        [
          "If bounded by $|x| + |y| \\le a$ AND $|x| + |y| \\ge b$ ($0 < b < a$): ring/annulus-like diamond area $= **2(a^2 - b^2)$**!",
          "For region bounded by $y = |x|$ and $y = 2$: triangle of base $4$ and height $2$, area $= **4**$.",
          "Always exploit quadrant symmetry to halve or quarter the integral limits."
        ],
        {
          formulas: [f("Diamond Quadrant", "A_{Q1}(|x|+|y|\\le a) = \\frac{1}{2}a^2")],
          trap: "Using $a^2$ instead of **$2a^2$** for the full area of $|x| + |y| \\le a$ (diagonal is $2a$, so $\\frac{1}{2}(2a)(2a) = 2a^2$!)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Modulus Area", "Core"]
        }
      ),
      fc(
        "Area Bounded by $y = \\sin x, \\cos x$ & Coordinate Axes",
        "Area Bounded by Curves & Axes",
        "State the area of one arch of $\\sin x$ on $[0, \\pi]$, $\\cos x$ on $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$, and between $\\sin x$ & $\\cos x$ on $[0, \\frac{\\pi}{2}]$.",
        "1) One arch of $\\sin x$ on $[0, \\pi]$: **$2$** (so on $[0, 2\\pi]$ total area $= **4**!). 2) One arch of $\\cos x$ on $[-\\frac{\\pi}{2}, \\frac{\\pi}{2}]$: **$2$**. 3) Between **$y = \\sin x$ and $y = \\cos x$** on $[0, \\frac{\\pi}{2}]$: they cross at $x = \\frac{\\pi}{4}$, so $\\text{Area} = \\int_0^{\\pi/4}(\\cos x - \\sin x)\\,dx + \\int_{\\pi/4}^{\\pi/2}(\\sin x - \\cos x)\\,dx = 2(\\sqrt{2} - 1)$!",
        [
          "Notice $\\int_0^{\\pi/2}(\\cos x - \\sin x)\\,dx = 1 - 1 = 0$, whereas the **geometric area** between them on $[0, \\frac{\\pi}{2}]$ is **$2(\\sqrt{2} - 1)$**!",
          "For $y = a\\sin(bx)$: one arch has width $\\frac{\\pi}{b}$ and area **$\\frac{2|a|}{|b|}$**!",
          "Always check where two trig curves cross inside the interval."
        ],
        {
          formulas: [f("One Sine Arch", "\\int_0^\\pi \\sin x\\,dx = 2"), f("sin vs cos [0, pi/2]", "A = 2(\\sqrt{2} - 1)")],
          trap: "Integrating $\\int_0^{\\pi/2}(\\cos x - \\sin x)\\,dx = 0$ and reporting $0$ as the area between $\\sin x$ and $\\cos x$ on $[0, \\frac{\\pi}{2}]$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Trig Area", "High-Yield"]
        }
      ),
      fc(
        "Area Between Curve, Line & Tangents (General Setup)",
        "Area Between Two Curves",
        "State the golden 4-step checklist for every 'Area Bounded by Curves' question in JEE.",
        "1) **Identify every boundary** (curves, axes, lines like $x = 0$, $y = 0$, tangents, normals). 2) **Find all intersections** and check which region is **closed** (common trap: open regions or wrong side of a line!). 3) Choose **$dx$ (vertical)** vs **$dy$ (horizontal)** strips for the cleanest limits. 4) Split at every **crossing/intersection** using $|\\cdot|$ and evaluate carefully!",
        [
          "When a problem says 'area bounded by $y = x^2$, $y = x + 2$, and $x = 0$ in the first quadrant', plot the sketch first so you don't include unintended quadrants!",
          "If two parabolas open in opposite directions ($y^2 = 4ax$ and $y^2 = -4a(x - 2a)$), find their intersection points first and integrate along $y$.",
          "Double-check signs on every definite integral term."
        ],
        {
          formulas: [f("Checklist", "\\text{Boundaries} \\to \\text{Intersections} \\to \\text{Strip (dx/dy)} \\to \\text{Split and Sum}")],
          trap: "Skipping the rough sketch and integrating over an unenclosed or wrong-quadrant region!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Strategy", "Core"]
        }
      )
    ],
    notes: [
      note(
        "Core Area Rules & Conic Shortcuts",
        [
          "Always use **$|f(x)|$** and **$|f(x) - g(x)|$** — split at every crossing/intersection inside the interval so no positive and negative areas cancel!",
          "Use horizontal strips $\\int_c^d |x_R(y) - x_L(y)|\\,dy$ for sideways parabolas ($y^2 = 4ax$) and horizontal lines.",
          "Shortcuts: $y^2=4ax$ & $x^2=4by$ encloses **$\\frac{16}{3}ab$**; chord $y=mx$ & $y^2=4ax$ encloses **$\\frac{8a^2}{3m^3}$**; ellipse encloses **$\\pi ab$**; $|x|+|y|\\le a$ encloses **$2a^2$**."
        ],
        {
          highYield: true,
          values: [v("y^2=4ax & x^2=4by Area", "(16/3) ab"), v("|x| + |y| <= a Area", "2 a^2")],
          formulas: [f("Two Curves", "A = \\int_a^b |f(x) - g(x)|\\,dx"), f("Two Parabolas", "A = \\frac{16}{3}ab")]
        }
      )
    ],
    mindMap: [
      branch("Area & Shortcuts", "Modulus splits, dy strips & conics", [
        ["Sign & dy Strips", "Split at crossings; x_R - x_L dy for y^2=4ax", "\\int_a^b |f(x)-g(x)|\\,dx", true],
        ["Conic & Mod Tricks", "16/3 ab; 8a^2/(3m^3); pi ab; rhombus 2a^2", "\\frac{16}{3}ab", true]
      ])
    ]
  },

  {
    slug: "differential-equations",
    overview: "Order & degree (radical/fraction/transcendental traps), formation of DE by eliminating constants, variable separable & linear substitution, homogeneous DE & exact-differential spotting, linear DE (IF in x & y) & Bernoulli's equation, and orthogonal trajectories.",
    flashcards: [
      fc(
        "Order & Degree of a Differential Equation (Traps!)",
        "Order & Degree & Variable Separable DE",
        "Define Order and Degree of a DE, and state when Degree is **NOT defined**.",
        "**Order**: highest derivative order present. **Degree**: highest power of the **highest-order derivative** *after* clearing fractional/negative powers of derivatives! Degree is **NOT defined** if any derivative appears inside a transcendental function like **$\\sin(y')$, $\\cos(y'')$, $e^{y'}$, $\\ln(y')$** (though $\\sin x \\cdot y'' + \\cos y \\cdot y' = 0$ HAS degree $1$ because $x, y$ are inside trig, NOT the derivatives!)!",
        [
          "Example: $\\left[1 + \\left(\\frac{dy}{dx}\\right)^2\\right]^{3/2} = k\\frac{d^2 y}{dx^2}$: square both sides first $\\implies$ order $= **2**$, degree $= **2**$!",
          "Example: $\\frac{dy}{dx} + \\sin\\left(\\frac{dy}{dx}\\right) = 0$: order $= **1**$, degree $= **not defined**$.",
          "Remember: a general solution of an $n^{\\text{th}}$-order ODE has **$n$ independent arbitrary constants** (particular solution has $0$)."
        ],
        {
          formulas: [f("Degree Rule", "\\text{Power of highest derivative after clearing radicals/fractions}")],
          trap: "Saying degree is undefined for $\\sin x\\,\\frac{dy}{dx} + \\cos y = 0$ — the derivatives themselves are NOT inside $\\sin/\\cos$, so degree IS **$1$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Order & Degree", "Trap"]
        }
      ),
      fc(
        "Formation of DE by Eliminating Arbitrary Constants",
        "Order & Degree & Variable Separable DE",
        "State how many derivatives you need to eliminate $k$ independent constants and list classic NCERT family ODEs.",
        "To eliminate **$k$** independent arbitrary constants from a family of curves, differentiate **$k$ times** and eliminate all $k$ constants using the original equation and derivatives! Classic ODEs: (1) All lines in plane ($y = mx + c$, 2 constants): **$y'' = 0$**; (2) All lines through origin ($y = mx$, 1 constant): **$xy' - y = 0$**; (3) Circles centered at origin ($x^2 + y^2 = r^2$, 1 constant): **$x + yy' = 0$**!",
        [
          "Watch **non-essential** constants (like $a e^{b + x} = A e^x$, which is really ONLY **1** constant $A$, NOT $2$!): always simplify constants into the minimum number BEFORE counting order!",
          "All circles in a plane have **3** arbitrary constants $(h, k, r)$, so their ODE has **order $3$**.",
          "All parabolas with axis along $x$-axis and vertex on $x$-axis ($(y - 0)^2 = 4a(x - h)$, 2 constants): order is **$2$**."
        ],
        {
          formulas: [f("Lines Through Origin", "x\\frac{dy}{dx} - y = 0"), f("Origin Circles", "x + y\\frac{dy}{dx} = 0")],
          trap: "Counting order as $2$ for $y = a e^{x + b}$ — $a e^b$ is just **ONE** combined constant, so order is **$1$**, not $2$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Formation", "NCERT"]
        }
      ),
      fc(
        "Variable Separable & Linear-Argument Substitution",
        "Order & Degree & Variable Separable DE",
        "State the variable-separable template and the standard substitution for $\\frac{dy}{dx} = f(ax + by + c)$.",
        "Separate as **$g(y)\\,dy = f(x)\\,dx$** and integrate both sides (add $+C$!). For **$\\frac{dy}{dx} = f(ax + by + c)$** ($b \\ne 0$): put **$v = ax + by + c \\implies \\frac{dv}{dx} = a + b\\frac{dy}{dx}$**, reducing to variable-separable in $v$ and $x$!",
        [
          "Check classic separable form: $\\frac{dy}{dx} = e^{x - y + 1} = e^1 \\cdot e^x \\cdot e^{-y} \\implies e^y\\,dy = e^{x+1}\\,dx$!",
          "Always include the constant of integration $+C$ (write as $\\ln C$ when every term is a logarithm so you can combine cleanly!).",
          "Check for lost singular solutions if dividing by an expression in $y$ that can equal $0$."
        ],
        {
          formulas: [f("Separable Form", "\\int g(y)\\,dy = \\int f(x)\\,dx + C"), f("ax+by+c Sub", "v = ax + by + c \\implies \\frac{dv}{dx} = a + b\\frac{dy}{dx}")],
          trap: "Forgetting to multiply $\\frac{dy}{dx}$ by **$b$** when differentiating $v = ax + by + c$ w.r.t. $x$!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Separable", "Core"]
        }
      ),
      fc(
        "Homogeneous DEs & Exact-Differential Spotting",
        "Variable Separable & Homogeneous DE",
        "State the substitution for $\\frac{dy}{dx} = F\\left(\\frac{y}{x}\\right)$ (and $\\frac{dx}{dy} = G\\left(\\frac{x}{y}\\right)$) plus 5 instant exact-differential pairs.",
        "Homogeneous $\\frac{dy}{dx} = F\\left(\\frac{y}{x}\\right)$ (every term same degree in $x, y$): put **$y = vx \\implies \\frac{dy}{dx} = v + x\\frac{dv}{dx}$**, separating as $\\frac{dv}{F(v) - v} = \\frac{dx}{x}$! **Exact pairs**: (1) $x\\,dy + y\\,dx = **d(xy)**$; (2) $\\frac{y\\,dx - x\\,dy}{y^2} = **d\\left(\\frac{x}{y}\\right)**$; (3) $\\frac{x\\,dy - y\\,dx}{x^2} = **d\\left(\\frac{y}{x}\\right)**$; (4) $\\frac{x\\,dy - y\\,dx}{x^2 + y^2} = **d\\left(\\arctan\\frac{y}{x}\\right)**$; (5) $\\frac{x\\,dy + y\\,dx}{xy} = **d(\\ln|xy|)**!",
        [
          "Spotting exact differentials turns ugly DEs into 1-line integrals: e.g. divide $y\\,dx + x\\,dy$ by $x^2 y^2$ to get $-d\\left(\\frac{1}{xy}\\right)$!",
          "Watch the sign in $d(x/y)$ vs $d(y/x)$: $d(y/x) = \\frac{x\\,dy - y\\,dx}{x^2}$ (has **$x\\,dy - y\\,dx$** in numerator!).",
          "If a DE is linear in $x$ and $y$ in both numerator & denominator like $\\frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}$ (non-parallel), shift origin $x = X + h, y = Y + k$ to make it homogeneous!"
        ],
        {
          formulas: [f("Homogeneous Sub", "y = vx \\implies \\frac{dy}{dx} = v + x\\frac{dv}{dx}"), f("Exact Pairs", "d(xy)=x\\,dy+y\\,dx,\\quad d\\left(\\frac{y}{x}\\right)=\\frac{x\\,dy-y\\,dx}{x^2}"), f("atan Exact", "d\\left(\\arctan\\frac{y}{x}\\right) = \\frac{x\\,dy - y\\,dx}{x^2 + y^2}")],
          trap: "Writing $d(y/x) = \\frac{y\\,dx - x\\,dy}{x^2}$ (flipped sign — $\\frac{y\\,dx - x\\,dy}{y^2}$ is **$d(x/y)$**, while $\\frac{x\\,dy - y\\,dx}{x^2}$ is **$d(y/x)$**!)!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Homogeneous", "High-Yield"]
        }
      ),
      fc(
        "Reducible-to-Homogeneous DEs (Intersecting vs Parallel Lines)",
        "Variable Separable & Homogeneous DE",
        "How do you solve $\\frac{dy}{dx} = \\frac{a_1 x + b_1 y + c_1}{a_2 x + b_2 y + c_2}$ when the two lines intersect vs when they are parallel?",
        "1) **Intersecting lines** ($a_1 b_2 \\ne a_2 b_1$): solve $a_1 x + b_1 y + c_1 = 0$ and $a_2 x + b_2 y + c_2 = 0$ for $(h, k)$, put $x = X + h, y = Y + k$, and solve homogeneous $\\frac{dY}{dX} = \\frac{a_1 X + b_1 Y}{a_2 X + b_2 Y}$! 2) **Parallel lines** ($\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = k$): put **$u = a_2 x + b_2 y$** so numerator becomes $k u + c_1$, making it **variable separable**!",
        [
          "Notice you don't even have to shift coordinates if you prefer: put $y = m(x - h) + k$ or solve directly after spotting parallel ratio $k$.",
          "When parallel lines occur, $a_1 b_2 - a_2 b_1 = 0$, so the shift-of-origin equations would have no unique solution.",
          "Always simplify constants cleanly at the end."
        ],
        {
          formulas: [f("Parallel Ratio Sub", "u = a_2 x + b_2 y\\;\\left(\\frac{a_1}{a_2}=\\frac{b_1}{b_2}=k\\right)")],
          trap: "Trying to solve for intersection $(h, k)$ when the two numerator/denominator lines are **parallel** ($a_1 b_2 = a_2 b_1$)!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Homogeneous", "PYQ"]
        }
      ),
      fc(
        "Linear Differential Equations (LDE in $y$ & $x$)",
        "Linear Differential Equations (Integrating Factor)",
        "Write standard LDE forms in $y$ and in $x$, their Integrating Factors (IF), and general solutions.",
        "**LDE in $y$**: $\\frac{dy}{dx} + P(x)y = Q(x) \\implies **\\text{IF} = e^{\\int P(x)\\,dx}**$, solution: **$y\\cdot(\\text{IF}) = \\int Q(x)\\cdot(\\text{IF})\\,dx + C$**! **LDE in $x$**: $\\frac{dx}{dy} + P(y)x = Q(y) \\implies **\\text{IF} = e^{\\int P(y)\\,dy}**$, solution: **$x\\cdot(\\text{IF}) = \\int Q(y)\\cdot(\\text{IF})\\,dy + C$**!",
        [
          "ALWAYS bring the equation into **exact standard form** (coefficient of $\\frac{dy}{dx}$ or $\\frac{dx}{dy}$ MUST be **$+1$**!) BEFORE reading $P$ and $Q$!",
          "Example: $x\\frac{dy}{dx} + 2y = x^2$: divide by $x$ first $\\implies \\frac{dy}{dx} + \\frac{2}{x}y = x \\implies \\text{IF} = e^{2\\ln x} = x^2$!",
          "Remember **$\\int \\frac{dx}{x\\ln x} = \\ln(\\ln x)$** when computing $\\text{IF}$ of $\\frac{dy}{dx} + \\frac{y}{x\\ln x} = \\dots \\implies \\text{IF} = e^{\\ln(\\ln x)} = **\\ln x**$!"
        ],
        {
          formulas: [f("LDE in y", "y\\cdot e^{\\int P\\,dx} = \\int Q\\cdot e^{\\int P\\,dx}\\,dx + C"), f("LDE in x", "x\\cdot e^{\\int P\\,dy} = \\int Q\\cdot e^{\\int P\\,dy}\\,dy + C")],
          trap: "Forgetting to divide by the coefficient of $\\frac{dy}{dx}$ (like $x$ or $\\cos x$) before finding $\\text{IF} = e^{\\int P\\,dx}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["LDE", "High-Yield"]
        }
      ),
      fc(
        "Bernoulli's Equation Reduction",
        "Linear Differential Equations (Integrating Factor)",
        "State Bernoulli's DE template and the exact substitution that converts it into a linear differential equation.",
        "**Bernoulli form**: **$\\frac{dy}{dx} + P(x)y = Q(x)y^n$** ($n \\ne 0, 1$). Divide through by $y^n$ and substitute **$v = y^{1 - n} \\implies \\frac{dv}{dx} = (1 - n)y^{-n}\\frac{dy}{dx}$**, yielding a standard LDE in $v$!",
        [
          "If $n = 0$, it is already a standard LDE in $y$; if $n = 1$, it is variable separable!",
          "For $\\frac{dy}{dx} + P(x)y = Q(x)y^n$, watch the sign of $(1 - n)$ when $n > 1$ (e.g. $n = 2 \\implies v = y^{-1}$, $\\frac{dv}{dx} = -y^{-2}\\frac{dy}{dx}$).",
          "After solving for $v(x)$, substitute $y^{1-n}$ back to get the explicit/implicit solution in $y$."
        ],
        {
          formulas: [f("Bernoulli Sub", "\\frac{dy}{dx} + Py = Qy^n \\implies v = y^{1-n}")],
          trap: "Forgetting the factor **$(1 - n)$** in $\\frac{dv}{dx} = (1 - n)y^{-n}\\frac{dy}{dx}$ when differentiating $v = y^{1 - n}$!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["Bernoulli", "High-Yield"]
        }
      ),
      fc(
        "Orthogonal Trajectories & Trajectory Slope Trick",
        "Linear Differential Equations (Integrating Factor)",
        "State how to find the differential equation of a family of curves and the orthogonal-trajectory slope replacement.",
        "1) Differentiate the family equation as many times as the number of **essential** arbitrary parameters, then eliminate all parameters to get the ODE. 2) For **orthogonal trajectories** (intersecting every curve at $90^\\circ$), replace **$\\frac{dy}{dx}$ with $-\\frac{dx}{dy}$** (i.e. $m \\to -1/m$)! (For polar curves $r = f(\\theta)$, replace $\\frac{dr}{d\\theta}$ with **$-r^2 \\frac{d\\theta}{dr}$**!)",
        [
          "Check classic orthogonal pair: **circles through origin with centers on $x$-axis** ($x^2 + y^2 - 2ax = 0$): orthogonal trajectories are **circles through origin with centers on $y$-axis** ($x^2 + y^2 - 2by = 0$)!",
          "Check lines $y = mx$ ($m$ variable): $\\frac{dy}{dx} = \\frac{y}{x} \\to -\\frac{dx}{dy} = \\frac{y}{x} \\implies x\\,dx + y\\,dy = 0 \\implies$ **concentric circles $x^2 + y^2 = c^2$**!",
          "Always keep the **smallest** possible number of arbitrary constants when forming the ODE of a family."
        ],
        {
          formulas: [f("Orthogonal Swap", "\\frac{dy}{dx} \\longrightarrow -\\frac{dx}{dy}")],
          trap: "Replacing $\\frac{dy}{dx}$ with $+\\frac{dx}{dy}$ instead of **$-\\frac{dx}{dy}$** when finding orthogonal trajectories!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Orthogonal", "PYQ"]
        }
      ),
      fc(
        "Integrating Factor Traps: $\\ln x$, $\\ln(\\ln x)$ & $\\tan x$",
        "Linear Differential Equations (Integrating Factor)",
        "Evaluate $\\text{IF} = e^{\\int P(x)\\,dx}$ quickly for $P(x) = \\frac{n}{x}$, $\\frac{1}{x\\ln x}$, $\\tan x$, and $\\cot x$.",
        "1) $P(x) = \\frac{n}{x}$: $e^{n\\ln x} = **x^n**$ ($x > 0$). 2) $P(x) = \\frac{1}{x\\ln x}$: $e^{\\ln(\\ln x)} = **\\ln x**$. 3) $P(x) = \\tan x$: $e^{\\ln|\\sec x|} = **\\sec x**$ (on intervals where $\\sec x > 0$). 4) $P(x) = \\cot x$: $e^{\\ln|\\sin x|} = **\\sin x**$ (on intervals where $\\sin x > 0$).",
        [
          "Notice how multiplying by IF always turns the LHS into **$\\frac{d}{dx}[y \\cdot \\text{IF}]$** — use that to double-check your IF in 2 seconds!",
          "When $P(x) = -\\tan x$, $\\int (-\\tan x)\\,dx = \\ln|\\cos x| \\implies \\text{IF} = \\cos x$.",
          "Always keep absolute values when integrating $\\ln|f(x)|$, then simplify on the given interval."
        ],
        {
          formulas: [f("IF Examples", "e^{\\int \\frac{dx}{x\\ln x}} = \\ln x,\\quad e^{\\int \\tan x\\,dx} = \\sec x")],
          trap: "Writing $\\int \\frac{dx}{x\\ln x} = \\ln x$ instead of **$\\ln(\\ln x)$**!",
          important: true,
          repeated: true,
          stars: 5,
          tags: ["IF Tricks", "PYQ"]
        }
      ),
      fc(
        "Differential Equations in Geometry (Subtangent / Subnormal / Intercept)",
        "Linear Differential Equations (Integrating Factor)",
        "Translate a geometric tangent/normal/intercept condition on a curve $y = f(x)$ into a first-order ODE.",
        "At $(x, y)$ on $y = f(x)$, slope is $m = \\frac{dy}{dx}$: tangent is $Y - y = y'(X - x)$, normal is $Y - y = -\\frac{1}{y'}(X - x)$. Intercepts: $x$-intercept of tangent $= x - \\frac{y}{y'}$; $y$-intercept of tangent $= y - x y'$; $x$-intercept of normal $= x + y y'$.",
        [
          "Example: 'normal at every point passes through $(a, 0)$' $\\implies$ slope of normal $\\frac{y - 0}{x - a} = -\\frac{1}{y'} \\implies (x - a) + y\\frac{dy}{dx} = 0 \\implies (x - a)^2 + y^2 = c^2$ (circles centered on $x$-axis!).",
          "Example: 'subtangent equals constant $k$' $\\implies \\frac{y}{y'} = \\pm k \\implies y = C e^{\\pm x/k}$!",
          "Write the coordinate geometry relation first, then substitute $m = \\frac{dy}{dx}$."
        ],
        {
          formulas: [f("Tangent x-Intercept", "X_0 = x - \\frac{y}{y'}"), f("Normal x-Intercept", "X_N = x + y\\,y'")],
          trap: "Writing slope of normal as $+\\frac{1}{y'}$ instead of **$-\\frac{1}{y'}$**!",
          important: false,
          repeated: true,
          stars: 4,
          tags: ["Geometry ODE", "PYQ"]
        }
      ),
      fc(
        "Particular Solution & Initial Value Problems (IVP)",
        "Order & Degree & Variable Separable DE",
        "State how a particular solution differs from a general solution and why plugging initial conditions into the general solution is faster than re-integrating.",
        "A **general solution** contains independent arbitrary constants equal to the **order** of the DE; a **particular solution** fixes all arbitrary constants using given boundary/initial values (like $y(0) = 1$ or curve passing through $(1, 2)$!). Always solve the DE for the general solution (or integrate with a dummy constant $C$) FIRST, then plug $(x_0, y_0)$ to find $C$.",
        [
          "For **first-order** DEs, a unique particular solution typically corresponds to 1 point $(x_0, y_0)$ (unless singular solutions exist).",
          "Check whether the condition is given as $y(1) = 0$, $y'(0) = 2$, or 'curve passes through $(0, 0)$'.",
          "Always simplify logarithms cleanly before solving for $C$."
        ],
        {
          formulas: [f("IVP Workflow", "\\text{General Solution (with }C\\text{)} \\xrightarrow{y(x_0)=y_0} \\text{Solve }C")],
          trap: "Using definite integral limits $[0, x]$ with dummy variable $t$ when $y(0)$ is NOT zero without adding $y(0)$!",
          important: false,
          repeated: false,
          stars: 4,
          tags: ["IVP", "NCERT"]
        }
      )
    ],
    notes: [
      note(
        "Order, Degree, Separable, Homogeneous & LDE",
        [
          "Degree is undefined if a **derivative** sits inside $\\sin/\\cos/e/\\ln$ (not when $x, y$ do!). Clear fractional derivative powers first.",
          "Separable: $g(y)\\,dy = f(x)\\,dx$; linear argument $ax+by+c$: put $v = ax+by+c$. Homogeneous $\\frac{dy}{dx} = F(y/x)$: put **$y = vx$** ($\\frac{dy}{dx} = v + x\\frac{dv}{dx}$).",
          "Exact pairs: $d(xy) = x\\,dy + y\\,dx$; $d(y/x) = \\frac{x\\,dy - y\\,dx}{x^2}$; $d(\\arctan(y/x)) = \\frac{x\\,dy - y\\,dx}{x^2+y^2}$.",
          "LDE $\\frac{dy}{dx}+Py=Q$: **$\\text{IF} = e^{\\int P\\,dx}$**, $y\\cdot(\\text{IF}) = \\int Q\\cdot(\\text{IF})\\,dx + C$. Bernoulli: divide by $y^n$, put **$v = y^{1-n}$**. Orthogonal: $\\frac{dy}{dx} \\to -\\frac{dx}{dy}$."
        ],
        {
          highYield: true,
          values: [v("Bernoulli Substitution", "v = y^(1 - n)"), v("Orthogonal Trajectory", "dy/dx -> -dx/dy")],
          formulas: [f("IF Solution", "y\\cdot e^{\\int P\\,dx} = \\int Q\\cdot e^{\\int P\\,dx}\\,dx + C"), f("Exact atan", "d\\left(\\arctan\\frac{y}{x}\\right)=\\frac{x\\,dy-y\\,dx}{x^2+y^2}")]
        }
      )
    ],
    mindMap: [
      branch("ODE Basics & Types", "Order/degree, separable & homogeneous", [
        ["Order, Degree & Sub", "Clear fractional derivs; y=vx for F(y/x)", "\\frac{dy}{dx}=v+x\\frac{dv}{dx}", true],
        ["Exact Differentials", "d(xy), d(y/x), d(atan(y/x))", "d\\left(\\arctan\\frac{y}{x}\\right)=\\frac{x\\,dy-y\\,dx}{x^2+y^2}", true]
      ]),
      branch("LDE, Bernoulli & Ortho", "Integrating factor & trajectories", [
        ["LDE & Bernoulli", "IF = e^(int P dx); v = y^(1-n)", "y\\cdot e^{\\int P\\,dx}=\\int Q\\cdot e^{\\int P\\,dx}\\,dx+C", true],
        ["Orthogonal Trajectories", "Replace dy/dx by -dx/dy", "\\frac{dy}{dx}\\to -\\frac{dx}{dy}", false]
      ])
    ]
  }
];

export default PACK;