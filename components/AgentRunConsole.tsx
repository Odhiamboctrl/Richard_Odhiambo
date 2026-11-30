"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { StepKind } from "@/content/agents";
import { agents } from "@/content/agents";
import { consoleCopy } from "@/content/site";
import { prefersReducedMotion } from "@/lib/useReducedMotion";

const KIND_COLOR: Record<StepKind, string> = {
  // Design used #9fb6b7 (3.97:1 on the step background); ink-100 keeps it grey and passes 4.5:1.
  plan: "#d6e4e4",
  tool: "#a5c6ff",
  compute: "#ffffff",
  eval: "#62d7b8",
  gate: "#ffcb99",
  output: "#b0eed3",
};
const STEP_MS = 800;
const ALL = Number.POSITIVE_INFINITY;

/** Hero console replaying a simplified agent trace. Starts when scrolled into view. */
export default function AgentRunConsole() {
  const [agentIdx, setAgentIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [started, setStarted] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const steps = agents[agentIdx].steps;
  const shown = Math.min(step, steps.length);
  const running = shown < steps.length;

  // Start the first run when the console first scrolls into view.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setStarted(true);
      if (prefersReducedMotion()) setStep(ALL);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Reveal one step every 800ms while running.
  useEffect(() => {
    if (!started || !running) return;
    const t = window.setTimeout(() => setStep((s) => s + 1), STEP_MS);
    return () => window.clearTimeout(t);
  }, [started, running, step]);

  const restart = () => {
    setStarted(true);
    setStep(prefersReducedMotion() ? ALL : 0);
  };
  const pick = (i: number) => {
    setAgentIdx(i);
    restart();
  };
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    const to =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? agents.length - 1
          : (i + delta + agents.length) % agents.length;
    if (!delta && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    pick(to);
    tabs.current[to]?.focus();
  };

  const status = running ? consoleCopy.running : consoleCopy.complete;
  const statusColor = running ? "#ffcb99" : "#62d7b8";

  return (
    <div
      ref={root}
      className="min-w-0 flex-[1_1_420px] overflow-hidden rounded-[28px] border border-[rgba(98,215,184,0.25)] bg-z-dark-green text-white"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/12 px-5 py-4">
        <span className="font-mono text-[13px] text-z-light-green">{consoleCopy.title}</span>
        <span
          className="inline-flex items-center gap-2 text-[13px] font-medium"
          style={{ color: statusColor }}
        >
          <span className="size-2 rounded-full" style={{ background: statusColor }} />
          {status}
        </span>
      </div>
      <div
        role="tablist"
        aria-label={consoleCopy.tablistLabel}
        className="flex flex-wrap gap-1.5 px-5 pt-3.5 pb-1.5"
      >
        {agents.map((a, i) => {
          const on = i === agentIdx;
          return (
            <button
              key={a.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`agent-tab-${a.id}`}
              aria-selected={on}
              aria-controls="agent-run-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => pick(i)}
              onKeyDown={(e) => onTabKey(e, i)}
              className={`min-h-9 rounded-full border px-3.5 text-[14px] font-medium ${
                on ? "border-white bg-white text-z-dark-green" : "border-white/35 bg-transparent text-white"
              }`}
            >
              {a.label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" id="agent-run-panel" aria-labelledby={`agent-tab-${agents[agentIdx].id}`}>
        <ol aria-live="polite" className="m-0 flex min-h-[360px] list-none flex-col gap-2 px-5 pt-3 pb-4">
          {steps.slice(0, shown).map((s, i) => (
            <li
              key={`${agentIdx}-${i}`}
              className="ro-step flex items-start gap-3 rounded-xl bg-step-bg px-3.5 py-2.5"
            >
              <span
                className="flex-[0_0_66px] pt-0.5 font-mono text-[12px]"
                style={{ color: KIND_COLOR[s.kind] }}
              >
                {s.kind}
              </span>
              <span className="flex min-w-0 flex-auto flex-col gap-px">
                <span className="font-mono text-[13.5px] [overflow-wrap:anywhere]">{s.label}</span>
                <span className="text-[13.5px] leading-[1.45] text-on-dark-muted">{s.detail}</span>
              </span>
            </li>
          ))}
          {running && (
            <li aria-hidden="true" className="px-3.5 py-0.5 font-mono text-z-light-green">
              <span className="ro-cursor">_</span>
            </li>
          )}
        </ol>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-white/12 px-5 py-3.5">
        <p className="m-0 text-[13px] text-on-dark-muted">{consoleCopy.footer}</p>
        <button
          type="button"
          onClick={restart}
          className="min-h-9 rounded-full border border-white/40 bg-transparent px-4 text-[14px] text-white hover:bg-white/10"
        >
          {consoleCopy.replay}
        </button>
      </div>
    </div>
  );
}
