import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/**
 * Cinematic button set.
 *
 * Baykar-style controls are hard-edged, uppercase and small. Three variants
 * only: a solid white "primary", a hairline "outline", and a bare "text" link
 * with a drawn rule. No radii, no shadows, no gradients.
 */
type Variant = "primary" | "outline" | "solid" | "text";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn inline-flex items-center justify-center gap-2 font-display font-medium uppercase tracking-[0.14em] transition-colors duration-300 disabled:pointer-events-none disabled:opacity-40";

const variants: Record<Variant, string> = {
  primary: "bg-white text-[#0a0b0d] hover:bg-[#d7dbe1]",
  solid: "bg-cobalt text-white hover:bg-cobalt-deep",
  outline: "border border-white/25 text-white hover:border-white hover:bg-white/5",
  text: "px-0 text-ink hover:text-white",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[10.5px]",
  md: "h-11 px-6 text-[11px]",
  lg: "h-13 px-8 text-[12px]",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  icon?: ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  icon,
  ...rest
}: CommonProps & ComponentPropsWithoutRef<"button">) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...rest}
    >
      {children}
      {icon}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  icon,
  href,
  external,
  ...rest
}: CommonProps &
  Omit<ComponentPropsWithoutRef<"a">, "href"> & { href: string; external?: boolean }) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
        {icon}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
      {icon}
    </Link>
  );
}

/**
 * The house call-to-action: uppercase label, arrow that steps forward on
 * hover, and a rule underneath that draws in from the left.
 */
export function CtaLink({
  href,
  children,
  className,
  tone = "ink",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: "ink" | "muted" | "accent";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "link-rule font-display text-[11px] font-medium tracking-[0.16em] uppercase transition-colors duration-300",
        tone === "ink" && "text-ink hover:text-white",
        tone === "muted" && "text-muted hover:text-ink",
        tone === "accent" && "text-cobalt-ink hover:text-white",
        className,
      )}
    >
      {children}
      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-px group-hover:translate-x-px" strokeWidth={1.8} aria-hidden="true" />
    </Link>
  );
}
