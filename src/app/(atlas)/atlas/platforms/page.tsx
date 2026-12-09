import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPlatforms, getCatalogCategories } from "@/lib/cmsClient";
import { Reveal } from "@/components/atlas/motion/Motion";
import { AtlasPageHeader } from "@/components/atlas/ui/AtlasPageHeader";
import { AirframePlan, RangeRadar } from "@/components/atlas/viz/Diagrams";

export const metadata: Metadata = {
  title: "Platform catalogue",
  description:
    "Nine platforms in production or qualification: multi-rotor inspection, agricultural heavy lift, VTOL survey, rapid-response nano, heavy logistics, a multispectral pod and a field ground station.",
};

export default async function AtlasPlatformsPage() {
  const [platforms, categories] = await Promise.all([getPlatforms(), getCatalogCategories()]);

  return (
    <>
      <AtlasPageHeader
        eyebrow="Catalogue"
        breadcrumb={[{ label: "Atlas", href: "/atlas" }, { label: "Platforms" }]}
        title={
          <>
            Catalogue.
            <br />
            <span className="text-cobalt-ink">Every specification published.</span>
          </>
        }
        lead="Nine platforms, each with its full specification, payload options, compliance notes and a starting price. Anything not in the catalogue can be configured from the customiser."
        metrics={[
          { label: "Platforms", value: `${platforms.length}` },
          { label: "Categories", value: `${categories.length}` },
          { label: "Procurement", value: "CBU · SKD · CKD" },
          { label: "Lead time", value: "4–14 wks" },
        ]}
      />

      <section className="py-12 lg:py-16">
        <div className="shell">
          {/* Category index */}
          <Reveal>
            <div className="flex flex-wrap items-center gap-2 border-b border-border pb-5">
              <span className="font-mono text-[8.5px] tracking-[0.18em] text-muted uppercase">
                Filter
              </span>
              {categories.map((category) => (
                <span
                  key={category.id}
                  className="border border-border px-2 py-1 font-mono text-[8px] tracking-[0.1em] text-muted uppercase"
                >
                  {category.label}
                </span>
              ))}
              <span className="ml-auto font-mono text-[8.5px] tracking-[0.14em] text-cobalt-ink uppercase">
                {platforms.length} entries
              </span>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {platforms.map((platform, i) => (
              <Reveal key={platform.slug} delay={(i % 3) * 55}>
                <Link
                  href={`/atlas/platforms/${platform.slug}`}
                  className="group flex h-full flex-col bg-paper p-5 transition-colors hover:bg-stone/60"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-mono text-[8px] tracking-[0.16em] text-muted uppercase">
                        {platform.category}
                      </p>
                      <h2 className="mt-1.5 font-display text-[15px] leading-[1.2] font-medium text-ink">
                        {platform.name}
                      </h2>
                      <p className="mt-0.5 font-mono text-[8px] tracking-[0.14em] text-cobalt-ink uppercase">
                        {platform.sku}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="size-3.5 shrink-0 text-muted transition-colors group-hover:text-cobalt-ink"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Small plan view, dark-stock: the Atlas edition reads as an
                      instrument panel, so an airframe is drawn rather than shot. */}
                  {platform.category !== "Payloads & GCS" && (
                    <div className="mt-4 h-[118px] w-full border border-border bg-surface/60">
                      <AirframePlan
                        compact
                        kind={platform.category === "VTOL & Fixed-Wing" ? "vtol" : "rotor"}
                        rotors={platform.slug.includes("h30") ? 6 : 4}
                        className="size-full p-1.5"
                        label={`${platform.name} plan view`}
                      />
                    </div>
                  )}

                  <p className="mt-3 flex-1 text-[11.5px] leading-[1.6] text-muted">
                    {platform.tagline}
                  </p>

                  <dl className="mt-4 grid grid-cols-3 gap-1.5 border-t border-border pt-3">
                    {[
                      ["Flight", platform.keySpecs.maxFlightTime],
                      ["Payload", platform.keySpecs.maxPayload],
                      ["Range", platform.keySpecs.controlRange],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className="font-mono text-[7px] tracking-[0.1em] text-muted uppercase">
                          {k}
                        </dt>
                        <dd className="mt-0.5 font-mono text-[9px] leading-[1.3] text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5">
                    <span className="font-mono text-[9.5px] text-ink">{platform.startingFrom}</span>
                    <span className="font-mono text-[8px] tracking-[0.12em] text-muted uppercase">
                      {platform.badge ?? "Available"}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}

            {/* Promotional tile: the customiser */}
            <Reveal delay={180}>
              <div className="flex h-full flex-col justify-between border border-cobalt/30 bg-cobalt-wash/50 p-5">
                <div>
                  <p className="font-mono text-[8px] tracking-[0.18em] text-cobalt-ink uppercase">
                    None of these
                  </p>
                  <h2 className="mt-2 font-display text-[15px] leading-[1.2] font-medium text-white">
                    Specify your own airframe.
                  </h2>
                  <p className="mt-2 text-[11.5px] leading-[1.6] text-muted">
                    Thirteen steps, live mass and cost estimation, and a build sheet inside one
                    working day.
                  </p>
                </div>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <div className="size-24 shrink-0 opacity-70">
                    <RangeRadar rangeKm={30} />
                  </div>
                  <Link
                    href="/atlas/customizer"
                    className="inline-flex h-9 items-center gap-1.5 bg-cobalt px-3 font-mono text-[8.5px] font-semibold tracking-[0.14em] text-[#06080c] uppercase transition-opacity hover:opacity-90"
                  >
                    Configure
                    <ArrowUpRight className="size-3" strokeWidth={2.5} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
