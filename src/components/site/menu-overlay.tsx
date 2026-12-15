"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { setScrollLocked } from "@/components/editorial/motion-runtime";
import { EnquireCta } from "@/components/site/enquire-cta";
import { buildWhatsAppUrl } from "@/lib/enquiry";
import { programmeCategories } from "@/lib/programmes";
import { getPrimaryNav, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

const SILK = [0.16, 1, 0.3, 1] as const;
const CURTAIN = [0.76, 0, 0.24, 1] as const;

type MenuOverlayProps = {
  open: boolean;
  onClose: (returnFocus?: boolean) => void;
  pathname: string;
};

function isActive(pathname: string, href?: string) {
  if (!href || href.includes("#")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Full-screen menu: big serif primary links + pathways and contact at a glance. */
export function MenuOverlay({ open, onClose, pathname }: MenuOverlayProps) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const items = getPrimaryNav();

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    setScrollLocked(true);
    const inertTargets = Array.from(
      document.querySelectorAll<HTMLElement>("main, footer, [data-fab]"),
    );
    inertTargets.forEach((node) => node.setAttribute("inert", ""));

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onCloseRef.current(true);
    }
    document.addEventListener("keydown", onKeyDown);

    const frame = requestAnimationFrame(() => {
      panelRef.current?.querySelector<HTMLElement>("a[href]")?.focus({ preventScroll: true });
    });

    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      inertTargets.forEach((node) => node.removeAttribute("inert"));
      setScrollLocked(false);
    };
  }, [open]);

  const rise = (index: number) =>
    reduce
      ? { initial: false as const }
      : {
          initial: { y: "105%" },
          animate: { y: "0%", transition: { delay: 0.28 + index * 0.06, duration: 1, ease: SILK } },
          exit: { y: "105%", transition: { duration: 0.35, ease: CURTAIN } },
        };

  const fade = (delay: number) =>
    reduce
      ? { initial: false as const }
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0, transition: { delay, duration: 0.9, ease: SILK } },
          exit: { opacity: 0, transition: { duration: 0.2 } },
        };

  const navigate = () => onCloseRef.current(false);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="menu"
          id="site-menu"
          ref={panelRef}
          role="dialog"
          aria-label="Site menu"
          data-lenis-prevent
          className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-[190] overflow-y-auto bg-blush"
          initial={
            reduce
              ? { opacity: 0 }
              : { clipPath: "inset(0% 0% 100% 0% round 0px 0px 56px 56px)" }
          }
          animate={
            reduce
              ? { opacity: 1 }
              : { clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)" }
          }
          exit={
            reduce
              ? { opacity: 0 }
              : { clipPath: "inset(0% 0% 100% 0% round 0px 0px 56px 56px)" }
          }
          transition={{ duration: reduce ? 0.15 : 0.85, ease: CURTAIN }}
        >
          <div className="ed-container grid min-h-full gap-12 pt-6 pb-14 lg:grid-cols-[1.35fr_1fr] lg:gap-20 lg:pt-12">
            <nav aria-label="Primary">
              <ul className="border-t border-line">
                {items.map((item, index) => (
                  <li key={item.label} className="border-b border-line">
                    <div className="overflow-hidden">
                      <motion.div {...rise(index)}>
                        {item.href ? (
                          <Link
                            href={item.href}
                            onClick={navigate}
                            aria-current={isActive(pathname, item.href) ? "page" : undefined}
                            className={cn(
                              "group flex items-center justify-between gap-6 py-3 font-display text-[clamp(2rem,5.2vw,4.25rem)] leading-[1.05] tracking-[-0.03em] text-ink transition-colors duration-500 hover:text-brand sm:py-4",
                              isActive(pathname, item.href) && "text-brand",
                            )}
                            style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144' }}
                          >
                            <span className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3">
                              {item.label}
                            </span>
                            <ArrowIcon className="size-6 shrink-0 -translate-x-3 text-brand opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                          </Link>
                        ) : (
                          <div className="py-3 sm:py-4">
                            <p
                              className="font-display text-[clamp(2rem,5.2vw,4.25rem)] leading-[1.05] tracking-[-0.03em] text-ink"
                              style={{ fontVariationSettings: '"SOFT" 100, "opsz" 144' }}
                            >
                              {item.label}
                            </p>
                            <ul className="mt-2 flex flex-wrap gap-x-7">
                              {item.children?.map((child) => (
                                <li key={child.label}>
                                  <Link
                                    href={child.href}
                                    onClick={navigate}
                                    aria-current={isActive(pathname, child.href) ? "page" : undefined}
                                    className={cn(
                                      "ed-link ed-link--plain min-h-11 text-[17px] font-medium",
                                      isActive(pathname, child.href) && "text-brand",
                                    )}
                                  >
                                    {child.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </motion.div>
                    </div>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col gap-10 lg:pt-2">
              <motion.div {...fade(0.45)}>
                <p className="text-[14px] font-semibold text-ink-soft mb-4">Programme pathways</p>
                <ul className="grid gap-1">
                  {programmeCategories.map((category) => (
                    <li key={category.id}>
                      <Link
                        href={`/our-programmes#${category.id}`}
                        onClick={navigate}
                        className="ed-link ed-link--plain text-[17px] font-medium"
                      >
                        {category.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div {...fade(0.55)} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
                <div>
                  <p className="text-[14px] font-semibold text-ink-soft mb-3">Visit</p>
                  <a
                    href={siteConfig.contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-[15px] leading-relaxed text-ink hover:text-brand"
                  >
                    {siteConfig.contact.address}
                  </a>
                  <p className="mt-1 text-[14px] text-ink-soft">
                    Nearest MRT: {siteConfig.contact.nearestMrt}
                  </p>
                </div>
                <div>
                  <p className="text-[14px] font-semibold text-ink-soft mb-3">Talk to us</p>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-[15px] text-ink hover:text-brand"
                  >
                    WhatsApp {siteConfig.contact.phoneDisplay}
                  </a>
                  <a
                    href={siteConfig.contact.emailHref}
                    className="block break-words text-[15px] text-ink hover:text-brand"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </motion.div>

              <motion.div {...fade(0.65)} className="mt-auto flex flex-wrap items-center gap-3">
                <EnquireCta label="Enquire now" size="lg" />
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[14px] text-ink-soft">
                  {siteConfig.social.map((channel) => (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-brand"
                    >
                      {channel.label}
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function ArrowIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M5 12h14m0 0-5.5-5.5M19 12l-5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
