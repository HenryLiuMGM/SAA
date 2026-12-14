"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { getProgrammeFromSearchParams } from "@/lib/enquiry";
import { loremSentence } from "@/lib/lorem";

const formCopy = {
  title: "Lorem ipsum dolor",
  description: loremSentence(18, 40),
};

/** Enquiry form that preselects the programme passed as ?programme=… */
export function ContactEnquiry() {
  const searchParams = useSearchParams();
  const programme = getProgrammeFromSearchParams(searchParams);

  return (
    <EnquiryForm
      key={programme ?? "none"}
      source="contact-us"
      programme={programme}
      {...formCopy}
    />
  );
}

/** Static fallback rendered before search params are known. */
export function ContactEnquiryFallback() {
  return <EnquiryForm source="contact-us" {...formCopy} />;
}
