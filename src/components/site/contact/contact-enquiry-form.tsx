"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { lorem } from "@/lib/design";
import { getProgrammeFromSearchParams } from "@/lib/enquiry";

/** Enquiry form that picks up ?programme= from programme-page CTAs. */
export function ContactEnquiryForm() {
  const searchParams = useSearchParams();
  const programme = getProgrammeFromSearchParams(searchParams);

  return (
    <EnquiryForm
      key={programme ?? "none"}
      source="contact-us"
      programme={programme}
      title="Lorem ipsum dolor"
      description={lorem.short}
    />
  );
}

/** Same form without query context, rendered while the URL is read. */
export function ContactEnquiryFormFallback() {
  return <EnquiryForm source="contact-us" title="Lorem ipsum dolor" description={lorem.short} />;
}
