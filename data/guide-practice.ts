export type GuideExercise = { question: string; hint?: string; answer: string };

export const guidePractice: Record<string, readonly GuideExercise[]> = {
  "derivative-rules": [
    {
      question: "What changes if the inside of sin(x) is 3x?",
      answer: "The slope becomes 3 cos(3x). At x = 0 it is 3. Replacing x with 3x compresses the graph horizontally, so it climbs three times as fast at the origin.",
    },
    {
      question: "Differentiate (3x − 1)⁴ and find its slope at x = 1.",
      hint: "Start with the fourth power. Keep the entire expression in parentheses while differentiating the outside.",
      answer: "The derivative is 4(3x − 1)³ × 3 = 12(3x − 1)³. At 1 the slope is 12 × 8 = 96. An answer of 32 has lost the rate of the inside function.",
    },
    {
      question: "Does (x² − 1)/(x − 1) have a derivative at x = 1?",
      hint: "Write down the domain before canceling the common factor.",
      answer: "For x ≠ 1 the formula agrees with x + 1 and has derivative 1. The original function has no value at 1, so its derivative there is undefined. Assigning the missing point the value 2 would extend it to the full line.",
    },
  ],
  "integration-basics": [
    {
      question: "Can a positive upper bound give a negative integral?",
      answer: "On [0, 2], the function −x lies below the axis. Its antiderivative −x²/2 gives −2 at the upper bound and 0 at the lower. The signed integral is −2 even though the triangle has area 2.",
    },
    {
      question: "A tank holds 5 litres at t = 0. Water flows in at 3t² litres per minute. How much is in it after 2 minutes?",
      hint: "Separate the amount added during the interval from the amount present at the start.",
      answer: "An antiderivative of 3t² is t³. The change is 2³ − 0³ = 8 litres, so the final amount is 5 + 8 = 13 litres.",
    },
    {
      question: "Find the average value of f(x) = x² on [1, 3]. Would averaging the endpoint heights give the same answer?",
      hint: "The rectangle with that average height must have the same area as the region under the curve.",
      answer: "The integral is (27 − 1)/3 = 26/3. Divide by the interval width 2 to get 13/3. Averaging 1 and 9 gives 5, the average height of the straight line joining the endpoints. The curve bends below that line.",
    },
  ],
  "understanding-limits": [
    {
      question: "Does |x|/x have a limit at zero?",
      answer: "At every negative input the ratio is −1. At every positive input it is 1. Getting closer to zero never brings the two sides together, so the two-sided limit does not exist.",
    },
    {
      question: "Find the limit of (√(9 + x) − 3)/x as x approaches zero.",
      hint: "Choose the sum of the two terms in the numerator as the conjugate.",
      answer: "Multiplication by √(9 + x) + 3 turns the numerator into x. Cancel for x ≠ 0, then substitute in 1/(√(9 + x) + 3). The limit is 1/6.",
    },
    {
      question: "Define f(x) = (x² − 9)/(x − 3) away from 3. Which assignment to f(3) makes the function continuous?",
      hint: "Continuity requires the assigned value to match the two-sided limit.",
      answer: "Away from 3 the quotient is x + 3. Both sides approach 6, so assigning f(3) = 6 fills the hole. Every other assignment leaves the limit at 6 but breaks continuity.",
    },
  ],
  "graphing-functions": [
    {
      question: "How would you spot a hole at (2, 4)?",
      answer: "The expression (x² − 4)/(x − 2) matches the line y = x + 2 everywhere except x = 2, where it divides by zero. A sampled graph can miss a single excluded point. Check the original denominator before reading the plot.",
    },
    {
      question: "The point (−2, 3) lies on y = f(x). Where does it move on y = 2f(x + 4) − 1?",
      hint: "Solve x + 4 = −2 to recover the input that produces the old output.",
      answer: "The new x is −6. The old output 3 becomes 2 × 3 − 1 = 5, giving (−6, 5).",
    },
    {
      question: "Where does y = (x − 2)²(x + 1)³ touch or cross the x-axis?",
      hint: "Look at the sign of just the factor that vanishes at each root.",
      answer: "At 2 the squared factor stays nonnegative and the other factor stays positive, so the curve touches. At −1 the cubed factor changes sign while the square stays positive, so the curve crosses.",
    },
  ],
  "series-and-sequences": [
    {
      question: "How much remains after four terms of 1/2 + 1/4 + 1/8 + …?",
      answer: "The four terms add to 15/16. The infinite sum is 1, so the remaining tail is 1/16. The next term alone is only 1/32.",
    },
    {
      question: "For the series 4 + 2 + 1 + ⋯, how much remains after the first three terms?",
      hint: "Write down the first omitted term and keep the same common ratio.",
      answer: "The first three terms sum to 7. The omitted tail starts with 1/2 and has ratio 1/2, so it sums to 1. That agrees with the full sum 8 minus the partial sum 7.",
    },
    {
      question: "How many terms of 1/[n(n + 1)], starting at n = 1, put the partial sum strictly within 0.05 of its limit?",
      hint: "The word “strictly” matters at the boundary. Use the exact tail formula.",
      answer: "Solve 1/(N + 1) < 1/20. This needs N + 1 > 20, hence N ≥ 20. N = 19 gives exactly 0.05 and falls just outside the stated requirement.",
    },
  ],
  "gradients-and-multivariable-calculus": [
    {
      question: "For f(x,y) = x² + 4y², which axis is steeper at (2,1)?",
      answer: "The gradient there is (4,8). A small positive step along y produces about twice the change of the same step along x. The components refer to equal step lengths.",
    },
    {
      question: "At (1, 2), how fast is f(x,y) = xy increasing per unit distance in direction (4, 3)?",
      hint: "Evaluate the gradient at the point and divide the direction vector by its length.",
      answer: "The gradient is (y, x), or (2, 1) here. The unit direction is (4/5, 3/5). Their dot product is 8/5 + 3/5 = 11/5.",
    },
    {
      question: "At (3, 4) on x² + y² = 25, give a unit tangent and a unit direction of fastest decrease for f = x² + y².",
      hint: "A tangent is perpendicular to the gradient. Descent points opposite the gradient.",
      answer: "The gradient is (6, 8). One unit tangent is (−4/5, 3/5), whose dot product with (6, 8) is zero. The steepest descent direction is (−3/5, −4/5), giving directional derivative −10.",
    },
  ],
  "solving-equations": [
    {
      question: "Does squaring both sides keep exactly the same solutions?",
      answer: "Try √x = −2. Squaring gives x = 4, but substituting 4 in the original equation gives 2 = −2. Check every candidate in the equation you started with.",
    },
    {
      question: "Solve x(x − 3) = 4(x − 3) without losing a root.",
      hint: "Bring both products to one side and look at the shared factor.",
      answer: "Factoring gives (x − 3)(x − 4) = 0. The roots are 3 and 4. Dividing by x − 3 at the start would remove the root that makes both original sides zero.",
    },
    {
      question: "For which real values of c does x² − 4x + c = 0 have exactly one real solution?",
      hint: "Describe the equation as a square, or set its discriminant equal to zero.",
      answer: "Completing the square gives (x − 2)² = 4 − c. Exactly one real value of x occurs when the right side is zero. Thus c = 4 and the repeated root is x = 2.",
    },
  ],
  "factoring-polynomials": [
    {
      question: "Which pair of factors gives x² + x − 12?",
      answer: "The constants must multiply to −12 and add to 1. Choose 4 and −3. Expanding (x + 4)(x − 3) gives x² + 4x − 3x − 12, which matches all three terms.",
    },
    {
      question: "Factor 3x³ − 12x completely over the integers.",
      hint: "Remove the common factor before looking for a difference of squares.",
      answer: "Taking out 3x leaves x² − 4. Its factors are x − 2 and x + 2, so the full product is 3x(x − 2)(x + 2).",
    },
    {
      question: "Does x + 2 divide P(x) = x³ − x + 6? Find the quotient if it does.",
      hint: "Substituting the zero of x + 2 checks the remainder before you divide.",
      answer: "P(−2) = −8 + 2 + 6 = 0. Division gives x² − 2x + 3. Expanding (x + 2)(x² − 2x + 3) reproduces x³ − x + 6.",
    },
  ],
  "simplifying-expressions": [
    {
      question: "Can you cancel x in (x + 6)/x?",
      answer: "You can split the fraction into 1 + 6/x for x ≠ 0. Crossing out the two x symbols would discard the denominator of the second term. At x = 3 the original gives 3, as does 1 + 6/3.",
    },
    {
      question: "Simplify (x² − x)/x² and list all excluded real inputs.",
      hint: "Factor before you cancel, and keep track of the power of x that remains.",
      answer: "The numerator is x(x − 1). Dividing top and bottom by one x gives (x − 1)/x for x ≠ 0. One factor remains in the denominator.",
    },
    {
      question: "A classmate says √((x − 4)²) = x − 4 for every real x. Where does the claim hold?",
      hint: "Try inputs on either side of 4 and remember that the square root is nonnegative.",
      answer: "The expression is |x − 4|. It equals x − 4 when x ≥ 4 and equals 4 − x when x < 4. For example, at x = 1 the square root is 3, while x − 4 is −3.",
    },
  ],
  "matrices-and-linear-algebra": [
    {
      question: "What does a determinant of zero look like in a 2 × 2 matrix?",
      answer: "In [[1,2],[2,4]], the second row is twice the first. Its determinant is 1 × 4 − 2 × 2 = 0. Multiplying it by the nonzero vector (−2,1) gives (0,0), so the input cannot be recovered uniquely.",
    },
    {
      question: "The cafés raise only the medium price by 1 dollar. How do their revenues change if sales counts stay fixed?",
      hint: "Multiply the sales matrix by the change in prices, the column (0, 1, 0).",
      answer: "The first café sold 3 medium cups and gains 3 dollars. The second sold 5 and gains 5 dollars. Their new totals are 28 and 34 dollars.",
    },
    {
      question: "For the matrix with rows (3, 1) and (1, 1), which input gives the output (7, 3)?",
      hint: "Translate the matrix equation into two ordinary equations and eliminate y.",
      answer: "The rows give 3x + y = 7 and x + y = 3. Subtracting gives 2x = 4, so x = 2 and y = 1. The determinant is 2, confirming this input is unique.",
    },
  ],
};
