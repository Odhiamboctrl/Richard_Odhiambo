"use client";

import { useState } from "react";
import { systems } from "@/content/systems";
import { systemsCopy as copy } from "@/content/site";
import { AgentGlyph } from "./icons";

export default function SystemsMap() {
  const [id, setId] = useState(systems[0].id);
  const cur = systems.find((s) => s.id === id) ?? systems[0];

  return (
    <div className="flex flex-wrap items-stretch gap-5">
      <div className="grid min-w-0 flex-[3_1_520px] grid-cols-[repeat(auto-fit,minmax(160px,1fr))] content-start gap-3">
        <div className="col-span-full flex items-center gap-4 rounded-[20px] bg-z-dark-green px-[22px] py-5 text-white">
          <AgentGlyph />
          <div>
            <p className="m-0 text-[18px] font-medium text-white">{copy.agentName}</p>
            <p className="m-0 text-[15px] text-on-dark-muted">{copy.agentDesc}</p>
          </div>
        </div>
        {systems.map((s) => {
          const on = s.id === id;
          return (
            <button
              key={s.id}
              type="button"
              aria-pressed={on}
              aria-controls="system-detail"
              onClick={() => setId(s.id)}
              className={`flex min-h-[78px] flex-col items-start justify-center gap-0.5 rounded-[20px] border px-[18px] py-3.5 text-left ${
                on
                  ? "border-z-teal bg-z-white-green"
                  : "border-border-default bg-white hover:border-border-strong"
              }`}
            >
              <span className="flex items-center gap-2 text-[16px] font-medium">
                <span className={`size-2 rounded-full ${on ? "bg-z-teal" : "bg-ink-300"}`} />
                {s.name}
              </span>
              <span className={`text-[13px] ${on ? "text-ink-700" : "text-ink-500"}`}>{s.kind}</span>
            </button>
          );
        })}
      </div>
      <div
        id="system-detail"
        aria-live="polite"
        className="flex min-w-0 flex-[2_1_320px] flex-col gap-3.5 rounded-[28px] bg-white p-7"
      >
        <p className="m-0 font-mono text-[13px] text-z-dark-teal">mcp://{cur.id}</p>
        <h3 className="m-0 text-[26px] font-medium tracking-[-0.01em]">{cur.name}</h3>
        <p className="m-0 text-ink-700">{cur.desc}</p>
        <p className="m-0 rounded-xl bg-z-white-green px-3.5 py-3 text-[15px]">
          <span className="font-semibold">{copy.allowed}</span>
          {cur.access}
        </p>
      </div>
    </div>
  );
}
