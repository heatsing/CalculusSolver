import Link from "next/link";
import { FractionStrip } from "./fraction-strip";

export function TwoThirdsExample() {
  return (
    <article
      id="two-thirds"
      className="reading-example mx-auto mt-12 max-w-3xl scroll-mt-20 border-t border-slate-200 pt-8"
    >
      <h2>What fractions are equivalent to 2/3?</h2>
      <p>
        <strong>4/6, 6/9 and 8/12 all equal 2/3.</strong> Fold a strip of paper
        into three equal sections and shade two. Now fold each section in half.
        There are six pieces and four are shaded. You changed the size of a
        piece. The pencil marks stayed exactly where they were.
      </p>
      <h3>What the 2 and the 3 tell you</h3>
      <p>
        The denominator, 3, tells you how many equal parts make one whole. The
        numerator, 2, counts the parts you have. “Equal” matters here. Two
        pieces from a cake cut into three uneven slices could easily amount to
        more or less than two thirds.
      </p>
      <FractionStrip />
      <h3>Build a table by splitting each third</h3>
      <p>
        If you split each third into five smaller pieces, the whole contains 3 ×
        5 = 15 pieces. The two shaded thirds contain 2 × 5 = 10. That gives
        10/15. The same reasoning works for every positive whole-number
        multiplier.
      </p>
      <table className="my-4 w-full text-left">
        <caption className="sr-only">
          Equivalent fractions formed by multiplying both terms of 2/3
        </caption>
        <thead>
          <tr>
            <th>Multiplier</th>
            <th>Shaded pieces / total pieces</th>
          </tr>
        </thead>
        <tbody>
          {[2, 3, 4, 5, 6, 7, 8, 9, 10].map((k) => (
            <tr key={k}>
              <td>× {k}</td>
              <td>
                {2 * k}/{3 * k}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        The table can continue indefinitely. To go in reverse, look for a common
        factor. In 12/18, both numbers divide by 6, giving 2/3. The only
        positive factor shared by 2 and 3 is 1, so that is its simplest form.
      </p>
      <h3>How can you tell whether a new fraction belongs?</h3>
      <p>
        Try 14/21. Cross-multiply: 2 × 21 = 42 and 3 × 14 = 42. The products
        agree. Try the same check on 14/20 and you get 40 and 42. Although the
        denominators differ by just one, the second fraction represents a larger
        share.
      </p>
      <p>
        What if you add 2 to the numerator and denominator? Starting with
        2/3, you would get (2 + 2)/(3 + 2) = 4/5. On a common denominator, 2/3 is 10/15 and 4/5 is 12/15.
        Multiplying both terms works because it multiplies the value by one,
        such as 2/2.
      </p>
      <h3>Add 2/3 and 1/6 using pieces of the same size</h3>
      <p>
        A third is two sixths, so two thirds is four sixths. Write{" "}
        <strong>2/3 + 1/6 = 4/6 + 1/6 = 5/6</strong>. Keep the denominator at 6.
        It names the size of the pieces you are counting.
      </p>
      <h3>Is two thirds exactly 66.67%?</h3>
      <p>
        Divide 2 by 3. The first decimal digit is 6 with remainder 2. Bringing
        down another zero gives 20 again, so the 6 repeats forever. Multiplying
        the exact fraction by 100 gives <strong>200/3% = 66⅔%</strong>. Rounded
        to two decimal places, that is <strong>66.67%</strong>. For a
        calculation that continues, keep 2/3 until the last step.
      </p>
      <h3>Use the same fraction with a different whole</h3>
      <p>
        Two thirds of an hour is 40 minutes: one third is 20 minutes, and you
        need two. Two thirds of a 45-minute class is only 30 minutes. The
        fraction is the same in both questions. The size of the whole determines
        the answer.
      </p>
      <details className="mt-4 rounded-lg border border-slate-200 p-4">
        <summary className="cursor-pointer font-bold">
          A 24-cup container is two thirds full. How many cups does it hold now?
        </summary>
        <p>
          One third of 24 is 8. Two thirds is 16 cups. Check by reducing 16/24:
          dividing top and bottom by 8 gives 2/3.
        </p>
      </details>
      <p>
        <Link href="/what-is-equivalent-to-2-3-fraction">
          Open the 2/3 fraction converter
        </Link>{" "}
        ·{" "}
        <Link href="/2-3-as-a-percent-and-decimal">
          See the decimal expansion of 2/3
        </Link>{" "}
        · <Link href="/calcsolver">Try the arithmetic in CalcSolver</Link>
      </p>
    </article>
  );
}
