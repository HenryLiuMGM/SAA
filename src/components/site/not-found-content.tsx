import { ArrowUpRight } from "lucide-react";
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
  eyebrow = "Page not found",
  title = "Sorry, we couldn’t find that page.",
  description = "The link may be out of date, or the page may have moved. Here are some good places to continue.",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  return (
    <section className="mesh-hero">
     <div className="shell pt-[calc(var(--header-h)+48px)] pb-20 sm:pb-28">
      <p className="kicker mb-6">{eyebrow}</p>
      <h1 className="mb-5 max-w-[16ch] text-[clamp(38px,5vw,72px)] text-cocoa">
        {title}
      </h1>
      <p className="lede mb-8">
        {description}
      </p>

      <div className="mb-14 flex flex-wrap gap-3">
        <Button render={<Link href="/our-programmes" />} nativeButton={false} size="lg">
          Explore Our Programmes
        </Button>
        <Button
          render={<Link href="/contact-us" />}
          nativeButton={false}
          size="lg"
          variant="outline"
        >
          Send an Enquiry
        </Button>
        <Button
          render={
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" />
          }
          nativeButton={false}
          size="lg"
          variant="outline"
        >
          WhatsApp Us
        </Button>
      </div>

      {popularProgrammes.length > 0 ? (
        <nav aria-labelledby="popular-programmes-heading">
          <h2
            id="popular-programmes-heading"
            className="mb-4 text-[22px] text-cocoa"
          >
            Popular programmes
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {popularProgrammes.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex items-center justify-between rounded-[20px] bg-white px-5 py-4 font-heading text-[16px] font-semibold text-cocoa ring-1 ring-line transition-[transform,color] duration-300 hover:-translate-y-0.5 hover:text-brand"
                >
                  {link.label}
                  <ArrowUpRight className="size-4 text-brand" aria-hidden />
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
