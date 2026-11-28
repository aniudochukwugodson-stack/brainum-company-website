import { testimonial as t } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";

// PLACEHOLDER quote — see content/home.ts
export function Testimonial() {
  return (
    <section id="about" className="pb-[clamp(80px,10vw,140px)]">
      <div className="container-site">
        <Reveal
          as="figure"
          className="grid items-start gap-[clamp(24px,5vw,72px)] border-t border-line pt-[clamp(40px,5vw,60px)] md:grid-cols-[auto_1fr]"
        >
          <div
            aria-hidden="true"
            className="h-[50px] font-logo text-[clamp(90px,12vw,160px)] leading-[.7] text-brand md:h-auto"
          >
            “
          </div>
          <div>
            <blockquote className="text-[clamp(24px,3vw,40px)] leading-[1.22] font-medium tracking-[-0.03em]">
              {t.before}
              <em className="text-brand not-italic">{t.highlight}</em>
              {t.after}
            </blockquote>
            <figcaption className="mt-[30px] flex items-center gap-3.5">
              <div
                aria-hidden="true"
                className="grid size-12 place-items-center rounded-full bg-linear-135 from-brand to-[#7c95ff] font-semibold text-white"
              >
                {t.initials}
              </div>
              <div>
                <b className="block font-semibold">{t.name}</b>
                <small className="text-sm text-muted">{t.role}</small>
              </div>
            </figcaption>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
