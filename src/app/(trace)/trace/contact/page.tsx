import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { getSiteConfig } from "@/lib/cmsClient";
import { inquiryDefinitions } from "@/data/partnersRoadmap";
import { SmartInquiryForm } from "@/components/forms/SmartInquiryForm";
import { Reveal } from "@/components/atlas/motion/Motion";
import { TracePageHeader } from "@/components/trace/ui/TracePageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to sales engineering, the partnership desk, the academy or MRO support. Every route has a published response time.",
};

const ROUTES = [
  { ref: "R1", label: "Sales engineering", detail: "Schedules, pricing, delivery dates", sla: "1 working day" },
  { ref: "R2", label: "Partnership desk", detail: "Tracks, JV, licensing, supply chain", sla: "3 working days" },
  { ref: "R3", label: "Academy", detail: "Seats, cohorts, lab packages", sla: "2 working days" },
  { ref: "R4", label: "MRO support", detail: "AOG, scheduled inspection, spares", sla: "4 hours" },
];

export default async function TraceContactPage() {
  const config = await getSiteConfig();

  return (
    <>
      <TracePageHeader
        sheet="T-07"
        eyebrow="Contact"
        breadcrumb={[{ label: "Trace", href: "/trace" }, { label: "Contact" }]}
        title={
          <>
            One intake.
            <br />
            Routed by intent.
          </>
        }
        lead="Tell us what you need and the form routes to the desk that owns it — sales engineering, partnerships, the academy or MRO. Each desk has a published response time."
        facts={[
          { label: "Response", value: "≤1 day" },
          { label: "AOG line", value: "4 hours" },
          { label: "Languages", value: "EN · BN" },
          { label: "Timezone", value: "UTC+6" },
        ]}
      />

      <section className="py-10 lg:py-14">
        <div className="shell grid gap-8 lg:grid-cols-12">
          {/* Left: routing register and coordinates */}
          <div className="lg:col-span-4">
            <Reveal>
              <p className="font-mono text-[8.5px] tracking-[0.2em] text-cobalt-ink uppercase">
                Routing register
              </p>
              <div className="mt-3 border border-border bg-surface">
                <div className="grid grid-cols-[0.4fr_1.6fr_0.9fr] gap-2 border-b border-border px-3 py-1.5 font-mono text-[7px] tracking-[0.12em] text-muted uppercase">
                  <span>Ref</span>
                  <span>Desk</span>
                  <span>Response</span>
                </div>
                <div className="divide-y divide-border/70">
                  {ROUTES.map((route) => (
                    <div
                      key={route.ref}
                      className="grid grid-cols-[0.4fr_1.6fr_0.9fr] items-baseline gap-2 px-3 py-2"
                    >
                      <span className="font-mono text-[8px] text-cobalt-ink">{route.ref}</span>
                      <span>
                        <span className="block font-display text-[10.5px] font-medium tracking-[0.01em] text-ink">
                          {route.label}
                        </span>
                        <span className="mt-0.5 block text-[9.5px] leading-[1.4] text-muted">
                          {route.detail}
                        </span>
                      </span>
                      <span className="font-mono text-[8px] text-muted">{route.sla}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-3 border border-border bg-surface">
                <p className="border-b border-border px-3 py-1.5 font-mono text-[7px] tracking-[0.14em] text-muted uppercase">
                  Coordinates
                </p>
                <div className="divide-y divide-border/60">
                  {[
                    { icon: Mail, label: "Sales", value: config.contact.salesEmail, href: `mailto:${config.contact.salesEmail}` },
                    { icon: Mail, label: "General", value: config.contact.generalEmail, href: `mailto:${config.contact.generalEmail}` },
                    { icon: Phone, label: "Phone", value: config.contact.phonePrimary, href: `tel:${config.contact.phonePrimary.replace(/\s/g, "")}` },
                    { icon: MapPin, label: "Head office", value: config.headquarters },
                    { icon: Clock, label: "Hours", value: "Sun–Thu, 09:00–18:00 (UTC+6)" },
                  ].map((row) => (
                    <div key={row.label} className="flex items-start gap-2.5 px-3 py-2">
                      <row.icon className="mt-0.5 size-3 shrink-0 text-cobalt" strokeWidth={1.8} aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="font-mono text-[7px] tracking-[0.12em] text-muted uppercase">
                          {row.label}
                        </p>
                        {row.href ? (
                          <a
                            href={row.href}
                            className="block truncate text-[10.5px] text-ink transition-colors hover:text-cobalt-ink"
                          >
                            {row.value}
                          </a>
                        ) : (
                          <p className="text-[10.5px] leading-[1.45] text-ink">{row.value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={130}>
              <div className="mt-3 border border-border bg-surface px-3.5 py-3">
                <p className="font-mono text-[7px] tracking-[0.14em] text-muted uppercase">
                  Institutional buyers
                </p>
                <p className="mt-1.5 text-[10.5px] leading-[1.6] text-muted">
                  Ministries, defence and development programmes should select{" "}
                  <span className="text-ink">Government &amp; institutional</span> in the form so the
                  inquiry carries clearance references from the start.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right: shared inquiry form */}
          <div className="lg:col-span-8">
            <Reveal delay={50}>
              <div className="border border-border bg-surface">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
                  <div>
                    <p className="font-mono text-[8px] tracking-[0.18em] text-cobalt-ink uppercase">
                      Intake form
                    </p>
                    <h2 className="mt-1 font-display text-[13.5px] font-medium tracking-[0.01em] text-ink">
                      Tell us what you are trying to fly.
                    </h2>
                  </div>
                  <Link
                    href="/trace/platforms"
                    className="inline-flex items-center gap-1.5 font-mono text-[8px] tracking-[0.12em] text-muted uppercase transition-colors hover:text-ink"
                  >
                    Reference a sheet
                    <ArrowRight className="size-3" strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                </div>
                <div className="p-4 lg:p-5">
                  <Suspense fallback={<p className="text-[12px] text-muted">Loading form…</p>}>
                    <SmartInquiryForm definitions={inquiryDefinitions} />
                  </Suspense>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
