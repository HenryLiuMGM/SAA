"use client";

import Link from "next/link";
import { useActionState, useEffect, useMemo, useRef } from "react";
import { submitEnquiry } from "@/app/actions/enquiry";
import { Sparkle } from "@/components/editorial/icons";
import { getLenis } from "@/components/editorial/motion-runtime";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  contactMethodOptions,
  enquiryInitialState,
  learnerStageOptions,
  type EnquirySource,
} from "@/lib/enquiry-form";
import { trackLead } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { logError, logInfo } from "@/lib/logger";
import {
  PROGRAMME_NOT_SURE,
  programmeOptions,
  resolveProgrammeOption,
} from "@/lib/programmes";
import { cn } from "@/lib/utils";

type EnquiryFormProps = {
  source: EnquirySource;
  programme?: string | null;
  className?: string;
  title?: string;
  description?: string;
  /** Brand-red panel: white copy, light fields, onBrand buttons */
  tone?: "default" | "brand";
};

export function EnquiryForm({
  source,
  programme,
  className,
  title = "Send an enquiry",
  description = "Share a little about the learner and how we can reach you. A child’s full name is not required for an initial enquiry.",
  tone = "default",
}: EnquiryFormProps) {
  const isBrand = tone === "brand";
  const [state, formAction, pending] = useActionState(
    submitEnquiry,
    enquiryInitialState,
  );

  // React doesn't re-apply a <select>'s defaultValue on update, so the selects
  // below are keyed on these values to remount with the right default.
  const submitted = state.status === "error" ? state.values : undefined;

  // Each successful submission returns a new state object, so this fires once per lead.
  useEffect(() => {
    if (state.status === "success") {
      trackLead({ source, programme: state.programme });
    }
  }, [state, source]);

  // On phones the first invalid field is usually above the fold by the time
  // the button is pressed, so take the visitor (and the keyboard) back to it.
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.status !== "error" || !state.fieldErrors) return;
    const field = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
    if (!field) return;
    field.focus({ preventScroll: true });
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(field, { offset: -window.innerHeight * 0.25, duration: 0.9 });
    else field.scrollIntoView({ block: "center" });
  }, [state]);

  const defaultProgramme = useMemo(() => {
    try {
      return resolveProgrammeOption(programme);
    } catch (error) {
      logError("EnquiryForm.resolveProgramme", error, { programme });
      return PROGRAMME_NOT_SURE;
    }
  }, [programme]);

  const whatsappHref = useMemo(() => {
    try {
      return buildWhatsAppUrl({
        programme:
          state.status === "success"
            ? state.programme
            : (programme ?? undefined),
      });
    } catch (error) {
      logError("EnquiryForm.buildWhatsAppUrl", error, { programme });
      return "https://wa.me/6580167159";
    }
  }, [programme, state.programme, state.status]);

  const fieldClass = isBrand
    ? "border-white/25 bg-white text-foreground placeholder:text-muted-foreground"
    : undefined;
  const labelClass = isBrand ? "text-white" : undefined;
  const helperClass = isBrand ? "text-white/85" : "text-muted-foreground"; // white/85 ≈ 5.2:1 on brand red (AA)
  const headingClass = isBrand ? "text-white" : "text-foreground";
  const linkClass = isBrand
    ? "font-medium text-white underline-offset-4 hover:underline"
    : "font-medium text-primary hover:underline";

  if (state.status === "success") {
    return (
      <div
        className={cn(
          "rounded-[28px] border p-6 sm:p-10",
          isBrand
            ? "border-white/20 bg-brand"
            : "border-line bg-white shadow-[0_40px_90px_-50px_rgba(42,31,34,0.4)]",
          className,
        )}
        role="status"
        aria-live="polite"
      >
        <span
          aria-hidden
          className="mb-6 inline-flex size-14 items-center justify-center rounded-full bg-blush text-brand animate-in zoom-in-50 spin-in-12 duration-700"
        >
          <Sparkle className="size-7" />
        </span>
        <h2
          className={cn(
            "mb-3 font-display text-[clamp(1.75rem,3vw,2.25rem)] font-normal leading-[1.1] tracking-[-0.025em]",
            headingClass,
          )}
        >
          Enquiry received
        </h2>
        <p className={cn("mb-6 text-sm leading-relaxed", helperClass)}>
          {state.message}
        </p>
        <div className="flex flex-wrap gap-3">
          <Button
            render={
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  logInfo("EnquiryForm.successWhatsApp.click", {
                    source,
                    programme: state.programme ?? null,
                  });
                }}
              />
            }
            nativeButton={false}
            variant={isBrand ? "onBrand" : "default"}
          >
            Continue on WhatsApp
          </Button>
          <Button
            render={
              <Link
                href="/our-programmes"
                onClick={() => {
                  logInfo("EnquiryForm.successProgrammes.click", {
                    source,
                    href: "/our-programmes",
                  });
                }}
              />
            }
            nativeButton={false}
            variant={isBrand ? "onBrandOutline" : "outline"}
          >
            Explore Our Programmes
          </Button>
        </div>
      </div>
    );
  }

  const programmeChoices = programmeOptions.includes(
    defaultProgramme as (typeof programmeOptions)[number],
  )
    ? programmeOptions
    : ([defaultProgramme, ...programmeOptions] as string[]);

  return (
    <div
      className={cn(
        "rounded-[28px] border p-6 sm:p-10",
        isBrand
          ? "border-white/20 bg-brand"
          : "border-line bg-white shadow-[0_40px_90px_-50px_rgba(42,31,34,0.4)]",
        className,
      )}
    >
      <h2
        className={cn(
          "mb-3 font-display text-[clamp(1.75rem,3vw,2.25rem)] font-normal leading-[1.1] tracking-[-0.025em]",
          headingClass,
        )}
      >
        {title}
      </h2>
      <p className={cn("mb-8 text-[15px] leading-relaxed", helperClass)}>
        {description}
      </p>

      <form
        ref={formRef}
        action={formAction}
        className="space-y-5"
        noValidate
        onSubmit={() => {
          logInfo("EnquiryForm.submit_attempt", {
            source,
            programme: defaultProgramme,
          });
        }}
      >
        <input type="hidden" name="source" value={source} />

        {/* Honeypot — leave empty */}
        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
          <label htmlFor={`company-${source}`}>Company</label>
          <input
            id={`company-${source}`}
            type="text"
            name="company"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor={`enquirerName-${source}`} className={labelClass}>
            Your name
          </Label>
          <Input
            id={`enquirerName-${source}`}
            name="enquirerName"
            defaultValue={submitted?.enquirerName}
            autoComplete="name"
            required
            maxLength={80}
            className={fieldClass}
            aria-invalid={Boolean(state.fieldErrors?.enquirerName)}
            aria-describedby={
              state.fieldErrors?.enquirerName
                ? `enquirerName-error-${source}`
                : undefined
            }
          />
          {state.fieldErrors?.enquirerName ? (
            <p
              id={`enquirerName-error-${source}`}
              className={cn(
                "text-xs",
                isBrand ? "text-white" : "text-destructive",
              )}
            >
              {state.fieldErrors.enquirerName}
            </p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor={`contactMethod-${source}`} className={labelClass}>
              Contact method
            </Label>
            <Select
              key={`contactMethod-${submitted?.contactMethod ?? ""}`}
              id={`contactMethod-${source}`}
              name="contactMethod"
              required
              defaultValue={submitted?.contactMethod ?? "WhatsApp"}
              className={fieldClass}
              aria-invalid={Boolean(state.fieldErrors?.contactMethod)}
            >
              {contactMethodOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
            {state.fieldErrors?.contactMethod ? (
              <p
                className={cn(
                  "text-xs",
                  isBrand ? "text-white" : "text-destructive",
                )}
              >
                {state.fieldErrors.contactMethod}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor={`contactDetails-${source}`} className={labelClass}>
              Contact details
            </Label>
            <Input
              id={`contactDetails-${source}`}
              name="contactDetails"
              defaultValue={submitted?.contactDetails}
              required
              maxLength={120}
              placeholder="Number or email"
              className={fieldClass}
              aria-invalid={Boolean(state.fieldErrors?.contactDetails)}
              aria-describedby={
                state.fieldErrors?.contactDetails
                  ? `contactDetails-error-${source}`
                  : undefined
              }
            />
            {state.fieldErrors?.contactDetails ? (
              <p
                id={`contactDetails-error-${source}`}
                className={cn(
                  "text-xs",
                  isBrand ? "text-white" : "text-destructive",
                )}
              >
                {state.fieldErrors.contactDetails}
              </p>
            ) : null}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor={`learnerStage-${source}`} className={labelClass}>
            Learner age or stage
          </Label>
          <Select
            key={`learnerStage-${submitted?.learnerStage ?? ""}`}
            id={`learnerStage-${source}`}
            name="learnerStage"
            required
            defaultValue={submitted?.learnerStage ?? ""}
            className={fieldClass}
            aria-invalid={Boolean(state.fieldErrors?.learnerStage)}
          >
            <option value="" disabled>
              Select an option
            </option>
            {learnerStageOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
          {state.fieldErrors?.learnerStage ? (
            <p
              className={cn(
                "text-xs",
                isBrand ? "text-white" : "text-destructive",
              )}
            >
              {state.fieldErrors.learnerStage}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor={`programme-${source}`} className={labelClass}>
            Programme of interest
          </Label>
          <Select
            key={`programme-${submitted?.programme ?? ""}`}
            id={`programme-${source}`}
            name="programme"
            required
            defaultValue={submitted?.programme ?? defaultProgramme}
            className={fieldClass}
            aria-invalid={Boolean(state.fieldErrors?.programme)}
          >
            {programmeChoices.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
          {state.fieldErrors?.programme ? (
            <p
              className={cn(
                "text-xs",
                isBrand ? "text-white" : "text-destructive",
              )}
            >
              {state.fieldErrors.programme}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor={`message-${source}`} className={labelClass}>
            Message{" "}
            <span className={cn("font-normal", helperClass)}>(optional)</span>
          </Label>
          <Textarea
            id={`message-${source}`}
            name="message"
            defaultValue={submitted?.message}
            maxLength={1000}
            placeholder="Tell us about goals, timetable preferences or questions."
            className={fieldClass}
            aria-invalid={Boolean(state.fieldErrors?.message)}
          />
          {state.fieldErrors?.message ? (
            <p
              className={cn(
                "text-xs",
                isBrand ? "text-white" : "text-destructive",
              )}
            >
              {state.fieldErrors.message}
            </p>
          ) : null}
        </div>

        <p className={cn("text-xs leading-relaxed", helperClass)}>
          By sending this enquiry, you agree we may use these details to respond
          about programmes at Speech Academy Asia Upper Thomson. Read our{" "}
          <Link href="/privacy" className={linkClass}>
            Privacy Notice
          </Link>
          . Marketing updates are optional and kept separate from this enquiry.
        </p>

        {state.status === "error" && state.message ? (
          <p
            className={cn(
              "rounded-lg border px-3 py-2 text-sm",
              isBrand
                ? "border-white/40 bg-white/10 text-white"
                : "border-destructive/30 bg-destructive/5 text-destructive",
            )}
            role="alert"
          >
            {state.message}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button
            type="submit"
            disabled={pending}
            size="lg"
            variant={isBrand ? "onBrand" : "default"}
          >
            {pending ? "Sending…" : "Send enquiry"}
          </Button>
          <Button
            render={
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  logInfo("EnquiryForm.whatsApp.click", {
                    source,
                    programme: defaultProgramme,
                  });
                }}
              />
            }
            nativeButton={false}
            variant={isBrand ? "onBrandOutline" : "outline"}
            size="lg"
          >
            WhatsApp Us
          </Button>
        </div>
      </form>
    </div>
  );
}
