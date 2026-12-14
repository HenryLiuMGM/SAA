"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { useActionState, useEffect, useMemo } from "react";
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
import { trackLead } from "@/lib/analytics";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { logError, logInfo } from "@/lib/logger";
import { PROGRAMME_NOT_SURE, programmeOptions, resolveProgrammeOption } from "@/lib/programmes";
import { cn } from "@/lib/utils";

type EnquiryFormProps = {
  source: EnquirySource;
  programme?: string | null;
  className?: string;
};

const panelClass =
  "rounded-[28px] bg-white p-6 text-cocoa shadow-[0_30px_60px_-40px_rgb(126_13_36/0.6)] sm:rounded-[36px] sm:p-10";
const errorClass = "text-[14px] text-destructive";

export function EnquiryForm({ source, programme, className }: EnquiryFormProps) {
  const [state, formAction, pending] = useActionState(submitEnquiry, enquiryInitialState);

  // Select reads defaultValue once, so the selects below are keyed on these
  // values to remount with the right default.
  const submitted = state.status === "error" ? state.values : undefined;

  // Each successful submission returns a new state object, so this fires once per lead.
  useEffect(() => {
    if (state.status === "success") {
      trackLead({ source, programme: state.programme });
    }
  }, [state, source]);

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
        programme: state.status === "success" ? state.programme : (programme ?? undefined),
      });
    } catch (error) {
      logError("EnquiryForm.buildWhatsAppUrl", error, { programme });
      return "https://wa.me/6580167159";
    }
  }, [programme, state.programme, state.status]);

  if (state.status === "success") {
    return (
      <motion.div
        initial={{ scale: 0.92, opacity: 0, rotate: -1.5 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 18 }}
        className={cn(panelClass, className)}
        role="status"
        aria-live="polite"
      >
        <h2 className="text-[clamp(28px,2.6vw,36px)] leading-[1.05] text-cocoa">
          Enquiry received
        </h2>
        <p className="mt-3 mb-7 text-[16px] leading-relaxed text-cocoa-soft">{state.message}</p>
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
            variant="outline"
          >
            Explore Our Programmes
          </Button>
        </div>
      </motion.div>
    );
  }

  const programmeChoices = programmeOptions.includes(
    defaultProgramme as (typeof programmeOptions)[number],
  )
    ? programmeOptions
    : ([defaultProgramme, ...programmeOptions] as string[]);

  return (
    <div className={cn(panelClass, className)}>
      <h2 className="text-[clamp(28px,2.6vw,36px)] leading-[1.05] text-cocoa">Send an enquiry</h2>

      <form
        action={formAction}
        className="mt-7 space-y-5"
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
            defaultValue={submitted?.enquirerName}
            autoComplete="name"
            required
            maxLength={80}
            aria-invalid={Boolean(state.fieldErrors?.enquirerName)}
            aria-describedby={
              state.fieldErrors?.enquirerName ? `enquirerName-error-${source}` : undefined
            }
          />
          {state.fieldErrors?.enquirerName ? (
            <p id={`enquirerName-error-${source}`} className={errorClass}>
              {state.fieldErrors.enquirerName}
            </p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor={`contactMethod-${source}`}>Contact method</Label>
            <Select
              key={`contactMethod-${submitted?.contactMethod ?? ""}`}
              id={`contactMethod-${source}`}
              name="contactMethod"
              required
              defaultValue={submitted?.contactMethod ?? "WhatsApp"}
              aria-invalid={Boolean(state.fieldErrors?.contactMethod)}
              options={contactMethodOptions}
              aria-describedby={
                state.fieldErrors?.contactMethod ? `contactMethod-error-${source}` : undefined
              }
            />
            {state.fieldErrors?.contactMethod ? (
              <p id={`contactMethod-error-${source}`} className={errorClass}>
                {state.fieldErrors.contactMethod}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <Label htmlFor={`contactDetails-${source}`}>Contact details</Label>
            <Input
              id={`contactDetails-${source}`}
              name="contactDetails"
              defaultValue={submitted?.contactDetails}
              required
              maxLength={120}
              placeholder="Number or email"
              aria-invalid={Boolean(state.fieldErrors?.contactDetails)}
              aria-describedby={
                state.fieldErrors?.contactDetails ? `contactDetails-error-${source}` : undefined
              }
            />
            {state.fieldErrors?.contactDetails ? (
              <p id={`contactDetails-error-${source}`} className={errorClass}>
                {state.fieldErrors.contactDetails}
              </p>
            ) : null}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor={`learnerStage-${source}`}>Learner age or stage</Label>
          <Select
            key={`learnerStage-${submitted?.learnerStage ?? ""}`}
            id={`learnerStage-${source}`}
            name="learnerStage"
            required
            defaultValue={submitted?.learnerStage ?? ""}
            aria-invalid={Boolean(state.fieldErrors?.learnerStage)}
            options={learnerStageOptions}
            aria-describedby={
              state.fieldErrors?.learnerStage ? `learnerStage-error-${source}` : undefined
            }
          />
          {state.fieldErrors?.learnerStage ? (
            <p id={`learnerStage-error-${source}`} className={errorClass}>
              {state.fieldErrors.learnerStage}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor={`programme-${source}`}>Programme of interest</Label>
          <Select
            key={`programme-${submitted?.programme ?? ""}`}
            id={`programme-${source}`}
            name="programme"
            required
            defaultValue={submitted?.programme ?? defaultProgramme}
            aria-invalid={Boolean(state.fieldErrors?.programme)}
            options={programmeChoices}
            aria-describedby={
              state.fieldErrors?.programme ? `programme-error-${source}` : undefined
            }
          />
          {state.fieldErrors?.programme ? (
            <p id={`programme-error-${source}`} className={errorClass}>
              {state.fieldErrors.programme}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <Label htmlFor={`message-${source}`}>
            Message <span className="font-normal text-cocoa-soft">(optional)</span>
          </Label>
          <Textarea
            id={`message-${source}`}
            name="message"
            defaultValue={submitted?.message}
            maxLength={1000}
            placeholder="Tell us about goals, timetable preferences or questions."
            aria-invalid={Boolean(state.fieldErrors?.message)}
          />
          {state.fieldErrors?.message ? (
            <p className={errorClass}>{state.fieldErrors.message}</p>
          ) : null}
        </div>

        <p className="text-[14px] leading-relaxed text-cocoa-soft">
          By sending this enquiry, you agree we may use these details to respond about programmes at
          Speech Academy Asia Upper Thomson. Read our{" "}
          <Link href="/privacy" className="font-medium text-brand underline underline-offset-4">
            Privacy Notice
          </Link>
          . Marketing updates are optional and kept separate from this enquiry.
        </p>

        {state.status === "error" && state.message ? (
          <p className="text-[15px] font-semibold text-destructive" role="alert">
            {state.message}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2">
          <Button type="submit" disabled={pending} size="lg">
            {pending ? "Sending…" : "Send enquiry"}
          </Button>
          <p className="text-[16px] text-cocoa-soft">
            or{" "}
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="link-line text-brand"
              onClick={() => {
                logInfo("EnquiryForm.whatsApp.click", {
                  source,
                  programme: defaultProgramme,
                });
              }}
            >
              WhatsApp us
            </a>
          </p>
        </div>
      </form>
    </div>
  );
}
