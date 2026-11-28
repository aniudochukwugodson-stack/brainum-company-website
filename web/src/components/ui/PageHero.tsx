import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow, Lead } from "./primitives";
import { Reveal } from "./Reveal";

type Crumb = { label: string; href?: string };

/** Top-of-page header used by every inner page. */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden pt-[clamp(48px,7vw,96px)] pb-[clamp(48px,6vw,80px)]", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-light [mask-image:radial-gradient(ellipse_80%_70%_at_20%_0%,#000_25%,transparent_75%)] opacity-70"
      />
      <div className="relative container-site">
        {crumbs && (
          <Reveal as="nav" aria-label="Breadcrumb" className="mb-7">
            <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-muted">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-2">
                  <span aria-hidden="true" className="text-muted-2">
                    /
                  </span>
                  {c.href ? (
                    <Link href={c.href} className="hover:text-ink">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ink">
                      {c.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </Reveal>
        )}
        <div className="grid items-end gap-x-14 gap-y-6 lg:grid-cols-[1.25fr_.75fr]">
          <div>
            <Reveal>
              <Eyebrow>{eyebrow}</Eyebrow>
            </Reveal>
            <Reveal as="h1" delay={1} className="mt-5 max-w-[18ch] text-[clamp(40px,6.2vw,84px)] leading-[1.02]">
              {title}
            </Reveal>
          </div>
          {lead && (
            <Reveal delay={2}>
              <Lead>{lead}</Lead>
            </Reveal>
          )}
        </div>
        {children && (
          <Reveal delay={3} className="mt-10">
            {children}
          </Reveal>
        )}
      </div>
    </section>
  );
}
