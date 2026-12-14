import Image from "next/image";
import Link from "next/link";
import { EnquireCta } from "@/components/site/enquire-cta";
import { Button } from "@/components/ui/button";
import { lorem } from "@/lib/design";
import { programmes } from "@/lib/programmes";
import { siteConfig } from "@/lib/site";

/**
 * One screen: headline on the left, one big speech-bubble photo on the right.
 * The bubble pops once (CSS only, after the loading screen lifts); everything
 * is visible without JavaScript.
 */
export function HomeHero() {
  return (
    <section id="home" className="mesh-hero flex min-h-svh flex-col pt-[var(--header-h)] lg:h-svh lg:min-h-[560px]">
      <div className="shell grid flex-1 gap-8 pt-4 pb-6 max-lg:grid-rows-[auto_1fr] sm:pb-10 lg:min-h-0 lg:grid-cols-[1fr_1.02fr] lg:items-center lg:gap-14 lg:pt-2 lg:pb-8">
        <div>
          <h1 className="max-w-[12ch] text-[clamp(42px,min(6.2vw,12.4svh),108px)] leading-[0.96] text-cocoa max-sm:max-w-none">
            Lorem ipsum dolor sit amet elit
          </h1>
          <p className="lede mt-[clamp(16px,3svh,28px)] max-w-[44ch]">{lorem.medium}</p>
          <div className="mt-[clamp(20px,4svh,40px)] flex flex-wrap items-center gap-3">
            <Button render={<Link href="/#programmes" />} nativeButton={false} size="lg" className="max-sm:px-6">
              See our programmes
            </Button>
            <EnquireCta label="Enquire" variant="outline" size="lg" className="max-sm:px-6" />
          </div>
          <p className="mt-[clamp(20px,4svh,40px)] text-[15px] leading-relaxed text-cocoa-soft max-lg:hidden">
            {programmes.length} programmes, from 18 months to adult
            <br />
            Nearest MRT: {siteConfig.contact.nearestMrt}
          </p>
        </div>

        <div className="bubble bubble--lg bubble--bl bubble-pop min-h-[300px] lg:h-full lg:min-h-0">
          <Image
            src="/images/site/confident-classroom-presentation.png"
            alt="A young student smiling as she speaks into a microphone in class"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 1024px) 92vw, 50vw"
            className="object-cover object-[46%_22%]"
          />
        </div>
      </div>
    </section>
  );
}
