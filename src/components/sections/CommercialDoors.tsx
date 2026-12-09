import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";

/**
 * Three clearly separated ways to buy: an operations contract, a fleet lease,
 * or ownership. The comparison strip answers the question buyers actually
 * ask in the first meeting — "do we buy or subscribe?"
 */
const doors = [
  {
    id: "door-daas",
    kicker: "01 / Operations",
    name: "Drone-as-a-Service",
    pricing: "Per hectare · per km² · per asset",
    summary:
      "We bring the aircraft, crew, clearances and processing. You receive the deliverables and a single invoice line.",
    bestFor: "One-off surveys, seasonal spraying, first aerial program",
    bullets: [
      "Licensed pilot and observer included",
      "CAAB permission and insurance handled",
      "Processed data delivered in your formats",
      "No capital outlay or asset management",
    ],
    cta: { label: "Request an operations quote", href: "/contact?intent=daas_rental" },
    featured: false,
  },
  {
    id: "door-lease",
    kicker: "02 / Lease",
    name: "Fleet leasing",
    pricing: "Monthly or seasonal, per aircraft",
    summary:
      "Aircraft, payloads and ground stations on a subscription with maintenance and firmware updates bundled in.",
    bestFor: "Recurring programs without owning depreciating assets",
    bullets: [
      "Current-generation hardware, upgraded annually",
      "Scheduled maintenance and battery replacement included",
      "Swap pool for unserviceable aircraft",
      "Option to convert to purchase after 12 months",
    ],
    cta: { label: "Discuss a lease structure", href: "/contact?intent=daas_rental" },
    featured: true,
  },
  {
    id: "door-own",
    kicker: "03 / Ownership",
    name: "Purchase & AMC",
    pricing: "CBU · SKD · CKD",
    summary:
      "Buy the platform outright, with training and an annual maintenance contract to protect availability and resale value.",
    bestFor: "Institutional fleets and high-utilisation operators",
    bullets: [
      "Full asset ownership and residual value",
      "Operator handover and Academy seats included",
      "AMC tiers from Essential to Mission Critical",
      "Ten-year structural spare-part availability",
    ],
    cta: { label: "Request platform pricing", href: "/contact?intent=hardware_rfq" },
    featured: false,
  },
] as const;

const comparison = [
  { label: "Capital expenditure", daas: "None", lease: "None", own: "Full" },
  { label: "Time to first mission", daas: "10–14 days", lease: "2–3 weeks", own: "4–6 weeks" },
  { label: "Licensed crew included", daas: true, lease: false, own: false },
  { label: "Airspace permission handled", daas: true, lease: true, own: "Advisory" },
  { label: "Data processing included", daas: true, lease: "Optional", own: false },
  { label: "Asset on your balance sheet", daas: false, lease: false, own: true },
];

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className="mx-auto size-3.5 text-emerald" strokeWidth={2.6} aria-label="Included" />
    ) : (
      <Minus className="mx-auto size-3.5 text-muted/45" strokeWidth={2.4} aria-label="Not included" />
    );
  }
  return <span className="font-mono text-[11px] text-ink">{value}</span>;
}

export function CommercialDoors() {
  return (
    <section id="commercial" className="border-b border-border bg-surface py-16 lg:py-24">
      <div className="shell">
        <SectionHeader
          eyebrow="Commercial models"
          title="Three ways to get aircraft capability — pick the one that fits your cash flow"
          description="Most operators start with a service contract and move to ownership once utilisation justifies it. We quote all three against the same requirement so the comparison is honest."
        />

        <div className="mt-9 grid gap-4 lg:grid-cols-3">
          {doors.map((door) => (
            <article
              key={door.id}
              className={[
                "relative flex flex-col rounded-lg border p-6",
                door.featured
                  ? "border-ink bg-ink text-white"
                  : "border-border bg-paper text-ink",
              ].join(" ")}
            >
              {door.featured && (
                <span className="absolute -top-2.5 left-6 rounded bg-cobalt px-2 py-0.5 font-mono text-[9.5px] font-medium tracking-[0.08em] text-white uppercase">
                  Most requested
                </span>
              )}
              <span
                className={[
                  "spec",
                  door.featured ? "text-white/70" : "text-muted/90",
                ].join(" ")}
              >
                {door.kicker}
              </span>
              <h3
                className={[
                  "mt-2 font-display text-[19px] font-bold",
                  door.featured ? "text-white" : "text-ink",
                ].join(" ")}
              >
                {door.name}
              </h3>
              <p
                className={[
                  "mt-1 font-mono text-[11px] tracking-[0.02em]",
                  door.featured ? "text-white/85" : "text-cobalt-ink",
                ].join(" ")}
              >
                {door.pricing}
              </p>

              <p
                className={[
                  "mt-4 text-[13px] leading-relaxed",
                  door.featured ? "text-white/70" : "text-muted",
                ].join(" ")}
              >
                {door.summary}
              </p>

              <ul className="mt-5 space-y-2">
                {door.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2">
                    <Check
                      className={[
                        "mt-0.5 size-3.5 shrink-0",
                        door.featured ? "text-cobalt" : "text-emerald",
                      ].join(" ")}
                      strokeWidth={2.6}
                      aria-hidden="true"
                    />
                    <span
                      className={[
                        "text-[12.5px] leading-snug",
                        door.featured ? "text-white/80" : "text-ink/85",
                      ].join(" ")}
                    >
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>

              <div
                className={[
                  "mt-5 border-t pt-3 text-[11px] leading-relaxed",
                  door.featured ? "border-white/15 text-white/70" : "border-border text-muted/90",
                ].join(" ")}
              >
                <span className="font-semibold">Best for: </span>
                {door.bestFor}
              </div>

              <Link
                href={door.cta.href}
                className={[
                  "mt-5 inline-flex h-10 items-center justify-center gap-1.5 rounded-md text-[12.5px] font-semibold transition-colors",
                  door.featured
                    ? "bg-white text-ink hover:bg-stone"
                    : "border border-border-strong bg-surface text-ink hover:bg-stone",
                ].join(" ")}
              >
                {door.cta.label}
                <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        {/* Comparison strip */}
        <div className="mt-8 overflow-hidden rounded-lg border border-border">
          <div className="flex items-center justify-between gap-4 border-b border-border bg-stone/60 px-4 py-3">
            <p className="text-[12.5px] font-semibold text-ink">Side-by-side comparison</p>
            <StatusBadge tone="outline" size="sm" mono>
              Indicative, quoted per program
            </StatusBadge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[36rem] border-collapse text-left">
              <thead>
                <tr className="border-b border-border bg-surface">
                  <th scope="col" className="px-4 py-2.5 text-[11px] font-semibold text-muted">
                    Requirement
                  </th>
                  <th scope="col" className="px-3 py-2.5 text-center text-[11px] font-semibold text-ink">
                    DaaS
                  </th>
                  <th scope="col" className="px-3 py-2.5 text-center text-[11px] font-semibold text-ink">
                    Lease
                  </th>
                  <th scope="col" className="px-3 py-2.5 text-center text-[11px] font-semibold text-ink">
                    Own
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.label} className="border-b border-border last:border-0 hover:bg-stone/40">
                    <th scope="row" className="px-4 py-2.5 text-[12px] font-normal text-muted">
                      {row.label}
                    </th>
                    <td className="px-3 py-2.5 text-center">
                      <Cell value={row.daas} />
                    </td>
                    <td className="px-3 py-2.5 text-center">
                      <Cell value={row.lease} />
                    </td>
                    <td className="px-3 py-2.5 text-center">
                      <Cell value={row.own} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
