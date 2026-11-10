import Link from "next/link";
import { DualLogo } from "@/components/site/dual-logo";
import { EnquireCta } from "@/components/site/enquire-cta";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { footerLinkGroups, siteConfig } from "@/lib/site";

export function SiteFooter() {
  const whatsappHref = buildWhatsAppUrl();
  // Static year avoids prerender Date access under cacheComponents.
  const year = 2026;
  const navGroups = footerLinkGroups.filter((group) => group.title !== "Legal");
  const legalGroup = footerLinkGroups.find((group) => group.title === "Legal");

  return (
    <footer className="mt-auto border-t border-border bg-blush">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <DualLogo size="footer" />
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {siteConfig.collaboration}
          </p>
          <div className="space-y-1 text-sm text-foreground">
            <p className="font-semibold">{siteConfig.brands.primary.name}</p>
            <p className="font-semibold">{siteConfig.brands.partner.name}</p>
            <p className="text-muted-foreground">{siteConfig.contact.address}</p>
            <p>
              <a
                href={siteConfig.contact.phoneHref}
                className="font-medium text-primary hover:underline"
              >
                {siteConfig.contact.phoneDisplay}
              </a>
            </p>
            <p>
              <a
                href={siteConfig.contact.emailHref}
                className="font-medium text-primary hover:underline"
              >
                {siteConfig.contact.email}
              </a>
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <EnquireCta label="Enquire" size="sm" />
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 min-h-9 items-center rounded-pill border border-border bg-background px-4 text-sm font-semibold text-primary transition hover:bg-muted"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        {navGroups.map((group) => (
          <div key={group.title}>
            <p className="mb-3 text-sm font-semibold text-foreground">
              {group.title}
            </p>
            <ul className="space-y-2">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="space-y-6">
          <div>
            <p className="mb-3 text-sm font-semibold text-foreground">Socials</p>
            <ul className="space-y-2">
              {siteConfig.social.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition hover:text-primary"
                  >
                    {channel.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {legalGroup ? (
            <div>
              <p className="mb-3 text-sm font-semibold text-foreground">
                {legalGroup.title}
              </p>
              <ul className="space-y-2">
                {legalGroup.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition hover:text-primary"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted-foreground sm:px-6">
          © {year} {siteConfig.brands.primary.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
