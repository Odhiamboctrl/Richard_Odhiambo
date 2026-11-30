import Link from "next/link";
import type { CasePage } from "@/content/case-pages";
import { nextCasePage } from "@/content/case-pages";
import { caseStudyCopy as copy, footer } from "@/content/site";
import BuildStepper from "./BuildStepper";
import HeroAmbience from "./HeroAmbience";
import { ArrowIcon } from "./icons";
import SiteHeader from "./SiteHeader";

const eyebrow = "eyebrow text-z-dark-teal";
const h2 = "m-0 text-[clamp(28px,3.1vw,40px)] leading-[1.1] font-medium tracking-[-0.01em]";

export default function CaseStudyPage({ page }: { page: CasePage }) {
  const next = nextCasePage(page.slug);
  return (
    <>
      <SiteHeader current={page.slug} />
      <main>
        {/* 2. Hero */}
        <section id="hero" className="relative overflow-hidden bg-z-black text-white">
          <HeroAmbience variant="case" columns={[page.codeA, page.codeB]} accent={page.accent} />
          <div className="relative z-[2] ro-container flex flex-wrap items-end gap-10 pt-24 pb-[104px]">
            <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-[22px]">
              <Link
                href="/#case-studies"
                className="inline-flex min-h-11 items-center self-start text-[15px] text-z-light-green hover:text-white"
              >
                {copy.back}
              </Link>
              <p className="eyebrow text-z-light-green">{page.eyebrow}</p>
              <h1 className="m-0 max-w-[20ch] text-[clamp(36px,4.4vw,60px)] leading-[1.06] font-medium tracking-[-0.02em] text-balance text-white">
                {page.title}
              </h1>
              <p className="m-0 max-w-[38rem] text-[19px] text-ink-100">{page.lead}</p>
            </div>
            <dl className="m-0 grid flex-[1_1_300px] grid-cols-2 gap-x-5 gap-y-4 rounded-[20px] border border-[rgba(98,215,184,0.25)] bg-[rgba(28,74,77,0.85)] px-[26px] py-6 text-[16px]">
              {page.meta.map((m) => (
                <div key={m.k}>
                  <dt className="text-[14px] text-ink-300">{m.k}</dt>
                  <dd className="mt-0.5 mb-0 ml-0 font-medium">{m.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* 3. Stats strip */}
        <section className="border-b border-border-subtle bg-z-white-green">
          <ul className="m-0 ro-container grid list-none grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-3 py-7">
            {page.stats.map((s) => (
              <li key={s.label} className="flex flex-col gap-0.5 rounded-2xl bg-white px-5 py-[18px]">
                <span className="text-[26px] leading-[1.2] font-medium">{s.value}</span>
                <span className="text-[14px] text-ink-700">{s.label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Problem and constraints */}
        <section className="ro-dots-light bg-white">
          <div className="ro-container grid grid-cols-[repeat(auto-fit,minmax(min(320px,100%),1fr))] gap-5 py-24">
            {[
              { label: copy.problem, text: page.problem },
              { label: copy.constraints, text: page.constraints },
            ].map((b) => (
              <div
                key={b.label}
                className="flex flex-col gap-2.5 rounded-[28px] border border-[rgba(28,74,77,0.10)] bg-white p-[clamp(24px,3vw,36px)]"
              >
                <p className={eyebrow}>{b.label}</p>
                <p className="m-0 text-[19px] leading-[1.55]">{b.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Build stepper */}
        <section className="border-t border-border-subtle bg-z-surface-tint">
          <div className="ro-container flex flex-col gap-6 py-24">
            <div className="flex max-w-[44rem] flex-col gap-2.5">
              <p className={eyebrow}>{copy.stepperEyebrow}</p>
              <h2 className={h2}>{copy.stepperTitle}</h2>
              <p className="m-0 text-ink-700">{copy.stepperLead}</p>
            </div>
            <BuildStepper stages={page.stages} />
          </div>
        </section>

        {/* 6. Outputs band */}
        <section className="relative overflow-hidden bg-z-dark-green text-white">
          <div aria-hidden="true" className="ro-dots pointer-events-none absolute inset-0" />
          <svg
            aria-hidden="true"
            width="100%"
            height="100%"
            viewBox="0 0 1440 520"
            preserveAspectRatio="xMidYMid slice"
            className="pointer-events-none absolute inset-0"
          >
            <path
              d="M0 420L220 360L420 400L640 330L860 380L1080 300L1300 350L1440 310"
              stroke="rgba(98,215,184,0.2)"
              strokeWidth="1"
              fill="none"
            />
            <path
              className="ro-flow"
              d="M0 420L220 360L420 400L640 330L860 380L1080 300L1300 350L1440 310"
              stroke="#62d7b8"
              strokeWidth="1.5"
              fill="none"
              opacity="0.6"
              style={{ animationDuration: "9s" }}
            />
            <circle cx="220" cy="360" r="4" fill="#62d7b8" />
            <circle className="ro-pulse" cx="640" cy="330" r="5" fill="#ffcb99" />
            <circle cx="1080" cy="300" r="5" fill="#a5c6ff" />
            <circle
              className="ro-pulse"
              cx="1300"
              cy="350"
              r="4"
              fill="#62d7b8"
              style={{ animationDelay: "1s" }}
            />
          </svg>
          <div className="relative ro-container flex flex-col gap-7 py-24">
            <div className="flex max-w-[44rem] flex-col gap-2.5">
              <p className="eyebrow text-z-light-green">{page.outEyebrow}</p>
              <h2 className={`${h2} text-white`}>{page.outTitle}</h2>
            </div>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-3.5">
              {page.outputs.map((o) => (
                <div
                  key={o.name}
                  className="flex flex-col gap-2.5 rounded-[20px] border border-[rgba(98,215,184,0.22)] bg-[rgba(11,31,32,0.72)] p-[26px]"
                >
                  <span className="font-mono text-[13px]" style={{ color: o.color }}>
                    {o.tag}
                  </span>
                  <h3 className="m-0 text-[20px] font-medium text-white">{o.name}</h3>
                  <p className="m-0 text-[15px] text-on-dark-muted">{o.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Evaluation, outcome and lesson */}
        <section className="ro-container flex flex-col gap-5 py-24">
          <p className={eyebrow}>{copy.evalEyebrow}</p>
          <h2 className={h2}>{page.evalTitle}</h2>
          <div
            className="overflow-x-auto rounded-[20px] border border-border-default"
            tabIndex={0}
            role="region"
            aria-label={page.evalTitle}
          >
            <table className="w-full min-w-[640px] border-collapse text-[16px]">
              <thead>
                <tr className="bg-z-black text-left text-white">
                  {copy.evalHeaders.map((h) => (
                    <th key={h} scope="col" className="px-[22px] py-3.5 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {page.evals.map((e) => (
                  <tr key={e.check}>
                    <td className="border-t border-border-subtle px-[22px] py-3.5 font-medium">{e.check}</td>
                    <td className="border-t border-border-subtle px-[22px] py-3.5">{e.appliedTo}</td>
                    <td className="border-t border-border-subtle px-[22px] py-3.5 text-ink-700">{e.how}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4">
            <div className="flex flex-col gap-2.5 rounded-[28px] bg-z-white-green p-[clamp(24px,3vw,36px)]">
              <h3 className="m-0 text-[24px] font-medium">{copy.outcome}</h3>
              <p className="m-0">{page.outcome}</p>
            </div>
            <div className="flex flex-col gap-2.5 rounded-[28px] bg-z-white-purple p-[clamp(24px,3vw,36px)]">
              <h3 className="m-0 text-[24px] font-medium">{copy.lesson}</h3>
              <p className="m-0">{page.lesson}</p>
            </div>
          </div>
        </section>

        {/* 8. Next case study */}
        <section className="px-[clamp(20px,4vw,48px)] pb-24">
          <Link
            href={`/work/${next.slug}/`}
            className="ro-dots mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-5 rounded-[28px] bg-z-black p-[clamp(28px,4vw,48px)] text-white no-underline hover:text-white"
          >
            <span className="flex flex-col gap-1.5">
              <span className="eyebrow text-z-light-green">{copy.next}</span>
              <span className="max-w-[28ch] text-[clamp(24px,2.6vw,34px)] leading-[1.15] font-medium">
                {next.title}
              </span>
            </span>
            <span className="flex size-14 items-center justify-center rounded-full bg-white">
              <ArrowIcon />
            </span>
          </Link>
        </section>
      </main>

      {/* 9. Footer */}
      <footer className="border-t border-border-subtle">
        <div className="ro-container flex flex-wrap justify-between gap-3 pt-6 pb-10 text-[14px] text-ink-500">
          <span>{footer.line}</span>
          <Link href="/">{footer.backHome}</Link>
        </div>
      </footer>
    </>
  );
}
