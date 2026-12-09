import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SmartInquiryForm } from "@/components/forms/SmartInquiryForm";
import { getInquiryDefinitions, getSiteConfig } from "@/lib/cmsClient";

export const metadata: Metadata = {
  title: "Contact — request a proposal, book a demo or open a service ticket",
  description:
    "Route your inquiry to the right UFV Systems division: hardware RFQ, Drone-as-a-Service, MRO support, academy admissions, government tender or partnership and investment.",
  alternates: { canonical: "/contact" },
};

const deskHours = [
  { label: "Corporate office", value: "Sun–Thu · 09:00–18:00" },
  { label: "Integration works", value: "Sun–Sat · 08:00–20:00" },
  { label: "MRO emergency line", value: "24/7 (AMC-3 clients)" },
];

export default async function ContactPage() {
  const [definitions, config] = await Promise.all([getInquiryDefinitions(), getSiteConfig()]);

  return (
    <>
      <PageHeader
        eyebrow="Inquiry desk"
        title="Tell us what you need to fly, map, spray, inspect or build."
        description="Every inquiry is routed to a division rather than a general inbox, with a response target stated up front. If your requirement crosses two divisions, one program lead owns it end to end."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="bg-paper py-10 lg:py-14">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Form */}
          <div className="lg:col-span-8">
            <div className="rounded-lg border border-border bg-surface p-5 sm:p-7">
              <div className="mb-6 flex items-start justify-between gap-4 border-b border-border pb-4">
                <div>
                  <h2 className="font-display text-[17px] font-bold text-ink">Start an inquiry</h2>
                  <p className="mt-1 text-[12px] text-muted">
                    Select the request type — the form adjusts to ask only what we need.
                  </p>
                </div>
                <span className="hidden shrink-0 items-center gap-1.5 rounded border border-emerald/25 bg-emerald-wash px-2 py-1 text-[10px] font-medium text-emerald-800 sm:flex">
                  <ShieldCheck className="size-3" strokeWidth={2.4} aria-hidden="true" />
                  Encrypted in transit
                </span>
              </div>

              <Suspense
                fallback={
                  <div className="h-[38rem] animate-pulse rounded-md bg-stone" aria-hidden="true" />
                }
              >
                <SmartInquiryForm definitions={definitions} />
              </Suspense>
            </div>
          </div>

          {/* Contact rail */}
          <aside className="space-y-4 lg:col-span-4">
            {/* Routing summary */}
            <div className="rounded-lg border border-border bg-surface p-5">
              <p className="spec mb-3 text-muted/90">Where inquiries go</p>
              <ul className="space-y-2">
                {definitions.map((definition) => (
                  <li
                    key={definition.value}
                    className="flex items-baseline justify-between gap-3 border-b border-border pb-2 last:border-0 last:pb-0"
                  >
                    <span className="text-[11px] leading-snug text-muted">{definition.shortLabel}</span>
                    <span className="shrink-0 font-mono text-[9.5px] text-muted">
                      ≤ {definition.slaHours}h
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct contact */}
            <div className="rounded-lg border border-border bg-surface p-5">
              <p className="spec mb-3 text-muted/90">Direct</p>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={`mailto:${config.contact.salesEmail}`}
                    className="group flex items-start gap-2.5"
                  >
                    <Mail
                      className="mt-0.5 size-3.5 shrink-0 text-muted/45 group-hover:text-cobalt"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-[10px] text-muted">Sales & engineering</span>
                      <span className="block text-[11.5px] font-medium text-ink group-hover:text-cobalt">
                        {config.contact.salesEmail}
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${config.contact.phonePrimary.replace(/\s/g, "")}`}
                    className="group flex items-start gap-2.5"
                  >
                    <Phone
                      className="mt-0.5 size-3.5 shrink-0 text-muted/45 group-hover:text-cobalt"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-[10px] text-muted">Primary line</span>
                      <span className="block text-[11.5px] font-medium text-ink group-hover:text-cobalt">
                        {config.contact.phonePrimary}
                      </span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${config.contact.phoneSecondary.replace(/\s/g, "")}`}
                    className="group flex items-start gap-2.5"
                  >
                    <Phone
                      className="mt-0.5 size-3.5 shrink-0 text-muted/45 group-hover:text-cobalt"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>
                      <span className="block text-[10px] text-muted">MRO service desk</span>
                      <span className="block text-[11.5px] font-medium text-ink group-hover:text-cobalt">
                        {config.contact.phoneSecondary}
                      </span>
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            {/* Offices */}
            <div className="rounded-lg border border-border bg-surface p-5">
              <p className="spec mb-3 text-muted/90">Locations</p>
              <ul className="space-y-3">
                {config.offices.map((office) => (
                  <li key={office.id} className="border-b border-border pb-3 last:border-0 last:pb-0">
                    <p className="flex items-start gap-1.5 text-[11px] font-semibold text-ink">
                      <MapPin
                        className="mt-0.5 size-3 shrink-0 text-muted/45"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                      {office.label}
                    </p>
                    <p className="mt-1 pl-4.5 text-[10.5px] leading-snug text-muted">
                      {office.addressLines.join(", ")}, {office.city}
                    </p>
                    {office.hours && (
                      <p className="mt-1 flex items-center gap-1 pl-4.5 text-[10px] text-muted">
                        <Clock className="size-2.5" strokeWidth={2.4} aria-hidden="true" />
                        {office.hours}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Hours */}
            <div className="rounded-md border border-border bg-stone/50 p-4">
              <p className="spec mb-2 text-muted/90">Response hours</p>
              <dl className="space-y-1.5">
                {deskHours.map((item) => (
                  <div key={item.label} className="flex items-baseline justify-between gap-2">
                    <dt className="text-[10.5px] text-muted">{item.label}</dt>
                    <dd className="font-mono text-[10px] text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-2.5 border-t border-border pt-2 text-[10px] leading-relaxed text-muted">
                All times GMT+6. Inquiries received outside hours are queued and answered the next
                business morning.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
