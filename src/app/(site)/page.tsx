import type { Metadata } from "next";
import { HomePage as HomeEditorial } from "@/components/editorial/home-page";
import { PageTransition } from "@/components/editorial/page-transition";
import { programmeCategories } from "@/lib/homepage";
import { logInfo } from "@/lib/logger";
import { homeSeo, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(homeSeo, "/");

export default function HomePage() {
  logInfo("home.view", {
    categoryCount: programmeCategories.length,
    layout: "editorial-a",
  });

  return (
    <PageTransition>
      <HomeEditorial />
    </PageTransition>
  );
}
