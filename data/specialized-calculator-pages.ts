import type { CalculatorDefinitionSource } from "@/data/calculator-page-types";

export type SpecializedCalculatorSlug =
  | "inequality"
  | "system-of-equations"
  | "complex-numbers"
  | "asymptote"
  | "definite-integral"
  | "long-division"
  | "pythagorean-theorem"
  | "sequence"
  | "sum-of-series";

export const specializedCalculatorPages: Record<SpecializedCalculatorSlug, CalculatorDefinitionSource> = {
  inequality: {
    metadata: {
      title: "Inequality Calculator with Interval Notation | Calculus Solver",
      description: "Solve inequalities and read their solution intervals. Use test points to check direction and decide which endpoints to include.",
      path: "/inequality-calculator",
      keywords: ["inequality calculator", "solve inequalities", "interval notation calculator", "quadratic inequality solver"]
    },
    page: {
      title: "Inequality Calculator",
      description: "Solve inequalities and read their solution intervals. Use test points to check direction and decide which endpoints to include.",
      path: "/inequality-calculator",
      mode: "inequality",
      h1: "Inequality Calculator",
      subtitle: "Solve inequalities and read their solution intervals. Use test points to check direction and decide which endpoints to include.",
      exampleLatex: "x^2-5x+6\\leq0\\Rightarrow x\\in[2,3]",
      howItWorks: [
        { step: "Enter the inequality", description: "Type both sides with <, >, ≤, or ≥." },
        { step: "Find boundary points", description: "The calculator solves the related equation and tests each interval." },
        { step: "Read the solution set", description: "Get the final answer in interval notation with endpoints handled correctly." }
      ],
      faqs: [
        { question: "How do I choose an open or closed endpoint?", answer: "For x² < 9 the endpoints −3 and 3 each give equality, so both are excluded. The solution is (−3, 3). For x² ≤ 9, both endpoints satisfy the inequality." },
        { question: "Does it solve quadratic inequalities?", answer: "Yes. It finds the real roots, checks the sign between them, and includes endpoints for ≤ or ≥." },
        { question: "What does union mean in the answer?", answer: "A union joins separate intervals that both satisfy the inequality." }
      ],
      relatedTools: []
    }
  },
  "system-of-equations": {
    metadata: {
      title: "System of Equations Solver for Simultaneous Solutions | Calculus Solver",
      description: "Solve linear systems and check an ordered pair in every equation. Recognize intersecting, parallel, and coincident lines.",
      path: "/system-of-equations-calculator",
      keywords: ["system of equations calculator", "simultaneous equations solver", "linear system solver"]
    },
    page: {
      title: "System of Equations Calculator",
      description: "Solve linear systems and check an ordered pair in every equation. Recognize intersecting, parallel, and coincident lines.",
      path: "/system-of-equations-calculator",
      mode: "system",
      h1: "System of Equations Calculator",
      subtitle: "Solve linear systems and check an ordered pair in every equation. Recognize intersecting, parallel, and coincident lines.",
      exampleLatex: "\\begin{cases}x+y=5\\\\x-y=1\\end{cases}\\Rightarrow x=3,\\ y=2",
      howItWorks: [
        { step: "Enter each equation", description: "Separate equations with the word and or a semicolon." },
        { step: "Eliminate a variable", description: "The solver combines the equations to isolate one unknown." },
        { step: "Verify both values", description: "The final values are checked in the original system." }
      ],
      faqs: [
        { question: "What does a row of zeros mean during elimination?", answer: "If both sides reduce to zero, one equation adds no restriction. For two identical lines there are infinitely many pairs on the line. A row reading 0 = 1 instead makes the system inconsistent." },
        { question: "How should I separate equations?", answer: "Use and, for example: x + y = 5 and x - y = 1." },
        { question: "Can it return exact fractions?", answer: "Yes. When a solution is fractional, the exact fraction is preserved." }
      ],
      relatedTools: []
    }
  },
  "complex-numbers": {
    metadata: {
      title: "Complex Number Calculator for Arithmetic with i | Calculus Solver",
      description: "Calculate with real and imaginary parts, simplify powers of i, and check products with a complex conjugate.",
      path: "/complex-numbers-calculator",
      keywords: ["complex numbers calculator", "imaginary number calculator", "complex arithmetic"]
    },
    page: {
      title: "Complex Numbers Calculator",
      description: "Calculate with real and imaginary parts, simplify powers of i, and check products with a complex conjugate.",
      path: "/complex-numbers-calculator",
      mode: "complex",
      h1: "Complex Numbers Calculator",
      subtitle: "Calculate with real and imaginary parts, simplify powers of i, and check products with a complex conjugate.",
      exampleLatex: "(3+4i)(2-i)=10+5i",
      howItWorks: [
        { step: "Enter a complex expression", description: "Use i for the imaginary unit and parentheses to group terms." },
        { step: "Combine real and imaginary parts", description: "The calculator applies complex arithmetic rules exactly." },
        { step: "Get standard form", description: "Results are returned in a + bi form or as an exact real value." }
      ],
      faqs: [
        { question: "Why multiply by the conjugate when dividing?", answer: "In 1/(2 + i), multiply numerator and denominator by 2 − i. The denominator becomes 4 − i² = 5, so the result is (2 − i)/5 with a real denominator." },
        { question: "How do I enter the imaginary unit?", answer: "Use i, as in 3 + 4i." },
        { question: "Can it calculate magnitude?", answer: "Yes. Use abs(3 + 4i) to calculate the magnitude." }
      ],
      relatedTools: []
    }
  },
  asymptote: {
    metadata: {
      title: "Asymptote Calculator for Rational Functions | Calculus Solver",
      description: "Find vertical and horizontal asymptotes and identify removable holes by factoring first. Compare numerator and denominator degrees for end behavior.",
      path: "/asymptote-calculator",
      keywords: ["asymptote calculator", "vertical asymptote", "horizontal asymptote", "slant asymptote"]
    },
    page: {
      title: "Asymptote Calculator",
      description: "Find vertical and horizontal asymptotes and identify removable holes by factoring first. Compare numerator and denominator degrees for end behavior.",
      path: "/asymptote-calculator",
      mode: "asymptote",
      h1: "Asymptote Calculator",
      subtitle: "Find vertical and horizontal asymptotes and identify removable holes by factoring first. Compare numerator and denominator degrees for end behavior.",
      exampleLatex: "f(x)=\\frac{2x+1}{x-3}\\Rightarrow x=3,\\ y=2",
      howItWorks: [
        { step: "Enter a rational function", description: "Use a numerator divided by a denominator in x." },
        { step: "Analyze the denominator", description: "Real denominator zeros are checked for vertical asymptotes or holes." },
        { step: "Compare polynomial degrees", description: "Degree and division rules determine horizontal or slant behavior." }
      ],
      faqs: [
        { question: "Can a curve cross its horizontal asymptote?", answer: "Yes. For f(x) = x/(x² + 1), the horizontal asymptote is y = 0 and f(0) = 0. A horizontal asymptote describes what happens far along the curve." },
        { question: "What is a vertical asymptote?", answer: "It is a vertical line x = a approached by the function when the denominator tends to zero without cancellation." },
        { question: "Can a function have a slant asymptote?", answer: "Yes. A slant asymptote occurs when the numerator degree is exactly one greater than the denominator degree." }
      ],
      relatedTools: []
    }
  },
  "definite-integral": {
    metadata: {
      title: "Definite Integral Calculator with Bounds | Calculus Solver",
      description: "Evaluate a definite integral between two endpoints. Check signed area, reversed bounds, and the endpoint subtraction in the Fundamental Theorem of Calculus.",
      path: "/definite-integral-calculator",
      keywords: ["definite integral calculator", "area under curve calculator", "evaluate definite integral"]
    },
    page: {
      title: "Definite Integral Calculator",
      description: "Evaluate a definite integral between two endpoints. Check signed area, reversed bounds, and the endpoint subtraction in the Fundamental Theorem of Calculus.",
      path: "/definite-integral-calculator",
      mode: "definite-integral",
      h1: "Definite Integral Calculator",
      subtitle: "Evaluate a definite integral between two endpoints. Check signed area, reversed bounds, and the endpoint subtraction in the Fundamental Theorem of Calculus.",
      exampleLatex: "\\int_0^1x^2\\,dx=\\left[\\frac{x^3}{3}\\right]_0^1=\\frac13",
      howItWorks: [
        { step: "Enter the function and bounds", description: "Write an expression followed by from a to b." },
        { step: "Find an antiderivative", description: "The solver integrates the function symbolically." },
        { step: "Apply the bounds", description: "Upper and lower values are substituted and subtracted." }
      ],
      faqs: [
        { question: "Can a nonzero function have a definite integral of zero?", answer: "For f(x) = x on [−1, 1], the negative and positive triangular regions have equal areas. Their signed contributions cancel. The total geometric area is 1 square unit." },
        { question: "Why is there no + C?", answer: "A definite integral evaluates a fixed difference, so the integration constants cancel." },
        { question: "Can I use pi as a bound?", answer: "Yes. Enter pi directly, for example sin(x) from 0 to pi." }
      ],
      relatedTools: []
    }
  },
  "long-division": {
    metadata: {
      title: "Long Division Calculator for Quotients and Remainders | Calculus Solver",
      description: "Work through long division one digit at a time. Check the quotient and remainder by reconstructing the dividend.",
      path: "/long-division-calculator",
      keywords: ["long division calculator", "division with remainder", "quotient calculator"]
    },
    page: {
      title: "Long Division Calculator",
      description: "Work through long division one digit at a time. Check the quotient and remainder by reconstructing the dividend.",
      path: "/long-division-calculator",
      mode: "long-division",
      h1: "Long Division Calculator",
      subtitle: "Work through long division one digit at a time. Check the quotient and remainder by reconstructing the dividend.",
      exampleLatex: "125\\div4=31\\text{ remainder }1=31.25",
      howItWorks: [
        { step: "Enter dividend and divisor", description: "Write the larger or starting number followed by by and the divisor." },
        { step: "Calculate the quotient", description: "The calculator finds how many whole times the divisor fits." },
        { step: "Find the remainder", description: "Any amount left over is returned with the decimal result." }
      ],
      faqs: [
        { question: "What tells me the division is finished?", answer: "For positive whole-number inputs, the remainder must be less than the divisor. In 103 ÷ 8, the quotient is 12 and the remainder is 7. The check is 8 × 12 + 7 = 103." },
        { question: "Can the divisor be zero?", answer: "No. Division by zero is undefined, so enter a nonzero divisor." },
        { question: "Does it show a decimal answer?", answer: "Yes. A non-exact division includes both remainder form and decimal form." }
      ],
      relatedTools: []
    }
  },
  "pythagorean-theorem": {
    metadata: {
      title: "Pythagorean Theorem Calculator for a Missing Side | Calculus Solver",
      description: "Find a missing leg or hypotenuse of a right triangle. Choose the correct side to square and check that the hypotenuse is longest.",
      path: "/pythagorean-theorem-calculator",
      keywords: ["pythagorean theorem calculator", "right triangle calculator", "hypotenuse calculator"]
    },
    page: {
      title: "Pythagorean Theorem Calculator",
      description: "Find a missing leg or hypotenuse of a right triangle. Choose the correct side to square and check that the hypotenuse is longest.",
      path: "/pythagorean-theorem-calculator",
      mode: "pythagorean",
      h1: "Pythagorean Theorem Calculator",
      subtitle: "Find a missing leg or hypotenuse of a right triangle. Choose the correct side to square and check that the hypotenuse is longest.",
      exampleLatex: "a=3,\\ b=4\\Rightarrow c=\\sqrt{3^2+4^2}=5",
      howItWorks: [
        { step: "Enter two known sides", description: "Use a and b for legs and c for the hypotenuse." },
        { step: "Apply a² + b² = c²", description: "The calculator rearranges the theorem for the missing side." },
        { step: "Calculate the length", description: "The positive square root gives the geometric side length." }
      ],
      faqs: [
        { question: "How do I know whether to add or subtract the squares?", answer: "To find the hypotenuse, add the squared legs. To find a leg, subtract the known leg squared from the hypotenuse squared. A hypotenuse of 13 and leg of 5 leave 169 − 25 = 144, so the other leg is 12." },
        { question: "Which side is c?", answer: "c is the hypotenuse, the longest side opposite the right angle." },
        { question: "Can it solve for a leg?", answer: "Yes. Enter the other leg and the hypotenuse, for example a=5, c=13." }
      ],
      relatedTools: []
    }
  },
  sequence: {
    metadata: {
      title: "Sequence Calculator for Terms and Patterns | Calculus Solver",
      description: "Inspect successive terms for a common difference or ratio. Write a rule that fits the data and use it to predict another term.",
      path: "/sequence-calculator",
      keywords: ["sequence calculator", "next term calculator", "arithmetic sequence", "geometric sequence"]
    },
    page: {
      title: "Sequence Calculator",
      description: "Inspect successive terms for a common difference or ratio. Write a rule that fits the data and use it to predict another term.",
      path: "/sequence-calculator",
      mode: "sequence",
      h1: "Sequence Calculator",
      subtitle: "Inspect successive terms for a common difference or ratio. Write a rule that fits the data and use it to predict another term.",
      exampleLatex: "2,5,8,11,\\ldots\\Rightarrow d=3\\Rightarrow14,17,20",
      howItWorks: [
        { step: "Enter at least three terms", description: "Separate the known sequence terms with commas." },
        { step: "Compare differences and ratios", description: "The calculator tests common first- and second-order patterns." },
        { step: "Continue the pattern", description: "The detected rule is used to produce the next three terms." }
      ],
      faqs: [
        { question: "Do the first few numbers determine a unique next term?", answer: "No. The pattern 2, 4, 8 suggests doubling to get 16, but other rules fit those three numbers. A stated assumption such as “geometric sequence” is what makes the prediction definite." },
        { question: "Which sequence types are supported?", answer: "The calculator detects arithmetic, geometric, and constant-second-difference quadratic sequences." },
        { question: "What if no pattern is found?", answer: "It reports that no supported pattern was detected instead of guessing an unreliable rule." }
      ],
      relatedTools: []
    }
  },
  "sum-of-series": {
    metadata: {
      title: "Series Sum Calculator for Finite and Geometric Sums | Calculus Solver",
      description: "Add the terms of a finite series and distinguish a partial sum from an infinite total. Check the starting index and the number of terms.",
      path: "/sum-of-series-calculator",
      keywords: ["sum of series calculator", "arithmetic series calculator", "sigma calculator", "finite series sum"]
    },
    page: {
      title: "Sum of Series Calculator",
      description: "Add the terms of a finite series and distinguish a partial sum from an infinite total. Check the starting index and the number of terms.",
      path: "/sum-of-series-calculator",
      mode: "series-sum",
      h1: "Sum of Series Calculator",
      subtitle: "Add the terms of a finite series and distinguish a partial sum from an infinite total. Check the starting index and the number of terms.",
      exampleLatex: "1+2+\\cdots+100=\\frac{100(1+100)}2=5050",
      howItWorks: [
        { step: "Enter the series", description: "Use an ellipsis for arithmetic terms, a comma list, or a formula with bounds." },
        { step: "Identify the finite rule", description: "The calculator determines the term count or evaluates the indexed formula." },
        { step: "Compute the exact sum", description: "The result is returned without rounding when an exact value is available." }
      ],
      faqs: [
        { question: "When does an infinite geometric sum exist?", answer: "For a nonzero first term a, a geometric series converges when the ratio r has absolute value below 1. Starting at 3 with ratio 1/2 gives 3/(1 − 1/2) = 6. A finite partial sum stops short of 6." },
        { question: "How do I enter 1 through 100?", answer: "Enter 1 + 2 + ... + 100." },
        { question: "Can I sum a formula?", answer: "Yes. Use a form such as Sum n^2 from 1 to 10." }
      ],
      relatedTools: []
    }
  }
};
