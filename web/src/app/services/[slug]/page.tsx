import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getService, services } from "@/content/services";
import { caseStudies } from "@/content/work";
import { processSteps } from "@/content/home";
import { servicePhotos } from "@/content/images";
import { cn } from "@/lib/cn";
import { Photo } from "@/components/ui/Photo";
import { Faq } from "@/components/home/Faq";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { Check } from "@/components/ui/icons";
import { Eyebrow, Lead, SectionHeading } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CaseCard } from "@/components/work/CaseCard";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return { title: s.title, description: s.lead, alternates: { canonical: `/services/${s.slug}` } };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const s = getService((await params).slug);
  if (!s) notFound();

  const related = caseStudies.filter((c) => c.services.includes(s.id)).slice(0, 2);
  const others = services.filter((o) => o.id !== s.id);

  return (
    <>
      <PageHero
        eyebrow={`${s.num} / ${s.title}`}
        title={s.headline}
        lead={s.lead}
        crumbs={[{ label: "Services", href: "/services" }, { label: s.short }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact" arrow>
            Talk about your project
          </ButtonLink>
          <ButtonLink href="#what-we-build" variant="ghost">
            What we build
          </ButtonLink>
        </div>
      </PageHero>

      {/* Art + signs */}
      <section className="pb-[clamp(72px,9vw,128px)]">
        <div className="container-site grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
          <Reveal className="relative min-h-[340px] overflow-hidden rounded-card bg-line">
            <Photo photo={servicePhotos[s.id]} sizes="(min-width: 1024px) 740px, 100vw" hero />
          </Reveal>
          <Reveal delay={1} className="flex flex-col rounded-card bg-ink p-[clamp(24px,3vw,36px)] text-white">
            <Eyebrow dark>You probably need this if</Eyebrow>
            <ul className="mt-6 grid gap-4">
              {s.signs.map((sign) => (
                <li key={sign} className="flex items-start gap-3 text-[16.5px] text-[#dfe6f7]">
                  <span className="mt-[9px] size-1.5 flex-none rounded-full bg-signal" />
                  {sign}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* What we build */}
      <section id="what-we-build" className="scroll-mt-24 pb-[clamp(72px,9vw,128px)]">
        <div className="container-site">
          <SectionHeading
            eyebrow="What we build"
            title="Typical projects."
            aside={
              <Lead>
                Every product is different, but most of what we&apos;re asked to build falls into these shapes.
              </Lead>
            }
          />
          <div className="grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {s.builds.map((b, i) => (
              <Reveal key={b.title} delay={(i % 3) as 0 | 1 | 2} className="bg-white p-[clamp(22px,2.6vw,32px)]">
                <span className="font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 mb-2 text-[22px] tracking-[-0.025em]">{b.title}</h3>
                <p className="text-[15.5px] text-muted">{b.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Deliverables + stack */}
      <section className="relative overflow-hidden bg-bp py-[clamp(72px,9vw,128px)] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-blueprint [mask-image:linear-gradient(180deg,#000,transparent)]"
        />
        <div className="relative container-site grid gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <Eyebrow dark>What you walk away with</Eyebrow>
            </Reveal>
            <Reveal as="h2" delay={1} className="mt-4 text-[clamp(30px,3.6vw,46px)]">
              Yours to keep, from day one.
            </Reveal>
            <Reveal as="ul" delay={2} className="mt-8 grid gap-3">
              {s.deliverables.map((d) => (
                <li
                  key={d}
                  className="flex items-start gap-3 border-b border-[rgb(170_195_255/.15)] pb-3 text-[16px] text-[#e2e9ff]"
                >
                  <Check className="mt-1 size-4 flex-none text-signal" />
                  {d}
                </li>
              ))}
            </Reveal>
          </div>
          <div>
            <Reveal>
              <Eyebrow dark>How it runs</Eyebrow>
            </Reveal>
            <ol className="mt-6 grid gap-3">
              {processSteps.map((p, i) => (
                <Reveal
                  as="li"
                  key={p.num}
                  delay={i as 0 | 1 | 2 | 3}
                  className="grid grid-cols-[auto_1fr] gap-x-4 rounded-inner border border-[rgb(170_195_255/.2)] bg-[rgb(255_255_255/.03)] p-5"
                >
                  <span className="font-mono text-xs text-signal">{p.num}</span>
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg tracking-[-0.02em]">{p.title}</h3>
                      <span className="font-mono text-[11.5px] text-[#7f93c8]">{p.when}</span>
                    </div>
                    <p className="mt-1 text-[14.5px] text-bp-text">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
            <Reveal className="mt-8 flex flex-wrap gap-2">
              {s.stack.map((t) => (
                <span
                  key={t}
                  className="rounded-[10px] border border-[rgb(170_195_255/.3)] px-3 py-1.5 text-[14px] text-[#dce6ff]"
                >
                  {t}
                </span>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-[clamp(72px,9vw,128px)]">
          <div className="container-site">
            <SectionHeading
              eyebrow="In practice"
              title="Related work."
              aside={
                <Link href="/work" className="font-medium text-brand">
                  All case studies →
                </Link>
              }
            />
            <div className="grid gap-x-4 gap-y-12 md:grid-cols-2">
              {related.map((c, i) => (
                <Reveal key={c.slug} delay={i as 0 | 1}>
                  <CaseCard c={c} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <div className={cn(related.length === 0 && "pt-[clamp(72px,9vw,128px)]")}>
        <Faq items={s.faqs} title={`${s.short}: common questions.`} />
      </div>

      {/* Other services */}
      <section className="pb-[clamp(56px,7vw,96px)]">
        <div className="container-site">
          <Reveal>
            <Eyebrow>Also from Brainum</Eyebrow>
          </Reveal>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {others.map((o, i) => (
              <Reveal key={o.id} delay={i as 0 | 1 | 2}>
                <Link
                  href={`/services/${o.slug}`}
                  className="group flex h-full items-center justify-between gap-4 rounded-inner border border-line bg-white p-5 transition-colors hover:border-ink"
                >
                  <span>
                    <span className="block font-mono text-xs text-brand">{o.num}</span>
                    <span className="mt-1 block text-[17px] font-medium">{o.title}</span>
                  </span>
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
