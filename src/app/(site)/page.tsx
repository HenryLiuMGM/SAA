import type { Metadata } from "next";
import { HomeContact } from "@/components/site/home/home-contact";
import { HomeHero } from "@/components/site/home/home-hero";
import { JourneyStack } from "@/components/site/home/journey-stack";
import { MomentsShowcase } from "@/components/site/home/moments-showcase";
import { PathwaysBento } from "@/components/site/home/pathways-bento";
import { Marquee } from "@/components/site/marquee";
import { programmeCategories } from "@/lib/homepage";
import { logInfo } from "@/lib/logger";
import { homeSeo, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(homeSeo, "/");

const marqueeItems = [
  "Public Speaking",
  "6Sense Mandarin",
  "Junior Literacy",
  "PSLE Oral",
  "DSA Coaching",
  "Trinity Exams",
  "FutureReady Leaders",
  "Marketing Minds",
] as const;

export default function HomePage() {
  logInfo("home.view", {
    categoryCount: programmeCategories.length,
    layout: "editions-c",
  });

  return (
    <>
      <HomeHero />
      <div className="relative z-10 -mt-14 overflow-x-clip py-8">
        <div className="-mx-[4%] rotate-[-1.5deg] bg-brand text-white shadow-[0_20px_40px_-24px_rgb(126_13_36/0.6)]">
          <Marquee items={marqueeItems} />
        </div>
      </div>
      <PathwaysBento />
      <JourneyStack />
      <MomentsShowcase />
      <HomeContact />
    </>
  );
}
