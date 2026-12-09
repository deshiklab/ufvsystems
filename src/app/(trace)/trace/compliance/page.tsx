import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import { complianceAuthorities, complianceControls } from "@/data/partnersRoadmap";
import { Reveal } from "@/components/atlas/motion/Motion";
import { TracePageHeader, TraceSectionHead } from "@/components/trace/ui/TracePageHeader";
import { StepSchematic } from "@/components/trace/viz/Schematics";

export const metadata: Metadata = {
  title: "Compliance",
  description:
    "CAAB, BTRC, MoD, NSDA, BEPZA and BIDA obligations with current status, the internal controls behind each one, and the clearance sequence a configuration must pass.",
};

const STATUS_TONE: Record<string, string> = {
  Licensed: "border-emerald/40 bg-emerald-wash text-emerald",
  Registered: "border-cobalt/40 bg-cobalt-wash text-cobalt-ink",
  Aligned: "border-border-strong bg-surface text-muted",
  "In Application": "border-amber/40 bg-amber-wash text-amber",
};

const CLEARANCE = [
  {
    title: "Configuration freeze",
    body: "Payload class, RF bands and autonomy level determine which approvals apply. The build is locked first.",
  },
  {
    title: "Type file & registration",
    body: "Airframe documentation, acceptance test report and the UAS registration file go to CAAB.",
  },
  {
    title: "Spectrum authorisation",
    body: "Any band above licence-exempt requires a BTRC application with the transmitter schedule attached.",
  },
  {
    title: "Controlled-item clearance",
    body: "Surveillance-capable payloads require an MoD end-user certificate before shipment leaves the facility.",
  },
  {
    title: "Operational permission",
    body: "Per-operation CAAB permission for BVLOS work, plus a site-specific risk assessment.",
  },
];

export default function TraceCompliancePage() {
  const licensed = complianceAuthorities.filter((a) =>
    ["Licensed", "Registered"].includes(a.status),
  ).length;

  return (
    <>
      <TracePageHeader
        sheet="T-05"
        eyebrow="Compliance"
        breadcrumb={[{ label: "Trace", href: "/trace" }, { label: "Compliance" }]}
        title={
          <>
            Six authorities.
            <br />
            One clearance sequence.
          </>
        }
        lead="Bangladesh does not have a single drone regulator; it has six authorities with overlapping jurisdiction. This sheet states each one's scope, our current status, and the controls we operate to hold it."
        facts={[
          { label: "Authorities", value: `${complianceAuthorities.length}` },
          { label: "Licensed / registered", value: `${licensed}` },
          { label: "Internal controls", value: `${complianceControls.length}` },
          { label: "Review cadence", value: "Quarterly" },
        ]}
      >
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href="/trace/contact"
            className="inline-flex h-10 items-center gap-2 bg-ink px-4 font-mono text-[9.5px] tracking-[0.14em] text-white uppercase transition-colors hover:bg-ink/85"
          >
            Request the compliance pack
            <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
          </Link>
          <span className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
            Last reviewed · Q4 2025
          </span>
        </div>
      </TracePageHeader>

      {/* Authority register */}
      <section className="border-b border-border py-10 lg:py-14">
        <div className="shell">
          <TraceSectionHead
            eyebrow="Jurisdiction"
            title="Authority register."
            lead="Every authority that has a say over build, export or flight, with its scope and our current status against it."
          />

          <Reveal>
            <div className="mt-6 overflow-x-auto border border-border bg-surface">
              <table className="w-full min-w-[880px] border-collapse text-left">
                <caption className="sr-only">
                  Register of regulatory authorities with scope, status and obligations
                </caption>
                <thead>
                  <tr className="border-b border-border-strong">
                    {["Code", "Authority", "Governs", "Status", "Obligations"].map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="px-3 py-2.5 font-mono text-[7.5px] font-normal tracking-[0.14em] text-muted uppercase"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {complianceAuthorities.map((authority) => (
                    <tr key={authority.id} className="border-b border-border/70 align-top">
                      <td className="px-3 py-3 font-mono text-[9px] tracking-[0.1em] text-cobalt-ink">
                        {authority.code}
                      </td>
                      <td className="px-3 py-3">
                        <p className="font-display text-[11px] font-medium tracking-[0.01em] text-ink">
                          {authority.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[7.5px] leading-[1.4] text-muted">
                          {authority.fullName}
                        </p>
                      </td>
                      <td className="max-w-xs px-3 py-3 text-[10px] leading-[1.5] text-muted">
                        {authority.scope}
                      </td>
                      <td className="px-3 py-3">
                        <span
                          className={`inline-flex border px-1.5 py-0.5 font-mono text-[7px] tracking-[0.08em] uppercase ${
                            STATUS_TONE[authority.status] ?? "border-border text-muted"
                          }`}
                        >
                          {authority.status}
                        </span>
                      </td>
                      <td className="px-3 py-3">
                        <ul className="space-y-0.5">
                          {authority.obligations.slice(0, 3).map((obligation) => (
                            <li
                              key={obligation}
                              className="flex items-start gap-1.5 text-[9.5px] leading-[1.45] text-muted"
                            >
                              <span
                                className="mt-[5px] size-1 shrink-0 bg-cobalt"
                                aria-hidden="true"
                              />
                              {obligation}
                            </li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <p className="mt-2.5 font-mono text-[8px] leading-[1.6] text-muted">
              Status is as recorded at the last quarterly review. Certificates, type files and
              end-user certificates are issued under NDA on request.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Clearance sequence — drawn as a flow */}
      <section className="border-b border-border bg-surface py-10 lg:py-14">
        <div className="shell grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <TraceSectionHead
              eyebrow="Sequence"
              title="Five gates before first flight."
              lead="Clearance runs inward: the airframe cannot be registered before the type file is accepted, and cannot be exported before the end-user certificate is issued."
            />
            <div className="mt-6">
              <StepSchematic steps={CLEARANCE} />
            </div>
          </div>

          {/* Visual sequence strip */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="border border-border bg-paper p-4">
                <p className="font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                  Fig. 1 · Clearance chain
                </p>
                <ol className="mt-4 flex flex-col items-stretch gap-1.5 sm:flex-row sm:items-center">
                  {complianceAuthorities.slice(0, 5).map((authority, i) => (
                    <li key={authority.id} className="flex items-center gap-1.5 sm:flex-1">
                      <div className="flex-1 border border-border-strong bg-surface px-2 py-2.5 text-center">
                        <p className="font-mono text-[9px] tracking-[0.1em] text-ink">
                          {authority.code}
                        </p>
                        <p className="mt-0.5 font-mono text-[6.5px] tracking-[0.08em] text-muted uppercase">
                          {authority.status}
                        </p>
                      </div>
                      {i < 4 && (
                        <>
                          <ArrowRight
                            className="hidden size-3 shrink-0 text-muted sm:block"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <ArrowDown
                            className="mx-auto size-3 shrink-0 text-muted sm:hidden"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                        </>
                      )}
                    </li>
                  ))}
                </ol>
                <div className="mt-4 grid gap-px border border-border bg-border sm:grid-cols-3">
                  {[
                    ["Filing lead time", "2–6 weeks"],
                    ["Renewal", "Annual"],
                    ["Evidence held", "Digital + signed"],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-surface px-3 py-2">
                      <p className="font-mono text-[7px] tracking-[0.1em] text-muted uppercase">
                        {k}
                      </p>
                      <p className="mt-0.5 font-mono text-[9.5px] text-ink">{v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-3 border border-border bg-paper p-4">
                <p className="font-mono text-[8px] tracking-[0.18em] text-muted uppercase">
                  Fig. 2 · Status coverage
                </p>
                <div className="mt-3 space-y-2">
                  {["Licensed", "Registered", "Aligned", "In Application"].map((status) => {
                    const count = complianceAuthorities.filter((a) => a.status === status).length;
                    return (
                      <div key={status} className="flex items-center gap-3">
                        <span className="w-28 shrink-0 font-mono text-[8px] tracking-[0.1em] text-muted uppercase">
                          {status}
                        </span>
                        <div className="h-[5px] flex-1 bg-stone">
                          <div
                            className="h-full bg-cobalt"
                            style={{
                              width: `${(count / complianceAuthorities.length) * 100}%`,
                            }}
                          />
                        </div>
                        <span className="w-4 shrink-0 text-right font-mono text-[9px] text-ink">
                          {count}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Controls */}
      <section className="border-b border-border py-10 lg:py-14">
        <div className="shell">
          <TraceSectionHead
            eyebrow="Internal controls"
            title="What we operate to keep the licences."
            lead="Each control carries a reference code and an accountable owner, and is audited on the quarterly cycle."
          />

          <Reveal>
            <div className="mt-6 overflow-x-auto border border-border bg-surface">
              <table className="w-full min-w-[700px] border-collapse text-left">
                <caption className="sr-only">Internal compliance controls with owner</caption>
                <thead>
                  <tr className="border-b border-border-strong">
                    {["Ref", "Control", "Owner"].map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="px-3 py-2.5 font-mono text-[7.5px] font-normal tracking-[0.14em] text-muted uppercase"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {complianceControls.map((control) => (
                    <tr key={control.id} className="border-b border-border/70 align-top">
                      <td className="px-3 py-2.5 font-mono text-[8.5px] whitespace-nowrap text-cobalt-ink">
                        {control.refCode}
                      </td>
                      <td className="px-3 py-2.5">
                        <p className="font-display text-[10.5px] font-medium tracking-[0.01em] text-ink">
                          {control.title}
                        </p>
                        <p className="mt-0.5 max-w-2xl text-[10px] leading-[1.5] text-muted">
                          {control.description}
                        </p>
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[8px] whitespace-nowrap text-muted">
                        {control.owner}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing */}
      <section className="py-10 lg:py-14">
        <div className="shell">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-5 border border-border bg-surface px-5 py-5">
              <div className="max-w-xl">
                <p className="font-mono text-[8px] tracking-[0.18em] text-cobalt-ink uppercase">
                  Procurement diligence
                </p>
                <h2 className="mt-1.5 font-display text-[clamp(1.2rem,1.05rem+0.9vw,1.7rem)] font-semibold tracking-[-0.015em] text-ink">
                  Need the certificates, not the summary?
                </h2>
                <p className="mt-1.5 text-[11px] leading-[1.6] text-muted">
                  Licences, type files, end-user certificates and the control register are available
                  under NDA to institutional buyers.
                </p>
              </div>
              <Link
                href="/trace/contact"
                className="inline-flex h-10 items-center gap-2 bg-ink px-4 font-mono text-[9.5px] tracking-[0.14em] text-white uppercase transition-colors hover:bg-ink/85"
              >
                Request documents
                <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
