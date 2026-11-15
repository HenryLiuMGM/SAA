import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { logInfo } from "@/lib/logger";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Speak with the team at Speech Academy Asia Upper Thomson and M & A Education about programme options, availability or visiting our centre.",
};

/** Temporarily paused — redirect home until the page ships again. */
export default function ContactUsPage() {
  logInfo("contact-us.redirect", { to: "/" });
  redirect("/");
}
