import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Boxes, FileText, Gauge, ShieldCheck } from "lucide-react";
import { DroneCustomizer } from "@/components/atlas/configurator/DroneCustomizer";
import { Reveal } from "@/components/atlas/motion/Motion";
import { customizerSteps } from "@/data/customizer";

export const metadata: Metadata = {
  title: "Drone customiser — configure, price, specify",
  description:
    "Build a custom unmanned aircraft in thirteen steps: flight range, load capacity, batteries, communications, controllers, rotors, sensors, attachments, features, certifications and spares — with live mass, endurance and cost estimates.",
};

const DELIVERABLES = [
  {
    icon: FileText,
    title: "Build sheet",
    body: "A serialised specification document: every option, mass balance, endurance calculation and compliance note.",
  },
  {
    icon: Gauge,
    title: "Performance envelope",
    body: "Endurance against payload curve, link budget, wind ceiling and the mission profile the aircraft was sized for.",
  },
  {
    icon: Boxes,
    title: "Bill of materials",
    body: "Line-item parts list with spares quantities, so your stores team knows what to stock before delivery.",
  },
  {
    icon: ShieldCheck,
    title: "Clearance path",
    body: "The CAAB, BTRC and MoD steps your specific configuration requires, with lead times priced in.",
  },
];

export default function AtlasCustomizerPage() {
  const totalOptions = customizerSteps.reduce((n, s) => n + s.options.length, 0);

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="grid-field pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="shell relative pt-28 pb-12 lg:pt-32">
          <Reveal>
            <nav aria-label="Breadcrumb" className="flex items-center gap-2">
              <Link
                href="/atlas"
                className="font-mono text-[9px] tracking-[0.16em] text-muted uppercase transition-colors hover:text-cobalt-ink"
              >
                Atlas
              </Link>
              <span className="text-muted" aria-hidden="true">/</span>
              <span className="font-mono text-[9px] tracking-[0.16em] text-ink uppercase">
                Customiser
              </span>
            </nav>
          </Reveal>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Reveal delay={60}>
                <p className="font-mono text-[9px] tracking-[0.24em] text-cobalt-ink uppercase">
                  Custom drone order
                </p>
                <h1 className="mt-3 font-display text-[var(--text-display-xl)] leading-[0.97] font-semibold tracking-[-0.045em] text-white">
                  Configure your aircraft.
                </h1>
              </Reveal>
              <Reveal delay={140}>
                <p className="mt-5 max-w-lg text-[13.5px] leading-[1.75] text-muted">
                  Thirteen steps, {totalOptions} engineering options. Each choice moves the mass
                  envelope, endurance figure, link budget and lead time in the panel beside the
                  form — so a decision that would not fly is caught before it reaches a quotation.
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={200} variant="stagger" className="grid grid-cols-3 gap-px border border-border bg-border">
                {[
                  ["Steps", "13"],
                  ["Options", String(totalOptions)],
                  ["Typical build time", "6 min"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-surface p-3.5">
                    <p className="font-mono text-[7.5px] tracking-[0.14em] text-muted uppercase">
                      {k}
                    </p>
                    <p className="mt-1 font-display text-[17px] font-semibold text-ink">{v}</p>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* The form */}
      <section className="py-10 lg:py-14">
        <div className="shell">
          <DroneCustomizer />
        </div>
      </section>

      {/* What comes back */}
      <section className="border-t border-border bg-surface/40 py-14 lg:py-18">
        <div className="shell">
          <Reveal>
            <p className="font-mono text-[9px] tracking-[0.24em] text-cobalt-ink uppercase">
              What you receive
            </p>
            <h2 className="mt-2 max-w-xl font-display text-[var(--text-display-lg)] leading-[1.05] font-semibold tracking-[-0.035em] text-white">
              Four documents, not a price list.
            </h2>
          </Reveal>

          <div className="mt-9 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERABLES.map((item, i) => (
              <Reveal key={item.title} delay={i * 70}>
                <div className="h-full bg-paper p-5">
                  <item.icon className="size-4 text-cobalt" strokeWidth={1.8} aria-hidden="true" />
                  <h3 className="mt-3.5 font-display text-[13px] font-medium text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[11.5px] leading-[1.6] text-muted">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6">
              <p className="text-[12px] text-muted">
                Buying more than ten airframes, or need a configuration that is not on the list?
              </p>
              <Link
                href="/atlas/contact"
                className="inline-flex items-center gap-1.5 border-b border-cobalt/40 pb-0.5 font-mono text-[9.5px] tracking-[0.16em] text-cobalt-ink uppercase transition-colors hover:border-cobalt"
              >
                Talk to sales engineering
                <ArrowUpRight className="size-3" strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
