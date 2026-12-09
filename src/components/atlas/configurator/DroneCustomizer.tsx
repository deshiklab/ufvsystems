"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  RotateCcw,
  Send,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  airframeBases,
  configurationReference,
  customizerSteps,
  describeBuild,
  estimateBuild,
  getOption,
  type BuildSelection,
  type CustomizerStepId,
} from "@/data/customizer";
import Image from "next/image";
import { AirframePlan, MassEnvelope, RadialMeter } from "@/components/atlas/viz/Diagrams";
import { airframeMedia, fieldMedia } from "@/data/media";
import { postInquiry } from "@/lib/inquiryClient";
import type { InquiryResponse } from "@/types/cms";

/* ==========================================================================
   Drone customiser
   --------------------------------------------------------------------------
   A thirteen-step configuration form. Changes are applied immediately to a
   live estimate (mass, endurance, range, lead time, cost band) so the customer
   sees the engineering consequence of each choice rather than discovering it
   in a quotation two weeks later.

   Steps are not gated: the rail lets a buyer jump straight to the section they
   care about, and the review step states exactly what is still missing.
   ========================================================================== */

const STEPS = customizerSteps;
const AIRFRAMES = airframeBases;

/**
 * A photograph for each base airframe. The configurator's own diagram carries
 * the engineering geometry; these carry what the thing actually looks like in
 * the field, which is what a buyer is really choosing between.
 */
const AIRFRAME_PHOTO: Record<string, { url: string; alt: string }> = {
  "nano-scout": airframeMedia.s1,
  "small-multirotor": airframeMedia.m8,
  "medium-lift": airframeMedia.h30,
  "agri-heavy": fieldMedia.ag25Spraying,
  "vtol-fixed": fieldMedia.v15Flight,
};

const FLEET_PHOTO = airframeMedia.core;

const usd = (n: number) =>
  `US$ ${n.toLocaleString("en-GB", { maximumFractionDigits: 0 })}`;

export function DroneCustomizer({
  defaultAirframe = "medium-lift",
  /** Edition the instance is mounted in, used for its internal links. */
  basePath = "/atlas",
  /** Canonical path of the page hosting the form, quoted on the inquiry. */
  sourcePath = "/atlas/customizer",
}: {
  defaultAirframe?: string;
  basePath?: string;
  sourcePath?: string;
}) {
  const [airframeId, setAirframeId] = useState<string>(defaultAirframe);
  const [choices, setChoices] = useState<Record<string, string[]>>({});
  const [activeIndex, setActiveIndex] = useState(0);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [phase, setPhase] = useState<"configuring" | "review" | "sent">("configuring");
  const [result, setResult] = useState<InquiryResponse | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [contact, setContact] = useState({
    fullName: "",
    organization: "",
    email: "",
    phone: "",
    country: "Bangladesh",
    note: "",
    consent: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const mainRef = useRef<HTMLDivElement | null>(null);

  const selection: BuildSelection = { airframeId, choices };
  const airframe = AIRFRAMES.find((a) => a.id === airframeId) ?? AIRFRAMES[2];
  const estimate = useMemo(() => estimateBuild(selection), [airframeId, choices]); // eslint-disable-line react-hooks/exhaustive-deps

  const selectedIds = Object.values(choices).flat();

  /**
   * Selecting a smaller airframe must not silently leave a 40 kg payload
   * selected. Capacity is re-validated against the new ceiling and cleared if
   * it no longer fits, so the estimator never starts from an impossible build.
   */
  const changeAirframe = (nextId: string) => {
    setAirframeId(nextId);
    const next = AIRFRAMES.find((a) => a.id === nextId);
    const capacity = choices["capacity"]?.[0];
    if (!next || !capacity) return;
    const option = getOption(capacity);
    if (option && option.mass > next.payload) {
      setChoices((current) => ({ ...current, capacity: [] }));
    }
  };

  const toggle = (stepId: CustomizerStepId, optionId: string, mode: "single" | "multi") => {
    setChoices((current) => {
      const existing = current[stepId] ?? [];
      if (mode === "single") {
        return { ...current, [stepId]: existing[0] === optionId ? [] : [optionId] };
      }
      return {
        ...current,
        [stepId]: existing.includes(optionId)
          ? existing.filter((id) => id !== optionId)
          : [...existing, optionId],
      };
    });
  };

  const step = STEPS[activeIndex];
  const progress = Math.round(
    (STEPS.filter((s) => (choices[s.id]?.length ?? 0) > 0).length / STEPS.length) * 100,
  );

  const reset = () => {
    setChoices({});
    setActiveIndex(0);
    setPhase("configuring");
    setResult(null);
    setErrors({});
  };

  const validateContact = () => {
    const next: Record<string, string> = {};
    if (contact.fullName.trim().length < 2) next.fullName = "Please enter your name";
    if (contact.organization.trim().length < 2) next.organization = "Organisation is required";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(contact.email)) next.email = "Enter a valid email";
    if (contact.phone.replace(/\D/g, "").length < 7) next.phone = "Enter a reachable number";
    if (!contact.consent) next.consent = "Accept the data-handling notice to continue";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async () => {
    if (!validateContact()) return;
    setSubmitting(true);

    const configurationId = configurationReference();
    const summary = describeBuild(selection, airframe.name);

    const notes = [
      `Custom drone configuration ${configurationId}.`,
      `Airframe: ${airframe.name}.`,
      summary,
      estimate
        ? `Estimate: ${usd(estimate.band.low)}–${usd(estimate.band.high)} · lead ${estimate.leadWeeks} weeks · ${(estimate.massG / 1000).toFixed(1)} kg all-up · ${estimate.enduranceMin} min endurance · ${estimate.rangeKm} km link.`
        : "",
      contact.note ? `Customer note: ${contact.note}` : "",
    ]
      .filter(Boolean)
      .join(" ");

    try {
      const response = await postInquiry({
        inquiryType: "hardware_rfq",
        fullName: contact.fullName.trim(),
        organization: contact.organization.trim(),
        email: contact.email.trim(),
        phone: contact.phone.trim(),
        country: contact.country,
        projectDetails: notes,
        platformInterest: airframe.name,
        procurementModel: "CBU",
        quantity: `${airframe.name} × 1`,
        consent: true,
        source: `${sourcePath} · ${configurationId}`,
        droneBuild: {
          configurationId,
          summary,
          options: choices,
          estimate: estimate
            ? { low: estimate.band.low, high: estimate.band.high, leadWeeks: `${estimate.leadWeeks}` }
            : undefined,
        },
      });
      setResult(response);
      setPhase("sent");
    } catch {
      setResult({
        ok: false,
        reference: "",
        receivedAt: new Date().toISOString(),
        routedTo: "",
        slaHours: 0,
        message: "We could not reach the intake service. Please email sales@ufvsystems.com.",
      });
      setPhase("sent");
    } finally {
      setSubmitting(false);
    }
  };

  const goTo = (index: number) => {
    setActiveIndex(Math.max(0, Math.min(STEPS.length - 1, index)));
    mainRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /* ----------------------------- success --------------------------------- */

  if (phase === "sent") {
    return (
      <div className="border border-emerald/30 bg-emerald-wash/40 p-8 lg:p-12">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full border border-emerald/40 text-emerald">
            <Check className="size-4" strokeWidth={2.5} aria-hidden="true" />
          </span>
          <p className="font-mono text-[10px] tracking-[0.2em] text-emerald uppercase">
            {result?.ok ? "Configuration logged" : "Needs attention"}
          </p>
        </div>

        <h2 className="mt-5 font-display text-[clamp(1.5rem,1.2rem+1.4vw,2.1rem)] leading-[1.1] font-medium text-ink">
          {result?.ok ? "Your build is with sales engineering." : "We could not submit that."}
        </h2>

        {result?.ok && (
          <dl className="mt-6 grid gap-px border border-border sm:grid-cols-3">
            <div className="bg-surface p-4">
              <dt className="font-mono text-[9px] tracking-[0.18em] text-muted uppercase">
                Reference
              </dt>
              <dd className="mt-1.5 font-mono text-[13px] text-ink">{result.reference}</dd>
            </div>
            <div className="bg-surface p-4">
              <dt className="font-mono text-[9px] tracking-[0.18em] text-muted uppercase">
                Routed to
              </dt>
              <dd className="mt-1.5 text-[12.5px] text-ink">{result.routedTo}</dd>
            </div>
            <div className="bg-surface p-4">
              <dt className="font-mono text-[9px] tracking-[0.18em] text-muted uppercase">
                Response within
              </dt>
              <dd className="mt-1.5 font-mono text-[13px] text-ink">{result.slaHours} h</dd>
            </div>
          </dl>
        )}

        <p className="mt-5 max-w-xl text-[13px] leading-[1.7] text-muted">{result?.message}</p>

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-11 items-center gap-2 border border-border-strong px-5 text-[11px] font-medium tracking-[0.16em] text-ink uppercase transition-colors hover:border-cobalt/60"
          >
            <RotateCcw className="size-3.5" strokeWidth={2} aria-hidden="true" />
            Configure another
          </button>
          <Link
            href={`${basePath}/platforms`}
            className="inline-flex h-11 items-center gap-2 bg-cobalt px-5 text-[11px] font-medium tracking-[0.16em] text-[#06080c] uppercase transition-opacity hover:opacity-90"
          >
            Browse platforms
          </Link>
        </div>
      </div>
    );
  }

  /* ----------------------------- configuring ------------------------------ */

  return (
    <div ref={mainRef} className="scroll-mt-28">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        {/* ---------------------------- main column --------------------------- */}
        <div className="min-w-0 lg:col-span-8">
          {/* Step rail */}
          <div className="rail -mx-1 flex w-[calc(100%+0.5rem)] gap-1 overflow-x-auto px-1 pb-2 lg:w-full lg:flex-wrap lg:overflow-visible">
            {STEPS.map((s, i) => {
              const done = (choices[s.id]?.length ?? 0) > 0;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={i === activeIndex ? "step" : undefined}
                  className={cn(
                    "group flex shrink-0 items-center gap-2 border px-3 py-2 text-left transition-colors",
                    i === activeIndex
                      ? "border-cobalt/60 bg-cobalt/10"
                      : "border-border hover:border-border-strong",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-4 place-items-center rounded-full border font-mono text-[8px]",
                      done
                        ? "border-emerald/60 bg-emerald/15 text-emerald"
                        : i === activeIndex
                          ? "border-cobalt/60 text-cobalt-ink"
                          : "border-border-strong text-muted",
                    )}
                  >
                    {done ? <Check className="size-2.5" strokeWidth={3} /> : i + 1}
                  </span>
                  <span
                    className={cn(
                      "font-mono text-[9px] tracking-[0.12em] whitespace-nowrap uppercase",
                      i === activeIndex ? "text-ink" : "text-muted",
                    )}
                  >
                    {s.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Progress */}
          <div className="mt-4 flex items-center gap-3">
            <div className="h-px flex-1 bg-border">
              <div
                className="meter-fill h-px bg-cobalt"
                style={{ "--meter": progress / 100 } as React.CSSProperties}
              />
            </div>
            <span className="font-mono text-[9px] tracking-[0.16em] text-muted">
              {progress}% configured
            </span>
          </div>

          {/* Active step */}
          <div className="mt-8 border border-border bg-surface">
            <div className="border-b border-border p-6">
              <p className="font-mono text-[9px] tracking-[0.22em] text-cobalt-ink uppercase">
                Step {String(step.index).padStart(2, "0")} / {STEPS.length}
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.3rem,1.1rem+0.8vw,1.7rem)] font-medium tracking-[-0.02em] text-ink">
                {step.title}
              </h2>
              <p className="mt-2 max-w-2xl text-[12.5px] leading-[1.65] text-muted">
                {step.purpose}
              </p>
            </div>

            {/* Airframe step is special: cards, not options */}
            {step.id === "airframe" ? (
              <div className="p-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  {AIRFRAMES.map((frame) => {
                    const active = frame.id === airframeId;
                    return (
                      <button
                        key={frame.id}
                        type="button"
                        onClick={() => changeAirframe(frame.id)}
                        aria-pressed={active}
                        className={cn(
                          "lift border p-4 text-left",
                          active
                            ? "border-cobalt/70 bg-cobalt/[0.07]"
                            : "border-border bg-paper hover:bg-stone/60",
                        )}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-display text-[14px] font-medium text-ink">
                              {frame.name}
                            </p>
                            <p className="mt-0.5 font-mono text-[9px] tracking-[0.16em] text-muted uppercase">
                              {frame.class} · {frame.rotorCounts.join("/")} rotor
                            </p>
                          </div>
                          {active && (
                            <span className="grid size-4 shrink-0 place-items-center rounded-full bg-cobalt text-[#06080c]">
                              <Check className="size-2.5" strokeWidth={3} />
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-[11.5px] leading-[1.55] text-muted">{frame.blurb}</p>
                        <p className="mt-3 border-t border-border pt-2 font-mono text-[10px] text-ink">
                          {usd(frame.basePrice)} · {(frame.mtow / 1000).toFixed(0)} kg MTOW
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* What the selected airframe actually is: one field photograph
                    and the plan view generated from the chosen rotor count. */}
                <div className="mt-6 grid gap-4 border-t border-border pt-5 sm:grid-cols-2">
                  <div className="relative aspect-[4/3] overflow-hidden border border-border bg-paper">
                    <Image
                      src={AIRFRAME_PHOTO[airframe.id]?.url ?? FLEET_PHOTO.url}
                      alt={AIRFRAME_PHOTO[airframe.id]?.alt ?? FLEET_PHOTO.alt}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0a0b0d]/85 to-transparent px-3 pt-8 pb-2 font-mono text-[9px] tracking-[0.16em] text-white/80 uppercase">
                      {airframe.class} class · in service
                    </span>
                  </div>

                  <div className="min-w-0">
                    <p className="font-mono text-[9px] tracking-[0.18em] text-muted uppercase">
                      Selected airframe
                    </p>
                    <p className="mt-1 font-display text-[17px] font-medium text-ink">
                      {airframe.name}
                    </p>
                    <dl className="mt-3 space-y-1.5">
                      {[
                        ["Base price", usd(airframe.basePrice)],
                        ["Empty mass", `${(airframe.baseMass / 1000).toFixed(1)} kg`],
                        ["MTOW", `${(airframe.mtow / 1000).toFixed(1)} kg`],
                        ["Nominal endurance", `${airframe.endurance} min`],
                      ].map(([k, v]) => (
                        <div key={k} className="flex justify-between border-b border-border/60 pb-1">
                          <dt className="text-[11.5px] text-muted">{k}</dt>
                          <dd className="font-mono text-[11px] text-ink">{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            ) : (
              <div
                className="divide-y divide-border"
                role={step.mode === "single" ? "radiogroup" : "group"}
                aria-label={step.title}
              >
                {step.options.map((option) => {
                  const otherChosen = (choices[step.id] ?? []).includes(option.id);
                  const blocked =
                    option.conflicts?.some((c) => selectedIds.includes(c)) ?? false;

                  // One control per option: the whole row is the target, so a
                  // keyboard user gets one tab stop and one state to read.
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role={step.mode === "single" ? "radio" : "checkbox"}
                      aria-checked={otherChosen}
                      disabled={blocked}
                      onClick={() => toggle(step.id, option.id, step.mode)}
                      className={cn(
                        "flex w-full items-start gap-4 p-4 text-left transition-colors sm:p-5",
                        otherChosen ? "bg-cobalt/[0.06]" : "hover:bg-stone/50",
                        blocked && "cursor-not-allowed opacity-45",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "mt-0.5 grid size-5 shrink-0 place-items-center border transition-colors",
                          step.mode === "single" ? "rounded-full" : "rounded-none",
                          otherChosen
                            ? "border-cobalt bg-cobalt text-[#06080c]"
                            : "border-border-strong text-transparent",
                        )}
                      >
                        <Check className="size-3" strokeWidth={3} />
                      </span>

                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                          <span className="font-display text-[13.5px] font-medium text-ink">
                            {option.label}
                          </span>
                          <span className="font-mono text-[11px] text-muted tabular-nums">
                            {option.price === 0 ? "included" : `+ ${usd(option.price)}`}
                          </span>
                        </span>
                        {option.detail && (
                          <span className="mt-1 block text-[11.5px] leading-[1.55] text-muted">
                            {option.detail}
                          </span>
                        )}
                        <span className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
                          {option.mass > 0 && (
                            <span className="font-mono text-[9px] tracking-[0.1em] text-muted/80 uppercase">
                              +{(option.mass / 1000).toFixed(2)} kg
                            </span>
                          )}
                          {option.lead > 0 && (
                            <span className="font-mono text-[9px] tracking-[0.1em] text-amber uppercase">
                              +{option.lead} wks lead
                            </span>
                          )}
                          {blocked && (
                            <span className="font-mono text-[9px] tracking-[0.1em] text-red-400 uppercase">
                              conflicts with a selected option
                            </span>
                          )}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Step footer */}
            <div className="flex items-center justify-between gap-3 border-t border-border p-4">
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                disabled={activeIndex === 0}
                className="inline-flex h-9 items-center gap-2 border border-border px-3.5 font-mono text-[10px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-ink disabled:opacity-30"
              >
                <ArrowLeft className="size-3" strokeWidth={2} aria-hidden="true" />
                Back
              </button>

              <span className="hidden font-mono text-[9px] text-muted sm:block">
                {(choices[step.id]?.length ?? 0) > 0
                  ? `${choices[step.id].length} selected`
                  : step.optional
                    ? "optional"
                    : "nothing selected yet"}
              </span>

              {activeIndex < STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  className="inline-flex h-9 items-center gap-2 bg-cobalt px-4 font-mono text-[10px] tracking-[0.14em] text-[#06080c] uppercase transition-opacity hover:opacity-90"
                >
                  Next
                  <ArrowRight className="size-3" strokeWidth={2.5} aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPhase("review")}
                  className="inline-flex h-9 items-center gap-2 bg-cobalt px-4 font-mono text-[10px] tracking-[0.14em] text-[#06080c] uppercase transition-opacity hover:opacity-90"
                >
                  Review build
                  <ArrowRight className="size-3" strokeWidth={2.5} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Review panel */}
          {phase === "review" && (
            <div className="mt-8 border border-cobalt/40 bg-cobalt/[0.05] p-6 lg:p-8">
              <p className="font-mono text-[9px] tracking-[0.22em] text-cobalt-ink uppercase">
                Review
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.3rem,1.1rem+0.8vw,1.7rem)] font-medium text-ink">
                Confirm the configuration and send it with your details.
              </h2>

              {/* Summary of choices */}
              <dl className="mt-6 divide-y divide-border border-y border-border">
                {STEPS.filter((s) => (choices[s.id]?.length ?? 0) > 0).map((s) => (
                  <div key={s.id} className="flex flex-wrap justify-between gap-2 py-2.5">
                    <dt className="font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
                      {s.shortTitle}
                    </dt>
                    <dd className="max-w-md text-right text-[11.5px] text-ink">
                      {(choices[s.id] ?? [])
                        .map((id) => getOption(id)?.label)
                        .filter(Boolean)
                        .join(", ")}
                    </dd>
                  </div>
                ))}
                <div className="flex justify-between py-2.5">
                  <dt className="font-mono text-[9px] tracking-[0.14em] text-muted uppercase">
                    Airframe
                  </dt>
                  <dd className="text-[11.5px] text-ink">{airframe.name}</dd>
                </div>
              </dl>

              {/* Blockers stop the submission: a build that cannot be certified
                  should not be quoted as if it could. */}
              {estimate && estimate.blockers.length > 0 && (
                <div className="mt-5 border border-red-500/40 bg-red-500/5 p-4">
                  <p className="flex items-center gap-2 font-mono text-[9px] tracking-[0.16em] text-red-400 uppercase">
                    <ShieldAlert className="size-3.5" strokeWidth={2} aria-hidden="true" />
                    Engineering blockers
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {estimate.blockers.map((b) => (
                      <li key={b} className="text-[11.5px] leading-[1.6] text-muted">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Contact details */}
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {[
                  { key: "fullName", label: "Full name", type: "text", placeholder: "Tanvir Ahmed" },
                  { key: "organization", label: "Organisation", type: "text", placeholder: "Company or ministry" },
                  { key: "email", label: "Work email", type: "email", placeholder: "you@organisation.com" },
                  { key: "phone", label: "Phone", type: "tel", placeholder: "+880 1XXX XXXXXX" },
                ].map((field) => (
                  <div key={field.key}>
                    <label
                      htmlFor={`cfg-${field.key}`}
                      className="font-mono text-[9px] tracking-[0.14em] text-muted uppercase"
                    >
                      {field.label} <span className="text-cobalt">*</span>
                    </label>
                    <input
                      id={`cfg-${field.key}`}
                      type={field.type}
                      placeholder={field.placeholder}
                      value={contact[field.key as keyof typeof contact] as string}
                      onChange={(e) => setContact({ ...contact, [field.key]: e.target.value })}
                      aria-invalid={!!errors[field.key]}
                      aria-describedby={errors[field.key] ? `cfg-${field.key}-err` : undefined}
                      className={cn(
                        "mt-1.5 w-full border bg-paper px-3 py-2 text-[13px] text-ink placeholder:text-muted/50 focus:border-cobalt focus:outline-none",
                        errors[field.key] ? "border-red-500/60" : "border-border-strong",
                      )}
                    />
                    {errors[field.key] && (
                      <p id={`cfg-${field.key}-err`} className="mt-1 text-[10.5px] text-red-400">
                        {errors[field.key]}
                      </p>
                    )}
                  </div>
                ))}

                <div className="sm:col-span-2">
                  <label
                    htmlFor="cfg-note"
                    className="font-mono text-[9px] tracking-[0.14em] text-muted uppercase"
                  >
                    Operating context (optional)
                  </label>
                  <textarea
                    id="cfg-note"
                    rows={3}
                    placeholder="Where will it fly, what season, what does a normal mission day look like?"
                    value={contact.note}
                    onChange={(e) => setContact({ ...contact, note: e.target.value })}
                    className="mt-1.5 w-full resize-y border border-border-strong bg-paper px-3 py-2 text-[13px] text-ink placeholder:text-muted/50 focus:border-cobalt focus:outline-none"
                  />
                </div>
              </div>

              <label className="mt-4 flex items-start gap-2.5">
                <input
                  type="checkbox"
                  checked={contact.consent}
                  onChange={(e) => setContact({ ...contact, consent: e.target.checked })}
                  className="mt-0.5 size-4 shrink-0 accent-cobalt"
                  aria-invalid={!!errors.consent}
                />
                <span className="text-[11px] leading-[1.55] text-muted">
                  I accept that this configuration and my contact details will be recorded for the
                  purpose of preparing a quotation.
                  {errors.consent && <span className="ml-1 text-red-400">({errors.consent})</span>}
                </span>
              </label>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={submit}
                  disabled={submitting || (estimate?.blockers.length ?? 0) > 0}
                  className="inline-flex h-11 items-center gap-2 bg-cobalt px-6 text-[11px] font-semibold tracking-[0.16em] text-[#06080c] uppercase transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
                  {submitting ? "Sending…" : "Send configuration"}
                </button>
                <button
                  type="button"
                  onClick={() => setPhase("configuring")}
                  className="inline-flex h-11 items-center gap-2 border border-border-strong px-5 text-[11px] tracking-[0.16em] text-muted uppercase transition-colors hover:text-ink"
                >
                  Keep editing
                </button>
                {(estimate?.blockers.length ?? 0) > 0 && (
                  <span className="font-mono text-[9px] tracking-[0.12em] text-red-400 uppercase">
                    Resolve blockers to send
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ---------------------------- live summary -------------------------- */}
        <aside className="min-w-0 lg:col-span-4">
          <div className="sticky top-24 border border-border bg-surface">
            <div className="border-b border-border p-5">
              <p className="font-mono text-[9px] tracking-[0.22em] text-cobalt-ink uppercase">
                Live build
              </p>
              <p className="mt-1.5 font-display text-[16px] font-medium text-ink">
                {airframe.name}
              </p>
            </div>

            {/* Airframe plan, echoing the rotor count */}
            <div className="border-b border-border p-3">
              <div className="aspect-square w-full">
                <AirframePlan
                  rotors={Number(
                    (choices["rotorCount"]?.[0] ?? "rc-4").replace("rc-", "").split("-")[0],
                  )}
                  label={`${airframe.name} plan view, ${choices["rotorCount"]?.[0] ?? "quad"} configuration`}
                />
              </div>
            </div>

            <div className="space-y-4 p-5">
              {estimate && (
                <>
                  <MassEnvelope
                    massG={estimate.massG}
                    mtowG={estimate.mtowG}
                    payloadG={estimate.payloadG}
                  />

                  <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-border pt-4">
                    {[
                      ["Endurance", `${estimate.enduranceMin} min`],
                      ["Link range", `${estimate.rangeKm} km`],
                      ["Payload", `${(estimate.payloadG / 1000).toFixed(1)} kg`],
                      ["Lead time", `${estimate.leadWeeks} wks`],
                    ].map(([k, v]) => (
                      <div key={k}>
                        <dt className="font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">
                          {k}
                        </dt>
                        <dd className="mt-0.5 font-mono text-[12px] text-ink tabular-nums">{v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="border-t border-border pt-4">
                    <p className="font-mono text-[8.5px] tracking-[0.14em] text-muted uppercase">
                      Estimated programme
                    </p>
                    <p className="mt-1 font-display text-[20px] leading-none font-medium text-ink">
                      {usd(estimate.band.low)}
                      <span className="text-muted"> – </span>
                      {usd(estimate.band.high)}
                    </p>
                    <p className="mt-1.5 text-[10.5px] leading-[1.5] text-muted">
                      Indicative band, ex-works Gazipur, before certification and freight.
                    </p>
                  </div>

                  {/* Warnings */}
                  {estimate.warnings.length > 0 && (
                    <div className="border-t border-border pt-4">
                      <p className="flex items-center gap-1.5 font-mono text-[8.5px] tracking-[0.14em] text-amber uppercase">
                        <AlertTriangle className="size-3" strokeWidth={2} aria-hidden="true" />
                        Engineering notes
                      </p>
                      <ul className="mt-2 space-y-1.5">
                        {estimate.warnings.slice(0, 4).map((w) => (
                          <li key={w} className="text-[10.5px] leading-[1.5] text-muted">
                            {w}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {estimate.blockers.length > 0 && (
                    <div className="border-t border-border pt-4">
                      <p className="flex items-center gap-1.5 font-mono text-[8.5px] tracking-[0.14em] text-red-400 uppercase">
                        <ShieldAlert className="size-3" strokeWidth={2} aria-hidden="true" />
                        Blocker
                      </p>
                      <p className="mt-2 text-[10.5px] leading-[1.5] text-muted">
                        {estimate.blockers[0]}
                      </p>
                    </div>
                  )}
                </>
              )}

              <div className="flex items-center justify-between border-t border-border pt-4">
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.14em] text-muted uppercase transition-colors hover:text-ink"
                >
                  <RotateCcw className="size-3" strokeWidth={2} aria-hidden="true" />
                  Reset
                </button>
                <span className="font-mono text-[9px] tracking-[0.12em] text-muted">
                  {selectedIds.length} option{selectedIds.length === 1 ? "" : "s"}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
