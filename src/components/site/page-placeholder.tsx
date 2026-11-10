import Link from "next/link";
import { EnquireCta } from "@/components/site/enquire-cta";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

type PagePlaceholderProps = {
  title: string;
  description: string;
  phaseNote?: string;
};

export function PagePlaceholder({
  title,
  description,
  phaseNote = "Content for this page will arrive in a later development batch. The shared header, footer and enquiry pattern are ready for staging review.",
}: PagePlaceholderProps) {
  return (
    <section className="editorial-edge mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
      <p className="mb-4 text-sm font-medium text-primary">
        {siteConfig.brands.primary.shortName} + {siteConfig.brands.partner.shortName}
      </p>
      <h1 className="mb-4 font-heading text-[40px] font-semibold leading-[1.06] tracking-[-0.04em] text-foreground max-sm:text-[32px]">
        {title}
      </h1>
      <p className="mb-4 text-base leading-[1.65] text-muted-foreground">
        {description}
      </p>
      <p className="mb-8 text-sm leading-relaxed text-muted-foreground">
        {siteConfig.collaboration}
      </p>
      <p className="mb-10 rounded-lg border border-border bg-blush px-4 py-3 text-sm text-foreground">
        {phaseNote}
      </p>
      <div className="flex flex-wrap gap-3">
        <EnquireCta label="Speak With Our Team" size="lg" />
        <Button
          render={<Link href="/our-programmes" />}
          nativeButton={false}
          variant="outline"
          size="lg"
        >
          Explore Our Programmes
        </Button>
      </div>
    </section>
  );
}
