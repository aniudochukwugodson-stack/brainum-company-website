import { caseStudies } from "@/content/work";
import { cn } from "@/lib/cn";
import { ArrowLink } from "@/components/ui/Button";
import { Lead, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CaseCard } from "@/components/work/CaseCard";

export function SelectedWork() {
  return (
    <section id="work" className="pb-[clamp(80px,10vw,140px)]">
      <div className="container-site">
        <SectionHeading
          eyebrow="Selected work"
          title="Products in the hands of real users."
          aside={
            <div className="flex flex-col items-start gap-5">
              <Lead>
                A few things we&apos;ve designed, built and still help run. Every project has a number we were hired to
                move.
              </Lead>
              <ArrowLink href="/work">View all case studies</ArrowLink>
            </div>
          }
        />

        <div className="grid grid-cols-12 gap-4 gap-y-12">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug} delay={i === 2 ? 1 : 0} className={cn("col-span-12", !c.featured && "md:col-span-6")}>
              <CaseCard c={c} wide={c.featured} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
