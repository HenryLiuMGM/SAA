"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { logError } from "@/lib/logger";

export default function WelcomePageError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logError("welcome-page.error-boundary", error, {
      route: "/welcome-page",
      digest: error.digest,
    });
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6 text-center">
      <h1 className="mb-4 text-[32px] font-semibold text-[#1A1A1A]">
        Something went wrong
      </h1>
      <p className="mb-8 max-w-md text-base text-[#6B7280]">
        We could not load the welcome page. Please try again.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Button
          onClick={reset}
          size="lg"
          className="h-auto rounded-[999px] bg-[#674FA7] px-[18px] py-[10px] text-base font-medium text-white"
        >
          Try again
        </Button>
        <Button
          render={<Link href="/" />}
          nativeButton={false}
          variant="outline"
          size="lg"
          className="h-auto rounded-[999px] border-[#D1D5DB] bg-white px-[18px] py-[10px] text-base font-medium text-[#674FA7]"
        >
          Go home
        </Button>
      </div>
    </div>
  );
}
