import Link from "next/link";
import { ScientificDesk } from "@/components/calculator/scientific-desk";
import { CalculatorLanding } from "./calculator-landing";
import { SolverShell } from "@/components/solver/solver-shell";
import { generalFaqs } from "@/data/faqs";
import styles from "./calculus-home-page.module.css";

const limitProblem = "lim x->3 (x^2-9)/(x-3)";

export function CalculusHomePage(): React.JSX.Element {
  return (
    <CalculatorLanding
      title="Calculus Solver"
      titleId="home-title"
      overview="Enter a derivative, integral or limit and follow the steps. Use the keypad to check a value along the way."
      guideLabel="Using Calculus Solver"
      workspace={<ScientificDesk pageTitle="Step-by-step solver"><SolverShell mode="auto" /></ScientificDesk>}
    >
          <section>
            <h2>What is Calculus Solver?</h2>
            <p>Calculus Solver is a free online tool for working through derivatives, integrals, and limits. Enter a problem to see the answer and the steps used to reach it.</p>
            <p>Take the derivative of (x² + 1)³. The outer power gives 3(x² + 1)². The inner expression, x² + 1, contributes a factor of 2x. Multiply them to get <strong>6x(x² + 1)²</strong>. If your own answer is missing the 2x, you can see exactly which part of the chain rule you missed. The <Link href="/guides/derivative-rules">derivative rules guide</Link> has more examples of inner and outer functions.</p>
          </section>

          <section>
            <h2>Which calculator fits your problem?</h2>
            <p>Look at what the question asks you to find. For a height given by h(t) = t² + 2t, “How high at three seconds?” means substitute 3 to get 15. “How fast is the height changing at three seconds?” asks for the derivative, 2t + 2, which gives 8 at t = 3.</p>
            <ul className={styles.choices}>
              <li><Link href="/calcsolver">Scientific calculator</Link> — evaluate expressions, work with angles, or keep several calculations together in Code Mode.</li>
              <li><Link href="/derivative-calculator">Derivative calculator</Link> — find a slope, a rate of change, or a second derivative.</li>
              <li><Link href="/integral-calculator">Integral calculator</Link> — find an antiderivative or the signed area between two bounds.</li>
              <li><Link href="/limit-calculator">Limit calculator</Link> — find what a function approaches near a point, even when its value there is undefined.</li>
            </ul>
            <p>For a mix of calculus operations, open the <Link href="/calculus-calculator">calculus calculator</Link>. For factoring or finding an unknown, use the <Link href="/algebra-solver">algebra solver</Link> or <Link href="/equation-solver">equation solver</Link>.</p>
          </section>

          <section>
            <h2>How to use Calculus Solver</h2>
            <ol>
              <li><strong>Enter the whole question.</strong> To integrate x² from 0 to 3, enter <code>integral of x^2 from 0 to 3</code>. The bounds tell the solver you want a number.</li>
              <li><strong>Select Solve Problem.</strong> Follow the antiderivative x³/3 through the two substitutions. The upper bound gives 27/3, the lower gives 0, and the difference is 9.</li>
              <li><strong>Check what your answer represents.</strong> Here x² is nonnegative throughout the interval, so 9 is the area under the curve. If you leave the bounds out, the answer is the family of functions x³/3 + C.</li>
            </ol>
          </section>

          <section>
            <h2>Key Features</h2>
            <ul className={styles.choices}>
              <li>Read the individual steps of a derivative, integral or limit.</li>
              <li>Save a coefficient in Variables and reuse it on the keypad or in a graph.</li>
              <li>Plot the integrand and compare the curve over an interval with a numerical result.</li>
            </ul>
            <h3>What can the scientific keypad calculate?</h3>
            <p>For a quick check, type an expression and press Enter. The keypad accepts powers, roots, logarithms, factorials, and trigonometric functions. For instance, <code>log(1000)</code> gives 3 because 10³ = 1000. Use <code>ln</code> for a logarithm with base e. Press SHIFT to select the function printed above a key.</p>
            <h3>Check a graph against an integral</h3>
            <p>Open Graph and plot <code>x^2-1</code>. Between −1 and 1 the curve sits below the horizontal axis. Now open Integral, enter the same function, and set the bounds to −1 and 1. The numerical result is about −1.3333. That minus sign tells you which side of the axis the curve is on. The geometric area of this region is positive: 4/3 square units.</p>
            <p>The <Link href="/guides/integration-basics">integration guide</Link> walks through how to get a definite integral from an antiderivative.</p>
            <h3>Use Tools for matrices, vectors, and finite sums</h3>
            <dl>
              <dt>Matrix determinant.</dt>
              <dd>Choose Matrix, then Determinant. Enter <code>[[1,2],[3,4]]</code>, one pair for each row. The result is −2: the diagonal products are 1 × 4 = 4 and 2 × 3 = 6, and 4 − 6 = −2. See the <Link href="/guides/matrices-and-linear-algebra">matrix guide</Link> for more on row and column order.</dd>
              <dt>Vector dot product.</dt>
              <dd>Choose Vector and enter <code>[1,2,3]</code> and <code>[4,5,6]</code>. Multiply corresponding entries and add: 4 + 10 + 18 = 32. A dot product returns one number.</dd>
              <dt>Finite sum.</dt>
              <dd>Choose Finite sums &amp; products, select Sum, and enter <code>x^2</code> with first integer 1 and last integer 5. Both ends count, so you get 1 + 4 + 9 + 16 + 25 = 55. Change the last integer to 6 and the total increases by 36.</dd>
            </dl>
          </section>

          <section>
            <h2>Calculus Solver vs. Calculator</h2>
            <p>A scientific calculator can tell you the value of a function at a particular input. A calculus solver can take the same function and answer a question about its behavior. Consider <strong>f(x) = (x² − 9)/(x − 3)</strong>. What happens near x = 3?</p>
            <h3>Try nearby numbers on the keypad</h3>
            <p>At x = 3, both the numerator and denominator are zero, so the keypad reports division by zero. Move a little to either side of 3 and the expression has a value again.</p>
            <table>
              <caption>Values on either side of x = 3</caption>
              <thead><tr><th scope="col">Input x</th><th scope="col">Value of f(x)</th></tr></thead>
              <tbody>
                <tr><td>2.99</td><td>5.99</td></tr>
                <tr><td>3</td><td>Undefined</td></tr>
                <tr><td>3.01</td><td>6.01</td></tr>
              </tbody>
            </table>
            <h3>Use the limit to explain the pattern</h3>
            <p>Factor x² − 9 into (x − 3)(x + 3). For every x except 3, the factor x − 3 cancels and the expression equals x + 3. As x approaches 3 from either side, x + 3 approaches <strong>6</strong>. The original expression still has a hole at x = 3.</p>
            <p>If your homework asks for f(3), write “undefined.” If it asks for the limit as x approaches 3, write “6.” <Link href={`/limit-calculator?q=${encodeURIComponent(limitProblem)}`}>Try this limit in the solver</Link>.</p>
          </section>

          <section>
            <h2>How to enter a formula the way you mean it</h2>
            <dl>
              <dt>Put the whole denominator in parentheses.</dt>
              <dd>Type <code>1/(x+1)</code> for one divided by the sum of x and 1. Typing <code>1/x+1</code> adds 1 after the division. At x = 3, these give ¼ and 1⅓ respectively.</dd>
              <dt>Check where the minus sign belongs.</dt>
              <dd><code>-3^2</code> gives −9 because the square applies to 3. Use <code>(-3)^2</code> to square the negative number and get 9.</dd>
              <dt>Match the angle setting to the problem.</dt>
              <dd>For a 30° angle, select DEG and enter <code>sin(30)</code>. If the angle is written as π/6, select RAD and enter <code>sin(pi/6)</code>. Both give 0.5.</dd>
            </dl>
            <p>For more practice, browse the <Link href="/examples">worked math examples</Link>. The <Link href="/percent-and-decimal">percent and decimal guides</Link> and <Link href="/equivalent-fractions">equivalent fraction guides</Link> cover the arithmetic behind common fraction conversions.</p>
          </section>

          <section>
            <h2>Frequently asked questions</h2>
            {generalFaqs.map(({ question, answer }) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </section>
          <section>
            <h2>What to remember</h2>
            <p>Keep the question beside the answer. A slope describes one instant, an integral covers an interval, and a limit describes what happens nearby. Checking which of those you need often catches a mistake before the algebra does.</p>
          </section>
    </CalculatorLanding>
  );
}
