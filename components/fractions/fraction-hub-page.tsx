import { ScientificDesk } from "@/components/calculator/scientific-desk";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FractionConverter } from "@/components/fractions/fraction-converter";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { equivalentFractionSlug, indexableFractionCandidates, percentDecimalSlug, type FractionFamily } from "@/data/fraction-pages";

export function FractionHubPage({ family }: { family: FractionFamily }): React.JSX.Element {
  const equivalent = family === "equivalent-fractions";
  const title = equivalent ? "Equivalent Fractions" : "Percent and Decimal";
  const description = equivalent
    ? "Find equivalent fractions, simplify ratios, and verify equal values with multiplication and cross-products."
    : "Convert fractions to decimals and percentages with direct answers and step-by-step division examples.";
  const commonFractions = new Set(["1/2", "1/3", "2/3", "1/4", "3/4", "1/5", "2/5", "3/5", "4/5", "1/8", "3/8", "5/8"]);
  const popular = indexableFractionCandidates.filter((item) => commonFractions.has(`${item.numerator}/${item.denominator}`));
  const grouped = new Map<number, typeof indexableFractionCandidates>();
  for (const item of indexableFractionCandidates) grouped.set(item.denominator, [...(grouped.get(item.denominator) ?? []), item]);
  const denominatorRanges = [
    { label: "Common denominators", range: "2–10", min: 2, max: 10 },
    { label: "Denominators 11–20", range: "11–20", min: 11, max: 20 },
    { label: "Denominators 21–30", range: "21–30", min: 21, max: 30 },
    { label: "Denominators 31–40", range: "31–40", min: 31, max: 40 },
    { label: "Denominators 41–60", range: "41–60", min: 41, max: 60 }
  ] as const;
  const hrefFor = (item: (typeof indexableFractionCandidates)[number]) => `/${equivalent ? equivalentFractionSlug(item) : percentDecimalSlug(item)}`;

  return <div className="min-h-screen bg-[#f8fbff] text-[#071f4a]">
    <Header />
    <main id="main-content" tabIndex={-1}>
      <section className="border-b border-[#dfe9f6] bg-white"><div className="mx-auto grid max-w-[1120px] gap-9 px-4 py-12 sm:px-6 lg:px-8"><div><p className="text-sm font-medium text-[#0967ed]">Fraction tools</p><h1 className="mt-3 text-4xl font-bold tracking-[-.035em] sm:text-5xl">{title}</h1><p className="mt-4 max-w-xl text-lg leading-8 text-[#526785]">{description}</p><p className="mt-5 max-w-xl text-sm leading-7 text-[#637392]">Start with the converter, then open a guide when you want to see why the conversion or equivalence works.</p></div><div><ScientificDesk pageTitle="Fraction converter"><FractionConverter /></ScientificDesk></div></div></section>
      <section className="reading-example mx-auto max-w-[820px] px-4 py-8 sm:px-6">
        {equivalent ? (
          <><h2>Which denominators can you use?</h2><p>Start with 6/8 and reduce it to 3/4. For a denominator of 20, multiply both terms by 5 to get 15/20. A denominator of 10 would need a numerator of 7.5, so it cannot give the same value with a whole-number numerator. In lowest terms the denominator tells you which multiples work.</p><p><Link href="/what-is-equivalent-to-6-8-fraction">See the equivalent fractions for 6/8</Link> and compare a denominator you choose with the table.</p></>
        ) : (
          <><h2>When should you round a percentage?</h2><p>Three eighths gives exactly 0.375, or 37.5%. One sixth gives 0.1666… and a percentage of 16⅔%. If a question asks for one decimal place, write 16.7%. For the next calculation, keep 1/6: a sixth of 60 is exactly 10, while 16.7% of 60 is 10.02.</p><p>Compare the long division for <Link href="/3-8-as-a-percent-and-decimal">3/8</Link> and <Link href="/1-6-as-a-percent-and-decimal">1/6</Link>.</p></>
        )}
      </section>
      <section className="mx-auto max-w-[1120px] px-4 py-12 sm:px-6 lg:px-8"><h2 className="text-2xl font-bold">Common {title} Guides</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-[#637392]">These benchmark fractions appear often in percentages, measurement, probability, and classroom work.</p><div className="mt-6 grid border-t border-[#d7e2f0]">{popular.map((item, index) => <Link key={hrefFor(item)} href={hrefFor(item)} className={`flex items-center justify-between border-b border-[#d7e2f0] py-4 font-semibold hover:text-[#0967ed] ${index % 2 !== 0 ?"" :""} ${index % 3 !== 0 ?"" :""}`}><span>{equivalent ? `Equivalent to ${item.numerator}/${item.denominator}` : `${item.numerator}/${item.denominator} as a percent`}</span><ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></Link>)}</div></section>
      <section className="border-y border-[#dfe9f6] bg-white">
        <div className="mx-auto max-w-[1120px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-6">
            <div>
              <p className="text-sm font-medium text-[#0967ed]">Full index</p>
              <h2 className="mt-2 text-2xl font-bold">Browse by Denominator</h2>
              <p className="mt-3 max-w-sm leading-7 text-[#5f6f8d]">Open a range, choose a denominator, then select the fraction you want to study.</p>
            </div>
            <div className="divide-y divide-[#d7e2f0] border-y border-[#d7e2f0]">
              {denominatorRanges.map((group, groupIndex) => {
                const entries = [...grouped.entries()].filter(([denominator]) => denominator >= group.min && denominator <= group.max);
                const guideCount = entries.reduce((total, [, items]) => total + items.length, 0);
                return (
                  <details key={group.label} open={groupIndex === 0} className="group py-4">
                    <summary className="cursor-pointer list-none font-bold text-[#071f4a]">
                      <span className="flex items-center justify-between gap-4">
                        <span>{group.label} <span className="ml-2 text-sm font-normal text-[#637392]">{group.range} · {guideCount} guides</span></span>
                        <span className="text-[#0967ed] group-open:rotate-45" aria-hidden="true">+</span>
                      </span>
                    </summary>
                    <div className="mt-5 divide-y divide-[#e4ebf5] border-t border-[#e4ebf5]">
                      {entries.map(([denominator, items]) => (
                        <div key={denominator} className="grid gap-3 py-4 sm:items-start">
                          <p className="text-sm font-semibold text-[#203b67]">Denominator {denominator}</p>
                          <div className="flex flex-wrap gap-x-4 gap-y-2">
                            {items.map((item) => <Link key={hrefFor(item)} href={hrefFor(item)} className="border-b border-[#b8cdec] pb-0.5 text-sm font-semibold text-[#526785] hover:border-[#0967ed] hover:text-[#0967ed]">{item.numerator}/{item.denominator}</Link>)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </details>
                );
              })}
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-[1120px] px-4 py-12 sm:px-6 lg:px-8"><div className="grid gap-8 border-t border-[#d7e2f0] pt-9"><article><p className="text-sm font-medium text-[#0967ed]">Method</p><h2 className="mt-2 text-xl font-bold">How the math works</h2><p className="mt-3 leading-7 text-[#526785]">{equivalent ?"Equivalent fractions represent the same ratio. Multiply or divide the numerator and denominator by the same non-zero number, then verify equality with cross-products." :"A fraction is division. Divide the numerator by the denominator for the decimal, then multiply by 100 and add the percent sign for the percentage."}</p></article><article className="border-l-4 border-[#0967ed] bg-[#f3f7fc] px-6 py-5"><h2 className="text-lg font-bold">Related fraction tool</h2><p className="mt-2 text-sm leading-6 text-[#526785]">Move between equivalent forms and percent-decimal forms without losing the original fraction context.</p><Link href={equivalent ?"/percent-and-decimal" :"/equivalent-fractions"} className="mt-4 inline-flex items-center gap-2 font-bold text-[#0967ed]">{equivalent ?"Percent and Decimal" :"Equivalent Fractions"}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link></article></div></section>
    </main>
    <Footer />
  </div>;
}
