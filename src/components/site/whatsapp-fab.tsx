"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, getProgrammeFromSearchParams } from "@/lib/enquiry";
import { logError, logInfo } from "@/lib/logger";
import { cn } from "@/lib/utils";

/**
 * Round WhatsApp shortcut. Stays out of the way on the first screen and
 * wherever the page already shows contact details ([data-contact-area]).
 */
export function WhatsAppFab() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const programme = getProgrammeFromSearchParams(searchParams) ?? null;
  const [scrolled, setScrolled] = useState(false);
  const [nearContact, setNearContact] = useState(false);

  const href = useMemo(() => {
    try {
      return buildWhatsAppUrl({ programme });
    } catch (error) {
      logError("WhatsAppFab.buildUrl", error);
      return "/contact-us";
    }
  }, [programme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const inView = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) inView.add(entry.target);
        else inView.delete(entry.target);
      }
      setNearContact(inView.size > 0);
    });
    document
      .querySelectorAll("[data-contact-area], footer")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);

  const shown = scrolled && !nearContact;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => logInfo("WhatsAppFab.click", { programme })}
      className={cn(
        "fixed right-4 bottom-4 z-50 grid size-14 place-items-center rounded-full bg-[#1fa855] text-white shadow-[0_16px_32px_-14px_rgba(10,80,40,0.6)] transition-[transform,opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-4 focus-visible:ring-[#1fa855]/40 focus-visible:outline-none motion-reduce:transition-none sm:right-6 sm:bottom-6",
        shown ? "hover:scale-105 active:scale-95" : "invisible translate-y-6 opacity-0",
      )}
      aria-label="WhatsApp us"
      data-track-location="whatsapp-fab"
    >
      <MessageCircle className="size-6" aria-hidden />
    </a>
  );
}
