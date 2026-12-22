import { logError } from "@/lib/logger";
import { siteConfig } from "@/lib/site";

export type EnquiryContext = {
  programme?: string | null;
  message?: string | null;
};

function sanitizeProgramme(programme?: string | null): string | undefined {
  if (programme == null) return undefined;

  const trimmed = programme.trim();
  if (!trimmed) return undefined;

  if (trimmed.length > 120) {
    logError("enquiry.sanitizeProgramme", new Error("Programme name too long"), {
      length: trimmed.length,
    });
    return trimmed.slice(0, 120);
  }

  return trimmed;
}

/**
 * Contact CTA target: the Contact Us page, carrying programme context in the
 * query string so the enquiry form can preselect it.
 */
export function buildContactHref(context: EnquiryContext = {}): string {
  try {
    const programme = sanitizeProgramme(context.programme);
    if (!programme) return "/contact-us";
    return `/contact-us?programme=${encodeURIComponent(programme)}`;
  } catch (error) {
    logError("enquiry.buildContactHref", error, { context });
    return "/contact-us";
  }
}

/**
 * Build a WhatsApp deep link with programme context in the prefilled message.
 */
export function buildWhatsAppUrl(context: EnquiryContext = {}): string {
  try {
    const phone = siteConfig.contact.whatsappE164;
    if (!phone) {
      logError(
        "enquiry.buildWhatsAppUrl",
        new Error("WhatsApp number missing from site config"),
      );
      return buildContactHref(context);
    }

    const programme = sanitizeProgramme(context.programme);
    const customMessage = context.message?.trim();

    let text =
      customMessage ||
      "Hello! I would like to enquire about programmes at Speech Academy Asia Upper Thomson.";

    if (programme && !customMessage) {
      text = `Hello! I would like to enquire about "${programme}" at Speech Academy Asia Upper Thomson.`;
    } else if (programme && customMessage) {
      text = `${customMessage} (Programme: ${programme})`;
    }

    return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
  } catch (error) {
    logError("enquiry.buildWhatsAppUrl", error, { context });
    return buildContactHref(context);
  }
}

export function getProgrammeFromSearchParams(
  searchParams: Record<string, string | string[] | undefined> | URLSearchParams,
): string | undefined {
  try {
    let raw: string | string[] | undefined | null;

    if (searchParams instanceof URLSearchParams) {
      raw = searchParams.get("programme");
    } else {
      raw = searchParams.programme;
    }

    const value = Array.isArray(raw) ? raw[0] : raw;
    return sanitizeProgramme(value);
  } catch (error) {
    logError("enquiry.getProgrammeFromSearchParams", error);
    return undefined;
  }
}
