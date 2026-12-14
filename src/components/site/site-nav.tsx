"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useId, useState } from "react";
import { getPrimaryNav } from "@/lib/site";
import { cn } from "@/lib/utils";

export function isActivePath(pathname: string, href?: string) {
  if (!href || href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop links. One underline marks the current page and glides to whatever is pointed at. */
export function SiteNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const [hovered, setHovered] = useState<string | null>(null);
  const lineId = useId();
  // The logo already goes home.
  const items = getPrimaryNav().filter((item) => item.href !== "/");
  const current = items.find((item) => isActivePath(pathname, item.href))?.href ?? null;
  const lined = hovered ?? current;

  return (
    <nav
      aria-label="Primary"
      className={cn("hidden items-center gap-1 lg:flex", className)}
      onPointerLeave={() => setHovered(null)}
      onBlur={() => setHovered(null)}
    >
      {items.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          aria-current={item.href === current ? "page" : undefined}
          onPointerEnter={() => setHovered(item.href)}
          onFocus={() => setHovered(item.href)}
          className={cn(
            "relative inline-flex h-11 items-center rounded-full px-4 text-[16px] font-medium whitespace-nowrap transition-colors duration-200 hover:text-brand",
            item.href === current ? "text-brand" : "text-cocoa",
          )}
        >
          {item.label}
          {lined === item.href ? (
            <motion.span
              aria-hidden
              layoutId={lineId}
              className="absolute inset-x-4 bottom-1.5 h-[3px] rounded-full bg-brand"
              transition={{ type: "spring", stiffness: 420, damping: 36 }}
            />
          ) : null}
        </Link>
      ))}
    </nav>
  );
}
