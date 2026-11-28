import { industries } from "@/content/home";

export function IndustriesMarquee() {
  const item =
    "inline-flex items-center gap-12 text-[19px] font-medium tracking-[-0.02em] whitespace-nowrap text-ink-3 after:size-1.5 after:rotate-45 after:rounded-[2px] after:bg-brand/50";
  return (
    <div aria-label="Industries we build for" className="overflow-hidden border-y border-line bg-white py-[22px]">
      <div className="flex items-center gap-7">
        <span className="flex-none pl-[clamp(16px,4vw,40px)] font-mono text-xs tracking-[0.08em] text-muted uppercase max-md:hidden">
          We build for
        </span>
        <div className="group flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <ul className="flex w-max animate-marquee gap-12 group-hover:[animation-play-state:paused]">
            {industries.map((name) => (
              <li key={name} className={item}>
                {name}
              </li>
            ))}
            {industries.map((name) => (
              <li key={`dup-${name}`} aria-hidden="true" className={item}>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
