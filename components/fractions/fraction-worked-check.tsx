import { gcd, simplifyFraction, toMixedNumber } from "@/lib/fractions";

/** Exact decimal digits, with the first recurring remainder marking the cycle. Inputs are the bounded published positive fractions. */
export function divisionTrace(n: number, d: number) {
  const seen = new Map<number, number>();
  const digits: number[] = [];
  const steps: { start: number; digit: number; end: number }[] = [];
  let remainder = n % d;
  while (remainder && !seen.has(remainder)) {
    seen.set(remainder, digits.length);
    const start = remainder * 10,
      digit = Math.floor(start / d);
    remainder = start % d;
    digits.push(digit);
    steps.push({ start, digit, end: remainder });
  }
  const split = seen.get(remainder) ?? digits.length;
  return {
    whole: Math.floor(n / d),
    prefix: digits.slice(0, split).join(""),
    cycle: digits.slice(split).join(""),
    steps,
    remainder,
  };
}

export function FractionWorkedCheck({
  n,
  d,
  equivalent,
}: {
  n: number;
  d: number;
  equivalent: boolean;
}) {
  const f = simplifyFraction(n, d),
    form = n + "/" + d;
  if (equivalent) {
    const target = f.denominator * 3,
      numerator = f.numerator * 3;
    const quartersBelow = Math.floor(4 * n / d);
    const common = (4 * d) / gcd(4, d);
    const part = n * (common / d);
    const lower = quartersBelow * (common / 4);
    return (
      <article className="reading-example mx-auto max-w-[820px] px-4 py-9 sm:px-6">
        <h2>
          Can you write {form} with a denominator of {target}?
        </h2>
        <p>
          Start from {f.numerator}/{f.denominator} in lowest terms. One{" "}
          {f.denominator === 1 ? "whole" : "part"} splits into {target} ÷{" "}
          {f.denominator} = 3 smaller parts, so the new numerator is{" "}
          {f.numerator} × 3 = {numerator}. Check the result against the original
          fraction: {n} × {target} and {d} × {numerator} both equal {n * target}
          .
        </p>
        <p>
          {f.denominator === 1
            ? `This value is a whole number. Any positive denominator works: for denominator 7, use numerator ${f.numerator * 7}.`
            : `What about a denominator of ${target + 1}? An equivalent fraction would need numerator ${f.numerator} × ${target + 1} ÷ ${f.denominator}. That is not a whole number. The allowable whole-number denominators are the multiples of ${f.denominator}.`}
        </p>
        <h3>Where does {form} fall on a scale marked in quarters?</h3>
        {part === lower ? (
          <p>It lands exactly on a mark. Four times {form} gives {quartersBelow}, so the same length is {quartersBelow} quarters. On a strip marked in eighths, the count doubles to {2 * quartersBelow}; the endpoint stays in place.</p>
        ) : (
          <p>The neighboring marks are {quartersBelow}/4 and {quartersBelow + 1}/4. Put all three values over {common}: the marks have numerators {lower} and {lower + common / 4}, while {form} has numerator {part}. Starting at the lower mark, move another {part - lower}/{common} of a whole to reach {form}.</p>
        )}
        <details className="mt-4">
          <summary className="cursor-pointer font-semibold">
            Try adding 1/{target} to {form}
          </summary>
          <p>
            Count in units of 1/{target}: {numerator}/{target} + 1/{target} ={" "}
            {numerator + 1}/{target}. The numerator changes by one because you
            added one piece of that size.
          </p>
        </details>
      </article>
    );
  }
  const trace = divisionTrace(n, d),
    exact =
      String(trace.whole) +
      (trace.prefix || trace.cycle ? "." + trace.prefix : "");
  return (
    <article className="reading-example mx-auto max-w-[820px] px-4 py-9 sm:px-6">
      <h2>
        Follow the remainders in {n} ÷ {d}
      </h2>
      <p>
        The whole-number part is {trace.whole}.{" "}
        {trace.steps.length
          ? `That leaves a remainder of ${n % d}. Multiply each remainder by 10 to get the next decimal digit.`
          : `The remainder is zero because ${trace.whole} × ${d} = ${n}. There are no decimal digits to work out.`}
      </p>
      {trace.steps.length > 0 && (
        <ol className="mt-3 list-decimal pl-6">
          {trace.steps.slice(0, 4).map(({ start, digit, end }) => (
            <li key={start}>
              {start} ÷ {d} gives digit <strong>{digit}</strong> and remainder{" "}
              {end}.
            </li>
          ))}
        </ol>
      )}
      {trace.cycle ? (
        <p>
          The remainder {trace.remainder} returns after {trace.steps.length}{" "}
          decimal {trace.steps.length === 1 ? "digit" : "digits"}. The repeating
          block is <strong className="break-all">{trace.cycle}</strong>. The
          exact decimal is{" "}
          <span className="break-all">
            {exact}
            <span className="overline">{trace.cycle}</span>
          </span>
          , where the overline marks the digits to repeat. To round the
          percentage to two decimal places, calculate 100 × {form} first, then
          round to <strong>{((100 * n) / d).toFixed(2)}%</strong>.
        </p>
      ) : (
        <p>
          The division ends at <strong>{exact}</strong>. Multiplying by 100
          gives exactly <strong>{Number(((100 * n) / d).toFixed(12))}%</strong>.
        </p>
      )}
      <h3>What does {form} mean per hundred?</h3>
      {trace.cycle ? (
        <p>Multiplying the fraction by 100 gives an exact rate of {toMixedNumber(n * 100, d)} per 100. To use whole units instead, start with {d * 10} units. Dividing by {d} gives 10 units per part, so {form} of that amount is exactly {n * 10}. Keeping the fraction until the end avoids a rounding error.</p>
      ) : (
        <p>For a quantity of {d * 10} units, {n} parts out of every {d} come to {n * 10} units. The rate per hundred is {Number((100 * n / d).toFixed(12))}. Multiply the original quantity by that rate and divide by 100 to get the same {n * 10} units.</p>
      )}
    </article>
  );
}
