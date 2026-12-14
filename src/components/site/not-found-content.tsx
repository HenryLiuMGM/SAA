import Link from "next/link";
import { Button } from "@/components/ui/button";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { footerLinkGroups } from "@/lib/site";

const popularProgrammes =
  footerLinkGroups
    .find((group) => group.title === "Programmes")
    ?.links.filter((link) => link.href.startsWith("/programmes/")) ?? [];

/** Branded 404 body (SEO plan 3.5): routes lost visitors to programmes, enquiry or WhatsApp. */
export function NotFoundContent({
  title = "Sorry, we couldn’t find that page.",
  description = "The link may be out of date, or the page may have moved. Here are some good places to continue.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="mesh-hero">
      <div className="shell pt-[calc(var(--header-h)+48px)] pb-28 sm:pb-40">
        <h1 className="max-w-[16ch] text-[clamp(38px,5vw,72px)] text-cocoa">{title}</h1>
        <p className="lede mt-5">{description}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 text-brand">
          <Button render={<Link href="/our-programmes" />} nativeButton={false} size="lg">
            See our programmes
          </Button>
          <Link href="/contact-us" className="link-line">
            Contact us
          </Link>
          <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="link-line">
            WhatsApp us
          </a>
        </div>

        {popularProgrammes.length > 0 ? (
          <nav aria-labelledby="popular-programmes-heading" className="mt-16">
            <h2 id="popular-programmes-heading" className="mb-4 text-[24px] text-cocoa">
              Popular programmes
            </h2>
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {popularProgrammes.map((link) => (
                <li key={link.href} className="border-t border-line">
                  <Link
                    href={link.href}
                    className="block py-4 text-[17px] font-semibold text-cocoa transition-colors hover:text-brand"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </div>
    </section>
  );
}
