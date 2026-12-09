import { Suspense } from "react";
import { PageHeader } from "@/components/baykar/ui/PageHeader";
import { cinematicBackdrops } from "@/data/media";
import { SmartInquiryForm } from "@/components/forms/SmartInquiryForm";
import { getInquiryDefinitions, getSiteConfig } from "@/lib/cmsClient";

export const metadata = {
  title: "Contact",
  description:
    "Route an inquiry by intent — hardware RFQ, DaaS, MRO, training, government tender or JV — to the desk that owns it.",
};

export default async function CinematicContactPage() {
  const [definitions, config] = await Promise.all([getInquiryDefinitions(), getSiteConfig()]);

  return (
    <>
      <PageHeader
        image={{
          url: cinematicBackdrops.contact.url,
          alt: "",
        }}
        priority
        eyebrow="Inquiry desk"
        title="Tell us what you need to fly, map, spray, inspect or build."
        description="Every inquiry is routed to a division rather than a general inbox, with a response target stated up front. If your requirement crosses two divisions, one programme lead owns it end to end."
        crumbs={[{ label: "Contact" }]}
      />

      <section className="bg-paper py-12 lg:py-16">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <div className="border border-border bg-surface p-6 lg:p-8">
              <Suspense
                fallback={
                  <p className="font-display text-[11px] tracking-[0.16em] text-muted uppercase">
                    Loading inquiry form…
                  </p>
                }
              >
                <SmartInquiryForm definitions={definitions} />
              </Suspense>
            </div>
          </div>

          <aside className="lg:col-span-4">
            <div className="border-t border-border pt-5">
              <p className="micro text-[9px]">Response targets</p>
              <dl className="mt-3">
                {definitions.map((definition) => (
                  <div
                    key={definition.value}
                    className="flex items-baseline justify-between gap-4 border-b border-border py-2.5"
                  >
                    <dt className="text-[12px] text-muted">{definition.label}</dt>
                    <dd className="font-display text-[11px] text-ink">
                      ≤ {definition.slaHours}h
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 border-t border-border pt-5">
              <p className="micro text-[9px]">Direct</p>
              <dl className="mt-3 space-y-3">
                <div>
                  <dt className="text-[11px] text-muted">Sales & engineering</dt>
                  <dd className="mt-0.5">
                    <a
                      href={`mailto:${config.contact.salesEmail}`}
                      className="font-display text-[12.5px] text-ink transition-colors hover:text-cobalt-ink"
                    >
                      {config.contact.salesEmail}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-muted">Primary line</dt>
                  <dd className="mt-0.5 font-display text-[12.5px] text-ink">
                    {config.contact.phonePrimary}
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] text-muted">MRO service desk</dt>
                  <dd className="mt-0.5 font-display text-[12.5px] text-ink">
                    {config.contact.phoneSecondary}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 border-t border-border pt-5">
              <p className="micro text-[9px]">Locations</p>
              <ul className="mt-3 space-y-4">
                {config.offices.map((office) => (
                  <li key={office.id}>
                    <p className="font-display text-[12px] tracking-[0.1em] text-ink uppercase">
                      {office.label}
                    </p>
                    <p className="mt-1 text-[11.5px] leading-[1.55] text-muted">
                      {office.addressLines.join(", ")}, {office.city}
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-muted/80">{office.hours}</p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
