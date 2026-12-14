import type { Metadata } from "next";
import Image from "next/image";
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
          <h1 className="mt-6 max-w-[13ch] text-cocoa">Lorem ipsum dolor sit amet.</h1>
          <p className="lede mt-6">{lorem.long}</p>

          {/* Photo discs — desktop only, so phones get straight to the list */}
          <div className="absolute inset-y-0 right-0 hidden w-[420px] lg:block">
            <Floating className="top-0 right-4 size-[300px]" speed={-60} drift={16}>
              <div className="relative size-full overflow-hidden rounded-full border-[8px] border-white bg-petal shadow-[0_40px_80px_-40px_rgb(126_13_36/0.6)]">
                <Image
                  src="/images/site/vibrant-journey-left.webp"
                  alt=""
                  fill
                  loading="eager"
                  sizes="300px"
                  className="object-cover object-[60%_50%]"
                />
              </div>
            </Floating>
            <Floating className="bottom-0 left-0 size-[168px]" speed={-110} drift={13} driftDelay={-5}>
              <div className="relative size-full overflow-hidden rounded-full border-[6px] border-white bg-petal shadow-[0_30px_60px_-30px_rgb(126_13_36/0.6)]">
                <Image
                  src="/images/site/joyful-classroom-presentation.png"
                  alt=""
                  fill
                  loading="eager"
                  sizes="168px"
                  className="object-cover object-[60%_30%]"
                />
              </div>
            </Floating>
            <Floating className="right-0 bottom-6" speed={-160} drift={14} driftDelay={-3}>
              <span className="sticker sticker--red" style={{ "--tilt": "5deg" } as CSSProperties}>
                <Sparkle className="size-4" />
                Ages 18 months to adult
              </span>
            </Floating>
          </div>
        </div>
      </section>

      <section aria-label="Programmes" className="shell pb-20 sm:pb-28">
        <ProgrammesExplorer />
      </section>

      <EnquireBand />
    </>
  );
}
