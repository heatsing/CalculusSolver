import { fractionExamplesRevision } from "@/data/fraction-examples";
import type { Metadata } from "next";
import { FractionHubPage } from "@/components/fractions/fraction-hub-page";
import { StructuredData } from "@/components/seo/structured-data";
import { breadcrumbStructuredData, collectionPageStructuredData, webPageStructuredData, createMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return createMetadata({
    title: "Equivalent Fractions Calculator and Guides | Calculus Solver",
    description: "Find fractions with the same value and see which denominators work. Reduce a fraction, build a matching ratio, and verify it by cross-multiplication.",
    path: "/equivalent-fractions",
    keywords: ["equivalent fractions", "equivalent fractions calculator", "fraction equivalents"]
  });
}

export default function EquivalentFractionsPage(): React.JSX.Element {
  const description = "Find fractions with the same value and see which denominators work. Reduce a fraction, build a matching ratio, and verify it by cross-multiplication.";
  return <><StructuredData data={[webPageStructuredData({ name: "Equivalent Fractions", description, path: "/equivalent-fractions", updatedAt: fractionExamplesRevision }), breadcrumbStructuredData([{ name: "Home", path: "/" }, { name: "Equivalent Fractions", path: "/equivalent-fractions" }]), collectionPageStructuredData([{ name: "Percent and Decimal", path: "/percent-and-decimal", description: "Convert fractions to percent and decimal form." }], { name: "Equivalent Fractions", description, path: "/equivalent-fractions" })]} /><FractionHubPage family="equivalent-fractions" /></>;
}
