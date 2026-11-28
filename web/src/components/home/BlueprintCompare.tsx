"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronsLeftRight } from "@/components/ui/icons";
import { DashboardMock } from "./art/DashboardMock";

const notes = [
  { text: "kpi.card × 3 — live via websocket", style: { left: "50%", top: "3.5%" } },
  { text: "chart: 7-day rolling volume", style: { left: "21%", top: "58%" } },
  { text: "nav: role-based", style: { left: "2%", top: "78%" } },
  { text: "status: event-sourced", style: { left: "66%", top: "92%" } },
];

/**
 * Signature hero element: drag between the blueprint (what we plan)
 * and the finished build (what we ship).
 */
export function BlueprintCompare() {
  // Starts fully blueprint, then sweeps to the middle once mounted.
  const [pos, setPos] = useState(100);
  const touched = useRef(false);

  useEffect(() => {
    let raf = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      raf = requestAnimationFrame(() => setPos(50));
      return () => cancelAnimationFrame(raf);
    }
    let start: number | null = null;
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);
    const run = (ts: number) => {
      if (touched.current) return;
      start ??= ts;
      const t = Math.min((ts - start) / 1600, 1);
      setPos(100 - 50 * ease(t));
      if (t < 1) raf = requestAnimationFrame(run);
    };
    const timer = setTimeout(() => (raf = requestAnimationFrame(run)), 700);
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div>
      <div className="mb-3 flex justify-between px-1 font-mono text-[10.5px] text-muted sm:text-xs">
        <span>
          ← <b className="font-medium text-ink">Blueprint</b> · what we plan
        </span>
        <span>
          what we ship · <b className="font-medium text-ink">Build</b> →
        </span>
      </div>

      <div
        className="relative aspect-[4/3.4] touch-pan-y overflow-hidden rounded-card border border-line bg-white shadow-lift select-none has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-4 has-[input:focus-visible]:outline-brand sm:aspect-[16/9.4]"
        style={{ "--pos": `${pos}%` } as CSSProperties}
      >
        <div className="absolute inset-0">
          <DashboardMock />
        </div>

        <div className="absolute inset-0 bg-blueprint [clip-path:inset(0_calc(100%-var(--pos))_0_0)]">
          <DashboardMock blueprint />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 font-mono text-[clamp(7px,.85vw,11px)] text-signal max-sm:hidden"
          >
            <div className="absolute top-[93%] left-0 h-0 w-[19%] border-t border-signal/70 before:absolute before:-top-1 before:left-0 before:h-2 before:w-px before:bg-signal/70 after:absolute after:-top-1 after:right-0 after:h-2 after:w-px after:bg-signal/70">
              <span className="absolute -top-4 left-1/2 -translate-x-1/2">240px</span>
            </div>
            {notes.map((n) => (
              <div
                key={n.text}
                style={n.style}
                className="absolute flex items-center gap-1.5 whitespace-nowrap before:size-1.5 before:rounded-full before:border before:border-signal"
              >
                {n.text}
              </div>
            ))}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[var(--pos)] z-[3] w-0.5 -translate-x-px bg-white shadow-[0_0_0_1px_rgb(10_15_28/0.12)]"
        >
          <span className="absolute top-1/2 left-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-white text-ink shadow-lift">
            <ChevronsLeftRight className="size-[22px]" />
          </span>
        </div>

        <label htmlFor="compare-range" className="sr-only">
          Slide to compare the blueprint with the finished product
        </label>
        <input
          id="compare-range"
          type="range"
          min={0}
          max={100}
          value={Math.round(pos)}
          onChange={(e) => {
            touched.current = true;
            setPos(Number(e.target.value));
          }}
          className="absolute inset-0 z-[4] m-0 size-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
}
