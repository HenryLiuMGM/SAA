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
    <div className="flex flex-col items-center justify-center px-0 py-24 text-center">
      <h1 className="mb-4 font-heading text-[32px] font-semibold tracking-[-0.04em] text-foreground">
        Something went wrong
      </h1>
      <p className="mb-8 max-w-md text-base text-muted-foreground">
        We could not load the welcome page. Please try again.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Button onClick={reset} size="lg">
          Try again
        </Button>
        <Button
          render={<Link href="/" />}
          nativeButton={false}
          variant="outline"
          size="lg"
        >
          Go home
        </Button>
      </div>
    </div>
  );
}
