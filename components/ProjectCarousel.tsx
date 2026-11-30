"use client";

import { useState, type KeyboardEvent } from "react";
import { projects } from "@/content/projects";
import { projectsCopy as copy } from "@/content/site";
import { ChevronIcon } from "./icons";

const roundBtn =
  "flex size-12 items-center justify-center rounded-full border border-border-strong bg-white hover:bg-z-surface-tint";

export default function ProjectCarousel() {
  const [slide, setSlide] = useState(0);
  const n = projects.length;
  const go = (i: number) => setSlide((i + n) % n);
  const p = projects[slide];

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("input, textarea, select")) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(slide - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(slide + 1);
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={copy.title}
      onKeyDown={onKey}
      className="flex flex-col gap-9"
    >
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div className="flex max-w-[42rem] flex-col gap-3.5">
          <p className="eyebrow text-z-dark-teal">{copy.eyebrow}</p>
          <h2 className="m-0 text-[clamp(28px,3.1vw,40px)] leading-[1.1] font-medium tracking-[-0.01em]">
            {copy.title}
          </h2>
        </div>
        <div className="flex items-center gap-2.5">
          <button type="button" onClick={() => go(slide - 1)} aria-label={copy.prev} className={roundBtn}>
            <ChevronIcon dir="left" />
          </button>
          <span className="min-w-16 text-center text-[15px] text-ink-500">
            {slide + 1} of {n}
          </span>
          <button type="button" onClick={() => go(slide + 1)} aria-label={copy.next} className={roundBtn}>
            <ChevronIcon dir="right" />
          </button>
        </div>
      </div>

      <article
        aria-live="polite"
        aria-roledescription="slide"
        aria-label={`${slide + 1} of ${n}`}
        className="flex flex-wrap overflow-hidden rounded-[28px] border border-border-subtle bg-white"
      >
        <div className="ro-dots relative flex min-h-80 flex-[1_1_380px] items-center justify-center overflow-hidden bg-z-black p-8">
          <svg
            aria-hidden="true"
            width="100%"
            height="100%"
            viewBox="0 0 400 320"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0"
          >
            <path
              d="M20 260L110 210L200 250L290 190L380 230M110 210L150 120L260 90L290 190M20 60L150 120"
              stroke="rgba(98,215,184,0.25)"
              strokeWidth="1"
              fill="none"
            />
            <path
              className="ro-flow"
              d="M20 260L110 210L150 120L260 90L290 190L380 230"
              stroke="#62d7b8"
              strokeWidth="1.5"
              fill="none"
              opacity="0.6"
            />
            <circle cx="110" cy="210" r="4" fill="#62d7b8" />
            <circle className="ro-pulse" cx="150" cy="120" r="5" fill="#a5c6ff" />
            <circle cx="260" cy="90" r="4" fill="#ffcb99" />
            <circle
              className="ro-pulse"
              cx="290"
              cy="190"
              r="5"
              fill="#27bbaf"
              style={{ animationDelay: "1s" }}
            />
            <circle cx="200" cy="250" r="3" fill="#62d7b8" />
          </svg>
          <div className="relative w-full max-w-[400px] overflow-hidden rounded-2xl border border-[rgba(98,215,184,0.25)] bg-z-dark-green">
            <div aria-hidden="true" className="flex gap-1.5 border-b border-white/10 px-3.5 py-3">
              <span className="size-[9px] rounded-full bg-z-light-orange" />
              <span className="size-[9px] rounded-full bg-z-light-teal" />
              <span className="size-[9px] rounded-full bg-z-light-blue" />
            </div>
            <pre className="m-0 px-[18px] pt-[18px] pb-5 font-mono text-[13.5px] leading-[1.8] whitespace-pre-wrap text-z-white-green">
              {p.code}
            </pre>
          </div>
        </div>
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4 p-[clamp(24px,3vw,44px)]">
          <span className="text-[14px] text-ink-500">{p.when}</span>
          <h3 className="m-0 text-[28px] leading-[1.15] font-medium tracking-[-0.01em]">{p.title}</h3>
          <div className="rounded-[14px] bg-z-surface-tint px-4 py-3.5">
            <p className="eyebrow text-z-dark-teal">{copy.problem}</p>
            <p className="mt-1 mb-0 text-[16px]">{p.problem}</p>
          </div>
          <p className="m-0 text-[16px] text-ink-700">{p.body}</p>
          <p className="m-0 font-mono text-[13px] text-ink-500">{p.stack}</p>
        </div>
      </article>

      <div role="group" aria-label={copy.dotsLabel} className="flex justify-center gap-1">
        {projects.map((proj, i) => {
          const on = i === slide;
          return (
            <button
              key={proj.title}
              type="button"
              onClick={() => go(i)}
              aria-label={`Project ${i + 1} of ${n}`}
              aria-current={on ? "true" : undefined}
              className="flex size-11 items-center justify-center border-0 bg-transparent"
            >
              <span
                className={`h-2 rounded-full transition-[width] duration-200 ${on ? "w-7 bg-z-dark-green" : "w-2 bg-ink-300"}`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
