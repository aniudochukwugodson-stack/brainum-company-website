import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { caseStudies, getCaseStudy } from "@/content/work";
import { serviceById } from "@/content/services";
import { CaseCover } from "@/components/home/art/CaseCover";
import { workPhotos } from "@/content/images";
import { Photo } from "@/components/ui/Photo";
import { CtaBand } from "@/components/ui/CtaBand";
import { ArrowRight } from "@/components/ui/icons";
import { Eyebrow, Lead } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const c = getCaseStudy((await params).slug);
  if (!c) return {};
  return {
    title: `${c.client} case study`,
    description: c.summary,
    alternates: { canonical: `/work/${c.slug}` },
    openGraph: {
      title: `${c.client} case study`,
      description: c.summary,
      images: [{ url: workPhotos[c.cover].cover.src.src, alt: workPhotos[c.cover].cover.alt }],
    },
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const c = getCaseStudy((await params).slug);
  if (!c) notFound();

  const next = caseStudies[(caseStudies.indexOf(c) + 1) % caseStudies.length];

  return (
    <>
      <PageHero
        eyebrow={`${c.industry} · ${c.year}`}
        title={c.headline}
        lead={c.summary}
        crumbs={[{ label: "Work", href: "/work" }, { label: c.client }]}
      />

      <section className="pb-[clamp(56px,7vw,96px)]">
        <div className="container-site">
          <Reveal className="relative aspect-[16/10] overflow-hidden rounded-card bg-line md:aspect-[21/9]">
            <Photo photo={workPhotos[c.cover].cover} sizes="(min-width: 1280px) 1200px, 100vw" hero />
          </Reveal>

          <Reveal
            as="dl"
            className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line lg:grid-cols-4"
          >
            {[
              ["Client", c.client],
              ["Timeline", c.duration],
              ["Team", c.team],
              ["Services", c.services.map((s) => serviceById(s).short).join(", ")],
            ].map(([k, v]) => (
              <div key={k} className="bg-white p-5 md:p-6">
                <dt className="font-mono text-xs text-muted">{k}</dt>
                <dd className="mt-2 text-[15.5px] font-medium">{v}</dd>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Challenge */}
      <section className="pb-[clamp(64px,8vw,112px)]">
        <div className="container-site grid gap-8 md:grid-cols-[.8fr_1.2fr] md:gap-16">
          <Reveal>
            <Eyebrow>The challenge</Eyebrow>
            <h2 className="mt-4 text-[clamp(30px,3.6vw,46px)]">Where they started.</h2>
          </Reveal>
          <Reveal delay={1} className="grid gap-5">
            {c.challenge.map((p) => (
              <p key={p.slice(0, 24)} className="text-[clamp(17px,1.5vw,20px)] leading-relaxed text-ink-3">
                {p}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* In the field: real-world context beside the product */}
      <section className="pb-[clamp(64px,8vw,112px)]">
        <div className="container-site grid gap-4 md:grid-cols-[1.15fr_.85fr]">
          <Reveal
            as="figure"
            className="relative aspect-[4/3] overflow-hidden rounded-card bg-line md:aspect-auto md:min-h-[420px]"
          >
            <Photo photo={workPhotos[c.cover].detail} sizes="(min-width: 768px) 700px, 100vw" />
            <figcaption className="absolute bottom-4 left-4 rounded-full bg-ink/80 px-3 py-1.5 font-mono text-[11px] text-white backdrop-blur">
              In the field
            </figcaption>
          </Reveal>
          <Reveal
            as="figure"
            delay={1}
            className="relative aspect-[4/3] overflow-hidden rounded-card md:aspect-auto md:min-h-[420px]"
          >
            <CaseCover cover={c.cover} />
            <figcaption className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1.5 font-mono text-[11px] text-ink backdrop-blur">
              The product
            </figcaption>
          </Reveal>
        </div>
      </section>

      {/* Approach */}
      <section className="relative overflow-hidden bg-bp py-[clamp(72px,9vw,128px)] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-blueprint [mask-image:linear-gradient(180deg,#000,transparent_90%)]"
        />
        <div className="relative container-site">
          <Reveal>
            <Eyebrow dark>Our approach</Eyebrow>
          </Reveal>
          <Reveal as="h2" delay={1} className="mt-4 max-w-[20ch] text-[clamp(30px,3.6vw,46px)]">
            How we solved it.
          </Reveal>
          <ol className="mt-12 grid gap-4 md:grid-cols-2">
            {c.approach.map((a, i) => (
              <Reveal
                as="li"
                key={a.title}
                delay={(i % 2) as 0 | 1}
                className="rounded-card border border-[rgb(170_195_255/.2)] bg-[rgb(255_255_255/.03)] p-[clamp(24px,3vw,34px)]"
              >
                <span className="font-mono text-xs text-signal">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 mb-2.5 text-[22px] tracking-[-0.025em]">{a.title}</h3>
                <p className="text-[15.5px] text-bp-text">{a.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Results */}
      <section className="py-[clamp(72px,9vw,128px)]">
        <div className="container-site">
          <div className="mb-10 grid items-end gap-5 md:grid-cols-[1.1fr_.9fr]">
            <Reveal>
              <Eyebrow>The results</Eyebrow>
              <h2 className="mt-4 text-[clamp(30px,3.6vw,46px)]">What changed.</h2>
            </Reveal>
            <Reveal delay={1}>
              <Lead>Measured against the baseline we agreed in Discovery, before any code was written.</Lead>
            </Reveal>
          </div>
          <Reveal
            as="dl"
            className={`grid gap-px overflow-hidden rounded-card border border-line bg-line ${c.results.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"}`}
          >
            {c.results.map((r) => (
              <div key={r.label} className="flex flex-col-reverse bg-white p-7">
                <dt className="mt-3 text-[15px] text-muted">{r.label}</dt>
                <dd className="text-[clamp(38px,4.4vw,56px)] leading-none font-semibold tracking-[-0.045em] text-brand">
                  {r.value}
                </dd>
              </div>
            ))}
          </Reveal>

          <Reveal className="mt-10 flex flex-wrap items-center gap-2">
            <span className="mr-2 font-mono text-xs text-muted">BUILT WITH</span>
            {c.stack.map((t) => (
              <span
                key={t}
                className="rounded-[10px] border border-line bg-white px-3.5 py-[7px] text-[15px] font-medium"
              >
                {t}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {c.quote && (
        <section className="pb-[clamp(72px,9vw,128px)]">
          <Reveal as="figure" className="container-site border-t border-line pt-[clamp(40px,5vw,60px)]">
            <blockquote className="max-w-[28ch] text-[clamp(26px,3.4vw,44px)] leading-[1.2] font-medium tracking-[-0.03em]">
              <span aria-hidden="true" className="mr-1 font-logo text-brand">
                “
              </span>
              {c.quote.text}
            </blockquote>
            <figcaption className="mt-6 text-muted">
              <b className="font-semibold text-ink">{c.quote.name}</b> · {c.quote.role}
            </figcaption>
          </Reveal>
        </section>
      )}

      {/* Next project */}
      <section className="pb-[clamp(72px,9vw,128px)]">
        <div className="container-site">
          <Link
            href={`/work/${next.slug}`}
            className="group grid items-center gap-6 rounded-card border border-line bg-white p-[clamp(20px,3vw,32px)] transition-shadow hover:shadow-lift md:grid-cols-[1fr_320px]"
          >
            <div>
              <span className="font-mono text-xs text-muted">Next case study</span>
              <h2 className="mt-2 text-[clamp(26px,3vw,40px)] tracking-[-0.03em] transition-colors group-hover:text-brand">
                {next.title}
              </h2>
              <span className="mt-4 inline-flex items-center gap-2 font-medium text-brand">
                Read the story
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
            <div className="relative aspect-[16/10] overflow-hidden rounded-inner bg-line">
              <Photo photo={workPhotos[next.cover].cover} sizes="320px" decorative />
            </div>
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
