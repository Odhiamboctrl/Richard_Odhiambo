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

// Below 1024px the header compacts to two rows: logo with the CTA, then one horizontally
// scrolling row of links. From 1024px up it is the designed single row.
const navMobile =
  "ro-noscrollbar order-last -mx-[clamp(20px,4vw,48px)] flex w-[calc(100%+2*clamp(20px,4vw,48px))] flex-nowrap items-center overflow-x-auto px-[clamp(20px,4vw,48px)] whitespace-nowrap lg:order-none lg:mx-0 lg:w-auto lg:flex-wrap lg:overflow-visible lg:px-0";
const ctaMobile =
  "flex-none rounded-full bg-z-dark-green px-4 py-2 text-[14px] font-medium text-white no-underline hover:bg-z-dark-teal hover:text-white lg:hidden";
const ctaDesktop = `${cta} hidden lg:inline-flex`;

/** Sticky header. Home shows section anchors; case studies show the three case pages. */
export default function SiteHeader({ current }: { current?: string }) {
  const onHome = current === undefined;
  return (
    <header className="sticky top-0 z-20 border-b border-border-subtle bg-white/[0.86] backdrop-blur-md">
      <div className="ro-container flex flex-wrap items-center justify-between gap-x-6 gap-y-1 pt-3 pb-1 lg:gap-y-2.5 lg:py-3.5">
        {/* Row 1 on small screens: logo and CTA side by side. display: contents from lg up. */}
        <div className="flex w-full items-center justify-between gap-3 lg:contents">
          {/* Plain anchor on home: a next/link to "#top" would prefetch the page it is already on. */}
          <HomeLink
            onHome={onHome}
            className="flex min-w-0 items-center gap-3 text-z-dark-green no-underline hover:text-z-dark-green"
          >
            {/* Logo: Richard's photo in the 40px tile (decorative; the name sits beside it). */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBasePath("/images/richard-avatar.jpg")}
              alt=""
              width={40}
              height={40}
              className="size-10 flex-none rounded-xl bg-z-dark-green object-cover"
            />
            <span className="flex min-w-0 flex-col leading-[1.2]">
              <span className="text-[16px] font-semibold">{site.name}</span>
              <span className="text-[13px] text-ink-500">{site.role}</span>
            </span>
          </HomeLink>
          {onHome ? (
            <a href={navCta.href} className={ctaMobile}>
              {navCta.label}
            </a>
          ) : (
            <Link href="/#contact" className={ctaMobile}>
              {caseStudyCopy.contact}
            </Link>
          )}
        </div>
        {onHome ? (
          <nav aria-label="Main" className={`${navMobile} gap-x-[22px] gap-y-0.5 text-[15px]`}>
            {nav.map((n) => (
              <a key={n.href} href={n.href} className={linkBase}>
                {n.label}
              </a>
            ))}
            <a href={navCta.href} className={ctaDesktop}>
              {navCta.label}
            </a>
          </nav>
        ) : (
          <nav aria-label={caseStudyCopy.navLabel} className={`${navMobile} gap-x-5 gap-y-0.5 text-[15px]`}>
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
            <Link href="/#contact" className={ctaDesktop}>
              {caseStudyCopy.contact}
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
