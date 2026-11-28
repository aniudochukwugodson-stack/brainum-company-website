import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/primitives";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-[clamp(96px,14vw,180px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-light [mask-image:radial-gradient(ellipse_60%_60%_at_50%_30%,#000_30%,transparent_75%)] opacity-70"
      />
      <div className="relative container-site text-center">
        <Eyebrow>Error 404 · Page not found</Eyebrow>
        <h1 className="mx-auto mt-6 max-w-[16ch] text-[clamp(40px,6vw,76px)]">
          This page isn&apos;t on the <span className="text-brand">blueprint</span> yet.
        </h1>
        <p className="mx-auto mt-5 max-w-[46ch] text-lg text-muted">
          It may still be under construction, or the link is out of date.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" arrow>
            Back to home
          </ButtonLink>
          <ButtonLink href="/contact" variant="ghost">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
