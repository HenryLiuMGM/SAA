import { logError } from "@/lib/logger";
import { PROGRAMME_NOT_SURE } from "@/lib/programmes";

export const contactMethodOptions = ["WhatsApp", "Phone", "Email"] as const;
export type ContactMethod = (typeof contactMethodOptions)[number];

export const learnerStageOptions = [
  "Toddler (18 months–2 years)",
  "Preschool / Kindergarten",
  "Primary",
  "Secondary",
  "Junior College / Pre-U",
  "Young adult",
  "Adult",
] as const;
export type LearnerStage = (typeof learnerStageOptions)[number];

export type EnquirySource = "contact-us" | "free-trial-class" | "getting-started" | "homepage";

export type EnquiryFormValues = {
  enquirerName: string;
  contactMethod: ContactMethod;
  contactDetails: string;
  learnerStage: LearnerStage;
  /** Known option or free-text programme context from a deep link */
  programme: string;
  message: string;
  source: EnquirySource;
};

export type EnquiryFieldErrors = Partial<
  Record<keyof EnquiryFormValues, string>
>;

/** What the parent typed, echoed back on error so the form can restore it. */
export type EnquirySubmittedValues = Partial<
  Record<Exclude<keyof EnquiryFormValues, "source">, string>
>;

export type EnquiryActionState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: EnquiryFieldErrors;
  /**
   * React resets a form after its action completes; the form uses these as
   * defaultValues so that reset restores the input instead of wiping it.
   */
  values?: EnquirySubmittedValues;
  /** True only when the enquiry email was sent; conversion tracking relies on it. */
  delivered?: boolean;
  /** Echo submitted programme for WhatsApp follow-up after success */
  programme?: string;
};

export const enquiryInitialState: EnquiryActionState = {
  status: "idle",
  message: "",
};

function asTrimmedString(value: FormDataEntryValue | null): string {
  if (typeof value !== "string") return "";
  return value.trim();
}

function isContactMethod(value: string): value is ContactMethod {
  return (contactMethodOptions as readonly string[]).includes(value);
}

function isLearnerStage(value: string): value is LearnerStage {
  return (learnerStageOptions as readonly string[]).includes(value);
}

function isEnquirySource(value: string): value is EnquirySource {
  return (
    value === "contact-us" ||
    value === "free-trial-class" ||
    value === "getting-started" ||
    value === "homepage"
  );
}

function sanitizeProgrammeValue(value: string): string | undefined {
  const trimmed = value.trim() || PROGRAMME_NOT_SURE;
  if (trimmed.length > 120) return undefined;
  return trimmed;
}

function validateContactDetails(
  method: ContactMethod,
  details: string,
): string | undefined {
  if (!details) return "Please share your contact details.";

  if (method === "Email") {
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details);
    if (!emailOk) return "Enter a valid email address.";
  }

  if (method === "Phone" || method === "WhatsApp") {
    const digits = details.replace(/\D/g, "");
    if (digits.length < 8) {
      return "Enter a valid phone or WhatsApp number.";
    }
  }

  if (details.length > 120) return "Contact details are too long.";
  return undefined;
}

const SUBMITTED_FIELDS = [
  "enquirerName",
  "contactMethod",
  "contactDetails",
  "learnerStage",
  "programme",
  "message",
] as const;

/** Raw submitted values (length-capped) for repopulating the form on error. */
export function readSubmittedValues(formData: FormData): EnquirySubmittedValues {
  const values: EnquirySubmittedValues = {};
  for (const field of SUBMITTED_FIELDS) {
    const raw = formData.get(field);
    if (typeof raw === "string") values[field] = raw.slice(0, 1000);
  }
  return values;
}

/**
 * Parse and validate enquiry FormData for the shared server action.
 */
export function parseEnquiryFormData(formData: FormData): {
  values?: EnquiryFormValues;
  fieldErrors?: EnquiryFieldErrors;
  honeypotFilled: boolean;
} {
  try {
    const honeypotFilled = asTrimmedString(formData.get("company")).length > 0;

    const enquirerName = asTrimmedString(formData.get("enquirerName"));
    const contactMethodRaw = asTrimmedString(formData.get("contactMethod"));
    const contactDetails = asTrimmedString(formData.get("contactDetails"));
    const learnerStageRaw = asTrimmedString(formData.get("learnerStage"));
    const programmeRaw =
      asTrimmedString(formData.get("programme")) || PROGRAMME_NOT_SURE;
    const message = asTrimmedString(formData.get("message"));
    const sourceRaw = asTrimmedString(formData.get("source"));

    const fieldErrors: EnquiryFieldErrors = {};

    if (!enquirerName) {
      fieldErrors.enquirerName = "Please enter your name.";
    } else if (enquirerName.length > 80) {
      fieldErrors.enquirerName = "Name is too long.";
    }

    if (!isContactMethod(contactMethodRaw)) {
      fieldErrors.contactMethod = "Choose a contact method.";
    }

    if (!isLearnerStage(learnerStageRaw)) {
      fieldErrors.learnerStage = "Choose the learner’s age or stage.";
    }

    const programme = sanitizeProgrammeValue(programmeRaw);
    if (!programme) {
      fieldErrors.programme = "Choose a programme of interest.";
    }

    if (!isEnquirySource(sourceRaw)) {
      fieldErrors.source = "Unable to identify the enquiry page.";
    }

    if (message.length > 1000) {
      fieldErrors.message = "Message is too long.";
    }

    if (isContactMethod(contactMethodRaw)) {
      const contactError = validateContactDetails(
        contactMethodRaw,
        contactDetails,
      );
      if (contactError) fieldErrors.contactDetails = contactError;
    } else if (!contactDetails) {
      fieldErrors.contactDetails = "Please share your contact details.";
    }

    if (Object.keys(fieldErrors).length > 0 || !programme) {
      return { fieldErrors, honeypotFilled };
    }

    return {
      honeypotFilled,
      values: {
        enquirerName,
        contactMethod: contactMethodRaw as ContactMethod,
        contactDetails,
        learnerStage: learnerStageRaw as LearnerStage,
        programme,
        message,
        source: sourceRaw as EnquirySource,
      },
    };
  } catch (error) {
    logError("enquiryForm.parseEnquiryFormData", error);
    return {
      honeypotFilled: false,
      fieldErrors: {
        enquirerName: "We could not read the form. Please try again.",
      },
    };
  }
}
