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
        "inline-flex items-center gap-4 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:gap-5",
        !isHeader && "focus-visible:ring-offset-foreground",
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
          "h-10 w-auto object-contain sm:h-12",
          !isHeader && "h-12 sm:h-14",
        )}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        style={{ width: "auto" }}
      />
      <span
        aria-hidden
        className={cn(
          "hidden h-8 w-px sm:block",
          isHeader ? "bg-border" : "bg-white/25",
        )}
      />
      <Image
        src={siteConfig.brands.partner.logoSrc}
        alt={siteConfig.brands.partner.logoAlt}
        width={isHeader ? 140 : 160}
        height={maaHeight}
        className={cn(
          "h-9 w-auto object-contain sm:h-11",
          !isHeader && "h-11 sm:h-12",
        )}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        style={{ width: "auto" }}
      />
    </Link>
  );
}
