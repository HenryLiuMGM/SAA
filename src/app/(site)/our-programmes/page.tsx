import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { logInfo } from "@/lib/logger";
import { ourProgrammesSeo, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(ourProgrammesSeo, "/our-programmes");

/** Temporarily paused — redirect home until the page ships again. */
export default function OurProgrammesPage() {
  logInfo("our-programmes.redirect", { to: "/" });
  redirect("/");
}
