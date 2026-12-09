"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NavGroup } from "@/types/cms";

/**
 * Desktop mega-menu. Opens on hover (pointer) and on click/keyboard, closes
 * on Escape, outside click or route change. Content ships in the HTML so it
 * is crawlable.
 */
export function NavDropdown({ group }: { group: NavGroup }) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const isActive = pathname === group.href || pathname.startsWith(`${group.href}/`);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const openNow = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
    >
      <Link
        href={group.href ?? "#"}
        aria-expanded={open}
        aria-haspopup="true"
        onFocus={openNow}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "flex items-center gap-1 rounded px-3 py-2 text-[13.5px] font-medium transition-colors",
          isActive || open ? "text-ink" : "text-muted hover:text-ink",
        )}
      >
        {group.label}
        <ChevronDown
          className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")}
          strokeWidth={2}
          aria-hidden="true"
        />
      </Link>

      {open && (
        <div className="absolute top-full left-1/2 w-[34rem] -translate-x-1/2 pt-2">
          <div className="overflow-hidden rounded-lg border border-border bg-surface shadow-[0_28px_60px_-30px_rgba(15,23,42,0.28)]">
            <div className="grid grid-cols-2 gap-px bg-border">
              {group.links?.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group/link flex flex-col gap-1 bg-surface p-4 transition-colors hover:bg-paper"
                >
                  <span className="flex items-center justify-between gap-2 text-[13px] font-semibold text-ink">
                    {link.label}
                    <span
                      aria-hidden="true"
                      className="text-muted/45 transition-all duration-200 group-hover/link:translate-x-0.5 group-hover/link:text-cobalt"
                    >
                      →
                    </span>
                  </span>
                  {link.description && (
                    <span className="text-[11.5px] leading-snug text-muted">{link.description}</span>
                  )}
                </Link>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-border bg-stone/60 px-4 py-2.5">
              <span className="spec text-muted">Full capability overview</span>
              <Link
                href={group.href ?? "#"}
                className="text-[11.5px] font-semibold text-cobalt hover:underline"
              >
                View all →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
