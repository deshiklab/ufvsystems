"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/ui/Logo";

/**
 * Cinematic top bar.
 *
 * Baykar's chrome is deliberately thin: a left-aligned wordmark, a row of
 * uppercase links, and a hard-edged CTA. It starts transparent over the hero
 * image and turns solid black once the page scrolls.
 */
export function BaykarNav({
  nav,
  ticker,
}: {
  nav: { label: string; href: string; links?: { label: string; href: string }[] }[];
  ticker: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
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
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          scrolled || open
            ? "border-b border-border bg-paper/92 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="shell">
          <div className="flex h-[76px] items-center justify-between gap-6">
            <Link
              href="/baykar"
              className="group flex items-center gap-2.5"
              aria-label="UFV Systems — cinematic version home"
            >
              <span className="grid size-7 place-items-center border border-white/25">
                <LogoMark tone="inverse" className="size-5 rounded-none bg-transparent text-white" />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-[15px] font-600 tracking-[0.22em] text-white uppercase">
                  UFV Systems
                </span>
                <span className="mt-1 font-display text-[8.5px] font-500 tracking-[0.34em] text-white/55 uppercase">
                  Aerospace &amp; Robotics
                </span>
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-5 xl:gap-7">
                {nav.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className={cn(
                        "font-display text-[11px] font-medium tracking-[0.16em] whitespace-nowrap uppercase transition-colors duration-300",
                        pathname === item.href
                          ? "text-white"
                          : "text-white/70 hover:text-white",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <span className="hidden items-center gap-2 xl:inline-flex">
                <Link
                  href="/"
                  className="font-display text-[9.5px] tracking-[0.2em] text-white/45 uppercase transition-colors hover:text-white"
                  title="Switch to the editorial version"
                >
                  Editorial
                </Link>
                <span className="text-white/45" aria-hidden="true">·</span>
                <Link
                  href="/atlas"
                  className="font-display text-[9.5px] tracking-[0.2em] text-white/45 uppercase transition-colors hover:text-white"
                  title="Switch to the Atlas version: drone customiser and diagrams"
                >
                  Atlas
                </Link>
                <span className="text-white/45" aria-hidden="true">·</span>
                <Link
                  href="/trace"
                  className="font-display text-[9.5px] tracking-[0.2em] text-white/45 uppercase transition-colors hover:text-white"
                  title="Switch to the Trace version: daylight drawing set"
                >
                  Trace
                </Link>
              </span>
              {/* Primary action on this version is the configurator, not a mail
                  link: a buyer who already knows what they need can specify it
                  here and get a build sheet, rather than starting a thread. */}
              <Link
                href="/baykar/configure"
                className="hidden h-9 items-center gap-2 bg-white px-4 font-display text-[10.5px] font-medium tracking-[0.16em] text-[#0a0b0d] uppercase transition-colors hover:bg-[#d7dbe1] sm:inline-flex"
              >
                Configure
                <ArrowUpRight className="size-3" strokeWidth={2} aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="baykar-mobile-nav"
                aria-label={open ? "Close menu" : "Open menu"}
                className="inline-flex size-10 items-center justify-center border border-white/20 text-white transition-colors hover:border-white/60 lg:hidden"
              >
                {open ? (
                  <X className="size-4" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Menu className="size-4" strokeWidth={2} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable ticker: one line of regulatory context, desktop only */}
        <div
          className={cn(
            "hidden overflow-hidden border-t border-white/10 transition-[height,opacity] duration-500 lg:block",
            scrolled ? "h-0 opacity-0" : "h-8 opacity-100",
          )}
          aria-hidden="true"
        >
          <div className="shell flex h-8 items-center justify-between">
            <p className="font-display text-[9.5px] tracking-[0.28em] text-white/45 uppercase">
              {ticker}
            </p>
            <p className="font-display text-[9.5px] tracking-[0.28em] text-white/45 uppercase">
              CAAB · BTRC · BEPZA · BIDA
            </p>
          </div>
        </div>
      </header>

      {/* Drawer is portalled: the header's backdrop-filter would otherwise
          become the containing block for this fixed child. */}
      {open &&
        createPortal(
          <div
            id="baykar-mobile-nav"
            className="fixed inset-0 z-40 bg-paper lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <div className="h-[76px]" />
            <nav className="shell h-[calc(100dvh-76px)] overflow-y-auto pt-4 pb-16">
              <ul className="divide-y divide-border border-y border-border">
                {nav.map((item) => (
                  <li key={item.label}>
                    {item.links?.length ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setExpanded((cur) => (cur === item.label ? null : item.label))
                          }
                          aria-expanded={expanded === item.label}
                          className="flex w-full items-center justify-between py-5 text-left font-display text-[15px] font-medium tracking-[0.02em] text-ink uppercase"
                        >
                          {item.label}
                          <span className="text-muted">
                            {expanded === item.label ? "–" : "+"}
                          </span>
                        </button>
                        {expanded === item.label && (
                          <ul className="pb-4">
                            <li>
                              <Link
                                href={item.href}
                                className="block py-2.5 pl-4 font-display text-[12px] tracking-[0.1em] text-muted uppercase"
                              >
                                All {item.label}
                              </Link>
                            </li>
                            {item.links.map((link) => (
                              <li key={link.href}>
                                <Link
                                  href={link.href}
                                  className="block py-2.5 pl-4 font-display text-[12px] tracking-[0.1em] text-muted uppercase"
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className="block py-5 font-display text-[15px] font-medium tracking-[0.02em] text-ink uppercase"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>

              <Link
                href="/baykar/contact"
                className="mt-8 flex h-12 items-center justify-center gap-2 bg-white font-display text-[11px] font-medium tracking-[0.18em] text-[#0a0b0d] uppercase"
              >
                Get in touch
                <ArrowUpRight className="size-3.5" strokeWidth={2} aria-hidden="true" />
              </Link>
            </nav>
          </div>,
          document.body,
        )}
    </>
  );
}
