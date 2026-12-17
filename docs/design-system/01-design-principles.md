# 01 — Design principles

These are the principles the code already follows. Each one is quoted or derived from a comment, the README or a repeated pattern, with its source. Nothing here is new direction.

## 1. Editorial, not SaaS

> "Editorial, not SaaS." — [`README.md`](../../README.md), Design direction
> "Editorial section: a numbered label in a narrow left column, heading and content in the wide right column." — [`src/components/Section.tsx`](../../src/components/Section.tsx)

The site reads like a printed document: a small label in a left column, a heading and text on the right, thin rules between items.

## 2. Layout does the work: rows and rules, not cards

> "Lists and rules instead of cards." — [`README.md`](../../README.md) (until 15 Dec 2026)

Lists (principles, experience, thinking, case sections, About "What I bring") are `border-t border-rule` rows inside a `border-b border-rule` list. The exception is the project grid, which uses framed covers (see principle 6).

## 3. One accent

> "One accent." — [`README.md`](../../README.md)
> "Restrained neutral palette, one accent" — [`src/app/globals.css`](../../src/app/globals.css)

Steel blue (`--accent`, `#2c698d` light / `#bae8e8` dark) marks labels, indices, the "Now" step, active states and links. Everything else is navy ink on white or mint.
(Both sources said "deep green" until 15 Dec 2026; corrected.)

## 4. A narrative, not a CV copy

> "Timeline, grouped into chapters, not a LinkedIn copy" — [`README.md`](../../README.md)
> "Grouped by chapter of the story rather than as a flat CV list." — [`src/content/experience.ts`](../../src/content/experience.ts)

Home tells one story in four steps (Business intelligence → Digital analytics → Data products → Product ownership), and the rules above the steps darken toward "Now" ([`src/components/Evolution.tsx`](../../src/components/Evolution.tsx)). Case studies follow STAR: Situation, Context, Task, Action, Key decision, Result ([`src/app/work/[slug]/page.tsx`](../../src/app/work/[slug]/page.tsx)).

## 5. Wins first, public-safe evidence

> "Case studies rewritten as STAR … wins first." — [`CHANGELOG.md`](../../CHANGELOG.md)
> "Outcomes use public-safe or relative indicators only." — [`README.md`](../../README.md)

Headline figures (`Figure`) appear above the Result section. Unconfirmed figures are marked private and never ship.

## 6. Show the real product, framed

> "Covers: the mint + Mac browser frame pattern now applies to every card" — [`CHANGELOG.md`](../../CHANGELOG.md) v2026.12.12

Screenshots sit inside a drawn macOS browser or app window ([`src/components/BrowserFrame.tsx`](../../src/components/BrowserFrame.tsx)), and cards sit on a mint mat. Tables and diagrams that were slides are rebuilt in HTML instead of shown as images ([`src/components/UserStateFramework.tsx`](../../src/components/UserStateFramework.tsx)).

## 7. Quiet motion, and none if asked

> "One quiet page-enter fade. Disabled for reduced motion." — [`src/app/globals.css`](../../src/app/globals.css)

One 520 ms fade per page, a growing underline on links, a small zoom on cover hover. Everything stops under `prefers-reduced-motion`.

## 8. Follow the visitor's system

> "Dark mode follows the visitor's system setting; no toggle needed." — [`src/app/globals.css`](../../src/app/globals.css)

There is no theme switch. Exceptions on purpose: project covers and the Book of Sauces keep their own colours in both themes, "like printed tiles" / "like a printed page" ([`src/components/ProjectCover.tsx`](../../src/components/ProjectCover.tsx), [`src/components/sauces/SauceMap.tsx`](../../src/components/sauces/SauceMap.tsx)).

## 9. Drafting is part of the design

Unfinished or undisclosed content is visible to Manuel and invisible to visitors, with no separate draft system: `todo()` shows a yellow "Input needed" tag, `priv()` shows a red dashed "Private" mark locally and is removed from builds ([`src/components/Text.tsx`](../../src/components/Text.tsx)).

## 10. Self-contained and private

> "Fonts are self-hosted … for performance and privacy." — [`README.md`](../../README.md)

No external fonts, scripts, trackers or image CDNs. The Book of Sauces map draws with plain SVG from precomputed positions, "no extra library" ([`src/content/bookOfSauces.ts`](../../src/content/bookOfSauces.ts)).
