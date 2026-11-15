import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { logInfo } from "@/lib/logger";

export const metadata: Metadata = {
  title: "Getting Started",
  description:
    "Begin your learning journey with Speech Academy Asia Upper Thomson and M & A Education.",
};

/** Temporarily paused — redirect home until the page ships again. */
export default function GettingStartedPage() {
  logInfo("getting-started.redirect", { to: "/" });
  redirect("/");
}
