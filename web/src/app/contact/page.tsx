import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/content/site";
import { ContactForm, ContactFormWithBrief } from "@/components/contact/ContactForm";
import { Clock, Lock } from "@/components/ui/icons";
import { Eyebrow } from "@/components/ui/primitives";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Brainum about your project. A strategist replies within one working day.",
  alternates: { canonical: "/contact" },
};

const nextSteps = [
  { title: "We reply", body: "Within one working day, with a few questions or times for a call." },
  { title: "30-minute call", body: "We talk through the problem, your goals and constraints. No pitch deck." },
  { title: "A clear proposal", body: "Scope, timeline and cost — or a recommendation to start with Discovery." },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Tell us what you&apos;re <span className="text-brand">building.</span>
          </>
        }
        lead="Share as much or as little as you know. A strategist — not a salesperson — reads every message and replies within one working day."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="pb-[clamp(80px,10vw,140px)]">
        <div className="container-site grid items-start gap-4 lg:grid-cols-[1.35fr_.65fr]">
          <Reveal className="relative">
            {/* The brief comes from the URL, which is only known at request time. */}
            <Suspense fallback={<ContactForm />}>
              <ContactFormWithBrief />
            </Suspense>
          </Reveal>

          <Reveal delay={1} className="grid gap-4 lg:sticky lg:top-24">
            <div className="rounded-card bg-ink p-7 text-white">
              <Eyebrow dark>What happens next</Eyebrow>
              <ol className="mt-6 grid gap-5">
                {nextSteps.map((s, i) => (
                  <li key={s.title} className="grid grid-cols-[auto_1fr] gap-4">
                    <span className="grid size-8 place-items-center rounded-full border border-signal font-mono text-xs text-signal">
                      {i + 1}
                    </span>
                    <div>
                      <b className="block font-semibold">{s.title}</b>
                      <p className="mt-0.5 text-[14.5px] text-[#a9b4cc]">{s.body}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-ink-3 pt-5 text-[13.5px] text-[#8e9ab6]">
                <span className="inline-flex items-center gap-2">
                  <Clock className="size-4 text-signal" /> Reply in 24h
                </span>
                <span className="inline-flex items-center gap-2">
                  <Lock className="size-4 text-signal" /> NDA on request
                </span>
              </div>
            </div>

            <div className="rounded-card border border-line bg-white p-7">
              <Eyebrow>Prefer to talk?</Eyebrow>
              <ul className="mt-5 grid gap-4 text-[15.5px]">
                <li>
                  <span className="block font-mono text-xs text-muted">Email</span>
                  <a href={`mailto:${site.contact.email}`} className="font-medium hover:text-brand">
                    {site.contact.email}
                  </a>
                </li>
                <li>
                  <span className="block font-mono text-xs text-muted">Phone</span>
                  <a href={site.contact.phoneHref} className="font-medium hover:text-brand">
                    {site.contact.phone}
                  </a>
                </li>
                <li>
                  <span className="block font-mono text-xs text-muted">WhatsApp</span>
                  <a href={site.contact.whatsapp} className="font-medium hover:text-brand">
                    Chat with us ↗
                  </a>
                </li>
                <li>
                  <span className="block font-mono text-xs text-muted">Studio</span>
                  {site.contact.address}
                  <span className="block text-sm text-muted">{site.contact.hours}</span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
