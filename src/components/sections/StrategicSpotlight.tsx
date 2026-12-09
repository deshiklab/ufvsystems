import Image from "next/image";
import { airframeMedia } from "@/data/media";
import Link from "next/link";
import { ArrowRight, Factory, Globe2, Landmark, Users } from "lucide-react";
import { StatusBadge } from "@/components/ui/StatusBadge";

const pillars = [
  {
    icon: Factory,
    label: "Heavy-industry infrastructure",
    value: "BMTF alignment",
    detail:
      "Machining capacity, tooling support and shared facility access with Bangladesh Machine Tools Factory Limited.",
  },
  {
    icon: Globe2,
    label: "Export framework",
    value: "BEPZA / Hi-Tech Park",
    detail:
      "Duty-advantaged component import, bonded warehousing and streamlined export documentation.",
  },
  {
    icon: Landmark,
    label: "Investment facilitation",
    value: "BIDA registered",
    detail:
      "Formal JV approval pathway for foreign equity, with work-permit support for technical staff.",
  },
  {
    icon: Users,
    label: "Talent pipeline",
    value: "17 partner institutions",
    detail:
      "Installed laboratories and an apprenticeship intake feeding assembly, MRO and software teams.",
  },
];

/**
 * Institutional band: strategic industrial synergy + the export case. This is
 * the page's dark contrast block, carrying the JV / investor call to action.
 */
export function StrategicSpotlight() {
  return (
    <section id="industrial" className="relative overflow-hidden bg-ink py-16 text-white lg:py-24">
      <div aria-hidden="true" className="absolute inset-0 blueprint opacity-[0.3]" />

      <div className="shell relative grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <p className="eyebrow flex items-center gap-2.5 text-white/80">
            <span aria-hidden="true" className="h-px w-6 bg-cobalt/60" />
            Industrial scale & strategic synergy
          </p>
          <h2 className="mt-4 font-display text-display-lg font-bold text-white">
            Cost-competitive assembly, with the industrial base to justify the claim.
          </h2>
          <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-white/65">
            UFV Systems sits inside a national industrial ecosystem rather than beside it. Through
            strategic alignment with premier manufacturing infrastructure — including joint-venture
            synergy with Bangladesh Machine Tools Factory Limited and EPZ/Hi-Tech Park operations —
            we offer global partners rigorous quality assurance, duty-advantaged regional export and
            a workforce that already builds aircraft.
          </p>

          <div className="mt-7 grid gap-px overflow-hidden rounded-lg border border-white/12 bg-white/12 sm:grid-cols-2">
            {pillars.map((pillar) => (
              <div key={pillar.label} className="bg-ink p-4">
                <pillar.icon className="size-4 text-cobalt" strokeWidth={1.8} aria-hidden="true" />
                <p className="mt-2.5 font-mono text-[12px] font-medium text-white">{pillar.value}</p>
                <p className="mt-1 text-[11px] leading-snug text-white/65">{pillar.label}</p>
                <p className="mt-2 text-[11px] leading-relaxed text-white/60">{pillar.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-2.5">
            <Link
              href="/partners"
              className="inline-flex h-11 items-center gap-1.5 rounded-md bg-white px-5 text-[13px] font-semibold text-ink transition-colors hover:bg-stone"
            >
              Partnership & JV tracks
              <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            </Link>
            <Link
              href="/contact?intent=jv_investor"
              className="inline-flex h-11 items-center rounded-md border border-white/25 px-5 text-[13px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Request the JV dossier
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <figure className="relative h-full">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-lg border border-white/12">
              <Image
                src={airframeMedia.core.url}
                alt="Carbon-fibre airframe plates, brushless motors, flight controller, battery, harness, propeller and fastener set laid out for assembly"
                width={airframeMedia.core.width}
                height={airframeMedia.core.height}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="size-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <StatusBadge tone="emerald" size="sm" dot mono className="border-emerald/40 bg-emerald/25 text-white">
                  Phase II · in progress
                </StatusBadge>
                <p className="mt-3 max-w-sm font-display text-[15px] leading-snug font-semibold text-white">
                  Composite moulding and export production line under commissioning at Gazipur.
                </p>
                <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/15 pt-3">
                  {[
                    { label: "Floor area", value: "18,000 ft²" },
                    { label: "Target output", value: "240 / yr" },
                    { label: "Local value-add", value: "65%" },
                  ].map((metric) => (
                    <div key={metric.label}>
                      <span className="block text-[9.5px] text-white/60">{metric.label}</span>
                      <span className="mt-0.5 block font-mono text-[12px] font-medium text-white">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
