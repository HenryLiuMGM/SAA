"use server";

import {
  enquiryInitialState,
  parseEnquiryFormData,
  readSubmittedValues,
  type EnquiryActionState,
} from "@/lib/enquiry-form";
import { sendEnquiryEmail } from "@/lib/enquiry-mailer";
import { logError, logInfo } from "@/lib/logger";

/**
 * Shared enquiry submission for every page with an enquiry form.
 * Validates, logs the lead, then emails it to the centre (see enquiry-mailer).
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
        values: readSubmittedValues(formData),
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

    // Structured lead record — also the fallback if email delivery fails.
    logInfo("enquiry.lead", lead);

    try {
      const { messageId } = await sendEnquiryEmail(parsed.values);
      logInfo("enquiry.delivery.sent", { messageId });
    } catch (error) {
      logError("enquiry.delivery.failed", error, { source: lead.source });
      return {
        status: "error",
        message:
          "Sorry, we couldn't send your enquiry just now. Please message us on WhatsApp and we'll get back to you.",
        values: readSubmittedValues(formData),
      };
    }

    return {
      status: "success",
      delivered: true,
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
