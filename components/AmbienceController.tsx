"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePointer } from "@/lib/usePointer";
import { prefersReducedMotion } from "@/lib/useReducedMotion";

/**
 * Client root for a hero's decorative layers. Writes --hx/--hy (glow) and --px/--py (parallax) as
 * CSS variables from the shared pointer loop, and pauses every animation inside while off-screen.
 * The layers themselves are server-rendered children.
 */
export default function AmbienceController({
  children,
  glow,
}: {
  children: ReactNode;
  glow: { x: number; y: number; radius: number };
}) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      el.classList.toggle("ro-paused", !entry.isIntersecting);
    });
    io.observe(el);

    // Hold the ambient animations (SVG dash flows repaint every frame) until the page is idle
    // after load, so they don't compete with hydration and the first paint.
    let idle = 0;
    const start = () => {
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
      idle = ric(() => el.classList.remove("ro-idle"), { timeout: 1500 });
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    return () => {
      io.disconnect();
      window.removeEventListener("load", start);
      window.cancelIdleCallback?.(idle);
    };
  }, []);

  usePointer(({ x, y, inside }) => {
    const el = root.current;
    if (!el || !inside) return;
    const r = el.getBoundingClientRect();
    if (y < r.top || y > r.bottom) return;
    const rx = x - r.left;
    const ry = y - r.top;
    el.style.setProperty("--hx", `${rx}px`);
    el.style.setProperty("--hy", `${ry}px`);
    if (!prefersReducedMotion()) {
      el.style.setProperty("--px", `${(rx / r.width - 0.5) * -24}px`);
      el.style.setProperty("--py", `${(ry / r.height - 0.5) * -16}px`);
    }
  });

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="ro-idle pointer-events-none absolute inset-0 overflow-hidden"
      style={{ ["--hx" as string]: `${glow.x}px`, ["--hy" as string]: `${glow.y}px` }}
    >
      {children}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(${glow.radius}px circle at var(--hx) var(--hy), rgba(39,187,175,0.16), transparent 70%)`,
        }}
      />
    </div>
  );
}
