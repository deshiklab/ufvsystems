import Link from "next/link";
import { LogoMark } from "@/components/ui/Logo";
import type { SiteConfig } from "@/types/cms";

/**
 * Closing title block.
 *
 * Laid out like the corner panel of a technical drawing: sheet index, revision
 * strip, and the company metadata in ruled cells rather than a link wall.
 */
export function TraceFooter({ config }: { config: SiteConfig }) {
  const sheets = [
    { ref: "T-01", label: "Platform catalogue", href: "/trace/platforms" },
    { ref: "T-02", label: "Capabilities", href: "/trace/capabilities" },
    { ref: "T-03", label: "Academy & MRO", href: "/trace/academy" },
    { ref: "T-04", label: "Partners", href: "/trace/partners" },
    { ref: "T-05", label: "Compliance", href: "/trace/compliance" },
    { ref: "T-06", label: "About", href: "/trace/about" },
    { ref: "T-07", label: "Contact", href: "/trace/contact" },
  ];

  return (
    <footer className="border-t border-border bg-surface">
      <div className="shell">
        {/* Title block */}
        <div className="grid gap-px border-b border-border bg-border md:grid-cols-4">
          <div className="bg-surface px-4 py-3">
            <p className="font-mono text-[7.5px] tracking-[0.18em] text-muted uppercase">Project</p>
            <p className="mt-1 font-display text-[11.5px] tracking-[0.02em] text-ink">
              {config.legalName}
            </p>
          </div>
          <div className="bg-surface px-4 py-3">
            <p className="font-mono text-[7.5px] tracking-[0.18em] text-muted uppercase">Facility</p>
            <p className="mt-1 text-[11px] leading-[1.4] text-ink">{config.headquarters}</p>
          </div>
          <div className="bg-surface px-4 py-3">
            <p className="font-mono text-[7.5px] tracking-[0.18em] text-muted uppercase">Sheet</p>
            <p className="mt-1 font-mono text-[11px] text-ink">T-00 · General arrangement</p>
          </div>
          <div className="bg-surface px-4 py-3">
            <p className="font-mono text-[7.5px] tracking-[0.18em] text-muted uppercase">Revision</p>
            <p className="mt-1 font-mono text-[11px] text-ink">
              Rev C · {new Date().getFullYear()}
            </p>
          </div>
        </div>

        <div className="grid gap-10 py-11 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <LogoMark tone="ink" className="size-7 rounded-none" />
              <span className="font-display text-[12.5px] font-semibold tracking-[0.18em] text-ink uppercase">
                UFV Systems
              </span>
            </div>
            <p className="mt-4 max-w-sm text-[12px] leading-[1.7] text-muted">
              {config.positioningStatement}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5">
              <span className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
                {config.regulatoryLine}
              </span>
            </div>
          </div>

          <div className="lg:col-span-4">
            <p className="border-b border-border pb-2 font-mono text-[7.5px] tracking-[0.2em] text-muted uppercase">
              Sheet index
            </p>
            <ul className="mt-2.5 space-y-1.5">
              {sheets.map((sheet) => (
                <li key={sheet.ref} className="flex items-baseline gap-3">
                  <span className="font-mono text-[8px] text-cobalt-ink">{sheet.ref}</span>
                  <Link
                    href={sheet.href}
                    className="text-[11.5px] text-muted transition-colors hover:text-ink"
                  >
                    {sheet.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="border-b border-border pb-2 font-mono text-[7.5px] tracking-[0.2em] text-muted uppercase">
              Editions
            </p>
            <ul className="mt-2.5 space-y-1.5">
              {[
                { label: "Editorial", href: "/" },
                { label: "Cinematic", href: "/baykar" },
                { label: "Atlas", href: "/atlas" },
                { label: "Trace (this)", href: "/trace" },
              ].map((edition) => (
                <li key={edition.label}>
                  <Link
                    href={edition.href}
                    className="text-[11.5px] text-muted transition-colors hover:text-ink"
                  >
                    {edition.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-5 border-b border-border pb-2 font-mono text-[7.5px] tracking-[0.2em] text-muted uppercase">
              Documents
            </p>
            <p className="mt-2.5 text-[11px] leading-[1.6] text-muted">
              Drawing sets, type files and clearance certificates are issued under NDA on request.
            </p>
            <a
              href={`mailto:${config.contact.salesEmail}`}
              className="mt-1.5 inline-block border-b border-cobalt/40 pb-0.5 font-mono text-[9.5px] text-cobalt-ink transition-colors hover:border-cobalt"
            >
              {config.contact.salesEmail}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-1.5 border-t border-border py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[8px] tracking-[0.16em] text-muted uppercase">
            © {new Date().getFullYear()} {config.legalName}
          </p>
          <p className="font-mono text-[8px] tracking-[0.16em] text-muted uppercase">
            Drawn to national clearance · not for construction
          </p>
        </div>
      </div>
    </footer>
  );
}
