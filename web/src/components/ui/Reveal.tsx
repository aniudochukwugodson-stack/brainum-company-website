"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/cn";

// One IntersectionObserver shared by every <Reveal> on the page.
let observer: IntersectionObserver | null = null;
function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-shown", "");
        observer?.unobserve(entry.target);
      }
    },
    { threshold: 0.14, rootMargin: "0px 0px -40px 0px" },
  );
  return observer;
}

const delays = ["", "delay-[80ms]", "delay-[160ms]", "delay-[240ms]"] as const;

type RevealProps = {
  children?: ReactNode;
  as?: ElementType;
  delay?: 0 | 1 | 2 | 3;
  className?: string;
} & Record<string, unknown>;

/** Fades and lifts its content in the first time it scrolls into view. */
export function Reveal({ children, as = "div", delay = 0, className, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  // Cast: every element we reveal is a plain HTML element that accepts a ref.
  const Tag = as as "div";
  return (
    <Tag ref={ref as React.RefObject<HTMLDivElement>} className={cn("reveal", delays[delay], className)} {...rest}>
      {children}
    </Tag>
  );
}
