import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, SlidersHorizontal } from "lucide-react";
import { getSiteConfig } from "@/lib/cmsClient";
import { inquiryDefinitions } from "@/data/partnersRoadmap";
import { SmartInquiryForm } from "@/components/forms/SmartInquiryForm";
import { Reveal } from "@/components/atlas/motion/Motion";
import { AtlasPageHeader } from "@/components/atlas/ui/AtlasPageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to UFV Systems sales engineering, partnership, training or MRO. Every route has a published response time.",
};

const ROUTES = [
  { label: "Sales engineering", detail: "Configurations, pricing, build sheets", sla: "1 working day" },
  { label: "Partnership desk", detail: "Tracks, JV, licensing, supply chain", sla: "3 working days" },
  { label: "Academy", detail: "Seats, cohorts, lab packages", sla: "2 working days" },
  { label: "MRO support", detail: "AOG, scheduled inspection, spares", sla: "4 hours" },
];

export default async function AtlasContactPage() {
  const config = await getSiteConfig();

  return (
    <>
      <AtlasPageHeader
        eyebrow="Contact"
        breadcrumb={[{ label: "Atlas", href: "/atlas" }, { label: "Contact" }]}
        title={
          <>
            One intake.
            <br />
            <span className="text-cobalt-ink">Routed by intent.</span>
          </>
        }
        lead="Tell us what you need and the form routes to the desk that owns it — sales engineering, partnerships, the academy or MRO. Each desk has a published response time."
        metrics={[
          { label: "Response", value: "≤1 day" },
          { label: "AOG line", value: "4 hours" },
          { label: "Languages", value: "EN · BN" },
          { label: "Timezone", value: "UTC+6" },
        ]}
      >
        <div className="mt-7">
          <Link
            href="/atlas/customizer"
            className="inline-flex h-11 items-center gap-2 border border-border-strong px-5 text-[10.5px] tracking-[0.16em] text-ink uppercase transition-colors hover:border-cobalt/60"
          >
            <SlidersHorizontal className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            Or configure a drone first
          </Link>
        </div>
      </AtlasPageHeader>

      <section className="py-12 lg:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12">
          {/* Left: routes + coordinates */}
          <div className="lg:col-span-4">
            <Reveal>
              <p className="font-mono text-[9px] tracking-[0.24em] text-cobalt-ink uppercase">
                Routing
              </p>
              <div className="mt-3 space-y-px border border-border bg-border">
                {ROUTES.map((route) => (
                  <div key={route.label} className="bg-paper p-3.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="font-display text-[11.5px] font-medium text-ink">{route.label}</p>
                      <span className="font-mono text-[8px] tracking-[0.1em] text-cobalt-ink uppercase">
                        {route.sla}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[10.5px] text-muted">{route.detail}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-4 space-y-3 border border-border bg-surface p-4">
                {[
                  { icon: Mail, label: "Sales", value: config.contact.salesEmail, href: `mailto:${config.contact.salesEmail}` },
                  { icon: Mail, label: "General", value: config.contact.generalEmail, href: `mailto:${config.contact.generalEmail}` },
                  { icon: Phone, label: "Phone", value: config.contact.phonePrimary, href: `tel:${config.contact.phonePrimary.replace(/\s/g, "")}` },
                ].map((row) => (
                  <div key={row.label} className="flex items-start gap-2.5">
                    <row.icon className="mt-0.5 size-3.5 shrink-0 text-cobalt" strokeWidth={1.8} aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-mono text-[7.5px] tracking-[0.14em] text-muted uppercase">
                        {row.label}
                      </p>
                      <a
                        href={row.href}
                        className="block truncate text-[11.5px] text-ink transition-colors hover:text-cobalt-ink"
                      >
                        {row.value}
                      </a>
                    </div>
                  </div>
                ))}

                <div className="flex items-start gap-2.5 border-t border-border pt-3">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-cobalt" strokeWidth={1.8} aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[7.5px] tracking-[0.14em] text-muted uppercase">
                      Head office
                    </p>
                    <p className="text-[11.5px] leading-[1.5] text-ink">{config.headquarters}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 border-t border-border pt-3">
                  <Clock className="mt-0.5 size-3.5 shrink-0 text-cobalt" strokeWidth={1.8} aria-hidden="true" />
                  <div>
                    <p className="font-mono text-[7.5px] tracking-[0.14em] text-muted uppercase">
                      Office hours
                    </p>
                    <p className="text-[11.5px] text-ink">Sunday–Thursday, 09:00–18:00 (UTC+6)</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-4 border border-border bg-paper p-4">
                <p className="font-mono text-[7.5px] tracking-[0.16em] text-muted uppercase">
                  Institutional buyers
                </p>
                <p className="mt-1.5 text-[11px] leading-[1.6] text-muted">
                  Ministries, defence and development programmes should select{" "}
                  <span className="text-ink">Government & institutional</span> in the form so the
                  inquiry carries clearance references from the start.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right: the shared inquiry form */}
          <div className="lg:col-span-8">
            <Reveal delay={60}>
              <div className="border border-border bg-paper">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-4">
                  <div>
                    <p className="font-mono text-[8.5px] tracking-[0.2em] text-cobalt-ink uppercase">
                      Intake form
                    </p>
                    <h2 className="mt-1 font-display text-[15px] font-medium text-ink">
                      Tell us what you are trying to fly.
                    </h2>
                  </div>
                  <Link
                    href="/atlas/customizer"
                    className="inline-flex items-center gap-1.5 font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-cobalt-ink"
                  >
                    Need a price?
                    <ArrowUpRight className="size-3" strokeWidth={2.5} aria-hidden="true" />
                  </Link>
                </div>
                <div className="p-5">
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
