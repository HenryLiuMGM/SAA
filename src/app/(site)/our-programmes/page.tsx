import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { logInfo } from "@/lib/logger";
import { absoluteSeo, ourProgrammesSeo } from "@/lib/seo";

export const metadata: Metadata = absoluteSeo(ourProgrammesSeo);

/** Temporarily paused — redirect home until the page ships again. */
export default function OurProgrammesPage() {
  logInfo("our-programmes.redirect", { to: "/" });
  redirect("/");
}
