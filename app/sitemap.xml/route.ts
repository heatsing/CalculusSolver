import { getServerSideSitemap } from "next-sitemap";
import sitemap from "@/lib/sitemap";

export const dynamic = "force-static";

export function GET() {
  const entries = sitemap().map(({ url, lastModified, changeFrequency, priority }) => ({
    loc: url,
    lastmod: lastModified ? new Date(lastModified).toISOString() : undefined,
    changefreq: changeFrequency,
    priority
  }));
  return getServerSideSitemap(entries, { "Content-Type": "application/xml; charset=utf-8" });
}
