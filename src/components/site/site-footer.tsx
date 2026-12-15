import Link from "next/link";
import { ArrowUpRight } from "@/components/editorial/icons";
import { Scribble } from "@/components/editorial/scribble";
import { DualLogo } from "@/components/site/dual-logo";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { footerLinkGroups, siteConfig } from "@/lib/site";

const exploreLinks = [
  { label: "Home", href: "/" },
  { label: "Our Programmes", href: "/our-programmes" },
  { label: "Getting Started", href: "/getting-started" },
  { label: "About Us", href: "/about-us" },
  { label: "The Inside Story", href: "/the-inside-story" },
  { label: "Through Our Lens", href: "/through-our-lens" },
  { label: "Contact Us", href: "/contact-us" },
];

export function SiteFooter() {
  const whatsappHref = buildWhatsAppUrl();
  // Static year avoids prerender Date access under cacheComponents.
  const year = 2026;
  const programmesGroup = footerLinkGroups.find((g) => g.title === "Programmes");
  const legalGroup = footerLinkGroups.find((g) => g.title === "Legal");

  return (
    <footer className="relative mt-auto overflow-hidden bg-ink text-white">
      <div className="ed-container pt-16 pb-10 sm:pt-20">
        <div className="grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr_1.1fr] lg:gap-10">
          <div className="space-y-5">
            <DualLogo size="footer" />
            <p className="ed-lead max-w-[14ch] text-[1.75rem] text-white" suppressHydrationWarning data-reveal="fade">
              Every voice is worth{" "}
              <Scribble variant="underline" className="[--scribble:#ff6b86]">
                hearing
              </Scribble>
              .
            </p>
            <p className="max-w-[300px] text-[14px] leading-relaxed text-white/60">
              {siteConfig.collaboration}
            </p>
            <p className="max-w-[300px] text-[14px] leading-relaxed text-white/60">
              {siteConfig.contact.serviceAreas}
            </p>
          </div>

          <FooterColumn title="Programmes">
            {(programmesGroup?.links ?? []).map((link) => (
              <li key={link.label}>
                <FooterLink href={link.href}>{link.label}</FooterLink>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Explore">
            {exploreLinks.map((link) => (
              <li key={link.label}>
                <FooterLink href={link.href}>{link.label}</FooterLink>
              </li>
            ))}
          </FooterColumn>

          <FooterColumn title="Visit and contact">
            <li>
              <a
                href={siteConfig.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-1 text-[15px] leading-relaxed text-white/75 transition-colors hover:text-white"
              >
                {siteConfig.contact.address}
              </a>
            </li>
            <li>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block py-1 text-[15px] text-white/75 transition-colors hover:text-white"
              >
                WhatsApp {siteConfig.contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.contact.emailHref}
                className="block py-1 text-[15px] text-white/75 transition-colors hover:text-white"
              >
                Email our team
              </a>
            </li>
            <li className="flex flex-wrap gap-x-4 gap-y-1 pt-3">
              {siteConfig.social.map((channel) => (
                <a
                  key={channel.label}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[14px] text-white/60 transition-colors hover:text-white"
                >
                  {channel.label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              ))}
            </li>
          </FooterColumn>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-white/12 pt-7 text-[13px] text-white/50 sm:flex-row">
          <span>
            © {year} {siteConfig.brands.primary.name} × {siteConfig.brands.partner.name}
          </span>
          {legalGroup ? (
            <span className="flex flex-wrap gap-5">
              {legalGroup.links.map((link) => (
                <Link key={link.label} href={link.href} className="transition-colors hover:text-white">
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

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-5 font-sans text-[14px] font-semibold tracking-normal text-white">
        {title}
      </h2>
      <ul className="space-y-0.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="block py-1 text-[15px] text-white/70 transition-colors duration-300 hover:text-white"
    >
      {children}
    </Link>
  );
}
