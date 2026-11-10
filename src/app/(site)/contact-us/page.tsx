import { Suspense } from "react";
import type { Metadata } from "next";
import { EnquiryForm } from "@/components/site/enquiry-form";
import { Button } from "@/components/ui/button";
import {
  buildWhatsAppUrl,
  getProgrammeFromSearchParams,
} from "@/lib/enquiry";
import { logInfo } from "@/lib/logger";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Speak with the team at Speech Academy Asia Upper Thomson and M & A Education about programme options, availability or visiting our centre.",
};

type ContactUsPageProps = PageProps<"/contact-us">;

async function ContactUsContent({
  searchParams,
}: {
  searchParams: ContactUsPageProps["searchParams"];
}) {
  const params = await searchParams;
  const programme = getProgrammeFromSearchParams(params);

  logInfo("contact-us.view", {
    programme: programme ?? null,
  });

  const whatsappHref = buildWhatsAppUrl({ programme });

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <section>
          <p className="mb-4 text-sm font-medium text-primary">
            {siteConfig.brands.primary.shortName} +{" "}
            {siteConfig.brands.partner.shortName}
          </p>
          <h1 className="mb-4 font-heading text-[40px] font-semibold leading-[1.06] tracking-[-0.04em] text-foreground max-sm:text-[32px]">
            Contact Us
          </h1>
          <p className="mb-6 max-w-xl text-base leading-[1.65] text-muted-foreground">
            Speak with the team at Speech Academy Asia Upper Thomson and M & A
            Education about programme options, availability or visiting our
            centre.
          </p>
          <p className="mb-8 text-sm text-muted-foreground">
            {siteConfig.collaboration}
          </p>

          <dl className="space-y-4 text-sm">
            <div>
              <dt className="font-semibold text-foreground">Address</dt>
              <dd className="text-muted-foreground">
                {siteConfig.contact.address}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-foreground">WhatsApp / Phone</dt>
              <dd>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="font-medium text-primary hover:underline"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-foreground">Email</dt>
              <dd>
                <a
                  href={siteConfig.contact.emailHref}
                  className="font-medium text-primary hover:underline"
                >
                  {siteConfig.contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-foreground">Nearest MRT</dt>
              <dd className="text-muted-foreground">
                {siteConfig.contact.nearestMrt}
              </dd>
            </div>
            <div>
              <dt className="mb-2 font-semibold text-foreground">
                Opening hours
              </dt>
              <dd>
                <ul className="space-y-1 text-muted-foreground">
                  {siteConfig.contact.hours.map((row) => (
                    <li
                      key={row.day}
                      className="flex max-w-sm justify-between gap-4"
                    >
                      <span>{row.day}</span>
                      <span>{row.time}</span>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              render={
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              nativeButton={false}
              size="lg"
            >
              WhatsApp Us
            </Button>
            <Button
              render={<a href={siteConfig.contact.phoneHref} />}
              nativeButton={false}
              variant="outline"
              size="lg"
            >
              Call Us
            </Button>
            <Button
              render={
                <a
                  href={siteConfig.contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
              nativeButton={false}
              variant="outline"
              size="lg"
            >
              Get Directions
            </Button>
            <Button
              render={<a href={siteConfig.contact.emailHref} />}
              nativeButton={false}
              variant="outline"
              size="lg"
            >
              Email Us
            </Button>
          </div>
        </section>

        <section className="editorial-edge rounded-xl border border-border bg-blush p-4 sm:p-6">
          {programme ? (
            <p className="mb-4 rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground">
              Programme of interest:{" "}
              <span className="font-semibold text-primary">{programme}</span>
            </p>
          ) : null}
          <EnquiryForm
            key={`contact-us-${programme ?? "general"}`}
            source="contact-us"
            programme={programme}
          />
        </section>
      </div>
    </div>
  );
}

function ContactUsFallback() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <p className="text-sm text-muted-foreground">Loading contact details…</p>
    </div>
  );
}

export default function ContactUsPage(props: ContactUsPageProps) {
  return (
    <Suspense fallback={<ContactUsFallback />}>
      <ContactUsContent searchParams={props.searchParams} />
    </Suspense>
  );
}
