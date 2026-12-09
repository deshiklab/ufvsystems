import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { complianceAuthorities, complianceControls } from "@/data/partnersRoadmap";
import { Reveal } from "@/components/atlas/motion/Motion";
import { AtlasPageHeader, AtlasSectionHead } from "@/components/atlas/ui/AtlasPageHeader";
import { ClearanceRings, ProcessSpine, RadialMeter } from "@/components/atlas/viz/Diagrams";

export const metadata: Metadata = {
  title: "Compliance",
  description:
    "CAAB, BTRC, MoD, NSDA, BEPZA, BIDA and BASIS obligations, stated with current status, the specific controls behind each one, and the clearance path a configuration must clear.",
};

const STATUS_TONE: Record<string, string> = {
  Licensed: "border-emerald/40 bg-emerald-wash/50 text-emerald",
  Registered: "border-cobalt/40 bg-cobalt/10 text-cobalt-ink",
  Aligned: "border-cobalt/30 bg-cobalt/[0.06] text-cobalt-ink",
  "In Application": "border-amber/40 bg-amber-wash/50 text-amber",
};

const CLEARANCE_PATH = [
  {
    title: "Configuration freeze",
    description:
      "The build is locked. Payload class, RF bands and autonomy level determine which approvals apply.",
  },
  {
    title: "Type file & registration",
    description:
      "Airframe documentation, acceptance test report and the UAS registration file go to CAAB.",
  },
  {
    title: "Spectrum authorisation",
    description:
      "Any band above licence-exempt requires a BTRC application with the transmitter schedule attached.",
  },
  {
    title: "Controlled-item clearance",
    description:
      "Surveillance-capable payloads require an MoD end-user certificate before shipment leaves the facility.",
  },
  {
    title: "Operational permission",
    description:
      "Per-operation CAAB permission for BVLOS work, plus a site-specific risk assessment.",
  },
];

export default function AtlasCompliancePage() {
  const licensed = complianceAuthorities.filter((a) =>
    ["Licensed", "Registered"].includes(a.status),
  ).length;
  const total = complianceAuthorities.length;

  return (
    <>
      <AtlasPageHeader
        eyebrow="Compliance"
        breadcrumb={[{ label: "Atlas", href: "/atlas" }, { label: "Compliance" }]}
        title={
          <>
            The aircraft flies
            <br />
            <span className="text-cobalt-ink">only if the paperwork does.</span>
          </>
        }
        lead="Bangladesh does not have a single drone regulator; it has six authorities with overlapping jurisdiction, plus BASIS for software and data. This page states each one's scope, our current status, and the controls we operate to hold it."
        metrics={[
          { label: "Authorities", value: `${total}` },
          { label: "Licensed / registered", value: `${licensed}` },
          { label: "Internal controls", value: `${complianceControls.length}` },
          { label: "Review cadence", value: "Quarterly" },
        ]}
      >
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="/atlas/contact"
            className="inline-flex h-11 items-center gap-2 bg-cobalt px-5 text-[10.5px] font-semibold tracking-[0.16em] text-[#06080c] uppercase transition-opacity hover:opacity-90"
          >
            <ShieldCheck className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            Request the compliance pack
          </Link>
          <span className="font-mono text-[8.5px] tracking-[0.16em] text-muted uppercase">
            Last reviewed · Q4 2025
          </span>
        </div>
      </AtlasPageHeader>

      {/* ---------------- Authority matrix ---------------- */}
      <section className="border-b border-border py-14 lg:py-18">
        <div className="shell">
          <AtlasSectionHead
            eyebrow="Jurisdiction"
            title="Six authorities, one clearance chain."
            lead="Clearance runs inward: the airframe cannot be registered before the type file is accepted, and cannot be exported before the end-user certificate is issued."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Reveal>
                <div className="border border-border bg-surface p-5">
                  <p className="font-mono text-[8.5px] tracking-[0.2em] text-muted uppercase">
                    Clearance chain
                  </p>
                  <div className="mx-auto mt-4 max-w-[260px]">
                    <ClearanceRings
                      authorities={complianceAuthorities.slice(0, 4).map((a) => ({
                        code: a.code,
                        status: a.status,
                      }))}
                    />
                  </div>
                  <ul className="mt-4 grid grid-cols-2 gap-2 border-t border-border pt-3">
                    {complianceAuthorities.slice(0, 4).map((a) => (
                      <li key={a.code} className="flex items-center gap-1.5">
                        <span
                          className={`size-1.5 shrink-0 ${
                            a.status === "Licensed"
                              ? "bg-emerald"
                              : a.status === "In Application"
                                ? "bg-amber"
                                : "bg-cobalt"
                          }`}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[8.5px] text-muted">{a.code}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <div className="mt-4 border border-border bg-surface p-5">
                  <p className="font-mono text-[8.5px] tracking-[0.2em] text-muted uppercase">
                    Status coverage
                  </p>
                  <div className="mt-3 flex items-center gap-5">
                    <RadialMeter
                      value={Math.round((licensed / total) * 100)}
                      label="Licensed or registered"
                      caption={`${licensed} of ${total} authorities`}
                    />
                    <div className="flex-1 space-y-2">
                      {["Licensed", "Registered", "Aligned", "In Application"].map((status) => {
                        const count = complianceAuthorities.filter(
                          (a) => a.status === status,
                        ).length;
                        return (
                          <div key={status} className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[8px] tracking-[0.1em] text-muted uppercase">
                              {status}
                            </span>
                            <span className="font-mono text-[9.5px] text-ink">{count}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
                {complianceAuthorities.map((authority, i) => (
                  <Reveal key={authority.id} delay={i * 45}>
                    <article className="flex h-full flex-col bg-paper p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-mono text-[10px] tracking-[0.18em] text-cobalt-ink uppercase">
                            {authority.code}
                          </p>
                          <h3 className="mt-1 font-display text-[12px] leading-[1.3] font-medium text-ink">
                            {authority.name}
                          </h3>
                        </div>
                        <span
                          className={`shrink-0 border px-1.5 py-0.5 font-mono text-[7px] tracking-[0.1em] uppercase ${
                            STATUS_TONE[authority.status] ?? "border-border text-muted"
                          }`}
                        >
                          {authority.status}
                        </span>
                      </div>

                      <p className="mt-2.5 text-[11px] leading-[1.55] text-muted">
                        {authority.scope}
                      </p>

                      <ul className="mt-3 flex-1 space-y-1 border-t border-border pt-2.5">
                        {authority.obligations.slice(0, 3).map((obligation) => (
                          <li
                            key={obligation}
                            className="flex items-start gap-1.5 text-[10px] leading-[1.5] text-muted"
                          >
                            <span
                              className="mt-1.5 size-1 shrink-0 bg-cobalt/60"
                              aria-hidden="true"
                            />
                            {obligation}
                          </li>
                        ))}
                      </ul>

                      <p className="mt-2.5 font-mono text-[8px] leading-[1.5] text-muted/80">
                        {authority.statusDetail}
                      </p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Clearance path ---------------- */}
      <section className="border-b border-border bg-surface/40 py-14 lg:py-18">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <AtlasSectionHead
              eyebrow="Clearance path"
              title="Five gates before first flight."
              lead="The customiser prices the steps a configuration actually triggers, so clearance is in the budget rather than discovered at shipment."
            />
            <div className="mt-8">
              <ProcessSpine steps={CLEARANCE_PATH} />
            </div>
          </div>

          <div className="lg:col-span-7">
            <AtlasSectionHead
              eyebrow="Internal controls"
              title="What we operate to keep the licences."
              lead="Each control has a reference code and an accountable owner, and is audited on the quarterly cycle."
            />
            <div className="mt-7 grid gap-px border border-border bg-border sm:grid-cols-2">
              {complianceControls.map((control, i) => (
                <Reveal key={control.id} delay={i * 40}>
                  <div className="h-full bg-paper p-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[8px] tracking-[0.16em] text-cobalt-ink">
                        {control.refCode}
                      </span>
                      <span className="font-mono text-[7.5px] tracking-[0.1em] text-muted uppercase">
                        {control.owner}
                      </span>
                    </div>
                    <p className="mt-2 font-display text-[11.5px] font-medium text-ink">
                      {control.title}
                    </p>
                    <p className="mt-1 text-[10.5px] leading-[1.55] text-muted">
                      {control.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="py-14 lg:py-18">
        <div className="shell">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-6 border border-border bg-surface p-7">
              <div className="max-w-xl">
                <p className="font-mono text-[8.5px] tracking-[0.2em] text-cobalt-ink uppercase">
                  Procurement diligence
                </p>
                <h2 className="mt-2 font-display text-[clamp(1.3rem,1.1rem+1vw,1.9rem)] font-semibold tracking-[-0.03em] text-white">
                  Need the certificates, not the summary?
                </h2>
                <p className="mt-2 text-[12px] leading-[1.65] text-muted">
                  Licences, type files, end-user certificates and the control register are
                  available under NDA to institutional buyers.
                </p>
              </div>
              <Link
                href="/atlas/contact"
                className="inline-flex h-11 items-center gap-2 bg-cobalt px-5 text-[10.5px] font-semibold tracking-[0.16em] text-[#06080c] uppercase transition-opacity hover:opacity-90"
              >
                Request documents
                <ArrowUpRight className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
