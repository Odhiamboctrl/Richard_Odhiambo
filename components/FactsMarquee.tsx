import { facts, factsLabel } from "@/content/site";

/** White-green strip scrolling over 48s. The second copy is aria-hidden; static under reduced motion. */
export default function FactsMarquee() {
  return (
    <div
      aria-label={factsLabel}
      role="region"
      className="overflow-hidden border-b border-border-subtle bg-z-white-green"
    >
      <ul className="ro-marq m-0 flex w-max list-none gap-12 py-[18px] pr-12 pl-0 text-[16px] font-medium whitespace-nowrap">
        {facts.map((f) => (
          <li key={f}>{f}</li>
        ))}
        {facts.map((f) => (
          <li key={`dup-${f}`} aria-hidden="true">
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}
