import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { logInfo } from "@/lib/logger";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Speech Academy Asia Upper Thomson and our collaboration with M & A Education.",
};

/** Temporarily paused — redirect home until the page ships again. */
export default function AboutUsPage() {
  logInfo("about-us.redirect", { to: "/" });
  redirect("/");
}
