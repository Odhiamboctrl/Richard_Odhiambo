import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudyPage from "@/components/CaseStudyPage";
import { casePages, getCasePage } from "@/content/case-pages";

// Static export: only the three case studies exist.
export const dynamicParams = false;

export function generateStaticParams() {
  return casePages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const page = getCasePage((await params).slug);
  if (!page) return {};
  return {
    title: `Case study: ${page.title}`,
    description: page.lead,
    alternates: { canonical: `/work/${page.slug}/` },
    openGraph: { title: page.title, description: page.lead, url: `/work/${page.slug}/`, type: "article" },
    twitter: { title: page.title, description: page.lead },
  };
}

export default async function Page({ params }: PageProps<"/work/[slug]">) {
  const page = getCasePage((await params).slug);
  if (!page) notFound();
  return <CaseStudyPage page={page} />;
}
