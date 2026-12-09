import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/atlas/motion/Motion";

/**
 * Shared page header for the Atlas version.
 *
 * The repetition is deliberate: a breadcrumb, an eyebrow, one display line,
 * a lead paragraph and an optional metric strip, all on the engineering grid.
 * Every inner page reads as a panel of the same instrument.
 */
export function AtlasPageHeader({
  eyebrow,
  title,
  lead,
  breadcrumb,
  metrics,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: string;
  breadcrumb: { label: string; href?: string }[];
  metrics?: { label: string; value: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="grid-field pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 -right-20 h-[380px] w-[380px] rounded-full opacity-[0.13] blur-[90px]"
        style={{ background: "radial-gradient(circle, var(--color-cobalt) 0%, transparent 70%)" }}
        aria-hidden="true"
      />
      <div className="shell relative pt-28 pb-12 lg:pt-32 lg:pb-16">
        <Reveal>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2">
              {breadcrumb.map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-2">
                  {i > 0 && (
                    <span className="text-muted" aria-hidden="true">
                      /
                    </span>
                  )}
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="font-mono text-[9px] tracking-[0.16em] text-muted uppercase transition-colors hover:text-cobalt-ink"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current="page"
                      className="font-mono text-[9px] tracking-[0.16em] text-ink uppercase"
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </Reveal>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal delay={60}>
              <p className="font-mono text-[9px] tracking-[0.24em] text-cobalt-ink uppercase">
                {eyebrow}
              </p>
              <h1 className="mt-3 font-display text-[var(--text-display-xl)] leading-[0.97] font-semibold tracking-[-0.045em] text-white">
                {title}
              </h1>
            </Reveal>
            <Reveal delay={130}>
              <p className="mt-5 max-w-xl text-[13.5px] leading-[1.75] text-muted">{lead}</p>
            </Reveal>
            {children && <Reveal delay={190}>{children}</Reveal>}
          </div>

          {metrics && metrics.length > 0 && (
            <div className="lg:col-span-5">
              <Reveal delay={190} variant="stagger" className="grid grid-cols-2 gap-px border border-border bg-border">
                {metrics.slice(0, 4).map((metric) => (
                  <div key={metric.label} className="bg-surface p-4">
                    <p className="font-mono text-[7.5px] tracking-[0.14em] text-muted uppercase">
                      {metric.label}
                    </p>
                    <p className="mt-1.5 font-display text-[16px] font-semibold tracking-[-0.02em] text-ink">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </Reveal>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Section heading used inside Atlas pages. */
export function AtlasSectionHead({
  eyebrow,
  title,
  lead,
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: string;
  action?: ReactNode;
}) {
  return (
    <Reveal>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="font-mono text-[9px] tracking-[0.24em] text-cobalt-ink uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-2 max-w-2xl font-display text-[var(--text-display-lg)] leading-[1.05] font-semibold tracking-[-0.035em] text-white">
            {title}
          </h2>
          {lead && (
            <p className="mt-3.5 max-w-xl text-[12.5px] leading-[1.75] text-muted">{lead}</p>
          )}
        </div>
        {action}
      </div>
    </Reveal>
  );
}
