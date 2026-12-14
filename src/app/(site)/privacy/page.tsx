import type { Metadata } from "next";
import Link from "next/link";
import { EnquireCta } from "@/components/site/enquire-cta";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "Plain-language privacy notice for enquiries at Speech Academy Asia Upper Thomson.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="mesh-soft">
     <div className="shell max-w-3xl pt-[calc(var(--header-h)+48px)] pb-20 sm:pb-28">
      <p className="kicker mb-6">
        {siteConfig.brands.primary.shortName} + {siteConfig.brands.partner.shortName}
      </p>
      <h1 className="mb-5 text-[clamp(38px,5vw,64px)] text-cocoa">
        Privacy Notice
      </h1>
      <p className="mb-8 text-base leading-[1.65] text-muted-foreground">
        This plain-language notice explains how we use details shared through
        the website enquiry form at Speech Academy Asia Upper Thomson.
      </p>

      <div className="space-y-8 text-[16px] leading-relaxed wrap-anywhere text-muted-foreground">
        <div>
          <h2 className="mb-2 text-[22px] text-cocoa">
            What we collect
          </h2>
          <p>
            When you send an enquiry, we collect your name, preferred contact
            method and details, the learner’s age or stage, programme of
            interest, and any optional message you include. We do not require a
            child’s full name for an initial enquiry.
          </p>
        </div>

        <div>
          <h2 className="mb-2 text-[22px] text-cocoa">
            How we use enquiry details
          </h2>
          <p>
            We use these details to respond to your enquiry, discuss suitable
            programmes, and share practical information such as availability,
            timetable or next steps. Enquiry information is kept separate from
            any optional marketing subscription.
          </p>
        </div>

        <div>
          <h2 className="mb-2 text-[22px] text-cocoa">
            WhatsApp and other contact channels
          </h2>
          <p>
            If you contact us through WhatsApp, phone or email, the same
            purpose applies: to help you explore programmes with our team at{" "}
            {siteConfig.brands.primary.name}
            {siteConfig.brands.partner.name
              ? `, in collaboration with ${siteConfig.brands.partner.name}`
              : ""}
            .
          </p>
        </div>

        <div>
          <h2 className="mb-2 text-[22px] text-cocoa">
            Questions
          </h2>
          <p>
            For privacy questions, email{" "}
            <a
              href={siteConfig.contact.emailHref}
              className="font-medium text-primary hover:underline"
            >
              {siteConfig.contact.email}
            </a>{" "}
            or visit our{" "}
            <Link href="/contact-us" className="font-medium text-primary hover:underline">
              Contact Us
            </Link>{" "}
            page.
          </p>
        </div>
      </div>

      <div className="mt-10">
        <EnquireCta label="Speak With Our Team" size="lg" />
      </div>
     </div>
    </section>
  );
}
