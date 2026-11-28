import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

/** Small mono label with a leading rule, used above headings. */
export function Eyebrow({ children, dark, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.08em] uppercase",
        "before:h-px before:w-[18px] before:bg-current before:opacity-60",
        dark ? "text-[#9db0e8]" : "text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Chip({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn("rounded-full border border-line bg-paper px-2.5 py-[5px] text-[12.5px] text-ink-3", className)}
    >
      {children}
    </span>
  );
}

/** Two-column section heading: eyebrow + title on the left, supporting copy on the right. */
export function SectionHeading({
  eyebrow,
  title,
  aside,
  dark,
}: {
  eyebrow: string;
  title: ReactNode;
  aside: ReactNode;
  dark?: boolean;
}) {
  return (
    <div className="mb-[clamp(40px,5vw,64px)] grid items-end gap-[18px] md:grid-cols-[1.1fr_.9fr] md:gap-10">
      <div>
        <Reveal>
          <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        </Reveal>
        <Reveal as="h2" delay={1} className="mt-[18px] text-[clamp(34px,4.6vw,58px)]">
          {title}
        </Reveal>
      </div>
      <Reveal delay={2}>{aside}</Reveal>
    </div>
  );
}

export function Lead({ children, className, dark }: { children: ReactNode; className?: string; dark?: boolean }) {
  return (
    <p
      className={cn(
        "max-w-[56ch] text-[clamp(17px,1.4vw,19px)] leading-relaxed",
        dark ? "text-bp-text" : "text-muted",
        className,
      )}
    >
      {children}
    </p>
  );
}
