// Icons copied from the design markup. Decorative: always aria-hidden.
type P = { className?: string };
const base = {
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  viewBox: "0 0 24 24",
};

export function CheckIcon({ className }: P) {
  return (
    <svg {...base} width="18" height="18" stroke="#27bbaf" strokeWidth="2" className={className}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export function ChevronIcon({ dir, className }: P & { dir: "left" | "right" }) {
  return (
    <svg {...base} width="20" height="20" stroke="#1c4a4d" strokeWidth="1.5" className={className}>
      <path d={dir === "left" ? "M15 18l-6-6 6-6" : "M9 18l6-6-6-6"} />
    </svg>
  );
}

export function ArrowIcon({ className }: P) {
  return (
    <svg {...base} width="22" height="22" stroke="#1c4a4d" strokeWidth="1.5" className={className}>
      <path d="M5 12h14M13 5l7 7-7 7" />
    </svg>
  );
}

export function ValueIcon({ name }: { name: "check" | "shield" | "link" | "lock" }) {
  return (
    <svg {...base} width="28" height="28" stroke="#185f60" strokeWidth="1.5">
      {name === "check" && (
        <>
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
        </>
      )}
      {name === "shield" && <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />}
      {name === "link" && (
        <>
          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
        </>
      )}
      {name === "lock" && (
        <>
          <rect x="3" y="11" width="18" height="11" rx="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </>
      )}
    </svg>
  );
}

export function AgentGlyph() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" className="flex-none">
      <circle cx="20" cy="20" r="18" fill="none" stroke="#62d7b8" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="7" fill="#27bbaf" />
      <path d="M20 2v7M20 31v7M2 20h7M31 20h7" stroke="#62d7b8" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
