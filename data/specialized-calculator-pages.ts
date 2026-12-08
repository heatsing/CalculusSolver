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
      definition: "An inequality calculator finds the range of values that make a comparison true. The solution may be a single interval or several separate intervals on the number line.",
      features: [
        "Work with strict and inclusive comparisons.",
        "Find boundary points by solving the corresponding equality.",
        "Test values on each side of a boundary to interpret the intervals."
      ],
      takeaway: "Test one value inside each candidate interval. Then check the endpoints separately, since a strict inequality excludes values where both sides agree.",
      exampleLatex: "x^2-5x+6\\leq0\\Rightarrow x\\in[2,3]",
      howItWorks: [
        { step: "Enter the inequality", description: "Type both sides with <, >, ≤, or ≥." },
        { step: "Find boundary points", description: "The calculator solves the related equation and tests each interval." },
        { step: "Read the solution set", description: "Get the final answer in interval notation with endpoints handled correctly." }
      ],
      faqs: [
        { question: "How do I choose an open or closed endpoint?", answer: "For x² < 9 the endpoints −3 and 3 each give equality, so both are excluded. The solution is (−3, 3). For x² ≤ 9, both endpoints satisfy the inequality." },
        { question: "When do I reverse an inequality sign?", answer: "Reverse it when multiplying or dividing both sides by a negative number. Dividing −3x < 12 by −3 gives x > −4." },
        { question: "Why does a quadratic inequality sometimes have two answer intervals?", answer: "The inequality x² > 9 holds for x below −3 and above 3. The numbers between those roots have squares at most 9." },
        { question: "What does the union symbol mean in interval notation?", answer: "The symbol ∪ joins sets. A value in either of the listed intervals satisfies the condition." },
        { question: "Can I multiply both sides by an expression containing x?", answer: "First determine where that expression is positive, negative or zero. The comparison direction depends on the sign, and a denominator equal to zero is excluded." }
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
      definition: "A system of equations calculator looks for one set of variable values that satisfies every equation at once. For two lines, a unique solution is their intersection.",
      features: [
        "Enter multiple equations together using the word and.",
        "Follow elimination or substitution to isolate a variable.",
        "Test the solution in every original equation."
      ],
      takeaway: "A solution must satisfy both equations with the same variable values. If either equation fails, recheck the signs in the elimination step.",
      exampleLatex: "\\begin{cases}x+y=5\\\\x-y=1\\end{cases}\\Rightarrow x=3,\\ y=2",
      howItWorks: [
        { step: "Enter each equation", description: "Separate equations with the word and or a semicolon." },
        { step: "Eliminate a variable", description: "The solver combines the equations to isolate one unknown." },
        { step: "Verify both values", description: "The final values are checked in the original system." }
      ],
      faqs: [
        { question: "What does a row of zeros mean during elimination?", answer: "If both sides reduce to zero, one equation adds no restriction. For two identical lines there are infinitely many pairs on the line. A row reading 0 = 1 instead makes the system inconsistent." },
        { question: "How do I type two equations with x and y?", answer: "Enter x + y = 5 and x - y = 1. Adding the equations gives 2x = 6. Then x = 3 and y = 2." },
        { question: "How do I recognize a system with no solution?", answer: "A contradiction such as 0 = 4 after elimination means no pair can satisfy both equations. Two distinct parallel lines have this property." },
        { question: "Should I use substitution or elimination?", answer: "If one equation already gives y in terms of x, substitution is convenient. If the y coefficients are opposites, adding the equations removes y directly." },
        { question: "Can the solution of two equations contain fractions?", answer: "Yes. Solving x + y = 1 and x − y = 0 gives x = y = 1/2. Substitution gives a sum of 1 and a difference of 0." }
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
      definition: "A complex number calculator combines a real part and an imaginary part using i² = −1. Writing each term separately makes it easier to see where a sign changes.",
      features: [
        "Add and subtract real and imaginary components.",
        "Multiply conjugates to obtain a real product.",
        "Evaluate powers of i and the magnitude of a complex number."
      ],
      takeaway: "Check which kind of result you expect. Multiplying a number by its own conjugate always leaves a nonnegative real value, even if both factors contain i.",
      exampleLatex: "(3+4i)(2-i)=10+5i",
      howItWorks: [
        { step: "Enter a complex expression", description: "Use i for the imaginary unit and parentheses to group terms." },
        { step: "Combine real and imaginary parts", description: "The calculator applies complex arithmetic rules exactly." },
        { step: "Get standard form", description: "Results are returned in a + bi form or as an exact real value." }
      ],
      faqs: [
        { question: "Why multiply by the conjugate when dividing?", answer: "In 1/(2 + i), multiply numerator and denominator by 2 − i. The denominator becomes 4 − i² = 5, so the result is (2 − i)/5 with a real denominator." },
        { question: "How do I enter an imaginary number in an expression?", answer: "Use i as the imaginary unit. For (2+3i)+(4-i), adding the real and imaginary parts separately gives 6 + 2i." },
        { question: "How do I find the modulus of 3 + 4i?", answer: "Use abs(3+4i). The distance from the origin is √(3² + 4²) = 5." },
        { question: "What happens when I raise i to a large power?", answer: "The cycle repeats every four powers. Since 23 leaves remainder 3 on division by 4, i²³ = i³ = −i." },
        { question: "Is the conjugate of a number the same as its negative?", answer: "For 2 + 3i, the conjugate is 2 − 3i. The negative is −2 − 3i because both components change sign." }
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
      definition: "An asymptote calculator identifies lines that a curve approaches near a singularity or far along the x-axis. Factoring a rational function first reveals which apparent singularities are holes.",
      features: [
        "Locate denominator zeros and check for cancellation.",
        "Compare degrees to predict end behavior.",
        "Use a worked example to distinguish a hole from a vertical asymptote."
      ],
      takeaway: "Keep every excluded input on your sketch. A canceled factor can leave a hole even when the reduced expression looks like an ordinary straight line.",
      exampleLatex: "f(x)=\\frac{2x+1}{x-3}\\Rightarrow x=3,\\ y=2",
      howItWorks: [
        { step: "Enter a rational function", description: "Use a numerator divided by a denominator in x." },
        { step: "Analyze the denominator", description: "Real denominator zeros are checked for vertical asymptotes or holes." },
        { step: "Compare polynomial degrees", description: "Degree and division rules determine horizontal or slant behavior." }
      ],
      faqs: [
        { question: "Can a rational function have two vertical asymptotes?", answer: "Yes. For 1/(x² − 4), the denominator vanishes at −2 and 2. Neither factor cancels, so both vertical lines are asymptotes." },
        { question: "When is y = 0 a horizontal asymptote?", answer: "For a rational function with a smaller numerator degree than denominator degree, the quotient tends to zero as the magnitude of x grows." },
        { question: "When does a rational function have a slant asymptote?", answer: "When the numerator degree is one higher, polynomial division leaves a linear quotient and a remainder term that tends to zero. For (x² + 1)/x the line is y = x." }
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
      definition: "A definite integral calculator adds the signed contributions of a function across a chosen interval. Integrating a flow rate in liters per minute over minutes gives a volume in liters.",
      features: [
        "Set both limits in one expression.",
        "Evaluate the upper and lower endpoints of an antiderivative.",
        "Compare signed accumulation with the area on a graph."
      ],
      takeaway: "Keep the bounds in order. With a constant rate of 5 liters per minute, integrating from minute 2 to minute 6 gives 20 liters. Reversing those bounds gives −20.",
      exampleLatex: "\\int_0^1x^2\\,dx=\\left[\\frac{x^3}{3}\\right]_0^1=\\frac13",
      howItWorks: [
        { step: "Enter the function and bounds", description: "Write an expression followed by from a to b." },
        { step: "Find an antiderivative", description: "The solver integrates the function symbolically." },
        { step: "Apply the bounds", description: "Upper and lower values are substituted and subtracted." }
      ],
      faqs: [
        { question: "Can a nonzero function have a definite integral of zero?", answer: "For f(x) = x on [−1, 1], the negative and positive triangular regions have equal areas. Their signed contributions cancel. The total geometric area is 1 square unit." },
        { question: "How do I calculate total area when the curve crosses the x-axis?", answer: "Split the interval at each sign change. For y = x on [−1, 2], the two areas are 1/2 and 2. Their sum is 5/2, while the signed integral is 3/2." },
        { question: "Can I put pi in a definite integral bound?", answer: "Yes. Type sin(x) from 0 to pi. The sine curve stays above the axis between these endpoints and the integral equals 2." }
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
      definition: "A long division calculator splits a dividend into whole groups of a given size and reports the leftover amount. You can also read that remainder as part of one more group.",
      features: [
        "Enter the dividend and divisor in order.",
        "Read the whole quotient and remainder.",
        "Compare the remainder with its decimal contribution to the quotient."
      ],
      takeaway: "For boxes holding 12 items, 157 items fill 13 boxes and leave one item. The quotient answers how many boxes are full. Packing everything takes 14 boxes.",
      exampleLatex: "125\\div4=31\\text{ remainder }1=31.25",
      howItWorks: [
        { step: "Enter the dividend first", description: "To split 125 items into groups of four, type 125 by 4." },
        { step: "Read the quotient", description: "Select Calculate with steps. The 31 whole groups account for 124 items." },
        { step: "Interpret the remainder", description: "One item is left. As a share of a group, it adds 1/4 to the quotient and gives 31.25." }
      ],
      faqs: [
        { question: "What tells me the division is finished?", answer: "For positive whole-number inputs, the remainder must be less than the divisor. In 103 ÷ 8, the quotient is 12 and the remainder is 7. The check is 8 × 12 + 7 = 103." },
        { question: "How do I enter 125 divided by 4?", answer: "Type 125 by 4. Four fits 31 times with 1 left over, which gives 31.25 in decimal form." },
        { question: "How do I write a remainder as a fraction?", answer: "Use the divisor as the denominator. A quotient of 7 with remainder 3 after division by 5 is 7 + 3/5, or 7.6." },
        { question: "Why is there a zero in the middle of my quotient?", answer: "In 408 ÷ 4, the tens digit contributes no groups of four. The zero holds that place, so the answer is 102." },
        { question: "What happens if the divisor is bigger than the dividend?", answer: "For positive whole numbers the whole quotient is zero. In 5 ÷ 8 the remainder is 5 and the decimal answer is 0.625." }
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
      definition: "A Pythagorean theorem calculator uses a² + b² = c² to find the missing side of a right triangle. The side opposite the right angle is always c.",
      features: [
        "Find the hypotenuse from the lengths of both legs.",
        "Recover either leg from the hypotenuse and the other leg.",
        "Check a rectangular diagonal using its width and height."
      ],
      takeaway: "Sketch the right angle and label the opposite side c. The answer for c must exceed each leg, while the answer for a missing leg must be shorter than c.",
      exampleLatex: "a=3,\\ b=4\\Rightarrow c=\\sqrt{3^2+4^2}=5",
      howItWorks: [
        { step: "Enter two known sides", description: "Use a and b for legs and c for the hypotenuse." },
        { step: "Apply a² + b² = c²", description: "The calculator rearranges the theorem for the missing side." },
        { step: "Calculate the length", description: "The positive square root gives the geometric side length." }
      ],
      faqs: [
        { question: "How do I know whether to add or subtract the squares?", answer: "To find the hypotenuse, add the squared legs. To find a leg, subtract the known leg squared from the hypotenuse squared. A hypotenuse of 13 and leg of 5 leave 169 − 25 = 144, so the other leg is 12." },
        { question: "How do I find a rectangle’s diagonal from its width and height?", answer: "The diagonal forms a right triangle. Enter a=9, b=12 to get c = 15 in the same unit." },
        { question: "Can I use this formula if the triangle has no right angle?", answer: "Use the law of cosines when the included angle differs from 90 degrees. The Pythagorean formula follows when the cosine term is zero." },
        { question: "Why can’t my hypotenuse and one leg both be 10?", answer: "The other leg would have length zero. A right triangle with positive area needs a hypotenuse longer than either leg." },
        { question: "How do I combine feet and inches in the same triangle?", answer: "Convert all lengths to the same unit first. A 3-foot leg and a 48-inch leg become 36 and 48 inches, giving a 60-inch hypotenuse." }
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
      definition: "A sequence calculator tests a list of terms for a repeatable rule. It checks constant differences, constant ratios and constant second differences before extending a pattern.",
      features: [
        "Identify arithmetic or geometric progressions.",
        "Inspect the second differences of a quadratic sequence.",
        "Preview three more terms under the detected rule."
      ],
      takeaway: "Keep one known term out of the input and predict it first. A mismatch shows that the proposed pattern needs another look.",
      exampleLatex: "2,5,8,11,\\ldots\\Rightarrow d=3\\Rightarrow14,17,20",
      howItWorks: [
        { step: "Enter at least three terms", description: "Separate the known sequence terms with commas." },
        { step: "Compare differences and ratios", description: "The calculator tests common first- and second-order patterns." },
        { step: "Continue the pattern", description: "The detected rule is used to produce the next three terms." }
      ],
      faqs: [
        { question: "Do the first few numbers determine a unique next term?", answer: "No. The pattern 2, 4, 8 suggests doubling to get 16, but other rules fit those three numbers. A stated assumption such as “geometric sequence” is what makes the prediction definite." },
        { question: "How do I tell an arithmetic sequence from a geometric one?", answer: "Subtract adjacent terms to test for a constant difference. Divide consecutive nonzero terms to test for a constant ratio. The sequence 2, 6, 18 has ratio 3." },
        { question: "What does a constant second difference tell me?", answer: "It suggests a quadratic rule. For 1, 4, 9, 16 the first differences are 3, 5, 7 and the second differences are both 2." },
        { question: "Can a geometric sequence alternate between positive and negative terms?", answer: "Yes. The terms 3, −6, 12, −24 have common ratio −2. The next term is 48." },
        { question: "How do I find the hundredth term of an arithmetic sequence?", answer: "Starting with a₁, add the common difference 99 times. For 5, 8, 11, the hundredth term is 5 + 99 × 3 = 302." }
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
      definition: "A series sum calculator adds a finite list of terms specified by a rule and two index values. A partial sum tells you how much has accumulated through a particular term.",
      features: [
        "Enter a finite sum with an index and two bounds.",
        "Add a run of consecutive integers using an ellipsis.",
        "Compare a computed sum with its first few terms written out."
      ],
      takeaway: "Count the terms before adding. An index from 3 through 8 gives six terms. Missing the first or last term changes the total even when the formula is right.",
      exampleLatex: "1+2+\\cdots+100=\\frac{100(1+100)}2=5050",
      howItWorks: [
        { step: "Enter the series", description: "Use an ellipsis for arithmetic terms, a comma list, or a formula with bounds." },
        { step: "Identify the finite rule", description: "The calculator determines the term count or evaluates the indexed formula." },
        { step: "Compute the exact sum", description: "The result is returned without rounding when an exact value is available." }
      ],
      faqs: [
        { question: "When does an infinite geometric sum exist?", answer: "For a nonzero first term a, a geometric series converges when the ratio r has absolute value below 1. Starting at 3 with ratio 1/2 gives 3/(1 − 1/2) = 6. A finite partial sum stops short of 6." },
        { question: "How do I add all the whole numbers from 1 to 100?", answer: "Enter 1 + 2 + ... + 100. Pairing the first and last numbers gives 50 pairs of 101, or 5050." },
        { question: "How do I type a sum of squares in sigma notation?", answer: "Enter n^2 from 1 to 4. Substituting the four indices gives 1 + 4 + 9 + 16 = 30." },
        { question: "What changes if a sum starts at zero?", answer: "Include the term at n = 0. For 2ⁿ this adds 1 to the sum that starts at n = 1. For n² it adds zero." },
        { question: "Does a large partial sum prove that a series diverges?", answer: "A single finite total cannot settle convergence. You need to study what happens to the partial sums as the number of terms grows." }
      ],
      relatedTools: []
    }
  }
};
