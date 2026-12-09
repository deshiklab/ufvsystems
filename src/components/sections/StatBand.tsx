import { getStatBand } from "@/lib/cmsClient";

/**
 * Capability metric strip. Deliberately quiet: hairline dividers, monospace
 * values, no counters or gradient cards.
 */
export async function StatBand() {
  const stats = await getStatBand();

  return (
    <section aria-label="Capability summary" className="border-b border-border bg-surface">
      <div className="shell grid grid-cols-1 divide-y divide-border sm:grid-cols-2 sm:divide-x lg:grid-cols-4">
        {stats.map((stat, index) => (
          <div
            key={stat.label}
            className={[
              "px-0 py-6 sm:px-6 lg:px-7",
              index === 0 && "sm:pl-0",
              index === 3 && "sm:pr-0",
              index >= 2 ? "lg:border-t-0" : "",
              index === 2 ? "sm:border-t sm:border-border lg:border-t-0" : "",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            <span className="block font-mono text-[19px] leading-tight font-medium tracking-tight text-ink tnum">
              {stat.value}
            </span>
            <span className="mt-1.5 block text-[12px] font-semibold tracking-[0.01em] text-ink/80">
              {stat.label}
            </span>
            <span className="mt-1 block text-[11.5px] leading-relaxed text-muted">
              {stat.detail}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
