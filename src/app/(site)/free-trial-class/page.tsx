import type { Metadata } from "next";
import { FreeTrialPage } from "@/components/editorial/free-trial-page";
import { PageTransition } from "@/components/editorial/page-transition";
import { logInfo } from "@/lib/logger";
import { freeTrialSeo, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(freeTrialSeo, "/free-trial-class");

export default function Page() {
  logInfo("free-trial-class.view", {});

  return (
    <PageTransition>
      <FreeTrialPage />
    </PageTransition>
  );
}
