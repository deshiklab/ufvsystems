import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/**
 * Interior page masthead.
 *
 * A cinematic alternative to a hero: the page title is set large at the top of
 * a dark field, with a hairline breadcrumb above it and an optional fact strip
 * pinned to the baseline.
 *
 * Every masthead carries a full-bleed photograph behind it. The images are shot
 * or graded dark on purpose and sit under a two-stop scrim, because the headline
 * is white text at up to 5rem — the photograph has to supply depth and place
 * without ever competing with the type. Without a photograph the component
 * falls back to the faint blue field it used before.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs = [],
  aside,
  image,
  priority = false,
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  crumbs?: { label: string; href?: string }[];
  aside?: ReactNode;
  /** Full-bleed backdrop. Omit for the plain dark field. */
  image?: { url: string; alt: string };
  /** Prioritise the image — use on the first masthead of a route. */
  priority?: boolean;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden border-b border-border bg-paper", className)}>
      {image ? (
        <>
          <Image
            src={image.url}
            alt={image.alt}
            fill
            priority={priority}
            sizes="100vw"
            className="pointer-events-none object-cover object-center"
          />
          {/* Two scrims: a vertical one so the headline block is always readable,
              and a lateral one so the type column stays clean on wide screens. */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgb(10 11 13 / 0.72) 0%, rgb(10 11 13 / 0.55) 45%, rgb(10 11 13 / 0.92) 100%)",
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgb(10 11 13 / 0.75) 0%, rgb(10 11 13 / 0.25) 55%, rgb(10 11 13 / 0.45) 100%)",
            }}
            aria-hidden="true"
          />
        </>
      ) : (
        /* Very faint field so the top of every page reads as depth, not flat black */
        <div
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            background:
              "radial-gradient(120% 90% at 15% -10%, rgb(0 87 255 / 0.10) 0%, rgb(10 11 13 / 0) 55%)",
          }}
          aria-hidden="true"
        />
      )}

      <div className="shell relative pt-28 pb-12 lg:pt-36 lg:pb-16">
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link
                  href="/baykar"
                  className="micro transition-colors hover:text-ink"
                >
                  Home
                </Link>
              </li>
              {crumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3 text-border-strong" strokeWidth={2} aria-hidden="true" />
                  {crumb.href ? (
                    <Link href={crumb.href} className="micro transition-colors hover:text-ink">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="micro text-ink">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            {eyebrow && <p className="micro mb-4">{eyebrow}</p>}
            <h1 className="max-w-3xl font-display text-[clamp(2.2rem,1.5rem+3.4vw,4rem)] leading-[1.02] font-medium tracking-[-0.04em] text-ink">
              {title}
            </h1>
          </div>
          {description && (
            <div className="lg:col-span-5">
              <p className="max-w-xl border-l border-border pl-5 text-[15px] leading-[1.7] text-muted">
                {description}
              </p>
            </div>
          )}
        </div>

        {aside && <div className="mt-12 border-t border-border pt-6">{aside}</div>}
      </div>
    </section>
  );
}

/** Hairline fact strip used under mastheads: label above, value below. */
export function FactStrip({
  items,
  columns = 4,
}: {
  items: { label: string; value: ReactNode }[];
  columns?: 2 | 3 | 4;
}) {
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-px bg-border",
        columns === 3 && "sm:grid-cols-3",
        columns === 4 && "sm:grid-cols-4",
      )}
    >
      {items.map((item) => (
        <div key={item.label} className="bg-paper px-5 py-4 first:pl-0">
          <dt className="micro text-[10px]">{item.label}</dt>
          <dd className="mt-2 font-display text-[15px] font-medium tracking-[-0.01em] text-ink">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
