import { ShieldCheck } from "lucide-react";
import { PageHeader, FactStrip } from "@/components/baykar/ui/PageHeader";
import { cinematicBackdrops } from "@/data/media";
import { ClosingPlate } from "@/components/baykar/sections/ClosingBands";
import { getComplianceAuthorities } from "@/lib/cmsClient";

export const metadata = {
  title: "Compliance",
  description:
    "CAAB airspace, BTRC spectrum, Ministry of Defence controlled items and NSDA skills accreditation — the clearance chain behind every delivery.",
};

export default async function CinematicCompliancePage() {
  const authorities = await getComplianceAuthorities();

  return (
    <>
      <PageHeader
        image={{
          url: cinematicBackdrops.compliance.url,
          alt: "",
        }}
        priority
        eyebrow="Regulatory clearance"
        title="Every flight we sell sits inside a documented approval chain."
        description="Airspace, spectrum, controlled items and skills accreditation are four separate approvals from four separate bodies. We map all four before a contract is signed, not after."
        crumbs={[{ label: "Compliance" }]}
        aside={
          <FactStrip
            items={[
              { label: "Authorities", value: `${authorities.length} bodies` },
              { label: "Airspace", value: "CAAB notified" },
              { label: "Spectrum", value: "BTRC licensed" },
              { label: "Controlled items", value: "MoD end-user" },
            ]}
          />
        }
      />

      <section className="bg-paper">
        <div className="shell py-14 lg:py-20">
          {authorities.map((authority, i) => (
            <article
              key={authority.id}
              className="grid gap-6 border-t border-border py-10 lg:grid-cols-12 lg:gap-10"
            >
              <div className="lg:col-span-3">
                <div className="flex items-baseline justify-between lg:justify-start lg:gap-5">
                  <p className="font-display text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-none font-medium tracking-[-0.03em] text-ink">
                    {authority.code}
                  </p>
                  <span className="font-display text-[9px] tracking-[0.16em] text-muted uppercase">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-3 text-[12px] leading-[1.5] text-muted">{authority.fullName}</p>
              </div>

              <div className="lg:col-span-6">
                <p className="text-[14px] leading-[1.7] text-ink">{authority.scope}</p>
                <ul className="mt-5 border-t border-border">
                  {authority.obligations.slice(0, 4).map((obligation) => (
                    <li
                      key={obligation}
                      className="border-b border-border py-2.5 text-[12.5px] leading-[1.6] text-muted"
                    >
                      {obligation}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-3">
                <div className="inline-flex items-center gap-2 border border-emerald/30 bg-emerald-wash px-3 py-1.5">
                  <ShieldCheck className="size-3.5 text-emerald" strokeWidth={2} aria-hidden="true" />
                  <span className="font-display text-[9.5px] tracking-[0.14em] text-emerald uppercase">
                    {authority.status}
                  </span>
                </div>
                <p className="mt-3 text-[12px] leading-[1.6] text-muted">
                  {authority.statusDetail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ClosingPlate
        image={{ url: cinematicBackdrops.contact.url, alt: "" }}
        title="Institutional buyers get the clearance file before the quotation."
        description="End-user certification, airspace permissions and spectrum licensing are the long poles in a public-sector programme. We hand over the mapping early so the timeline is honest."
        primary={{ label: "Request institutional briefing", href: "/baykar/contact?intent=gov_institutional" }}
        secondary={{ label: "Partner tracks", href: "/baykar/partners" }}
      />
    </>
  );
}
