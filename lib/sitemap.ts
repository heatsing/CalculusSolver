import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { calculatorPages } from "@/data/calculator-pages";
import { guides } from "@/data/guides";
import { exampleDetails } from "@/data/example-details";
import { equivalentFractionSlug, indexableFractionCandidates, percentDecimalSlug } from "@/data/fraction-pages";

const mathContentRevision = "2026-12-08";

export default function sitemap(): MetadataRoute.Sitemap {
  const coreRoutes = ["/", "/calcsolver", "/calculus-calculator", "/daily-challenge", "/examples", "/calculators", "/guides", "/about", "/percent-and-decimal", "/equivalent-fractions"];
  const coreEntries: MetadataRoute.Sitemap = coreRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: route === "/daily-challenge" ? undefined : new Date(route === "/about" || route === "/guides" ? "2026-12-06" : mathContentRevision),
    changeFrequency: route === "/daily-challenge" ? "daily" : "weekly",
    priority: route === "/" ? 1 : route === "/daily-challenge" ? 0.9 : 0.8
  }));
  const calculatorEntries: MetadataRoute.Sitemap = calculatorPages
    .filter((calculator) => calculator.indexable)
    .map((calculator) => ({
      url: `${siteUrl}/${calculator.slug}`,
      lastModified: new Date(calculator.updatedAt),
      changeFrequency: "weekly",
      priority: calculator.seoGrade === "A" ? 0.9 : 0.8
    }));
  const guideEntries: MetadataRoute.Sitemap = guides.map((guide) => ({
    url: `${siteUrl}/guides/${guide.slug}`,
    lastModified: new Date(guide.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8
  }));
  const exampleEntries: MetadataRoute.Sitemap = exampleDetails.map((example) => ({
    url: `${siteUrl}/examples/${example.slug}`,
    lastModified: new Date(example.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8
  }));

  // The inventory is frozen upstream; only its A/B quality tier is submitted for indexing.
  const fractionEntries: MetadataRoute.Sitemap = indexableFractionCandidates.flatMap((candidate) => [
    {
      url: `${siteUrl}/${percentDecimalSlug(candidate)}`,
      lastModified: new Date(mathContentRevision),
      changeFrequency: "monthly" as const,
      priority: candidate.priority === "A" ? 0.75 : 0.65
    },
    {
      url: `${siteUrl}/${equivalentFractionSlug(candidate)}`,
      lastModified: new Date(mathContentRevision),
      changeFrequency: "monthly" as const,
      priority: candidate.priority === "A" ? 0.75 : 0.65
    }
  ]);

  return [...coreEntries, ...calculatorEntries, ...guideEntries, ...exampleEntries, ...fractionEntries];
}
