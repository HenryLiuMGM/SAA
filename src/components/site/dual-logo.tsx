import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

type DualLogoProps = {
  className?: string;
  /** Compact sizing for sticky header */
  size?: "header" | "footer";
  priority?: boolean;
};

export function DualLogo({
  className,
  size = "header",
  priority = false,
}: DualLogoProps) {
  const isHeader = size === "header";
  const saaHeight = isHeader ? 48 : 56;
  const maaHeight = isHeader ? 44 : 52;

  const saaSrc = isHeader
    ? siteConfig.brands.primary.logoSrc
    : siteConfig.brands.primary.logoFooterSrc;

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex shrink-0 items-center gap-3 rounded-full sm:gap-4",
        className,
      )}
      aria-label={`${siteConfig.brands.primary.name} and ${siteConfig.brands.partner.name} — Home`}
    >
      <Image
        src={saaSrc}
        alt={siteConfig.brands.primary.logoAlt}
        width={isHeader ? 160 : 180}
        height={saaHeight}
        className={cn(
          isHeader ? "h-8 w-auto object-contain sm:h-10" : "h-12 w-auto object-contain sm:h-14",
        )}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
      <span
        aria-hidden
        className={cn(
          "h-6 w-px sm:h-8",
          isHeader ? "bg-wine/15" : "bg-white/25",
        )}
      />
      <Image
        src={siteConfig.brands.partner.logoSrc}
        alt={siteConfig.brands.partner.logoAlt}
        width={isHeader ? 140 : 160}
        height={maaHeight}
        className={cn(
          isHeader ? "h-7 w-auto object-contain sm:h-9" : "h-11 w-auto object-contain sm:h-12",
        )}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
      />
    </Link>
  );
}
