import type { Metadata } from "next";
import Image from "next/image";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `Website under maintenance | ${siteConfig.brands.primary.name}` },
  description: `Our website is being updated. Please WhatsApp ${siteConfig.brands.primary.name} on ${siteConfig.contact.phoneDisplay} for more information.`,
  robots: { index: false, follow: false },
};

/**
 * Shown in place of every page while maintenance mode is on (src/proxy.ts).
 * Lives outside the (site) group, so it has no header, footer or menu.
 */
export default function MaintenancePage() {
  const { primary, partner } = siteConfig.brands;
  const { phoneDisplay } = siteConfig.contact;

  return (
    <main
      data-track-location="maintenance"
      className="flex min-h-svh flex-1 flex-col items-center justify-center bg-blush px-[var(--gutter)] py-16 text-center"
    >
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

      <h1 className="ed-display mt-12 max-w-[16ch] text-[clamp(2.4rem,6vw,4.5rem)] text-ink sm:mt-16">
        Our website is under maintenance
      </h1>
      <p className="mt-6 max-w-[42ch] text-[18px] leading-relaxed text-ink-soft">
        We’re updating things and will be back soon. For more information, please
        contact us on WhatsApp.
      </p>

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-10 inline-flex min-h-14 items-center gap-3 rounded-full bg-[#1f9e55] px-7 text-[18px] font-semibold text-white transition-colors duration-300 hover:bg-[#188a49] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1f9e55]"
      >
        <WhatsAppIcon className="size-6" />
        <span>
          <span className="sr-only">WhatsApp us on </span>
          {phoneDisplay}
        </span>
      </a>

      <p className="mt-14 text-[14px] text-ink-soft">
        {primary.name}, in collaboration with {partner.name}
        <br />
        {siteConfig.contact.address}
      </p>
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
