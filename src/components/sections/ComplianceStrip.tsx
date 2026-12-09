import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { getComplianceAuthorities } from "@/lib/cmsClient";
import type { ComplianceAuthority } from "@/types/cms";

/** Status colours are tuned for the dark band: all pass AA on #0F172A. */
const statusTone: Record<ComplianceAuthority["status"], string> = {
  Licensed: "text-emerald-300",
  Aligned: "text-emerald-300",
  Registered: "text-sky-300",
  "In Application": "text-amber-300",
};

/**
 * Regulatory band. Rendered as a dark institutional block so it reads as a
 * governance statement rather than a feature grid — the Baykar/Kratos register.
 */
export async function ComplianceStrip() {
  const authorities = await getComplianceAuthorities();

  return (
    <section className="relative overflow-hidden border-b border-ink bg-ink py-14 text-white lg:py-18">
      <div aria-hidden="true" className="absolute inset-0 blueprint opacity-[0.35]" />
      <div className="shell relative">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <div>
            <p className="eyebrow flex items-center gap-2 text-white/70">
              <ShieldCheck className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
              Regulatory posture
            </p>
            <h2 className="mt-3 font-display text-[1.55rem] leading-tight font-bold text-white sm:text-[1.85rem]">
              Every flight, import and export runs through a documented clearance chain.
            </h2>
            <p className="mt-3.5 max-w-md text-[13.5px] leading-relaxed text-white/60">
              Unmanned aviation in Bangladesh is governed by more than one authority. We map each
              obligation to an owner inside the company, keep the evidence on file, and surface it
              during procurement — because a clearance that cannot be produced is not a clearance.
            </p>
            <Link
              href="/compliance"
              className="mt-6 inline-flex h-10 items-center gap-1.5 rounded-md border border-white/25 px-4 text-[12.5px] font-semibold text-white transition-colors hover:bg-white/10"
            >
              Compliance hub
              <ArrowUpRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-px overflow-hidden rounded-lg border border-white/12 bg-white/12 sm:grid-cols-2">
            {authorities.map((authority) => (
              <div key={authority.id} className="bg-ink p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-[13px] font-medium tracking-[0.06em] text-white">
                    {authority.code}
                  </span>
                  <span
                    className={`font-mono text-[10px] font-medium tracking-[0.07em] uppercase ${statusTone[authority.status]}`}
                  >
                    {authority.status}
                  </span>
                </div>
                <p className="mt-1.5 text-[11.5px] leading-snug text-white/70">{authority.name}</p>
                <p className="mt-2 line-clamp-2 text-[11px] leading-relaxed text-white/60">
                  {authority.scope}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
