# 04 — Component library

Every component in [`src/components/`](../../src/components/), plus the components defined inside the case-study page, plus repeated patterns that are not (yet) components.
All are React Server Components unless marked **Client** (`"use client"`).

## Inventory

| Group | Component | File | Used on | Status |
|---|---|---|---|---|
| Shell | [SiteHeader](#siteheader) | [`SiteHeader.tsx`](../../src/components/SiteHeader.tsx) | Every page | In use · Client |
| Shell | [SiteFooter](#sitefooter) | [`SiteFooter.tsx`](../../src/components/SiteFooter.tsx) | Every page | In use |
| Layout | [Container](#container) | [`Container.tsx`](../../src/components/Container.tsx) | Everywhere | In use |
| Layout | [Section](#section) | [`Section.tsx`](../../src/components/Section.tsx) | Home, About | In use |
| Layout | [PageIntro](#pageintro) | [`PageIntro.tsx`](../../src/components/PageIntro.tsx) | Work, About, Experience, Thinking, 404 | In use |
| Text | [Text, TodoTag, PrivateMark](#text-todotag-privatemark) | [`Text.tsx`](../../src/components/Text.tsx) | Content-driven pages, footer | In use |
| Text | [ArrowLink](#arrowlink) | [`ArrowLink.tsx`](../../src/components/ArrowLink.tsx) | Home, About, Experience, case pages, 404 | In use |
| Text | [Tags](#tags) | [`Tags.tsx`](../../src/components/Tags.tsx) | Experience, case pages | In use |
| Narrative | [Evolution](#evolution) | [`Evolution.tsx`](../../src/components/Evolution.tsx) | Home | In use |
| Narrative | [Principles](#principles) | [`Principles.tsx`](../../src/components/Principles.tsx) | Home | In use |
| Projects | [ProjectGrid](#projectgrid) | [`ProjectGrid.tsx`](../../src/components/ProjectGrid.tsx) | Home, Work | In use · Client |
| Projects | [ProjectCover](#projectcover) | [`ProjectCover.tsx`](../../src/components/ProjectCover.tsx) | Project grid, personal project pages | In use |
| Media | [Mat](#mat) | [`Mat.tsx`](../../src/components/Mat.tsx) | Project grid, personal project pages | In use |
| Media | [BrowserFrame, AppWindow](#browserframe-and-appwindow) | [`BrowserFrame.tsx`](../../src/components/BrowserFrame.tsx) | Case pages | In use |
| Identity | [Portrait](#portrait) | [`Portrait.tsx`](../../src/components/Portrait.tsx) | Home, About | In use |
| Identity | [LogoMark](#logomark) | [`LogoMark.tsx`](../../src/components/LogoMark.tsx) | About | In use |
| Case widget | [UserStateFramework](#userstateframework) | [`UserStateFramework.tsx`](../../src/components/UserStateFramework.tsx) | `/work/app-user-states/` | In use |
| Case widget | [ModelEval](#modeleval) | [`ModelEval.tsx`](../../src/components/ModelEval.tsx) | `/work/product-page-checker/` | In use |
| Case widget | [AgentRoadmap](#agentroadmap) | [`AgentRoadmap.tsx`](../../src/components/AgentRoadmap.tsx) | `/work/product-page-checker/` | In use |
| Interactive | [SauceMap](#saucemap) | [`sauces/SauceMap.tsx`](../../src/components/sauces/SauceMap.tsx) | `/work/book-of-sauces/` | In use · Client |
| Page-local | [Case page parts](#case-page-parts-page-local) | [`work/[slug]/page.tsx`](../../src/app/work/[slug]/page.tsx) | Case and personal project pages | In use |

Removed on 15 Dec 2026 as unused: `Fluency`, `WorkList`, `SauceMapThumb`, `FieldStudyThumb` (recoverable from git history before that date).

---

## Shell

### SiteHeader

**Purpose.** Sticky top bar with the name (home link) and primary navigation; full-screen menu on small screens.
**Client** component (menu state, current path).

**Anatomy**
1. Skip link "Skip to content" (hidden until focused) → `#main`
2. Name in brand font, 1.1 rem, plus location as an eyebrow (from `md`)
3. Primary nav: Work, About, Experience, Thinking, Contact (`nav` in [`site.ts`](../../src/content/site.ts))
4. "Menu" / "Close" text button (below `md`)
5. Mobile menu panel: full-screen below the header, items in 1.6 rem display type, divided by rules

**States**

| State | Desktop nav item | Mobile menu item |
|---|---|---|
| Default | `muted` | `ink` |
| Hover | `ink`, underline grows | — |
| Current page | `ink`, underline drawn full, `aria-current="page"` | `accent`, `aria-current="page"` |
| Focus | Global focus ring | Global focus ring |

Menu behaviour: closes on navigation and on Escape; locks page scroll while open. On open, focus moves to the first menu link and the page behind (`#main`, footer) is made `inert`, so Tab stays in the header and menu. Escape returns focus to the "Menu" button.
Header surface: `bg/85` (`bg/75` with blur), `backdrop-blur-md`, bottom rule at 60%. Height 56 px, 64 px from `sm`.

**Usage.** Rendered once in [`layout.tsx`](../../src/app/layout.tsx). Add nav items in `site.ts`, not here.

### SiteFooter

**Purpose.** The contact section (`#contact`), on every page. Contact is a footer, not a page ([`README.md`](../../README.md)).

**Anatomy.** Mint (`surface`) band, same two-column layout as `Section`: "Contact" eyebrow · heading "Working on a hard product problem? Let's talk." · three columns Email / LinkedIn / GitHub · bottom bar with © year and location in `faint`.

**States.** Each contact value shows a `TodoTag` if it is still a `todo()`. Links: `ink`, `accent` on hover, underline grows. URLs are shown without `https://` and `www.`. LinkedIn and GitHub open in a new tab.

---

## Layout

### Container

**Purpose.** The page width and side padding. Used by every section.
**Spec.** `max-width: 1120px`, centred, side padding 16 px → 32 px (`sm`) → 40 px (`lg`). Accepts `className` for extra layout (often the 12-column grid).

### Section

**Purpose.** The editorial section: label on the left, heading and content on the right.

**Anatomy**
1. Top rule (`border-t border-rule`)
2. Left column (3 of 12 from `lg`): eyebrow label, **sticky** at 96 px from the top on large screens
3. Right column (9 of 12): optional H2 (`.display`, 1.6/1.9/2.1 rem, max 24ch), optional intro (`.prose-body`, 60ch), children (32 px below heading)

**Props.** `id`, `label` (required), `title`, `intro`, `children`, `className`.
When `id` and `title` are given, the section gets `aria-labelledby` pointing at the heading.
(An `index` prop that was passed but never shown was removed on 15 Dec 2026.)

### PageIntro

**Purpose.** Opening block of inner pages: eyebrow label, H1, short intro, optional aside.

**Anatomy.** Eyebrow · H1 (`.display`, 2.1/2.6/3 rem, max 20ch) · intro (`.prose-body`, 56ch, 1.08 rem from `sm`) · optional `aside` (3 columns on the right from `lg`; placed first on mobile).
**Variants.** Without aside (full width) · with aside (About page portrait).

---

## Text

### Text, TodoTag, PrivateMark

**Purpose.** Render a piece of content that may be final, missing or not yet cleared for publication. This is the site's drafting system.

| Value in content | Renders in `npm run dev` | Renders in build |
|---|---|---|
| `"plain string"` | Text | Text |
| `todo("what is needed")` | **TodoTag**: yellow tag "Input needed" + note | Nothing (shown with `NEXT_PUBLIC_SHOW_TODOS=1`) |
| `priv("text")` | **PrivateMark**: text in a red dashed outline with a "Private" label | Nothing |

**TodoTag anatomy.** `todo-bg` background, `todo` text, 0.8 rem, small radius; visible "Input needed" in bold + the note; screen readers hear "Input needed: …"; tooltip "Placeholder: replace in src/content".
**PrivateMark anatomy.** `private-bg` background, 1 px dashed `private` outline, text in `ink`, "Private" in 0.72 rem `private`; tooltip "Private: local only, not in builds".

Also exported: `showPrivate` (true in development or with `NEXT_PUBLIC_SHOW_PRIVATE=1`), `showTodos` (true in development or with `NEXT_PUBLIC_SHOW_TODOS=1`, false with `NEXT_PUBLIC_HIDE_TODOS=1`; also controls "Draft" labels) and `isHidden(value)`, used to drop empty list items.
**Usage.** Wrap every `Copy` value from [`src/content/`](../../src/content/) in `<Text value={…} />`; never print it directly.

### ArrowLink

**Purpose.** Internal link with emphasis, used for "next step" links (Selected work, About me, All work…).
**Spec.** Next.js `Link`, 0.92 rem, weight 500, `ink`, `.link-underline`.
**States.** Hover and focus: underline grows from 0 to full width in 300 ms.
Despite the name it draws no arrow; its comment says so.

### Tags

**Purpose.** A short list of topics under a title.
**Spec.** Inline list, 0.8 rem, `faint`; items separated by a `/` in `rule` colour (hidden from screen readers). List labelled "Topics".

---

## Narrative

### Evolution

**Purpose.** The career story in four steps, Home section 01 "The thread".
**Anatomy per step.** 2 px bar on top · step number (0.75 rem, accent) · "Now" eyebrow on the last step · title (1.2 rem display) · one line (0.92 rem muted).
**Signature detail.** The bars darken step by step: `ink` at 15%, 35%, 55% opacity, and the last bar is `accent`.
**Layout.** 1 column → 2 (`sm`) → 4 (`lg`). Data: `evolution` in [`site.ts`](../../src/content/site.ts).

### Principles

**Purpose.** Five working principles, Home section 03.
**Anatomy per row.** Number (01–05, 0.75 rem accent) · title (1.2 rem display) · text (0.95 rem muted). Rows between rules.
**Layout.** Number + title with text underneath; from `md`, three columns (number · title · text). Data: `principles` in [`site.ts`](../../src/content/site.ts).

---

## Projects

### ProjectGrid

**Purpose.** All projects (11 work + 3 personal) as framed cards. Home section 02 and the Work page.
**Client** component (filter state).

**Anatomy per card** (the whole card is one link)
1. `Mat`: `surface` background, 1 px `rule` border, 10–12 px padding
2. Cover (`ProjectCover`), clipped
3. Meta row: kind label ("Work" or "Personal / fun project" in accent) and year, as eyebrows
4. Title (1.3/1.45 rem display)
5. Summary (0.95 rem muted, 48ch)
6. "View project" (0.88 rem, 500, underline)

**Props.** `projects`, `showFilter` (Work page only), `headingLevel` (`h3` on Home, `h2` on Work).

**States**

| State | Effect |
|---|---|
| Card hover | Mat border → `ink`; cover zooms to 1.02 (500 ms); title → `accent` |
| Card focus | Global focus ring on the link |
| Filter button default | `rule` border, `muted` text |
| Filter button hover | `ink` border and text |
| Filter button on | `ink` fill, `bg` text, `aria-pressed="true"` |

Filters: All / Work / Personal, each with its count at 60% opacity. A hidden live region announces "Showing N projects" after a filter change. The first two covers load with priority.
**Layout.** 1 column → 2 from `sm`.

### ProjectCover

**Purpose.** The 4:3 cover of a project.
**Variants:**
1. `image` set → the screenshot (all 14 projects).
2. Otherwise → generated tile: tone pair background, 20 px grid, three circles, "Work"/"Personal" label and the project's `mark` (its index) at `7xl`/`8xl`.

Tones `navy`, `mint`, `steel`, `aqua` are assigned to work cases in turn ([`projects.ts`](../../src/content/projects.ts)).

### Mat

**Purpose.** The mint ground every cover and gallery screenshot sits on.
**Spec.** `surface` background, 1 px `rule` border, 10 px padding (12 px from `sm`). Accepts `className` (the grid adds a hover border).

---

## Media

### BrowserFrame and AppWindow

**Purpose.** Show a screenshot or an HTML widget inside a drawn macOS window, so real product screens read as real.

**BrowserFrame anatomy.** `rounded-window` (10 px), 1 px `rule` border, `shadow-window` · title bar in `surface` with three traffic lights · centred address pill (`bg`, 0.72 rem `muted`, padlock icon, URL without protocol and `www.`, truncated) · screenshot on white.
**AppWindow anatomy.** Same window; the address pill is replaced by a centred title (0.75 rem, 600, `muted`); content area uses `bg`.

**Props.** BrowserFrame: `src`, `alt`, `url`, `priority`, `sizes`. AppWindow: `title`, `children`.
**Usage.** Lead screenshot at up to 960 px; further screenshots in a 2-column grid. Widgets (tables, roadmap) in `AppWindow` at up to 1040 px. Screens and their URLs are set in [`screens.ts`](../../src/content/screens.ts).
**Note.** The screenshot area is white in both themes on purpose (the screenshots are of light pages); the frame itself follows the theme.

---

## Identity

### Portrait

Circular photo of Manuel from `public/manuel.jpg` (480 × 480), 1 px `rule` ring, blur placeholder, alt "Portrait of Manuel Fernández". Prop `size` (px). 64 px in the Home hero; 88 / 120 / 160 px on About (size forced with `!` classes).

### LogoMark

**Purpose.** A company logo drawn in the current text colour, so all logos look like one set and follow dark mode.
**How.** A `span` with `role="img"` and `aria-label`, filled with `currentColor` and masked by the logo file.
**Props.** `src`, `ratio` (width ÷ height of the file), `height`, `label`. On About, height depends on ratio: 36 px for near-square, 22 px for very wide, 30 px otherwise; brand logos 32 or 16 px.

---

## Case widgets

Shown on case pages through `caseMedia[slug].widget` in [`screens.ts`](../../src/content/screens.ts), always inside an `AppWindow` with a caption. Option `after: true` places a widget after the screenshots; `private: true` shows it only locally.

### UserStateFramework

The HomeID app user-state framework as a table: six states (Churned → Loyal) in three groups (Not activated / Activated · foundational / Activated · advancing), with Who, Objective, Key actions and Success metrics rows. State chips are colour-coded from rose to navy. Scrolls sideways below 860 px. Has a screen-reader caption. Chip colours: `negative-bg`/`negative` (not activated), `tint`, `accent-soft`, `accent`, `ink` (activated, getting darker toward Loyal in light mode).

### ModelEval

Table of AI models tested in the hf-lab pilot (job, model, runs on, score, decision), followed by two lists: "Why these models" and "Next to explore". Kept rows show the decision in a `tint` pill. Scrolls sideways below 820 px. Screen-reader caption.

### AgentRoadmap

Three columns, Done / Running now / Next, each a vertical timeline with dots: filled `accent` for done, ringed for now, hollow for next. Stacks to one column below `md`.

### DemoCta (uncommitted, page-local)

Defined inside [`work/[slug]/page.tsx`](../../src/app/work/[slug]/page.tsx) in the working tree, not yet committed. A mint panel (`rounded-panel`, 14 px) with a "Live demo · Private" eyebrow, a heading and a pill button "Open the demo ↗" (`accent` fill, lifts 2 px on hover) linking to `/private/page-audit/index.html`. Two variants: full and `compact` (heading only, repeated after the case sections). Shown only when private content is shown.

---

## Interactive

### SauceMap

**Purpose.** A working version of The Book of Sauces on its project page: 30 ingredients as circles, 11 sauces, lines for shared ingredients.
**Client** component.

**Anatomy.** Contents bar (one pill button per sauce) · SVG map · size switch (Market / Price / Availability) with legend · side panel: "Try the path" checklist, then the open sauce, then the selected ingredient with a data table.

**States.** Sauce open (its ingredients outlined, others faded to 25%; the previous sauce kept at 55%) · ingredient selected (sauces using it highlighted) · checklist steps strike through as completed · metric switch `aria-pressed`.
**Accessibility.** Ingredient circles are focusable `role="button"` with Enter/Space; side panel is `aria-live="polite"`.
**Style.** Own palette (`--sm-*`, blue ink on paper with ruled lines), same in both themes. Data from [`src/content/bookOfSauces.ts`](../../src/content/bookOfSauces.ts) and [`src/content/data/book-of-sauces.json`](../../src/content/data/book-of-sauces.json), positions precomputed.

---

## Case page parts (page-local)

Defined in [`src/app/work/[slug]/page.tsx`](../../src/app/work/[slug]/page.tsx), not exported.

| Part | What it does |
|---|---|
| `ProjectHeader` | Breadcrumb, H1, summary and a `dl` meta row with three cells: Role · Period · Focus (cases) or Type · Year · Focus (personal), max 860 px, rules between |
| `SectionBody` | A paragraph, or a list whose items start with a 12 px accent dash. Hidden items are dropped |
| `NumberedRow` | One numbered row (number + label in 3/12, text in 9/12 at 60ch); "Draft · confirm or rewrite" in `todo` when `draft: true`, local only. Cases use six: Situation, Context, Task, Action, Key decision, Result; personal projects use their own labels |
| `Figures` | Headline numbers above Result: 2 rem value over a label, `ink` top rule (dashed `private` when private). 2 columns → 3 from `sm` |
| `CaseScreens` | Widgets before, lead screenshot, grid of further screenshots, widgets after, external links with `↗` |
| `CaseWidget` | Puts a widget in an `AppWindow` with caption |
| `PersonalProjectPage` | Lighter page: own sections, embed (Book of Sauces) or cover, gallery, external link |
| `NextLinks` | "All work" link and "Next project" (next in grid order, wraps around) |

---

## Repeated patterns that are not components

**Inconsistency (duplication):** these appear several times as copied markup.

| Pattern | Where | Notes |
|---|---|---|
| Ruled list row (`border-t border-rule`, list closed by `border-b`) | Principles, Experience, Thinking (×2), About "What I bring" | Row padding varies: `py-4`, `py-5`, `py-8/10`. Not unified: whether the differences are deliberate is not decided |
| Date column + content (`sm:grid-cols-[9rem_1fr]`) | Experience (roles, education, toolkit), Thinking | Same 9 rem column each time |
| `· ` separated inline list | Experience toolkit and languages | Two copies |

Extracted on 15 Dec 2026: the case header (`ProjectHeader`), numbered rows (`NumberedRow`), the image mat (`Mat`) and the contact links (`contactLinks` in [`site.ts`](../../src/content/site.ts)).
