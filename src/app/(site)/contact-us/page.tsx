import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ContactEnquiryForm,
  ContactEnquiryFormFallback,
} from "@/components/site/contact/contact-enquiry-form";
import { CentreMap, ContactDetails, OpeningHours } from "@/components/site/contact-details";
import { lorem } from "@/lib/design";
import { logInfo } from "@/lib/logger";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Speak with the team at Speech Academy Asia Upper Thomson and M & A Education about programme options, availability or visiting our centre.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactUsPage() {
  logInfo("contact-us.view", {});

  return (
    <div data-contact-area>
      <section className="mesh-top pt-[calc(var(--header-h)+32px)] pb-16 sm:pt-[calc(var(--header-h)+56px)] sm:pb-24">
        <div className="shell grid grid-cols-1 gap-x-24 gap-y-12 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-[auto_1fr] lg:gap-y-10">
          <div>
            <h1 className="text-cocoa">Contact us</h1>
            <p className="lede mt-5">{lorem.short}</p>
            <ContactDetails className="mt-10" />
          </div>
          {/* Landing target for every "Enquire" button on the site */}
          <div id="enquire" className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <Suspense fallback={<ContactEnquiryFormFallback />}>
              <ContactEnquiryForm />
            </Suspense>
          </div>
          <OpeningHours />
        </div>
      </section>

      <section aria-label="Map" className="shell pb-28 sm:pb-40">
        <CentreMap className="h-[340px] sm:h-[480px]" />
      </section>
    </div>
  );
}
