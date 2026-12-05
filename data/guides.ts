export type GuideFigure = { src: string; alt: string; caption: string };

export type GuideSection = {
  anchor: string;
  heading: string;
  paragraphs: readonly string[];
  formula?: string;
  figure?: GuideFigure;
  table?: { caption: string; columns: readonly string[]; rows: readonly (readonly string[])[] };
};

export type GuideExample = {
  problem: string;
  steps: readonly string[];
  answer: string;
  check: string;
  figure?: GuideFigure;
};

export type Guide = {
  slug: string;
  title: string;
  shortTitle: string;
  category: "Calculus" | "Algebra" | "Linear Algebra";
  description: string;
  difficulty: "Beginner" | "Intermediate";
  reference: { title: string; href: string };
  updatedAt: string;
  calculator: { label: string; href: string };
  objectives: readonly string[];
  related: readonly string[];
  sections: readonly GuideSection[];
  example: GuideExample;
  mistakes: readonly string[];
};

export const guides: readonly Guide[] = [
  {
    slug: "derivative-rules",
    title: "Derivative Rules: Power, Product, Quotient, and Chain Rules",
    shortTitle: "Derivative rules",
    category: "Calculus",
    description: "Use the outermost operation to choose a derivative rule. Follow the product and chain rules through a single problem, then check the slope at a point.",
    difficulty: "Beginner",
    reference: { title: "Calculus Volume 1, §3.6 · The Chain Rule", href: "https://openstax.org/books/calculus-volume-1/pages/3-6-the-chain-rule" },
    updatedAt: "2026-12-06",
    calculator: { label: "Derivative Calculator", href: "/derivative-calculator" },
    related: ["understanding-limits", "gradients-and-multivariable-calculus"],
    objectives: ["Differentiate powers and sums", "Recognize product and quotient structures", "Apply the chain rule to composite functions"],
    sections: [
      {
        anchor: "section-2",
        heading: "Start with the power rule",
        paragraphs: [
          "For any real exponent n the power rule applies on x > 0. Integer powers also allow negative x wherever the original power is defined. Check a root or fractional power separately at a domain endpoint. Constants differentiate to zero, and sums can be differentiated term by term.",
          "Take f(x) = x². Starting at x and moving a small nonzero distance h changes the output by (x + h)² − x² = 2xh + h². Divide by the distance moved and the average slope is 2x + h. As h shrinks to zero, the slope approaches 2x. This explains why the derivative is a function. At x = 1 the parabola rises at a rate of 2, and at x = 3 it rises at a rate of 6."
        ],
        formula: "\\frac{d}{dx}x^n=nx^{n-1}"
      },
      {
        anchor: "section-3",
        heading: "Products and quotients need their own rules",
        paragraphs: [
          "Do not differentiate a product by multiplying the two derivatives. Keep one factor unchanged while differentiating the other, then reverse their roles.",
          "For a quotient, check that the denominator is nonzero at the evaluation point. Then square it and keep the subtraction in the order shown.",
          "Imagine a rectangle with changing sides u and v. Expanding (u + Δu)(v + Δv) gives the original area plus two edge strips, vΔu and uΔv, and one corner, ΔuΔv. Over a short time, the corner is second order if both sides change at finite rates. Divide by the elapsed time and let it shrink. The two strips supply the two terms of the product rule.",
          "Build the quotient rule from this same idea. If y = u/v, then yv = u. Differentiating the product gives y′v + yv′ = u′. Isolate y′ and replace y with u/v. The subtraction appears because you moved yv′ across the equals sign."
        ],
        formula: "(uv)'=u'v+uv',\\qquad \\left(\\frac{u}{v}\\right)'=\\frac{u'v-uv'}{v^2}"
      },
      {
        anchor: "section-4",
        heading: "Use the chain rule for functions inside functions",
        paragraphs: [
          "Differentiate the outside function first, leave the inside unchanged, and multiply by the derivative of the inside. Work from the outside inward when several layers are nested.",
          "Compare sin(x²) with sin²(x). In the first expression the sine is the last operation, so the derivative is cos(x²) times 2x. In the second, the square is last, so the derivative is 2 sin(x) times cos(x). Writing the operations in the order you would perform them on a calculator exposes the distinction. These trigonometric derivative formulas use radians."
        ],
        formula: "\\frac{d}{dx}f(g(x))=f'(g(x))g'(x)"
      },
      {
        anchor: "section-1",
        heading: "Which rule comes first in a product of composite functions?",
        paragraphs: [
          "For x² sin(3x), the outermost operation is multiplication. Differentiate using the product rule to get 2x sin(3x) + x² · 3cos(3x). The factor 3 comes from the chain rule inside the second term. Reading the expression from the outside in tells you which rule to start with.",
          "At a point where the algebra looks questionable, estimate the slope from two nearby outputs. For x² sin(3x) at x = 0 the derivative should vanish. Both terms in the product-rule answer give zero there. One value can catch an error, although agreement at that point alone cannot establish the whole formula."
        ]
      },
      {
        anchor: "differentiability",
        heading: "When does a slope fail to exist?",
        paragraphs: [
          "The graph of |x| makes the test visible. From the origin, a small step h changes the output by |h|. The slope |h|/h is 1 for steps to the right and −1 for steps to the left. The graph passes through the origin without a gap, yet there is no single tangent slope there.",
          "A calculator may display x/|x| for the derivative away from zero. Read the denominator before substituting. The expression itself records the excluded input. The same care applies if you simplify a rational function before differentiating it."
        ]
      }
    ],
    example: {
      problem: "Find the slope of y = x(x + 1)³ at x = 1",
      steps: [
        "The final operation is multiplication. Keep the two factors separate: x and (x + 1)³.",
        "The product rule gives (x + 1)³ + 3x(x + 1)². The derivative of the inner expression x + 1 is 1.",
        "At x = 1 the first term is 8 and the second is 12. The tangent rises 20 units per unit increase in x at this point."
      ],
      answer: "y'(1)=8+12=20",
      check: "Expand first and you get x⁴ + 3x³ + 3x² + x. Its derivative at 1 is 4 + 9 + 6 + 1 = 20. This route also catches the missing 8 if you differentiated just the second factor."
    },
    mistakes: ["Multiplying u' and v' instead of using the product rule", "Forgetting the inner derivative in the chain rule", "Changing the order u'v−uv' in the quotient rule"]
  },
  {
    slug: "integration-basics",
    title: "Integration Basics: Antiderivatives and Definite Integrals",
    shortTitle: "Integration basics",
    category: "Calculus",
    description: "Read a definite integral as net change. Work out displacement and distance for a cart that reverses direction, and see when to split the interval.",
    difficulty: "Beginner",
    reference: { title: "Calculus Volume 1, §5.3 · The Fundamental Theorem of Calculus", href: "https://openstax.org/books/calculus-volume-1/pages/5-3-the-fundamental-theorem-of-calculus" },
    updatedAt: "2026-12-06",
    calculator: { label: "Integral Calculator", href: "/integral-calculator" },
    related: ["derivative-rules", "graphing-functions"],
    objectives: ["Reverse the power rule", "Include the constant of integration", "Evaluate a definite integral with the Fundamental Theorem"],
    sections: [
      {
        anchor: "section-2",
        heading: "An indefinite integral is a family of functions",
        paragraphs: [
          "An antiderivative F of f satisfies F'(x)=f(x). Because every constant disappears when differentiated, an indefinite integral must include +C.",
          "Suppose water enters a tank at 2t litres per minute, with t measured in minutes. Both t² and t² + 7 have that rate of change. The second tank simply started with 7 more litres. If the problem says the tank held 12 litres at t = 0, substitution fixes the constant: V(0) = 0² + C = 12.",
          "Two antiderivatives of the same continuous rate differ by a constant on an interval. The interval matters for a function such as 1/x. Its domain breaks at zero. A value specified at x = 1 determines the integration constant on the positive side, but leaves the constant on the negative side undetermined."
        ],
        formula: "\\int f(x)\\,dx=F(x)+C"
      },
      {
        anchor: "section-3",
        heading: "Reverse the power rule",
        paragraphs: [
          "Increase the exponent by one and divide by the new exponent. For n = −1 the denominator in the power formula vanishes. On any interval excluding zero, an antiderivative of 1/x is ln|x|.",
          "Try integrating 6x². Raising the power gives x³. Differentiating x³ would introduce a factor of 3, so a coefficient of 2 is enough. Differentiate 2x³ + C to check the result. This check is also a good way to spot a missing multiplier after substitution."
        ],
        formula: "\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+C,\\quad n\\ne-1"
      },
      {
        anchor: "section-4",
        heading: "Definite integrals use endpoint values",
        paragraphs: [
          "For a continuous integrand on the closed interval, find an antiderivative and subtract its value at the lower endpoint from its value at the upper endpoint. The result is signed area: regions below the axis contribute negatively.",
          "For an interval a to b, imagine slicing time into short pieces. On a piece of width Δt, rate times Δt estimates how much was added. A continuous rate makes the sum of these estimates settle as the pieces get narrower. The units work out too: litres per minute times minutes gives litres.",
          "Why does subtraction at the endpoints recover that sum? Write the changes in the accumulated amount as F(t₁) − F(t₀), F(t₂) − F(t₁), and so on. Every interior value cancels. The remaining difference measures the whole interval, and any unknown starting constant disappears with the interior terms."
        ],
        formula: "\\int_a^b f(x)\\,dx=F(b)-F(a)"
      },
      {
        anchor: "section-1",
        heading: "Where does a substitution change the endpoints?",
        paragraphs: [
          "For the integral of 2x cos(x²) from 0 to 2, let u = x². The differential is du = 2x dx. The old x bounds 0 and 2 become u bounds 0 and 4, so the answer is sin(4) in radians. Using 2 as the upper u bound would integrate over the wrong interval.",
          "There is a second reliable route if changing limits feels awkward. First find the antiderivative sin(x²) in the original variable. Then insert x = 2 and x = 0. Both routes give sin(4). Mixing new-variable expressions with old-variable endpoints is what changes the answer."
        ]
      },
      {
        anchor: "improper-integrals",
        heading: "Why you must check for a break inside the interval",
        paragraphs: [
          "The integrand 1/x² looks easy to integrate from −1 to 1. Blindly inserting the endpoints into −1/x gives −2, although the integrand is positive on both sides. The missing detail is the break at zero. The antiderivative rule for a continuous function on the whole interval does not apply across that break.",
          "Split the problem at zero and approach the break from each side. On the positive half, integrating from ε to 1 gives 1/ε − 1. That grows without bound as ε decreases to zero. A single divergent half already settles the question: this improper integral has no finite value."
        ]
      }
    ],
    example: {
      problem: "A cart reverses direction. How far does it travel?",
      steps: [
        "The cart has velocity v(t) = 2t − 2 metres per second for 0 ≤ t ≤ 3 seconds. It moves backward until t = 1 and forward afterward.",
        "An antiderivative is F(t) = t² − 2t. From 0 to 1 the change in position is F(1) − F(0) = −1 metre. From 1 to 3 it is F(3) − F(1) = 4 metres.",
        "Adding signed changes gives a displacement of 3 metres. Adding the lengths of the two legs gives a distance of 1 + 4 = 5 metres."
      ],
      answer: "\\Delta s=3\\,\\mathrm{m},\\qquad \\int_0^3 |v(t)|\\,dt=5\\,\\mathrm{m}",
      figure: {
        src: "/guides/cart-velocity.webp",
        alt: "Velocity rises from −2 m/s at time zero, crosses zero at one second and reaches 4 m/s at three seconds. The two shaded triangular regions have signed areas −1 m and +4 m.",
        caption: "The cart changes direction at t = 1 s. Each shaded area is a change in position measured in metres."
      },
      check: "Sketch velocity against time. The triangle below the axis has area 1 × 2 ÷ 2 = 1. The triangle above has area 2 × 4 ÷ 2 = 4. Their difference and their sum reproduce the two answers."
    },
    mistakes: ["Leaving out +C for an indefinite integral", "Using the power rule when n=−1", "Adding endpoint values instead of subtracting F(a) from F(b)"]
  },
  {
    slug: "understanding-limits",
    title: "Understanding Limits and Indeterminate Forms",
    shortTitle: "Understanding limits",
    category: "Calculus",
    description: "Decide when substitution works and when to examine nearby values. Evaluate a limit at a point where the function itself takes a different value.",
    difficulty: "Beginner",
    reference: { title: "Calculus Volume 1, §2.2 · The Limit of a Function", href: "https://openstax.org/books/calculus-volume-1/pages/2-2-the-limit-of-a-function" },
    updatedAt: "2026-12-06",
    calculator: { label: "Limit Calculator", href: "/limit-calculator" },
    related: ["simplifying-expressions", "derivative-rules"],
    objectives: ["Try direct substitution first", "Simplify 0/0 forms", "Distinguish one-sided and two-sided limits"],
    sections: [
      {
        anchor: "section-2",
        heading: "A limit describes nearby behavior",
        paragraphs: [
          "The value of a function at a point and its limit at that point are different ideas. A limit only asks what values the function approaches nearby.",
          "Think of a tolerance as a target for the output. For f(x) = 3x − 2 near x = 2, the intended limit is 4. The output error is |3x − 6| = 3|x − 2|. To make it less than 0.03, it is enough to put x within 0.01 of 2. This turns the word “nearby” into a bound you can actually use."
        ],
        formula: "\\lim_{x\\to a}f(x)=L"
      },
      {
        anchor: "section-3",
        heading: "Substitute before using a more advanced method",
        paragraphs: [
          "If the function is continuous at the target, direct substitution gives the limit. A separately assigned point value requires a check of the formula on either side. An expression such as 0/0 is indeterminate: it signals that the expression should be simplified, not that the limit is zero.",
          "Three quotients illustrate why the symbol 0/0 does not select an answer. As x approaches zero, x²/x simplifies to x and approaches 0. The expression x/x equals 1 throughout the punctured interval. The expression x/x² becomes 1/x, which runs off in opposite directions on the two sides. Each simplification uses x ≠ 0, exactly the inputs a limit is interested in."
        ],
        formula: "\\frac{x^2-1}{x-1}=x+1\\quad(x\\ne1)"
      },
      {
        anchor: "section-4",
        heading: "Both one-sided limits must agree",
        paragraphs: [
          "A two-sided limit exists only when the left-hand and right-hand limits exist and are equal. This matters near jumps, vertical asymptotes, and piecewise boundaries.",
          "For a piecewise function, write the left and right calculations on separate lines. Suppose a pricing rule is 2x below x = 3 and x + 3 above it. The left limit is 6 and the right limit is 6. You could set the price at exactly 3 to 8 and the limit would still be 6. Changing the upper rule to x + 4 would make the right limit 7 and destroy the two-sided limit."
        ],
        formula: "\\lim_{x\\to a^-}f(x)=\\lim_{x\\to a^+}f(x)=L"
      },
      {
        anchor: "section-1",
        heading: "When does checking nearby values give a false impression?",
        paragraphs: [
          "The function sin(π/x) is zero at x = 1, 1/2, 1/3, and every 1/n for positive integers n. That pattern alone suggests zero. Along x = 2/(4n + 1), the same function equals 1. Both sequences approach zero, so the function has no limit there.",
          "A table of values is useful for guessing an answer or finding a discrepancy. To establish existence, you need an argument that covers every sufficiently close input. To disprove existence, two sequences of inputs approaching the same target with different limiting outputs already suffice."
        ]
      },
      {
        anchor: "radical-limits",
        heading: "How a conjugate reveals a hidden factor",
        paragraphs: [
          "In (√(1 + x) − 1)/x both numerator and denominator shrink to zero. There is no obvious factor to cancel until you multiply top and bottom by √(1 + x) + 1. The numerator becomes (1 + x) − 1 = x. For x ≠ 0 the quotient now equals 1/(√(1 + x) + 1), whose denominator approaches 2.",
          "The limit is 1/2. Multiplying by the conjugate rewrote the expression on an interval around zero with zero removed. The new formula extends continuously to zero, which licenses the final substitution. This pattern is worth recognizing whenever a difference of two nearby square roots hides a difference of squares."
        ]
      }
    ],
    example: {
      problem: "Can a function equal 7 where its limit is 4?",
      steps: [
        "Let f(x) = (x² − 4)/(x − 2) for x ≠ 2, and define f(2) = 7. The question asks what happens as x approaches 2.",
        "At every nearby input, factor x² − 4 as (x − 2)(x + 2). Since those inputs exclude 2, division by x − 2 leaves x + 2.",
        "The line approaches 4 from both sides. The separately assigned value 7 changes one point on the graph."
      ],
      answer: "\\lim_{x\\to2}f(x)=4,\\qquad f(2)=7",
      check: "For x ≠ 2, the error |f(x) − 4| equals |x − 2| exactly. Taking x within 0.001 of 2 puts the output within 0.001 of 4, however the single point is filled in."
    },
    mistakes: ["Treating 0/0 as the answer", "Canceling terms that are added rather than multiplied", "Ignoring different left-hand and right-hand behavior"]
  },
  {
    slug: "graphing-functions",
    title: "Graphing Functions: Intercepts, Shape, and Transformations",
    shortTitle: "Graphing functions",
    category: "Calculus",
    description: "Sketch a transformed graph by tracking its vertex, domain and intercepts. Use one known point to catch a reversed shift or a missing horizontal scale.",
    difficulty: "Beginner",
    reference: { title: "Precalculus 2e, §1.5 · Transformation of Functions", href: "https://openstax.org/books/precalculus-2e/pages/1-5-transformation-of-functions" },
    updatedAt: "2026-12-06",
    calculator: { label: "Graphing Calculator", href: "/graphing-calculator" },
    related: ["simplifying-expressions", "understanding-limits"],
    objectives: ["Find intercepts and domain restrictions", "Read transformations from a formula", "Check end behavior and symmetry"],
    sections: [
      {
        anchor: "section-2",
        heading: "Start with the domain and intercepts",
        paragraphs: [
          "Domain restrictions identify gaps and asymptotes. Set x=0 for the y-intercept and solve f(x)=0 for x-intercepts.",
          "Take y = (x + 1)/(x − 2). The x-intercept comes from the zero of the numerator at −1, where the denominator is nonzero. The y-intercept is −1/2. Near x = 2 the numerator stays close to 3 while the denominator changes sign. The left branch drops and the right branch rises as they near the excluded input."
        ],
        formula: "y=f(0),\\qquad f(x)=0"
      },
      {
        anchor: "section-3",
        heading: "Transform a familiar parent graph",
        paragraphs: [
          "In y=a f(b(x−h))+k, h and k shift the graph, a scales it vertically, and b changes the horizontal scale. Negative values can reflect the graph.",
          "Track one point rather than guessing which way a graph moves. If (u, v) lies on y = f(x), ask which x makes b(x − h) = u. For b ≠ 0 that input is h + u/b, and the new output is av + k. This explains why doubling the coefficient inside the function halves horizontal distances.",
          "For instance (2, 4) lies on y = x². On y = −2[3(x − 1)]² + 5 it moves to (5/3, −3). The vertex (0, 0) moves to (1, 5). Two mapped points already catch a reversed horizontal shift or a missing vertical reflection."
        ],
        formula: "y=a f(b(x-h))+k"
      },
      {
        anchor: "section-4",
        heading: "Use behavior to check the sketch",
        paragraphs: [
          "Even functions are symmetric about the y-axis and odd functions are symmetric about the origin. Leading terms often reveal polynomial end behavior.",
          "For a rational function, long division can be more revealing than a large plotting window. Rewriting (x + 1)/(x − 2) as 1 + 3/(x − 2) shows the graph approaching y = 1 from above for large positive x and from below for large negative x. A short viewport might otherwise make either branch look almost flat."
        ],
        formula: "f(-x)=f(x)\\;\\text{(even)},\\qquad f(-x)=-f(x)\\;\\text{(odd)}"
      },
      {
        anchor: "section-1",
        heading: "How do you tell whether a graph crosses or touches the axis?",
        paragraphs: [
          "In y = (x − 1)²(x + 2), the squared factor keeps the same sign on either side of 1, so the curve touches the axis there. The factor x + 2 changes sign at −2, so the curve crosses at −2. Test nearby x-values to check the sketch.",
          "At a zero of a polynomial, factor it as (x − r) raised to a power times a second factor that stays nonzero at r. That second factor keeps its sign throughout a small interval. An odd power changes sign across r. An even power keeps the same sign. This is why a plot can touch the axis at a genuine root without crossing it."
        ]
      },
      {
        anchor: "holes-and-asymptotes",
        heading: "Sketch a hole and a vertical asymptote on the same graph",
        paragraphs: [
          "Consider (x² − 1)/[(x − 1)(x − 2)]. Its denominator excludes 1 and 2. Canceling x − 1 gives (x + 1)/(x − 2), which lets you draw the curve on all permitted inputs. The height at the missing input 1 would be −2. Leave an open circle there.",
          "At x = 2 the reduced denominator still vanishes while the numerator tends to 3. Draw a vertical asymptote there. These two excluded inputs call for different marks on the same sketch. A plot that connects sampled points can draw right over a single missing point, so mark it from the algebra."
        ],
        figure: {
          src: "/guides/rational-graph.webp",
          alt: "Two branches of y = 1 + 3/(x − 2) separated by the vertical line x = 2. An open circle marks the missing point (1, −2) on the left branch.",
          caption: "The open circle removes one point. Close to the vertical dashed line the two branches run in opposite directions. Both approach y = 1 far from the break."
        }
      }
    ],
    example: {
      problem: "Where does y = √(4 − 2x) meet each axis?",
      steps: [
        "The radicand must be nonnegative. Solving 4 − 2x ≥ 0 gives x ≤ 2, so (2, 0) is the right-hand endpoint and the x-intercept.",
        "At x = 0 the output is √4 = 2. Mark (0, 2), then sketch the upper branch rising to the left.",
        "To locate one more point without guessing, set y = 1. The radicand must equal 1, giving x = 3/2."
      ],
      answer: "x\\le2,\\quad (2,0),\\quad (0,2)",
      check: "Square the defining relation to get x = 2 − y²/2, keeping y ≥ 0. As y increases from 0 to 1 to 2, x decreases from 2 to 1.5 to 0. This also explains why the lower branch would be spurious."
    },
    mistakes: ["Reversing the direction of the horizontal shift", "Plotting before checking the domain", "Using too narrow a viewing window"]
  },
  {
    slug: "series-and-sequences",
    title: "Series and Sequences: Convergence Essentials",
    shortTitle: "Series and sequences",
    category: "Calculus",
    description: "Separate an individual term from a partial sum. Sum an alternating geometric series and find how many terms put its partial sum within a given tolerance.",
    difficulty: "Intermediate",
    reference: { title: "Calculus Volume 2, §5.2 · Infinite Series", href: "https://openstax.org/books/calculus-volume-2/pages/5-2-infinite-series" },
    updatedAt: "2026-12-06",
    calculator: { label: "Sum of Series Calculator", href: "/sum-of-series-calculator" },
    related: ["understanding-limits"],
    objectives: ["Separate sequence and series questions", "Sum a convergent geometric series", "Use the nth-term and p-series tests"],
    sections: [
      {
        anchor: "section-2",
        heading: "Sequences list terms; series add them",
        paragraphs: [
          "A sequence asks how aₙ behaves as n grows. A series asks whether the partial sums approach a finite value.",
          "Take the terms 1, −1, 1, −1, … . Adding them one at a time produces partial sums 1, 0, 1, 0, … . The partial sums stay bounded, yet they never settle on one value. Boundedness alone cannot certify that an infinite sum exists.",
          "For a different example, let aₙ = 1/[n(n + 1)]. The terms approach zero. To find out what their sum does, the first four partial sums are 1/2, 2/3, 3/4 and 4/5. They suggest a limit of 1. An exact expression for the Nth partial sum will tell us whether that pattern continues."
        ],
        formula: "S_N=\\sum_{n=1}^{N}a_n"
      },
      {
        anchor: "section-3",
        heading: "Geometric series depend on the common ratio",
        paragraphs: [
          "With a nonzero first term, an infinite geometric series converges exactly when |r| < 1. Its sum is the first term divided by 1 − r.",
          "Write Sₙ = a + ar + ⋯ + arⁿ⁻¹. Multiplying by r shifts every term one place. Subtract rSₙ from Sₙ and the overlapping powers cancel, leaving (1 − r)Sₙ = a(1 − rⁿ). For r ≠ 1 this gives the finite sum even when the infinite series diverges. For a nonzero first term, passing to the infinite sum requires rⁿ to go to zero.",
          "If r = 1, each of the N terms equals a and the finite sum is Na. This case is easy to miss if you start by dividing by 1 − r. A zero first term gives the all-zero series for every finite ratio."
        ],
        formula: "a+ar+ar^2+\\cdots=\\frac{a}{1-r}"
      },
      {
        anchor: "section-4",
        heading: "The term test is necessary, not sufficient",
        paragraphs: [
          "If aₙ does not approach zero, the series diverges. If aₙ approaches zero, another test is still required. For p-series, convergence occurs exactly when p>1.",
          "The term test is a quick stopping rule. For (n + 1)/n, the terms approach 1, so adding another term continues to change the total by about 1. For 1/n² the terms approach zero, but this alone leaves the question open. Recognizing a p-series with p = 2 supplies the extra argument for convergence."
        ],
        formula: "\\sum_{n=1}^{\\infty}\\frac1{n^p}\\text{ converges iff }p>1"
      },
      {
        anchor: "section-1",
        heading: "Why must terms go to zero, and why is that insufficient?",
        paragraphs: [
          "A sum cannot settle if each new term keeps changing it by a fixed amount. Even when the terms shrink, the harmonic series 1 + 1/2 + 1/3 + … diverges. Group 1/3 + 1/4, then 1/5 through 1/8. Each new block contributes at least 1/2, however late you start.",
          "For the harmonic series, start a new block just after each power of two. In the block from 1/9 through 1/16 there are eight terms, each at least 1/16. That block contributes at least 1/2. The same lower bound holds for infinitely many disjoint blocks, so no proposed upper bound for the partial sums survives."
        ]
      },
      {
        anchor: "telescoping",
        heading: "A series with an exact remainder after any number of terms",
        paragraphs: [
          "Return to 1/[n(n + 1)]. Since 1/n − 1/(n + 1) has numerator (n + 1) − n = 1, each term is the difference of two neighboring reciprocals. Add the first three terms in that form. The middle reciprocals cancel in pairs and only 1 − 1/4 remains.",
          "With N terms the last surviving reciprocal is 1/(N + 1), so the partial sum is N/(N + 1). The infinite sum is 1 and the error after N terms is exactly 1/(N + 1). The tenth partial sum therefore misses 1 by 1/11. The size of the tenth term alone would give a very different estimate."
        ],
        table: {
          caption: "First partial sums and the amount still missing from 1",
          columns: ["Terms", "Last term", "Partial sum", "Remainder"],
          rows: [["1", "1/2", "1/2", "1/2"], ["2", "1/6", "2/3", "1/3"], ["3", "1/12", "3/4", "1/4"], ["10", "1/110", "10/11", "1/11"]]
        }
      }
    ],
    example: {
      problem: "How many terms of 3 − 1 + 1/3 − 1/9 + ⋯ give an error below 0.01?",
      steps: [
        "The first term is 3 and the common ratio is −1/3. The infinite sum exists because the magnitude of the ratio is below 1. Its value is 3/(1 + 1/3) = 9/4.",
        "After N terms the omitted tail starts with 3(−1/3)ᴺ and has the same ratio. Its magnitude is (9/4)(1/3)ᴺ.",
        "At N = 4 the error is 1/36, above 0.01. At N = 5 it is 1/108, below 0.01. The error decreases at each step, so five is the first count that works."
      ],
      answer: "S=\\frac94,\\qquad N_{\\min}=5",
      check: "Add the first five terms directly: 3 − 1 + 1/3 − 1/9 + 1/27 = 61/27. Subtract 9/4 to obtain 1/108, the predicted error."
    },
    mistakes: ["Assuming aₙ→0 guarantees convergence", "Using the finite geometric formula for an infinite sum", "Confusing the sequence aₙ with its partial sums"]
  },
  {
    slug: "gradients-and-multivariable-calculus",
    title: "Gradients and Multivariable Calculus",
    shortTitle: "Gradients and multivariable calculus",
    category: "Calculus",
    description: "Compute a gradient at a point and turn a direction into a unit vector. See how a nonzero gradient can still give a directional derivative of zero.",
    difficulty: "Intermediate",
    reference: { title: "Calculus Volume 3, §4.6 · Directional Derivatives and the Gradient", href: "https://openstax.org/books/calculus-volume-3/pages/4-6-directional-derivatives-and-the-gradient" },
    updatedAt: "2026-12-06",
    calculator: { label: "Gradient Calculator", href: "/gradient-calculator" },
    related: ["derivative-rules", "matrices-and-linear-algebra"],
    objectives: ["Hold other variables constant in a partial derivative", "Build a gradient vector", "Interpret gradient direction and magnitude"],
    sections: [
      {
        anchor: "section-2",
        heading: "Partial derivatives change one variable at a time",
        paragraphs: [
          "When differentiating with respect to x, treat y and z as constants. Repeat for each independent variable.",
          "Imagine a temperature map with x measured eastward and y northward, both in metres. To measure the x partial at a point, take temperature readings along the east–west line through that point. Moving diagonally would vary both coordinates at once, which answers a different question.",
          "For T(x,y) = 20 + xy + y², an eastward step h from (2, 1) changes the xy term by h and leaves y² alone. Dividing by h gives an x partial of 1 degree per metre. A northward step h changes T by 4h + h², so the y partial is 4 at the same point."
        ],
        formula: "f_x=\\frac{\\partial f}{\\partial x},\\qquad f_y=\\frac{\\partial f}{\\partial y}"
      },
      {
        anchor: "section-3",
        heading: "The gradient collects all first partials",
        paragraphs: [
          "The gradient is a vector field. At a differentiable point with a nonzero gradient, the gradient points in the direction of greatest local increase.",
          "For a differentiable temperature field, the components give a local prediction for any small displacement. At the point above, a move 0.2 metres east and 0.1 metres north predicts an increase of 1 × 0.2 + 4 × 0.1 = 0.6 degrees. Direct substitution gives 0.63 degrees. The discrepancy comes from products of small displacements left out by the linear approximation."
        ],
        formula: "\\nabla f=\\langle f_x,f_y\\rangle"
      },
      {
        anchor: "section-4",
        heading: "Directional derivatives use a unit direction",
        paragraphs: [
          "Project the gradient onto a unit vector u. The largest possible directional derivative is the gradient magnitude.",
          "A direction such as (3, 4) tells you where to go, but its length is 5. Divide by 5 before asking for change per metre. With gradient (1, 4), the directional derivative along (3/5, 4/5) is 19/5 degrees per metre. Using (3, 4) directly would give 19, which corresponds to a different distance scale.",
          "The dot product is the gradient length times the cosine of the angle with a unit direction. The cosine reaches 1 when the directions agree, which explains the direction of steepest increase. Turning ninety degrees makes the cosine zero."
        ],
        formula: "D_{\\mathbf u}f=\\nabla f\\cdot\\mathbf u"
      },
      {
        anchor: "section-1",
        heading: "What does a zero gradient tell you about a surface?",
        paragraphs: [
          "At the origin, f(x,y) = x² − y² has gradient (0, 0). Along the x-axis its values rise away from the origin. Along the y-axis they fall. This stationary point is a saddle, so a zero gradient alone does not establish a maximum or minimum.",
          "A zero gradient only removes the first-order term. Compare x² + y² at the origin, where all nearby values rise, with x² − y², where two coordinate lines already give opposite behavior. When the first derivative leaves the type of point undecided, inspect how the function bends or find paths that settle the question."
        ]
      },
      {
        anchor: "level-curves",
        heading: "Read the gradient directly from a contour",
        paragraphs: [
          "On a level curve f(x,y) = c, moving along the curve keeps the output constant. Parameterize the motion by t and differentiate. The chain rule gives fₓ x′ + fᵧ y′ = 0. At a regular point this says the gradient is perpendicular to the tangent direction.",
          "For f(x,y) = x² + 2y², the contour through (2, 1) is x² + 2y² = 6. Its gradient there is (4, 4). A tangent arrow can point southeast along (1, −1), while the fastest rise is northeast along (1, 1). Farther contours represent higher values. The tangent line itself eventually leaves the curved contour."
        ],
        figure: {
          src: "/guides/gradient-contour.webp",
          alt: "On the ellipse x² + 2y² = 6 at (2, 1), a northeast arrow follows the gradient and a southeast arrow is tangent to the curve.",
          caption: "The arrows show directions at (2, 1) and are drawn at equal length. The gradient crosses the contours at right angles. The tangent follows the middle contour to first order."
        }
      }
    ],
    example: {
      problem: "Which direction keeps f(x,y) = x² + 2y² level to first order at (2, 1)?",
      steps: [
        "The partial derivatives are 2x and 4y. At (2, 1) the gradient is (4, 4).",
        "A direction tangent to the level curve must be perpendicular to (4, 4). The vector (1, −1) works. Divide by √2 to make its length 1.",
        "The dot product of (4, 4) with (1, −1)/√2 is zero. The opposite unit direction works too."
      ],
      answer: "\\mathbf u=\\pm\\frac{(1,-1)}{\\sqrt2},\\qquad D_{\\mathbf u}f=0",
      check: "Take a step (h, −h) from (2, 1). The value becomes (2 + h)² + 2(1 − h)² = 6 + 3h². The linear term vanishes, although a finite step still changes the value."
    },
    mistakes: ["Differentiating every variable at once", "Writing a scalar when a gradient vector is required", "Using a direction vector without normalizing it"]
  },
  {
    slug: "solving-equations",
    title: "Solving Linear, Quadratic, and Polynomial Equations",
    shortTitle: "Solving equations",
    category: "Algebra",
    description: "Choose a reversible algebraic step, use the discriminant and test candidates in the original equation. See exactly how squaring can introduce an extra root.",
    difficulty: "Beginner",
    reference: { title: "Intermediate Algebra 2e, §9.3 · The Quadratic Formula", href: "https://openstax.org/books/intermediate-algebra-2e/pages/9-3-solve-quadratic-equations-using-the-quadratic-formula" },
    updatedAt: "2026-12-06",
    calculator: { label: "Equation Solver", href: "/equation-solver" },
    related: ["factoring-polynomials", "simplifying-expressions"],
    objectives: ["Isolate a variable with equivalent operations", "Choose a quadratic method", "Check solutions in the original equation"],
    sections: [
      {
        anchor: "section-2",
        heading: "Keep an equation balanced",
        paragraphs: [
          "Apply the same reversible operation to both sides. In ax + b = c you can divide by a only when a ≠ 0. If a = 0, the equation becomes b = c, which holds either for every x or for none. Combine like terms before moving terms, and delay division when it would introduce fractions unnecessarily.",
          "In 4(x − 2) = 4x − 8, expanding gives the same expression on both sides. Subtract 4x and you get −8 = −8, a true statement for every real x. Changing the right side to 4x − 7 leaves −8 = −7, which is never true. When the unknown disappears, read the statement that remains before writing a solution set."
        ],
        formula: "ax+b=c\\quad\\Rightarrow\\quad x=\\frac{c-b}{a}"
      },
      {
        anchor: "section-3",
        heading: "Put quadratics in standard form",
        paragraphs: [
          "Move every term to one side so the equation equals zero. Then factor, complete the square, or use the quadratic formula.",
          "Choose a method that matches the coefficients. For x² − 7x + 12 = 0, two integers with product 12 and sum −7 are −3 and −4. The zero-product property then gives x = 3 or 4. It works because the product equals zero. If the right side were 12, setting either factor equal to 12 would have no justification.",
          "Completing the square helps when integer factors are hard to spot. In x² + 6x + 2 = 0, move 2 to the right and add 9 to both sides. The square (x + 3)² equals 7, giving x = −3 ± √7. The two signs account for both numbers whose square is 7."
        ],
        formula: "ax^2+bx+c=0"
      },
      {
        anchor: "section-4",
        heading: "The discriminant predicts the roots",
        paragraphs: [
          "For real coefficients and a ≠ 0, a positive discriminant gives two distinct real roots, zero gives a repeated real root, and a negative value gives a nonreal conjugate pair.",
          "In that last equation the discriminant is 36 − 8 = 28. The quadratic formula gives (−6 ± √28)/2, again −3 ± √7. If a calculator returns rounded roots, keep the radical until after substitution. Rounding early can leave a small residual even for a correct solution."
        ],
        formula: "x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}",
        table: {
          caption: "Changing the constant in x² − 4x + c = 0",
          columns: ["c", "Discriminant", "Real roots"],
          rows: [["0", "16", "0 and 4"], ["4", "0", "2 (repeated)"], ["8", "−16", "None"]]
        }
      },
      {
        anchor: "section-1",
        heading: "When can an algebraic step add a solution?",
        paragraphs: [
          "Squaring √(x + 2) = x gives x² − x − 2 = 0. Its two candidates are 2 and −1. Substitute each into the original: √4 = 2 works, but √1 is 1 and cannot equal −1. The original equation has only one solution.",
          "Above a square root sign, the original equation sets a sign restriction as well as an algebraic one. Squaring preserves every genuine root but can admit an extra candidate with the opposite sign. Dividing by an unknown can do the reverse and lose a root. In x² = 5x, division by x would discard x = 0. Factoring x(x − 5) = 0 keeps both branches."
        ]
      },
      {
        anchor: "parameters",
        heading: "What changes if the coefficient depends on a parameter?",
        paragraphs: [
          "Solve k(x − 2) = x + 1 for x. Collecting the x terms gives (k − 1)x = 2k + 1. For k ≠ 1, division gives x = (2k + 1)/(k − 1). The exclusion belongs to the parameter and still needs an answer of its own.",
          "Set k = 1 in the original equation. It becomes x − 2 = x + 1, which has no solution. For a numerical check on the ordinary branch, k = 2 gives x = 5. Substituting returns 2(5 − 2) = 5 + 1. That check cannot tell you what happens on the exceptional branch, which is why it was examined separately."
        ]
      }
    ],
    example: {
      problem: "Which solutions survive after squaring √(x + 5) = x − 1?",
      steps: [
        "The square root is nonnegative. Any solution needs x − 1 ≥ 0, so x ≥ 1. Squaring gives x + 5 = (x − 1)².",
        "Expand and collect terms: x² − 3x − 4 = 0. Factoring (x − 4)(x + 1) gives the candidates 4 and −1.",
        "At 4, √9 = 3 agrees with 4 − 1. At −1, √4 = 2 conflicts with −1 − 1 = −2."
      ],
      answer: "x=4",
      check: "On a graph the upward square-root branch and the line meet at (4, 3). The rejected point (−1, −2) lies on the reflected square-root branch introduced by squaring."
    },
    mistakes: ["Changing only one side of the equation", "Dividing by an expression that might be zero", "Failing to check extraneous solutions"]
  },
  {
    slug: "factoring-polynomials",
    title: "Factoring Polynomials Step by Step",
    shortTitle: "Factoring polynomials",
    category: "Algebra",
    description: "Choose between a common factor, a difference of squares and a trinomial. Factor a fourth-degree polynomial and check each coefficient by multiplying back.",
    difficulty: "Beginner",
    reference: { title: "Intermediate Algebra 2e, §6.2 · Factor Trinomials", href: "https://openstax.org/books/intermediate-algebra-2e/pages/6-2-factor-trinomials" },
    updatedAt: "2026-12-06",
    calculator: { label: "Factoring Calculator", href: "/factoring-calculator" },
    related: ["solving-equations", "graphing-functions"],
    objectives: ["Extract the greatest common factor", "Recognize a difference of squares", "Factor monic quadratic trinomials"],
    sections: [
      {
        anchor: "section-2",
        heading: "Always check for a common factor first",
        paragraphs: [
          "The greatest common factor includes both the numerical GCF and every variable power shared by all terms.",
          "For 12x⁴y² − 18x³y³, the numerical coefficients share a factor of 6. The lowest power of x present is 3, and the lowest power of y is 2. Taking out 6x³y² leaves 2x − 3y. Distribute the common factor across the parentheses to check both exponents and the minus sign."
        ],
        formula: "6x^3+9x^2=3x^2(2x+3)"
      },
      {
        anchor: "section-3",
        heading: "Learn the standard identities",
        paragraphs: [
          "A difference of squares factors into conjugates. Perfect-square trinomials come from squaring a binomial.",
          "A three-term expression can look like a square without being one. For 4x² + 12x + 9, the end terms suggest 2x and 3. Their doubled product is 12x, so (2x + 3)² works. Change the middle coefficient to 10 and that same square no longer matches. Testing the middle term takes less time than expanding an incorrect answer later."
        ],
        formula: "a^2-b^2=(a-b)(a+b)"
      },
      {
        anchor: "section-4",
        heading: "For x²+bx+c, search by product and sum",
        paragraphs: [
          "Find numbers m and n with mn=c and m+n=b. Then the factors are (x+m)(x+n).",
          "When the leading coefficient differs from 1, you can still exploit a product and a sum. To factor 6x² + x − 2, seek two numbers with product 6 × (−2) = −12 and sum 1. They are 4 and −3. Split the middle term to get 6x² + 4x − 3x − 2.",
          "Group the first two terms as 2x(3x + 2) and the last two as −1(3x + 2). Taking out the common binomial gives (2x − 1)(3x + 2). The middle coefficient in the expansion is 4 − 3 = 1, which checks the choice of signs."
        ],
        formula: "x^2+(m+n)x+mn=(x+m)(x+n)"
      },
      {
        anchor: "section-1",
        heading: "How can one known root reveal the other factors?",
        paragraphs: [
          "For p(x) = x³ − 4x, substitution gives p(2) = 0. By the factor theorem, x − 2 is a factor. Dividing by x − 2 leaves x² + 2x = x(x + 2), giving three factors in all. Multiplying them is a quick sign check.",
          "The factor theorem can be read from polynomial division. When P(x) is divided by x − r, the remainder R is constant. Write P(x) = (x − r)Q(x) + R and set x = r. The whole product vanishes, leaving R = P(r). A zero evaluation therefore certifies a factor, and a nonzero evaluation tells you exactly what the remainder would be."
        ]
      },
      {
        anchor: "coefficient-systems",
        heading: "When is a polynomial completely factored?",
        paragraphs: [
          "The allowed coefficients determine where to stop. For x² − 2 the integer candidates for two monic linear factors do not work. Over the reals it splits as (x − √2)(x + √2). For x² + 4 there is no real root at all, but over the complex numbers the factors are x − 2i and x + 2i.",
          "Factoring gives an identity for every permitted input. Solving begins only if an equation is supplied. If the question says “factor x² − 9,” the answer is (x − 3)(x + 3). If it says “solve x² − 9 = 0,” the same factorization leads to the values 3 and −3."
        ]
      }
    ],
    example: {
      problem: "Factor x⁴ − 5x² + 4 completely over the integers",
      steps: [
        "Only even powers occur. Write u = x² to turn the expression into u² − 5u + 4.",
        "The numbers −1 and −4 multiply to 4 and add to −5. Substitute back into (u − 1)(u − 4) to get (x² − 1)(x² − 4).",
        "Both factors are differences of squares. Split each into its two linear factors."
      ],
      answer: "(x-1)(x+1)(x-2)(x+2)",
      check: "Pair opposite signs again and multiply (x² − 1)(x² − 4). The middle terms are −x² and −4x², giving the required coefficient −5."
    },
    mistakes: ["Skipping the greatest common factor", "Forgetting that signs must match both the product and the sum", "Stopping before checking whether factors can be factored again"]
  },
  {
    slug: "simplifying-expressions",
    title: "Simplifying Algebraic Expressions",
    shortTitle: "Simplifying expressions",
    category: "Algebra",
    description: "Track the original domain when simplifying a rational expression. Compare candidate answers by checking both their values and their excluded inputs.",
    difficulty: "Beginner",
    reference: { title: "Intermediate Algebra 2e, §7.1 · Rational Expressions", href: "https://openstax.org/books/intermediate-algebra-2e/pages/7-1-multiply-and-divide-rational-expressions" },
    updatedAt: "2026-12-06",
    calculator: { label: "Simplify Calculator", href: "/simplify-calculator" },
    related: ["factoring-polynomials", "understanding-limits"],
    objectives: ["Identify like terms", "Use distribution and factoring", "Preserve domain restrictions when canceling"],
    sections: [
      {
        anchor: "section-2",
        heading: "Only like terms combine",
        paragraphs: [
          "Terms are like terms when their variable parts, including exponents, match exactly. Add or subtract only their coefficients.",
          "Think of a term as a coefficient times a variable part. In 4ab² − 7b²a, multiplication lets you reorder the letters, so the variable parts match. Subtracting the coefficients gives −3ab². But ab² and a²b are different variable parts. At a = 2 and b = 3 they evaluate to 18 and 12, a quick way to spot the difference."
        ],
        formula: "3x+2x-4=5x-4"
      },
      {
        anchor: "section-3",
        heading: "Distribution removes grouped multiplication",
        paragraphs: [
          "Multiply every term inside the parentheses. A negative sign outside parentheses changes every sign inside.",
          "Pay special attention to a minus sign before a group. In 3(2x − 1) − (x − 5), the second group is being multiplied by −1. Expanding produces 6x − 3 − x + 5, which simplifies to 5x + 2. At x = 0 the original expression gives 2. If your result has constant term −8, that one substitution identifies the missed sign."
        ],
        formula: "a(b+c)=ab+ac"
      },
      {
        anchor: "section-4",
        heading: "Cancel factors, not terms",
        paragraphs: [
          "Factor a rational expression before canceling. Keep the restrictions from the original denominator even if a factor disappears from the simplified form.",
          "For (2x + 6)/(2x), the entire numerator is 2(x + 3). Cancel the common factor of 2 to get (x + 3)/x, with x ≠ 0. The x inside x + 3 is only one term of a sum. Dividing the whole numerator by x gives 1 + 3/x, so canceling just the two printed x symbols would change the value."
        ],
        formula: "\\frac{x^2-1}{x-1}=x+1,\\quad x\\ne1"
      },
      {
        anchor: "section-1",
        heading: "How do you preserve the domain when a factor disappears?",
        paragraphs: [
          "The expressions (x² + x)/x and x + 1 agree at every nonzero x. Before canceling x, write x ≠ 0 beside the original. Otherwise the simplified expression would quietly assign the value 1 at a point where division was undefined.",
          "A restriction can arise before a denominator is even written down. Consider √(x²) for real x. At x = −3 the square root is 3. The compact form valid on the whole real line is |x|. If the problem supplies x ≥ 0, the simpler expression x works on that smaller domain. Carry assumptions with your answer just as you would carry excluded points."
        ]
      },
      {
        anchor: "complex-fractions",
        heading: "Simplify a fraction whose denominator is itself a fraction",
        paragraphs: [
          "Consider (1/x − 1/y)/(1/x + 1/y). Start with x ≠ 0 and y ≠ 0 because their reciprocals appear. The entire denominator must also be nonzero. On that domain, 1/x + 1/y = (x + y)/(xy), so x + y ≠ 0 is a third restriction.",
          "Multiply numerator and denominator of the outer fraction by xy. The numerator becomes y − x and the denominator becomes y + x. The reduced formula can accept inputs such as x = 0, y = 1 that the original expression forbids. State all three restrictions even though two of them have vanished from sight.",
          "At x = 2 and y = 4, the original quotient is (1/2 − 1/4)/(1/2 + 1/4) = 1/3. The reduced quotient gives (4 − 2)/(4 + 2) = 1/3. This substitution checks the arithmetic. The list of restrictions does a separate job by keeping the domain intact."
        ]
      }
    ],
    example: {
      problem: "Simplify (x² − 9)/(x² − x − 6) and state its domain",
      steps: [
        "Factor the original denominator as (x − 3)(x + 2). Write down both exclusions immediately: x ≠ 3 and x ≠ −2.",
        "Factor the numerator as (x − 3)(x + 3). At every permitted input, divide numerator and denominator by x − 3.",
        "The reduced formula is (x + 3)/(x + 2). Its denominator still rules out −2, but you must carry the missing input 3 alongside the answer."
      ],
      answer: "\\frac{x+3}{x+2},\\qquad x\\notin\\{-2,3\\}",
      check: "At x = 0 both formulas give 3/2. At x = 3 the reduced formula alone gives 6/5 while the original denominator is zero. That second check explains why the restriction belongs in the answer."
    },
    mistakes: ["Combining terms with different exponents", "Distributing to only the first term", "Canceling across addition or losing denominator restrictions"]
  },
  {
    slug: "matrices-and-linear-algebra",
    title: "Matrices and Linear Algebra Basics",
    shortTitle: "Matrices and linear algebra",
    category: "Linear Algebra",
    description: "Choose a matrix operation from the dimensions. Apply two transformations in each order and verify the difference by tracking a single input vector.",
    difficulty: "Intermediate",
    reference: { title: "Precalculus 2e, §9.5 · Matrices and Matrix Operations", href: "https://openstax.org/books/precalculus-2e/pages/9-5-matrices-and-matrix-operations" },
    updatedAt: "2026-12-06",
    calculator: { label: "Matrix Calculator", href: "/matrix-calculator" },
    related: ["gradients-and-multivariable-calculus", "solving-equations"],
    objectives: ["Check matrix dimension compatibility", "Multiply rows by columns", "Interpret determinants and inverses"],
    sections: [
      {
        anchor: "section-2",
        heading: "Dimensions control valid operations",
        paragraphs: [
          "Matrices can be added only when their dimensions match. The product AB is defined when the number of columns of A equals the number of rows of B.",
          "Suppose two cafés each sell three sizes of coffee. Put the numbers sold in a 2 × 3 matrix, one row per café and one column per size. The three prices form a 3 × 1 column. The shared inner dimension of 3 matches each count with its price. The result has two rows and one column, one revenue figure for each café.",
          "If the price column were written as a row of length three, a 2 × 3 times 1 × 3 product would be undefined. Transposing that row is appropriate here because the same three prices are still aligned with the same three sizes. Always check the labels as well as the shapes."
        ],
        formula: "(m\\times n)(n\\times p)=m\\times p"
      },
      {
        anchor: "section-3",
        heading: "Matrix multiplication uses row-column dot products",
        paragraphs: [
          "Each output entry is the dot product of one row from the left matrix and one column from the right matrix. In general, AB is not equal to BA.",
          "Give the cafés sales rows (4, 3, 2) and (1, 5, 3), and use prices of 2, 3 and 4 dollars. The first row gives 4 × 2 + 3 × 3 + 2 × 4 = 25 dollars. The second gives 1 × 2 + 5 × 3 + 3 × 4 = 29 dollars. Those two dot products are the entire product matrix. Adding across rows first would lose the information about which cups had which prices."
        ],
        formula: "(AB)_{ij}=\\sum_k a_{ik}b_{kj}",
        table: {
          caption: "How the sales counts line up with the price vector",
          columns: ["Row", "Small", "Medium", "Large"],
          rows: [["Price", "$2", "$3", "$4"], ["Café A", "4", "3", "2"], ["Café B", "1", "5", "3"]]
        }
      },
      {
        anchor: "section-4",
        heading: "A nonzero determinant permits an inverse",
        paragraphs: [
          "A square matrix is invertible exactly when its determinant is nonzero. For a 2 × 2 matrix with rows (a, b) and (c, d), that determinant is ad − bc. Solving Ax=b can then be written as x=A⁻¹b.",
          "To see what the determinant checks, picture where a 2 × 2 matrix sends the two coordinate unit vectors. Its columns are their images. If those columns line up, the image of a unit square collapses to a segment or point, with zero area. Two different inputs can then land on the same output, and there is no unique way back."
        ],
        formula: "A^{-1}=\\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}"
      },
      {
        anchor: "section-1",
        heading: "Why does the order of matrix multiplication matter?",
        paragraphs: [
          "Let A have rows [1,1] and [0,1], and B have rows [1,0] and [1,1]. The top-left entry of AB is 2, while the top-left entry of BA is 1. One differing entry proves AB and BA are different matrices, even though both products have the same dimensions.",
          "In a product AB acting on a column vector v, first compute Bv, then A(Bv). One way to verify a candidate product without repeating every row calculation is to test it on (1, 0) and (0, 1). The outputs should be the first and second columns of the proposed product. Those two tests determine the entire 2 × 2 matrix."
        ]
      },
      {
        anchor: "singular-systems",
        heading: "A zero determinant can mean no solution or many",
        paragraphs: [
          "Take the system x + 2y = 5 and 2x + 4y = 10. Subtract twice the first equation from the second. The remaining statement is 0 = 0, so the second equation adds no information. Choose any real t for y. Then x = 5 − 2t, giving infinitely many solutions.",
          "Keep the same left sides but change the second right side to 11. The identical subtraction now gives 0 = 1, so the system is inconsistent. The coefficient matrix has determinant zero in both cases. Looking at the right-hand side after elimination is what distinguishes an impossible system from an underdetermined one."
        ]
      }
    ],
    example: {
      problem: "Does shearing a vector and then stretching it give the same result in reverse?",
      steps: [
        "Let A send (x, y) to (x + y, y) and let B send (x, y) to (2x, y). Treat vectors as columns, so the rightmost matrix acts first.",
        "For AB, first stretch to (2x, y), then shear to (2x + y, y). For BA, first shear to (x + y, y), then stretch to (2x + 2y, y).",
        "The coefficient of y in the first output differs. Read the coefficients row by row to write down the two matrices."
      ],
      answer: "AB=\\begin{pmatrix}2&1\\\\0&1\\end{pmatrix},\\qquad BA=\\begin{pmatrix}2&2\\\\0&1\\end{pmatrix}",
      check: "Track the input (0, 1). AB sends it to (1, 1), and BA sends it to (2, 1). One input with different outputs is enough to establish that the matrices differ."
    },
    mistakes: ["Adding matrices with different dimensions", "Multiplying entries position by position", "Assuming every square matrix has an inverse"]
  }
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((guide) => guide.slug === slug);
}

export const guideCategories = ["Calculus", "Algebra", "Linear Algebra"] as const;
