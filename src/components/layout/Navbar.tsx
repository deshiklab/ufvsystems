import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { NavDropdown } from "@/components/layout/NavDropdown";
import { getSiteConfig } from "@/lib/cmsClient";

/**
 * Sticky header: regulatory utility bar, primary navigation with mega-menu
 * panels, and the two conversion actions (Partner, Request Proposal).
 * Server component — only the dropdown and mobile drawer are client.
 */
export async function Navbar() {
  const config = await getSiteConfig();

  return (
    <header className="sticky top-0 z-50">
      {/* Utility / regulatory bar */}
      <div className="hidden border-b border-white/10 bg-ink text-white md:block">
        <div className="shell flex h-8 items-center justify-between gap-6">
          <p className="flex items-center gap-2 text-[11.5px] text-white/70">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald" />
            {config.ticker}
          </p>
          <div className="flex items-center gap-4">
            <p className="font-mono text-[10px] tracking-[0.09em] text-white/70 uppercase">
              {config.regulatoryLine}
            </p>
            <span aria-hidden="true" className="h-3 w-px bg-white/20" />
            <a
              href={`tel:${config.contact.phonePrimary.replace(/\s/g, "")}`}
              className="flex items-center gap-1.5 text-[11.5px] font-medium text-white/80 transition-colors hover:text-white"
            >
              <Phone className="size-3" strokeWidth={2} aria-hidden="true" />
              {config.contact.phonePrimary}
            </a>
          </div>
        </div>
      </div>

      {/* Primary navigation */}
      <div className="border-b border-border bg-paper/92 backdrop-blur-md supports-[backdrop-filter]:bg-paper/80">
        <div className="shell flex h-16 items-center justify-between gap-4 lg:h-[70px]">
          <Logo priority />

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {config.primaryNav.map((group) =>
              group.links?.length ? (
                <NavDropdown key={group.label} group={group} />
              ) : (
                <Link
                  key={group.label}
                  href={group.href ?? "#"}
                  className="rounded px-3 py-2 text-[13.5px] font-medium text-muted transition-colors hover:text-ink"
                >
                  {group.label}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/baykar"
              title="Switch to the cinematic version"
              className="rounded px-2 py-1 text-[10.5px] font-medium tracking-[0.14em] text-muted/70 uppercase transition-colors hover:text-ink"
            >
              Cinematic
            </Link>
            <Link
              href="/atlas"
              title="Switch to the Atlas version: drone customiser and diagrams"
              className="rounded px-2 py-1 text-[10.5px] font-medium tracking-[0.14em] text-muted/70 uppercase transition-colors hover:text-ink"
            >
              Atlas
            </Link>
            <Link
              href="/trace"
              title="Switch to the Trace version: daylight drawing set"
              className="mr-1 rounded px-2 py-1 text-[10.5px] font-medium tracking-[0.14em] text-muted/70 uppercase transition-colors hover:text-ink"
            >
              Trace
            </Link>
            <ButtonLink href="/partners" variant="quiet" size="sm" className="px-3">
              Partner
            </ButtonLink>
            <ButtonLink
              href="/contact"
              variant="secondary"
              size="sm"
              icon={<ArrowUpRight className="size-3.5" strokeWidth={2.2} />}
            >
              Request proposal
            </ButtonLink>
          </div>

          <MobileMenu primaryNav={config.primaryNav} phone={config.contact.phonePrimary} />
        </div>
      </div>
    </header>
  );
}
