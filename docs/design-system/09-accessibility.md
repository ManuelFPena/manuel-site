# 09 — Accessibility

Checked by reading the code and computing colour contrast (WCAG 2.1 formula) on 15 Dec 2026. No screen-reader or automated browser test (axe, Lighthouse) was run.

## In place (Existing)

| Area | What the code does | Source |
|---|---|---|
| Language | `<html lang="en">` | [`layout.tsx`](../../src/app/layout.tsx) |
| Skip link | "Skip to content" → `#main`, visible on focus | [`SiteHeader.tsx`](../../src/components/SiteHeader.tsx) |
| Landmarks | `header`, `nav` (Primary, Mobile, Breadcrumb), `main`, `footer`, `article`, labelled `section`s | layout, pages |
| Headings | One H1 per page; sections H2; items H3. `ProjectGrid` and `WorkList` take a `headingLevel` prop to keep the order right | pages, [`ProjectGrid.tsx`](../../src/components/ProjectGrid.tsx) |
| Focus | Global `:focus-visible` ring: 2 px accent, 3 px offset | [`globals.css`](../../src/app/globals.css) |
| Anchors | `scroll-margin-top: 5rem` so the sticky header does not cover targets | [`globals.css`](../../src/app/globals.css) |
| Current page | `aria-current="page"` on nav links | [`SiteHeader.tsx`](../../src/components/SiteHeader.tsx) |
| Menu | `aria-expanded`, `aria-controls`; on open, focus moves to the first link and the page behind is `inert`; Escape closes and returns focus to the button (tested in Chromium, 15 Dec 2026) | [`SiteHeader.tsx`](../../src/components/SiteHeader.tsx) |
| Filter status | "Showing N projects" in a polite live region after filtering | [`ProjectGrid.tsx`](../../src/components/ProjectGrid.tsx) |
| New tabs | Every link that opens a new tab says "(opens in a new tab)" to screen readers | case pages, hero, footer |
| Toggles | `aria-pressed` on project filters, Book of Sauces contents and metric switch | [`ProjectGrid.tsx`](../../src/components/ProjectGrid.tsx), [`SauceMap.tsx`](../../src/components/sauces/SauceMap.tsx) |
| Images | Descriptive alt text on every screenshot, including the key number; logos are `role="img"` with a label; generated covers have `aria-label` | [`projects.ts`](../../src/content/projects.ts), [`screens.ts`](../../src/content/screens.ts), [`LogoMark.tsx`](../../src/components/LogoMark.tsx) |
| Decorative glyphs | `×`, `·`, `/`, `↗`, rules and dots are `aria-hidden` | throughout |
| Tables | `<caption class="sr-only">`, `scope="row"` headers | [`UserStateFramework.tsx`](../../src/components/UserStateFramework.tsx), [`ModelEval.tsx`](../../src/components/ModelEval.tsx) |
| Interactive SVG | Ingredient circles focusable, `role="button"`, Enter and Space; side panel `aria-live="polite"` | [`SauceMap.tsx`](../../src/components/sauces/SauceMap.tsx) |
| Placeholders | "Input needed" tags read as "Input needed: …" | [`Text.tsx`](../../src/components/Text.tsx) |
| Motion | All CSS animation and transition off under `prefers-reduced-motion` | [`globals.css`](../../src/app/globals.css) |
| Theme | Dark mode follows the system; `color-scheme` set so native controls match | [`globals.css`](../../src/app/globals.css) |
| Login | Labelled password field, `autocomplete="current-password"`, error with `role="alert"`, focus ring on the button | [`_middleware.js`](../../functions/_middleware.js) |

## Colour contrast (measured)

WCAG AA needs 4.5:1 for normal text, 3:1 for large text and UI parts.

| Text | On | Light | Dark |
|---|---|---|---|
| ink | bg | 14.54 | 15.01 |
| ink | surface | 12.99 | 12.99 |
| muted | bg | 8.50 | 10.21 |
| muted | surface | 7.60 | 8.84 |
| faint | bg | 6.09 | 7.51 |
| faint | surface | 5.44 | 6.50 |
| accent | bg | 5.98 | 12.63 |
| accent | surface | 5.34 | 10.93 |
| todo | todo-bg | 5.27 | 9.47 |
| private | private-bg | 5.35 | 7.79 |
| bg (button text) | accent | 5.98 | 12.63 |
| rule (lines) | bg | 1.30 | 1.45 |

**Every text pairing of the site tokens passes AA in both themes.** (The Book of Sauces palette is separate; see A6.) `rule` is below 3:1, which is fine for decorative dividers, and is not used for text except the `/` tag separators, which are hidden from screen readers.

User-state chips checked: `#8a2a3d` on `#f6dfe3` 6.69, white on `#2c698d` 5.98.

## Gaps found

Ranked by likely impact, as found in the audit. **Fixed on 15 Dec 2026: A1, A2, A3, A6.** A4, A5, A7 and A8 are unchanged.

| # | Gap | Where | WCAG |
|---|---|---|---|
| A1 | The mobile menu does not move focus into the panel or keep it there. Keyboard users can tab to page content hidden behind the full-screen menu. | [`SiteHeader.tsx`](../../src/components/SiteHeader.tsx) | 2.4.3 Focus order |
| A2 | Filtering the project grid gives no announcement of how many projects are now shown. | [`ProjectGrid.tsx`](../../src/components/ProjectGrid.tsx) | 4.1.3 Status messages |
| A3 | Links that open a new tab are not all marked. Case links say "(opens in a new tab)"; footer LinkedIn/GitHub, hero links, the personal project link and the demo button do not. | [`SiteFooter.tsx`](../../src/components/SiteFooter.tsx), [`page.tsx`](../../src/app/page.tsx), [`work/[slug]`](../../src/app/work/[slug]/page.tsx) | 3.2.5 (AAA), good practice |
| A4 | Very small text: `text-2xs` (0.72 rem, 11.5 px) in widget headers, roadmap dates, Private labels, browser address bar. | widgets, [`Text.tsx`](../../src/components/Text.tsx), [`BrowserFrame.tsx`](../../src/components/BrowserFrame.tsx) | 1.4.4 readability (not a hard fail) |
| A5 | Each project card is one large link containing the heading, summary and "View project", so screen readers read the whole card as the link name. | [`ProjectGrid.tsx`](../../src/components/ProjectGrid.tsx) | 2.4.4 (verbose, not failing) |
| A6 | Book of Sauces small text is just below AA: `--sm-muted` on paper 4.41 (4.11 on `paper-2`), `--sm-ink-soft` on paper 4.28. Used for small italic notes (0.72–0.95 rem) and labels. `--sm-accent` (4.02–4.31) is only used at 1.6 rem semibold, where 3:1 applies, so it passes. Main text (`--sm-text` 12.89) and ink (8.70) pass. | [`SauceMap.tsx`](../../src/components/sauces/SauceMap.tsx) | 1.4.3 |
| A7 | Screenshots of dashboards contain text that exists only in the image. The alt text summarises, which is fine for a portfolio, but the detail is not available to screen-reader users. | [`screens.ts`](../../src/content/screens.ts) | 1.1.1 (acceptable with good alt) |
| A8 | The password page uses the system font, not the site's, so the first impression differs. Visual, not an accessibility failure. | [`_middleware.js`](../../functions/_middleware.js) | — |

## Not checked

- Real screen readers (VoiceOver, NVDA).
- Zoom to 200% and 400% reflow in a browser.
- Lighthouse or axe scores.
- Keyboard path through the Book of Sauces map in a browser.
