"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Sticky in-page navigation with scroll-spy. Uses IntersectionObserver against
 * the section headings so the active state reflects reading position rather
 * than click history.
 */
export function ServiceSidebar({
  items,
}: {
  items: { id: string; number: string; title: string; division: string }[];
}) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="Divisions" className="min-w-0 lg:sticky lg:top-28">
      {/* min-w-0 above: as a grid item the nav defaults to min-width:auto, which
          lets the mobile rail push the whole page wide instead of scrolling
          inside itself. */}
      <p className="spec mb-3 text-muted/90">On this page</p>
      <ul className="hidden space-y-0.5 lg:block">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "flex items-start gap-2.5 rounded-md border-l-2 py-2 pr-2 pl-3 transition-colors",
                  active
                    ? "border-cobalt bg-cobalt-wash/50 text-ink"
                    : "border-border text-muted hover:border-border-strong hover:text-ink",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 font-mono text-[10px]",
                    active ? "text-cobalt" : "text-muted",
                  )}
                >
                  {item.number}
                </span>
                <span>
                  <span className="block text-[12.5px] leading-snug font-semibold">{item.title}</span>
                  <span className="mt-0.5 block text-[10.5px] leading-tight text-muted">
                    {item.division}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
        <li>
          <a
            href="#procurement"
            className="flex items-start gap-2.5 rounded-md border-l-2 border-border py-2 pr-2 pl-3 text-muted transition-colors hover:border-border-strong hover:text-ink"
          >
            <span className="mt-0.5 font-mono text-[10px] text-muted">—</span>
            <span className="text-[12.5px] leading-snug font-semibold">Procurement models</span>
          </a>
        </li>
        <li>
          <a
            href="#turnkey-labs"
            className="flex items-start gap-2.5 rounded-md border-l-2 border-border py-2 pr-2 pl-3 text-muted transition-colors hover:border-border-strong hover:text-ink"
          >
            <span className="mt-0.5 font-mono text-[10px] text-muted">—</span>
            <span className="text-[12.5px] leading-snug font-semibold">Turnkey labs</span>
          </a>
        </li>
      </ul>

      <div className="mt-6 hidden rounded-md border border-border bg-surface p-3.5 lg:block">
        <p className="text-[11.5px] leading-relaxed text-muted">
          Need a capability that is not listed? Custom engineering is how most of our platforms
          started.
        </p>
        <Link
          href="/contact?intent=hardware_rfq"
          className="mt-2 inline-flex items-center gap-1 text-[11.5px] font-semibold text-cobalt hover:underline"
        >
          Brief an engineer →
        </Link>
      </div>

      {/* Mobile: horizontal rail */}
      <ul className="rail flex gap-1.5 overflow-x-auto pb-1 lg:hidden">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1.5 text-[11.5px] font-medium text-muted"
            >
              <span className="font-mono text-[9.5px] text-muted">{item.number}</span>
              {item.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
