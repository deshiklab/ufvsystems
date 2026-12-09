import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/atlas/motion/Motion";

/**
 * Sheet header.
 *
 * A drawing gets a title block before its content, so every Trace page opens
 * with the same ruled grid: sheet reference, title, scale note, and the data
 * that qualifies the sheet — not a marketing subtitle.
 */
export function TracePageHeader({
  sheet,
  eyebrow,
  title,
  lead,
  breadcrumb,
  facts,
  children,
}: {
  sheet: string;
  eyebrow: string;
  title: ReactNode;
  lead: string;
  breadcrumb: { label: string; href?: string }[];
  facts?: { label: string; value: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="grid-paper pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />

      <div className="shell relative">
        {/* Sheet strip */}
        <Reveal>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border border-border bg-surface px-3 py-2">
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
                        className="font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-cobalt-ink"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        aria-current="page"
                        className="font-mono text-[8.5px] tracking-[0.14em] text-ink uppercase"
                      >
                        {crumb.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <span className="font-mono text-[8.5px] tracking-[0.16em] text-cobalt-ink uppercase">
              Sheet {sheet}
            </span>
          </div>
        </Reveal>

        <div className="grid gap-8 py-11 lg:grid-cols-12 lg:items-end lg:py-14">
          <div className="lg:col-span-7">
            <Reveal delay={50}>
              <p className="font-mono text-[9px] tracking-[0.24em] text-cobalt-ink uppercase">
                {eyebrow}
              </p>
              <h1 className="mt-3 font-display text-[var(--text-display-xl)] leading-[1.02] font-semibold tracking-[-0.02em] text-ink">
                {title}
              </h1>
            </Reveal>
            <Reveal delay={110}>
              <p className="mt-5 max-w-xl text-[13.5px] leading-[1.75] text-muted">{lead}</p>
            </Reveal>
            {children && <Reveal delay={160}>{children}</Reveal>}
          </div>

          {facts && facts.length > 0 && (
            <div className="lg:col-span-5">
              <Reveal delay={160} variant="stagger" className="grid grid-cols-2 gap-px border border-border bg-border">
                {facts.slice(0, 4).map((fact) => (
                  <div key={fact.label} className="bg-surface px-3.5 py-3">
                    <p className="font-mono text-[7px] tracking-[0.14em] text-muted uppercase">
                      {fact.label}
                    </p>
                    <p className="mt-1 font-display text-[14px] leading-[1.25] font-semibold tracking-[-0.01em] text-ink">
                      {fact.value}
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

/** Ruled section heading, matching the sheet structure. */
export function TraceSectionHead({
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
      <div className="flex flex-wrap items-end justify-between gap-5 border-b border-border pb-4">
        <div>
          <p className="font-mono text-[8.5px] tracking-[0.24em] text-cobalt-ink uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-2 max-w-2xl font-display text-[var(--text-display-lg)] leading-[1.08] font-semibold tracking-[-0.015em] text-ink">
            {title}
          </h2>
          {lead && <p className="mt-3 max-w-xl text-[12.5px] leading-[1.7] text-muted">{lead}</p>}
        </div>
        {action}
      </div>
    </Reveal>
  );
}
