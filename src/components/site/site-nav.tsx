"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { logError } from "@/lib/logger";
import { getPrimaryNav, type NavItem } from "@/lib/site";
import { cn } from "@/lib/utils";

export function isActivePath(pathname: string, href?: string) {
  if (!href || href === "#" || href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const PILL_SPRING = { type: "spring", stiffness: 420, damping: 34 } as const;

const linkClass =
  "relative z-10 inline-flex h-10 items-center gap-1 rounded-full px-4 text-[15px] font-medium text-cocoa transition-colors duration-200 hover:text-wine focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/40";

/** Petal pill that glides between links under the pointer. */
function HoverPill({ show, layoutId }: { show: boolean; layoutId: string }) {
  return show ? (
    <motion.span
      layoutId={layoutId}
      className="absolute inset-0 -z-0 rounded-full bg-petal"
      transition={PILL_SPRING}
    />
  ) : null;
}

function NavGroup({
  item,
  pathname,
  hovered,
  onHover,
  pillId,
}: {
  item: NavItem;
  pathname: string;
  hovered: boolean;
  onHover: () => void;
  pillId: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const childActive = item.children?.some((child) => isActivePath(pathname, child.href));

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      try {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setOpen(false);
        }
      } catch (error) {
        logError("SiteNav.outsideClick", error);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative" onPointerEnter={onHover}>
      <button
        type="button"
        className={cn(linkClass, (open || childActive) && "text-wine")}
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
      >
        <HoverPill show={hovered || open} layoutId={pillId} />
        <span className="relative">{item.label}</span>
        <ChevronDown
          className={cn(
            "relative size-4 transition-transform duration-300",
            open && "rotate-180",
          )}
          aria-hidden
        />
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            id={menuId}
            role="menu"
            initial={{ opacity: 0, scale: 0.92, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -4 }}
            transition={{ type: "spring", stiffness: 520, damping: 32 }}
            style={{ transformOrigin: "top left" }}
            className="absolute top-[calc(100%+10px)] left-0 z-40 min-w-[15rem] rounded-[22px] border border-line bg-white p-2 shadow-[0_24px_48px_-24px_rgb(126_13_36/0.4)]"
          >
            {item.children?.map((child) => {
              const active = isActivePath(pathname, child.href);
              return (
                <Link
                  key={child.label}
                  href={child.href}
                  role="menuitem"
                  className={cn(
                    "block rounded-[14px] px-4 py-3 text-[15px] font-medium text-cocoa transition-colors hover:bg-petal hover:text-wine",
                    active && "bg-petal text-wine",
                  )}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {child.label}
                </Link>
              );
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function SiteNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const items = getPrimaryNav();
  const [hovered, setHovered] = useState<string | null>(null);
  const pillId = useId();

  return (
    <nav
      aria-label="Primary"
      className={cn("hidden items-center lg:flex", className)}
      onPointerLeave={() => setHovered(null)}
    >
      {items.map((item) => {
        if (item.children?.length) {
          return (
            <NavGroup
              key={item.label}
              item={item}
              pathname={pathname}
              hovered={hovered === item.label}
              onHover={() => setHovered(item.label)}
              pillId={pillId}
            />
          );
        }
        if (!item.href) return null;
        const active = isActivePath(pathname, item.href);
        return (
          <Link
            key={item.label}
            href={item.href}
            className={cn(linkClass, active && "text-wine")}
            aria-current={active ? "page" : undefined}
            onPointerEnter={() => setHovered(item.label)}
            onFocus={() => setHovered(item.label)}
          >
            <HoverPill show={hovered === item.label} layoutId={pillId} />
            {active ? <span aria-hidden className="relative size-1.5 rounded-full bg-brand" /> : null}
            <span className="relative">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
