import type { Metadata } from "next";
import { principles, team } from "@/content/company";
import { industries, stats } from "@/content/home";
import { site } from "@/content/site";
import { pagePhotos } from "@/content/images";
import { Photo } from "@/components/ui/Photo";
import { CountUp } from "@/components/home/CountUp";
import { Testimonial } from "@/components/home/Testimonial";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/ui/CtaBand";
import { Eyebrow, Lead, SectionHeading } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Brainum is a software studio in Enugu, Nigeria — a small, senior team of engineers and designers building products for ambitious teams worldwide.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Brainum"
        title={
          <>
            Built in Enugu. <span className="text-brand">Shipped worldwide.</span>
          </>
        }
        lead="We're a small, senior studio of engineers and designers. We started Brainum because too many businesses were sold software that looked good in a demo and fell apart in real life."
        crumbs={[{ label: "About" }]}
      />

      <section className="pb-[clamp(56px,7vw,96px)]">
        <Reveal className="container-site">
          <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-line sm:aspect-[21/9]">
            <Photo photo={pagePhotos.about} sizes="(min-width: 1280px) 1200px, 100vw" hero />
          </div>
        </Reveal>
      </section>

      {/* Story */}
      <section className="pb-[clamp(80px,10vw,140px)]">
        <div className="container-site grid gap-4 lg:grid-cols-[1.15fr_.85fr]">
          <Reveal className="rounded-card border border-line bg-white p-[clamp(24px,4vw,52px)]">
            <Eyebrow>Our story</Eyebrow>
            {/* TODO(content): replace with Brainum's real founding story. */}
            <div className="mt-6 grid gap-5 text-[clamp(17px,1.5vw,19.5px)] leading-relaxed text-ink-3">
              <p>
                Brainum began as a handful of engineers solving problems for businesses around us — logistics companies
                running on spreadsheets, clinics booking by phone, finance teams reconciling by hand.
              </p>
              <p>
                The pattern was always the same: the technology wasn&apos;t the hard part. Understanding how the
                business really worked was. So we made that the first step of every project, and called it the
                blueprint.
              </p>
              <p>
                Today we work with startups and established companies across Africa, Europe and North America — but we
                still build every product as if it has to survive a weak signal, a cheap phone and a busy Monday
                morning. Because most of the time, it does.
              </p>
            </div>
          </Reveal>
          <Reveal
            delay={1}
            className="relative flex min-h-[380px] flex-col justify-between overflow-hidden rounded-card bg-bp p-[clamp(24px,3vw,36px)] text-white"
          >
            <div aria-hidden="true" className="absolute inset-0 bg-blueprint" />
            {/* Stylised coordinates card — the studio's "location pin" on the blueprint. */}
            <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-1/2">
              <span className="absolute -inset-16 animate-ping rounded-full border border-signal/30 [animation-duration:3s]" />
              <span className="absolute -inset-8 rounded-full border border-signal/40" />
              <span className="relative block size-4 rounded-full bg-signal shadow-[0_0_0_6px_rgb(198_244_50/.2)]" />
            </div>
            <div className="relative flex justify-between font-mono text-[11px] text-[#7f93c8]">
              <span>HQ / STUDIO</span>
              <span>6.4413° N, 7.4988° E</span>
            </div>
            <div className="relative">
              <div className="text-5xl font-semibold tracking-[-0.04em]">Enugu</div>
              <p className="mt-2 text-bp-text">{site.contact.address}</p>
              <p className="mt-1 font-mono text-xs text-[#7f93c8]">{site.contact.hours}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Numbers */}
      <section className="pb-[clamp(80px,10vw,140px)]">
        <div className="container-site">
          {/* PLACEHOLDER numbers — see content/home.ts */}
          <Reveal
            as="dl"
            className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse bg-white p-7">
                <dt className="mt-2.5 text-[14.5px] text-muted">{s.label}</dt>
                <dd className="text-[clamp(38px,4.4vw,56px)] leading-none font-semibold tracking-[-0.045em]">
                  {s.count ? <CountUp to={s.count} suffix={s.suffix} fallback={s.value} /> : s.value}
                </dd>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Principles */}
      <section className="relative overflow-hidden bg-bp py-[clamp(80px,10vw,140px)] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-blueprint [mask-image:linear-gradient(180deg,#000,transparent)]"
        />
        <div className="relative container-site">
          <SectionHeading
            dark
            eyebrow="How we think"
            title="Six principles we don't bend."
            aside={<Lead dark>They decide how we scope, staff, price and build — and what we say no to.</Lead>}
          />
          <div className="grid gap-px overflow-hidden rounded-card border border-[rgb(170_195_255/.2)] bg-[rgb(170_195_255/.2)] sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.num} delay={(i % 3) as 0 | 1 | 2} className="bg-bp p-[clamp(22px,3vw,34px)]">
                <span className="font-mono text-xs text-signal">{p.num}</span>
                <h3 className="mt-3 mb-2.5 text-[22px] tracking-[-0.025em]">{p.title}</h3>
                <p className="text-[15px] text-bp-text">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-[clamp(80px,10vw,140px)]">
        <div className="container-site">
          <SectionHeading
            eyebrow="The team"
            title="The people who'll build your product."
            aside={
              <div className="flex flex-col items-start gap-5">
                <Lead>Small, senior and hands-on. The people in your kick-off are the people writing your code.</Lead>
                <ButtonLink href="/careers" variant="ghost" size="sm" arrow>
                  Join the team
                </ButtonLink>
              </div>
            }
          />
          {/* PLACEHOLDER team — see content/company.ts */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {team.map((m, i) => (
              <Reveal key={m.role} delay={i as 0 | 1 | 2 | 3}>
                <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-card bg-linear-160 from-brand-50 to-brand-100">
                  <div aria-hidden="true" className="absolute inset-0 bg-grid-light opacity-60" />
                  <span className="relative text-6xl font-semibold tracking-[-0.05em] text-brand/70">{m.initials}</span>
                </div>
                <h3 className="mt-4 text-lg tracking-[-0.02em]">{m.name}</h3>
                <p className="text-[14.5px] text-muted">{m.role}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="pb-[clamp(80px,10vw,140px)]">
        <div className="container-site">
          <Reveal className="rounded-card border border-line bg-white p-[clamp(24px,4vw,48px)]">
            <Eyebrow>Industries we know</Eyebrow>
            <ul className="mt-6 flex flex-wrap gap-x-2 gap-y-1 text-[clamp(26px,3.6vw,48px)] font-medium tracking-[-0.035em]">
              {industries.map((ind, i) => (
                <li key={ind} className={i % 3 === 1 ? "text-brand" : i % 3 === 2 ? "text-muted-2" : ""}>
                  {ind}
                  {i < industries.length - 1 && <span className="text-line-2"> /</span>}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <Testimonial />
      <CtaBand />
    </>
  );
}
