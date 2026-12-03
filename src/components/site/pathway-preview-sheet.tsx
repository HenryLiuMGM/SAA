"use client";

import Link from "next/link";
import { useEffect, useId, useRef } from "react";
import { Button } from "@/components/ui/button";
import { buildContactHref } from "@/lib/enquiry";
import { logInfo } from "@/lib/logger";
import {
  getProgrammesByCategory,
  programmeCategories,
  type ProgrammeCategoryId,
} from "@/lib/programmes";

type PathwayPreviewSheetProps = {
  categoryId: ProgrammeCategoryId | null;
  open: boolean;
  onClose: () => void;
};

export function PathwayPreviewSheet({
  categoryId,
  open,
  onClose,
}: PathwayPreviewSheetProps) {
  const titleId = useId();
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  const category = programmeCategories.find((c) => c.id === categoryId);
  const programmes = categoryId ? getProgrammesByCategory(categoryId) : [];

  useEffect(() => {
    if (!open) return;

    lastFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.classList.add("menu-open");
    const t = window.setTimeout(() => closeRef.current?.focus(), 50);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !sheetRef.current) return;
      const focusable = Array.from(
        sheetRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        last.focus();
        e.preventDefault();
      } else if (!e.shiftKey && document.activeElement === last) {
        first.focus();
        e.preventDefault();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
      lastFocusRef.current?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);

  if (!category) return null;

  const enquireHref = buildContactHref({ programme: category.title });

  return (
    <div
      className="imm-dialog"
      data-open={open ? "true" : "false"}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-hidden={!open}
    >
      <button
        type="button"
        className="imm-dialog-shade"
        aria-label="Close pathway preview"
        onClick={onClose}
        tabIndex={open ? 0 : -1}
      />
      <div ref={sheetRef} className="imm-dialog-sheet" tabIndex={-1}>
        <button
          ref={closeRef}
          type="button"
          className="absolute top-6 right-6 flex h-[43px] w-[43px] items-center justify-center border border-border bg-white text-[23px] text-primary"
          aria-label="Close pathway details"
          onClick={onClose}
          tabIndex={open ? 0 : -1}
        >
          ×
        </button>
        <p className="imm-eyebrow mb-4">Our Programmes / Pathway preview</p>
        <h2
          id={titleId}
          className="mb-4 font-heading text-[clamp(36px,4vw,58px)] font-semibold tracking-[-0.043em] text-foreground"
        >
          {category.title}
        </h2>
        <p className="mb-8 max-w-[410px] text-[14px] leading-relaxed text-muted-foreground">
          {category.description}
        </p>
        <ul className="mb-8 border-t border-border">
          {programmes.map((programme) => (
            <li key={programme.slug} className="border-b border-border">
              <Link
                href={`/programmes/${programme.slug}`}
                className="flex w-full items-center justify-between gap-4 px-3 py-[17px] -mx-3 text-[14px] font-semibold transition-colors hover:bg-blush hover:text-primary"
                tabIndex={open ? 0 : -1}
                onClick={() => {
                  logInfo("pathwayPreview.programmeClick", {
                    slug: programme.slug,
                    categoryId: category.id,
                    href: `/programmes/${programme.slug}`,
                  });
                }}
              >
                <span>{programme.title}</span>
                <span className="text-[13px] text-primary" aria-hidden>
                  ↗
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <Button
            render={<Link href={enquireHref} tabIndex={open ? 0 : -1} />}
            nativeButton={false}
            onClick={() => {
              logInfo("pathwayPreview.enquire", { categoryId: category.id });
              onClose();
            }}
          >
            Enquire About This Pathway <span aria-hidden>↗</span>
          </Button>
          <Button
            render={<Link href="/#programmes" tabIndex={open ? 0 : -1} />}
            nativeButton={false}
            variant="outline"
            onClick={() => {
              logInfo("pathwayPreview.viewAll", {
                categoryId: category.id,
                href: "/#programmes",
              });
              onClose();
            }}
          >
            View all programmes <span aria-hidden>↗</span>
          </Button>
        </div>
        <p className="mt-[18px] text-[11px] text-muted-foreground">
          This homepage preview complements the full programme directory and
          detail pages.
        </p>
      </div>
    </div>
  );
}
