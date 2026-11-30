"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePointer } from "@/lib/usePointer";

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
  const reducedMotion = useRef(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      el.classList.toggle("ro-paused", !entry.isIntersecting);
    });
    io.observe(el);

    // Hold the ambient animations (SVG dash flows repaint every frame) until the page is idle
    // after load, so they don't compete with hydration and the first paint.
    const hasIdle = "requestIdleCallback" in window;
    const release = () => el.classList.remove("ro-idle");
    let handle = 0;
    const start = () => {
      handle = hasIdle
        ? window.requestIdleCallback(release, { timeout: 1500 })
        : window.setTimeout(release, 200);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReduced = () => {
      reducedMotion.current = reduced.matches;
    };
    syncReduced();
    reduced.addEventListener("change", syncReduced);

    return () => {
      io.disconnect();
      window.removeEventListener("load", start);
      reduced.removeEventListener("change", syncReduced);
      if (hasIdle) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
    };
  }, []);

  usePointer(({ x, y, inside }) => {
    const el = root.current;
    // Skip layout reads entirely while this hero is off-screen.
    if (!el || !inside || el.classList.contains("ro-paused")) return;
    const r = el.getBoundingClientRect();
    if (y < r.top || y > r.bottom) return;
    const rx = x - r.left;
    const ry = y - r.top;
    el.style.setProperty("--hx", `${rx}px`);
    el.style.setProperty("--hy", `${ry}px`);
    if (!reducedMotion.current) {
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
