import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
import { calculatorPages } from "@/data/calculator-pages";
import { guides } from "@/data/guides";
import { exampleDetails } from "@/data/example-details";
import { fractionExamplesRevision } from "@/data/fraction-examples";
import { equivalentFractionSlug, fractionRevision, indexableFractionCandidates, percentDecimalSlug } from "@/data/fraction-pages";

const mathContentRevision = "2026-12-08";

const revisedPages = new Set(["/calcsolver", "/percent-and-decimal", "/equivalent-fractions"]);

export function sitemapGroups() {
  const coreRoutes = ["/", "/calcsolver", "/calculus-calculator", "/daily-challenge", "/examples", "/calculators", "/guides", "/about", "/percent-and-decimal", "/equivalent-fractions"];
  const coreEntries: MetadataRoute.Sitemap = coreRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: route === "/daily-challenge" ? undefined : new Date(revisedPages.has(route) ? fractionExamplesRevision : route === "/about" || route === "/guides" ? "2026-12-06" : mathContentRevision),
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
  function fractionEntries(equivalent: boolean): MetadataRoute.Sitemap {
    const slug = equivalent ? equivalentFractionSlug : percentDecimalSlug;
    return indexableFractionCandidates.map((candidate) => ({
      url: `${siteUrl}/${slug(candidate)}`,
      lastModified: new Date(fractionRevision(equivalent ? "equivalent-fractions" : "percent-decimal", candidate)),
      changeFrequency: "monthly",
      priority: candidate.priority === "A" ? 0.75 : 0.65
    }));
  }

  return {
    tools: [...coreEntries, ...calculatorEntries],
    learning: [...guideEntries, ...exampleEntries],
    equivalents: fractionEntries(true),
    percentages: fractionEntries(false)
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(sitemapGroups()).flat();
}
