import type { ReactNode } from "react";
import { site } from "@/content/site";
import { ButtonLink } from "./Button";
import { Clock, Lock } from "./icons";
import { Eyebrow } from "./primitives";
import { Reveal } from "./Reveal";

/** Closing call to action used at the bottom of inner pages. */
export function CtaBand({
  eyebrow = "Start a project",
  title = (
    <>
      Have something in mind? <span className="text-signal">Let&apos;s blueprint it.</span>
    </>
  ),
  body = "Tell us what you're trying to build. A strategist — not a salesperson — replies within one working day.",
}: {
  eyebrow?: string;
  title?: ReactNode;
  body?: string;
}) {
  return (
    <section className="pb-[clamp(80px,10vw,140px)]">
      <Reveal className="container-site">
        <div className="relative overflow-hidden rounded-[clamp(22px,3vw,34px)] bg-ink p-[clamp(32px,6vw,72px)] text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-[260px] -right-[200px] size-[620px] bg-[radial-gradient(circle,rgb(30_75_255/.55),transparent_65%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 [background-image:linear-gradient(rgb(255_255_255/.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.04)_1px,transparent_1px)] [background-size:48px_48px]"
          />
          <div className="relative grid items-end gap-8 lg:grid-cols-[1.4fr_auto]">
            <div>
              <Eyebrow dark>{eyebrow}</Eyebrow>
              <h2 className="mt-5 max-w-[20ch] text-[clamp(32px,4.4vw,56px)]">{title}</h2>
              <p className="mt-4 max-w-[52ch] text-[17px] text-[#a9b4cc]">{body}</p>
              <div className="mt-6 flex flex-wrap gap-x-7 gap-y-3 text-sm text-[#8e9ab6]">
                <span className="inline-flex items-center gap-2">
                  <Clock className="size-4 text-signal" />
                  Reply within 24 hours
                </span>
                <span className="inline-flex items-center gap-2">
                  <Lock className="size-4 text-signal" />
                  NDA on request
                </span>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/contact" size="lg" arrow>
                Start a project
              </ButtonLink>
              <ButtonLink href={site.contact.whatsapp} size="lg" variant="ghostDark">
                WhatsApp us
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
