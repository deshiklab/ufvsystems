import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getRoadmapPhases } from "@/lib/cmsClient";

const statusTone = {
  Complete: "emerald",
  "In Progress": "cobalt",
  Planned: "outline",
} as const;

/**
 * Industrial roadmap. A horizontal three-phase band on desktop, stacked on
 * mobile — with the current phase marked, not everything at once.
 */
export async function Roadmap() {
  const phases = await getRoadmapPhases();

  return (
    <section id="roadmap" className="border-b border-border bg-surface py-16 lg:py-24">
      <div className="shell">
        <SectionHeader
          eyebrow="Industrial roadmap"
          title="From an integration bench to full aerospace manufacturing"
          description="The plan is deliberately public. Partners and institutional buyers underwrite a supply relationship on the assumption that capacity exists in three years — so the schedule is worth stating."
          aside={
            <Link
              href="/about#roadmap"
              className="inline-flex items-center gap-1.5 border-b border-ink/25 pb-1 text-[13px] font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              Company roadmap
              <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            </Link>
          }
        />

        <ol className="mt-9 grid gap-4 lg:grid-cols-3">
          {phases.map((phase) => {
            const complete = phase.status === "Complete";
            const active = phase.status === "In Progress";
            return (
              <li
                key={phase.id}
                className={[
                  "relative flex flex-col rounded-lg border p-6",
                  active ? "border-cobalt/35 bg-cobalt-wash/40" : "border-border bg-paper",
                ].join(" ")}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="spec text-muted/90">{phase.phase}</span>
                    <p className="mt-1 font-mono text-[11px] text-muted">{phase.timeframe}</p>
                  </div>
                  <StatusBadge tone={statusTone[phase.status]} size="sm" dot mono>
                    {phase.status}
                  </StatusBadge>
                </div>

                <h3 className="mt-4 font-display text-[15.5px] leading-snug font-bold text-ink">
                  {phase.title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{phase.description}</p>

                <ul className="mt-4 space-y-1.5 border-t border-border pt-4">
                  {phase.milestones.slice(0, 4).map((milestone) => (
                    <li key={milestone} className="flex gap-2">
                      <Check
                        className={[
                          "mt-0.5 size-3 shrink-0",
                          complete ? "text-emerald" : active ? "text-cobalt" : "text-muted/45",
                        ].join(" ")}
                        strokeWidth={2.8}
                        aria-hidden="true"
                      />
                      <span className="text-[11.5px] leading-snug text-muted">{milestone}</span>
                    </li>
                  ))}
                </ul>

                <dl className="mt-auto grid grid-cols-3 gap-2 border-t border-border pt-4">
                  {phase.kpis.map((kpi) => (
                    <div key={kpi.label}>
                      <dt className="text-[9.5px] leading-tight text-muted">{kpi.label}</dt>
                      <dd className="mt-0.5 font-mono text-[11.5px] font-medium text-ink">{kpi.value}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
