import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { logInfo } from "@/lib/logger";

export const metadata: Metadata = {
  title: "Our Programmes",
  description:
    "Explore learning pathways from Speech Academy Asia Upper Thomson and M & A Education — early learning, public speaking, academic growth, talent milestones and future skills.",
};

/** Temporarily paused — redirect home until the page ships again. */
export default function OurProgrammesPage() {
  logInfo("our-programmes.redirect", { to: "/" });
  redirect("/");
}
