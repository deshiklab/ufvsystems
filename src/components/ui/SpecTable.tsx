"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { SpecGroup } from "@/types/cms";

/**
 * DJI/Quantum-style specification chart.
 * Tabs switch between grouped technical sections; each row is a definition
 * pair with the value in monospace so numbers align across rows.
 */
export function SpecTable({
  groups,
  className,
  defaultGroupId,
}: {
  groups: SpecGroup[];
  className?: string;
  defaultGroupId?: string;
}) {
  const [active, setActive] = useState(defaultGroupId ?? groups[0]?.id ?? "");
  const current = groups.find((g) => g.id === active) ?? groups[0];

  if (!current) return null;

  return (
    <div className={cn("grid gap-0 lg:grid-cols-[15rem_1fr]", className)}>
      {/* Group rail — horizontal scroll on mobile, left rail on desktop */}
      <div
        className="rail -mx-1 flex gap-1 overflow-x-auto border-b border-border pb-3 lg:mx-0 lg:flex-col lg:overflow-visible lg:border-b-0 lg:border-r lg:pb-0 lg:pr-6"
        role="tablist"
        aria-label="Specification groups"
      >
        {groups.map((group, index) => {
          const selected = group.id === current.id;
          return (
            <button
              key={group.id}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`spec-panel-${group.id}`}
              id={`spec-tab-${group.id}`}
              onClick={() => setActive(group.id)}
              className={cn(
                "group flex shrink-0 items-center gap-2.5 rounded px-3 py-2.5 text-left text-[13px] font-medium transition-colors lg:mb-0.5",
                selected
                  ? "bg-ink text-white"
                  : "text-muted hover:bg-stone hover:text-ink",
              )}
            >
              <span
                className={cn(
                  "font-mono text-[10px] tabular-nums",
                  selected ? "text-white/70" : "text-muted",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="whitespace-nowrap lg:whitespace-normal">{group.title}</span>
            </button>
          );
        })}
      </div>

      {/* Rows */}
      <div
        role="tabpanel"
        id={`spec-panel-${current.id}`}
        aria-labelledby={`spec-tab-${current.id}`}
        className="min-w-0 lg:pl-8"
      >
        <div className="flex items-baseline justify-between border-b border-border py-3">
          <h3 className="font-display text-[15px] font-semibold text-ink">{current.title}</h3>
          <span className="spec text-muted/90">{current.rows.length} entries</span>
        </div>
        <dl className="spec-table">
          {current.rows.map((row) => (
            <div
              key={`${current.id}-${row.label}`}
              className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-[minmax(0,14rem)_1fr] sm:gap-6"
            >
              <dt className="text-[13px] font-medium text-muted">{row.label}</dt>
              <dd className="text-[13.5px] text-ink sm:text-right">
                <span className="font-mono text-[13px] tracking-tight">{row.value}</span>
                {row.note && (
                  <span className="mt-0.5 block font-sans text-[11.5px] text-muted/90 sm:inline sm:pl-2">
                    {row.note}
                  </span>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

/** Compact key-spec strip used above the fold on detail pages. */
export function KeySpecStrip({
  specs,
  tone = "light",
}: {
  specs: { label: string; value: string }[];
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <dl
      className={cn(
        "grid grid-cols-2 sm:grid-cols-4",
        dark ? "divide-white/15 border-white/15" : "divide-border border-border",
        "divide-x border-y",
      )}
    >
      {specs.map((spec, i) => (
        <div
          key={spec.label}
          className={cn(
            "px-4 py-4 first:pl-0 sm:px-5",
            i >= 2 && "border-t sm:border-t-0",
            dark ? "border-white/15" : "border-border",
            i === 2 && "border-l-0 sm:border-l",
          )}
        >
          <dt className={cn("spec mb-1.5", dark ? "text-white/65" : "text-muted")}>
            {spec.label}
          </dt>
          <dd
            className={cn(
              "font-mono text-[15px] font-medium tracking-tight",
              dark ? "text-white" : "text-ink",
            )}
          >
            {spec.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
