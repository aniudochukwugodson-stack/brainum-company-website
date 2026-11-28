import Link from "next/link";
import { cn } from "@/lib/cn";

/** The Brainum wordmark — always set in Pacifico. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="Brainum home" className={cn("pb-1 font-logo text-[30px] leading-none", className)}>
      Brainum
    </Link>
  );
}
