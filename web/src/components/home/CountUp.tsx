"use client";

import { useEffect, useRef, useState } from "react";

/** Counts from 0 to `to` the first time it scrolls into view. Renders the final value on the server. */
export function CountUp({ to, suffix = "", fallback }: { to: number; suffix?: string; fallback: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(fallback);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        let start: number | null = null;
        const step = (ts: number) => {
          start ??= ts;
          const t = Math.min((ts - start) / 1200, 1);
          setText(Math.round(to * (1 - Math.pow(1 - t, 3))) + suffix);
          if (t < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, suffix]);

  return <span ref={ref}>{text}</span>;
}
