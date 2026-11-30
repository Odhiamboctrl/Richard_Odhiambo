import { contact, footer, site } from "@/content/site";
import { withBasePath } from "@/lib/paths";
import ContactForm from "./ContactForm";

const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;
const outline =
  "inline-flex min-h-11 items-center rounded-full border border-white/40 px-[18px] text-white no-underline hover:bg-white/10 hover:text-white";

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-28 overflow-hidden bg-z-black text-white lg:scroll-mt-20"
    >
      <div aria-hidden="true" className="ro-dots pointer-events-none absolute inset-0" />
      <svg
        aria-hidden="true"
        width="100%"
        height="100%"
        viewBox="0 0 1440 640"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0"
      >
        <path
          d="M760 80L940 160L1120 90L1300 200L1380 380M940 160L1000 340L1180 420L1300 200M1000 340L860 480L1060 560L1180 420M860 480L700 400"
          stroke="rgba(98,215,184,0.2)"
          strokeWidth="1"
          fill="none"
        />
        <path
          className="ro-flow"
          d="M700 400L860 480L1000 340L940 160L1120 90L1300 200L1380 380"
          stroke="#62d7b8"
          strokeWidth="1.5"
          fill="none"
          opacity="0.6"
        />
        <circle cx="940" cy="160" r="5" fill="#62d7b8" />
        <circle className="ro-pulse" cx="1120" cy="90" r="4" fill="#ffcb99" />
        <circle cx="1300" cy="200" r="5" fill="#a5c6ff" />
        <circle
          className="ro-pulse"
          cx="1000"
          cy="340"
          r="6"
          fill="#27bbaf"
          style={{ animationDelay: ".8s" }}
        />
        <circle cx="1180" cy="420" r="4" fill="#62d7b8" />
        <circle cx="860" cy="480" r="4" fill="#a5c6ff" />
        <circle
          className="ro-pulse"
          cx="1060"
          cy="560"
          r="4"
          fill="#62d7b8"
          style={{ animationDelay: "1.5s" }}
        />
      </svg>

      <div className="relative ro-container flex flex-wrap gap-14 pt-28 pb-12">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-[18px]">
          <p className="eyebrow text-z-light-green">{contact.eyebrow}</p>
          <h2 className="m-0 text-[clamp(32px,4vw,52px)] leading-[1.08] font-medium tracking-[-0.02em] text-white">
            {contact.title}
          </h2>
          <p className="m-0 max-w-[30rem] text-ink-100">{contact.lead}</p>
          <div className="flex flex-col gap-1.5 pt-2">
            <span className="text-[14px] text-z-light-green">{contact.emailPrompt}</span>
            <a
              href={`mailto:${site.email}`}
              className="text-[20px] font-medium break-all text-white hover:text-z-light-green"
            >
              {site.email}
            </a>
          </div>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <a href={site.linkedin} className={outline} rel="me noopener" target="_blank">
              {contact.linkedin}
            </a>
            <a href={withBasePath("/cv.pdf")} className={outline} download="Richard-Odhiambo-CV.pdf">
              {contact.cv}
            </a>
          </div>
        </div>
        {FORMSPREE_ID && (
          <div className="min-w-0 flex-[1_1_420px] rounded-[28px] bg-white p-[clamp(24px,3vw,36px)] text-z-dark-green">
            <ContactForm formId={FORMSPREE_ID} />
          </div>
        )}
      </div>

      <div className="relative ro-container flex flex-wrap justify-between gap-3 border-t border-white/14 pt-6 pb-10 text-[14px] text-ink-100">
        <span>{footer.line}</span>
        <span>{footer.credit}</span>
      </div>
    </section>
  );
}
