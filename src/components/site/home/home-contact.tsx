import { Reveal } from "@/components/motion/reveal";
import { CentreMap, ContactDetails } from "@/components/site/contact-details";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { lorem } from "@/lib/design";

/** Homepage enquiry block: contact details + map on red, form on white. */
export function HomeContact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="pt-4 pb-20 sm:pb-28">
      <div className="shell">
        <Reveal>
          <div className="mesh-deep relative grid gap-10 overflow-hidden rounded-[40px] p-5 sm:rounded-[56px] sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:p-14">
            <div className="px-2 pt-6 sm:px-0 sm:pt-0">
              <p className="kicker kicker--light">Contact us</p>
              <h2 id="contact-heading" className="mt-5 max-w-[12ch] text-white">
                Let&rsquo;s find the right next step
              </h2>
              <p className="mt-5 max-w-[44ch] text-[18px] leading-relaxed text-white/85">{lorem.medium}</p>
              <ContactDetails tone="light" className="mt-10" />
              <CentreMap className="mt-6 h-[260px]" />
            </div>
            <EnquiryForm
              source="homepage"
              title="Send us a note"
              description={lorem.short}
              className="self-start"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
