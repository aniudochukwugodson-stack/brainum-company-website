import { processSteps, stats } from "@/content/home";
import { Lead, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { CountUp } from "./CountUp";

export function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-bp py-[clamp(80px,10vw,140px)] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 [background-image:linear-gradient(rgb(140_170_255/.10)_1px,transparent_1px),linear-gradient(90deg,rgb(140_170_255/.10)_1px,transparent_1px)] [mask-image:linear-gradient(180deg,#000,transparent_85%)] [background-size:64px_64px]"
      />
      <div className="relative container-site">
        <SectionHeading
          dark
          eyebrow="How we work"
          title="A blueprint before a single line of code."
          aside={
            <Lead dark>
              Four clear phases, a fixed point of contact, and something real in your hands at the end of every one. No
              black boxes.
            </Lead>
          }
        />

        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 lg:border-t lg:border-[rgb(170_195_255/.25)]">
          {processSteps.map((step, i) => (
            <Reveal
              as="li"
              key={step.num}
              delay={i as 0 | 1 | 2 | 3}
              className="relative border-t border-[rgb(170_195_255/.25)] px-[22px] pt-[30px] pb-[26px] before:absolute before:-top-1.5 before:left-[22px] before:size-[11px] before:rounded-full before:border-2 before:border-signal before:bg-bp lg:border-t-0 lg:border-l lg:border-[rgb(170_195_255/.14)] lg:px-7 lg:pt-[34px] lg:pb-2.5 lg:before:left-7 lg:first:border-l-0 lg:first:pl-0 lg:first:before:left-0"
            >
              <span className="font-mono text-xs text-signal">
                {step.num} · {step.when}
              </span>
              <h3 className="mt-3.5 mb-2.5 text-2xl tracking-[-0.025em]">{step.title}</h3>
              <p className="mb-5 text-[15px] text-bp-text">{step.body}</p>
              <div className="mb-2 font-mono text-[11.5px] tracking-[0.06em] text-[#7f93c8] uppercase">You get</div>
              <ul className="grid gap-[7px]">
                {step.gets.map((g) => (
                  <li
                    key={g}
                    className="flex items-start gap-2.5 text-[14.5px] text-[#e2e9ff] before:mt-[5px] before:size-3 before:flex-none before:rounded-[3px] before:border before:border-signal/80 before:bg-[linear-gradient(135deg,transparent_45%,rgb(198_244_50/.9)_45%_55%,transparent_55%)]"
                  >
                    {g}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ol>

        {/* PLACEHOLDER numbers — see content/home.ts */}
        <Reveal
          as="dl"
          className="mt-[clamp(64px,8vw,100px)] grid grid-cols-2 overflow-hidden rounded-card border border-[rgb(170_195_255/.22)] md:grid-cols-4"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse border-[rgb(170_195_255/.22)] p-7 ${i % 2 ? "border-l" : ""} ${i >= 2 ? "border-t md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
            >
              <dt className="mt-2.5 text-[14.5px] text-bp-text">{s.label}</dt>
              <dd className="text-[clamp(38px,4.4vw,56px)] leading-none font-semibold tracking-[-0.045em]">
                {s.count ? <CountUp to={s.count} suffix={s.suffix} fallback={s.value} /> : s.value}
              </dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
