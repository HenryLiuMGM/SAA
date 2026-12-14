type IconProps = { className?: string };

export function ArrowRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden focusable="false" className={className}>
      <path
        d="M5 12h14m0 0-5.5-5.5M19 12l-5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowUpRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden focusable="false" className={className}>
      <path
        d="M7 17 17 7m0 0H9m8 0v8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Soft eight-point sparkle used as a playful accent. */
export function Sparkle({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className={className}>
      <path
        d="M12 1.5c.6 4.9 2.2 7.6 4.6 8.9 1.4.8 3.4 1.2 5.9 1.6-2.5.4-4.5.8-5.9 1.6-2.4 1.3-4 4-4.6 8.9-.6-4.9-2.2-7.6-4.6-8.9-1.4-.8-3.4-1.2-5.9-1.6 2.5-.4 4.5-.8 5.9-1.6 2.4-1.3 4-4 4.6-8.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

/** Rounded play triangle, nudged right so it looks centred in a circle. */
export function PlayIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden focusable="false" className={className}>
      <path
        d="M8.2 5.4c0-1 1.1-1.6 2-1.1l9.6 6.4c.8.5.8 1.8 0 2.3l-9.6 6.5c-.9.6-2-.1-2-1.1V5.4Z"
        fill="currentColor"
      />
    </svg>
  );
}
