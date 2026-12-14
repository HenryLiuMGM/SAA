import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Blob, Floating } from "@/components/motion/floating";
import { EnquireBand } from "@/components/site/enquire-band";
import { ProgrammesExplorer } from "@/components/site/programmes/programmes-explorer";
import { Sparkle } from "@/components/site/seal";
import { lorem } from "@/lib/design";
import { logInfo } from "@/lib/logger";
import { programmeCategories, programmes } from "@/lib/programmes";
import { ourProgrammesSeo, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(ourProgrammesSeo, "/our-programmes");

export default function OurProgrammesPage() {
  logInfo("our-programmes.view", { count: programmes.length });

  return (
    <>
      <section className="mesh-hero fade-bottom relative isolate overflow-hidden pt-[calc(var(--header-h)+40px)] pb-10 sm:pb-14">
        <Blob className="-top-24 right-[-10%] size-[520px] opacity-70" color="var(--coral)" speed={-90} />
        <Blob className="top-1/2 -left-40 size-[420px]" color="var(--petal)" speed={-40} driftDelay={-5} />
        <div className="shell relative">
          <p className="kicker">
            {programmes.length} programmes, {programmeCategories.length} pathways
          </p>
          <h1 className="mt-6 max-w-[13ch] text-cocoa">Find your learning pathway</h1>
          <p className="lede mt-6">{lorem.long}</p>
          <Floating className="top-6 right-0 hidden lg:block" speed={-70} drift={14}>
            <span className="sticker sticker--red text-[17px]" style={{ "--tilt": "6deg" } as CSSProperties}>
              <Sparkle className="size-4" />
              New for 2027
            </span>
          </Floating>
        </div>
      </section>

      <section aria-label="Programmes" className="shell pb-20 sm:pb-28">
        <ProgrammesExplorer />
      </section>

      <EnquireBand />
    </>
  );
}
