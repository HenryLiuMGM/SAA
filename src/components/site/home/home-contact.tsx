import { CentreMap, ContactDetails, OpeningHours } from "@/components/site/contact-details";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { lorem } from "@/lib/design";

/** Closing block: how to reach the centre on red, the enquiry form beside it. */
export function HomeContact() {
  return (
    <section
      id="contact"
      data-contact-area
      aria-labelledby="contact-heading"
      className="mesh-deep rounded-t-[40px] pt-20 pb-28 sm:rounded-t-[56px] sm:pt-28 sm:pb-44"
    >
      <div className="shell grid grid-cols-1 gap-x-24 gap-y-12 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-[auto_1fr] lg:gap-y-10">
        <div>
          <h2 id="contact-heading" className="text-white">
            Contact us
          </h2>
          <p className="mt-4 max-w-[44ch] text-[18px] text-white/85">{lorem.short}</p>
          <ContactDetails tone="light" className="mt-10" />
        </div>
        <EnquiryForm
          source="homepage"
          className="self-start lg:col-start-2 lg:row-span-2 lg:row-start-1"
        />
        <div>
          <OpeningHours tone="light" />
          <CentreMap className="mt-10 h-[280px]" />
        </div>
      </div>
    </section>
  );
}
