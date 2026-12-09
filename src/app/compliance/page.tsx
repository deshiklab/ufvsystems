import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { PageHeader, FactGrid } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { CtaSection } from "@/components/sections/CtaSection";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import {
  getComplianceAuthorities,
  getComplianceControls,
  getFaqs,
  getSiteConfig,
} from "@/lib/cmsClient";
import type { ComplianceAuthority } from "@/types/cms";

export const metadata: Metadata = {
  title: "Compliance — CAAB, BTRC, MoD and NSDA regulatory hub",
  description:
    "How UFV Systems operates within Bangladesh's unmanned aviation regulations: CAAB airspace and registration, BTRC spectrum, Ministry of Defence controlled supply, NSDA training accreditation, BEPZA and BIDA frameworks.",
  alternates: { canonical: "/compliance" },
};

const statusTone: Record<ComplianceAuthority["status"], "emerald" | "cobalt" | "amber"> = {
  Licensed: "emerald",
  Aligned: "emerald",
  Registered: "cobalt",
  "In Application": "amber",
};

const operatorChecklist = [
  {
    title: "Register the aircraft",
    detail:
      "Every UAS flown in Bangladesh requires registration and unique identification marking. UFV handles this as part of a CBU delivery.",
  },
  {
    title: "Certify the pilot",
    detail:
      "Commercial operations require a remote pilot certificate. Our Academy runs the CAAB-aligned curriculum; conversion and refresher tracks are available.",
  },
  {
    title: "File the flight permission",
    detail:
      "Each operation needs permission within the relevant airspace class, or a standing approval for repeat missions. DaaS contracts include the filing.",
  },
  {
    title: "Check the zone",
    detail:
      "Airport perimeters, defence installations and designated no-fly areas are excluded. We publish a zone layer into the GCS so the aircraft will not arm inside one.",
  },
  {
    title: "Insure and log",
    detail:
      "Third-party liability cover and a retained flight log are both required. Our mission logs are kept for three years and available to the regulator.",
  },
  {
    title: "Report occurrences",
    detail:
      "Loss of control, fly-away, injury or damage events are reported internally within four hours and to CAAB within statutory timelines.",
  },
];

export default async function CompliancePage() {
  const [authorities, controls, faqs, config] = await Promise.all([
    getComplianceAuthorities(),
    getComplianceControls(),
    getFaqs("Regulatory"),
    getSiteConfig(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Regulatory hub"
        title="The clearance chain, written out."
        description="Unmanned aviation in Bangladesh is administered by several authorities at once. This page states which authority governs what, what we are registered or aligned for, and which internal owner holds the evidence. If a procurement team needs a document, it is already filed."
        crumbs={[{ label: "Compliance" }]}
        aside={
          <FactGrid
            items={[
              { label: "Authorities mapped", value: "06 bodies" },
              { label: "Internal controls", value: `${controls.length} documented` },
              { label: "Last review", value: "24 Nov 2026" },
              { label: "Regulatory line", value: "CAAB · BTRC · MoD" },
            ]}
          />
        }
      />

      {/* Authority cards */}
      <section className="border-b border-border bg-surface py-14 lg:py-18">
        <div className="shell">
          <SectionHeader
            eyebrow="Who governs what"
            title="Six authorities, mapped to specific obligations"
            description="Status reflects our current position, not ambition. 'In application' means exactly that — we will say so before a tender does."
            measure="wide"
          />

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {authorities.map((authority) => (
              <article
                key={authority.id}
                className="flex flex-col rounded-lg border border-border bg-paper p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="font-mono text-[15px] font-medium tracking-[0.04em] text-ink">
                      {authority.code}
                    </span>
                    <p className="mt-1 text-[11px] leading-snug text-muted">{authority.fullName}</p>
                  </div>
                  <StatusBadge tone={statusTone[authority.status]} size="sm" dot mono>
                    {authority.status}
                  </StatusBadge>
                </div>

                <p className="mt-3 border-t border-border pt-3 text-[12px] leading-relaxed text-muted">
                  {authority.scope}
                </p>

                <ul className="mt-3 space-y-1.5">
                  {authority.obligations.map((obligation) => (
                    <li key={obligation} className="flex items-start gap-1.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 size-1 shrink-0 rounded-full bg-cobalt"
                      />
                      <span className="text-[11px] leading-snug text-muted">{obligation}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto border-t border-border pt-3">
                  <p className="text-[10.5px] leading-relaxed text-muted/90">
                    {authority.statusDetail}
                  </p>
                  {authority.externalUrl && (
                    <a
                      href={authority.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-[10.5px] font-semibold text-cobalt hover:underline"
                    >
                      Authority website
                      <ArrowUpRight className="size-2.5" strokeWidth={2.6} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Operator checklist */}
      <section className="border-b border-border bg-paper py-14 lg:py-18">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <SectionHeader
              eyebrow="For operators"
              size="sm"
              title="What must be true before an aircraft launches"
              description="Whether you buy an aircraft or contract ours, these are the obligations that sit on the operator. We provide the evidence pack for each."
            />
            <div className="mt-5 rounded-md border border-emerald/25 bg-emerald-wash/60 p-4">
              <p className="flex items-center gap-1.5 text-[11.5px] font-semibold text-ink">
                <ShieldCheck className="size-3.5 text-emerald" strokeWidth={2.4} aria-hidden="true" />
                Enforced in the aircraft
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-muted">
                The GCS blocks arming without a verified permission reference and a configured
                geofence. Compliance is a firmware behaviour, not a laminated card.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ol className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
              {operatorChecklist.map((item, i) => (
                <li key={item.title} className="bg-surface p-4">
                  <span className="font-mono text-[10px] text-cobalt">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1.5 text-[12.5px] leading-snug font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted">{item.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Internal controls */}
      <section className="border-b border-border bg-surface py-14 lg:py-18">
        <div className="shell">
          <SectionHeader
            eyebrow="Internal controls"
            title="The controls we hold ourselves to, with reference codes"
            description="Each control has a named owner and a documented procedure. They are reviewed quarterly by the safety board and annually by the audit committee."
            measure="wide"
          />
          <div className="mt-8 overflow-hidden rounded-lg border border-border">
            <table className="w-full min-w-[42rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-stone/60">
                  <th scope="col" className="px-4 py-2.5 text-[10.5px] font-semibold text-muted">
                    Ref
                  </th>
                  <th scope="col" className="px-4 py-2.5 text-[10.5px] font-semibold text-muted">
                    Control
                  </th>
                  <th scope="col" className="px-4 py-2.5 text-[10.5px] font-semibold text-muted">
                    Owner
                  </th>
                </tr>
              </thead>
              <tbody>
                {controls.map((control) => (
                  <tr key={control.id} className="border-b border-border last:border-0 hover:bg-stone/40">
                    <td className="px-4 py-3 align-top font-mono text-[10.5px] text-cobalt">
                      {control.refCode}
                    </td>
                    <td className="px-4 py-3">
                      <p className="text-[12px] font-semibold text-ink">{control.title}</p>
                      <p className="mt-0.5 text-[11px] leading-relaxed text-muted">
                        {control.description}
                      </p>
                    </td>
                    <td className="px-4 py-3 align-top text-[11px] text-muted">{control.owner}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Regulatory FAQ */}
      <section className="bg-paper py-14 lg:py-18">
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Regulatory questions"
              measure="tight"
              size="sm"
              title="The compliance questions that come up in every tender"
            />
            <p className="mt-4 text-[12.5px] leading-relaxed text-muted">
              For anything not covered here, our compliance lead will respond in writing — useful
              when the answer needs to sit in a bid file.
            </p>
            <Link
              href="/contact?intent=gov_institutional"
              className="mt-4 inline-flex h-10 items-center rounded-md bg-ink px-4 text-[12.5px] font-semibold text-white transition-colors hover:bg-cobalt"
            >
              Ask a regulatory question
            </Link>
          </div>
          <div className="lg:col-span-7">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Procurement support"
        title="Need the compliance evidence pack for a bid?"
        description="We provide registration certificates, safety management documentation, occurrence reporting procedures and export documentation as a single indexed pack for tender submission."
        primary={{ label: "Request the evidence pack", href: "/contact?intent=gov_institutional" }}
        secondary={{ label: "Institutional supply", href: "/partners" }}
        contact={{ email: config.contact.generalEmail, phone: config.contact.phonePrimary }}
      />
    </>
  );
}
