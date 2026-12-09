import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getPlatforms, getCatalogCategories } from "@/lib/cmsClient";
import { Reveal } from "@/components/atlas/motion/Motion";
import { TracePageHeader } from "@/components/trace/ui/TracePageHeader";
import { AirframeThumb } from "@/components/trace/viz/Schematics";

export const metadata: Metadata = {
  title: "Platform catalogue",
  description:
    "Nine platforms with full published specification schedules: multi-rotor inspection, agricultural heavy lift, VTOL survey, rapid response, heavy logistics, payloads and a field ground station.",
};


/**
 * Which plan-view glyph a platform gets. Kept beside the catalogue because it is
 * presentation, not data: the CMS holds specifications, and these three glyphs
 * are how the drawing set renders them in a list.
 */
function airframeGlyph(slug: string): "rotor" | "vtol" | "module" {
  if (slug.includes("v15")) return "vtol";
  if (slug.includes("s1-multispectral") || slug.includes("gcs") || slug.includes("core"))
    return "module";
  return "rotor";
}

/** Plain-language description used as the drawing's accessible name. */
function airframeDescription(slug: string): string {
  if (slug.includes("v15s")) return "fixed-wing VTOL plan view with four lift rotors and a pusher propeller";
  if (slug.includes("v15")) return "fixed-wing VTOL plan view with four lift rotors and a pusher propeller";
  if (slug.includes("h30")) return "six-rotor plan view with a belly cargo bay";
  if (slug.includes("s1-multispectral")) return "five-lens multispectral sensor pod";
  if (slug.includes("gcs")) return "sealed field console with display and control panel";
  if (slug.includes("core")) return "component kit housing";
  return "four-rotor plan view with a central payload bay";
}

function airframeRotors(slug: string): number {
  if (slug.includes("h30")) return 6;
  return 4;
}

export default async function TracePlatformsPage() {
  const [platforms, categories] = await Promise.all([getPlatforms(), getCatalogCategories()]);

  return (
    <>
      <TracePageHeader
        sheet="T-01"
        eyebrow="Catalogue"
        breadcrumb={[{ label: "Trace", href: "/trace" }, { label: "Platforms" }]}
        title={
          <>
            Nine airframes.
            <br />
            Nine schedules.
          </>
        }
        lead="Every platform is listed with the specification it is sold against, the procurement routes it supports and its starting price. Nothing here is provisional except where it is marked so."
        facts={[
          { label: "Platforms", value: `${platforms.length}` },
          { label: "Categories", value: `${categories.length}` },
          { label: "Supply", value: "CBU · SKD · CKD" },
          { label: "Lead time", value: "4–14 weeks" },
        ]}
      />

      <section className="py-10 lg:py-14">
        <div className="shell">
          {/* Category register */}
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-2 border-b border-border pb-4">
              <span className="font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                Register
              </span>
              {categories.map((category) => (
                <span
                  key={category.id}
                  className="border border-border bg-surface px-2 py-1 font-mono text-[8px] tracking-[0.1em] text-muted uppercase"
                >
                  {category.label}
                </span>
              ))}
              <span className="ml-auto font-mono text-[8.5px] tracking-[0.14em] text-cobalt-ink uppercase">
                {platforms.length} sheets
              </span>
            </div>
          </Reveal>

          <div className="mt-5 grid gap-px border border-border bg-border md:grid-cols-2 xl:grid-cols-3">
            {platforms.map((platform, i) => (
              <Reveal key={platform.slug} delay={(i % 3) * 45}>
                <Link
                  href={`/trace/platforms/${platform.slug}`}
                  className="group flex h-full flex-col bg-surface transition-colors hover:bg-stone/50"
                >
                  {/* Elevation, not photography: this is the drawing set, and the
                      silhouette is what separates a hexacopter from a VTOL at a glance. */}
                  <div className="border-b border-border bg-stone/40 px-4 pt-3">
                    <AirframeThumb
                      kind={airframeGlyph(platform.slug)}
                      rotors={airframeRotors(platform.slug)}
                      label={`${platform.name} — ${airframeDescription(platform.slug)}`}
                      aria-hidden
                    />
                  </div>

                  <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-3">
                    <div>
                      <p className="font-mono text-[7.5px] tracking-[0.14em] text-muted uppercase">
                        {platform.category}
                      </p>
                      <h2 className="mt-1 font-display text-[14px] leading-[1.2] font-medium tracking-[0.01em] text-ink">
                        {platform.name}
                      </h2>
                      <p className="mt-0.5 font-mono text-[8px] tracking-[0.12em] text-cobalt-ink">
                        {platform.sku}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="mt-1 size-3.5 shrink-0 text-muted transition-colors group-hover:text-cobalt-ink"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                  </div>

                  <dl className="flex-1 divide-y divide-border/70">
                    {[
                      ["Flight time", platform.keySpecs.maxFlightTime],
                      ["Payload", platform.keySpecs.maxPayload],
                      ["Range", platform.keySpecs.controlRange],
                      ["Wind", platform.keySpecs.windResistance],
                      ["Weather", platform.keySpecs.weatherRating],
                    ].map(([k, v]) => (
                      <div key={k} className="flex gap-2 px-4 py-[6px]">
                        <dt className="w-[32%] shrink-0 font-mono text-[7.5px] tracking-[0.08em] text-muted uppercase">
                          {k}
                        </dt>
                        <dd className="font-mono text-[9px] leading-[1.4] text-ink">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="flex items-center justify-between border-t border-border px-4 py-2.5">
                    <span className="font-mono text-[9.5px] text-ink">{platform.startingFrom}</span>
                    <span className="font-mono text-[7.5px] tracking-[0.1em] text-muted uppercase">
                      {platform.badge ?? "Available"}
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Reading note */}
          <Reveal delay={100}>
            <div className="mt-6 grid gap-px border border-border bg-border sm:grid-cols-3">
              {[
                {
                  t: "How to read a schedule",
                  b: "Flight time is quoted at the stated payload, not empty. Range is line-of-sight unless a relay is specified.",
                },
                {
                  t: "What is not listed",
                  b: "Any figure we cannot measure in the Gazipur test corridor is omitted rather than estimated.",
                },
                {
                  t: "Custom configurations",
                  b: "Every schedule can be varied; the contact desk returns a revised sheet within one working day.",
                },
              ].map((note) => (
                <div key={note.t} className="bg-surface px-4 py-3.5">
                  <p className="font-display text-[11px] font-medium tracking-[0.01em] text-ink">
                    {note.t}
                  </p>
                  <p className="mt-1 text-[10.5px] leading-[1.55] text-muted">{note.b}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
