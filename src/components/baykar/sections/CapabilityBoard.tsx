import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/baykar/ui/SectionHeader";
import type { ServicePillar, StatBandItem } from "@/types/cms";

/**
 * Capability board.
 *
 * Four divisions laid out as hairline columns rather than cards: a two-character
 * index, a short title, one paragraph, then a metric pair at the baseline. This
 * is the "what we do" band that sits directly under the hero.
 */
export function CapabilityBoard({
  pillars,
  stats,
}: {
  pillars: ServicePillar[];
  stats: StatBandItem[];
}) {
  return (
    <section className="border-t border-border bg-paper py-16 lg:py-24">
      <div className="shell">
        <SectionHeader
          label="What we build"
          title="Four divisions covering the whole unmanned aviation value chain."
          description="Manufacturing, field operations, autonomy software and lifecycle support sit inside one company. A buyer can start with an aircraft, an operations contract, a software integration or a training program — and grow into the rest without changing supplier."
          action={
            <Link
              href="/baykar/capabilities"
              className="link-rule font-display text-[10.5px] tracking-[0.18em] text-muted uppercase hover:text-ink"
            >
              Capability detail
              <ArrowUpRight className="size-3" strokeWidth={2} aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, i) => (
            <article key={pillar.id} className="group flex flex-col bg-paper py-8 pr-6 lg:pr-8">
              <div className="flex items-start justify-between">
                <span className="font-display text-[11px] tracking-[0.2em] text-muted uppercase">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-[9px] tracking-[0.2em] text-muted/70 uppercase">
                  {pillar.division}
                </span>
              </div>

              <h3 className="mt-8 font-display text-[19px] leading-[1.2] font-medium tracking-[-0.02em] text-ink">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-[1.65] text-muted line-clamp-4">
                {pillar.description}
              </p>

              <dl className="mt-auto pt-8">
                {pillar.stats.slice(0, 2).map((metric) => (
                  <div key={metric.label} className="mt-3 border-t border-border pt-3">
                    <dd className="font-display text-[17px] leading-none font-medium tracking-[-0.02em] text-ink">
                      {metric.value}
                    </dd>
                    <dt className="mt-1.5 font-display text-[9px] tracking-[0.18em] text-muted uppercase">
                      {metric.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        {/* Company figures, oversized, on their own band */}
        <div className="mt-14 grid grid-cols-1 gap-px bg-border sm:grid-cols-2 lg:[grid-template-columns:repeat(auto-fit,minmax(15rem,1fr))]">
          {stats.map((stat) => (
            <div key={stat.label} className="min-w-0 bg-paper pt-8 pr-6">
              <p className="metric text-[clamp(1.7rem,1.1rem+2.4vw,3.2rem)]">{stat.value}</p>
              <p className="micro mt-3 text-[10px]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
