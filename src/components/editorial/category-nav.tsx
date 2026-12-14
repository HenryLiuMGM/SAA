"use client";

import { useEffect, useRef, useState } from "react";
import { ANCHOR_SCROLL, getLenis } from "@/components/editorial/motion-runtime";
import { cn } from "@/lib/utils";

type Category = { id: string; title: string };

/**
 * Sticky pathway index for /our-programmes. Highlights the section in view and
 * keeps the active chip scrolled into view on small screens.
 */
export function CategoryNav({ categories }: { categories: Category[] }) {
  const [active, setActive] = useState(categories[0]?.id ?? "");
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = categories
      .map((category) => document.getElementById(category.id))
      .filter((node): node is HTMLElement => Boolean(node));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) {
          setActive(visible.target.id);
          return;
        }
        // Back above the first pathway: reset rather than keep the last one.
        const first = sections[0];
        if (first && first.getBoundingClientRect().top > 0) setActive(first.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [categories]);

  useEffect(() => {
    const list = listRef.current;
    const chip = list?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!list || !chip) return;
    const target = chip.offsetLeft - (list.clientWidth - chip.offsetWidth) / 2;
    list.scrollTo({ left: target, behavior: "smooth" });
  }, [active]);

  function jump(event: React.MouseEvent<HTMLAnchorElement>, id: string) {
    const lenis = getLenis();
    const target = document.getElementById(id);
    if (!lenis || !target) return;
    event.preventDefault();
    // Keep Lenis' own window-level anchor handler from starting a second scroll.
    event.stopPropagation();
    // Offset comes from the section's scroll-margin-top.
    lenis.scrollTo(target, ANCHOR_SCROLL);
    history.replaceState(null, "", `#${id}`);
  }

  return (
    <nav
      aria-label="Programme pathways"
      className="sticky top-[var(--header-h)] z-40 border-y border-line bg-white/92 backdrop-blur-xl"
    >
      <ul
        ref={listRef}
        className="ed-container flex gap-2 overflow-x-auto py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {categories.map((category) => {
          const isActive = active === category.id;
          return (
            <li key={category.id} className="shrink-0">
              <a
                href={`#${category.id}`}
                data-id={category.id}
                aria-current={isActive ? "true" : undefined}
                onClick={(event) => jump(event, category.id)}
                className={cn(
                  "inline-flex h-10 items-center rounded-full px-5 text-[14px] font-semibold transition-[background-color,color] duration-500",
                  isActive ? "bg-ink text-white" : "text-ink hover:bg-blush",
                )}
              >
                {category.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
