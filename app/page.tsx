import About from "@/components/About";
import CaseStudyCards from "@/components/CaseStudyCard";
import ContactSection from "@/components/ContactSection";
import ExperienceExplorer from "@/components/ExperienceExplorer";
import FactsMarquee from "@/components/FactsMarquee";
import Hero from "@/components/Hero";
import ProjectCarousel from "@/components/ProjectCarousel";
import SiteHeader from "@/components/SiteHeader";
import SystemsMap from "@/components/SystemsMap";
import Values from "@/components/Values";
import { cases } from "@/content/cases";
import { casesCopy, systemsCopy } from "@/content/site";

const h2 = "m-0 text-[clamp(28px,3.1vw,40px)] leading-[1.1] font-medium tracking-[-0.01em]";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <FactsMarquee />
        <About />
        <ExperienceExplorer />

        <section
          id="case-studies"
          className="ro-container flex scroll-mt-28 flex-col gap-10 py-28 lg:scroll-mt-20"
        >
          <div className="flex max-w-[44rem] flex-col gap-3.5">
            <p className="eyebrow text-z-dark-teal">{casesCopy.eyebrow}</p>
            <h2 className={h2}>{casesCopy.title}</h2>
            <p className="m-0 text-ink-700">{casesCopy.lead}</p>
          </div>
          <CaseStudyCards cases={cases} />
        </section>

        <section id="systems" className="ro-dots-light scroll-mt-28 bg-z-white-purple lg:scroll-mt-20">
          <div className="ro-container flex flex-col gap-10 py-28">
            <div className="flex max-w-[44rem] flex-col gap-3.5">
              <p className="eyebrow text-z-dark-teal">{systemsCopy.eyebrow}</p>
              <h2 className={h2}>{systemsCopy.title}</h2>
              <p className="m-0 text-ink-700">{systemsCopy.lead}</p>
            </div>
            <SystemsMap />
          </div>
        </section>

        <section id="projects" className="ro-container scroll-mt-28 py-28 lg:scroll-mt-20">
          <ProjectCarousel />
        </section>

        <Values />
        <ContactSection />
      </main>
    </>
  );
}
