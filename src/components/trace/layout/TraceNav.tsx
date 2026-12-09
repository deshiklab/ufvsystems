"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X, ArrowUpRight, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/ui/Logo";

/**
 * Trace chrome — a title block, not a hero bar.
 *
 * The wordmark sits on the left like a drawing title block, navigation is a
 * row of hairline-separated links, and a small version index in the header
 * says which presentation you are reading and offers the other three.
 */
export function TraceNav({ nav }: { nav: { label: string; href: string }[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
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

  const versions = [
    { label: "Editorial", href: "/" },
    { label: "Cinematic", href: "/baykar" },
    { label: "Atlas", href: "/atlas" },
    { label: "Trace", href: "/trace", current: true },
  ];

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-paper/95 backdrop-blur-sm transition-shadow",
          scrolled ? "border-border shadow-[0_1px_0_0_rgb(13_22_38/0.06)]" : "border-border",
        )}
      >
        <div className="shell">
          <div className="flex h-[62px] items-center justify-between gap-6">
            <Link href="/trace" className="group flex items-center gap-2.5" aria-label="UFV Systems — Trace edition">
              <LogoMark tone="ink" className="size-7 rounded-none" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-[13px] font-semibold tracking-[0.18em] text-ink uppercase">
                  UFV Systems
                </span>
                <span className="mt-0.5 font-mono text-[7.5px] tracking-[0.28em] text-cobalt-ink uppercase">
                  Trace · Drawing Set
                </span>
              </span>
            </Link>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center">
                {nav.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "relative block px-3 py-2 font-mono text-[9px] tracking-[0.13em] uppercase transition-colors",
                          active ? "text-cobalt-ink" : "text-muted hover:text-ink",
                        )}
                      >
                        {item.label}
                        {active && (
                          <span
                            className="absolute inset-x-3 bottom-0 h-[2px] bg-cobalt"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <span className="hidden items-center gap-1.5 border border-border px-2 py-1 xl:inline-flex">
                <span className="size-1 rounded-full bg-emerald" aria-hidden="true" />
                <span className="font-mono text-[8px] tracking-[0.14em] text-muted uppercase">
                  CAAB aligned
                </span>
              </span>

              <Link
                href="/trace/contact"
                className="hidden items-center gap-1.5 border border-ink bg-ink px-3.5 py-2 font-mono text-[9px] tracking-[0.13em] text-white uppercase transition-colors hover:bg-ink/85 sm:inline-flex"
              >
                <FileText className="size-3" strokeWidth={2} aria-hidden="true" />
                Request drawing set
              </Link>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="trace-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="grid size-9 place-items-center border border-border-strong text-ink transition-colors hover:border-ink lg:hidden"
              >
                {open ? <X className="size-4" strokeWidth={2} /> : <Menu className="size-4" strokeWidth={2} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {open &&
        createPortal(
          <div
            id="trace-menu"
            className="fixed inset-0 top-[62px] z-40 overflow-y-auto bg-paper lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            <nav className="shell py-6">
              <p className="font-mono text-[8px] tracking-[0.2em] text-muted uppercase">Sheets</p>
              <ul className="mt-3 divide-y divide-border border-y border-border">
                {nav.map((item, i) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="flex items-center justify-between py-3.5 font-display text-[14px] font-medium tracking-[0.01em] text-ink"
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="font-mono text-[8.5px] text-cobalt-ink">
                          T-{String(i + 1).padStart(2, "0")}
                        </span>
                        {item.label}
                      </span>
                      <ArrowUpRight className="size-3.5 text-muted" strokeWidth={2} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>

              <p className="mt-6 font-mono text-[8px] tracking-[0.2em] text-muted uppercase">
                Versions
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {versions.filter((v) => !v.current).map((v) => (
                  <Link
                    key={v.label}
                    href={v.href}
                    className="flex h-10 items-center justify-center border border-border font-mono text-[9px] tracking-[0.13em] text-muted uppercase"
                  >
                    {v.label}
                  </Link>
                ))}
              </div>
            </nav>
          </div>,
          document.body,
        )}
    </>
  );
}
