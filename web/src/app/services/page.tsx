import type { Metadata } from "next";
import Link from "next/link";
import { discoverySprint, engagementModels, services } from "@/content/services";
import { servicePhotos } from "@/content/images";
import { cn } from "@/lib/cn";
import { Photo } from "@/components/ui/Photo";
import { TechSpec } from "@/components/home/TechSpec";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { ArrowRight, Check } from "@/components/ui/icons";
import { Chip, Eyebrow, Lead, SectionHeading } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom software, mobile apps, product design and cloud infrastructure — strategy to production, under one roof.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title={
          <>
            Everything it takes to <span className="text-brand">ship a product.</span>
          </>
        }
        lead="Strategy, design, engineering and infrastructure under one roof — so nothing gets lost between handoffs, and one team is accountable for the result."
        crumbs={[{ label: "Services" }]}
      >
        <nav aria-label="Services" className="flex flex-wrap gap-2">
          {services.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="rounded-full border border-line-2 bg-white px-4 py-2 text-[14.5px] transition-colors hover:border-ink"
            >
              <span className="mr-1.5 font-mono text-xs text-brand">{s.num}</span>
              {s.short}
            </a>
          ))}
          <a
            href="#discovery"
            className="rounded-full border border-ink bg-ink px-4 py-2 text-[14.5px] text-white transition-colors hover:bg-ink-2"
          >
            <span className="mr-1.5 font-mono text-xs text-signal">00</span>
            Discovery Sprint
          </a>
        </nav>
      </PageHero>

      <section className="pb-[clamp(80px,10vw,140px)]">
        <div className="container-site grid gap-4">
          {services.map((s, i) => (
            <Reveal
              as="article"
              key={s.id}
              id={s.id}
              className="group scroll-mt-28 overflow-hidden rounded-card border border-line bg-white transition-shadow duration-400 hover:shadow-lift"
            >
              <div className={cn("grid lg:grid-cols-2", i % 2 === 1 && "lg:[&>*:first-child]:order-2")}>
                <div className="flex flex-col p-[clamp(24px,4vw,48px)]">
                  <div className="flex items-center justify-between font-mono text-xs text-brand">
                    {s.num} <span className="text-muted-2">/ {s.short}</span>
                  </div>
                  <h2 className="mt-5 mb-3 text-[clamp(30px,3.4vw,44px)]">{s.title}</h2>
                  <p className="max-w-[48ch] text-[17px] text-muted">{s.body}</p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {s.builds.slice(0, 4).map((b) => (
                      <li key={b.title} className="flex items-start gap-2.5 text-[15px]">
                        <Check className="mt-1 size-3.5 flex-none text-brand" />
                        {b.title}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {s.chips.map((c) => (
                      <Chip key={c}>{c}</Chip>
                    ))}
                  </div>
                  <div className="mt-auto pt-8">
                    <ButtonLink href={`/services/${s.slug}`} variant="ghost" arrow>
                      {s.linkLabel}
                    </ButtonLink>
                  </div>
                </div>
                <div className="relative min-h-[300px] overflow-hidden bg-line">
                  <Photo
                    photo={servicePhotos[s.id]}
                    sizes="(min-width: 1024px) 620px, 100vw"
                    className="transition-transform duration-800 ease-out-expo group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Discovery sprint */}
      <section id="discovery" className="scroll-mt-24 pb-[clamp(80px,10vw,140px)]">
        <div className="container-site">
          <Reveal className="relative overflow-hidden rounded-card bg-bp p-[clamp(28px,5vw,64px)] text-white">
            <div aria-hidden="true" className="absolute inset-0 bg-blueprint opacity-80" />
            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
              <div>
                <div className="font-mono text-xs text-signal">00 / Not sure where to start?</div>
                <h2 className="mt-4 text-[clamp(32px,4vw,52px)]">
                  The {discoverySprint.title}.{" "}
                  <span className="text-bp-text">{discoverySprint.duration}, one clear plan.</span>
                </h2>
                <Lead dark className="mt-4">
                  {discoverySprint.body}
                </Lead>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href="/contact?type=a+discovery+sprint" variant="light" arrow>
                    Book a discovery call
                  </ButtonLink>
                  <ButtonLink href="/blog/what-happens-in-a-discovery-sprint" variant="ghostDark">
                    How it works, day by day
                  </ButtonLink>
                </div>
              </div>
              <div className="rounded-inner border border-[rgb(170_195_255/.25)] bg-[rgb(7_16_40/.55)] p-6 font-mono text-[13px]">
                <div className="mb-4 flex justify-between text-[11px] text-[#7f93c8]">
                  <span>DISCOVERY / OUTPUTS</span>
                  <span>DAY 10</span>
                </div>
                <ul className="grid gap-3">
                  {discoverySprint.outputs.map((o, i) => (
                    <li
                      key={o}
                      className="flex items-center gap-3 border-b border-[rgb(170_195_255/.12)] pb-3 last:border-0"
                    >
                      <span className="text-signal">{String(i + 1).padStart(2, "0")}</span>
                      <span className="text-[#e2e9ff]">{o}</span>
                      <Check className="ml-auto size-4 text-signal" />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Engagement models */}
      <section className="pb-[clamp(80px,10vw,140px)]">
        <div className="container-site">
          <SectionHeading
            eyebrow="Ways to work together"
            title="Pick the model that fits the stage you're at."
            aside={
              <Lead>
                Most clients start with a fixed-scope first version, then move to a dedicated team or a support plan.{" "}
                <Link href="/blog/fixed-price-vs-time-and-materials" className="font-medium text-brand">
                  How to choose →
                </Link>
              </Lead>
            }
          />
          <div className="grid gap-4 md:grid-cols-3">
            {engagementModels.map((m, i) => (
              <Reveal
                key={m.name}
                delay={i as 0 | 1 | 2}
                className={cn(
                  "flex flex-col rounded-card border p-[clamp(24px,3vw,34px)]",
                  m.featured ? "border-brand bg-brand text-white shadow-brand" : "border-line bg-white",
                )}
              >
                <span className={cn("font-mono text-xs", m.featured ? "text-brand-100" : "text-muted")}>{m.best}</span>
                <h3 className="mt-3 text-[28px] tracking-[-0.03em]">{m.name}</h3>
                <p className={cn("mt-2.5 text-[15.5px]", m.featured ? "text-brand-100" : "text-muted")}>{m.body}</p>
                <ul className="mt-6 grid gap-2.5 border-t border-current/15 pt-6">
                  {m.points.map((p) => (
                    <li key={p} className="flex items-center gap-2.5 text-[15px]">
                      <Check className={cn("size-4", m.featured ? "text-signal" : "text-brand")} />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="border-t border-line">
        <TechSpec />
      </div>

      <section className="pb-[clamp(56px,7vw,96px)]">
        <div className="container-site">
          <Reveal className="flex flex-wrap items-center justify-between gap-5 rounded-card border border-line bg-white p-[clamp(20px,3vw,32px)]">
            <div>
              <Eyebrow>Proof</Eyebrow>
              <p className="mt-2 text-[clamp(20px,2vw,26px)] font-medium tracking-[-0.02em]">
                See these services working together in real projects.
              </p>
            </div>
            <Link href="/work" className="group inline-flex items-center gap-2 font-medium text-brand">
              View case studies
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
