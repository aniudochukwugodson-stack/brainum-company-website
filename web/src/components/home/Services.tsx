import type { ReactNode } from "react";
import { services, type Service } from "@/content/services";
import { cn } from "@/lib/cn";
import { ArrowLink, ButtonLink } from "@/components/ui/Button";
import { Chip, Lead, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { ArchitectureArt, CloudArt, DesignArt, PhoneArt } from "./art/ServiceArt";

export const serviceArt: Record<Service["id"], ReactNode> = {
  software: <ArchitectureArt />,
  mobile: <PhoneArt />,
  design: <DesignArt />,
  cloud: <CloudArt />,
};

// Wide cards put the art beside the copy; narrow cards stack it underneath.
const layout: Record<Service["id"], { wide: boolean; delay: 0 | 1 }> = {
  software: { wide: true, delay: 0 },
  mobile: { wide: false, delay: 1 },
  design: { wide: false, delay: 0 },
  cloud: { wide: true, delay: 1 },
};

const cardBase =
  "relative flex flex-col overflow-hidden rounded-card border p-[clamp(24px,3vw,34px)] transition-[border-color,box-shadow,transform] duration-400 ease-out-expo hover:-translate-y-[3px] hover:shadow-lift";
// Colour sets are kept separate so light and dark cards never fight over the same property.
const lightCard = "border-line bg-white hover:border-line-2";

function ServiceCopy({ s }: { s: Service }) {
  return (
    <>
      <div className="flex items-center justify-between font-mono text-xs text-brand">
        {s.num} <span className="text-muted-2">/ {s.short}</span>
      </div>
      <h3 className="mt-4 mb-2.5 text-[clamp(24px,2.4vw,30px)]">{s.title}</h3>
      <p className="mb-[18px] max-w-[46ch] text-[15.5px] text-muted">{s.body}</p>
      <div className="mb-[22px] flex flex-wrap gap-1.5">
        {s.chips.map((c) => (
          <Chip key={c}>{c}</Chip>
        ))}
      </div>
    </>
  );
}

export function Services() {
  return (
    <section id="services" className="py-[clamp(80px,10vw,140px)]">
      <div className="container-site">
        <SectionHeading
          eyebrow="What we do"
          title="One studio, from first sketch to production."
          aside={
            <Lead>
              Strategy, design, engineering and infrastructure under one roof — so nothing gets lost between handoffs,
              and one team is accountable for the result.
            </Lead>
          }
        />

        <div className="grid grid-cols-6 gap-4">
          {services.map((s) => {
            const { wide, delay } = layout[s.id];
            return (
              <Reveal
                as="article"
                key={s.id}
                delay={delay}
                className={cn(
                  cardBase,
                  lightCard,
                  "col-span-6 lg:min-h-[420px]",
                  wide ? "lg:col-span-4" : "lg:col-span-2",
                )}
              >
                {wide ? (
                  <div className="grid h-full gap-7 lg:grid-cols-2">
                    <div className="flex flex-col">
                      <ServiceCopy s={s} />
                      <ArrowLink href={`/services/${s.slug}`} className="mt-auto text-brand">
                        {s.linkLabel}
                      </ArrowLink>
                    </div>
                    {serviceArt[s.id]}
                  </div>
                ) : (
                  <>
                    <ServiceCopy s={s} />
                    <ArrowLink href={`/services/${s.slug}`} className="text-brand">
                      {s.linkLabel}
                    </ArrowLink>
                    <div className="mt-auto pt-[22px]">{serviceArt[s.id]}</div>
                  </>
                )}
              </Reveal>
            );
          })}

          <Reveal as="article" className={cn(cardBase, "col-span-6 border-ink bg-ink text-white hover:border-ink")}>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <div className="font-mono text-xs text-signal">00 / Not sure where to start?</div>
                <h3 className="mt-4 mb-1.5 text-[clamp(24px,2.4vw,30px)]">Begin with a two-week Discovery Sprint.</h3>
                <p className="text-[15.5px] text-[#a9b4cc]">
                  We map the problem, scope the solution and hand you a clear plan, timeline and cost — whether or not
                  you build with us.
                </p>
              </div>
              <ButtonLink href="/services#discovery" variant="light" arrow>
                Book a discovery call
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
