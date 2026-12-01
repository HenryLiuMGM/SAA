import Link from "next/link";
import { DualLogo } from "@/components/site/dual-logo";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { footerLinkGroups, siteConfig } from "@/lib/site";

export function SiteFooter() {
  const whatsappHref = buildWhatsAppUrl();
  // Static year avoids prerender Date access under cacheComponents.
  const year = 2026;
  const programmesGroup = footerLinkGroups.find((g) => g.title === "Programmes");
  const worldGroup = footerLinkGroups.find((g) => g.title === "Inside Our World");
  const legalGroup = footerLinkGroups.find((g) => g.title === "Legal");

  return (
    <footer className="mt-auto bg-foreground text-white">
      <div className="mx-auto grid w-full max-w-[1200px] gap-8 px-5 py-[54px] sm:grid-cols-2 sm:gap-[35px] sm:px-7 sm:py-[72px] lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] lg:gap-[55px]">
        <div className="space-y-5 sm:col-span-2 lg:col-span-1">
          <DualLogo size="footer" />
          <p className="max-w-[290px] text-[12px] leading-relaxed text-white/65">
            {siteConfig.collaboration} Helping learners explore possibilities
            through meaningful practice and guidance.
          </p>
          <p className="max-w-[290px] text-[12px] leading-relaxed text-white/65">
            {siteConfig.contact.serviceAreas}
          </p>
        </div>

        <div>
          <h2 className="mb-[18px] text-[12px] font-semibold tracking-[0.12em] text-white uppercase">
            Programmes
          </h2>
          <ul>
            {(programmesGroup?.links ?? []).map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="block text-[12px] leading-[2.4] text-white/70 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-[18px] text-[12px] font-semibold tracking-[0.12em] text-white uppercase">
            Inside Our World
          </h2>
          <ul>
            {(worldGroup?.links ?? []).map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="block text-[12px] leading-[2.4] text-white/70 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/#programmes"
                className="block text-[12px] leading-[2.4] text-white/70 transition hover:text-white"
              >
                2027 Programmes
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-[18px] text-[12px] font-semibold tracking-[0.12em] text-white uppercase">
            Get In Touch
          </h2>
          <ul>
            <li>
              <a
                href={siteConfig.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-[12px] leading-[2.4] text-white/70 transition hover:text-white"
              >
                {siteConfig.contact.address}
              </a>
            </li>
            <li>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-[12px] leading-[2.4] text-white/70 transition hover:text-white"
              >
                WhatsApp: {siteConfig.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.contact.emailHref}
                className="block text-[12px] leading-[2.4] text-white/70 transition hover:text-white"
              >
                Email our team
              </a>
            </li>
            {siteConfig.social.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[12px] leading-[2.4] text-white/70 transition hover:text-white"
                >
                  {channel.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col justify-between gap-3 px-5 py-[21px] text-[11px] text-white/55 sm:flex-row sm:gap-[25px] sm:px-7">
          <span>
            © {year} {siteConfig.brands.primary.name} ×{" "}
            {siteConfig.brands.partner.name}.
          </span>
          {legalGroup ? (
            <span className="flex flex-wrap gap-4">
              {legalGroup.links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="transition hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </span>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
