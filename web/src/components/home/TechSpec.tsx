import { stack } from "@/content/home";
import { Lead, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";

export function TechSpec() {
  return (
    <section id="stack" className="py-[clamp(80px,10vw,140px)]">
      <div className="container-site">
        <SectionHeading
          eyebrow="Tech specification"
          title="Proven tools, chosen for the job."
          aside={
            <Lead>
              We&apos;re not loyal to frameworks — we&apos;re loyal to outcomes. This is what we reach for most, and why
              it&apos;s easy for your team to take over.
            </Lead>
          }
        />
        <Reveal className="overflow-hidden rounded-card border border-line bg-white">
          <div className="flex justify-between border-b border-line bg-paper px-6 py-3.5 font-mono text-xs text-muted">
            <span>BRAINUM / STACK.SPEC</span>
            <span>REV 2026.11</span>
          </div>
          <dl>
            {stack.map((row) => (
              <div
                key={row.label}
                className="grid border-b border-line transition-colors last:border-b-0 hover:bg-[#fbfcfe] md:grid-cols-[220px_1fr]"
              >
                <dt className="flex items-center gap-3 px-5 pt-[18px] font-mono text-[13px] text-muted md:px-6 md:py-[22px]">
                  <span className="text-brand">{row.num}</span>
                  {row.label}
                </dt>
                <dd className="flex flex-wrap items-center gap-2 px-5 pt-3 pb-5 md:px-6 md:py-4">
                  {row.items.map((t) => (
                    <span
                      key={t}
                      className="rounded-[10px] border border-line bg-white px-3.5 py-[7px] text-[15px] font-medium transition-colors hover:border-brand hover:text-brand"
                    >
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
