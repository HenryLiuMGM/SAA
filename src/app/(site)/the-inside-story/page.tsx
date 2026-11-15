import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { logInfo } from "@/lib/logger";

export const metadata: Metadata = {
  title: "The Inside Story",
  description:
    "Ideas and insights from Speech Academy Asia Upper Thomson and M & A Education.",
};

/** Temporarily paused — redirect home until the page ships again. */
export default function TheInsideStoryPage() {
  logInfo("the-inside-story.redirect", { to: "/" });
  redirect("/");
}
