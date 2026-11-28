import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

// Typography for blog posts. Every Markdown element maps to a styled component here,
// so posts stay plain Markdown and the look is controlled in one place.

function A({ href = "", children, ...props }: ComponentProps<"a">) {
  const cls = "font-medium text-brand underline decoration-brand/30 underline-offset-[3px] hover:decoration-brand";
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={cls} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}

/** Highlighted aside. `<Callout title="…">text</Callout>` */
export function Callout({
  title,
  tone = "info",
  children,
}: {
  title?: string;
  tone?: "info" | "warn";
  children: ReactNode;
}) {
  return (
    <aside
      className={cn(
        "my-8 rounded-inner border-l-4 p-5 text-[16.5px] [&>p]:my-0 [&>p+p]:mt-3",
        tone === "warn" ? "border-warn bg-[#fff8ed]" : "border-brand bg-brand-50",
      )}
    >
      {title && <b className="mb-1.5 block font-semibold">{title}</b>}
      {children}
    </aside>
  );
}

/** Big-number figures. `<Stats items={[["51.97%", "broadband penetration, Dec 2025"]]} />` */
export function Stats({ items }: { items: [string, string][] }) {
  return (
    <div className="not-prose my-9 grid gap-px overflow-hidden rounded-inner border border-line bg-line sm:grid-cols-3">
      {items.map(([value, label]) => (
        <div key={label} className="bg-white p-5">
          <div className="text-[clamp(28px,3vw,36px)] leading-none font-semibold tracking-[-0.04em] text-brand">
            {value}
          </div>
          <div className="mt-2 text-[14px] leading-snug text-muted">{label}</div>
        </div>
      ))}
    </div>
  );
}

/** Checklist with ticked boxes. */
export function Checklist({ children }: { children: ReactNode }) {
  return (
    <div className="my-7 rounded-inner border border-line bg-white p-5 [&_li]:relative [&_li]:pl-8 [&_li]:before:absolute [&_li]:before:top-[7px] [&_li]:before:left-0 [&_li]:before:size-4 [&_li]:before:rounded-[4px] [&_li]:before:border-[1.5px] [&_li]:before:border-brand [&_li]:before:bg-[linear-gradient(135deg,transparent_42%,var(--color-brand)_42%_58%,transparent_58%)] [&_ul]:my-0 [&_ul]:list-none [&_ul]:pl-0">
      {children}
    </div>
  );
}

/** Source list at the end of a post. */
export function Sources({ children }: { children: ReactNode }) {
  return (
    <section className="mt-14 border-t border-line pt-8 text-[14.5px] text-muted [&_a]:font-normal [&_li]:my-1.5 [&_ol]:pl-5">
      <h2 className="!mt-0 !mb-3 font-mono !text-xs font-medium tracking-[0.08em] uppercase">Sources</h2>
      {children}
    </section>
  );
}

const components: MDXComponents = {
  h2: (p) => <h2 className="mt-14 mb-4 scroll-mt-28 text-[clamp(26px,2.6vw,34px)] leading-tight" {...p} />,
  h3: (p) => <h3 className="mt-10 mb-3 scroll-mt-28 text-[clamp(20px,2vw,24px)] tracking-[-0.025em]" {...p} />,
  p: (p) => <p className="my-5" {...p} />,
  a: A,
  ul: (p) => <ul className="my-5 list-disc pl-6 marker:text-brand [&>li]:my-2" {...p} />,
  ol: (p) => (
    <ol
      className="my-5 list-decimal pl-6 marker:font-mono marker:text-sm marker:text-brand [&>li]:my-2 [&>li]:pl-1"
      {...p}
    />
  ),
  strong: (p) => <strong className="font-semibold text-ink" {...p} />,
  blockquote: (p) => (
    <blockquote
      className="my-9 border-l-2 border-brand pl-6 text-[clamp(20px,2vw,24px)] leading-snug font-medium tracking-[-0.02em] text-ink [&>p]:my-0"
      {...p}
    />
  ),
  hr: () => <hr className="my-12 border-line" />,
  code: (p) => <code className="rounded-md bg-brand-50 px-1.5 py-0.5 font-mono text-[.88em] text-brand-600" {...p} />,
  pre: (p) => (
    <pre
      className="my-7 overflow-x-auto rounded-inner bg-ink p-5 font-mono text-[13.5px] leading-relaxed text-[#dce6ff] [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit"
      {...p}
    />
  ),
  table: (p) => (
    <div className="my-8 overflow-x-auto rounded-inner border border-line">
      <table className="w-full border-collapse bg-white text-left text-[15px]" {...p} />
    </div>
  ),
  th: (p) => (
    <th className="border-b border-line bg-paper px-4 py-3 font-mono text-xs font-medium text-muted uppercase" {...p} />
  ),
  td: (p) => <td className="border-b border-line px-4 py-3 align-top [tr:last-child_&]:border-0" {...p} />,
  Callout,
  Stats,
  Checklist,
  Sources,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
