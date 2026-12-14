import { CtaBand } from "@/components/editorial/blocks";
import { LensGallery } from "@/components/editorial/lens-gallery";
import { PageHero } from "@/components/editorial/page-hero";
import { Scribble } from "@/components/editorial/scribble";
import { loremParagraph } from "@/lib/lorem";

export function LensPage() {
  return (
    <>
      <PageHero
        lines={[
          "Through",
          <>
            our{" "}
            <Scribble variant="circle" auto delay={900}>
              lens
            </Scribble>
          </>,
        ]}
        lede={loremParagraph(2, 10)}
        photos={[
          {
            src: "/images/site/vibrant-left.webp",
            alt: "Two learners on stage with their speaking trophies",
            className: "pebble-c top-0 right-0 h-[410px] w-[80%]",
            imageClassName: "object-[50%_30%]",
          },
          {
            src: "/images/site/discover-our-story-3.webp",
            alt: "A row of smiling learners waiting for their turn",
            className:
              "bottom-0 left-0 h-[210px] w-[50%] rounded-[32px] rounded-tl-[110px] border-[6px] border-white",
          },
        ]}
        doodle={{ variant: "burst", className: "top-4 left-[8%] w-20 -rotate-[28deg]" }}
      />

      <LensGallery />

      <CtaBand
        seed={10}
        lines={["Lorem ipsum dolor", <>sit amet <Scribble key="s">elit</Scribble>?</>]}
      />
    </>
  );
}
