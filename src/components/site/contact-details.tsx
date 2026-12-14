import { Clock, Mail, MapPin, MessageCircle, TrainFront } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const { contact } = siteConfig;

/** Address, channels and opening hours. `tone="light"` is for red panels. */
export function ContactDetails({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const light = tone === "light";
  const soft = light ? "text-white/80" : "text-cocoa-soft";
  const iconWrap = cn(
    "grid size-11 shrink-0 place-items-center rounded-full",
    light ? "bg-white/15 text-white" : "bg-petal text-brand",
  );
  const linkClass = cn(
    "font-heading text-[18px] font-semibold tracking-[-0.01em] underline-offset-4 hover:underline",
    light ? "text-white" : "text-cocoa",
  );

  return (
    <div className={cn("grid gap-6", className)}>
      <ul className="grid gap-5">
        <li className="flex gap-4">
          <span className={iconWrap}>
            <MapPin className="size-5" aria-hidden />
          </span>
          <div>
            <a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
              {contact.address}
            </a>
            <p className={cn("mt-1 flex items-center gap-1.5 text-[15px]", soft)}>
              <TrainFront className="size-4 shrink-0" aria-hidden />
              Nearest MRT: {contact.nearestMrt}
            </p>
          </div>
        </li>
        <li className="flex gap-4">
          <span className={iconWrap}>
            <MessageCircle className="size-5" aria-hidden />
          </span>
          <div>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className={linkClass}>
              WhatsApp {contact.phoneDisplay}
            </a>
            <p className={cn("mt-1 text-[15px]", soft)}>
              or call{" "}
              <a href={contact.phoneHref} className="underline underline-offset-4">
                {contact.phoneDisplay}
              </a>
            </p>
          </div>
        </li>
        <li className="flex gap-4">
          <span className={iconWrap}>
            <Mail className="size-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <a href={contact.emailHref} className={cn(linkClass, "break-all")}>
              {contact.email}
            </a>
          </div>
        </li>
      </ul>

      <details
        className={cn(
          "group rounded-[24px] p-5",
          light ? "bg-white/10" : "bg-blush",
        )}
      >
        <summary className="flex cursor-pointer list-none items-center gap-3 [&::-webkit-details-marker]:hidden">
          <span className={iconWrap}>
            <Clock className="size-5" aria-hidden />
          </span>
          <span className={cn("font-heading text-[18px] font-semibold", light ? "text-white" : "text-cocoa")}>
            Opening hours
          </span>
          <span
            aria-hidden
            className={cn(
              "ml-auto grid size-8 place-items-center rounded-full text-lg leading-none transition-transform duration-300 group-open:rotate-45",
              light ? "bg-white text-brand" : "bg-white text-brand",
            )}
          >
            +
          </span>
        </summary>
        <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[15px]">
          {contact.hours.map((row) => (
            <div key={row.day} className="contents">
              <dt className={light ? "text-white" : "text-cocoa"}>{row.day}</dt>
              <dd className={soft}>{row.time}</dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}

export function CentreMap({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[28px] bg-petal", className)}>
      <iframe
        src={siteConfig.contact.mapEmbedUrl}
        title={`Map of ${siteConfig.brands.primary.name}, ${siteConfig.contact.address}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block h-full min-h-[260px] w-full border-0"
      />
    </div>
  );
}
