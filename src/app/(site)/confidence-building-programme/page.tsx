import type { Metadata } from "next";
import { ConfidencePage } from "@/components/editorial/confidence-page";
import { PageTransition } from "@/components/editorial/page-transition";
import { logInfo } from "@/lib/logger";
import { confidenceSeo, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(confidenceSeo, "/confidence-building-programme");

export default function Page() {
  logInfo("confidence-building-programme.view", {});

  return (
    <PageTransition>
      <ConfidencePage />
    </PageTransition>
  );
}
