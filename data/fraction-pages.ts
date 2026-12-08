import { fractionExamples, fractionExamplesRevision } from "@/data/fraction-examples";
import rawCandidates from "@/data/fraction-page-candidates.json";
import generationConfig from "@/data/fraction-page-generation.json";
import publishedFractionKeys from "@/data/fraction-published-keys.json";
import { formatFractionDecimal, formatPercent, fractionToPercent, gcd, simplifyFraction } from "@/lib/fractions";
import { selectPublishableCandidates } from "@/lib/fraction-page-freeze.mjs";

export type FractionFamily = "percent-decimal" | "equivalent-fractions";
export type FractionPriority = "A" | "B" | "C";

export type FractionCandidate = {
  numerator: number;
  denominator: number;
  simplifiedNumerator: number;
  simplifiedDenominator: number;
  decimal: number;
  percent: number;
  priority: FractionPriority;
  score: number;
  pageFamilies: { equivalentFractions: true; percentDecimal: true };
};

/** False stops new thin percent and equivalent-fraction pages. Existing allowlisted URLs still publish. */
export const GENERATE_NEW_THIN_FRACTION_PAGES = generationConfig.generateNewThinPages === true;

export const frozenFractionKeys = publishedFractionKeys;

export function publishableFractionCandidates<T extends Pick<FractionCandidate, "numerator" | "denominator">>(
  candidates: readonly T[],
  generateNew = GENERATE_NEW_THIN_FRACTION_PAGES
): T[] {
  return selectPublishableCandidates(candidates, frozenFractionKeys, generateNew);
}

export const fractionCandidates = publishableFractionCandidates(rawCandidates as FractionCandidate[]);

/**
 * A and B candidates have enough search demand and page-specific value to be
 * indexed. C candidates remain part of the static route inventory so existing
 * URLs keep working, but search engines should not index them.
 */
export function fractionIndexable(candidate: Pick<FractionCandidate, "priority">): boolean {
  return candidate.priority !== "C";
}

export const indexableFractionCandidates = fractionCandidates.filter(fractionIndexable);

export function percentDecimalSlug(item: Pick<FractionCandidate, "numerator" | "denominator">): string {
  return `${item.numerator}-${item.denominator}-as-a-percent-and-decimal`;
}

export function equivalentFractionSlug(item: Pick<FractionCandidate, "numerator" | "denominator">): string {
  return `what-is-equivalent-to-${item.numerator}-${item.denominator}-fraction`;
}

const bySlug = new Map<string, { family: FractionFamily; candidate: FractionCandidate }>();
for (const candidate of fractionCandidates) {
  bySlug.set(percentDecimalSlug(candidate), { family: "percent-decimal", candidate });
  bySlug.set(equivalentFractionSlug(candidate), { family: "equivalent-fractions", candidate });
}

export function getFractionPage(slug: string): { family: FractionFamily; candidate: FractionCandidate } | undefined {
  return bySlug.get(slug);
}

export function getFractionStaticParams(): { slug: string }[] {
  return [...bySlug.keys()].map((slug) => ({ slug }));
}

export function relatedFractionCandidates(candidate: FractionCandidate, count = 6): FractionCandidate[] {
  const sameDenominator = indexableFractionCandidates.filter((item) =>
    item.denominator === candidate.denominator && item.numerator !== candidate.numerator
  );
  const sameValueNeighborhood = indexableFractionCandidates
    .filter((item) => item !== candidate && item.denominator !== candidate.denominator)
    .sort((a, b) => Math.abs(a.decimal - candidate.decimal) - Math.abs(b.decimal - candidate.decimal));
  return [...sameDenominator, ...sameValueNeighborhood]
    .filter((item, index, items) => items.findIndex((entry) => entry.numerator === item.numerator && entry.denominator === item.denominator) === index)
    .slice(0, count);
}

export function fractionRevision(family: FractionFamily, candidate: FractionCandidate): string {
  return fractionExamples[family][`${candidate.numerator}/${candidate.denominator}`]
    ? fractionExamplesRevision : "2026-12-08";
}

export function fractionPageMetadata(family: FractionFamily, candidate: FractionCandidate) {
  const { numerator: n, denominator: d } = candidate;
  const fraction = `${n}/${d}`;
  const simplified = simplifyFraction(n, d);
  const decimal = formatFractionDecimal(n, d);
  const percent = formatPercent(fractionToPercent(n, d));
  const repeating = decimal.includes("…");
  const example = fractionExamples[family][fraction];
  if (family === "percent-decimal") {
    return {
      title: `${fraction} as a Percent and Decimal | Calculus Solver`,
      description: example?.description ?? (repeating
        ? `${fraction} is ${decimal} as a decimal, or about ${percent}. Follow the remainders to see which digits repeat and how to round the percentage.`
        : `${fraction} equals ${decimal}, or exactly ${percent}. Follow ${n} divided by ${d} and check the conversion on a scale of 100.`),
      path: `/${percentDecimalSlug(candidate)}`,
      h1: `${fraction} as a Percent and Decimal`
    };
  }
  const first = `${n * 2}/${d * 2}`;
  const reduced = `${simplified.numerator}/${simplified.denominator}`;
  return {
    title: `What Is Equivalent to ${fraction}? Equivalent Fractions`,
    description: example?.description ?? (fraction === reduced
      ? `${first} and ${n * 3}/${d * 3} both equal ${fraction}. Find a matching denominator, check it by cross-multiplication, and locate the value on a strip.`
      : `${fraction} reduces to ${reduced} and can also be written ${first}. See which denominators work and check each equivalent fraction.`),
    path: `/${equivalentFractionSlug(candidate)}`,
    h1: `What Is Equivalent to ${fraction}?`
  };
}

export function fractionProfile(candidate: FractionCandidate): string {
  const reducible = gcd(candidate.numerator, candidate.denominator) > 1;
  if (candidate.numerator > candidate.denominator) return "improper";
  if (candidate.numerator === candidate.denominator) return "whole";
  if (reducible) return "reducible";
  if (candidate.denominator === 10 || candidate.denominator === 100) return "place-value";
  if (candidate.percent % 5 === 0) return "benchmark";
  return "general";
}
