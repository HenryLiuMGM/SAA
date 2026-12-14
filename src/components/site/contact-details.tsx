import { Fragment } from "react";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const { contact } = siteConfig;

type Row = { label: string; value: string; note?: string; href: string; target?: string; rel?: string };

type ToneProps = {
  /** "light" is white text for red backgrounds. */
  tone?: "dark" | "light";
  className?: string;
};

/** WhatsApp, phone, email and address as plain, tappable text. */
export function ContactDetails({ tone = "dark", className }: ToneProps) {
  const light = tone === "light";
  const external = { target: "_blank", rel: "noopener noreferrer" };
  const rows: Row[] = [
    { label: "WhatsApp", value: contact.phoneDisplay, href: buildWhatsAppUrl(), ...external },
    { label: "Call", value: contact.phoneDisplay, href: contact.phoneHref },
    { label: "Email", value: contact.email, href: contact.emailHref },
    {
      label: "Visit",
      value: contact.address,
      note: `Nearest MRT: ${contact.nearestMrt}`,
      href: contact.mapsUrl,
      ...external,
    },
  ];

  return (
    <dl className={cn("border-b", light ? "border-white/25" : "border-line", className)}>
      {rows.map(({ label, value, note, ...link }) => (
        <div
          key={label}
          className={cn(
            "grid items-baseline gap-x-4 border-t py-3.5 sm:grid-cols-[92px_1fr]",
            light ? "border-white/25" : "border-line",
          )}
        >
          <dt className={cn("text-[15px]", light ? "text-white/85" : "text-cocoa-soft")}>{label}</dt>
          <dd className="min-w-0">
            <a
              {...link}
              className={cn(
                "inline-block py-0.5 text-[17px] leading-snug font-semibold wrap-anywhere max-[360px]:text-[15px] underline-offset-4 hover:underline",
                light ? "text-white" : "text-cocoa hover:text-brand",
              )}
            >
              {/* Long email addresses may break after the @ */}
              {value.split(/(?<=@)/).map((part, index) => (
                <Fragment key={part}>
                  {index > 0 ? <wbr /> : null}
                  {part}
                </Fragment>
              ))}
            </a>
            {note ? (
              <p className={cn("text-[15px]", light ? "text-white/85" : "text-cocoa-soft")}>{note}</p>
            ) : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function OpeningHours({ tone = "dark", className }: ToneProps) {
  const light = tone === "light";
  return (
    <div className={className}>
      <h3 className={cn("text-[20px]", light ? "text-white" : "text-cocoa")}>Opening hours</h3>
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-8 gap-y-1 text-[16px]">
        {contact.hours.map((row) => (
          <div key={row.day} className="contents">
            <dt className={light ? "text-white/85" : "text-cocoa-soft"}>{row.day}</dt>
            <dd className={cn("tabular-nums", light ? "text-white" : "text-cocoa")}>{row.time}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function CentreMap({ className }: { className?: string }) {
  return (
    <div className={cn("bubble [--r:36px]", className)}>
      <iframe
        src={contact.mapEmbedUrl}
        aria-label={`Map of ${siteConfig.brands.primary.name}, ${contact.address}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block size-full border-0"
      />
    </div>
  );
}
