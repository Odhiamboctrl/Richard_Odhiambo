import { existsSync } from "node:fs";
import { join } from "node:path";
import { about } from "@/content/site";
import { withBasePath } from "@/lib/paths";

// Resolved at build time: the dashed placeholder shows until the portrait is supplied.
const hasPortrait = existsSync(join(process.cwd(), "public/images/richard-portrait.jpg"));

export default function About() {
  return (
    <section
      id="about"
      className="ro-container flex scroll-mt-28 flex-wrap items-start gap-16 pt-28 pb-[88px] lg:scroll-mt-20"
    >
      <figure className="m-0 flex min-w-0 flex-[1_1_320px] flex-col gap-2.5">
        {hasPortrait ? (
          // Plain <img>: no runtime image optimiser on GitHub Pages; two pre-sized files instead.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={withBasePath("/images/richard-portrait.jpg")}
            srcSet={`${withBasePath("/images/richard-portrait-480.jpg")} 480w, ${withBasePath("/images/richard-portrait.jpg")} 960w`}
            sizes="(max-width: 760px) 100vw, 400px"
            width={960}
            height={1200}
            alt={about.portraitAlt}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] h-auto w-full rounded-[28px] bg-z-white-purple object-cover"
          />
        ) : (
          <div className="flex aspect-[4/5] items-center justify-center rounded-[28px] border-[1.5px] border-dashed border-[#c7d3ec] bg-z-white-purple p-4 text-center text-[15px] text-ink-500">
            {about.portraitPlaceholder}
          </div>
        )}
        <figcaption className="text-[14px] text-ink-500">{about.caption}</figcaption>
      </figure>
      <div className="flex max-w-[44rem] min-w-0 flex-[2_1_520px] flex-col gap-5">
        <p className="eyebrow text-z-dark-teal">{about.eyebrow}</p>
        <h2 className="m-0 text-[clamp(28px,3.1vw,40px)] leading-[1.1] font-medium tracking-[-0.01em]">
          {about.title}
        </h2>
        {about.paragraphs.map((p) => (
          <p key={p} className="m-0">
            {p}
          </p>
        ))}
        <ul className="mt-2 mb-0 flex list-none flex-wrap gap-2 p-0">
          {about.chips.map((c) => (
            <li
              key={c.label}
              className={`rounded-full px-3.5 py-1.5 text-[14px] font-medium ${
                c.tint === "green" ? "bg-z-white-green" : "bg-z-white-purple"
              }`}
            >
              {c.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
