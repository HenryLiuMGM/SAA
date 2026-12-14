import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Blob, Floating } from "@/components/motion/floating";
import { ArrowChip } from "@/components/site/arrow-chip";
import { EnquireCta } from "@/components/site/enquire-cta";
import { Seal, Sparkle } from "@/components/site/seal";
import { Button } from "@/components/ui/button";
import { lorem, pathwayThemes } from "@/lib/design";
import { homepageCopy } from "@/lib/homepage";
import { programmeCategories } from "@/lib/programmes";

/**
 * Hero: SEO headline + quick pathway finder on the left, a photo collage
 * with drifting stickers on the right. The headline and main photo render
 * statically (no entrance animation) so they never delay LCP.
 */
export function HomeHero() {
  const { hero } = homepageCopy;

  return (
    <section
      id="home"
      className="mesh-hero relative isolate overflow-hidden pt-[calc(var(--header-h)+28px)] pb-16 sm:pb-20 lg:pt-[calc(var(--header-h)+40px)] lg:pb-28"
    >
      <Blob className="-top-24 -left-32 size-[420px]" color="var(--petal)" speed={-60} />
      <Blob className="top-1/3 -right-40 size-[560px] opacity-70" color="var(--rose)" speed={-140} driftDelay={-6} />
      <Blob className="-bottom-40 left-1/3 size-[480px] opacity-60" color="var(--coral)" speed={-40} driftDelay={-3} />

      <div className="shell relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div>
          <p className="kicker">
            <span>
              Speech Academy Asia<span className="max-sm:hidden"> Upper Thomson</span> × M&amp;A Education
            </span>
          </p>
          <h1 className="mt-6 max-w-[14ch] text-[clamp(40px,5.6vw,84px)] text-cocoa">
            {hero.titleBefore}
            {hero.titleEmphasis}
            {hero.titleAfter}
          </h1>
          <p className="lede mt-6">{lorem.medium}</p>

          <div className="mt-8 flex flex-wrap items-center gap-2 sm:gap-3">
            <Button
              render={<Link href="/our-programmes" />}
              nativeButton={false}
              size="lg"
              className="max-sm:gap-2 max-sm:pl-5 max-sm:text-[15px]"
            >
              Explore programmes
              <ArrowChip />
            </Button>
            <EnquireCta label="Enquire" variant="outline" size="lg" className="max-sm:px-4.5 max-sm:text-[15px]" />
          </div>

          <div className="mt-10 max-w-xl">
            <p className="mb-3 text-[14px] font-semibold text-cocoa-soft">Jump to a pathway</p>
            <ul className="flex flex-wrap gap-2">
              {programmeCategories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/our-programmes?pathway=${category.id}`}
                    className="inline-flex h-10 items-center gap-2 rounded-full border border-wine/10 bg-white/80 pr-4 pl-2.5 text-[14px] font-medium text-cocoa shadow-[0_6px_16px_-12px_rgb(126_13_36/0.5)] backdrop-blur transition-[transform,background-color] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:scale-[1.04] hover:bg-white motion-reduce:transition-none"
                  >
                    <span
                      aria-hidden
                      className="size-5 rounded-full ring-2 ring-white"
                      style={{ background: pathwayThemes[category.id].bg }}
                    />
                    {category.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Collage */}
        <div className="relative mx-auto w-full max-w-[560px] lg:mr-0">
          <div className="relative ml-auto aspect-[4/5] w-[86%] overflow-hidden rounded-[40px] bg-rose shadow-[0_40px_80px_-40px_rgb(126_13_36/0.55)] sm:rounded-[48px]">
            <Image
              src="/images/site/confident-classroom-presentation.png"
              alt={hero.image.alt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(max-width: 1024px) 86vw, 480px"
              className="object-cover"
            />
          </div>

          <div className="absolute bottom-[-6%] left-0 w-[46%] rotate-[-5deg] overflow-hidden rounded-[28px] border-[6px] border-white bg-petal shadow-[0_30px_60px_-30px_rgb(126_13_36/0.6)] sm:rounded-[32px]">
            <div className="relative aspect-square">
              <Image
                src="/images/site/vibrant-left.webp"
                alt="Students celebrating with a trophy"
                fill
                sizes="(max-width: 1024px) 40vw, 240px"
                className="object-cover"
              />
            </div>
          </div>

          <Floating className="top-[8%] left-[-2%] sm:left-[2%]" speed={-90} drift={12}>
            <span className="sticker" style={{ "--tilt": "-6deg" } as CSSProperties}>
              <Sparkle className="size-4 text-brand" />
              Ages 18 months to 19
            </span>
          </Floating>
          <Floating className="top-[46%] right-[-3%]" speed={-160} drift={15} driftDelay={-4}>
            <span className="sticker sticker--red" style={{ "--tilt": "5deg" } as CSSProperties}>
              English &amp; 中文
            </span>
          </Floating>
          <Floating className="right-[4%] bottom-[2%]" speed={-60} drift={13} driftDelay={-8}>
            <span className="sticker" style={{ "--tilt": "-3deg" } as CSSProperties}>
              Upper Thomson MRT
            </span>
          </Floating>
          <Floating className="pointer-events-auto -top-6 right-[-2%] hidden sm:block" speed={-40} spin={40} drift={0} decorative={false}>
            <Seal href="/contact-us" label="Contact us" text="Say hello ✦ Come visit ✦ Say hello ✦ " />
          </Floating>
        </div>
      </div>
    </section>
  );
}
