"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";
import { SmartInquiryForm } from "@/components/forms/SmartInquiryForm";
import type { InquiryDefinition, InquiryType } from "@/types/cms";

/**
 * Lightweight modal used for "Request quote" actions on catalog and detail
 * pages. Native <dialog> semantics are approximated with a focus trap,
 * Escape handling, scroll lock and inert background.
 */
export function InquiryModal({
  open,
  onClose,
  definitions,
  defaultIntent = "hardware_rfq",
  defaultPlatform,
  title = "Request a quote",
  subtitle,
}: {
  open: boolean;
  onClose: () => void;
  definitions: InquiryDefinition[];
  defaultIntent?: InquiryType;
  defaultPlatform?: string;
  title?: string;
  subtitle?: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => onClose(), [pathname]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!open) return;

    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;
    const focusables = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((el) => el.offsetParent !== null);

    focusables()[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-ink/45 p-4 pt-[6vh] backdrop-blur-[2px] sm:pt-[8vh]"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-modal-title"
        className="relative w-full max-w-3xl animate-[fadeUp_0.3s_ease-out] rounded-lg border border-border bg-paper shadow-[0_40px_80px_-40px_rgba(15,23,42,0.45)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-6">
          <div>
            <h2
              id="inquiry-modal-title"
              className="font-display text-[18px] font-bold tracking-tight text-ink"
            >
              {title}
            </h2>
            {subtitle && <p className="mt-1 text-[12.5px] text-muted">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid size-8 shrink-0 place-items-center rounded border border-border text-muted transition-colors hover:bg-stone hover:text-ink"
          >
            <X className="size-4" strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
        <div className="max-h-[72vh] overflow-y-auto px-5 py-5 sm:px-6">
          <SmartInquiryForm
            definitions={definitions}
            defaultIntent={defaultIntent}
            defaultPlatform={defaultPlatform}
            compact
          />
        </div>
      </div>
    </div>
  );
}
