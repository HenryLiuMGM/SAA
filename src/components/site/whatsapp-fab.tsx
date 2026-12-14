"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, getProgrammeFromSearchParams } from "@/lib/enquiry";
import { logError, logInfo } from "@/lib/logger";
import { cn } from "@/lib/utils";

type WhatsAppFabProps = {
  className?: string;
  programme?: string | null;
};

export function WhatsAppFab({ className, programme }: WhatsAppFabProps) {
  const searchParams = useSearchParams();

  const href = useMemo(() => {
    try {
      const fromQuery = getProgrammeFromSearchParams(searchParams);
      return buildWhatsAppUrl({ programme: programme ?? fromQuery });
    } catch (error) {
      logError("WhatsAppFab.buildUrl", error);
      return "/#contact";
    }
  }, [programme, searchParams]);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        logInfo("WhatsAppFab.click", {
          programme: programme ?? getProgrammeFromSearchParams(searchParams) ?? null,
        });
      }}
      className={cn(
        "fixed right-4 bottom-4 z-50 inline-flex h-14 min-h-14 items-center gap-2 rounded-full bg-[#25D366] px-4 font-heading text-[15px] font-semibold text-white shadow-[0_16px_32px_-14px_rgba(10,80,40,0.6)] transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 sm:right-6 sm:bottom-6 sm:px-5",
        className,
      )}
      aria-label="WhatsApp Us"
      data-track-location="whatsapp-fab"
    >
      <MessageCircle className="size-6" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
