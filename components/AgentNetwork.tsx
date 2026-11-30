// SVG networks copied from the design heroes. Server component: static markup, CSS-animated.

function HomeNetwork() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice">
      <path
        d="M120 140L300 90M120 140L260 300M300 90L480 200M260 300L480 200M480 200L620 80M480 200L700 330M620 80L900 150M700 330L900 150M900 150L1040 280M900 150L1200 120M1040 280L1320 320M1200 120L1320 320M1040 280L1100 520M1100 520L860 560M860 560L700 330M860 560L560 600M560 600L300 620M300 620L140 460M140 460L260 300M1320 320L1100 520"
        stroke="rgba(98,215,184,0.22)"
        strokeWidth="1"
        fill="none"
      />
      <g stroke="#62d7b8" strokeWidth="1.5" fill="none" opacity="0.7">
        <path className="ro-flow" d="M120 140L260 300L480 200L700 330L900 150L1200 120L1320 320" />
        <path
          className="ro-flow"
          d="M300 90L480 200L620 80L900 150L1040 280L1100 520L860 560"
          style={{ animationDuration: "8s" }}
        />
        <path
          className="ro-flow"
          d="M140 460L300 620L560 600L860 560L700 330"
          style={{ animationDuration: "7s" }}
        />
      </g>
      <circle cx="120" cy="140" r="4" fill="#62d7b8" />
      <circle cx="300" cy="90" r="3" fill="#a5c6ff" />
      <circle className="ro-pulse" cx="260" cy="300" r="5" fill="#27bbaf" />
      <circle cx="480" cy="200" r="6" fill="#62d7b8" />
      <circle cx="620" cy="80" r="3" fill="#ffcb99" />
      <circle className="ro-pulse" cx="700" cy="330" r="5" fill="#a5c6ff" style={{ animationDelay: ".9s" }} />
      <circle cx="900" cy="150" r="6" fill="#62d7b8" />
      <circle cx="1040" cy="280" r="4" fill="#27bbaf" />
      <circle
        className="ro-pulse"
        cx="1200"
        cy="120"
        r="5"
        fill="#ffcb99"
        style={{ animationDelay: "1.6s" }}
      />
      <circle cx="1320" cy="320" r="4" fill="#62d7b8" />
      <circle cx="1100" cy="520" r="5" fill="#a5c6ff" />
      <circle className="ro-pulse" cx="860" cy="560" r="4" fill="#62d7b8" style={{ animationDelay: ".4s" }} />
      <circle cx="560" cy="600" r="3" fill="#27bbaf" />
      <circle cx="300" cy="620" r="4" fill="#a5c6ff" />
      <circle cx="140" cy="460" r="3" fill="#62d7b8" />
    </svg>
  );
}

function CaseNetwork({ accent }: { accent: string }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 1440 620" preserveAspectRatio="xMidYMid slice">
      <path
        d="M860 90L1020 170L1180 110L1340 210M1020 170L1060 330L1240 380L1340 210M1060 330L920 450L1120 520L1240 380M920 450L760 380L860 90"
        stroke="rgba(98,215,184,0.22)"
        strokeWidth="1"
        fill="none"
      />
      <path
        className="ro-flow"
        d="M760 380L920 450L1060 330L1020 170L1180 110L1340 210L1240 380L1120 520"
        stroke={accent}
        strokeWidth="1.5"
        fill="none"
        opacity="0.7"
      />
      <circle cx="860" cy="90" r="4" fill="#62d7b8" />
      <circle className="ro-pulse" cx="1020" cy="170" r="6" fill={accent} />
      <circle cx="1180" cy="110" r="4" fill="#ffcb99" />
      <circle cx="1340" cy="210" r="5" fill="#a5c6ff" />
      <circle
        className="ro-pulse"
        cx="1060"
        cy="330"
        r="6"
        fill="#27bbaf"
        style={{ animationDelay: ".9s" }}
      />
      <circle cx="1240" cy="380" r="4" fill="#62d7b8" />
      <circle cx="920" cy="450" r="4" fill="#a5c6ff" />
      <circle
        className="ro-pulse"
        cx="1120"
        cy="520"
        r="4"
        fill={accent}
        style={{ animationDelay: "1.5s" }}
      />
      <circle cx="760" cy="380" r="3" fill="#62d7b8" />
    </svg>
  );
}

/** Network layer with pointer parallax (driven by --px/--py set on the ambience root). */
export default function AgentNetwork({ variant, accent }: { variant: "home" | "case"; accent?: string }) {
  return (
    <div
      aria-hidden="true"
      className="ro-parallax pointer-events-none absolute -inset-[30px]"
      style={{
        transform: "translate(var(--px, 0px), var(--py, 0px))",
        transition: "transform .4s var(--ease)",
      }}
    >
      {variant === "home" ? <HomeNetwork /> : <CaseNetwork accent={accent ?? "#62d7b8"} />}
    </div>
  );
}
