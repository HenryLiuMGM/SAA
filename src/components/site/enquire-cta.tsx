"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { buildContactHref } from "@/lib/enquiry";
import { logError, logInfo } from "@/lib/logger";
import { cn } from "@/lib/utils";

type EnquireCtaProps = {
  programme?: string | null;
  label?: string;
  variant?: "default" | "outline" | "secondary" | "ghost" | "onBrand";
  size?: "default" | "sm" | "lg";
  className?: string;
  /** Runs on click, e.g. to close the mobile menu. */
  onNavigate?: () => void;
};

export function EnquireCta({
  programme,
  label = "Enquire",
  variant = "default",
  size = "default",
  className,
  onNavigate,
}: EnquireCtaProps) {
  let href = "/contact-us#enquire";

  try {
    href = buildContactHref({ programme });
  } catch (error) {
    logError("EnquireCta.buildHref", error, { programme });
  }

  return (
    <Button
      render={
        <Link
          href={href}
          onClick={() => {
            logInfo("EnquireCta.click", {
              programme: programme ?? null,
              href,
            });
            onNavigate?.();
          }}
        />
      }
      nativeButton={false}
      variant={variant}
      size={size}
      className={cn(className)}
    >
      {label}
    </Button>
  );
}
