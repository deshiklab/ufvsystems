import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LogoMark } from "@/components/ui/Logo";
import { cinematicBackdrops } from "@/data/media";
import type { SiteConfig } from "@/types/cms";

/**
 * Closing plate.
 *
 * A cinematic footer is a single dark field: oversized wordmark on the left,
 * link columns separated by hairlines, then a legal baseline. No badges, no
 * social icons unless they earn their place.
 */
export function BaykarFooter({ config }: { config: SiteConfig }) {
  const columns = [
    {
      title: "Platforms",
      links: [
        { label: "All platforms", href: "/baykar/platforms" },
        { label: "Configure a build", href: "/baykar/configure" },
        { label: "Agricultural UAVs", href: "/baykar/platforms" },
        { label: "VTOL & Fixed-Wing", href: "/baykar/platforms" },
        { label: "Payloads & GCS", href: "/baykar/platforms" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Capabilities", href: "/baykar/capabilities" },
        { label: "Academy & MRO", href: "/baykar/academy" },
        { label: "Partnerships", href: "/baykar/partners" },
        { label: "Compliance", href: "/baykar/compliance" },
        { label: "About", href: "/baykar/about" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "Start an inquiry", href: "/baykar/contact" },
        { label: config.contact.salesEmail, href: `mailto:${config.contact.salesEmail}` },
        { label: config.contact.phonePrimary, href: `tel:${config.contact.phonePrimary.replace(/\s/g, "")}` },
      ],
    },
  ];

  return (
    <footer className="relative isolate overflow-hidden border-t border-border bg-paper">
      {/* Night apron behind the closing plate. Heavily scrimmed: the footer is
          small type in four columns, and the photograph is only there to stop
          the page ending on a flat black rectangle. */}
      <Image
        src={cinematicBackdrops.footer.url}
        alt=""
        fill
        sizes="100vw"
        className="absolute inset-0 -z-20 object-cover object-center"
      />
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgb(10 11 13 / 0.82) 0%, rgb(10 11 13 / 0.66) 45%, rgb(10 11 13 / 0.92) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="shell py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/baykar" className="group inline-flex items-center gap-3">
              <span className="grid size-9 place-items-center border border-white/25">
                <LogoMark tone="inverse" className="size-6 rounded-none bg-transparent text-white" />
              </span>
              <span className="font-display text-[17px] font-600 tracking-[0.22em] text-white uppercase">
                UFV Systems
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-[14px] leading-[1.7] text-muted">
              {config.positioningStatement}
            </p>
            <p className="micro mt-6 text-[10px]">
              {config.headquarters}
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title} className="lg:col-span-2 lg:col-start-auto">
              <p className="micro border-t border-border pt-4 text-[10px]">{column.title}</p>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[13px] text-muted transition-colors hover:text-ink"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-1">
            <p className="micro border-t border-border pt-4 text-[10px]">Version</p>
            <Link
              href="/"
              className="mt-4 inline-flex items-center gap-1.5 font-display text-[11px] tracking-[0.12em] text-muted uppercase transition-colors hover:text-ink"
            >
              Editorial
              <ArrowUpRight className="size-3" strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-[10px] tracking-[0.2em] text-muted uppercase">
            © {new Date().getFullYear()} {config.legalName} · All rights reserved
          </p>
          <p className="font-display text-[10px] tracking-[0.2em] text-muted uppercase">
            {config.regulatoryLine}
          </p>
        </div>
      </div>
    </footer>
  );
}
