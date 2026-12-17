"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { Container } from "./Container";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const menuButton = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // While the menu is open: lock scrolling, move focus into the menu, make the page
  // behind it inert so Tab stays in header and menu, and close on Escape.
  useEffect(() => {
    if (!open) return;
    const behind = [document.getElementById("main"), document.getElementById("contact")].filter(
      (el): el is HTMLElement => el !== null,
    );
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    behind.forEach((el) => (el.inert = true));
    panel.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      behind.forEach((el) => (el.inert = false));
    };
  }, [open]);

  const isActive = (href: string) => href.startsWith("/") && pathname.startsWith(href);

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-rule/60 bg-bg/85 backdrop-blur-md supports-[backdrop-filter]:bg-bg/75">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Container className="flex h-14 items-center justify-between sm:h-16">
        <Link href="/" className="group flex items-baseline gap-3" aria-label={`${site.name}, home`}>
          <span className="text-lg tracking-[-0.01em]">{site.name}</span>
          <span className="eyebrow hidden md:inline">{site.location}</span>
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-6 text-md">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`link-underline pb-0.5 transition-colors ${
                    isActive(item.href) ? "text-ink [background-size:100%_1px]" : "text-muted hover:text-ink"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <button
          ref={menuButton}
          type="button"
          className="eyebrow -mr-2 p-2 text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

    </header>

      {/* Mobile menu */}
    <div
      id="mobile-nav"
      ref={panel}
      hidden={!open}
      className="fixed inset-x-0 bottom-0 top-14 z-50 overflow-y-auto bg-bg sm:top-16 md:hidden"
    >
      <Container>
        <nav aria-label="Mobile">
          <ul className="divide-y divide-rule border-t border-rule">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`flex items-baseline py-4 ${isActive(item.href) ? "text-accent" : "text-ink"}`}
                >
                  <span className="display text-4xl leading-none">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </div>
    </>
  );
}
