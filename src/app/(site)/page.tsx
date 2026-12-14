import type { Metadata } from "next";
import { GettingStarted } from "@/components/site/home/getting-started";
import { HomeContact } from "@/components/site/home/home-contact";
import { HomeHero } from "@/components/site/home/home-hero";
import { HomeProgrammes } from "@/components/site/home/home-programmes";
import { InsideCentre } from "@/components/site/home/inside-centre";
import { programmeCategories } from "@/lib/homepage";
import { logInfo } from "@/lib/logger";
import { homeSeo, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(homeSeo, "/");

export default function HomePage() {
  logInfo("home.view", {
    categoryCount: programmeCategories.length,
    layout: "editions-c",
  });

  return (
    <>
      <HomeHero />
      <HomeProgrammes />
      <GettingStarted />
      <InsideCentre />
      <HomeContact />
    </>
  );
}
