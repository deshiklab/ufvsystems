import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/baykar/ui/SectionHeader";
import { CtaLink } from "@/components/baykar/ui/Button";
import { cinematicBackdrops } from "@/data/media";
import type { ComplianceAuthority, RoadmapPhase } from "@/types/cms";

/** Regulatory strip — hairline cells, one authority each. */
export function ComplianceBand({ authorities }: { authorities: ComplianceAuthority[] }) {
  return (
    <section className="border-t border-border bg-paper py-14 lg:py-20">
      <div className="shell">
        <div className="flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="micro text-[10px]">Clearance chain</p>
            <h2 className="mt-2 font-display text-[clamp(1.4rem,1.15rem+1vw,1.9rem)] leading-[1.15] font-medium tracking-[-0.025em] text-ink">
              Every flight we sell sits inside a documented approval chain.
            </h2>
          </div>
          <Link
            href="/baykar/compliance"
            className="link-rule font-display text-[10px] tracking-[0.18em] text-muted uppercase hover:text-ink"
          >
            Compliance file
            <ArrowUpRight className="size-3" strokeWidth={2} aria-hidden="true" />
          </Link>
        </div>

        <dl className="mt-8 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {authorities.slice(0, 4).map((authority) => (
            <div key={authority.id} className="bg-paper pt-6 pr-5">
              <dt className="flex items-center gap-2">
                <ShieldCheck className="size-3.5 text-emerald" strokeWidth={2} aria-hidden="true" />
                <span className="font-display text-[12px] tracking-[0.14em] text-ink uppercase">
                  {authority.code}
                </span>
              </dt>
              <dd className="mt-3 text-[12.5px] leading-[1.6] text-muted line-clamp-3">
                {authority.scope}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Roadmap — a vertical rule with three dated phases. */
export function RoadmapBand({ phases }: { phases: RoadmapPhase[] }) {
  return (
    <section className="border-t border-border bg-surface py-16 lg:py-24">
      <div className="shell">
        <SectionHeader
          label="Industrial roadmap"
          title="Three phases from airframe assembly to sovereign production."
          description="Capital, tooling and certification move together. Each phase below states what gets built, what it unlocks and when it is scheduled to land."
        />

        <ol className="mt-12 border-t border-border">
          {phases.map((phase, i) => (
            <li
              key={phase.id}
              className="grid gap-5 border-b border-border py-8 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-2">
                <p className="font-display text-[11px] tracking-[0.2em] text-muted uppercase">
                  Phase {String(i + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 font-display text-[15px] font-medium text-ink">{phase.timeframe}</p>
              </div>
              <div className="lg:col-span-4">
                <h3 className="font-display text-[17px] leading-[1.25] font-medium tracking-[-0.015em] text-ink">
                  {phase.title}
                </h3>
              </div>
              <div className="lg:col-span-4">
                <p className="text-[13.5px] leading-[1.65] text-muted">{phase.description}</p>
              </div>
              <div className="lg:col-span-2">
                <p className="micro text-[9px]">Status</p>
                <p className="mt-1.5 inline-flex items-center gap-1.5 font-display text-[11px] tracking-[0.1em] text-emerald uppercase">
                  <span className="size-1.5 bg-emerald" aria-hidden="true" />
                  {phase.status}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Closing call to action: one field, one instruction, two exits. */
/**
 * A closing frame for the home page: the two-aircraft dusk shot, but cropped to
 * the aircraft rather than the sky above them, because a band this short only
 * sees the middle of the image.
 */
const HOME_CLOSING = { url: cinematicBackdrops.partners.url, alt: "" };

export function ClosingPlate({
  title,
  description,
  primary,
  secondary,
  image = HOME_CLOSING,
}: {
  title: string;
  description: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  /** Backdrop frame; each page closes on imagery of its own. */
  image?: { url: string; alt: string };
}) {
  return (
    <section className="relative isolate overflow-hidden border-t border-border bg-paper">
      {/* The last frame of the page: aircraft on the apron, the thing the copy
          is asking about, still legible under the scrim. */}
      <Image
        src={image.url}
        alt=""
        fill
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-[center_78%] brightness-[1.9] contrast-[1.1] saturate-[1.1]"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to right, rgb(10 11 13 / 0.92) 0%, rgb(10 11 13 / 0.74) 42%, rgb(10 11 13 / 0.52) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(90% 120% at 80% 120%, rgb(0 87 255 / 0.16) 0%, rgb(10 11 13 / 0) 60%)",
        }}
        aria-hidden="true"
      />
      <div className="shell relative py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="micro text-[10px]">Next step</p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(1.9rem,1.4rem+2.4vw,3.2rem)] leading-[1.02] font-medium tracking-[-0.04em] text-ink">
              {title}
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.7] text-muted">{description}</p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <div className="flex flex-wrap gap-4 lg:justify-end">
              <Link
                href={primary.href}
                className="inline-flex h-12 items-center gap-3 bg-white px-7 font-display text-[11px] font-medium tracking-[0.18em] text-[#0a0b0d] uppercase transition-colors hover:bg-[#d7dbe1]"
              >
                {primary.label}
                <span className="text-[15px] leading-none">→</span>
              </Link>
              <CtaLink href={secondary.href} tone="muted" className="h-12 self-center text-ink">
                {secondary.label}
              </CtaLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
