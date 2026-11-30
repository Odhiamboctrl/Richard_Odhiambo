"use client";

import { useEffect, useRef } from "react";

export type PointerState = {
  x: number;
  y: number;
  /** Element under the pointer at the last move */
  target: Element | null;
  /** False once the pointer leaves the window */
  inside: boolean;
};

type Listener = (p: PointerState) => void;

// One window listener and one requestAnimationFrame loop shared by every subscriber
// (cursor, hero glow, parallax). Frames run only after the pointer actually moved.
const state: PointerState = { x: -100, y: -100, target: null, inside: false };
const listeners = new Set<Listener>();
let frame = 0;

function flush() {
  frame = 0;
  listeners.forEach((l) => l(state));
}
function schedule() {
  if (!frame) frame = requestAnimationFrame(flush);
}
function onMove(e: PointerEvent) {
  if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
  state.x = e.clientX;
  state.y = e.clientY;
  state.target = e.target as Element | null;
  state.inside = true;
  schedule();
}
function onLeave(e: PointerEvent | MouseEvent) {
  if (e.relatedTarget) return;
  state.inside = false;
  schedule();
}

function subscribe(listener: Listener) {
  if (listeners.size === 0) {
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("mouseout", onLeave);
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("mouseout", onLeave);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}

/** Calls `listener` at most once per animation frame with the latest pointer state. No React state. */
export function usePointer(listener: Listener, enabled = true) {
  const ref = useRef(listener);
  useEffect(() => {
    ref.current = listener;
  });
  useEffect(() => {
    if (!enabled) return;
    return subscribe((p) => ref.current(p));
  }, [enabled]);
}
