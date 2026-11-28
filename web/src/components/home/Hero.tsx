import { heroPoints } from "@/content/home";
import { ButtonLink } from "@/components/ui/Button";
import { Check } from "@/components/ui/icons";
import { Eyebrow, Lead } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { BlueprintCompare } from "./BlueprintCompare";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-[clamp(56px,8vw,104px)] pb-[clamp(56px,7vw,96px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-light [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_30%,transparent_75%)] opacity-70"
      />
      <div className="relative container-site">
        <div className="mx-auto max-w-[980px] text-center">
          <Reveal>
            <Eyebrow className="max-sm:before:hidden">Software studio · Enugu → Worldwide</Eyebrow>
          </Reveal>
          <Reveal as="h1" delay={1} className="my-[22px] text-[40px] sm:text-[clamp(44px,7.4vw,96px)]">
            We blueprint and build software that{" "}
            <span className="relative text-brand sm:whitespace-nowrap">
              runs your business.
              <svg
                viewBox="0 0 400 20"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-x-0 bottom-[-0.08em] h-[0.22em] w-full overflow-visible"
              >
                <path
                  d="M4 14 C 90 4, 210 4, 396 12"
                  className="animate-draw fill-none stroke-brand [stroke-width:3] opacity-45 [stroke-dasharray:420] [stroke-dashoffset:420] [stroke-linecap:round] motion-reduce:[stroke-dashoffset:0]"
                />
              </svg>
            </span>
          </Reveal>
          <Reveal delay={2}>
            <Lead className="mx-auto">
              Brainum is a team of engineers and designers who turn complex operations into fast, dependable products —
              web platforms, mobile apps and the cloud they run on.
            </Lead>
          </Reveal>
          <Reveal delay={3} className="mt-[34px] flex flex-wrap justify-center gap-3">
            <ButtonLink href="/#start" arrow>
              Start a project
            </ButtonLink>
            <ButtonLink href="/#work" variant="ghost">
              See our work
            </ButtonLink>
          </Reveal>
          <Reveal
            as="ul"
            delay={3}
            className="mt-[30px] flex flex-wrap justify-center gap-x-[clamp(16px,3vw,36px)] gap-y-2 font-mono text-[12.5px] text-muted"
          >
            {heroPoints.map((p) => (
              <li key={p} className="inline-flex items-center gap-2">
                <Check className="size-3.5 text-brand" />
                {p}
              </li>
            ))}
          </Reveal>
        </div>

        <Reveal delay={2} className="mt-[clamp(48px,6vw,72px)]">
          <BlueprintCompare />
        </Reveal>
      </div>
    </section>
  );
}
