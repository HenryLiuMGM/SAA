"use client";

import Link from "next/link";
import { useActionState, useMemo } from "react";
import { submitEnquiry } from "@/app/actions/enquiry";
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
};

export function EnquiryForm({
  source,
  programme,
  className,
  title = "Send an enquiry",
  description = "Share a little about the learner and how we can reach you. A child’s full name is not required for an initial enquiry.",
}: EnquiryFormProps) {
  const [state, formAction, pending] = useActionState(
    submitEnquiry,
    enquiryInitialState,
  );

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
      return "/contact-us";
    }
  }, [programme, state.programme, state.status]);

  if (state.status === "success") {
    return (
      <div
        className={cn(
          "rounded-xl border border-border bg-background p-6 sm:p-8",
          className,
        )}
        role="status"
        aria-live="polite"
      >
        <h2 className="mb-3 font-heading text-[25px] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground">
          Enquiry received
        </h2>
        <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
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
          >
            Continue on WhatsApp
          </Button>
          <Button
            render={<Link href="/our-programmes" />}
            nativeButton={false}
            variant="outline"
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
        "rounded-xl border border-border bg-background p-6 sm:p-8",
        className,
      )}
    >
      <h2 className="mb-2 font-heading text-[25px] font-semibold leading-[1.22] tracking-[-0.04em] text-foreground">
        {title}
      </h2>
      <p className="mb-6 text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>

      <form
        action={formAction}
        className="space-y-4"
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
          <Label htmlFor={`enquirerName-${source}`}>Your name</Label>
          <Input
            id={`enquirerName-${source}`}
            name="enquirerName"
            autoComplete="name"
            required
            maxLength={80}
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
              className="text-xs text-destructive"
            >
              {state.fieldErrors.enquirerName}
            </p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor={`contactMethod-${source}`}>Contact method</Label>
            <Select
              id={`contactMethod-${source}`}
              name="contactMethod"
              required
              defaultValue="WhatsApp"
              aria-invalid={Boolean(state.fieldErrors?.contactMethod)}
            >
              {contactMethodOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </Select>
            {state.fieldErrors?.contactMethod ? (
              <p className="text-xs text-destructive">
                {state.fieldErrors.contactMethod}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor={`contactDetails-${source}`}>Contact details</Label>
            <Input
              id={`contactDetails-${source}`}
              name="contactDetails"
              required
              maxLength={120}
              placeholder="Number or email"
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
                className="text-xs text-destructive"
              >
                {state.fieldErrors.contactDetails}
              </p>
            ) : null}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor={`learnerStage-${source}`}>
            Learner age or stage
          </Label>
          <Select
            id={`learnerStage-${source}`}
            name="learnerStage"
            required
            defaultValue=""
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
            <p className="text-xs text-destructive">
              {state.fieldErrors.learnerStage}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor={`programme-${source}`}>Programme of interest</Label>
          <Select
            id={`programme-${source}`}
            name="programme"
            required
            defaultValue={defaultProgramme}
            aria-invalid={Boolean(state.fieldErrors?.programme)}
          >
            {programmeChoices.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
          {state.fieldErrors?.programme ? (
            <p className="text-xs text-destructive">
              {state.fieldErrors.programme}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor={`message-${source}`}>
            Message <span className="font-normal text-muted-foreground">(optional)</span>
          </Label>
          <Textarea
            id={`message-${source}`}
            name="message"
            maxLength={1000}
            placeholder="Tell us about goals, timetable preferences or questions."
            aria-invalid={Boolean(state.fieldErrors?.message)}
          />
          {state.fieldErrors?.message ? (
            <p className="text-xs text-destructive">{state.fieldErrors.message}</p>
          ) : null}
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          By sending this enquiry, you agree we may use these details to respond
          about programmes at Speech Academy Asia Upper Thomson. Read our{" "}
          <Link href="/privacy" className="font-medium text-primary hover:underline">
            Privacy Notice
          </Link>
          . Marketing updates are optional and kept separate from this enquiry.
        </p>

        {state.status === "error" && state.message ? (
          <p className="rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive" role="alert">
            {state.message}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button type="submit" disabled={pending} size="lg">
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
            variant="outline"
            size="lg"
          >
            WhatsApp Us
          </Button>
        </div>
      </form>
    </div>
  );
}
