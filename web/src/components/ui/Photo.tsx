import Image from "next/image";
import type { Photo as PhotoData } from "@/content/images";
import { cn } from "@/lib/cn";

/**
 * Responsive, blur-up photo that fills its parent. The parent must be `relative` with a size or aspect ratio.
 * Pass `hero` for the main above-the-fold image so it is fetched first.
 */
export function Photo({
  photo,
  sizes,
  hero,
  className,
  decorative,
}: {
  photo: PhotoData;
  sizes: string;
  hero?: boolean;
  className?: string;
  /** Hide from screen readers when nearby text already describes the image. */
  decorative?: boolean;
}) {
  return (
    <Image
      src={photo.src}
      alt={decorative ? "" : photo.alt}
      fill
      sizes={sizes}
      placeholder="blur"
      fetchPriority={hero ? "high" : undefined}
      loading={hero ? "eager" : undefined}
      className={cn("object-cover", className)}
    />
  );
}

/** Captioned photo for article bodies. */
export function Figure({ photo, caption }: { photo: PhotoData; caption?: string }) {
  return (
    <figure className="my-10">
      <div className="relative aspect-[16/9] overflow-hidden rounded-inner bg-line">
        <Photo photo={photo} sizes="(min-width: 760px) 720px, 100vw" />
      </div>
      {caption && <figcaption className="mt-3 text-center text-[14px] text-muted">{caption}</figcaption>}
    </figure>
  );
}
