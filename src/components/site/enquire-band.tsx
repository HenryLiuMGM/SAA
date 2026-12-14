import { Reveal } from "@/components/motion/reveal";
import { EnquireCta } from "@/components/site/enquire-cta";
import { lorem } from "@/lib/design";
import { buildWhatsAppUrl } from "@/lib/enquiry";

/** Red closing block for programme pages: one button, one quieter alternative. */
export function EnquireBand({ programme }: { programme?: string }) {
  return (
    <section
      data-contact-area
      aria-labelledby="enquire-band-heading"
      className="mesh-deep rounded-t-[40px] pt-20 pb-30 sm:rounded-t-[56px] sm:pt-28 sm:pb-42"
    >
      <Reveal className="shell">
        <h2 id="enquire-band-heading" className="max-w-[16ch] text-white">
          Lorem ipsum dolor sit amet elit?
        </h2>
        <p className="mt-5 max-w-[48ch] text-[18px] leading-relaxed text-white/90">{lorem.short}</p>
        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
          <EnquireCta programme={programme} label="Enquire" variant="onBrand" size="lg" />
          <a
            href={buildWhatsAppUrl({ programme })}
            target="_blank"
            rel="noopener noreferrer"
            className="link-line text-[17px] text-white"
          >
            WhatsApp us
          </a>
        </div>
      </Reveal>
    </section>
  );
}
