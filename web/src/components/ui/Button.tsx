import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { ArrowRight } from "./icons";

type Variant = "primary" | "ghost" | "light" | "ghostDark";
type Size = "md" | "sm" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-brand hover:bg-brand-600 hover:-translate-y-px",
  ghost: "border border-line-2 bg-white hover:border-ink",
  light: "bg-white text-ink hover:bg-brand-50",
  ghostDark: "border border-white/25 text-white hover:border-white",
};

const sizes: Record<Size, string> = {
  sm: "h-[42px] px-[18px] text-[15px]",
  md: "h-12 px-[22px] text-[15px]",
  lg: "h-14 px-7 text-base",
};

export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(
    "group inline-flex items-center justify-center gap-2.5 rounded-full font-medium whitespace-nowrap",
    "transition-[transform,background-color,box-shadow,border-color] duration-300 ease-out-expo",
    variants[variant],
    sizes[size],
    className,
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
};

export function ButtonLink({ variant, size, arrow, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...props}>
      {children}
      {arrow && (
        <ArrowRight className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-[3px]" />
      )}
    </Link>
  );
}

export function ArrowLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link className={cn("group inline-flex items-center gap-2 text-[15px] font-medium", className)} {...props}>
      {children}
      <ArrowRight className="size-[15px] transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
    </Link>
  );
}
