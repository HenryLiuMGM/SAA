"use server";

import {
  enquiryInitialState,
  parseEnquiryFormData,
  type EnquiryActionState,
} from "@/lib/enquiry-form";
import { logError, logInfo } from "@/lib/logger";

/**
 * Shared enquiry submission for Contact Us and Getting Started.
 * Logs a single lead payload; CRM/email delivery can plug in here later.
 */
export async function submitEnquiry(
  _prevState: EnquiryActionState,
  formData: FormData,
): Promise<EnquiryActionState> {
  try {
    const parsed = parseEnquiryFormData(formData);

    if (parsed.honeypotFilled) {
      logInfo("enquiry.submit.honeypot", { ignored: true });
      return {
        status: "success",
        message:
          "Thank you. We have received your enquiry. Our team will be in touch. You can also continue on WhatsApp if you prefer.",
        programme: "Not sure yet",
      };
    }

    if (!parsed.values) {
      logInfo("enquiry.submit.validation_failed", {
        fields: Object.keys(parsed.fieldErrors ?? {}),
      });
      return {
        status: "error",
        message: "Please check the highlighted fields and try again.",
        fieldErrors: parsed.fieldErrors,
      };
    }

    const lead = {
      ...parsed.values,
      // Child full name is intentionally not collected for initial enquiries.
      receivedAtTimezone: "Asia/Singapore",
    };

    logInfo("enquiry.submit.success", {
      source: lead.source,
      contactMethod: lead.contactMethod,
      learnerStage: lead.learnerStage,
      programme: lead.programme,
      hasMessage: Boolean(lead.message),
      // Avoid logging full contact details / name in shared console sinks by default.
      enquirerNameLength: lead.enquirerName.length,
      contactDetailsLength: lead.contactDetails.length,
    });

    // Structured lead record for operators / future CRM hand-off.
    logInfo("enquiry.lead", lead);

    return {
      status: "success",
      message:
        "Thank you. We have received your enquiry. Our team will be in touch. You can also continue on WhatsApp if you prefer.",
      programme: lead.programme,
    };
  } catch (error) {
    logError("enquiry.submit", error);
    return {
      ...enquiryInitialState,
      status: "error",
      message:
        "Something went wrong while sending your enquiry. Please try again or use WhatsApp.",
    };
  }
}
