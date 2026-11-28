import Link from "next/link";
import { cacheLife } from "next/cache";
import { footerNav, site, socials } from "@/content/site";
import { Social } from "@/components/ui/icons";
import { Logo } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";

async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer id="contact" className="overflow-hidden bg-ink pt-[clamp(64px,8vw,96px)] text-[#a9b4cc]">
      <div className="container-site">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo className="text-white" />
            <p className="mt-4 mb-[22px] max-w-[34ch]">{site.tagline}</p>
            <NewsletterForm />
            <div className="mt-[22px] flex gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid size-[38px] place-items-center rounded-full border border-ink-3 transition-colors hover:border-white hover:text-white"
                >
                  <Social name={s.icon} className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {footerNav.map((col) => (
            <div key={col.title}>
              <h2 className="mb-4 font-mono text-xs font-medium tracking-[0.08em] text-[#6e7a96] uppercase">
                {col.title}
              </h2>
              <ul className="grid gap-2.5 text-[15px]">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="hover:text-white">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="mb-4 font-mono text-xs font-medium tracking-[0.08em] text-[#6e7a96] uppercase">
              Get in touch
            </h2>
            <ul className="grid gap-2.5 text-[15px]">
              <li>
                <a href={`mailto:${site.contact.email}`} className="hover:text-white">
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a href={site.contact.phoneHref} className="hover:text-white">
                  {site.contact.phone}
                </a>
              </li>
              <li>{site.contact.address}</li>
              <li className="mt-1.5 font-mono text-[12.5px] text-[#6e7a96]">{site.contact.hours}</li>
            </ul>
            <a
              href={site.travelUrl}
              className="mt-[22px] inline-flex items-center gap-2 rounded-full border border-ink-3 px-3.5 py-2 text-sm text-[#d5ddf0] hover:border-[#5e6b88]"
            >
              Brainum Travel <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-3 border-t border-ink-3 py-7 text-[13.5px]">
          <span>
            © <CopyrightYear /> Brainum. All rights reserved.
          </span>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="-mb-[0.18em] text-center font-logo text-[clamp(110px,24vw,340px)] leading-[0.95] text-transparent select-none [-webkit-text-stroke:1px_var(--color-ink-3)]"
      >
        Brainum
      </div>
    </footer>
  );
}
