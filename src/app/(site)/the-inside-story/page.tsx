import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { logInfo } from "@/lib/logger";
import { absoluteSeo, insideStorySeo } from "@/lib/seo";

export const metadata: Metadata = absoluteSeo(insideStorySeo);

/** Temporarily paused — redirect home until the page ships again. */
export default function TheInsideStoryPage() {
  logInfo("the-inside-story.redirect", { to: "/" });
  redirect("/");
}
