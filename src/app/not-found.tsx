import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

const routes = [
  { label: "Platform catalog", href: "/products", detail: "Aircraft, payloads and kits" },
  { label: "Core services", href: "/services", detail: "Four divisions and supply models" },
  { label: "Academy & MRO", href: "/academy-mro", detail: "Courses and AMC tiers" },
  { label: "Compliance hub", href: "/compliance", detail: "CAAB, BTRC and MoD obligations" },
];

export default function NotFound() {
  return (
    <section className="bg-paper">
      <div className="shell flex min-h-[62vh] flex-col justify-center py-16">
        <p className="font-mono text-[11px] tracking-[0.14em] text-cobalt uppercase">
          Error 404 · Waypoint not found
        </p>
        <h1 className="mt-3 max-w-2xl font-display text-display-lg font-extrabold tracking-[-0.03em] text-ink">
          This page is outside the flight plan.
        </h1>
        <p className="mt-3 max-w-xl text-[14px] leading-relaxed text-muted">
          The address does not match anything in the catalog. If you followed a link from a
          datasheet, it may refer to a platform that has been renamed.
        </p>

        <div className="mt-8 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {routes.map((route) => (
            <Link
              key={route.href}
              href={route.href}
              className="group bg-surface p-4 transition-colors hover:bg-stone/60"
            >
              <span className="flex items-center justify-between text-[12.5px] font-semibold text-ink">
                {route.label}
                <ArrowRight
                  className="size-3.5 text-muted/45 transition-all group-hover:translate-x-0.5 group-hover:text-cobalt"
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </span>
              <span className="mt-1 block text-[11px] text-muted">{route.detail}</span>
            </Link>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-1.5 rounded-md bg-ink px-4 text-[12.5px] font-semibold text-white transition-colors hover:bg-cobalt"
          >
            <Compass className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            Return to base
          </Link>
          <Link
            href="/contact"
            className="inline-flex h-10 items-center rounded-md border border-border-strong bg-surface px-4 text-[12.5px] font-semibold text-ink transition-colors hover:bg-stone"
          >
            Ask the team
          </Link>
        </div>
      </div>
    </section>
  );
}
