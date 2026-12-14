"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { logError } from "@/lib/logger";
import { cn } from "@/lib/utils";

type SelectProps = {
  id: string;
  /** Submitted with the form through a hidden input. Leave out when the list is not a form field. */
  name?: string;
  options: readonly string[];
  defaultValue?: string;
  /** Pass with onValueChange to control the choice from outside. */
  value?: string;
  onValueChange?: (value: string) => void;
  /** Shown while nothing is chosen. */
  placeholder?: string;
  className?: string;
  required?: boolean;
  disabled?: boolean;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
};

const LIST_MAX_HEIGHT = 296;

/**
 * Our own dropdown (no native <select>). Follows the ARIA select-only combobox
 * pattern: focus stays on the button while arrows, Home/End and typing move
 * the highlighted option.
 */
export function Select({
  id,
  name,
  options,
  defaultValue = "",
  value: controlled,
  onValueChange,
  placeholder = "Select an option",
  className,
  required,
  disabled,
  ...aria
}: SelectProps) {
  const [chosen, setChosen] = useState(defaultValue);
  const value = controlled ?? chosen;
  const [open, setOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: "", at: 0 });
  const listId = useId();
  const optionId = (index: number) => `${listId}-${index}`;

  function show(index = Math.max(options.indexOf(value), 0)) {
    const box = rootRef.current?.getBoundingClientRect();
    if (box) {
      const below = window.innerHeight - box.bottom;
      setOpenUp(below < LIST_MAX_HEIGHT + 16 && box.top > below);
    }
    setActive(index);
    setOpen(true);
  }

  function choose(index: number) {
    const option = options[index];
    if (option !== undefined) {
      setChosen(option);
      onValueChange?.(option);
    }
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Keep the highlighted option in view without moving the page.
  useEffect(() => {
    const list = listRef.current;
    const item = list?.children[active] as HTMLElement | undefined;
    if (!open || !list || !item) return;
    if (item.offsetTop < list.scrollTop) list.scrollTop = item.offsetTop - 6;
    else if (item.offsetTop + item.offsetHeight > list.scrollTop + list.clientHeight)
      list.scrollTop = item.offsetTop + item.offsetHeight - list.clientHeight + 6;
  }, [open, active]);

  function findTyped(key: string) {
    const now = Date.now();
    const text = now - typed.current.at < 600 ? typed.current.text + key : key;
    typed.current = { text, at: now };
    const query = text.toLowerCase();
    // A fresh letter starts after the current option, so repeats cycle matches.
    const start = text.length === 1 ? active + 1 : active;
    for (let step = 0; step < options.length; step += 1) {
      const index = (start + step) % options.length;
      if (options[index].toLowerCase().startsWith(query)) return index;
    }
    return -1;
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    try {
      const { key } = event;
      if (event.ctrlKey || event.metaKey) return;
      const last = options.length - 1;
      const typing = key.length === 1 && (key !== " " || Date.now() - typed.current.at < 600);

      if (typing) {
        event.preventDefault();
        const index = findTyped(key);
        if (index >= 0) {
          if (open) setActive(index);
          else show(index);
        }
        return;
      }

      if (!open) {
        if (["ArrowDown", "ArrowUp", "Enter", " "].includes(key)) {
          event.preventDefault();
          show();
        } else if (key === "Home" || key === "End") {
          event.preventDefault();
          show(key === "Home" ? 0 : last);
        }
        return;
      }

      const moves: Record<string, number> = {
        ArrowDown: Math.min(active + 1, last),
        ArrowUp: Math.max(active - 1, 0),
        PageDown: Math.min(active + 5, last),
        PageUp: Math.max(active - 5, 0),
        Home: 0,
        End: last,
      };
      if (event.altKey && key === "ArrowUp") {
        event.preventDefault();
        choose(active);
      } else if (key in moves) {
        event.preventDefault();
        setActive(moves[key]);
      } else if (key === "Enter" || key === " ") {
        event.preventDefault();
        choose(active);
      } else if (key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
      } else if (key === "Tab") {
        choose(active);
      }
    } catch (error) {
      logError("Select.onKeyDown", error, { name });
    }
  }

  return (
    <div ref={rootRef} className={cn("relative", open && "z-30")}>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        id={id}
        role="combobox"
        data-slot="select"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-required={required}
        disabled={disabled}
        {...aria}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKeyDown}
        onBlur={() => setOpen(false)}
        className={cn(
          "flex h-12 w-full cursor-pointer items-center justify-between gap-3 rounded-[14px] border-2 border-input bg-white px-4 py-2 text-left text-[15px] text-foreground transition-[box-shadow,border-color] outline-none hover:border-coral focus-visible:border-ring focus-visible:ring-4 focus-visible:ring-ring/15 disabled:cursor-not-allowed disabled:opacity-50 aria-expanded:border-ring aria-expanded:ring-4 aria-expanded:ring-ring/15 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
          className,
        )}
      >
        <span className={cn("truncate", !value && "text-muted-foreground")}>
          {value || placeholder}
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden
          focusable="false"
          className={cn(
            "size-4 shrink-0 text-wine transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
            open && "rotate-180",
          )}
        >
          <path
            d="m6 9 6 6 6-6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        aria-labelledby={id}
        data-lenis-prevent
        // Keep focus on the button while the list is clicked or scrolled.
        onMouseDown={(event) => event.preventDefault()}
        style={{ maxHeight: LIST_MAX_HEIGHT }}
        className={cn(
          "select-list absolute inset-x-0 overflow-y-auto overscroll-contain rounded-[20px] border border-line bg-white p-1.5 text-cocoa shadow-[0_28px_60px_-24px_rgb(126_13_36/0.45)] transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          openUp ? "bottom-full mb-2 origin-bottom" : "top-full mt-2 origin-top",
          open
            ? "visible scale-100 opacity-100"
            : cn("invisible scale-[0.97] opacity-0", openUp ? "translate-y-1.5" : "-translate-y-1.5"),
        )}
      >
        {options.map((option, index) => {
          const selected = option === value;
          return (
            <li
              key={option}
              id={optionId(index)}
              role="option"
              aria-selected={selected}
              onClick={() => choose(index)}
              onMouseMove={() => {
                if (active !== index) setActive(index);
              }}
              className={cn(
                "flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-[14px] px-3 py-2 text-[15px] leading-snug transition-colors duration-150",
                active === index && "bg-blush",
                selected && "font-semibold text-brand",
              )}
            >
              {option}
              {selected ? (
                <svg viewBox="0 0 24 24" fill="none" aria-hidden focusable="false" className="size-4 shrink-0">
                  <path
                    d="m5 12.5 4.5 4.5L19 7.5"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
