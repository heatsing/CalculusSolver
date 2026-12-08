import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/api$", "/internal/", "/internal$", "/admin/", "/admin$"]
    },
    sitemap: `${siteUrl}/sitemap.xml`
  };
}
