# 06 — Pages and user journeys

## Site map

```
(password gate: every URL, until the access cookie is set)
│
/                       Home
├── /work/              Work: all projects, filterable
│   └── /work/<slug>/   14 project pages (11 case studies + 3 personal projects)
├── /about/             About
├── /experience/        Experience
├── /thinking/          Thinking
├── #contact            Footer section on every page (not a page)
└── 404                 Not found
Generated: /sitemap.xml (all 19 pages) · /robots.txt · /opengraph-image · /icon.svg
```

All URLs end with a slash (`trailingSlash: true` in [`next.config.ts`](../../next.config.ts)).
Navigation order in the header: Work · About · Experience · Thinking · Contact ([`site.ts`](../../src/content/site.ts)).

## Page inventory

### Home `/`
[`src/app/page.tsx`](../../src/app/page.tsx) · title from `site.title` · Person structured data (JSON-LD)

| # | Block | Component | Content source |
|---|---|---|---|
| — | Hero: portrait, name, role · location; headline "I build digital products with data, technology and consumer insight."; one-paragraph intro; Email / LinkedIn / GitHub; links to Selected work and About me; "Where I work" disciplines stack | inline, `Portrait`, `ArrowLink` | `site`, `contact` in [`site.ts`](../../src/content/site.ts) |
| 01 | The thread — "From reading the data to owning the decision." | `Section` + `Evolution` | `evolution` |
| 02 | Selected work — "Work and things I build for fun." | `Section` + `ProjectGrid` (no filter) | `projects` |
| 03 | How I work — "Five principles." | `Section` + `Principles` | `principles` |

### Work `/work/`
[`src/app/work/page.tsx`](../../src/app/work/page.tsx)
PageIntro "Selected work." → `ProjectGrid` with All / Work / Personal filter → fine print "Confidential figures, systems and names are left out on purpose."

### Project pages `/work/<slug>/`
[`src/app/work/[slug]/page.tsx`](../../src/app/work/[slug]/page.tsx) · pre-rendered for every slug (`generateStaticParams`, `dynamicParams = false`); unknown slugs → 404. Each page has its own title, description, canonical and Open Graph type `article`.

**Case studies** (content in [`work.ts`](../../src/content/work.ts), media in [`screens.ts`](../../src/content/screens.ts)), in grid order:

| # | Slug | Title | Screens | Widgets | Live links | Figures |
|---|---|---|---|---|---|---|
| 01 | `home-id` | Home.ID: everything after the purchase | 2 | — | 1 | yes |
| 02 | `product-page-checker` | An AI agent that reads the fine print | 1 | Model eval, Agent roadmap (+ private demo) | — | yes |
| 03 | `product-coverage-pim` | Every product, ready to register | — | — | — | yes |
| 04 | `satisfaction-guarantee` | A 60-day money-back guarantee, built on registration | 3 | — | 1 | yes |
| 05 | `air-filter-1pln` | Register the purifier, unlock the filter | 3 | — | 1 | yes |
| 06 | `checkout-auto-registration` | Registered at checkout | 1 | — | — | yes |
| 07 | `search-product-discovery` | Search that reads the label | 1 | — | 1 | yes |
| 08 | `service-center-locator` | Find a repair centre near you | 1 | — | 1 | yes |
| 09 | `app-user-states` | Who actually uses the app | — | User-state framework | — | yes |
| 10 | `growth-intelligence-revenue-drivers` | Growth intelligence: why revenue moved | 3 | — | — | yes |
| 11 | `growth-intelligence-trading-matrix` | Growth intelligence: where to look next | 2 | — | — | yes |

Page structure: breadcrumb → title → summary → Role / Period / Focus → media → six STAR sections (Situation, Context, Task, Action, Key decision, Result, with figures above Result) → All work / Next project.

**Personal projects** (content in [`projects.ts`](../../src/content/projects.ts)):

| Slug | Title | Page extras |
|---|---|---|
| `visual-instruments` | Visual instruments | Gallery of 2 screenshots |
| `book-of-sauces` | The Book of Sauces | Working `SauceMap` embed, 2 wide screenshots, link to the live app |
| `mapalab` | MAPALAB | 5 wide screenshots, 3 in app windows; all dummy data or example tasks |

Page structure: breadcrumb → title → summary → Type / Year / Focus → embed (if any) → numbered sections (own labels, e.g. What it is, What I built, Why, Built with) → gallery → external link → All work / Next project.
Note: the cover is shown on a personal page only if it has no embed and no gallery; all three have a gallery, so none shows its cover there.

### About `/about/`
[`src/app/about/page.tsx`](../../src/app/about/page.tsx)
PageIntro "I make unclear problems clear enough to build and measure." with portrait → 01 How I work (two paragraphs) → 02 What I bring (Clarity, Connected data, Measurement, Delivery) → 03 Where I have worked (Versuni with Philips, Saeco, Senseo; adidas; Under Armour; Banreservas, as logos) → links to Selected work and Roles and dates.
Content in [`src/content/about.ts`](../../src/content/about.ts).

### Experience `/experience/`
[`src/app/experience/page.tsx`](../../src/app/experience/page.tsx)
PageIntro with the CV headline and profile → ordered list: Chapter 03 Product ownership, Chapter 02 Data products & analytics, Chapter 01 Foundations (6 roles with period, title, organisation, bullets or one line, focus tags) → Education (2) → Toolkit (Methods, Platforms, Data & tools) → Languages → "The story behind it" link and CV download (an "Input needed" tag locally; absent on the live site until a CV link is set).
Chapters are numbered counting down, so the newest is the highest number.

### Thinking `/thinking/`
[`src/app/thinking/page.tsx`](../../src/app/thinking/page.tsx)
PageIntro "Notes on product, data and decisions." → Published list (hidden while there are no posts; none at audit time) → In progress: 5 working titles with topic, title and one line. Titles are not links.

### 404
[`src/app/not-found.tsx`](../../src/app/not-found.tsx) — "This page does not exist." with a link back home.

### Password page (outside the Next.js app)
[`functions/_middleware.js`](../../functions/_middleware.js) — "Private portfolio", password field, "View portfolio" button; wrong password shows an alert line. Uses the same palette as the site, written as its own inline CSS, and the system font (not Overused Grotesk). After login the visitor goes to the page they first asked for.

## User journeys

### 1. Recruiter from the CV (main journey)
1. Types the URL from the CV → password page → enters the password from the CV → lands on the page requested (usually Home). The cookie lasts 30 days.
2. Home hero answers "who and what" in one screen; the disciplines stack and The thread give the career in four steps.
3. Scrolls to Selected work → opens a case.
4. Case page: wins first in the summary and figures, then STAR sections.
5. "Next project" walks through every project in grid order (wraps from the last back to the first), or "All work" returns to the grid.
6. Contact is in the footer of every page; Email opens the mail client.

### 2. Evaluating depth
Header → Experience (roles and dates, toolkit) → "The story behind it" → About (how I work, employers) → "Selected work".

### 3. Personal side
Work → filter "Personal" → The Book of Sauces (play with the map, open the live app) or MAPALAB (screenshots).

### 4. Manuel drafting (local only)
`npm run dev` → every page shows "Input needed" tags, "Draft · confirm or rewrite" labels and red dashed "Private" copy in place → edit [`src/content/`](../../src/content/) → `npm run preview` to see what visitors get (none of those markers).

## Gaps noticed

- Thinking has no published notes; the page is a list of working titles.
- `product-coverage-pim` is the only case with no screens or widgets below its header.
- No CV download on the live site yet (`contact.cv` is a `todo()`; shown locally only).
- Four cases still have a `todo()` item in their Result sections (`satisfaction-guarantee`, `air-filter-1pln`, both growth cases). Since 15 Dec 2026 these show only locally; visitors see the Result without them.
