import { Fragment, type ReactNode } from "react";
import { ArrowUpRight } from "@/components/editorial/icons";
import { Lines } from "@/components/editorial/lines";
import { EnquireCta } from "@/components/site/enquire-cta";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { loremParagraph } from "@/lib/lorem";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Closing call-to-action panel used at the end of listing and detail pages. */
export function CtaBand({
  lines,
  programme,
  className,
  seed = 5,
}: {
  lines: ReactNode[];
  programme?: string;
  className?: string;
  seed?: number;
}) {
  return (
    <section className={cn("ed-container py-16 sm:py-24", className)}>
      <div className="relative overflow-hidden rounded-[clamp(28px,4vw,48px)] bg-blush px-6 py-14 sm:px-14 sm:py-20 lg:px-20">
        <span
          aria-hidden
          className="pebble-b absolute -top-24 -right-20 size-[320px] bg-[color-mix(in_srgb,var(--brand)_7%,transparent)] sm:size-[420px]"
        />
        <div className="relative grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <Lines
            className="ed-display text-[clamp(2.2rem,5vw,4.25rem)] text-ink"
            lines={lines}
          />
          <div suppressHydrationWarning data-reveal="fade">
            <p className="mb-7 max-w-md text-[16px] leading-relaxed text-ink-soft">
              {loremParagraph(1, seed)}
            </p>
            <div className="flex flex-wrap gap-3">
              <EnquireCta programme={programme} label="Enquire" size="lg" />
              <Button
                render={
                  <a
                    href={buildWhatsAppUrl({ programme })}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                nativeButton={false}
                variant="outline"
                size="lg"
              >
                WhatsApp us
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Address, contact routes and hours: the practical block parents look for. */
export function ContactDetails({
  className,
  showMap = false,
}: {
  className?: string;
  showMap?: boolean;
}) {
  const { contact } = siteConfig;

  return (
    <div className={cn("grid gap-8", className)}>
      <div>
        <h3 className="mb-2 font-sans text-[14px] font-semibold text-ink-soft">Visit us</h3>
        <p className="text-[17px] text-ink">{contact.address}</p>
        <p className="text-[15px] text-ink-soft">Nearest MRT: {contact.nearestMrt}</p>
        <a
          href={contact.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ed-link mt-3 text-[15px]"
        >
          Get directions
          <ArrowUpRight className="size-4" />
        </a>
      </div>

      <div>
        <h3 className="mb-2 font-sans text-[14px] font-semibold text-ink-soft">Talk to us</h3>
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-[17px] text-ink transition-colors hover:text-brand"
        >
          WhatsApp {contact.phoneDisplay}
        </a>
        <a
          href={contact.phoneHref}
          className="block text-[17px] text-ink transition-colors hover:text-brand"
        >
          Call {contact.phoneDisplay}
        </a>
        <a
          href={contact.emailHref}
          className="block text-[17px] text-ink transition-colors hover:text-brand"
        >
          {contact.email.split("@")[0]}
          <wbr />@{contact.email.split("@")[1]}
        </a>
      </div>

      <div>
        <h3 className="mb-3 font-sans text-[14px] font-semibold text-ink-soft">Opening hours</h3>
        <dl className="grid max-w-[340px] grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-[15px]">
          {contact.hours.map(({ day, time }) => (
            <Fragment key={day}>
              <dt className="text-ink-soft">{day}</dt>
              <dd className="text-ink">{time}</dd>
            </Fragment>
          ))}
        </dl>
      </div>

      {showMap ? (
        <iframe
          src={contact.mapEmbedUrl}
          title="Map showing Speech Academy Asia Upper Thomson at 215H Upper Thomson Road"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block aspect-[4/3] w-full rounded-[28px] rounded-tr-[120px] border-0 bg-stone"
        />
      ) : null}
    </div>
  );
}
