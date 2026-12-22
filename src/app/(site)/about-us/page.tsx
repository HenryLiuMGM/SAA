import type { Metadata } from "next";
import { AboutPage } from "@/components/editorial/about-page";
import { PageTransition } from "@/components/editorial/page-transition";
import { logInfo } from "@/lib/logger";
import { aboutSeo, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(aboutSeo, "/about-us");

export default function Page() {
  logInfo("about-us.view", {});

  return (
    <PageTransition>
      <AboutPage />
    </PageTransition>
  );
}
