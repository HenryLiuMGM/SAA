import Link from "next/link";
import { DualLogo } from "@/components/site/dual-logo";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { footerLinkGroups, getPrimaryNav, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const linkClass =
  "inline-block py-1.5 text-[15px] leading-snug text-cocoa-soft transition-colors duration-200 hover:text-brand";

const headingClass = "mb-3 text-[18px] tracking-[-0.01em] text-cocoa";

const linksIn = (title: string) =>
  footerLinkGroups.find((group) => group.title === title)?.links ?? [];

/** White sheet that slides up over whatever closes the page. */
export function SiteFooter() {
  // Static year avoids prerender Date access under cacheComponents.
  const year = 2026;
  const external = { target: "_blank", rel: "noopener noreferrer" };

  return (
    <footer className="relative z-10 -mt-10 rounded-t-[40px] bg-white sm:-mt-14 sm:rounded-t-[56px]">
      <div className="shell grid grid-cols-1 gap-y-10 pt-14 pb-12 sm:grid-cols-2 sm:gap-x-10 sm:pt-20 lg:grid-cols-[1fr_1.9fr_0.7fr_1fr]">
        <div>
          <DualLogo />
          <p className="mt-6 max-w-[32ch] text-[15px] leading-relaxed text-cocoa-soft">
            {siteConfig.contact.serviceAreas}
          </p>
        </div>

        <div>
          <h2 className={headingClass}>Programmes</h2>
          <ul className="grid gap-x-6 lg:grid-cols-[auto_auto] lg:justify-start">
            {linksIn("Programmes").map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={headingClass}>The centre</h2>
          <ul>
            {getPrimaryNav().map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={headingClass}>Visit and contact</h2>
          <ul>
            <li>
              <a href={siteConfig.contact.mapsUrl} {...external} className={linkClass}>
                {siteConfig.contact.address}
              </a>
            </li>
            <li>
              <a href={buildWhatsAppUrl()} {...external} className={linkClass}>
                WhatsApp {siteConfig.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={siteConfig.contact.emailHref} className={linkClass}>
                Email our team
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-1 border-t border-line py-5">
        <p className="text-[14px] text-cocoa-soft">
          © {year} {siteConfig.brands.primary.name} and {siteConfig.brands.partner.name}
        </p>
        <ul className="flex flex-wrap gap-x-6">
          {siteConfig.social.map((channel) => (
            <li key={channel.label}>
              <a href={channel.href} {...external} className={cn(linkClass, "text-[14px]")}>
                {channel.label}
              </a>
            </li>
          ))}
          {linksIn("Legal").map((link) => (
            <li key={link.label}>
              <Link href={link.href} className={cn(linkClass, "text-[14px]")}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
