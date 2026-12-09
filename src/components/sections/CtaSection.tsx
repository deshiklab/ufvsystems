import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Closing conversion block. Dark institutional surface, two clear actions and
 * a direct contact line for buyers who prefer a human on the phone.
 */
export function CtaSection({
  eyebrow = "Next step",
  title,
  description,
  primary = { label: "Request a proposal", href: "/contact" },
  secondary = { label: "Explore platforms", href: "/products" },
  contact,
  className,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
  contact?: { email: string; phone: string };
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden bg-ink py-14 text-white lg:py-18", className)}>
      <div aria-hidden="true" className="absolute inset-0 blueprint opacity-[0.3]" />
      <div className="shell relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow flex items-center gap-2.5 text-white/80">{eyebrow}</p>
          <h2 className="mt-3 font-display text-display-md font-bold text-white lg:text-[2.1rem]">
            {title}
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-white/60">{description}</p>
        </div>
        <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
          <Link
            href={primary.href}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md bg-white px-5 text-[13px] font-semibold text-ink transition-colors hover:bg-stone"
          >
            {primary.label}
            <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
          </Link>
          <Link
            href={secondary.href}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-white/25 px-5 text-[13px] font-semibold text-white transition-colors hover:bg-white/10"
          >
            {secondary.label}
            <ArrowUpRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {contact && (
        <div className="shell relative mt-8 border-t border-white/12 pt-5">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-[12px] text-white/70">
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail className="size-3.5" strokeWidth={2} aria-hidden="true" />
              {contact.email}
            </a>
            <a
              href={`tel:${contact.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone className="size-3.5" strokeWidth={2} aria-hidden="true" />
              {contact.phone}
            </a>
            <span className="font-mono text-[10.5px] tracking-[0.08em] text-white/60 uppercase">
              Sun–Thu · 09:00–18:00 GMT+6
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
