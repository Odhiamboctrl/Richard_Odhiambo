import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import { casePages } from "@/content/case-pages";
import { footer } from "@/content/site";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

// Not in the designs: kept to the site's existing patterns (dark band, eyebrow, pill links).
export default function NotFound() {
  return (
    <>
      <SiteHeader current="" />
      <main className="ro-dots relative bg-z-black text-white">
        <div className="ro-container flex min-h-[60vh] flex-col justify-center gap-6 py-24">
          <p className="eyebrow text-z-light-green">404</p>
          <h1 className="m-0 text-[clamp(36px,4.4vw,60px)] leading-[1.06] font-medium tracking-[-0.02em]">
            Page not found
          </h1>
          <p className="m-0 max-w-[34rem] text-[19px] text-ink-100">
            That page doesn’t exist. Try the home page or one of the case studies.
          </p>
          <ul className="m-0 flex list-none flex-wrap gap-3 p-0">
            <li>
              <Link
                href="/"
                className="inline-flex min-h-11 items-center rounded-full bg-white px-5 font-medium text-z-dark-green no-underline"
              >
                {footer.backHome}
              </Link>
            </li>
            {casePages.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/work/${p.slug}/`}
                  className="inline-flex min-h-11 items-center rounded-full border border-white/40 px-5 text-white no-underline hover:bg-white/10 hover:text-white"
                >
                  {p.navLabel}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
