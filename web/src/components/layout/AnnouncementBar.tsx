import Link from "next/link";
import { site } from "@/content/site";

export function AnnouncementBar() {
  return (
    <div className="bg-ink px-4 py-[9px] text-center text-[13.5px] text-[#c9d2e6]">
      <Link href={site.announcement.href} className="inline-flex items-center gap-2 font-medium text-white">
        <span
          aria-hidden="true"
          className="size-[7px] rounded-full bg-signal shadow-[0_0_0_4px_rgb(198_244_50/0.18)]"
        />
        {site.announcement.text}
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
