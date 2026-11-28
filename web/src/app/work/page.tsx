import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies } from "@/content/work";
import { industries } from "@/content/home";
import { cn } from "@/lib/cn";
import { CtaBand } from "@/components/ui/CtaBand";
import { ArrowRight } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { CaseCard } from "@/components/work/CaseCard";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Case studies from Brainum: logistics platforms, healthtech apps and fintech products designed, built and run by our team.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Case studies"
        title={
          <>
            Work that <span className="text-brand">moved a number.</span>
          </>
        }
        lead="Every engagement starts with a measurable goal — fewer late deliveries, faster payments, more repeat customers. Here's what that looked like in practice."
        crumbs={[{ label: "Work" }]}
      >
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-4">
          {[
            ["Projects shown", String(caseStudies.length).padStart(2, "0")],
            ["Industries served", String(industries.length).padStart(2, "0")],
            ["Avg. time to launch", "14 wks"],
            ["Still running today", "100%"],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse bg-white p-5 sm:p-6">
              <dt className="mt-1.5 font-mono text-xs text-muted">{label}</dt>
              <dd className="text-[clamp(28px,3vw,40px)] leading-none font-semibold tracking-[-0.04em]">{value}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="pb-[clamp(80px,10vw,140px)]">
        <div className="container-site grid grid-cols-12 gap-4 gap-y-14">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug} delay={i % 2 ? 1 : 0} className={cn("col-span-12", !c.featured && "md:col-span-6")}>
              <CaseCard c={c} wide={c.featured} headingLevel="h2" />
            </Reveal>
          ))}

          <Reveal delay={1} className="col-span-12 md:col-span-6">
            <Link
              href="/contact"
              className="group grid aspect-[16/10] place-items-center rounded-card border-2 border-dashed border-line-2 bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgb(30_75_255/.03)_14px_15px)] p-8 text-center transition-colors hover:border-brand"
            >
              <div>
                <span className="font-mono text-xs text-brand">0{caseStudies.length + 1} / Your project</span>
                <h2 className="mt-3 text-[clamp(24px,2.6vw,34px)] tracking-[-0.03em]">This space is reserved.</h2>
                <p className="mx-auto mt-2 max-w-[34ch] text-muted">
                  Tell us the number you want to move and we&apos;ll show you how we&apos;d get there.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 font-medium text-brand">
                  Start a project
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
