"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Clock, GraduationCap, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/StatusBadge";
import type { AcademyCourse, CourseLevel } from "@/types/cms";

const levels: (CourseLevel | "All")[] = [
  "All",
  "Foundation",
  "Professional",
  "Advanced",
  "Institutional",
];

/**
 * Course browser: level filter + a two-column detail panel. Filters are
 * client-side because the list is short and instant feedback beats a request.
 */
export function AcademyTabs({ courses }: { courses: AcademyCourse[] }) {
  const [level, setLevel] = useState<CourseLevel | "All">("All");
  const [activeId, setActiveId] = useState(courses[0]?.id ?? "");

  const filtered = level === "All" ? courses : courses.filter((c) => c.level === level);
  const active = filtered.find((c) => c.id === activeId) ?? filtered[0];

  return (
    <div>
      {/* Level filter */}
      <div className="flex flex-wrap items-center gap-1.5 border-b border-border pb-4">
        {levels.map((l) => {
          const count = l === "All" ? courses.length : courses.filter((c) => c.level === l).length;
          if (count === 0 && l !== "All") return null;
          const selected = level === l;
          return (
            <button
              key={l}
              type="button"
              onClick={() => {
                setLevel(l);
                setActiveId("");
              }}
              aria-pressed={selected}
              className={cn(
                "rounded-md border px-3 py-1.5 text-[12px] font-semibold transition-colors",
                selected
                  ? "border-ink bg-ink text-white"
                  : "border-border bg-surface text-muted hover:border-border-strong hover:text-ink",
              )}
            >
              {l}
              <span className={cn("ml-1.5 font-mono text-[9.5px]", selected ? "text-white/70" : "text-muted")}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        {/* Course list */}
        <div className="lg:col-span-5">
          <ul className="divide-y divide-border rounded-lg border border-border bg-paper">
            {filtered.map((course) => {
              const selected = active?.id === course.id;
              return (
                <li key={course.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(course.id)}
                    aria-expanded={selected}
                    className={cn(
                      "flex w-full items-start gap-3 px-4 py-3 text-left transition-colors",
                      selected ? "bg-cobalt-wash/50" : "hover:bg-stone/60",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 shrink-0 rounded border px-1.5 py-0.5 font-mono text-[9.5px] font-medium",
                        selected
                          ? "border-cobalt/30 bg-cobalt text-white"
                          : "border-border bg-surface text-muted",
                      )}
                    >
                      {course.code}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span
                        className={cn(
                          "block text-[12.5px] leading-snug font-semibold",
                          selected ? "text-cobalt" : "text-ink",
                        )}
                      >
                        {course.title}
                      </span>
                      <span className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[10.5px] text-muted/90">
                        <span className="flex items-center gap-1">
                          <Clock className="size-2.5" strokeWidth={2.4} aria-hidden="true" />
                          {course.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <GraduationCap className="size-2.5" strokeWidth={2.4} aria-hidden="true" />
                          {course.level}
                        </span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Detail */}
        <div className="lg:col-span-7">
          {active ? (
            <article
              key={active.id}
              className="animate-[fadeIn_0.3s_ease-out] rounded-lg border border-border bg-paper p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge tone="cobalt" size="sm" mono>
                  {active.code}
                </StatusBadge>
                <StatusBadge tone="outline" size="sm">
                  {active.level}
                </StatusBadge>
                <span className="ml-auto font-mono text-[11.5px] font-medium text-ink">{active.fee}</span>
              </div>

              <h3 className="mt-3 font-display text-[17px] leading-snug font-bold text-ink">
                {active.title}
              </h3>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted">{active.description}</p>

              <dl className="mt-4 grid grid-cols-2 gap-3 border-y border-border py-3 sm:grid-cols-3">
                <div>
                  <dt className="text-[9.5px] text-muted">Duration</dt>
                  <dd className="mt-0.5 font-mono text-[11px] text-ink">{active.duration}</dd>
                </div>
                <div>
                  <dt className="text-[9.5px] text-muted">Format</dt>
                  <dd className="mt-0.5 text-[11px] leading-snug text-ink">{active.format}</dd>
                </div>
                <div>
                  <dt className="text-[9.5px] text-muted">Cohort</dt>
                  <dd className="mt-0.5 flex items-center gap-1 font-mono text-[11px] text-ink">
                    <Users className="size-2.5" strokeWidth={2.4} aria-hidden="true" />
                    {active.cohortSize}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="spec mb-2 text-muted/90">Modules</p>
                  <ul className="space-y-1">
                    {active.modules.slice(0, 6).map((module) => (
                      <li key={module} className="flex items-start gap-1.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 size-1 shrink-0 rounded-full bg-cobalt"
                        />
                        <span className="text-[11px] leading-snug text-muted">{module}</span>
                      </li>
                    ))}
                    {active.modules.length > 6 && (
                      <li className="pl-2.5 text-[10.5px] text-muted">
                        +{active.modules.length - 6} more modules
                      </li>
                    )}
                  </ul>
                </div>
                <div>
                  <p className="spec mb-2 text-muted/90">Outcomes</p>
                  <ul className="space-y-1">
                    {active.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-1.5">
                        <Check
                          className="mt-0.5 size-2.5 shrink-0 text-emerald"
                          strokeWidth={3}
                          aria-hidden="true"
                        />
                        <span className="text-[11px] leading-snug text-muted">{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 rounded-md border border-border bg-surface p-3">
                <p className="text-[10.5px] leading-relaxed text-muted">
                  <span className="font-semibold text-ink">Certification: </span>
                  {active.certification}
                </p>
                <p className="mt-1 text-[10.5px] leading-relaxed text-muted">
                  <span className="font-semibold text-ink">Prerequisites: </span>
                  {active.prerequisites.join(" · ")}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[10.5px] text-muted">
                  For: {active.whoFor.join(" · ")}
                </p>
                <Link
                  href={`/contact?intent=training_lab&course=${active.code}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md bg-ink px-4 text-[11.5px] font-semibold text-white transition-colors hover:bg-cobalt"
                >
                  Apply for this course
                  <ArrowRight className="size-3" strokeWidth={2.4} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ) : null}
        </div>
      </div>
    </div>
  );
}
