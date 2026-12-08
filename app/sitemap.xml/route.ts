import { getServerSideSitemapIndex } from "next-sitemap";
import { siteUrl } from "@/lib/seo";
import { sitemapGroups } from "@/lib/sitemap";

export const dynamic = "force-static";

export function GET() {
  const maps = Object.keys(sitemapGroups()).map((group) => `${siteUrl}/sitemap-${group}.xml`);
  return getServerSideSitemapIndex(maps, { "Content-Type": "application/xml; charset=utf-8" });
}
