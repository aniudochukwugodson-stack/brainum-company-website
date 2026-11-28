import Link from "next/link";
import type { CaseStudy } from "@/content/work";
import { cn } from "@/lib/cn";
import { Chip } from "@/components/ui/primitives";
import { workPhotos } from "@/content/images";
import { Photo } from "@/components/ui/Photo";

export function CaseCard({
  c,
  wide,
  headingLevel = "h3",
}: {
  c: CaseStudy;
  wide?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const H = headingLevel;
  return (
    <Link href={`/work/${c.slug}`} className="group flex flex-col gap-[18px]">
      <div
        className={cn(
          "relative overflow-hidden rounded-card bg-line transition-transform duration-600 ease-out-expo group-hover:scale-[.99]",
          wide ? "aspect-[16/10] md:aspect-[21/9]" : "aspect-[16/10]",
        )}
      >
        <Photo
          photo={workPhotos[c.cover].cover}
          sizes={wide ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 768px) 600px, 100vw"}
          className="transition-transform duration-800 ease-out-expo group-hover:scale-[1.03]"
        />
        <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 font-mono text-[11px] text-ink backdrop-blur">
          {c.industry}
        </span>
      </div>
      <div className="flex items-start justify-between gap-5">
        <div>
          <H className="text-[clamp(22px,2.2vw,28px)] tracking-[-0.03em] transition-colors group-hover:text-brand">
            {c.title}
          </H>
          <p className="mt-1.5 max-w-[52ch] text-[15.5px] text-muted">{c.summary}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {c.tags.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </div>
        <div className="flex-none text-right">
          <b className="block text-[clamp(28px,3vw,40px)] leading-none font-semibold tracking-[-0.04em] text-brand">
            {c.stat.value}
          </b>
          <small className="font-mono text-[11.5px] text-muted">{c.stat.label}</small>
        </div>
      </div>
    </Link>
  );
}
