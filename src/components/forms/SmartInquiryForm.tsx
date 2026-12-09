"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { inquirySchema, type InquirySchemaInput } from "@/lib/inquirySchema";
import { postInquiry } from "@/lib/inquiryClient";
import { coreFieldOrder, fieldRegistry, type FieldConfig } from "@/components/forms/fields";
import type {
  InquiryDefinition,
  InquiryFieldKey,
  InquiryResponse,
  InquiryType,
} from "@/types/cms";

const inputBase =
  "w-full rounded-md border bg-surface px-3.5 py-2.5 text-[13.5px] text-ink transition-colors placeholder:text-muted focus:border-cobalt focus:outline-none focus:ring-2 focus:ring-cobalt/12";

function FieldControl({
  config,
  error,
  registered,
}: {
  config: FieldConfig;
  error?: string;
  registered: ReturnType<ReturnType<typeof useForm<InquirySchemaInput>>["register"]>;
}) {
  const id = `field-${config.key}`;
  const describedBy = error ? `${id}-error` : config.hint ? `${id}-hint` : undefined;
  const errorRing = error ? "border-red-400 focus:border-red-500 focus:ring-red-100" : "border-border-strong";

  if (config.type === "checkbox") {
    return (
      <div className="pt-1">
        <label htmlFor={id} className="flex cursor-pointer items-start gap-2.5">
          <input
            id={id}
            type="checkbox"
            aria-invalid={!!error}
            aria-describedby={describedBy}
            className="mt-0.5 size-4 shrink-0 rounded border-border-strong text-cobalt accent-cobalt focus:ring-cobalt/20"
            {...registered}
          />
          <span className="text-[12px] leading-relaxed text-muted">
            {config.label}{" "}
            <span className="text-muted">
              Data is held under our retention policy and never sold or shared with third parties.
            </span>
          </span>
        </label>
        {error && (
          <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1 text-[11.5px] text-red-600">
            <AlertCircle className="size-3" strokeWidth={2.4} aria-hidden="true" />
            {error}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className={cn(config.colSpan === 2 && "sm:col-span-2")}>
      <label htmlFor={id} className="mb-1.5 block text-[11.5px] font-semibold text-ink">
        {config.label}
        {config.required ? (
          <span className="ml-0.5 text-cobalt-ink" aria-hidden="true">
            *
          </span>
        ) : (
          <span className="ml-1.5 font-normal text-muted/90">optional</span>
        )}
      </label>

      {config.type === "textarea" ? (
        <textarea
          id={id}
          rows={4}
          placeholder={config.placeholder}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={cn(inputBase, errorRing, "resize-y leading-relaxed")}
          {...registered}
        />
      ) : config.type === "select" ? (
        <select
          id={id}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={cn(inputBase, errorRing, "appearance-none bg-[length:14px] pr-9")}
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23475569' stroke-width='2' stroke-linecap='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "right 0.75rem center",
          }}
          {...registered}
        >
          <option value="">Select…</option>
          {config.options?.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={id}
          type={config.type}
          placeholder={config.placeholder}
          inputMode={config.type === "tel" ? "tel" : undefined}
          autoComplete={
            config.key === "email"
              ? "email"
              : config.key === "phone"
                ? "tel"
                : config.key === "fullName"
                  ? "name"
                  : config.key === "organization"
                    ? "organization"
                    : undefined
          }
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={cn(inputBase, errorRing)}
          {...registered}
        />
      )}

      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-center gap-1 text-[11.5px] text-red-600">
          <AlertCircle className="size-3" strokeWidth={2.4} aria-hidden="true" />
          {error}
        </p>
      ) : config.hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-[11px] text-muted">
          {config.hint}
        </p>
      ) : null}
    </div>
  );
}

export function SmartInquiryForm({
  definitions,
  defaultIntent = "hardware_rfq",
  defaultPlatform,
  compact = false,
}: {
  definitions: InquiryDefinition[];
  defaultIntent?: InquiryType;
  /** Pre-fill from a product page CTA. */
  defaultPlatform?: string;
  compact?: boolean;
}) {
  const searchParams = useSearchParams();
  const [intent, setIntent] = useState<InquiryType>(() => {
    const param = searchParams.get("intent");
    const match = definitions.find((d) => d.value === param);
    return (match?.value ?? defaultIntent) as InquiryType;
  });
  const [result, setResult] = useState<InquiryResponse | null>(null);
  const [isPending, startTransition] = useTransition();

  const definition = useMemo(
    () => definitions.find((d) => d.value === intent) ?? definitions[0],
    [definitions, intent],
  );

  const {
    register,
    handleSubmit,
    reset,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm<InquirySchemaInput>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      inquiryType: intent,
      consent: false as unknown as true,
      platformInterest: defaultPlatform ?? "",
      country: "Bangladesh",
    },
    mode: "onBlur",
  });

  // Keep the hidden intent field in sync with the segmented selector.
  useEffect(() => {
    clearErrors();
    setResult(null);
  }, [intent, clearErrors]);

  const orderedFields = useMemo<InquiryFieldKey[]>(() => {
    const specific = definition?.fields ?? [];
    const [first, ...rest] = coreFieldOrder;
    const core = rest.filter((k) => k !== "projectDetails" && k !== "consent");
    return [first, ...core, ...specific, "projectDetails", "consent"];
  }, [definition]);

  const onSubmit = async (values: InquirySchemaInput) => {
    setResult(null);
    try {
      const response = await postInquiry({ ...values, inquiryType: intent });
      if (!response.ok) {
        setResult(response);
        if (response.fieldErrors) {
          for (const [field, messages] of Object.entries(response.fieldErrors)) {
            setError(field as keyof InquirySchemaInput, {
              type: "server",
              message: messages[0],
            });
          }
        }
        return;
      }
      startTransition(() => {
        setResult(response);
        reset({
          inquiryType: intent,
          consent: false as unknown as true,
          country: "Bangladesh",
          platformInterest: defaultPlatform ?? "",
        });
      });
    } catch {
      setResult({
        ok: false,
        reference: "",
        receivedAt: new Date().toISOString(),
        routedTo: "",
        slaHours: 0,
        message:
          "We could not reach the inquiry service. Please email sales@ufvsystems.com and we will respond directly.",
      });
    }
  };

  /* ----------------------------- success state ---------------------------- */
  if (result?.ok) {
    return (
      <div className="rounded-lg border border-emerald/25 bg-emerald-wash p-6 sm:p-8">
        <CheckCircle2 className="size-7 text-emerald" strokeWidth={2} aria-hidden="true" />
        <h3 className="mt-4 font-display text-[19px] font-bold text-ink">Inquiry received</h3>
        <p className="mt-2 max-w-lg text-[13.5px] leading-relaxed text-emerald-950/80">
          {result.message}
        </p>
        <dl className="mt-5 grid gap-3 border-t border-emerald/20 pt-4 sm:grid-cols-3">
          <div>
            <dt className="spec text-emerald-900/50">Reference</dt>
            <dd className="mt-1 font-mono text-[13px] font-medium text-ink">{result.reference}</dd>
          </div>
          <div>
            <dt className="spec text-emerald-900/50">Routed to</dt>
            <dd className="mt-1 text-[12.5px] font-medium text-ink">{result.routedTo}</dd>
          </div>
          <div>
            <dt className="spec text-emerald-900/50">Response target</dt>
            <dd className="mt-1 font-mono text-[13px] font-medium text-ink">≤ {result.slaHours} h</dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setResult(null)}
            className="inline-flex h-10 items-center rounded-md border border-emerald/30 bg-surface px-4 text-[12.5px] font-semibold text-ink transition-colors hover:bg-stone"
          >
            Submit another inquiry
          </button>
          <Link
            href="/products"
            className="inline-flex h-10 items-center gap-1.5 px-2 text-[12.5px] font-semibold text-cobalt-ink hover:underline"
          >
            Browse platforms while you wait
            <ArrowRight className="size-3.5" strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  /* -------------------------------- form --------------------------------- */
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
      {/* Intent selector */}
      <fieldset>
        <legend className="mb-2.5 block text-[11.5px] font-semibold text-ink">
          What do you need?
          <span className="ml-0.5 text-cobalt-ink" aria-hidden="true">
            *
          </span>
        </legend>
        <div className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-3">
          {definitions.map((option) => {
            const selected = option.value === intent;
            return (
              <label
                key={option.value}
                className={cn(
                  "cursor-pointer rounded-md border p-3 transition-colors",
                  selected
                    ? "border-cobalt bg-cobalt-wash/60"
                    : "border-border bg-surface hover:border-border-strong hover:bg-paper",
                )}
              >
                <input
                  type="radio"
                  name="inquiry-type"
                  value={option.value}
                  checked={selected}
                  onChange={() => setIntent(option.value)}
                  className="sr-only"
                />
                <span className="flex items-start justify-between gap-2">
                  <span
                    className={cn(
                      "text-[12.5px] leading-snug font-semibold",
                      selected ? "text-cobalt-ink" : "text-ink",
                    )}
                  >
                    {option.shortLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-0.5 grid size-3.5 shrink-0 place-items-center rounded-full border",
                      selected ? "border-cobalt bg-cobalt" : "border-border-strong",
                    )}
                  >
                    {selected && <span className="size-1.5 rounded-full bg-white" />}
                  </span>
                </span>
                <span className="mt-1 block text-[10.5px] leading-snug text-muted">
                  {option.description}
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Dynamic fields */}
      <div className="grid gap-4 sm:grid-cols-2">
        {orderedFields.map((key) => {
          const config = fieldRegistry[key];
          if (!config) return null;
          return (
            <FieldControl
              key={key}
              config={config}
              error={errors[key as keyof typeof errors]?.message as string | undefined}
              registered={register(key as keyof InquirySchemaInput)}
            />
          );
        })}
      </div>

      {/* Routing hint */}
      {definition && (
        <p className="flex items-start gap-2 rounded-md border border-border bg-stone/60 px-3 py-2.5 text-[11.5px] leading-relaxed text-muted">
          <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-emerald" strokeWidth={2.2} aria-hidden="true" />
          <span>
            Routed to <span className="font-semibold text-ink">{definition.routesTo}</span> · response
            target{" "}
            <span className="font-mono text-ink">
              {definition.slaHours <= 24
                ? `${definition.slaHours} hours`
                : `${definition.slaHours / 24} business days`}
            </span>
            .
          </span>
        </p>
      )}

      {/* Global error */}
      {result && !result.ok && (
        <div role="alert" className="rounded-md border border-red-200 bg-red-50 px-3.5 py-3">
          <p className="flex items-start gap-2 text-[12.5px] leading-relaxed text-red-800">
            <AlertCircle className="mt-0.5 size-3.5 shrink-0" strokeWidth={2.4} aria-hidden="true" />
            {result.message}
          </p>
        </div>
      )}

      <div className="flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-[11px] leading-relaxed text-muted/90">
          All UAV sales, imports, exports and flight operations strictly follow CAAB, BTRC and
          Government of Bangladesh approvals.
        </p>
        <button
          type="submit"
          disabled={isSubmitting || isPending}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-md bg-ink px-6 text-[13.5px] font-semibold text-white transition-colors hover:bg-cobalt disabled:opacity-60"
        >
          {isSubmitting || isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" strokeWidth={2.4} aria-hidden="true" />
              Sending
            </>
          ) : (
            <>
              Send inquiry
              <ArrowRight className="size-4" strokeWidth={2.2} aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      {!compact && (
        <p className="text-[10.5px] leading-relaxed text-muted/90">
          We use these details only to route and respond to your inquiry. Requirements are shared
          internally with the responsible division and are not sold or passed to third parties.
        </p>
      )}
    </form>
  );
}
