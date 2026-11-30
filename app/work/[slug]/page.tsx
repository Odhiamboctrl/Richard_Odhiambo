import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/CaseStudyPage";
import { casePages, getCasePage } from "@/content/case-pages";
import { ogImage } from "@/lib/seo";

// Static export: only the three case studies exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return casePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const page = getCasePage((await params).slug);
  if (!page) return {};
  return {
    title: { absolute: page.docTitle },
    description: page.lead,
    alternates: { canonical: `work/${page.slug}/` },
    openGraph: {
      title: page.title,
      description: page.lead,
      url: `work/${page.slug}/`,
      type: "article",
      images: [ogImage],
    },
    twitter: { card: "summary_large_image", title: page.title, description: page.lead, images: [ogImage] },
  };
}

export default async function Page({ params }: PageProps<"/work/[slug]">) {
  const page = getCasePage((await params).slug);
  if (!page) notFound();
  return <CaseStudyPage page={page} />;
}
