import type { MetadataRoute } from "next";
import { casePages } from "@/content/case-pages";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "monthly", priority: 1 },
    ...casePages.map((p) => ({
      url: `${site.url}/work/${p.slug}/`,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
  ];
}
