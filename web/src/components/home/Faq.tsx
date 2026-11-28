import Link from "next/link";
import { faqs } from "@/content/home";
import { Eyebrow, Lead } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function Faq({
  items = faqs,
  title = "Good to know before we talk.",
}: {
  items?: { q: string; a: string }[];
  title?: string;
}) {
  return (
    <section id="faq" className="pb-[clamp(80px,10vw,140px)]">
      <div className="container-site grid gap-[clamp(32px,6vw,96px)] md:grid-cols-[.8fr_1.2fr]">
        <div>
          <Reveal>
            <Eyebrow>Questions</Eyebrow>
          </Reveal>
          <Reveal as="h2" delay={1} className="mt-[18px] text-[clamp(34px,4.6vw,58px)]">
            {title}
          </Reveal>
          <Reveal delay={2}>
            <Lead className="mt-[18px]">
              Anything else?{" "}
              <Link href="/contact" className="font-medium text-brand">
                Ask us directly
              </Link>{" "}
              — a real person answers.
            </Lead>
          </Reveal>
        </div>
        <Reveal delay={1}>
          {items.map((f, i) => (
            <details key={f.q} open={i === 0} className="group border-b border-line first:border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[clamp(17px,1.6vw,20px)] font-medium tracking-[-0.015em] [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  aria-hidden="true"
                  className="relative size-7 flex-none rounded-full border border-line-2 transition-colors group-open:border-brand group-open:bg-brand before:absolute before:top-1/2 before:left-1/2 before:h-[1.5px] before:w-2.5 before:-translate-1/2 before:bg-ink group-open:before:bg-white after:absolute after:top-1/2 after:left-1/2 after:h-[1.5px] after:w-2.5 after:-translate-1/2 after:rotate-90 after:bg-ink after:transition-transform after:duration-300 group-open:after:rotate-0 group-open:after:bg-white"
                />
              </summary>
              <p className="mb-6 max-w-[62ch] text-muted">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
