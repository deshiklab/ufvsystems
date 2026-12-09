import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { PageHeader, FactGrid } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DynamicIcon } from "@/components/ui/Icon";
import { SpecTable } from "@/components/ui/SpecTable";
import { CtaSection } from "@/components/sections/CtaSection";
import { IndustryMatrix } from "@/components/sections/IndustryMatrix";
import { CommercialDoors } from "@/components/sections/CommercialDoors";
import { ServiceSidebar } from "@/components/sections/ServiceSidebar";
import {
  getIndustries,
  getMemorandumObjects,
  getProcurementModels,
  getSiteConfig,
  getServicePillars,
} from "@/lib/cmsClient";
import { labPackages } from "@/data/academyMro";

export const metadata: Metadata = {
  title: "Core services — manufacturing, DaaS, autonomy software and MRO",
  description:
    "Four integrated divisions at UFV Systems: UAV R&D and CBU/SKD/CKD manufacturing, Drone-as-a-Service operations, AI and UTM software, and MRO with a certified flight academy. Compare procurement models.",
  alternates: { canonical: "/services" },
};

const turnkeyLabs = {
  universities: ["BUET", "RUET", "KUET", "CUET", "MIST", "IUT", "AUST", "BRAC University", "NSU"],
  scope: [
    "Laboratory layout, benches and test equipment specified to your floor plan",
    "Production-grade airframes, avionics and flight controllers as teaching hardware",
    "14-module curriculum mapped to a 12-week semester",
    "Five-day instructor certification for up to six faculty members",
    "First-year calibration, spares and curriculum support agreement",
  ],
};

export default async function ServicesPage() {
  const [pillars, memorandum, models, industries, config] = await Promise.all([
    getServicePillars(),
    getMemorandumObjects(),
    getProcurementModels(),
    getIndustries(),
    getSiteConfig(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Divisions & capability"
        title={
          <>
            Four divisions, one supplier, no gap between the airframe and the crew that flies it.
          </>
        }
        description="Manufacturing builds the aircraft, field operations flies it, software makes it autonomous, and lifecycle support keeps it serviceable. Buying across divisions is how most of our clients start — and it is why the support contract means something."
        crumbs={[{ label: "Services" }]}
        aside={
          <FactGrid
            items={[
              { label: "Divisions", value: "04 integrated" },
              { label: "Supply models", value: "CBU · SKD · CKD" },
              { label: "Service models", value: "DaaS · AMC" },
              { label: "Memorandum objects", value: "1–11 covered" },
            ]}
          />
        }
      />

      {/* Sticky rail + deep-dive sections */}
      {/* minmax(0,1fr) rather than the default auto track: the mobile division
          rail is a horizontal scroller, and an auto track sizes to its content,
          which pushed the whole page 56px wide at 390px. */}
      <div className="shell grid grid-cols-[minmax(0,1fr)] gap-10 py-14 lg:grid-cols-12 lg:gap-14 lg:py-18">
        <aside className="min-w-0 lg:col-span-3">
          <ServiceSidebar
            items={pillars.map((p) => ({
              id: p.id,
              number: p.number,
              title: p.shortTitle,
              division: p.division,
            }))}
          />
        </aside>

        <div className="space-y-16 lg:col-span-9 lg:space-y-20">
          {pillars.map((pillar) => (
            <section key={pillar.id} id={pillar.id} className="scroll-mt-32">
              <div className="flex flex-wrap items-center gap-3">
                <span className="grid size-9 place-items-center rounded-md border border-border bg-surface text-ink">
                  <DynamicIcon name={pillar.icon} className="size-4" />
                </span>
                <span className="spec text-muted/90">
                  Division {pillar.number} · {pillar.division}
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-border" />
                <StatusBadge tone="outline" size="sm" mono>
                  Objects {pillar.memorandumObjects.join(" · ")}
                </StatusBadge>
              </div>

              <h2 className="mt-4 font-display text-display-md font-bold text-ink">{pillar.title}</h2>
              <p className="mt-3 max-w-3xl text-[14.5px] leading-relaxed text-muted">
                {pillar.description}
              </p>

              {/* Capability grid */}
              <div className="mt-7 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
                {pillar.capabilities.map((cap) => (
                  <div key={cap.id} className="bg-surface p-5">
                    <h3 className="font-display text-[14px] leading-snug font-bold text-ink">
                      {cap.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">
                      {cap.description}
                    </p>
                    <ul className="mt-3 space-y-1">
                      {cap.deliverables.map((d) => (
                        <li key={d} className="flex items-start gap-1.5">
                          <Check
                            className="mt-0.5 size-3 shrink-0 text-emerald"
                            strokeWidth={2.8}
                            aria-hidden="true"
                          />
                          <span className="text-[11px] leading-snug text-muted/90">{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Clients + image */}
              <div className="mt-6 grid gap-5 sm:grid-cols-[1.2fr_1fr]">
                <div className="rounded-lg border border-border bg-paper p-5">
                  <p className="spec mb-3 text-muted/90">Who this serves</p>
                  <ul className="grid gap-1.5 sm:grid-cols-2">
                    {pillar.targetClients.map((client) => (
                      <li key={client} className="flex items-start gap-1.5 text-[12px] leading-snug text-muted">
                        <span aria-hidden="true" className="mt-1.5 size-1 shrink-0 rounded-full bg-cobalt" />
                        {client}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-3 border-t border-border pt-3">
                    {pillar.stats.map((stat) => (
                      <div key={stat.label}>
                        <span className="block font-mono text-[12px] font-medium text-ink">
                          {stat.value}
                        </span>
                        <span className="block text-[10px] text-muted/90">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={pillar.cta.href}
                    className="mt-4 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-cobalt hover:underline"
                  >
                    {pillar.cta.label}
                    <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
                  </Link>
                </div>

                <figure className="group relative min-h-[180px] overflow-hidden rounded-lg border border-border bg-stone">
                  <Image
                    src={pillar.image.url}
                    alt={pillar.image.alt}
                    width={pillar.image.width}
                    height={pillar.image.height}
                    sizes="(max-width: 640px) 100vw, 30vw"
                    className="media-zoom size-full object-cover"
                  />
                </figure>
              </div>
            </section>
          ))}

          {/* Procurement models */}
          <section id="procurement" className="scroll-mt-32">
            <SectionHeader
              eyebrow="Procurement & delivery"
              title="Six ways to buy — from a flight-tested aircraft to a per-hectare contract"
              description="The supply model determines how much value is created in-country, how long delivery takes and what your team has to be able to do on day one. All six are quoted against the same requirement."
            />
            <div className="mt-7 grid gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-2">
              {models.map((model) => (
                <article key={model.id} className="bg-surface p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-[15px] font-medium tracking-[0.02em] text-ink">
                        {model.code}
                      </span>
                      <p className="mt-0.5 text-[11.5px] text-muted">{model.expansion}</p>
                    </div>
                    <StatusBadge
                      tone={
                        model.accent === "cobalt"
                          ? "cobalt"
                          : model.accent === "emerald"
                            ? "emerald"
                            : model.accent === "amber"
                              ? "amber"
                              : "stone"
                      }
                      size="sm"
                      mono
                    >
                      {model.leadTime}
                    </StatusBadge>
                  </div>
                  <p className="mt-3 text-[12.5px] leading-relaxed text-muted">{model.description}</p>
                  <dl className="mt-3 grid grid-cols-2 gap-3 border-t border-border pt-3">
                    <div>
                      <dt className="text-[10px] text-muted">Localisation</dt>
                      <dd className="mt-0.5 font-mono text-[11px] text-ink">{model.localization}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] text-muted">Best for</dt>
                      <dd className="mt-0.5 text-[11px] leading-snug text-ink">{model.bestFor}</dd>
                    </div>
                  </dl>
                  <ul className="mt-3 flex flex-wrap gap-1">
                    {model.included.map((item) => (
                      <li
                        key={item}
                        className="rounded border border-border bg-paper px-1.5 py-0.5 text-[10px] text-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>

          {/* Turnkey labs callout */}
          <section id="turnkey-labs" className="scroll-mt-32">
            <div className="overflow-hidden rounded-lg border border-border bg-ink text-white">
              <div className="grid gap-0 lg:grid-cols-[1.15fr_1fr]">
                <div className="p-6 sm:p-8">
                  <p className="eyebrow flex items-center gap-2.5 text-white/80">Turnkey academic infrastructure</p>
                  <h2 className="mt-3 font-display text-[1.5rem] leading-tight font-bold text-white">
                    A laboratory, not a fleet of demonstrators.
                  </h2>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-white/65">
                    We install complete drone R&amp;D and robotics laboratories for engineering
                    universities and technical institutes: benches, test rigs, production-grade
                    hardware, a semester-mapped curriculum and certified instructors. The lab is
                    specified against your floor plan and enrolment, and it comes with a first-year
                    support agreement rather than a handover photo.
                  </p>
                  <ul className="mt-5 space-y-2">
                    {turnkeyLabs.scope.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 size-3.5 shrink-0 text-cobalt"
                          strokeWidth={2.8}
                          aria-hidden="true"
                        />
                        <span className="text-[12.5px] leading-snug text-white/70">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <Link
                      href="/academy-mro#labs"
                      className="inline-flex h-10 items-center gap-1.5 rounded-md bg-white px-4 text-[12.5px] font-semibold text-ink transition-colors hover:bg-stone"
                    >
                      Lab packages &amp; pricing
                      <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
                    </Link>
                    <Link
                      href="/contact?intent=training_lab"
                      className="inline-flex h-10 items-center rounded-md border border-white/25 px-4 text-[12.5px] font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      Discuss an installation
                    </Link>
                  </div>
                </div>

                <div className="border-t border-white/12 p-6 sm:p-8 lg:border-t-0 lg:border-l">
                  <p className="spec text-white/65">Installed at</p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {turnkeyLabs.universities.map((uni) => (
                      <span
                        key={uni}
                        className="rounded border border-white/15 bg-white/5 px-2 py-1 font-mono text-[10.5px] text-white/75"
                      >
                        {uni}
                      </span>
                    ))}
                    <span className="rounded border border-white/15 bg-white/5 px-2 py-1 font-mono text-[10.5px] text-white/70">
                      + 8 TVET institutes
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/12 pt-4">
                    {labPackages.map((lab) => (
                      <div key={lab.id}>
                        <span className="block font-mono text-[12px] font-medium text-white">
                          {lab.code}
                        </span>
                        <span className="mt-0.5 block text-[10px] leading-tight text-white/65">
                          {lab.audience}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-5 text-[11px] leading-relaxed text-white/60">
                    Every installation includes instructor certification and a 12-month calibration
                    and curriculum support agreement. Lab equipment is also available separately for
                    institutions with existing facilities.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Memorandum coverage matrix */}
      <section className="border-y border-border bg-stone/50 py-14 lg:py-18">
        <div className="shell">
          <SectionHeader
            eyebrow="Corporate scope"
            title="All eleven registered memorandum objects, mapped to a division"
            description="Unmanned aviation companies in Bangladesh register a broad object list. Publishing the mapping is a small act of transparency that saves procurement teams a week of due diligence."
            measure="wide"
          />
          <div className="mt-7 overflow-hidden rounded-lg border border-border bg-surface">
            <ul className="divide-y divide-border">
              {memorandum.map((object) => {
                const owner = pillars.find((p) => p.memorandumObjects.includes(object.number));
                return (
                  <li
                    key={object.number}
                    className="grid gap-1 px-4 py-3 sm:grid-cols-[3rem_1fr_auto] sm:items-center sm:gap-4"
                  >
                    <span className="font-mono text-[11px] font-medium text-muted/90">
                      {String(object.number).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-[12.5px] font-semibold text-ink">{object.title}</p>
                      <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted">{object.summary}</p>
                    </div>
                    <span className="spec shrink-0 text-cobalt">
                      {owner ? `Division ${owner.number}` : "—"}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Industry matrix */}
      <section id="industries" className="bg-surface py-14 lg:py-20">
        <div className="shell">
          <SectionHeader
            eyebrow="Industry applications"
            title="Where these divisions are actually deployed"
            description="Select a sector to see the operating mode, deliverables and the platforms we would propose."
          />
          <div className="mt-8">
            <IndustryMatrix industries={industries} />
          </div>
        </div>
      </section>

      {/* Commercial models reuse */}
      <CommercialDoors />

      {/* Spec table: platform-to-division support matrix */}
      <section className="bg-paper py-14 lg:py-18">
        <div className="shell">
          <SectionHeader
            eyebrow="Support matrix"
            title="What each supply model includes"
            description="A short reference for procurement evaluation. Full terms are provided with every quotation."
          />
          <div className="mt-7 rounded-lg border border-border bg-surface p-5 sm:p-6">
            <SpecTable
              groups={[
                {
                  id: "included",
                  title: "Included by model",
                  rows: [
                    { label: "Factory acceptance test", value: "CBU · SKD", note: "CKD: test fixtures provided" },
                    { label: "Operator handover", value: "CBU", note: "2 days on site" },
                    { label: "Assembly documentation", value: "SKD · CKD", note: "Drawings, process sheets, torque spec" },
                    { label: "Train-the-trainer", value: "CKD · OEM/ODM", note: "Academy certification included" },
                    { label: "Warranty", value: "12 months airframe", note: "6 months battery" },
                    { label: "Spares availability", value: "10 years" },
                  ],
                },
                {
                  id: "export",
                  title: "Export documentation",
                  rows: [
                    { label: "HS classification", value: "8806 / 8807" },
                    { label: "Certificate of origin", value: "Issued per shipment" },
                    { label: "Battery transport", value: "UN38.3 summary + IATA packaging" },
                    { label: "End-user certification", value: "Required for controlled items" },
                    { label: "Destination spectrum", value: "Configured per BTRC / local authority" },
                  ],
                },
                {
                  id: "lead-times",
                  title: "Lead times",
                  rows: [
                    { label: "CBU standard configuration", value: "4–6 weeks" },
                    { label: "CBU with custom payload", value: "6–9 weeks" },
                    { label: "SKD", value: "6–9 weeks" },
                    { label: "CKD", value: "8–14 weeks" },
                    { label: "OEM / ODM", value: "12–20 weeks from design freeze" },
                    { label: "DaaS mobilisation", value: "10–14 days" },
                  ],
                },
              ]}
            />
          </div>
        </div>
      </section>

      <CtaSection
        title="Tell us the mission. We will tell you which division should own it."
        description="Most inquiries cross two divisions — an aircraft purchase that needs Academy seats, or an inspection contract that becomes a fleet lease. Send the requirement and we will propose the right shape."
        contact={{ email: config.contact.salesEmail, phone: config.contact.phonePrimary }}
      />
    </>
  );
}
