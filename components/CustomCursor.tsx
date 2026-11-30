"use client";

import { useEffect, useRef, useState } from "react";
import { usePointer } from "@/lib/usePointer";

const HOVER_SELECTOR = 'a, button, [role="tab"], label';

/** Teal dot that tracks the pointer plus a trailing ring. Fine pointers only; never the only hover cue. */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const hovering = useRef(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const sync = () => {
      setEnabled(fine.matches);
      document.documentElement.classList.toggle("ro-has-cursor", fine.matches);
    };
    sync();
    fine.addEventListener("change", sync);
    return () => {
      fine.removeEventListener("change", sync);
      document.documentElement.classList.remove("ro-has-cursor");
    };
  }, []);

  usePointer(({ x, y, target, inside }) => {
    if (!root.current || !ring.current || !dot.current) return;
    root.current.style.opacity = inside ? "1" : "0";
    const t = `translate3d(${x}px, ${y}px, 0)`;
    dot.current.style.transform = t;
    ring.current.style.transform = t;
    const hover = !!target?.closest?.(HOVER_SELECTOR);
    if (hover !== hovering.current) {
      hovering.current = hover;
      ring.current.dataset.hover = hover ? "true" : "false";
    }
  }, enabled);

  if (!enabled) return null;
  return (
    <div ref={root} className="ro-cur" aria-hidden="true">
      <div ref={ring} className="ro-ring" data-hover="false" />
      <div ref={dot} className="ro-dot" />
    </div>
  );
}
