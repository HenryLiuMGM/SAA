/**
 * Marketing analytics: Google Tag Manager (GA4 lives inside the container)
 * and Meta Pixel. IDs come from env so staging/preview builds don't pollute
 * production data — set them only on the production deployment.
 *
 *   NEXT_PUBLIC_GTM_ID=GTM-N47FNTHJ
 *   NEXT_PUBLIC_META_PIXEL_ID=919502757264573
 *
 * dataLayer events pushed (configure matching GA4 event tags in GTM):
 *   generate_lead   { lead_source, programme }  — enquiry form submitted OK
 *   whatsapp_click  { link_url, link_location } — any WhatsApp link clicked
 *
 * Meta standard events (Lead / Contact) fire directly from here, so they need
 * no GTM setup.
 */

import { sendGTMEvent } from "@next/third-parties/google";
import { logError } from "@/lib/logger";

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

type Fbq = (...args: unknown[]) => void;

function fbq(...args: unknown[]) {
  if (!META_PIXEL_ID || typeof window === "undefined") return;
  const fn = (window as unknown as { fbq?: Fbq }).fbq;
  fn?.(...args);
}

function pushEvent(payload: Record<string, unknown>) {
  if (!GTM_ID) return;
  sendGTMEvent(payload);
}

/** Matches wa.me, api.whatsapp.com and wa.link short links. */
export const WHATSAPP_LINK_SELECTOR =
  'a[href*="wa.me/"], a[href*="api.whatsapp.com"], a[href*="wa.link/"]';

export function trackLead(details: { source: string; programme?: string | null }) {
  try {
    pushEvent({
      event: "generate_lead",
      lead_source: details.source,
      programme: details.programme ?? null,
    });
    fbq("track", "Lead", {
      content_name: details.programme ?? undefined,
      content_category: details.source,
    });
  } catch (error) {
    logError("analytics.trackLead", error);
  }
}

export function trackWhatsAppClick(details: { url: string; location: string }) {
  try {
    pushEvent({
      event: "whatsapp_click",
      link_url: details.url,
      link_location: details.location,
    });
    fbq("track", "Contact", { content_category: details.location });
  } catch (error) {
    logError("analytics.trackWhatsAppClick", error);
  }
}

export function trackMetaPageView() {
  fbq("track", "PageView");
}
