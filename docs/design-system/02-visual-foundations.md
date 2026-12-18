# 02 — Visual foundations

The raw material of the look: colour, type, spacing, shape, elevation, imagery and icons.
Exact token names and values are in [03 — Design tokens](03-design-tokens.md); this section explains how they are used.

---

## Colour

### Source palette

Five colours, named in a comment in [`src/app/globals.css`](../../src/app/globals.css):

| Name in code comment | Hex | Role in light mode | Role in dark mode |
|---|---|---|---|
| navy | `#272643` | Text (`--ink`) | Surface (`--surface`) |
| white | `#ffffff` | Page background (`--bg`) | — |
| mint | `#e3f6f5` | Surface: footer, cover mats, window bars (`--surface`) | Text (`--ink`) |
| aqua | `#bae8e8` | Soft accent: selection highlight (`--accent-soft`) | Accent (`--accent`) |
| steel blue | `#2c698d` | Accent (`--accent`) | Soft accent (`--accent-soft`) |

Light and dark mode swap roles within the same five colours, plus a few derived greys and a darker navy (`#1c1b31`) for the dark page background.

### Semantic roles

| Role | Token | Used for |
|---|---|---|
| Page | `--bg` | Body background; text on the accent button |
| Surface | `--surface` | Footer, card mats, window title bars, demo call-to-action |
| Ink | `--ink` | Headings, primary text, active nav item, filter button when on |
| Muted | `--muted` | Body copy, summaries, captions |
| Faint | `--faint` | Tags, footer meta, fine print |
| Rule | `--rule` | Every border and divider |
| Accent | `--accent` | Eyebrow labels, indices, links in the hero and case links, focus ring, "Now", hover colour of titles |
| Accent soft | `--accent-soft` | Text selection background |
| Todo / Todo bg | `--todo`, `--todo-bg` | "Input needed" tag, "Draft · confirm or rewrite" label |
| Private / Private bg | `--private`, `--private-bg` | Local-only "Private" marks |

### Colours outside the tokens (Existing)

These are written as hex values in components rather than drawn from tokens. Some are deliberate (stated in a comment), some are not.

| Where | Values | Stated reason |
|---|---|---|
| Generated project covers, [`ProjectCover.tsx`](../../src/components/ProjectCover.tsx) | 4 tone pairs built from the source palette | "Both themes use them as-is: covers read like printed tiles." |
| Window chrome, [`BrowserFrame.tsx`](../../src/components/BrowserFrame.tsx) | Traffic lights `#ff5f57` `#febc2e` `#28c840`; shadow `rgba(39,38,67,…)` (navy); screenshot area `bg-white` | Imitates macOS |
| The Book of Sauces, [`SauceMap.tsx`](../../src/components/sauces/SauceMap.tsx) | Own `--sm-*` palette: paper `#f5f0e4`, blue ink `#1f3d8f`, red accent `#c4472c` … | "The book's own palette: blue ink on paper. Same in light and dark mode, like a printed page." |
| Browser theme colour, [`layout.tsx`](../../src/app/layout.tsx) | `#ffffff` light, `#1c1b31` dark | Same as `--bg` (metadata cannot read CSS variables) |
| Social share image, [`opengraph-image.tsx`](../../src/app/opengraph-image.tsx) | Light-mode token values | Image generator cannot read CSS variables |
| Favicon, [`icon.svg`](../../src/app/icon.svg) | Navy `#272643`, mint `#e3f6f5`, aqua `#bae8e8` | Standalone SVG file |

The case widgets (user-state table, model eval, roadmap) used to hard-code hex values with hand-written dark variants; since 15 Dec 2026 they use tokens, including `--tint` and the `--negative*` set ([03](03-design-tokens.md#colour-tokens)).

---

## Typography

### Typeface

**One family: Overused Grotesk** (SIL OFL 1.1, by RandomMaerks), variable weight 300–900, self-hosted as [`src/app/fonts/OverusedGrotesk.woff2`](../../src/app/fonts/OverusedGrotesk.woff2), loaded with `next/font/local` as the CSS variable `--font-brand` ([`src/app/layout.tsx`](../../src/app/layout.tsx)).

`--font-sans` points to that family ([`globals.css`](../../src/app/globals.css)). There is no serif or monospace in use. The share image uses two static copies of the font (400 and 640, Latin subset) in [`src/app/fonts/og/`](../../src/app/fonts/og/), because the image generator cannot read woff2 or variable fonts.

(Until 15 Dec 2026, `font-serif` and `font-mono` classes and four unused font files from the earlier design were still in the code; removed.)

### Weights in use

| Weight | Where |
|---|---|
| 400 | Default body (the font file covers 200–900) |
| 500 (`font-medium`) | Links (ArrowLink, "View project"), role titles on Experience |
| 550 | `strong` inside `.prose-body` |
| 600 (`font-semibold`) | `.eyebrow` labels, table headers, buttons |
| 640 | `.display` headings |

### Type scale

17 named sizes, defined in `@theme` in [`globals.css`](../../src/app/globals.css). Tailwind's default sizes are removed (`--text-*: initial`), so only these exist; one-off `text-[Xrem]` sizes are no longer used. Line height is set per element.

| Token | rem | px | Role |
|---|---|---|---|
| `text-2xs` | 0.72 | 11.5 | Micro labels: Private, table headers, address bar |
| `text-xs` | 0.78 | 12.5 | Indices (01, 02), tags, widget tables |
| `text-sm` | 0.85 | 13.6 | Eyebrow, small UI, footer meta |
| `text-md` | 0.92 | 14.7 | Links, captions, nav, step text |
| `text-base-sm` | 0.96 | 15.4 | Secondary text: summaries, role lines, meta values |
| `text-base` | 1 | 16 | Body, lead paragraph (mobile) |
| `text-lg` | 1.08 | 17.3 | Lead paragraph and intro from `sm`, disciplines |
| `text-xl` | 1.2 | 19.2 | Step and principle titles |
| `text-2xl` | 1.3 | 20.8 | Card and item titles, case section labels |
| `text-3xl` | 1.5 | 24 | Chapter titles, card titles from `sm` |
| `text-4xl` | 1.6 | 25.6 | Section heading (mobile), mobile menu |
| `text-5xl` | 1.9 | 30.4 | Section heading (`sm`) |
| `text-6xl` | 2.1 | 33.6 | Section heading (`lg`), page title (mobile), figures |
| `text-7xl` | 2.6 | 41.6 | Page title (`sm`) |
| `text-8xl` | 2.8 | 44.8 | Hero (`sm`) |
| `text-9xl` | 3 | 48 | Page title (`lg`) |
| `text-10xl` | 3.4 | 54.4 | Hero (`lg`) |

The scale replaced 40 one-off sizes on 15 Dec 2026. Most text moved by 0.5 px or less; the largest moves were figures (2 → 2.1 rem) and card titles at `sm` (1.45 → 1.5 rem).

### Type roles

| Role | Size (mobile / sm / lg) | Weight · line height · tracking | Colour | Max width | Source |
|---|---|---|---|---|---|
| Home hero headline | `6xl` / `8xl` / `10xl` | 640 · 1.08 · −0.03em | ink | 18ch | [`page.tsx`](../../src/app/page.tsx) |
| Page / case title (H1) | `6xl` / `7xl` / `9xl` | 640 · 1.08 · −0.03em | ink | 20ch | [`PageIntro.tsx`](../../src/components/PageIntro.tsx), [`work/[slug]`](../../src/app/work/[slug]/page.tsx) |
| Section heading (H2) | `4xl` / `5xl` / `6xl` | 640 · 1.15 | ink | 24ch | [`Section.tsx`](../../src/components/Section.tsx), [`SiteFooter.tsx`](../../src/components/SiteFooter.tsx) |
| Headline figure | `6xl` | 640 · 1 | ink | — | `Figures` in [`work/[slug]`](../../src/app/work/[slug]/page.tsx) |
| Mobile menu item | `4xl` | 640 · 1 | ink / accent | — | [`SiteHeader.tsx`](../../src/components/SiteHeader.tsx) |
| Experience chapter | `3xl` | 640 · 1.1 | ink | — | [`experience/page.tsx`](../../src/app/experience/page.tsx) |
| Card title | `2xl` / `3xl` | 640 · 1.15 | ink → accent on hover | — | [`ProjectGrid.tsx`](../../src/components/ProjectGrid.tsx) |
| Item title (thinking), case section label, next project | `2xl` | 640 · tight / 1 | ink | — | [`thinking/page.tsx`](../../src/app/thinking/page.tsx), [`work/[slug]`](../../src/app/work/[slug]/page.tsx) |
| Step / principle title, About "What I bring" | `xl` | 640 · 1.2 | ink | — | [`Evolution.tsx`](../../src/components/Evolution.tsx), [`Principles.tsx`](../../src/components/Principles.tsx) |
| Lead paragraph | `base` / `lg` | 400 · relaxed (1.625) | muted | 52ch | Home hero, case header |
| Body prose | `base` (`lg` from `sm` on some pages) | 400 · 1.65 | muted; `strong` in ink 550 | 56–60ch | `.prose-body` in [`globals.css`](../../src/app/globals.css) |
| Secondary text | `base-sm` | 400 · relaxed | muted | 48–60ch | Summaries, role lines |
| Link with emphasis, caption | `md` | 500 / 400 | ink / muted | 60ch | [`ArrowLink.tsx`](../../src/components/ArrowLink.tsx), figure captions |
| Primary nav | `md` | 400 | muted → ink | — | [`SiteHeader.tsx`](../../src/components/SiteHeader.tsx) |
| **Eyebrow label** | `sm` | 600 · 1.4 | accent | — | `.eyebrow` in [`globals.css`](../../src/app/globals.css) |
| Tags, index numbers | `xs` | 400 | faint / accent | — | [`Tags.tsx`](../../src/components/Tags.tsx), Evolution, Principles |
| Widget tables | `xs` body, `2xs` headers | 400 / 600 | muted / accent | — | [`UserStateFramework.tsx`](../../src/components/UserStateFramework.tsx), [`ModelEval.tsx`](../../src/components/ModelEval.tsx) |
| Private label | `2xs` | 400 | private | — | [`Text.tsx`](../../src/components/Text.tsx) |

---

## Spacing

Tailwind's default 4 px (0.25 rem) scale; no custom spacing tokens. Most-used steps (count of classes):

| Step | px | Uses | Typical use |
|---|---|---|---|
| 0.5 | 2 | 21 | Underline offset (`pb-0.5`) |
| 1 – 1.5 | 4 – 6 | 62 | Gap between a title and its one-line text |
| 2 | 8 | 76 | Small gaps, list spacing |
| 3 | 12 | 51 | Tag gaps, label to title |
| 4 | 16 | 45 | Container padding on mobile, row padding |
| 5 – 6 | 20 – 24 | 55 | Row padding, gaps in grids |
| 8 | 32 | 41 | Gap between heading and content; container padding at `sm` |
| 10 | 40 | 23 | Container padding at `lg`; space before closing links |
| 12 – 16 | 48 – 64 | 32 | Vertical padding of sections and grid gaps (`gap-x-12`) |
| 20 | 80 | 10 | Top padding of page intros at `lg` |

### Vertical rhythm

| Block | Mobile | sm | lg |
|---|---|---|---|
| Section (`Section`, footer) | 48 px top/bottom | 56 px | 64 px |
| Page intro | 40 px top, 40 px bottom | 56 / 48 | 80 / 56 |
| List row | 16–32 px | 20–32 px | 20–40 px |

---

## Shape

| Radius | Where |
|---|---|
| 0 (square) | Default. Card mats, rules, figures, the Book of Sauces frame |
| `rounded-sm` (4 px) | "Input needed" and "Private" marks, filter buttons |
| `rounded` / `rounded-md` (4 / 6 px) | Address bar inside the browser frame, pills in widget tables, Book of Sauces chips |
| `rounded-window` (10 px) | Browser and app windows |
| `rounded-panel` (14 px) | Demo call-to-action panel |
| Full | Portrait, roadmap dots, traffic lights, the demo button, Book of Sauces contents buttons and metric switch |

Lines: 1 px rules everywhere; 2 px for the Evolution step bars and widget table headers.

---

## Elevation

Flat by design. Two exceptions:

- **Window shadow** (`shadow-window`) on `BrowserFrame` and `AppWindow`: `0 1px 2px rgba(39,38,67,.06), 0 18px 40px -18px rgba(39,38,67,.35)`.
- **Sticky header**: background at 85% (75% where blur is supported) with `backdrop-blur-md`, and a bottom rule at 60% opacity.

---

## Imagery

| Kind | Format and size | Treatment | Source |
|---|---|---|---|
| Portrait | `public/manuel.jpg`, 480 × 480 | Circle, 1 px `rule` ring, blur placeholder. 64 px on Home, 88/120/160 px on About | [`Portrait.tsx`](../../src/components/Portrait.tsx) |
| Employer and brand logos | `public/logos/` (SVG and PNG) | Used as a CSS mask filled with the current text colour, so all logos read as one set and follow dark mode | [`LogoMark.tsx`](../../src/components/LogoMark.tsx) |
| Project covers | `public/projects/*.jpg`, shown at 4:3, `object-cover` | Inside a mint mat with a 1 px rule; most covers already include a drawn browser frame in the image | [`ProjectCover.tsx`](../../src/components/ProjectCover.tsx) |
| Case screenshots | `public/projects/screens/*.jpg` | Inside `BrowserFrame` with the public URL in the address bar | [`screens.ts`](../../src/content/screens.ts) |
| Generated covers (no project uses one today) | Inline SVG | Tone pair, fine 20 px grid, three circles, project index drawn large | [`ProjectCover.tsx`](../../src/components/ProjectCover.tsx) |

Rules visible in the content:

- Alt text describes what the screen shows, including the key number where there is one.
- Dummy data is said in the caption and alt text ("Dummy data", "Example tasks").
- Only public pages; never a URL with a personal or registration ID ([`screens.ts`](../../src/content/screens.ts)).

All images are statically imported, so Next.js adds width, height and a blur placeholder. Image optimisation is off (`images.unoptimized`, required by static export), so images ship as saved.

---

## Icons and glyphs

No icon library. Typographic glyphs do the job:

| Glyph | Meaning | Where |
|---|---|---|
| `↗` | Opens in a new tab / external | Case links, personal project link, demo button |
| `×` | "and" between disciplines | Home hero, "Where I work" |
| `·` | Separator | Toolkit and languages lists, eyebrow lines |
| `/` | Separator | Tags, breadcrumb |
| Inline SVG padlock | Secure address bar | `BrowserFrame` |

`ArrowLink` renders no arrow despite its name, only the growing underline (noted in its comment).
