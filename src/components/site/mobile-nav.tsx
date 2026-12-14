"use client";

import { AnimatePresence, motion, type Variants } from "motion/react";
import { useLenis } from "lenis/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, MessageCircle, Phone } from "lucide-react";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { EnquireCta } from "@/components/site/enquire-cta";
import { isActivePath } from "@/components/site/site-nav";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { logError } from "@/lib/logger";
import { getPrimaryNav, siteConfig, type NavItem } from "@/lib/site";
import { cn } from "@/lib/utils";

const noopSubscribe = () => () => {};

const listVariants: Variants = {
  closed: {},
  open: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } },
};

const itemVariants: Variants = {
  closed: { opacity: 0, y: 24 },
  open: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 320, damping: 26 } },
};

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
  const big =
    "flex w-full items-center justify-between py-3 text-left font-heading text-[34px] leading-none font-semibold tracking-[-0.03em] text-cocoa transition-colors hover:text-brand";

  if (item.children?.length) {
    const childActive = item.children.some((child) => isActivePath(pathname, child.href));
    return (
      <motion.li variants={itemVariants}>
        <button
          type="button"
          className={cn(big, (expanded || childActive) && "text-brand")}
          aria-expanded={expanded}
          aria-controls={panelId}
          onClick={() => setExpanded((value) => !value)}
        >
          {item.label}
          <ChevronDown
            className={cn("size-7 transition-transform duration-300", expanded && "rotate-180")}
            aria-hidden
          />
        </button>
        <AnimatePresence initial={false}>
          {expanded ? (
            <motion.div
              id={panelId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              className="overflow-hidden"
            >
              <div className="flex flex-wrap gap-2 pt-1 pb-4">
                {item.children.map((child) => (
                  <Link
                    key={child.label}
                    href={child.href}
                    className="rounded-full bg-white px-4 py-2.5 text-[15px] font-medium text-wine"
                    onClick={onNavigate}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </motion.li>
    );
  }

  if (!item.href) return null;
  const active = isActivePath(pathname, item.href);

  return (
    <motion.li variants={itemVariants}>
      <Link
        href={item.href}
        className={cn(big, active && "text-brand")}
        aria-current={active ? "page" : undefined}
        onClick={onNavigate}
      >
        {item.label}
        {active ? <span aria-hidden className="size-3 rounded-full bg-brand" /> : null}
      </Link>
    </motion.li>
  );
}

export function MobileNav() {
  const [open, setOpen] = useState(false);
  // Portal target only exists on the client.
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const pathname = usePathname();
  const panelId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const items = getPrimaryNav();
  const lenis = useLenis();

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    lenis?.stop();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        openButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      // Keep Tab inside the open menu.
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button");
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    // The menu is hidden from lg up, so never leave the page locked behind it.
    const desktop = window.matchMedia("(min-width: 1024px)");
    function onDesktop() {
      if (desktop.matches) setOpen(false);
    }

    try {
      closeButtonRef.current?.focus();
    } catch (error) {
      logError("MobileNav.focusClose", error);
    }

    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open, lenis]);

  const overlay = (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="mobile-menu"
          ref={dialogRef}
          id={panelId}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          data-lenis-prevent
          className="mesh-soft fixed inset-0 z-[300] flex flex-col overflow-y-auto lg:hidden"
          initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
          animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
          exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
          transition={{ type: "spring", stiffness: 180, damping: 28 }}
        >
          <div className="shell flex h-[var(--header-h)] shrink-0 items-center justify-between">
            <p className="font-heading text-lg font-semibold text-wine">Menu</p>
            <button
              ref={closeButtonRef}
              type="button"
              className="grid size-12 place-items-center rounded-full bg-white text-wine shadow-[0_10px_24px_-12px_rgb(126_13_36/0.5)]"
              aria-label="Close menu"
              onClick={() => {
                setOpen(false);
                openButtonRef.current?.focus();
              }}
            >
              <span aria-hidden className="relative block size-4">
                <span className="absolute top-1/2 left-0 h-0.5 w-4 -translate-y-1/2 rotate-45 rounded-full bg-current" />
                <span className="absolute top-1/2 left-0 h-0.5 w-4 -translate-y-1/2 -rotate-45 rounded-full bg-current" />
              </span>
            </button>
          </div>

          <nav aria-label="Mobile" className="shell flex-1 pt-6">
            <motion.ul variants={listVariants} initial="closed" animate="open" className="divide-y divide-wine/10">
              {items.map((item) => (
                <MobileNavItem
                  key={item.label}
                  item={item}
                  pathname={pathname}
                  onNavigate={() => setOpen(false)}
                />
              ))}
            </motion.ul>
          </nav>

          <motion.div
            className="shell grid gap-3 pt-8 pb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0, transition: { delay: 0.35, type: "spring", stiffness: 260, damping: 26 } }}
          >
            <EnquireCta className="w-full" label="Enquire now" size="lg" withArrow onNavigate={() => setOpen(false)} />
            <div className="grid grid-cols-2 gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white font-heading text-[15px] font-semibold text-wine"
              >
                <MessageCircle className="size-4" aria-hidden />
                WhatsApp
              </a>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white font-heading text-[15px] font-semibold text-wine"
              >
                <Phone className="size-4" aria-hidden />
                Call us
              </a>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );

  return (
    <div className="lg:hidden">
      <button
        ref={openButtonRef}
        type="button"
        className="group grid size-11 place-items-center rounded-full bg-wine text-white transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-105 active:scale-95"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label="Open menu"
        onClick={() => setOpen(true)}
      >
        <span aria-hidden className="flex w-[18px] flex-col gap-[5px]">
          <span className="h-0.5 w-full rounded-full bg-current" />
          <span className="h-0.5 w-3/4 rounded-full bg-current transition-[width] duration-300 group-hover:w-full" />
        </span>
      </button>
      {mounted ? createPortal(overlay, document.body) : null}
    </div>
  );
}
