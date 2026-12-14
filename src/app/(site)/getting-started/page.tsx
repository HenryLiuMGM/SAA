import type { Metadata } from "next";
import { GettingStartedPage } from "@/components/editorial/getting-started-page";
import { PageTransition } from "@/components/editorial/page-transition";
import { logInfo } from "@/lib/logger";
import { gettingStartedSeo, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(gettingStartedSeo, "/getting-started");

export default function Page() {
  logInfo("getting-started.view", {});

  return (
    <PageTransition>
      <GettingStartedPage />
    </PageTransition>
  );
}
