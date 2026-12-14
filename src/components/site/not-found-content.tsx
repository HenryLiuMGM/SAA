import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "@/components/editorial/icons";
import { Lines } from "@/components/editorial/lines";
import { Scribble } from "@/components/editorial/scribble";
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
    <section className="ed-container py-20 sm:py-28">
      <p className="ed-kicker hero-fade mb-6" style={{ "--d": "0ms" } as CSSProperties}>
        {eyebrow}
      </p>
      <Lines
        as="h1"
        mode="hero"
        className="ed-display max-w-[18ch] text-[clamp(2.5rem,6vw,5rem)] text-ink"
        lines={[
          <>
            <Scribble variant="circle" auto delay={700}>
              404
            </Scribble>{" "}
            {title}
          </>,
        ]}
      />
      <p className="ed-body hero-fade mt-7 mb-10 text-[18px]" style={{ "--d": "350ms" } as CSSProperties}>
        {description}
      </p>

      <div className="hero-fade mb-16 flex flex-wrap gap-3" style={{ "--d": "450ms" } as CSSProperties}>
        <Button render={<Link href="/our-programmes" />} nativeButton={false} size="lg">
          Explore our programmes
        </Button>
        <Button render={<Link href="/contact-us" />} nativeButton={false} size="lg" variant="outline">
          Send an enquiry
        </Button>
        <Button
          render={<a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" />}
          nativeButton={false}
          size="lg"
          variant="outline"
        >
          WhatsApp us
        </Button>
      </div>

      {popularProgrammes.length > 0 ? (
        <nav aria-labelledby="popular-programmes-heading">
          <h2
            id="popular-programmes-heading"
            className="mb-4 font-sans text-[15px] font-semibold tracking-normal text-ink-soft"
          >
            Popular programmes
          </h2>
          <ul className="grid gap-x-10 border-t border-line sm:grid-cols-2">
            {popularProgrammes.map((link) => (
              <li key={link.href} className="border-b border-line">
                <Link
                  href={link.href}
                  className="group flex items-center justify-between py-5 font-display text-[1.25rem] text-ink transition-colors hover:text-brand"
                >
                  {link.label}
                  <ArrowUpRight className="size-5 text-brand transition-transform duration-500 group-hover:rotate-45" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </section>
  );
}
