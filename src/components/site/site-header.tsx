"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useRef, useState } from "react";
import { DualLogo } from "@/components/site/dual-logo";
import { EnquireCta } from "@/components/site/enquire-cta";
import { MenuOverlay } from "@/components/site/menu-overlay";
import { cn } from "@/lib/utils";

/** Always-visible quick links; the full map lives in the menu overlay. */
const quickLinks = [
  { label: "Programmes", href: "/our-programmes" },
  { label: "Getting started", href: "/getting-started" },
  { label: "Contact", href: "/contact-us" },
];

function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  // Close the menu whenever the route changes (e.g. via its Enquire button).
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setOpen(false);
  }
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => {
    // Same-value updates bail out, so this only re-renders at the threshold.
    setScrolled(value > 12);
  });

  function close(returnFocus = true) {
    setOpen(false);
    if (returnFocus) menuButtonRef.current?.focus();
  }

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-[200] h-[var(--header-h)] transition-[background-color,box-shadow] duration-500",
          open
            ? "bg-blush"
            : scrolled
              ? "bg-white/90 shadow-[0_1px_0_var(--line)] backdrop-blur-xl"
              : "bg-white",
        )}
        style={{ viewTransitionName: "site-header" }}
      >
        <div className="ed-container flex h-full items-center justify-between gap-4">
          <DualLogo priority size="header" />

          <div className="flex items-center gap-1.5 sm:gap-2">
            <nav
              aria-label="Quick links"
              className="mr-4 hidden items-center gap-8 lg:flex"
            >
              {quickLinks.map((link) => {
                const active = isActive(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "ed-link ed-link--plain text-[15px] font-medium",
                      active && "text-brand",
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <EnquireCta label="Enquire" size="sm" className="max-[359px]:hidden" />

            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
              className="group inline-flex h-10 items-center gap-2.5 rounded-full px-3 text-[14px] font-semibold text-ink transition-colors hover:bg-blush sm:pl-4"
            >
              <span className="hidden sm:inline">{open ? "Close" : "Menu"}</span>
              <span aria-hidden className="relative block h-3 w-5">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-[1.5px] w-5 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    open && "translate-y-[5px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-[1.5px] rounded-full bg-current transition-[transform,width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                    open
                      ? "w-5 -translate-y-[5.5px] -rotate-45"
                      : "w-3.5 group-hover:w-5",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>
      <MenuOverlay open={open} onClose={close} pathname={pathname} />
    </>
  );
}
