import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

// Note: a project site's robots.txt is served at /Richard_portfolio/robots.txt, which crawlers
// don't request; it takes effect only on a user site or custom domain. The sitemap link still helps.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
