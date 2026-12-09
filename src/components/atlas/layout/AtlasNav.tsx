"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X, ArrowUpRight, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/ui/Logo";

/**
 * Atlas chrome.
 *
 * A thin instrument bar: brand mark, hairline-separated links, a live status
 * cluster and the customiser as the primary action. Collapses to a portalled
 * drawer below `lg`.
 */
export function AtlasNav({
  nav,
  ticker,
}: {
  nav: { label: string; href: string }[];
  ticker: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled || open
            ? "border-b border-border bg-paper/90 backdrop-blur-md"
            : "border-b border-white/[0.06] bg-transparent",
        )}
      >
        <div className="shell">
          <div className="flex h-[68px] items-center justify-between gap-6">
            <Link href="/atlas" className="group flex items-center gap-2.5" aria-label="UFV Systems — Atlas edition">
              <LogoMark tone="inverse" className="size-7 rounded-none" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-[13.5px] font-semibold tracking-[0.2em] text-white uppercase">
                  UFV Systems
                </span>
                <span className="mt-0.5 font-mono text-[8px] tracking-[0.3em] text-cobalt-ink uppercase">
                  Atlas · Systems
                </span>
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden xl:block">
              <ul className="flex items-center">
                {nav.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "relative block px-3 py-2 font-mono text-[9.5px] tracking-[0.14em] uppercase transition-colors",
                          active ? "text-cobalt-ink" : "text-muted hover:text-ink",
                        )}
                      >
                        {item.label}
                        {active && (
                          <span
                            className="absolute inset-x-3 -bottom-px h-px bg-cobalt"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2.5">
              {/* Live status cluster */}
              <span className="hidden items-center gap-2 border border-border px-2.5 py-1.5 lg:inline-flex">
                <span className="pulse-dot size-1.5 rounded-full bg-emerald text-emerald" aria-hidden="true" />
                <span className="font-mono text-[8.5px] tracking-[0.16em] text-muted uppercase">
                  Fleet nominal
                </span>
              </span>

              <Link
                href="/trace"
                title="Switch to the Trace version: daylight drawing set"
                className="hidden font-mono text-[9px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-cobalt-ink xl:inline-flex"
              >
                Trace
              </Link>

              <Link
                href="/atlas/customizer"
                className="hidden items-center gap-2 bg-cobalt px-3.5 py-2 font-mono text-[9.5px] font-medium tracking-[0.14em] text-[#06080c] uppercase transition-opacity hover:opacity-90 sm:inline-flex"
              >
                <SlidersHorizontal className="size-3" strokeWidth={2.5} aria-hidden="true" />
                Configure
              </Link>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="atlas-mobile-nav"
                aria-label={open ? "Close menu" : "Open menu"}
                className="grid size-9 place-items-center border border-border text-ink transition-colors hover:border-cobalt/60 xl:hidden"
              >
                {open ? <X className="size-4" strokeWidth={2} /> : <Menu className="size-4" strokeWidth={2} />}
              </button>
            </div>
          </div>
        </div>

        {/* Ticker strip */}
        <div
          className={cn(
            "hidden overflow-hidden border-t border-border/60 transition-[height,opacity] duration-300 lg:block",
            scrolled ? "h-0 opacity-0" : "h-7 opacity-100",
          )}
          aria-hidden="true"
        >
          <div className="shell flex h-7 items-center justify-between">
            <p className="font-mono text-[8.5px] tracking-[0.22em] text-muted uppercase">{ticker}</p>
            <p className="font-mono text-[8.5px] tracking-[0.22em] text-muted uppercase">
              CAAB · BTRC · BEPZA · BIDA
            </p>
          </div>
        </div>
      </header>

      {open &&
        createPortal(
          <div
            id="atlas-mobile-nav"
            className="fixed inset-0 z-40 overflow-y-auto bg-paper xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="h-[68px]" />
            <nav className="shell py-6">
              <ul className="divide-y divide-border border-y border-border">
                {nav.map((item, i) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between py-4 font-display text-[15px] font-medium text-ink"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[9px] text-muted">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {item.label}
                      </span>
                      <ArrowUpRight className="size-3.5 text-muted" strokeWidth={2} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>

              <Link
                href="/atlas/customizer"
                className="mt-6 flex h-12 items-center justify-center gap-2 bg-cobalt font-mono text-[10.5px] font-medium tracking-[0.16em] text-[#06080c] uppercase"
              >
                <SlidersHorizontal className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                Configure a drone
              </Link>

              <Link
                href="/"
                className="mt-3 flex h-11 items-center justify-center border border-border font-mono text-[9.5px] tracking-[0.16em] text-muted uppercase"
              >
                Editorial version
              </Link>
            </nav>
          </div>,
          document.body,
        )}
    </>
  );
}
