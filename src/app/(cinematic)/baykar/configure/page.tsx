import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Boxes, FileText, Gauge, ShieldCheck } from "lucide-react";
import { DroneCustomizer } from "@/components/atlas/configurator/DroneCustomizer";
import { PageHeader } from "@/components/baykar/ui/PageHeader";
import { SectionHeader } from "@/components/baykar/ui/SectionHeader";
import { cinematicBackdrops } from "@/data/media";
import { customizerSteps } from "@/data/customizer";

export const metadata: Metadata = {
  title: "Configure an aircraft",
  description:
    "Specify a custom unmanned aircraft in thirteen steps — flight range, load capacity, batteries, communications, controllers, rotors, sensors, attachments, features, certifications and spares — with live mass, endurance and cost estimates.",
};

const DELIVERABLES = [
  {
    icon: FileText,
    title: "Build sheet",
    body: "A serialised specification: every option, the mass balance, the endurance calculation and the compliance note for your configuration.",
  },
  {
    icon: Gauge,
    title: "Performance envelope",
    body: "Endurance against payload, link budget, wind ceiling and the mission profile the aircraft was sized for.",
  },
  {
    icon: Boxes,
    title: "Bill of materials",
    body: "Line-item parts list with spares quantities, so your stores team knows what to stock before the aircraft lands.",
  },
  {
    icon: ShieldCheck,
    title: "Clearance path",
    body: "The CAAB, BTRC and MoD steps your particular configuration triggers, with lead times priced in.",
  },
];

export default function CinematicConfigurePage() {
  const totalOptions = customizerSteps.reduce((n, step) => n + step.options.length, 0);

  return (
    <>
      <PageHeader
        image={{
          url: cinematicBackdrops.configure.url,
          alt: "",
        }}
        priority
        eyebrow="Custom aircraft order"
        title="Specify the aircraft, and watch the envelope move."
        description="Thirteen steps, every engineering option published with its mass, cost and compliance consequence. The estimate updates as you build, so a choice that would not fly is caught here rather than in a quotation three weeks later."
        crumbs={[
          { label: "Platforms", href: "/baykar/platforms" },
          { label: "Configure" },
        ]}
        aside={
          <dl className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
            {[
              ["Steps", "13"],
              ["Options", String(totalOptions)],
              ["Output", "Build sheet"],
              ["Typical build time", "6 min"],
            ].map(([label, value]) => (
              <div key={label} className="bg-paper px-5 py-4">
                <dt className="micro text-[10px]">{label}</dt>
                <dd className="mt-2 font-display text-[15px] font-medium tracking-[-0.01em] text-ink">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        }
      />

      {/* The configurator */}
      <section className="border-b border-border py-12 lg:py-16">
        <div className="shell">
          <DroneCustomizer basePath="/baykar" sourcePath="/baykar/configure" />
        </div>
      </section>

      {/* What comes back */}
      <section className="border-b border-border py-14 lg:py-20">
        <div className="shell">
          <SectionHeader
            label="What you receive"
            title="Four documents, not a price list."
            description="A configured build is answered with the engineering file behind it — the same file our own production planning uses."
          />

          <div className="mt-10 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {DELIVERABLES.map((item) => (
              <div key={item.title} className="h-full bg-paper p-6">
                <item.icon className="size-4 text-white/70" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-4 font-display text-[13.5px] font-medium tracking-[0.01em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[12.5px] leading-[1.65] text-muted">{item.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-border pt-7">
            <p className="text-[13px] text-muted">
              Buying more than ten airframes, or need a configuration that is not on the list?
            </p>
            <Link
              href="/baykar/contact"
              className="inline-flex items-center gap-1.5 border-b border-white/30 pb-0.5 font-display text-[10.5px] tracking-[0.18em] text-white uppercase transition-colors hover:border-white"
            >
              Talk to sales engineering
              <ArrowUpRight className="size-3" strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
