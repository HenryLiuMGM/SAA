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
      return "/contact-us";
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
        "fixed right-4 bottom-4 z-50 inline-flex h-12 min-h-12 w-12 items-center justify-center gap-2 rounded-full bg-[#1f9e55] sm:w-auto sm:pr-5 sm:pl-4 text-[14px] font-semibold text-white shadow-[0_18px_40px_-18px_rgba(31,158,85,0.7)] transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:bg-[#188a49] sm:right-6 sm:bottom-6",
        className,
      )}
      aria-label="WhatsApp Us"
      data-track-location="whatsapp-fab"
      data-fab
    >
      <MessageCircle className="size-5" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
