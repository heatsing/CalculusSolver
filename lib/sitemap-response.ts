import { getServerSideSitemap } from "next-sitemap";
import { sitemapGroups } from "@/lib/sitemap";

export function sitemapResponse(group: keyof ReturnType<typeof sitemapGroups>) {
  const entries = sitemapGroups()[group].map(({ url, lastModified, changeFrequency, priority }) => ({
    loc: url,
    lastmod: lastModified ? new Date(lastModified).toISOString() : undefined,
    changefreq: changeFrequency,
    priority
  }));
  return getServerSideSitemap(entries, { "Content-Type": "application/xml; charset=utf-8" });
}
