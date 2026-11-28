import { Eyebrow } from "@/components/ui/primitives";

export default function LegalLayout({ children }: LayoutProps<"/">) {
  return (
    <section className="relative overflow-hidden pt-[clamp(48px,7vw,96px)] pb-[clamp(80px,10vw,140px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-light [mask-image:radial-gradient(ellipse_70%_50%_at_20%_0%,#000_25%,transparent_70%)] opacity-70"
      />
      <div className="relative container-site">
        <div className="mx-auto max-w-[760px]">
          <Eyebrow>Legal</Eyebrow>
          {/* TODO(legal): have these pages reviewed by a Nigerian lawyer before launch. */}
          <div className="text-[17px] leading-[1.75] text-ink-3 [&>h1]:mt-5 [&>h1]:mb-3 [&>h1]:text-[clamp(38px,5vw,64px)] [&>h1]:leading-[1.05] [&>h1]:text-ink">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
