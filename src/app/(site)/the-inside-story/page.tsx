import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { logInfo } from "@/lib/logger";
import { insideStorySeo, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(insideStorySeo, "/the-inside-story");

/** Temporarily paused — redirect home until the page ships again. */
export default function TheInsideStoryPage() {
  logInfo("the-inside-story.redirect", { to: "/" });
  redirect("/");
}
