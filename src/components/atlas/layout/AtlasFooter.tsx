import Link from "next/link";
import { LogoMark } from "@/components/ui/Logo";
import type { SiteConfig } from "@/types/cms";

/** Closing block: version index, link matrix, and a machine-readable baseline. */
export function AtlasFooter({ config }: { config: SiteConfig }) {
  const columns = [
    {
      title: "Systems",
      links: [
        { label: "Platform catalogue", href: "/atlas/platforms" },
        { label: "Drone customiser", href: "/atlas/customizer" },
        { label: "Capabilities", href: "/atlas/capabilities" },
      ],
    },
    {
      title: "Programmes",
      links: [
        { label: "Academy & MRO", href: "/atlas/academy" },
        { label: "Partners", href: "/atlas/partners" },
        { label: "Compliance", href: "/atlas/compliance" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/atlas/about" },
        { label: "Contact", href: "/atlas/contact" },
        { label: config.contact.salesEmail, href: `mailto:${config.contact.salesEmail}` },
      ],
    },
    {
      title: "Versions",
      links: [
        { label: "Editorial", href: "/" },
        { label: "Cinematic", href: "/baykar" },
        { label: "Atlas (this)", href: "/atlas" },
      ],
    },
  ];

  return (
    <footer className="relative border-t border-border bg-paper">
      <div className="grid-field-fine pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

      <div className="shell relative py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5">
              <LogoMark tone="inverse" className="size-7 rounded-none" />
              <span className="font-display text-[13px] font-semibold tracking-[0.2em] text-white uppercase">
                UFV Systems
              </span>
            </div>
            <p className="mt-5 max-w-xs text-[12.5px] leading-[1.7] text-muted">
              {config.positioningStatement}
            </p>
            <dl className="mt-6 space-y-1.5 border-t border-border pt-4">
              <div className="flex justify-between gap-4">
                <dt className="font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">HQ</dt>
                <dd className="text-right font-mono text-[9.5px] text-ink">{config.headquarters}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">Founded</dt>
                <dd className="font-mono text-[9.5px] text-ink">{config.foundedYear}</dd>
              </div>
            </dl>
          </div>

          {columns.map((column) => (
            <div key={column.title} className="lg:col-span-2">
              <p className="border-b border-border pb-2 font-mono text-[8.5px] tracking-[0.2em] text-muted uppercase">
                {column.title}
              </p>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[12px] text-muted transition-colors hover:text-cobalt-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[8.5px] tracking-[0.18em] text-muted uppercase">
            © {new Date().getFullYear()} {config.legalName}
          </p>
          <p className="font-mono text-[8.5px] tracking-[0.18em] text-muted uppercase">
            {config.regulatoryLine}
          </p>
        </div>
      </div>
    </footer>
  );
}
