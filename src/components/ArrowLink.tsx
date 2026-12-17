import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Internal link with emphasis for "next step" links (Selected work, All work…).
 * Shows the growing underline only; despite the name it draws no arrow.
 */
export function ArrowLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-2 text-md font-medium text-ink ${className}`}
    >
      <span className="link-underline pb-0.5">{children}</span>
    </Link>
  );
}
