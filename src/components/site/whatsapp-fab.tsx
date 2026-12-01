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
        "fixed bottom-5 right-5 z-50 inline-flex h-12 min-h-12 items-center gap-2 rounded-pill bg-[#25D366] px-4 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(0,0,0,0.12)] transition hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        className,
      )}
      aria-label="WhatsApp Us"
      data-track-location="whatsapp-fab"
    >
      <MessageCircle className="size-5" aria-hidden />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
