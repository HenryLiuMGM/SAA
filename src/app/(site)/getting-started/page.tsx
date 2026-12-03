import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { logInfo } from "@/lib/logger";
import { absoluteSeo, gettingStartedSeo } from "@/lib/seo";

export const metadata: Metadata = absoluteSeo(gettingStartedSeo);

/** Temporarily paused — redirect home until the page ships again. */
export default function GettingStartedPage() {
  logInfo("getting-started.redirect", { to: "/" });
  redirect("/");
}
