import { ViewTransition, type ReactNode } from "react";

/**
 * Soft route transition: the old page lifts away, the new one settles in.
 * Uses React's <ViewTransition> (browser View Transitions API); the header is
 * pinned via its own view-transition-name. Wrap each page's content.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      {children}
    </ViewTransition>
  );
}
