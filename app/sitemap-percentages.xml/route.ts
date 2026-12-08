import { sitemapResponse } from "@/lib/sitemap-response";

export const dynamic = "force-static";

export function GET() {
  return sitemapResponse("percentages");
}
