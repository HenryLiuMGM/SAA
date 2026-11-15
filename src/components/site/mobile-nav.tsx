"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { EnquireCta } from "@/components/site/enquire-cta";
import { getPrimaryNav, type NavItem } from "@/lib/site";
import { logError } from "@/lib/logger";
import { cn } from "@/lib/utils";

function isActivePath(pathname: string, href?: string) {
  if (!href) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function MobileNavItem({
  item,
  pathname,
  onNavigate,
}: {
  item: NavItem;
  pathname: string;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();

  if (item.children?.length) {
    const childActive = item.children.some((child) =>
      isActivePath(pathname, child.href),
    );

    return (
      <div className="border-b border-border">
        <button
          type="button"
          className={cn(
            "flex w-full items-center justify-between px-1 py-3 text-left text-base font-semibold text-foreground",
            (expanded || childActive) && "text-primary",
          )}
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded((value) => !value)}
        >
          {item.label}
          <ChevronDown
            className={cn(
              "size-5 transition-transform",
              expanded && "rotate-180",
            )}
            aria-hidden
          />
        </button>
        {expanded ? (
          <div id={panelId} className="pb-3 pl-3">
            {item.children.map((child) => {
              const active = isActivePath(pathname, child.href);
              return (
                <Link
                  key={child.label}
                  href={child.href}
                  className={cn(
                    "block rounded-md px-2 py-2.5 text-sm font-medium text-foreground hover:bg-muted hover:text-primary",
                    active && "bg-muted text-primary",
                  )}
                  aria-current={active ? "page" : undefined}
                  onClick={onNavigate}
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

  if (!item.href) return null;

  const active = isActivePath(pathname, item.href);

  return (
    <Link
      href={item.href}
      className={cn(
        "block border-b border-border px-1 py-3 text-base font-semibold text-foreground hover:text-primary",
        active && "text-primary",
      )}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
    >
      {item.label}
    </Link>
  );
}

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const items = getPrimaryNav();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    try {
      closeButtonRef.current?.focus();
    } catch (error) {
      logError("MobileNav.focusClose", error);
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="inline-flex size-11 items-center justify-center rounded-md border border-border bg-background text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {open ? (
        <div
          className="fixed inset-0 z-50 bg-foreground/40 animate-shell-fade"
          onClick={() => setOpen(false)}
          aria-hidden
        >
          <div
            id={panelId}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-background shadow-[0_20px_40px_rgba(0,0,0,0.12)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <p className="text-sm font-semibold text-foreground">Menu</p>
              <button
                ref={closeButtonRef}
                type="button"
                className="inline-flex size-11 items-center justify-center rounded-md text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <X className="size-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-2" aria-label="Mobile">
              {items.map((item) => (
                <MobileNavItem
                  key={item.label}
                  item={item}
                  pathname={pathname}
                  onNavigate={() => setOpen(false)}
                />
              ))}
            </nav>

            <div className="border-t border-border p-4">
              <EnquireCta className="w-full" label="Enquire" size="lg" />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
