import type { Metadata } from "next";
import { InsideStoryPage } from "@/components/editorial/inside-story-page";
import { PageTransition } from "@/components/editorial/page-transition";
import { logInfo } from "@/lib/logger";
import { insideStorySeo, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(insideStorySeo, "/the-inside-story");

export default function Page() {
  logInfo("the-inside-story.view", {});

  return (
    <PageTransition>
      <InsideStoryPage />
    </PageTransition>
  );
}
