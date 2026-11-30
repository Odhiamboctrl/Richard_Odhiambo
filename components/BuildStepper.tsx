"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { CasePage } from "@/content/case-pages";
import { caseStudyCopy as copy } from "@/content/site";

/** Five stage tabs and a panel with what the stage does plus its design decision. Defaults to stage 2. */
export default function BuildStepper({ stages }: { stages: CasePage["stages"] }) {
  const [cur, setCur] = useState(1);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = stages[cur];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let to: number | null = null;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") to = (i + 1) % stages.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") to = (i - 1 + stages.length) % stages.length;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = stages.length - 1;
    if (to === null) return;
    e.preventDefault();
    setCur(to);
    tabs.current[to]?.focus();
  };

  return (
    <>
      <div
        role="tablist"
        aria-label={copy.stagesLabel}
        className="grid grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-2.5"
      >
        {stages.map((s, i) => {
          const on = i === cur;
          return (
            <button
              key={s.name}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`stage-tab-${i}`}
              aria-selected={on}
              aria-controls="stage-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setCur(i)}
              onKeyDown={(e) => onKey(e, i)}
              className={`flex min-h-[92px] flex-col items-start justify-center gap-1 rounded-[20px] border px-[18px] py-4 text-left ${
                on
                  ? "border-z-dark-green bg-z-dark-green text-white"
                  : "border-border-default bg-white text-z-dark-green hover:border-border-strong"
              }`}
            >
              <span className={`font-mono text-[12px] ${on ? "text-z-light-green" : "text-ink-500"}`}>
                {copy.stepPrefix} {i + 1}
              </span>
              <span className="text-[18px] font-medium">{s.name}</span>
            </button>
          );
        })}
      </div>
      <div
        key={cur}
        role="tabpanel"
        id="stage-panel"
        aria-labelledby={`stage-tab-${cur}`}
        className="ro-fade flex flex-wrap gap-6 rounded-[28px] border border-border-subtle bg-white p-[clamp(24px,3vw,36px)]"
      >
        <div className="flex flex-[2_1_380px] flex-col gap-2.5">
          <h3 className="m-0 text-[24px] font-medium">{stage.name}</h3>
          <p className="m-0 text-ink-700">{stage.what}</p>
        </div>
        <div className="flex flex-[1_1_280px] flex-col gap-1.5 rounded-2xl bg-z-black px-5 py-[18px] text-white">
          <p className="m-0 font-mono text-[12px] text-z-light-green">{copy.decision}</p>
          <p className="m-0 text-[16px]">{stage.why}</p>
        </div>
      </div>
    </>
  );
}
