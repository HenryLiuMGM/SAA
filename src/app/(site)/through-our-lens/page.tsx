import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { logInfo } from "@/lib/logger";
import { absoluteSeo, throughOurLensSeo } from "@/lib/seo";

export const metadata: Metadata = absoluteSeo(throughOurLensSeo);

/** Temporarily paused — redirect home until the page ships again. */
export default function ThroughOurLensPage() {
  logInfo("through-our-lens.redirect", { to: "/" });
  redirect("/");
}
