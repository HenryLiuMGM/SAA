import type { CSSProperties } from "react";
import Link from "next/link";
import { DualLogo } from "@/components/site/dual-logo";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { lorem } from "@/lib/design";
import { footerLinkGroups, siteConfig } from "@/lib/site";

const linkClass =
  "inline-block py-1.5 text-[15px] text-white/75 transition-[color,translate] duration-300 hover:translate-x-1 hover:text-white motion-reduce:transition-none";

export function SiteFooter() {
  const whatsappHref = buildWhatsAppUrl();
  // Static year avoids prerender Date access under cacheComponents.
  const year = 2026;
  const programmesGroup = footerLinkGroups.find((g) => g.title === "Programmes");
  const worldGroup = footerLinkGroups.find((g) => g.title === "Inside Our World");
  const legalGroup = footerLinkGroups.find((g) => g.title === "Legal");

  return (
    <footer className="relative z-10 -mt-10 overflow-hidden rounded-t-[40px] bg-wine text-white sm:-mt-14 sm:rounded-t-[56px]">
      <div
        aria-hidden
        className="blob -top-40 -right-40 size-[520px] opacity-60"
        style={{ "--blob-color": "var(--brand)" } as CSSProperties}
      />
      <div className="shell relative grid grid-cols-2 gap-x-6 gap-y-12 pt-16 pb-10 sm:pt-20 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
        <div className="col-span-2 space-y-6 lg:col-span-1">
          <div className="inline-flex rounded-full bg-white px-5 py-3">
            <DualLogo size="header" />
          </div>
          <p className="max-w-[34ch] text-[15px] leading-relaxed text-white/75">{lorem.medium}</p>
          <p className="max-w-[34ch] text-[14px] leading-relaxed text-white/60">
            {siteConfig.contact.serviceAreas}
          </p>
        </div>

        <div>
          <h2 className="mb-4 font-heading text-[18px] font-semibold tracking-[-0.01em] text-white">
            Programmes
          </h2>
          <ul>
            {(programmesGroup?.links ?? []).map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-4 font-heading text-[18px] font-semibold tracking-[-0.01em] text-white">
            Inside our world
          </h2>
          <ul>
            {(worldGroup?.links ?? []).map((link) => (
              <li key={link.label}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact-us" className={linkClass}>
                Contact us
              </Link>
            </li>
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-1">
          <h2 className="mb-4 font-heading text-[18px] font-semibold tracking-[-0.01em] text-white">
            Visit us
          </h2>
          <ul>
            <li>
              <a
                href={siteConfig.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                {siteConfig.contact.address}
              </a>
            </li>
            <li>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={linkClass}>
                WhatsApp {siteConfig.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={siteConfig.contact.emailHref} className={linkClass}>
                Email our team
              </a>
            </li>
          </ul>
          <ul className="mt-5 flex flex-wrap gap-2">
            {siteConfig.social.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center rounded-full border border-white/25 px-4 text-[14px] text-white/85 transition-colors hover:border-white hover:bg-white hover:text-wine"
                >
                  {channel.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="shell relative flex flex-col justify-between gap-3 border-t border-white/15 py-6 text-[13px] text-white/60 sm:flex-row">
        <span>
          © {year} {siteConfig.brands.primary.name} × {siteConfig.brands.partner.name}
        </span>
        {legalGroup ? (
          <span className="flex flex-wrap gap-4">
            {legalGroup.links.map((link) => (
              <Link key={link.label} href={link.href} className="transition hover:text-white">
                {link.label}
              </Link>
            ))}
          </span>
        ) : null}
      </div>
    </footer>
  );
}
