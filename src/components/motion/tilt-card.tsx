"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { useState, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { cn } from "@/lib/utils";

const TILT_SPRING = { stiffness: 220, damping: 20, mass: 0.6 };
const CURSOR_SPRING = { stiffness: 520, damping: 38, mass: 0.5 };

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** Max tilt in degrees */
  tilt?: number;
  /** Hover scale */
  lift?: number;
  /** Label for the sticker that follows the cursor (mouse only). */
  cursorLabel?: string;
  cursorClassName?: string;
};

/**
 * Card with a springy hover: scales up, tilts toward the pointer, and shows a
 * small sticker that follows the cursor. Touch and reduced-motion users get a
 * still card.
 */
export function TiltCard({
  children,
  className,
  style,
  tilt = 6,
  lift = 1.025,
  cursorLabel,
  cursorClassName,
}: TiltCardProps) {
  const reduce = usePrefersReducedMotion();
  const [hovered, setHovered] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, TILT_SPRING);
  const sy = useSpring(py, TILT_SPRING);
  const rotateY = useTransform(sx, [0, 1], [-tilt, tilt]);
  const rotateX = useTransform(sy, [0, 1], [tilt, -tilt]);

  const cx = useMotionValue(0);
  const cy = useMotionValue(0);
  const cursorX = useSpring(cx, CURSOR_SPRING);
  const cursorY = useSpring(cy, CURSOR_SPRING);

  function onMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    px.set(x / rect.width);
    py.set(y / rect.height);
    cx.set(x);
    cy.set(y);
  }

  function onEnter(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse" || reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    // Start the cursor sticker where the pointer is, without a long fly-in.
    cursorX.jump(event.clientX - rect.left);
    cursorY.jump(event.clientY - rect.top);
    setHovered(true);
  }

  function onLeave() {
    px.set(0.5);
    py.set(0.5);
    setHovered(false);
  }

  return (
    <motion.div
      className={cn("relative [transform-style:preserve-3d]", className)}
      style={{
        ...style,
        rotateX: reduce ? 0 : rotateX,
        rotateY: reduce ? 0 : rotateY,
        transformPerspective: 900,
      }}
      whileHover={reduce ? undefined : { scale: lift }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onPointerMove={onMove}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
    >
      {children}
      {cursorLabel ? (
        <motion.span
          aria-hidden
          className={cn(
            "pointer-events-none absolute top-0 left-0 z-20 -translate-x-1/2 -translate-y-1/2",
            cursorClassName,
          )}
          style={{ x: cursorX, y: cursorY }}
        >
          <motion.span
            className="sticker sticker--red block"
            initial={false}
            animate={hovered ? { scale: 1, opacity: 1, rotate: -6 } : { scale: 0.4, opacity: 0, rotate: 8 }}
            transition={{ type: "spring", stiffness: 420, damping: 22 }}
          >
            {cursorLabel}
          </motion.span>
        </motion.span>
      ) : null}
    </motion.div>
  );
}
