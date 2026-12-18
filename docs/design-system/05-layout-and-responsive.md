# 05 — Layout and responsive design

## Page frame

From [`src/app/layout.tsx`](../../src/app/layout.tsx):

```
<body>  flex column, min height = full viewport
 ├─ SiteHeader   sticky, 56 / 64 px tall
 ├─ <main id="main">  grows to fill
 │    └─ template.tsx  page-enter fade on each navigation
 │         └─ page content (Containers and Sections)
 └─ SiteFooter   mint band, #contact
```

## Container

[`Container.tsx`](../../src/components/Container.tsx): max 1120 px, centred.

| Viewport | Side padding | Usable width at max |
|---|---|---|
| < 640 px | 16 px | viewport − 32 px |
| 640–1023 px | 32 px | viewport − 64 px |
| ≥ 1024 px | 40 px | 1040 px |

## Grid

A **12-column CSS grid from `lg` (1024 px)**, with a 48 px column gap (`lg:gap-x-12`). Below `lg` everything is one column. Column spans in use:

| Layout | Left | Right | Where |
|---|---|---|---|
| Editorial section | 3 (sticky label) | 9 (heading, content) | `Section`, `SiteFooter` |
| Home hero | 8 (headline, intro, links) | 4 ("Where I work") | [`page.tsx`](../../src/app/page.tsx) |
| Page intro with aside | 9 | 3 (portrait, right-aligned) | `PageIntro` on About |
| Experience chapter | 4 (chapter label and theme) | 8 (roles) | [`experience/page.tsx`](../../src/app/experience/page.tsx) |
| Project page row (`NumberedRow`) | 3 (number and label) | 9 (text, max 60ch) | [`work/[slug]/page.tsx`](../../src/app/work/[slug]/page.tsx) |

Nested grids inside the right column use fixed tracks:

| Track | Where |
|---|---|
| `9rem` + `1fr` (date column) | Experience roles, education, toolkit; Thinking lists (from `sm`) |
| `1fr` + `2fr` | About "What I bring" (from `sm`) |
| `2.3fr 1fr 1fr 1fr` | About employers (from `sm`; Versuni gets the wide column for its brand logos) |
| `2.5rem` / `3rem` + `1fr` (+ `1.1fr` from `md`) | Principles |
| 3 equal columns | Case meta row, footer contacts (from `sm`) |

(Project page rows used 3 + 8 until 15 Dec 2026; now 3 + 9 like `Section`.)

## Breakpoints

Tailwind 4 defaults (see [03](03-design-tokens.md#layout-tokens)). How often each is used: `sm` 100×, `lg` 98×, `md` 11×, `xl` 0×.

| Breakpoint | What changes |
|---|---|
| **Base (< 640)** | Single column everywhere. Header shows "Menu". Hero headline 2.1 rem. Disciplines as an inline wrapped list. |
| **sm (≥ 640)** | Container padding 32 px. Project grid → 2 columns. Evolution → 2 columns. Date-column grids appear. Meta rows → 3 columns. Larger headings. |
| **md (≥ 768)** | Desktop nav replaces "Menu"; location shown next to the name. Principles → 3 columns. Roadmap → 3 columns. |
| **lg (≥ 1024)** | 12-column grid on. Sticky section labels. Evolution → 4 columns. Disciplines become a ruled vertical stack. Largest headings. Book of Sauces side panel moves beside the map (320 px). |

## Responsive type

Headings step up at `sm` and `lg` through the type scale; body text mostly stays, with lead paragraphs stepping from `text-base` to `text-lg`. Full table in [02 — Visual foundations › Type roles](02-visual-foundations.md#type-roles).

## Measure (line length)

Text widths are set in `ch`, so they follow the font size:

| Width | Used for |
|---|---|
| 18–24ch | Headlines (hero 18, page titles 20, section titles 24) |
| 48–52ch | Card summaries, lead paragraphs |
| 56–60ch | Body prose, case sections, captions |

Media widths are set in px: 860 (case meta row), 960 (screenshots, demo panel), 1040 (widgets).

## Annotated layouts

### Home (≥ 1024 px)

```
┌───────────────────────────── header (sticky) ─────────────────────────────┐
│ Manuel Fernández  Amsterdam            Work  About  Experience  Thinking  Contact │
├────────────────────────────────────────────────────────────────────────────┤
│ (●) Manuel Fernández                                                         │
│     Product Owner … · Amsterdam                                              │
│                                                                              │
│ ┌──────────── 8 cols ─────────────┐   ┌──────── 4 cols ────────┐            │
│ │ I build digital products with    │   │ Where I work           │            │
│ │ data, technology and consumer    │   │ ───────────────────────│            │
│ │ insight.          (h1, text-10xl)│   │   Product              │            │
│ │ Ten years across … (lead, 52ch)  │   │ × E-commerce           │            │
│ │ Email  LinkedIn  GitHub          │   │ × Analytics  …         │            │
│ │ Selected work   About me         │   └────────────────────────┘            │
│ └──────────────────────────────────┘                                         │
├─ rule ──────────────────────────────────────────────────────────────────────┤
│ The thread  │ From reading the data to owning the decision.  (h2)           │
│ (3, sticky) │ ▁▁▁▁  ▂▂▂▂  ▃▃▃▃  ████  ← bars darken to accent "Now"          │
│             │ 01 BI  02 Digital  03 Data products  04 Product ownership     │
├─ rule ──────────────────────────────────────────────────────────────────────┤
│ Selected    │ Work and things I build for fun.                              │
│ work        │ [cover][cover]  2-column project grid (14 cards)              │
├─ rule ──────────────────────────────────────────────────────────────────────┤
│ How I work  │ Five principles.  01 title — text (ruled rows)                │
├─ footer (mint) ─────────────────────────────────────────────────────────────┤
│ Contact     │ Working on a hard product problem? Let's talk.                │
│             │ Email │ LinkedIn │ GitHub                                     │
│ © 2026 Manuel Fernández                                           Amsterdam │
└──────────────────────────────────────────────────────────────────────────────┘
```

### Case study (≥ 1024 px)

```
Work / 01                                   (eyebrow breadcrumb)
Home.ID: everything after the purchase      (h1, text-9xl, 20ch)
One-line summary                            (lead, 52ch)
┌ Role ──────────┬ Period ────────┬ Focus ─────────┐   (meta row, 860px)
└────────────────┴────────────────┴────────────────┘
[ widgets before ]
[ browser frame: lead screenshot, 960px ]
[ screenshot ][ screenshot ]       (2 columns)
[ widgets after ]   links ↗
─────────────────────────────────────────────
01 Situation   │ text (60ch)
02 Context     │ …
03 Task        │ …
04 Action      │ – point – point
05 Key decision│ …
06 Result      │ [figure][figure][figure]  then text
─────────────────────────────────────────────
All work                                   Next project
                                           <title of next>
```

### Mobile (< 640 px)

Everything stacks: label above heading, sections at 48 px vertical padding, cards full width, meta row cells stacked with rules between, tables scroll sideways inside their window frame.
