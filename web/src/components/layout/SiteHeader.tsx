"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { mainNav } from "@/content/site";
import { cn } from "@/lib/cn";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "./Logo";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b backdrop-blur-[14px] backdrop-saturate-[1.8] transition-colors duration-300",
          scrolled ? "border-line bg-paper/92" : "border-transparent bg-paper/78",
        )}
      >
        <div className="container-site flex h-[72px] items-center justify-between">
          <Logo />

          <nav aria-label="Primary" className="max-[900px]:hidden">
            <ul className="flex gap-1">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-full px-3.5 py-2 text-[15px] text-ink-3 transition-colors hover:bg-ink/5 hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <ButtonLink href="/contact" variant="ghost" size="sm" className="max-[900px]:hidden">
              Contact
            </ButtonLink>
            <ButtonLink href="/contact" size="sm" arrow className="max-[900px]:hidden">
              Start a project
            </ButtonLink>
            <button
              type="button"
              className="group inline-flex size-11 items-center justify-center rounded-xl min-[901px]:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-[1.5px] w-5 bg-ink transition-colors group-aria-expanded:bg-transparent before:absolute before:top-[-6px] before:left-0 before:h-[1.5px] before:w-5 before:bg-ink before:transition-transform before:duration-300 group-aria-expanded:before:translate-y-[6px] group-aria-expanded:before:rotate-45 after:absolute after:top-[6px] after:left-0 after:h-[1.5px] after:w-5 after:bg-ink after:transition-transform after:duration-300 group-aria-expanded:after:-translate-y-[6px] group-aria-expanded:after:-rotate-45" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        inert={!open}
        className={cn(
          "fixed inset-x-0 top-[72px] bottom-0 z-[49] bg-paper px-[clamp(16px,4vw,40px)] py-6 transition-[opacity,transform] duration-300 ease-out-expo min-[901px]:hidden",
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
        )}
      >
        {[...mainNav, { label: "Contact", href: "/#contact" }].map((item) => (
          <Link
            key={item.label}
            href={item.href}
            onClick={close}
            className="flex items-center justify-between border-b border-line py-[18px] text-2xl font-medium tracking-[-0.02em]"
          >
            {item.label} <span aria-hidden="true">→</span>
          </Link>
        ))}
        <ButtonLink href="/contact" onClick={close} size="lg" className="mt-7 w-full">
          Start a project
        </ButtonLink>
      </div>
    </>
  );
}
