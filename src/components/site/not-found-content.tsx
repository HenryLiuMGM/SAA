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
    <section className="mx-auto w-[min(calc(100%-36px),1100px)] py-20 sm:py-28">
      <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.14em] text-primary">
        {eyebrow}
      </p>
      <h1 className="mb-4 max-w-[22ch] font-heading text-[40px] font-semibold leading-[1.06] tracking-[-0.04em] text-foreground max-sm:text-[32px]">
        {title}
      </h1>
      <p className="mb-8 max-w-xl text-base leading-[1.65] text-muted-foreground">
        {description}
      </p>

      <div className="mb-14 flex flex-wrap gap-3">
        <Button render={<Link href="/#programmes" />} nativeButton={false} size="lg">
          Explore Our Programmes
        </Button>
        <Button
          render={<Link href="/#contact" />}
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
            className="mb-4 font-sans text-[12px] font-bold uppercase tracking-[0.12em] text-primary"
          >
            Popular programmes
          </h2>
          <ul className="grid gap-x-8 border-t border-border sm:grid-cols-2">
            {popularProgrammes.map((link) => (
              <li key={link.href} className="border-b border-border">
                <Link
                  href={link.href}
                  className="flex items-center justify-between py-4 text-[15px] font-semibold text-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                  <span aria-hidden className="text-primary">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </section>
  );
}
