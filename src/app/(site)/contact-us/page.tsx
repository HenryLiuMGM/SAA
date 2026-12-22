import type { Metadata } from "next";
import { ContactPage } from "@/components/editorial/contact-page";
import { PageTransition } from "@/components/editorial/page-transition";
import { logInfo } from "@/lib/logger";
import { contactSeo, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(contactSeo, "/contact-us");

export default function ContactUsPage() {
  logInfo("contact-us.view", {});

  return (
    <PageTransition>
      <ContactPage />
    </PageTransition>
  );
}
