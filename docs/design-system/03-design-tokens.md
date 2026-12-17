# 03 — Design tokens

All tokens live in one file: [`src/app/globals.css`](../../src/app/globals.css). A machine-readable copy is in [tokens.json](tokens.json) (for loading into Paper).

## How tokens are wired

Two layers:

1. **Raw CSS variables** on `:root` (`--bg`, `--ink`, …). The `@media (prefers-color-scheme: dark)` block redefines the same names for dark mode.
2. **Tailwind theme aliases** in `@theme inline` (`--color-bg: var(--bg)`, …). These create the utility classes (`bg-bg`, `text-ink`, `border-rule`, `text-accent`…). Because they point at the raw variables, every utility switches theme automatically.

```
:root { --ink: #272643 }               ← raw value (light)
@media (dark) { :root { --ink: #e3f6f5 } }  ← raw value (dark)
@theme inline { --color-ink: var(--ink) }  ← creates text-ink, bg-ink, border-ink…
```

Opacity is applied with Tailwind's slash syntax on these tokens, e.g. `bg-bg/85`, `border-rule/60`, `text-ink/80`.

## Naming convention (Existing)

- Raw variables: short role names, no prefix (`--bg`, `--ink`, `--muted`, `--faint`, `--rule`, `--accent`). Paired background variants end in `-bg` (`--todo-bg`, `--private-bg`) or `-soft` (`--accent-soft`).
- Tailwind aliases: `--color-` + the raw name.
- Fonts: `--font-brand` (set by `next/font`), aliased as `--font-sans`.
- Sizes: `--text-2xs` … `--text-10xl`; radius and shadow by object (`--radius-window`, `--radius-panel`, `--shadow-window`).
- Component-scoped palettes use their own prefix: `--sm-*` for the Book of Sauces ([`SauceMap.tsx`](../../src/components/sauces/SauceMap.tsx)).

## Colour tokens

| Token (raw) | Utility | Light | Dark | Role |
|---|---|---|---|---|
| `--bg` | `bg-bg`, `text-bg` | `#ffffff` | `#1c1b31` | Page background |
| `--surface` | `bg-surface` | `#e3f6f5` | `#272643` | Footer, mats, window bars |
| `--ink` | `text-ink`, `bg-ink`, `border-ink` | `#272643` | `#e3f6f5` | Primary text |
| `--muted` | `text-muted` | `#4a4a68` | `#b3cfd2` | Body text |
| `--faint` | `text-faint` | `#5d6080` | `#93b3b9` | Tertiary text, tags |
| `--rule` | `border-rule`, `divide-rule`, `ring-rule` | `#d2e6e6` | `#36355a` | Borders, dividers |
| `--accent` | `text-accent`, `bg-accent`, `border-accent` | `#2c698d` | `#bae8e8` | Accent |
| `--accent-soft` | `bg-accent-soft` | `#bae8e8` | `#2c698d` | Selection background |
| `--todo` | `text-todo` | `#8a5a00` | `#f0c56a` | "Input needed" text |
| `--todo-bg` | `bg-todo-bg` | `#fbf1d9` | `#2a2416` | "Input needed" background |
| `--private` | `text-private`, `border-private`, `outline-private` | `#b4233c` | `#ff8fa3` | "Private" mark |
| `--private-bg` | `bg-private-bg` | `#fbe4e8` | `#2e161b` | "Private" background |
| `--tint` | `bg-tint` | `#e3f6f5` | `#2c4f5c` | Chips and highlights in case widgets |
| `--negative` | `text-negative` | `#8a2a3d` | `#ffc9d3` | "Not activated" states in the user-state table |
| `--negative-bg` | `bg-negative-bg` | `#f6dfe3` | `#4a2430` | Background of those states |
| `--negative-rule` | `border-negative-rule` | `#d9a3ae` | `#d9a3ae` | Rule under "Not activated" |

`color-scheme` is set to `light` / `dark` with the tokens, so native controls and scrollbars follow.

## Typography tokens

| Token | Value |
|---|---|
| `--font-brand` | Overused Grotesk, variable 300–900, `display: swap` ([`layout.tsx`](../../src/app/layout.tsx)) |
| `--font-sans` | `var(--font-brand), ui-sans-serif, system-ui, sans-serif` |
| `--font-brand` weight range | 200–900 (variable) |

**Font sizes:** 17 tokens, `--text-2xs` (0.72 rem) to `--text-10xl` (3.4 rem), in a separate `@theme` block that first removes Tailwind's default sizes (`--text-*: initial`). Full table with roles in [02 — Visual foundations › Type scale](02-visual-foundations.md#type-scale). The size tokens carry no line height; set `leading-*` on the element.

There are no line-height or letter-spacing tokens; those are set per element.

## Text style classes (component layer)

Defined in `@layer components` in [`globals.css`](../../src/app/globals.css). These work as composite tokens.

| Class | Definition | Use |
|---|---|---|
| `.eyebrow` | `--text-sm` (0.85 rem), weight 600, line height 1.4, colour `--accent` | Section labels, metadata, breadcrumbs, captions of galleries |
| `.display` | weight 640, tracking −0.03em, line height 1.04 | All headings; size is set alongside |
| `.prose-body` | `--text-base` (1 rem), line height 1.65, colour `--muted`; paragraphs 0.85 rem apart; `strong` in ink at 550 | Long text |
| `.link-underline` | 1 px underline drawn as a background, 0% → 100% width on hover and focus, 300 ms | Every text link |
| `.page-enter` | `page-enter` keyframes, 520 ms | Applied by [`template.tsx`](../../src/app/template.tsx) on each navigation |

## Motion tokens

Not named as tokens; written inline in [`globals.css`](../../src/app/globals.css):

| Value | Use |
|---|---|
| `cubic-bezier(0.2, 0.7, 0.2, 1)` | Page fade and link underline |
| 520 ms | Page fade (opacity 0 → 1, 6 px up) |
| 300 ms | Underline growth |
| 500 ms `ease-out` | Cover zoom to 1.02 on card hover ([`ProjectGrid.tsx`](../../src/components/ProjectGrid.tsx)) |
| Tailwind default (150 ms) | `transition-colors` on titles, nav and filter buttons |
| 0.3–0.45 s | Book of Sauces map transitions |

`@media (prefers-reduced-motion: reduce)` sets every animation and transition to 0.01 ms and turns off smooth scrolling.

## Layout tokens

Tailwind 4 defaults, not overridden:

| Breakpoint | Min width |
|---|---|
| `sm` | 640 px (40 rem) |
| `md` | 768 px (48 rem) |
| `lg` | 1024 px (64 rem) |
| `xl`, `2xl` | 1280 px, 1536 px (not used) |

Container max width `1120px`, written in [`Container.tsx`](../../src/components/Container.tsx) (not a token). Other recurring widths: `960px` (screenshots), `860px` (case meta row), `1040px` (widgets).

## Shape and elevation tokens

| Token | Utility | Value | Use |
|---|---|---|---|
| `--radius-window` | `rounded-window` | 10px | Browser and app windows |
| `--radius-panel` | `rounded-panel` | 14px | Demo call-to-action panel |
| `--shadow-window` | `shadow-window` | `0 1px 2px rgba(39,38,67,.06), 0 18px 40px -18px rgba(39,38,67,.35)` | Windows |

Other radii are Tailwind defaults (`rounded-sm` 4 px, `rounded-md` 6 px, `rounded-full`).

## Other base rules

From `@layer base` in [`globals.css`](../../src/app/globals.css):

- `::selection` — `--accent-soft` background, `--ink` text.
- `:focus-visible` — 2 px solid `--accent` outline, 3 px offset, 2 px radius.
- `[id]` — `scroll-margin-top: 5rem`, so anchored sections clear the sticky header.
- `html` — smooth scrolling, `text-rendering: optimizeLegibility`.
- `body` — antialiased, `overflow-wrap: break-word`.

## Inconsistencies

Found in the audit and fixed on 15 Dec 2026 (see [10](10-improvements-and-technical-debt.md#status-15-dec-2026-branch-fixdesign-system-audit)):

- The comment said "one accent (deep green)"; now "steel blue".
- `--font-serif` and `--font-mono` aliased the brand sans; removed with their classes.
- Widgets wrote token values as hex with hand-made `dark:` values; now tokens.
- The viewport `themeColor` did not match `--bg`; now it does.

Still true: `themeColor`, the share image and the password page repeat palette values as hex because they cannot read CSS variables. Change them with the tokens.
