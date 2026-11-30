"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { useMediaQuery } from "@/lib/useMediaQuery";
import type { Credential } from "@/content/experience";
import { arc, certifications, courses, education, roles } from "@/content/experience";
import { experienceCopy as copy } from "@/content/site";
import { CheckIcon } from "./icons";

function CredentialCard({
  title,
  items,
  stacked,
}: {
  title: string;
  items: Credential[];
  stacked?: boolean;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-[20px] border border-border-subtle bg-white p-6">
      <h3 className="m-0 text-[18px] font-medium">{title}</h3>
      <ul className={`m-0 flex list-none flex-col p-0 text-[15px] ${stacked ? "gap-2.5" : "gap-2"}`}>
        {items.map((c) => (
          <li key={c.name} className={stacked ? "flex flex-col" : "flex justify-between gap-3"}>
            <span>{c.name}</span>
            <span className={`text-ink-500 ${stacked ? "" : "text-right"}`}>{c.by}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ExperienceExplorer() {
  const [idx, setIdx] = useState(0);
  const wide = useMediaQuery("(min-width: 960px)", true);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const role = roles[idx];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    let to: number | null = null;
    // Up/down in the column layout, left/right when the roles form a row on narrow screens.
    if (e.key === "ArrowDown" || e.key === "ArrowRight") to = (i + 1) % roles.length;
    else if (e.key === "ArrowUp" || e.key === "ArrowLeft") to = (i - 1 + roles.length) % roles.length;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = roles.length - 1;
    if (to === null) return;
    e.preventDefault();
    setIdx(to);
    tabs.current[to]?.focus();
  };

  return (
    <section
      id="experience"
      className="ro-dots-light scroll-mt-28 border-y border-border-subtle bg-z-surface-tint lg:scroll-mt-20"
    >
      <div className="ro-container flex flex-col gap-9 pt-24 pb-[104px]">
        <div className="flex max-w-[42rem] flex-col gap-3.5">
          <p className="eyebrow text-z-dark-teal">{copy.eyebrow}</p>
          <h2 className="m-0 text-[clamp(28px,3.1vw,40px)] leading-[1.1] font-medium tracking-[-0.01em]">
            {copy.title}
          </h2>
          <p className="m-0 text-ink-700">{copy.lead}</p>
        </div>

        <ol
          aria-label={copy.arcLabel}
          className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-2 p-0"
        >
          {arc.map((a, i) => {
            const on = i === role.stage;
            const past = i < role.stage;
            return (
              <li
                key={a.name}
                aria-current={on ? "step" : undefined}
                className={`flex flex-col gap-1.5 rounded-2xl border px-4 py-3.5 ${
                  on
                    ? "border-z-black bg-z-black text-white"
                    : "border-border-default bg-white text-z-dark-green"
                }`}
              >
                <span className={`font-mono text-[12px] ${on ? "text-z-light-green" : "text-ink-500"}`}>
                  {a.years}
                </span>
                <span className="text-[16px] font-medium">{a.name}</span>
                <span
                  className={`h-1 rounded-full ${on ? "bg-z-light-teal" : past ? "bg-z-teal" : "bg-ink-100"}`}
                />
              </li>
            );
          })}
        </ol>

        <div className="flex flex-wrap items-start gap-5">
          <div
            role="tablist"
            aria-label={copy.rolesLabel}
            aria-orientation={wide ? "vertical" : "horizontal"}
            // Narrow screens: one swipeable row of roles so the panel stays close. Wide: the designed column.
            className="ro-noscrollbar -mx-[clamp(20px,4vw,48px)] flex w-[calc(100%+2*clamp(20px,4vw,48px))] min-w-0 snap-x scroll-px-[clamp(20px,4vw,48px)] flex-row gap-2 overflow-x-auto px-[clamp(20px,4vw,48px)] min-[960px]:mx-0 min-[960px]:w-auto min-[960px]:flex-[1_1_300px] min-[960px]:snap-none min-[960px]:flex-col min-[960px]:overflow-visible min-[960px]:px-0"
          >
            {roles.map((r, i) => {
              const on = i === idx;
              return (
                <button
                  key={r.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`role-tab-${r.id}`}
                  aria-selected={on}
                  aria-controls="role-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setIdx(i)}
                  onKeyDown={(e) => onKey(e, i)}
                  className={`flex w-[240px] flex-none snap-start flex-col items-start gap-0.5 rounded-2xl border px-[18px] py-4 text-left min-[960px]:w-auto ${
                    on
                      ? "border-z-dark-green bg-z-dark-green text-white"
                      : "border-border-default bg-white text-z-dark-green hover:border-border-strong"
                  }`}
                >
                  <span className={`text-[13px] ${on ? "text-on-dark-muted" : "text-ink-500"}`}>
                    {r.dates}
                  </span>
                  <span className="text-[17px] leading-[1.3] font-medium">{r.role}</span>
                  <span className={`text-[14px] ${on ? "text-on-dark-muted" : "text-ink-500"}`}>{r.org}</span>
                </button>
              );
            })}
          </div>

          <div
            key={role.id}
            role="tabpanel"
            id="role-panel"
            aria-labelledby={`role-tab-${role.id}`}
            className="ro-fade flex min-w-0 flex-[3_1_560px] flex-col gap-[22px] rounded-[28px] border border-border-subtle bg-white p-[clamp(24px,3vw,40px)]"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <div className="flex flex-col gap-0.5">
                <h3 className="m-0 text-[clamp(24px,2.4vw,30px)] leading-[1.15] font-medium tracking-[-0.01em]">
                  {role.role}
                </h3>
                <p className="m-0 text-ink-700">{role.org}</p>
              </div>
              <p className="m-0 text-[14px] text-ink-500 sm:text-right">
                {role.dates}
                <br />
                {role.place}
              </p>
            </div>
            <p className="m-0 rounded-[14px] bg-z-white-green px-[18px] py-3.5">{role.summary}</p>
            {role.facts.length > 0 && (
              <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-2.5 p-0">
                {role.facts.map((f) => (
                  <li
                    key={f.label}
                    className="flex flex-col gap-0.5 rounded-[14px] bg-z-black px-4 py-3.5 text-white"
                  >
                    <span className="text-[22px] leading-[1.2] font-medium text-z-light-green">
                      {f.value}
                    </span>
                    <span className="text-[13px] leading-[1.35] text-on-dark-muted">{f.label}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-col gap-2.5">
              <h4 className="m-0 text-[17px] font-medium">{copy.didHeading}</h4>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                {role.bullets.map((b) => (
                  <li key={b} className="flex gap-3 text-[16px] leading-[1.55] text-ink-700">
                    <CheckIcon className="mt-[3px] flex-[0_0_18px]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-2.5">
              <h4 className="m-0 text-[17px] font-medium">{copy.toolsHeading}</h4>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {role.tools.map((t) => (
                  <li key={t} className="rounded-full bg-z-white-purple px-3 py-[5px] font-mono text-[13px]">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-4">
          <CredentialCard title={copy.certificationsHeading} items={certifications} />
          <CredentialCard title={copy.coursesHeading} items={courses} />
          <CredentialCard title={copy.educationHeading} items={education} stacked />
        </div>
      </div>
    </section>
  );
}
