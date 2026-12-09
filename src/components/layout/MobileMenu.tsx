"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavGroup } from "@/types/cms";

/**
 * Mobile navigation drawer.
 *
 * Rendered through a portal into <body>: the sticky header uses
 * `backdrop-filter`, which creates a containing block and would otherwise
 * collapse a `position: fixed` child to the header's own height.
 *
 * Locks body scroll, closes on Escape or route change, and restores focus to
 * the trigger on close.
 */
export function MobileMenu({
  primaryNav,
  phone,
}: {
  primaryNav: NavGroup[];
  phone: string;
}) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open]);

  const drawer = (
    <div
      className="fixed inset-0 top-16 z-[60] overflow-y-auto overscroll-contain border-t border-border bg-paper lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
    >
      <nav className="shell py-6" id="mobile-nav">
        <ul className="divide-y divide-border">
          {primaryNav.map((group) => (
            <li key={group.label} className="py-1">
              <Link
                href={group.href ?? "#"}
                className={cn(
                  "flex items-center justify-between py-3 text-[17px] font-semibold tracking-[-0.01em]",
                  pathname === group.href ? "text-cobalt" : "text-ink",
                )}
              >
                {group.label}
                <ArrowUpRight className="size-4 text-muted/45" strokeWidth={1.8} />
              </Link>
              {group.links && (
                <ul className="mb-2.5 space-y-0.5 border-l border-border pl-3.5">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="block py-2 text-[13.5px] text-muted transition-colors hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-7 grid gap-2.5">
          <Link
            href="/contact"
            className="flex h-12 items-center justify-center rounded-md bg-ink text-sm font-semibold text-white"
          >
            Request a proposal
          </Link>
          <Link
            href="/partners"
            className="flex h-12 items-center justify-center rounded-md border border-border-strong bg-surface text-sm font-semibold text-ink"
          >
            Partner or invest
          </Link>
          <a
            href={`tel:${phone.replace(/\s/g, "")}`}
            className="mt-1 flex items-center justify-center gap-2 py-2 text-[13px] font-medium text-muted"
          >
            <Phone className="size-3.5" strokeWidth={2} aria-hidden="true" />
            {phone}
          </a>
        </div>

        <p className="spec mt-6 border-t border-border pt-5 text-muted/90">
          Regulatory alignment · CAAB · BTRC · BEPZA · BIDA
        </p>
      </nav>
    </div>
  );

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((v) => !v)}
        className="grid size-10 place-items-center rounded-md border border-border text-ink transition-colors hover:bg-stone lg:hidden"
      >
        {open ? (
          <X className="size-5" strokeWidth={1.8} />
        ) : (
          <Menu className="size-5" strokeWidth={1.8} />
        )}
      </button>

      {open && mounted ? createPortal(drawer, document.body) : null}
    </>
  );
}
