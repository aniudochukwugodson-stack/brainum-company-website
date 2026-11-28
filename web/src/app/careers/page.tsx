import type { Metadata } from "next";
import Link from "next/link";
import { careers, principles } from "@/content/company";
import { site } from "@/content/site";
import { pagePhotos } from "@/content/images";
import { Photo } from "@/components/ui/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight } from "@/components/ui/icons";
import { Eyebrow, Lead, SectionHeading } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Careers",
  description: "Join Brainum — build real products with a small, senior team in Enugu, Nigeria.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  const { perks, roles } = careers;
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Do the best work of your career, <span className="text-brand">from Enugu.</span>
          </>
        }
        lead="We're a small team that cares about craft: clean code, thoughtful design and products that hold up in the real world. If that sounds like you, we'd like to meet."
        crumbs={[{ label: "Careers" }]}
      />

      <section className="pb-[clamp(56px,7vw,96px)]">
        <Reveal className="container-site">
          <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-line sm:aspect-[21/9]">
            <Photo photo={pagePhotos.careers} sizes="(min-width: 1280px) 1200px, 100vw" hero />
          </div>
        </Reveal>
      </section>

      <section className="pb-[clamp(80px,10vw,140px)]">
        <div className="container-site grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((p, i) => (
            <Reveal key={p.title} delay={i as 0 | 1 | 2 | 3} className="rounded-card border border-line bg-white p-7">
              <span className="font-mono text-xs text-brand">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-3 mb-2 text-[22px] tracking-[-0.025em]">{p.title}</h2>
              <p className="text-[15px] text-muted">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="roles" className="pb-[clamp(80px,10vw,140px)]">
        <div className="container-site">
          <SectionHeading
            eyebrow="Open roles"
            title={roles.length ? "We're hiring." : "No open roles right now."}
            aside={
              <Lead>
                {roles.length
                  ? "Don't tick every box? Apply anyway — we hire for how you think, not just your CV."
                  : "We still want to hear from great engineers and designers. Send us your work and we'll reach out when something fits."}
              </Lead>
            }
          />
          {roles.length > 0 ? (
            <ul className="border-t border-line">
              {roles.map((r) => (
                <li key={r.title} className="border-b border-line">
                  <Link href={r.href} className="group flex flex-wrap items-center justify-between gap-4 py-6">
                    <span className="text-[clamp(20px,2vw,26px)] font-medium tracking-[-0.02em] group-hover:text-brand">
                      {r.title}
                    </span>
                    <span className="flex items-center gap-6 font-mono text-xs text-muted">
                      {r.type} · {r.location}
                      <ArrowRight className="size-4 text-ink transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <Reveal className="flex flex-wrap items-center justify-between gap-6 rounded-card border-2 border-dashed border-line-2 p-[clamp(24px,4vw,44px)]">
              <div>
                <p className="text-[clamp(20px,2.2vw,28px)] font-medium tracking-[-0.025em]">
                  Send a portfolio, GitHub or a project you&apos;re proud of.
                </p>
                <p className="mt-2 text-muted">A short note about what you want to work on next goes a long way.</p>
              </div>
              <ButtonLink href={`mailto:${site.contact.email}?subject=Careers%20at%20Brainum`} arrow>
                Email us
              </ButtonLink>
            </Reveal>
          )}
        </div>
      </section>

      <section className="relative overflow-hidden bg-bp py-[clamp(80px,10vw,140px)] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-blueprint [mask-image:linear-gradient(180deg,#000,transparent)]"
        />
        <div className="relative container-site">
          <Reveal>
            <Eyebrow dark>What we value</Eyebrow>
          </Reveal>
          <ul className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
            {principles.map((p) => (
              <Reveal as="li" key={p.num} className="border-t border-[rgb(170_195_255/.2)] pt-5">
                <h3 className="text-xl tracking-[-0.02em]">
                  <span className="mr-3 font-mono text-xs text-signal">{p.num}</span>
                  {p.title}
                </h3>
                <p className="mt-2 text-[15px] text-bp-text">{p.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
