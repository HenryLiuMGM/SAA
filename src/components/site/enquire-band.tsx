import type { CSSProperties } from "react";
import { Floating } from "@/components/motion/floating";
import { Reveal } from "@/components/motion/reveal";
import { EnquireCta } from "@/components/site/enquire-cta";
import { Sparkle } from "@/components/site/seal";
import { Button } from "@/components/ui/button";
import { lorem } from "@/lib/design";
import { buildWhatsAppUrl } from "@/lib/enquiry";

/** Closing call-to-action used at the end of programme pages. */
export function EnquireBand({
  title = "Lorem ipsum dolor sit amet elit?",
  programme,
}: {
  title?: string;
  programme?: string;
}) {
  return (
    <section className="pb-20 sm:pb-28">
      <div className="shell">
        <Reveal>
          <div className="mesh-deep relative overflow-hidden rounded-[40px] px-6 py-14 sm:rounded-[56px] sm:px-14 sm:py-20">
            <Floating className="-top-10 right-[8%] text-white/20" speed={-80} spin={60} drift={16}>
              <Sparkle className="size-36 sm:size-48" />
            </Floating>
            <Floating className="right-[22%] bottom-8 hidden md:block" speed={-50} drift={12} driftDelay={-5}>
              <span className="sticker" style={{ "--tilt": "6deg" } as CSSProperties}>
                Say hello
              </span>
            </Floating>
            <div className="relative max-w-2xl">
              <h2 className="text-white">{title}</h2>
              <p className="mt-5 max-w-[48ch] text-[18px] leading-relaxed text-white/85">{lorem.medium}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <EnquireCta
                  programme={programme}
                  label="Enquire now"
                  variant="onBrand"
                  size="lg"
                  withArrow
                />
                <Button
                  render={<a href={buildWhatsAppUrl({ programme })} target="_blank" rel="noopener noreferrer" />}
                  nativeButton={false}
                  variant="onBrandOutline"
                  size="lg"
                >
                  WhatsApp us
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
