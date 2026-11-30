import Link from "next/link";
import type { ReactNode } from "react";
import { casePages } from "@/content/case-pages";
import { caseStudyCopy, nav, navCta, site } from "@/content/site";
import { withBasePath } from "@/lib/paths";

const linkBase = "py-2.5 text-z-dark-green no-underline hover:text-z-dark-teal";
const cta =
  "rounded-full bg-z-dark-green px-[18px] py-2.5 font-medium text-white no-underline hover:bg-z-dark-teal hover:text-white";

function HomeLink({
  onHome,
  className,
  children,
}: {
  onHome: boolean;
  className: string;
  children: ReactNode;
}) {
  return onHome ? (
    <a href="#top" className={className}>
      {children}
    </a>
  ) : (
    <Link href="/" className={className}>
      {children}
    </Link>
  );
}

/** Sticky header. Home shows section anchors; case studies show the three case pages. */
export default function SiteHeader({ current }: { current?: string }) {
  const onHome = current === undefined;
  return (
    <header className="sticky top-0 z-20 border-b border-border-subtle bg-white/[0.86] backdrop-blur-md">
      <div className="ro-container flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 py-3.5">
        {/* Plain anchor on home: a next/link to "#top" would prefetch the page it is already on. */}
        <HomeLink
          onHome={onHome}
          className="flex items-center gap-3 text-z-dark-green no-underline hover:text-z-dark-green"
        >
          {/* Logo: Richard's photo in the 40px tile (decorative; the name sits beside it). */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath("/images/richard-avatar.jpg")}
            alt=""
            width={40}
            height={40}
            className="size-10 rounded-xl bg-z-dark-green object-cover"
          />
          <span className="flex flex-col leading-[1.2]">
            <span className="text-[16px] font-semibold">{site.name}</span>
            <span className="text-[13px] text-ink-500">{site.role}</span>
          </span>
        </HomeLink>
        {onHome ? (
          <nav aria-label="Main" className="flex flex-wrap items-center gap-x-[22px] gap-y-0.5 text-[15px]">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className={linkBase}>
                {n.label}
              </a>
            ))}
            <a href={navCta.href} className={cta}>
              {navCta.label}
            </a>
          </nav>
        ) : (
          <nav
            aria-label={caseStudyCopy.navLabel}
            className="flex flex-wrap items-center gap-x-5 gap-y-0.5 text-[15px]"
          >
            {casePages.map((p) => {
              const here = p.slug === current;
              return (
                <Link
                  key={p.slug}
                  href={`/work/${p.slug}/`}
                  aria-current={here ? "page" : undefined}
                  className={`${linkBase} border-b-2 ${here ? "border-z-teal font-semibold" : "border-transparent"}`}
                >
                  {p.navLabel}
                </Link>
              );
            })}
            <Link href="/#contact" className={cta}>
              {caseStudyCopy.contact}
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
