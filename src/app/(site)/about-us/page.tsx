import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/site/page-placeholder";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Speech Academy Asia Upper Thomson and our collaboration with M & A Education.",
};

export default function AboutUsPage() {
  return (
    <PagePlaceholder
      title="About Us"
      description="Meet the people and purpose behind our Upper Thomson learning community."
      phaseNote="About Us layout can proceed with labelled placeholders until final founder and team materials arrive from the client."
    />
  );
}
