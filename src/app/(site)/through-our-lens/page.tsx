import type { Metadata } from "next";
import { LensPage } from "@/components/editorial/lens-page";
import { PageTransition } from "@/components/editorial/page-transition";
import { logInfo } from "@/lib/logger";
import { throughOurLensSeo, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(throughOurLensSeo, "/through-our-lens");

export default function Page() {
  logInfo("through-our-lens.view", {});

  return (
    <PageTransition>
      <LensPage />
    </PageTransition>
  );
}
