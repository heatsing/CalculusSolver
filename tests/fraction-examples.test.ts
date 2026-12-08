import { describe, expect, it } from "vitest";
import { fractionExamples, fractionExamplesRevision } from "@/data/fraction-examples";
import { equivalentFractionSlug, fractionIndexable, fractionPageMetadata, fractionRevision, getFractionPage, percentDecimalSlug } from "@/data/fraction-pages";
import { sitemapGroups } from "@/lib/sitemap";

describe("fraction examples and sitemap groups", () => {
  it("publishes each example in the right group with a distinct lesson and current metadata", () => {
    const groups = sitemapGroups();
    const headings = new Set<string>();
    const questions = new Set<string>();
    for (const family of ["equivalent-fractions", "percent-decimal"] as const) {
      const equivalent = family === "equivalent-fractions";
      const group = equivalent ? groups.equivalents : groups.percentages;
      const slug = equivalent ? equivalentFractionSlug : percentDecimalSlug;
      for (const [key, example] of Object.entries(fractionExamples[family])) {
        const [numerator, denominator] = key.split("/").map(Number);
        const route = getFractionPage(slug({ numerator, denominator }))!;
        expect(route.family).toBe(family);
        expect(fractionIndexable(route.candidate)).toBe(true);
        const meta = fractionPageMetadata(family, route.candidate);
        expect(meta.description).toBe(example.description);
        const entry = group.find((item) => new URL(item.url).pathname === meta.path);
        expect(entry?.lastModified).toEqual(new Date(fractionExamplesRevision));
        expect(headings.has(example.heading)).toBe(false);
        headings.add(example.heading);
        for (const { question } of example.questions) {
          expect(questions.has(question)).toBe(false);
          questions.add(question);
        }
      }
    }
    expect(headings.size).toBeGreaterThanOrEqual(6);
    expect(groups.learning.every((e) => /^\/(guides|examples)\//.test(new URL(e.url).pathname))).toBe(true);
    expect(groups.tools.some((e) => new URL(e.url).pathname === "/calcsolver")).toBe(true);
  });

  it("keeps modification dates unchanged for comparison pages", () => {
    for (const value of ["1-15", "7-4", "3-10"]) {
      for (const slug of [`what-is-equivalent-to-${value}-fraction`, `${value}-as-a-percent-and-decimal`]) {
        const route = getFractionPage(slug)!;
        expect(fractionRevision(route.family, route.candidate)).toBe("2026-12-08");
      }
    }
  });
});
