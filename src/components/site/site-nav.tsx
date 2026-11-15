"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { getPrimaryNav, type NavItem } from "@/lib/site";
import { logError } from "@/lib/logger";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href?: string) {
  if (!href) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function NavLink({
  item,
  pathname,
}: {
  item: NavItem;
  pathname: string;
}) {
  if (item.children?.length) {
    return <NavGroup item={item} pathname={pathname} />;
  }

  if (!item.href) return null;

  const active = isActivePath(pathname, item.href);

  return (
    <Link
      href={item.href}
      className={cn(
        "rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active && "text-primary",
      )}
      aria-current={active ? "page" : undefined}
    >
      {item.label}
    </Link>
  );
}

function NavGroup({
  item,
  pathname,
}: {
  item: NavItem;
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const childActive = item.children?.some((child) =>
    isActivePath(pathname, child.href),
  );

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      try {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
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
    <div ref={containerRef} className="relative">
      <button
        type="button"
        className={cn(
          "inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
          (open || childActive) && "text-primary",
        )}
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
      >
        {item.label}
        <ChevronDown
          className={cn("size-4 transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>
      {open ? (
        <div
          id={menuId}
          role="menu"
          className="absolute left-0 top-full z-40 mt-1 min-w-[12rem] rounded-lg border border-border bg-background p-2 shadow-[0_8px_20px_rgba(0,0,0,0.08)] animate-shell-fade"
        >
          {item.children?.map((child) => {
            const active = isActivePath(pathname, child.href);
            return (
              <Link
                key={child.label}
                href={child.href}
                role="menuitem"
                className={cn(
                  "block rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-primary",
                  active && "bg-muted text-primary",
                )}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {child.label}
              </Link>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

export function SiteNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const items = getPrimaryNav();

  return (
    <nav
      aria-label="Primary"
      className={cn("hidden items-center gap-1 lg:flex", className)}
    >
      {items.map((item) => (
        <NavLink
          key={item.label}
          item={item}
          pathname={pathname}
        />
      ))}
    </nav>
  );
}
