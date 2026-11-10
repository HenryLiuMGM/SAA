import type { Metadata } from "next";
import { PagePlaceholder } from "@/components/site/page-placeholder";

export const metadata: Metadata = {
  title: "Our Programmes",
  description:
    "Explore learning pathways from Speech Academy Asia Upper Thomson and M & A Education.",
};

export default function OurProgrammesPage() {
  return (
    <PagePlaceholder
      title="Find Your Learning Pathway"
      description="Explore learning opportunities that build strong foundations, confident communication and skills for the future."
      phaseNote="Programme directory and category cards arrive in the Discovery core batch. Navigation and enquiry pattern are ready now."
    />
  );
}
