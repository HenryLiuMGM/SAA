import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { logInfo } from "@/lib/logger";

export const metadata: Metadata = {
  title: "Through Our Lens",
  description:
    "Life at our centre — moments of learning from Speech Academy Asia Upper Thomson.",
};

/** Temporarily paused — redirect home until the page ships again. */
export default function ThroughOurLensPage() {
  logInfo("through-our-lens.redirect", { to: "/" });
  redirect("/");
}
