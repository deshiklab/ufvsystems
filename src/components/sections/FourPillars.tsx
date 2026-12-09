import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DynamicIcon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { getServicePillars } from "@/lib/cmsClient";

/**
 * The four operational divisions. Each card states what the division does,
 * what it delivers and which memorandum objects it satisfies — the last of
 * which is an unusual thing to publish, and exactly why it reads as real.
 */
export async function FourPillars() {
  const pillars = await getServicePillars();

  return (
    <section id="capabilities" className="border-b border-border bg-stone/50 py-16 lg:py-24">
      <div className="shell">
        <SectionHeader
          eyebrow="Core capabilities"
          title="Four divisions covering the whole unmanned aviation value chain"
          description="Manufacturing, field operations, autonomy software and lifecycle support sit inside one company. A buyer can start with an aircraft, an operations contract, a software integration or a training program — and grow into the rest without changing supplier."
          aside={
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 border-b border-ink/25 pb-1 text-[13px] font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              Capability detail
              <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2">
          {pillars.map((pillar, i) => (
            <Reveal
              key={pillar.id}
              as="article"
              delay={i * 60}
              className="group relative flex flex-col bg-surface p-6 transition-colors duration-300 hover:bg-paper sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="grid size-10 place-items-center rounded-md border border-border bg-paper text-ink transition-colors duration-300 group-hover:border-cobalt/30 group-hover:bg-cobalt-wash group-hover:text-cobalt">
                  <DynamicIcon name={pillar.icon} className="size-[18px]" />
                </span>
                <div className="text-right">
                  <span className="font-mono text-[11px] font-medium tracking-[0.1em] text-muted">
                    {pillar.number}
                  </span>
                  <span className="mt-0.5 block text-[10.5px] font-medium tracking-[0.06em] text-muted uppercase">
                    {pillar.division}
                  </span>
                </div>
              </div>

              <h3 className="mt-5 font-display text-[17.5px] leading-snug font-bold text-ink">
                <Link href={`/services#${pillar.id}`} className="focus-visible:underline">
                  <span className="absolute inset-0" aria-hidden="true" />
                  {pillar.title}
                </Link>
              </h3>

              <p className="mt-2.5 text-[13.5px] leading-relaxed text-muted">{pillar.description}</p>

              <ul className="mt-4 space-y-1.5">
                {pillar.capabilities.slice(0, 3).map((cap) => (
                  <li key={cap.id} className="flex items-start gap-1.5">
                    <span
                      aria-hidden="true"
                      className="mt-[7px] size-1 shrink-0 rounded-full bg-cobalt/70"
                    />
                    <span className="text-[11.5px] leading-snug text-muted">{cap.title}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex items-end justify-between gap-4 border-t border-border pt-4">
                <div className="flex gap-6">
                  {pillar.stats.map((stat) => (
                    <div key={stat.label}>
                      <span className="block font-mono text-[13px] font-medium text-ink">
                        {stat.value}
                      </span>
                      <span className="mt-0.5 block text-[10.5px] leading-tight text-muted/90">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
                <span className="flex items-center gap-1 text-[11.5px] font-semibold text-cobalt opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Explore
                  <ArrowRight className="size-3" strokeWidth={2.4} aria-hidden="true" />
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Memorandum coverage note — a credibility signal, not marketing */}
        <p className="mt-5 text-[11.5px] leading-relaxed text-muted/90">
          Every division maps to the company&apos;s registered memorandum objects (1–11).{" "}
          <Link href="/about#governance" className="font-medium text-cobalt hover:underline">
            See the full object-to-division matrix
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
