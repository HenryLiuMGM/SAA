import { HomeImmersive } from "@/components/site/home-immersive";
import { programmeCategories } from "@/lib/homepage";
import { logInfo } from "@/lib/logger";

export default function HomePage() {
  logInfo("home.view", {
    categoryCount: programmeCategories.length,
    layout: "immersive-v4",
  });

  return <HomeImmersive />;
}
