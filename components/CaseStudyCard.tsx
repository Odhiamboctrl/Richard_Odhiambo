"use client";

import Link from "next/link";
import { useState } from "react";
import type { CaseSummary } from "@/content/cases";
import { casesCopy as copy } from "@/content/site";

const h4 = "m-0 text-[18px] font-medium";
const body = "m-0 text-[16px] text-ink-700";

function Card({ c, open, onToggle }: { c: CaseSummary; open: boolean; onToggle: () => void }) {
  const detailsId = `case-details-${c.id}`;
  return (
    <article
      className={`flex flex-col gap-[22px] rounded-[28px] border bg-white p-[clamp(24px,3vw,40px)] ${
        open ? "border-z-teal" : "border-border-subtle"
      }`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p className="m-0 text-[14px] text-ink-500">{c.meta}</p>
        <p className="m-0 font-mono text-[13px] text-ink-500">{c.stack}</p>
      </div>
      <h3 className="m-0 max-w-[30ch] text-[clamp(24px,2.4vw,32px)] leading-[1.15] font-medium tracking-[-0.01em]">
        {c.title}
      </h3>
      <p className="m-0 max-w-[46rem] text-ink-700">{c.summary}</p>
      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3 p-0">
        {c.stats.map((s) => (
          <li
            key={s}
            className="rounded-2xl bg-z-white-green px-[18px] py-4 text-[16px] leading-[1.35] font-medium"
          >
            {s}
          </li>
        ))}
      </ul>
      <div
        id={detailsId}
        hidden={!open}
        className="ro-fade grid grid-cols-[repeat(auto-fit,minmax(min(260px,100%),1fr))] gap-x-10 gap-y-7 border-t border-border-default pt-6"
      >
        <div className="flex flex-col gap-1.5">
          <h4 className={h4}>{copy.problem}</h4>
          <p className={body}>{c.problem}</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <h4 className={h4}>{copy.constraints}</h4>
          <p className={body}>{c.constraints}</p>
        </div>
        <div className="col-span-full flex flex-col gap-1.5">
          <h4 className={h4}>{copy.did}</h4>
          <ul className="m-0 flex list-disc flex-col gap-1.5 pl-5 text-[16px] text-ink-700">
            {c.did.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-1.5">
          <h4 className={h4}>{copy.outcome}</h4>
          <p className={body}>{c.outcome}</p>
        </div>
        <div className="flex flex-col gap-1.5">
          <h4 className={h4}>{copy.lesson}</h4>
          <p className={body}>{c.lesson}</p>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={detailsId}
          className="min-h-11 rounded-full border border-border-strong bg-white px-5 text-[15px] font-medium hover:bg-z-surface-tint"
        >
          {open ? copy.close : copy.open}
        </button>
        <Link
          href={`/work/${c.slug}/`}
          className="inline-flex min-h-11 items-center rounded-full bg-z-dark-green px-5 text-[15px] font-medium text-white no-underline hover:bg-z-dark-teal hover:text-white"
        >
          {copy.full}
        </Link>
      </div>
    </article>
  );
}

/** Case study cards; only one summary is open at a time. */
export default function CaseStudyCards({ cases }: { cases: CaseSummary[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  return cases.map((c) => (
    <Card key={c.id} c={c} open={openId === c.id} onToggle={() => setOpenId(openId === c.id ? null : c.id)} />
  ));
}
