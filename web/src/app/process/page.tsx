import type { Metadata } from "next";
import { processDetail, rituals } from "@/content/company";
import { engagementModels } from "@/content/services";
import { pagePhotos } from "@/content/images";
import { Photo } from "@/components/ui/Photo";
import { Faq } from "@/components/home/Faq";
import { CtaBand } from "@/components/ui/CtaBand";
import { Check } from "@/components/ui/icons";
import { Eyebrow, Lead, SectionHeading } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Process",
  description:
    "How Brainum works: Discover, Design, Build, Launch & grow — four clear phases with something real in your hands at the end of each.",
  alternates: { canonical: "/process" },
};

const processFaqs = [
  {
    q: "How involved do we need to be?",
    a: "About an hour a week for a decision-maker — mainly the weekly demo — plus quick answers in the shared channel. More during Discovery, when we need your knowledge most.",
  },
  {
    q: "What if we want to change something mid-project?",
    a: "That's normal. On fixed-scope projects we size the change, show you the trade-off and you decide. On dedicated-team engagements you simply re-prioritise at the next sprint.",
  },
  {
    q: "What happens if the project runs late?",
    a: "You'll know early — risks are on the monthly one-page report from week one. On fixed-price work, overruns caused by our estimates are our cost, not yours.",
  },
  {
    q: "Do you sign NDAs?",
    a: "Yes, before the first detailed conversation if you'd like. Our standard contract also covers confidentiality and full IP assignment to you.",
  },
];

export default function ProcessPage() {
  // Rough proportions of a 16-week project, for the timeline bar.
  const spans = [
    { label: "Discover", start: 0, len: 2 },
    { label: "Design", start: 1.5, len: 3.5 },
    { label: "Build", start: 4.5, len: 9.5 },
    { label: "Launch", start: 14, len: 2 },
  ];
  const total = 16;

  return (
    <>
      <PageHero
        eyebrow="How we work"
        title={
          <>
            A blueprint before <span className="text-brand">a single line of code.</span>
          </>
        }
        lead="Four clear phases, a fixed point of contact, and something real in your hands at the end of every one. No black boxes, no surprises on the invoice."
        crumbs={[{ label: "Process" }]}
      >
        {/* Timeline */}
        <div className="overflow-hidden rounded-card border border-line bg-white p-[clamp(18px,3vw,32px)]">
          <div className="mb-5 flex justify-between font-mono text-xs text-muted">
            <span>TYPICAL 16-WEEK PROJECT</span>
            <span className="max-sm:hidden">WEEKS →</span>
          </div>
          <div className="relative grid gap-2.5">
            <div aria-hidden="true" className="absolute inset-0 grid grid-cols-16">
              {Array.from({ length: total }, (_, i) => (
                <span key={i} className="border-l border-dashed border-line first:border-0" />
              ))}
            </div>
            {spans.map((s, i) => (
              <div key={s.label} className="relative h-10">
                <div
                  className={`absolute inset-y-0 flex items-center rounded-lg px-3 text-[13.5px] font-medium ${
                    i === 2 ? "bg-brand text-white" : i === 3 ? "bg-signal text-ink" : "bg-brand-100 text-brand-600"
                  }`}
                  style={{ left: `${(s.start / total) * 100}%`, width: `${(s.len / total) * 100}%` }}
                >
                  <span className="truncate">{s.label}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-4 font-mono text-[11px] text-muted-2 sm:grid-cols-8">
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i} className={i % 2 ? "max-sm:hidden" : ""}>
                W{i * 2 + 1}
              </span>
            ))}
          </div>
        </div>
      </PageHero>

      {/* Phases */}
      <section className="pb-[clamp(80px,10vw,140px)]">
        <div className="container-site grid gap-4">
          {processDetail.map((p, i) => (
            <Reveal
              as="article"
              key={p.num}
              className="grid gap-8 rounded-card border border-line bg-white p-[clamp(24px,4vw,48px)] lg:grid-cols-[.9fr_1.1fr]"
            >
              <div>
                <div className="flex items-baseline gap-4">
                  <span className="text-[clamp(56px,7vw,96px)] leading-none font-semibold tracking-[-0.06em] text-line-2">
                    {p.num}
                  </span>
                  <span className="font-mono text-xs text-brand">{p.when}</span>
                </div>
                <h2 className="mt-4 text-[clamp(32px,3.8vw,48px)]">{p.title}</h2>
                <p className="mt-3 max-w-[40ch] text-[17px] text-muted">{p.goal}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-inner bg-paper p-5">
                  <div className="font-mono text-[11.5px] tracking-[0.06em] text-muted uppercase">What happens</div>
                  <ul className="mt-4 grid gap-2.5">
                    {p.activities.map((a) => (
                      <li key={a} className="flex items-start gap-2.5 text-[15px]">
                        <span className="mt-[9px] size-1.5 flex-none rounded-full bg-ink-3" />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`rounded-inner p-5 ${i === 3 ? "bg-ink text-white" : "bg-brand-50"}`}>
                  <div
                    className={`font-mono text-[11.5px] tracking-[0.06em] uppercase ${i === 3 ? "text-signal" : "text-brand"}`}
                  >
                    You get
                  </div>
                  <ul className="mt-4 grid gap-2.5">
                    {p.outputs.map((o) => (
                      <li key={o} className="flex items-start gap-2.5 text-[15px] font-medium">
                        <Check className={`mt-1 size-3.5 flex-none ${i === 3 ? "text-signal" : "text-brand"}`} />
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pb-[clamp(56px,7vw,96px)]">
        <Reveal className="container-site">
          <div className="relative aspect-[16/10] overflow-hidden rounded-card bg-line sm:aspect-[21/9]">
            <Photo photo={pagePhotos.process} sizes="(min-width: 1280px) 1200px, 100vw" />
          </div>
        </Reveal>
      </section>

      {/* Rituals */}
      <section className="relative overflow-hidden bg-bp py-[clamp(80px,10vw,140px)] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-blueprint [mask-image:linear-gradient(180deg,#000,transparent)]"
        />
        <div className="relative container-site">
          <SectionHeading
            dark
            eyebrow="Working rhythm"
            title="You'll always know where things stand."
            aside={
              <Lead dark>
                A light, predictable rhythm of check-ins — enough to keep you in control, never so much that it eats
                your week.
              </Lead>
            }
          />
          <div className="grid gap-px overflow-hidden rounded-card border border-[rgb(170_195_255/.2)] bg-[rgb(170_195_255/.2)] sm:grid-cols-2 lg:grid-cols-5">
            {rituals.map((r, i) => (
              <Reveal key={r.title} delay={(i % 4) as 0 | 1 | 2 | 3} className="bg-bp p-6">
                <span className="font-mono text-xs text-signal">{r.when}</span>
                <h3 className="mt-3 mb-2 text-xl tracking-[-0.02em]">{r.title}</h3>
                <p className="text-[14.5px] text-bp-text">{r.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Models summary */}
      <section className="py-[clamp(80px,10vw,140px)]">
        <div className="container-site">
          <Reveal>
            <Eyebrow>Engagement models</Eyebrow>
          </Reveal>
          <div className="mt-6 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3">
            {engagementModels.map((m) => (
              <Reveal key={m.name} className="bg-white p-7">
                <h3 className="text-2xl tracking-[-0.025em]">{m.name}</h3>
                <p className="mt-1 font-mono text-xs text-brand">{m.best}</p>
                <p className="mt-3 text-[15.5px] text-muted">{m.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Faq items={processFaqs} title="Questions about the process." />
      <CtaBand />
    </>
  );
}
