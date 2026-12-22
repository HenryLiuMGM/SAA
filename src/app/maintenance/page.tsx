import type { Metadata } from "next";
import Image from "next/image";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `We're open as usual | ${siteConfig.brands.primary.name}` },
  description: `Our website is being updated, but ${siteConfig.brands.primary.name} is open as usual. WhatsApp us on ${siteConfig.contact.phoneDisplay} for more information.`,
  robots: { index: false, follow: false },
};

/**
 * Shown in place of every page while maintenance mode is on (src/proxy.ts).
 * Lives outside the (site) group, so it has no header, footer or menu.
 * Leads with "we're still open" so nobody mistakes the centre for closed.
 */
export default function MaintenancePage() {
  const { primary, partner } = siteConfig.brands;
  const { contact } = siteConfig;

  return (
    <main
      data-track-location="maintenance"
      className="flex min-h-svh flex-1 items-center bg-blush py-12 sm:py-16"
    >
      {/* Phones: message, photo, details. Desktop: message and details left, photo right. */}
      <div className="ed-container grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:grid-rows-[auto_auto] lg:gap-x-20 lg:gap-y-12">
        <div className="lg:self-end">
          <div className="flex items-center gap-4 sm:gap-6">
            <Image
              src={primary.logoSrc}
              alt={primary.logoAlt}
              width={114}
              height={48}
              preload
              loading="eager"
              className="h-12 w-auto object-contain sm:h-14"
            />
            <span aria-hidden className="h-9 w-px bg-line" />
            <Image
              src={partner.logoSrc}
              alt={partner.logoAlt}
              width={92}
              height={44}
              preload
              loading="eager"
              className="h-11 w-auto object-contain sm:h-13"
            />
          </div>

          <h1 className="ed-display mt-10 max-w-[14ch] text-[clamp(2.4rem,5.4vw,4.5rem)] text-ink sm:mt-14">
            Our centre is open as usual
          </h1>
          <p className="mt-6 max-w-[44ch] text-[18px] leading-relaxed text-ink-soft">
            Our website is under maintenance for now, but the centre is open and our
            team is here to help. For programmes, timetables or a visit, please
            contact us on WhatsApp.
          </p>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex min-h-14 items-center gap-3 rounded-full bg-[#1f9e55] px-7 text-[18px] font-semibold text-white transition-colors duration-300 hover:bg-[#188a49] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f9e55]"
          >
            <WhatsAppIcon className="size-6" />
            <span>
              <span className="sr-only">WhatsApp us on </span>
              {contact.phoneDisplay}
            </span>
          </a>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[32px] rounded-tr-[120px] bg-stone lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:aspect-auto lg:min-h-[600px]">
          <Image
            src="/images/site/discover-out-story.webp"
            alt="Learners cheering outside the Speech Academy Asia Upper Thomson centre at 215H Upper Thomson Road"
            fill
            preload
            loading="eager"
            sizes="(min-width: 1024px) 560px, 92vw"
            className="object-cover object-[50%_35%]"
          />
        </div>

        <div className="grid gap-8 border-t border-line pt-8 sm:grid-cols-2 lg:self-start">
          <div>
            <h2 className="font-sans text-[14px] font-semibold text-ink-soft">Visit us</h2>
            <p className="mt-2 text-[16px] leading-relaxed text-ink">{contact.address}</p>
            <p className="text-[15px] text-ink-soft">Nearest MRT: {contact.nearestMrt}</p>
            <a
              href={contact.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-[15px] font-semibold text-brand underline underline-offset-4 hover:text-brand-deep"
            >
              Get directions
            </a>
          </div>
          <div>
            <h2 className="font-sans text-[14px] font-semibold text-ink-soft">Opening hours</h2>
            <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-5 gap-y-0.5 text-[15px]">
              {contact.hours.map(({ day, time }) => (
                <div key={day} className="contents">
                  <dt className="text-ink-soft">{day}</dt>
                  <dd className="text-ink">{time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </main>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className={className} fill="currentColor">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
      <path d="M12.04 2C6.5 2 2 6.48 2 12c0 1.77.46 3.5 1.34 5.02L2 22l5.12-1.34A10.02 10.02 0 0 0 12.04 22C17.57 22 22 17.52 22 12S17.57 2 12.04 2Zm0 18.27c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.04.8.81-2.96-.2-.31a8.24 8.24 0 0 1-1.27-4.4c0-4.57 3.72-8.28 8.27-8.28 4.56 0 8.26 3.71 8.26 8.28 0 4.57-3.7 8.21-8.28 8.21Z" />
    </svg>
  );
}
