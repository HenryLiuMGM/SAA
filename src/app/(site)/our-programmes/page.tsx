import type { Metadata } from "next";
import { PageTransition } from "@/components/editorial/page-transition";
import { ProgrammesPage } from "@/components/editorial/programmes-page";
import { JsonLd } from "@/components/site/json-ld";
import { logInfo } from "@/lib/logger";
import { programmes } from "@/lib/programmes";
import { ourProgrammesSeo, pageMetadata } from "@/lib/seo";
import { courseListJsonLd } from "@/lib/structured-data";

export const metadata: Metadata = pageMetadata(ourProgrammesSeo, "/our-programmes");

export default function OurProgrammesPage() {
  logInfo("our-programmes.view", { programmeCount: programmes.length });

  return (
    <>
      <JsonLd data={courseListJsonLd()} />
      <PageTransition>
        <ProgrammesPage />
      </PageTransition>
    </>
  );
}
