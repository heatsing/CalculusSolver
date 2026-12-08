import Link from "next/link";
import { fractionExamples } from "@/data/fraction-examples";
import { equivalentFractionSlug, percentDecimalSlug, type FractionFamily } from "@/data/fraction-pages";

export function FractionExampleLinks({ family }: { family: FractionFamily }) {
  const equivalent = family === "equivalent-fractions";
  const slug = equivalent ? equivalentFractionSlug : percentDecimalSlug;
  return (
    <section className="reading-example mx-auto w-full max-w-3xl px-4 py-8 sm:px-6">
      <h2>{equivalent ? "How can you tell two fractions are equal?" : "What does the percentage tell you?"}</h2>
      <p>{equivalent
        ? "Change the size of the units and count again. A clock, a measuring cup and a test score each give you a way to check the result."
        : "Keep the fraction until you know what the answer represents. A bill has to balance to the cent, a price change needs a starting value, and a passing score may require a whole point."}</p>
      <ul className="divide-y divide-[#d9e5f4]">
        {Object.entries(fractionExamples[family]).map(([value, example]) => {
          const [numerator, denominator] = value.split("/").map(Number);
          return <li key={value} className="py-3"><Link href={`/${slug({ numerator, denominator })}`}>{example.label}</Link></li>;
        })}
      </ul>
    </section>
  );
}
