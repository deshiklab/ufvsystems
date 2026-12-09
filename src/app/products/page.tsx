import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Download } from "lucide-react";
import { PageHeader, FactGrid } from "@/components/ui/PageHeader";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FilterBar } from "@/components/ui/FilterBar";
import { CtaSection } from "@/components/sections/CtaSection";
import { getCatalogCategories, getPlatforms, getProcurementModels } from "@/lib/cmsClient";

export const metadata: Metadata = {
  title: "Platforms — multi-rotor, VTOL, agricultural UAVs and payloads",
  description:
    "The UFV Systems catalog: agricultural sprayers, long-endurance VTOL survey aircraft, industrial inspection quadcopters, heavy-lift logistics platforms and modular payloads. Available as CBU, SKD, CKD or OEM/ODM.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage() {
  const [platforms, categories, models] = await Promise.all([
    getPlatforms(),
    getCatalogCategories(),
    getProcurementModels(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Aircraft, payloads & kits"
        title="Eight platforms, one component supply chain, three ways to take delivery."
        description="Every aircraft here is in service or in qualified production. Each is available as a flight-tested complete unit, a semi-knocked-down kit or a component-level kit, and every one can be re-configured against a specific operational requirement."
        crumbs={[{ label: "Platforms" }]}
        aside={
          <FactGrid
            items={[
              { label: "Platform models", value: `${platforms.length} in catalog` },
              { label: "Categories", value: "4 divisions" },
              { label: "Supply models", value: "CBU · SKD · CKD" },
              { label: "Custom engineering", value: "Available" },
            ]}
          />
        }
      />

      <section className="bg-paper py-10 lg:py-14">
        <div className="shell">
          <FilterBar platforms={platforms} categories={categories} />
        </div>
      </section>

      {/* Supply model explainer */}
      <section className="border-y border-border bg-surface py-12 lg:py-16">
        <div className="shell">
          <SectionHeader
            eyebrow="Understanding the catalog"
            title="What CBU, SKD and CKD actually mean for your team"
            description="The letters describe how much of the aircraft arrives assembled. They matter because they set your local value-add, your delivery time and the skill level your workshop needs on day one."
            measure="wide"
          />

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {models.slice(0, 3).map((model, i) => (
              <article key={model.id} className="rounded-lg border border-border bg-paper p-5">
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[17px] font-medium text-ink">{model.code}</span>
                  <span className="spec text-muted">0{i + 1}</span>
                </div>
                <p className="mt-0.5 text-[11.5px] text-muted">{model.expansion}</p>
                <p className="mt-3 text-[12.5px] leading-relaxed text-muted">{model.description}</p>
                <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-3">
                  <div>
                    <dt className="text-[10px] text-muted">Lead time</dt>
                    <dd className="mt-0.5 font-mono text-[11px] text-ink">{model.leadTime}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] text-muted">Localisation</dt>
                    <dd className="mt-0.5 font-mono text-[11px] text-ink">{model.localization}</dd>
                  </div>
                </dl>
                <ul className="mt-3 space-y-1">
                  {model.included.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-start gap-1.5">
                      <Check
                        className="mt-0.5 size-3 shrink-0 text-emerald"
                        strokeWidth={2.8}
                        aria-hidden="true"
                      />
                      <span className="text-[11px] leading-snug text-muted">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-dashed border-border-strong bg-stone/40 px-4 py-3">
            <p className="text-[12px] text-muted">
              Need the component catalogue? Airframes, avionics, smart batteries and ground stations
              are available as individual line items.
            </p>
            <Link
              href="/products/ufv-core-subsystems"
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-cobalt hover:underline"
            >
              <Download className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
              Subsystems catalogue
            </Link>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="Need a comparison?"
        title="Send us the requirement and we will shortlist two platforms, not eight."
        description="Give us the mission — area, payload, endurance, sensor, environment — and our engineering team will narrow the catalog down and quote the supply model that fits."
        primary={{ label: "Request a platform recommendation", href: "/contact?intent=hardware_rfq" }}
        secondary={{ label: "Book a flight demo", href: "/contact?intent=daas_rental" }}
      />
    </>
  );
}
