"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

const lines = [
  <>
    <span className="text-[#5c6680]">$</span> git push origin main
  </>,
  <>
    <span className="text-[#6c8bff]">●</span> build &nbsp;&nbsp;&nbsp;<span className="text-[#5c6680]">…</span>{" "}
    <span className="text-signal">passed</span> <span className="text-[#5c6680]">42s</span>
  </>,
  <>
    <span className="text-[#6c8bff]">●</span> tests &nbsp;&nbsp;&nbsp;<span className="text-[#5c6680]">…</span>{" "}
    <span className="text-signal">318 passed</span>
  </>,
  <>
    <span className="text-[#6c8bff]">●</span> security <span className="text-[#5c6680]">…</span>{" "}
    <span className="text-signal">0 issues</span>
  </>,
  <>
    <span className="text-[#6c8bff]">●</span> deploy &nbsp;&nbsp;<span className="text-[#5c6680]">…</span> eu-west-1,
    af-south-1
  </>,
  <>
    <span className="text-signal">✓ live</span> in 2m 51s · zero downtime{" "}
    <span className="inline-block h-3.5 w-[7px] animate-blink bg-signal align-[-2px]" />
  </>,
];

/** A CI/CD log that plays line by line when it scrolls into view. */
export function DeployTerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="h-full min-h-60 rounded-inner bg-ink px-[18px] py-4 font-mono text-[12.5px] leading-[1.85] text-[#a9b4cc]"
    >
      <div className="mb-3 flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <i key={i} className="size-[9px] rounded-full bg-[#2b3346]" />
        ))}
      </div>
      {lines.map((line, i) => (
        <div
          key={i}
          style={{ transitionDelay: `${i * 0.3}s` }}
          className={cn(
            "transition-[opacity,transform] duration-400",
            play ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
          )}
        >
          {line}
        </div>
      ))}
    </div>
  );
}
