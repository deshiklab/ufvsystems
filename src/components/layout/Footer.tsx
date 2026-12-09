import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { getSiteConfig } from "@/lib/cmsClient";

export async function Footer() {
  const config = await getSiteConfig();
  const year = new Date().getFullYear();
  const hq = config.offices[0];

  return (
    <footer className="border-t border-border bg-surface">
      {/* Conversion strip */}
      <div className="border-b border-border">
        <div className="shell flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-display text-display-sm font-bold text-ink">
              Have a site, a fleet, or a program to discuss?
            </p>
            <p className="mt-1 text-[13.5px] text-muted">
              Engineering leads respond to technical inquiries within one business day.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/contact"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-ink px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-cobalt"
            >
              Request a proposal
              <ArrowUpRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            </Link>
            <Link
              href="/products"
              className="inline-flex h-11 items-center rounded-md border border-border-strong px-5 text-[13.5px] font-semibold text-ink transition-colors hover:bg-stone"
            >
              Browse platforms
            </Link>
          </div>
        </div>
      </div>

      {/* Link grid */}
      <div className="shell grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[1.35fr_repeat(4,1fr)] lg:gap-8">
        <div className="max-w-xs">
          <Logo />
          <p className="mt-4 text-[13px] leading-relaxed text-muted">
            {config.positioningStatement}
          </p>

          <address className="mt-5 space-y-2 text-[12.5px] text-muted not-italic">
            <span className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-3.5 shrink-0 text-muted/45" strokeWidth={2} aria-hidden="true" />
              <span>
                {hq?.addressLines.join(", ")}
                <br />
                {hq?.city}, {hq?.country}
              </span>
            </span>
            <a href={`mailto:${config.contact.generalEmail}`} className="flex items-center gap-2 hover:text-ink">
              <Mail className="size-3.5 shrink-0 text-muted/45" strokeWidth={2} aria-hidden="true" />
              {config.contact.generalEmail}
            </a>
            <a
              href={`tel:${config.contact.phonePrimary.replace(/\s/g, "")}`}
              className="flex items-center gap-2 hover:text-ink"
            >
              <Phone className="size-3.5 shrink-0 text-muted/45" strokeWidth={2} aria-hidden="true" />
              {config.contact.phonePrimary}
            </a>
          </address>
        </div>

        {config.footerNav.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h3 className="spec mb-4 text-ink">{column.title}</h3>
            <ul className="space-y-2.5">
              {column.links.map((link) => (
                <li key={`${column.title}-${link.href}-${link.label}`}>
                  <Link
                    href={link.href}
                    className="link-underline text-[12.5px] leading-snug text-muted transition-colors hover:text-ink"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      {/* Regulatory + legal */}
      <div className="border-t border-border">
        <div className="shell py-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="spec text-muted/90">Regulatory alignment</span>
              {["CAAB", "BTRC", "MoD", "NSDA", "BEPZA", "BIDA"].map((code) => (
                <span
                  key={code}
                  className="rounded border border-border bg-stone px-1.5 py-0.5 font-mono text-[10px] font-medium tracking-[0.06em] text-muted"
                >
                  {code}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-muted/90">
              {config.social.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-ink"
                >
                  {s.label}
                </a>
              ))}
              <span aria-hidden="true" className="hidden h-3 w-px bg-border sm:block" />
              <span>© {year} {config.legalName}</span>
            </div>
          </div>
          <p className="mt-4 max-w-3xl text-[11px] leading-relaxed text-muted/90">
            All UAV sales, imports, exports and flight operations are conducted in accordance with
            Civil Aviation Authority of Bangladesh (CAAB), Bangladesh Telecommunication Regulatory
            Commission (BTRC) and applicable Government of Bangladesh approvals. Controlled platforms
            are supplied only to authorised end users.
          </p>
        </div>
      </div>
    </footer>
  );
}
