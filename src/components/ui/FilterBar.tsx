"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { PlatformCard } from "@/components/ui/PlatformCard";
import type { CatalogCategory, DronePlatform, PlatformCategory } from "@/types/cms";

type SortKey = "recommended" | "endurance" | "payload" | "name";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "endurance", label: "Flight time" },
  { value: "payload", label: "Payload" },
  { value: "name", label: "Name A–Z" },
];

/** Numeric extraction for sorting on display strings like "150 min" or "25 kg". */
function leadingNumber(value: string): number {
  const match = value.match(/[\d.]+/);
  return match ? Number.parseFloat(match[0]) : 0;
}

export function FilterBar({
  platforms,
  categories,
}: {
  platforms: DronePlatform[];
  categories: CatalogCategory[];
}) {
  const [category, setCategory] = useState<PlatformCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("recommended");
  const [showFilters, setShowFilters] = useState(false);
  const [procurement, setProcurement] = useState<string[]>([]);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const platform of platforms) {
      map.set(platform.category, (map.get(platform.category) ?? 0) + 1);
    }
    return map;
  }, [platforms]);

  const procurementOptions = useMemo(() => {
    const set = new Set<string>();
    platforms.forEach((p) => p.procurementModels.forEach((m) => set.add(m)));
    return Array.from(set).sort();
  }, [platforms]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = platforms.filter((platform) => {
      if (category !== "all" && platform.category !== category) return false;
      if (procurement.length > 0 && !platform.procurementModels.some((m) => procurement.includes(m)))
        return false;
      if (!q) return true;
      const haystack = [
        platform.name,
        platform.sku,
        platform.tagline,
        platform.description,
        platform.category,
        ...platform.applications,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });

    const sorted = [...list];
    switch (sort) {
      case "endurance":
        sorted.sort(
          (a, b) => leadingNumber(b.keySpecs.maxFlightTime) - leadingNumber(a.keySpecs.maxFlightTime),
        );
        break;
      case "payload":
        sorted.sort(
          (a, b) => leadingNumber(b.keySpecs.maxPayload) - leadingNumber(a.keySpecs.maxPayload),
        );
        break;
      case "name":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        sorted.sort((a, b) => a.order - b.order);
    }
    return sorted;
  }, [platforms, category, procurement, query, sort]);

  const activeFilterCount = (category !== "all" ? 1 : 0) + procurement.length + (query ? 1 : 0);

  return (
    <div>
      {/* Category rail + search */}
      <div className="flex flex-col gap-4 border-b border-border pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="rail -mx-1 flex gap-1 overflow-x-auto px-1">
          {categories.map((cat) => {
            const selected = category === cat.value;
            const count = cat.value === "all" ? platforms.length : (counts.get(cat.value) ?? 0);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.value)}
                aria-pressed={selected}
                className={cn(
                  "inline-flex shrink-0 items-center gap-1.5 rounded-md border px-3 py-2 text-[12.5px] font-semibold transition-colors",
                  selected
                    ? "border-ink bg-ink text-white"
                    : "border-border bg-surface text-muted hover:border-border-strong hover:text-ink",
                )}
              >
                {cat.label}
                <span
                  className={cn(
                    "font-mono text-[10px]",
                    selected ? "text-white/70" : "text-muted",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative flex-1 lg:w-56">
            <Search
              className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted/90"
              strokeWidth={2.2}
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search platforms"
              aria-label="Search platforms"
              className="h-9 w-full rounded-md border border-border-strong bg-surface pr-8 pl-8 text-[12.5px] text-ink placeholder:text-muted/90 focus:border-cobalt focus:ring-2 focus:ring-cobalt/12 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 -translate-y-1/2 text-muted/90 hover:text-ink"
              >
                <X className="size-3.5" strokeWidth={2.4} />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            aria-expanded={showFilters}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-[12px] font-semibold transition-colors",
              showFilters || procurement.length
                ? "border-ink bg-ink text-white"
                : "border-border-strong bg-surface text-ink hover:bg-stone",
            )}
          >
            <SlidersHorizontal className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
            Filters
            {procurement.length > 0 && (
              <span className="rounded bg-cobalt px-1 font-mono text-[9.5px] text-white">
                {procurement.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Expandable filter panel */}
      {showFilters && (
        <div className="animate-[fadeIn_0.25s_ease-out] border-b border-border bg-stone/40 py-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="spec mb-2 text-muted/90">Supply model</p>
              <div className="flex flex-wrap gap-1.5">
                {procurementOptions.map((option) => {
                  const selected = procurement.includes(option);
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={selected}
                      onClick={() =>
                        setProcurement((prev) =>
                          selected ? prev.filter((m) => m !== option) : [...prev, option],
                        )
                      }
                      className={cn(
                        "rounded border px-2.5 py-1 font-mono text-[10.5px] font-medium tracking-[0.04em] uppercase transition-colors",
                        selected
                          ? "border-cobalt bg-cobalt text-white"
                          : "border-border bg-surface text-muted hover:border-border-strong hover:text-ink",
                      )}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
              {procurement.length > 0 && (
                <button
                  type="button"
                  onClick={() => setProcurement([])}
                  className="mt-2.5 text-[11px] font-medium text-cobalt hover:underline"
                >
                  Clear supply filters
                </button>
              )}
            </div>

            <div className="sm:text-right">
              <label
                htmlFor="catalog-sort"
                className="spec mb-2 block text-muted/90 sm:text-right"
              >
                Sort by
              </label>
              <select
                id="catalog-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="h-9 rounded-md border border-border-strong bg-surface px-2.5 text-[12px] text-ink focus:border-cobalt focus:outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Result meta */}
      <div className="flex items-center justify-between py-4">
        <p className="text-[11.5px] text-muted">
          <span className="font-mono font-medium text-ink">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "platform" : "platforms"}
          {category !== "all" && <> in {category}</>}
          {query && <> matching “{query}”</>}
        </p>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setQuery("");
              setProcurement([]);
            }}
            className="text-[11.5px] font-medium text-cobalt hover:underline"
          >
            Reset all filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-5 pb-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((platform, i) => (
            <PlatformCard key={platform.id} platform={platform} priority={i < 3} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-border-strong bg-stone/40 px-6 py-14 text-center">
          <p className="font-display text-[15px] font-semibold text-ink">No platforms match those filters</p>
          <p className="mx-auto mt-1.5 max-w-sm text-[12.5px] leading-relaxed text-muted">
            Try widening the category or clearing the supply-model filters. Custom airframes are also
            available outside the catalog.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("all");
              setQuery("");
              setProcurement([]);
            }}
            className="mt-4 inline-flex h-9 items-center rounded-md bg-ink px-4 text-[12px] font-semibold text-white hover:bg-cobalt"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
