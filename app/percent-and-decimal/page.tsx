import { fractionExamplesRevision } from "@/data/fraction-examples";
import type { Metadata } from "next";
import { FractionHubPage } from "@/components/fractions/fraction-hub-page";
import { StructuredData } from "@/components/seo/structured-data";
import { breadcrumbStructuredData, collectionPageStructuredData, webPageStructuredData, createMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return createMetadata({
    title: "Fraction to Percent and Decimal Converter | Calculus Solver",
    description: "Convert a fraction into a decimal and percent. Compare terminating and repeating results, see when to round, and browse worked conversions by denominator.",
    path: "/percent-and-decimal",
    keywords: ["fraction to percent", "fraction to decimal", "percent and decimal converter"]
  });
}

export default function PercentAndDecimalPage(): React.JSX.Element {
  const description = "Convert a fraction into a decimal and percent. Compare terminating and repeating results, see when to round, and browse worked conversions by denominator.";
  return <><StructuredData data={[webPageStructuredData({ name: "Percent and Decimal", description, path: "/percent-and-decimal", updatedAt: fractionExamplesRevision }), breadcrumbStructuredData([{ name: "Home", path: "/" }, { name: "Percent and Decimal", path: "/percent-and-decimal" }]), collectionPageStructuredData([{ name: "Equivalent Fractions", path: "/equivalent-fractions", description: "Find and verify equivalent fractions." }], { name: "Percent and Decimal", description, path: "/percent-and-decimal" })]} /><FractionHubPage family="percent-decimal" /></>;
}
