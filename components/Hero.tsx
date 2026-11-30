import { hero } from "@/content/site";
import AgentRunConsole from "./AgentRunConsole";
import HeroAmbience from "./HeroAmbience";

const pill = "inline-flex min-h-[50px] items-center rounded-full px-[26px] font-medium no-underline";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-z-black text-white">
      <HeroAmbience variant="home" columns={hero.codeColumns} />
      <div className="relative z-[2] ro-container flex flex-wrap items-center gap-14 pt-[104px] pb-28">
        <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-[26px]">
          <p className="eyebrow text-z-light-green">{hero.eyebrow}</p>
          <h1 className="m-0 text-[clamp(44px,5.4vw,72px)] leading-[1.05] font-medium tracking-[-0.022em] text-balance text-white">
            {hero.title}
          </h1>
          <p className="m-0 max-w-[34rem] text-[19px] text-ink-100">{hero.lead}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href={hero.primaryCta.href}
              className={`${pill} bg-white text-z-dark-green hover:text-z-dark-green`}
            >
              {hero.primaryCta.label}
            </a>
            <a
              href={hero.secondaryCta.href}
              className={`${pill} border border-white/45 text-white hover:bg-white/10 hover:text-white`}
            >
              {hero.secondaryCta.label}
            </a>
          </div>
          <dl className="mt-2.5 mb-0 flex flex-wrap gap-x-9 gap-y-3.5 border-t border-white/14 pt-[22px]">
            {hero.facts.map((f) => (
              <div key={f.term}>
                <dt className="text-[13px] text-ink-300">{f.term}</dt>
                <dd className="m-0 text-[18px] font-medium">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <AgentRunConsole />
      </div>
    </section>
  );
}
