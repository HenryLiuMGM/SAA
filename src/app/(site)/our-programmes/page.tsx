import type { Metadata } from "next";
import { EnquireBand } from "@/components/site/enquire-band";
import { ProgrammesExplorer } from "@/components/site/programmes/programmes-explorer";
import { lorem } from "@/lib/design";
import { logInfo } from "@/lib/logger";
import { programmes } from "@/lib/programmes";
import { ourProgrammesSeo, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(ourProgrammesSeo, "/our-programmes");

export default function OurProgrammesPage() {
  logInfo("our-programmes.view", { count: programmes.length });

  return (
    <>
      <section className="mesh-top pt-[calc(var(--header-h)+32px)] pb-8 sm:pt-[calc(var(--header-h)+64px)] sm:pb-14">
        <div className="shell">
          <h1 className="text-cocoa">Our programmes</h1>
          <p className="lede mt-5">{lorem.medium}</p>
        </div>
      </section>

      <section aria-label="Programmes" className="shell pb-16 sm:pb-24">
        <ProgrammesExplorer />
      </section>

      <EnquireBand />
    </>
  );
}
