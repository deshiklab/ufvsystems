import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export interface Crumb {
  label: string;
  href?: string;
}

/**
 * Interior page masthead: warm paper, hairline bottom rule, breadcrumb and an
 * optional aside carrying page-level facts (e.g. "last reviewed" dates).
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs = [],
  aside,
  children,
  tone = "paper",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  crumbs?: Crumb[];
  aside?: ReactNode;
  children?: ReactNode;
  tone?: "paper" | "surface" | "stone";
}) {
  const bg = tone === "surface" ? "bg-surface" : tone === "stone" ? "bg-stone/50" : "bg-paper";

  return (
    <section className={cn("border-b border-border", bg)}>
      <div className="shell pt-7 pb-10 lg:pt-8 lg:pb-14">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1 text-[11.5px] text-muted">
              <li>
                <Link href="/" className="transition-colors hover:text-ink">
                  Home
                </Link>
              </li>
              {crumbs.map((crumb, i) => (
                <li key={`${crumb.label}-${i}`} className="flex items-center gap-1">
                  <ChevronRight className="size-3 text-muted/45" strokeWidth={2.2} aria-hidden="true" />
                  {crumb.href ? (
                    <Link href={crumb.href} className="transition-colors hover:text-ink">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-ink" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="eyebrow-accent flex items-center gap-2.5">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-cobalt" />
              {eyebrow}
            </p>
            <h1 className="mt-4 text-display-lg font-display font-extrabold tracking-[-0.03em] text-ink">
              {title}
            </h1>
            {description && (
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">{description}</p>
            )}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>

        {children && <div className="mt-9">{children}</div>}
      </div>
    </section>
  );
}

/** Page-level fact strip used inside PageHeader asides. */
export function FactGrid({
  items,
  className,
}: {
  items: { label: string; value: string }[];
  className?: string;
}) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border",
        className,
      )}
    >
      {items.map((item) => (
        <div key={item.label} className="bg-surface px-3.5 py-3">
          <dt className="text-[10px] leading-tight text-muted">{item.label}</dt>
          <dd className="mt-1 font-mono text-[12.5px] font-medium text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
