import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { LiveDot } from "@/components/ui/StatusBadge";

/**
 * The operating loop: requirement → design → build → fly → support.
 * Written as a real process with real artefacts at each stage, because that
 * is what a procurement engineer needs to see before signing anything.
 */
const stages = [
  {
    id: "stage-1",
    index: "01",
    title: "Requirement capture",
    duration: "1–2 weeks",
    description:
      "Site walk, airspace check and operational requirement definition. We produce a written concept of operations before proposing hardware.",
    artefacts: ["Site and airspace survey", "Concept of operations", "Risk register v1"],
  },
  {
    id: "stage-2",
    index: "02",
    title: "Design & configuration",
    duration: "2–6 weeks",
    description:
      "Airframe and payload configuration against the requirement, with weight, endurance and sensor trade-offs modelled before commitment.",
    artefacts: ["Configuration baseline", "Performance model", "Compliance mapping"],
  },
  {
    id: "stage-3",
    index: "03",
    title: "Build & acceptance",
    duration: "4–14 weeks",
    description:
      "Assembly at the Gazipur works with serial-level traceability, followed by factory acceptance testing against the agreed envelope.",
    artefacts: ["Serial traceability sheet", "Factory acceptance test", "Calibration records"],
  },
  {
    id: "stage-4",
    index: "04",
    title: "Deploy & certify",
    duration: "1–3 weeks",
    description:
      "Crew certification, CAAB registration and permission filing, then supervised operations until your team is confident.",
    artefacts: ["Pilot certificates", "CAAB registration", "Operations manual"],
  },
  {
    id: "stage-5",
    index: "05",
    title: "Sustain & scale",
    duration: "Continuous",
    description:
      "AMC coverage, firmware updates, spares and quarterly availability reviews. Utilisation data drives the next fleet decision.",
    artefacts: ["Quarterly health report", "Spares entitlement", "Availability metrics"],
  },
];

export function EcosystemWorkflow() {
  return (
    <section className="border-b border-border bg-stone/50 py-16 lg:py-24">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeader
              eyebrow="How we work"
              title="A five-stage delivery process with an artefact at every gate"
              description="No proposal leaves the building without a site assessment, a configuration baseline and a named compliance pathway. It is slower than sending a price list, and it is why our acceptance tests pass."
            />
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <LiveDot label="Flight operations nominal" />
              <span className="text-[11px] text-muted">
                Last safety review · 24 Nov 2026
              </span>
            </div>
            <Link
              href="/services"
              className="mt-6 inline-flex items-center gap-1.5 border-b border-ink/25 pb-1 text-[13px] font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
            >
              Read the delivery model
              <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-8">
            <ol className="relative">
              {stages.map((stage, i) => (
                <li key={stage.id} className="relative flex gap-5 pb-7 last:pb-0">
                  {/* Connector */}
                  {i < stages.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute top-9 bottom-0 left-[17px] w-px bg-border-strong"
                    />
                  )}
                  <span className="relative z-10 grid size-9 shrink-0 place-items-center rounded-full border border-border bg-surface font-mono text-[11px] font-medium text-ink">
                    {stage.index}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-[15.5px] font-bold text-ink">{stage.title}</h3>
                      <span className="spec text-muted/90">{stage.duration}</span>
                    </div>
                    <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-muted">
                      {stage.description}
                    </p>
                    <ul className="mt-2.5 flex flex-wrap gap-1.5">
                      {stage.artefacts.map((artefact) => (
                        <li
                          key={artefact}
                          className="rounded border border-border bg-surface px-2 py-1 text-[10.5px] font-medium text-muted"
                        >
                          {artefact}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
