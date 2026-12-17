import type { ReactNode } from "react";

/**
 * The mint mat around covers and screenshots: a surface band with a hairline border,
 * so every image sits on the same ground. Used by the project grid and project pages.
 */
export function Mat({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`border border-rule bg-surface p-2.5 sm:p-3 ${className}`}>{children}</div>;
}
