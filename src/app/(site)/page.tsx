import type { Metadata } from "next";
import { HomeImmersive } from "@/components/site/home-immersive";
import { programmeCategories } from "@/lib/homepage";
import { logInfo } from "@/lib/logger";
import { absoluteSeo, homeSeo } from "@/lib/seo";

export const metadata: Metadata = absoluteSeo(homeSeo);

export default function HomePage() {
  logInfo("home.view", {
    categoryCount: programmeCategories.length,
    layout: "immersive-v4",
  });

  return <HomeImmersive />;
}
