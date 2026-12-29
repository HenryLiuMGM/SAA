"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  META_PIXEL_ID,
  trackMetaPageView,
  trackWhatsAppClick,
  WHATSAPP_LINK_SELECTOR,
} from "@/lib/analytics";

/**
 * Meta Pixel base code + PageView on client-side navigations, and a single
 * delegated listener that tracks every WhatsApp link on the site (FAB, footer,
 * enquiry form, contact block) without wiring each one by hand.
 */
export function SiteAnalytics() {
  const pathname = usePathname();
  const firstView = useRef(true);

  // Base code fires the first PageView; only re-fire on in-app navigation.
  useEffect(() => {
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    trackMetaPageView();
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const link = target.closest<HTMLAnchorElement>(WHATSAPP_LINK_SELECTOR);
      if (!link) return;
      const container = link.closest(
        "[data-track-location], section[id], footer, header",
      );
      const location =
        container?.getAttribute("data-track-location") ||
        container?.id ||
        container?.tagName.toLowerCase() ||
        window.location.pathname;
      trackWhatsAppClick({ url: link.href, location });
    }

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!META_PIXEL_ID) return null;

  // The stub queues events straight away; Meta's larger file downloads once the
  // page has loaded, so it doesn't hold up the free trial page on phones.
  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f){if(f.fbq)return;var n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[]}(window);fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
      </Script>
      <Script src="https://connect.facebook.net/en_US/fbevents.js" strategy="lazyOnload" />
    </>
  );
}
