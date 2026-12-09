"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types/cms";

/**
 * Accordion with a single open panel. Uses button + aria-expanded so it works
 * with screen readers and keyboard, and the first item is open by default so
 * the block never looks empty.
 */
export function FaqAccordion({
  items,
  defaultOpenId,
  className,
}: {
  items: FaqItem[];
  defaultOpenId?: string;
  className?: string;
}) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? items[0]?.id ?? null);

  return (
    <div className={cn("divide-y divide-border border-y border-border", className)}>
      {items.map((item) => {
        const open = item.id === openId;
        return (
          <div key={item.id}>
            <h3>
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`faq-panel-${item.id}`}
                onClick={() => setOpenId(open ? null : item.id)}
                className="flex w-full items-start justify-between gap-4 py-4 text-left"
              >
                <span
                  className={cn(
                    "text-[13.5px] leading-snug font-semibold transition-colors",
                    open ? "text-cobalt" : "text-ink",
                  )}
                >
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "mt-0.5 grid size-5 shrink-0 place-items-center rounded border transition-colors",
                    open ? "border-cobalt/30 bg-cobalt-wash text-cobalt" : "border-border text-muted",
                  )}
                >
                  {open ? (
                    <Minus className="size-3" strokeWidth={2.6} />
                  ) : (
                    <Plus className="size-3" strokeWidth={2.6} />
                  )}
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${item.id}`}
              hidden={!open}
              className="pb-4 pr-8 text-[12.5px] leading-relaxed text-muted"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
