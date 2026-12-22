# 07 — Technical architecture

## Stack

| Layer | Choice | Version (installed) | Source |
|---|---|---|---|
| Framework | Next.js, App Router | 16.5.1 | [`package.json`](../../package.json) |
| UI | React, React DOM | ^19.3.0 | [`package.json`](../../package.json) |
| Language | TypeScript, `strict` | ^5.9.3 | [`tsconfig.json`](../../tsconfig.json) |
| Styling | Tailwind CSS 4 via `@tailwindcss/postcss` | ^4.3.3 | [`postcss.config.mjs`](../../postcss.config.mjs), [`globals.css`](../../src/app/globals.css) |
| Fonts | `next/font/local`, self-hosted woff2 | — | [`layout.tsx`](../../src/app/layout.tsx) |
| Hosting | Cloudflare Pages (static files + one Pages Function) | — | [`README.md`](../../README.md), [`functions/_middleware.js`](../../functions/_middleware.js) |
| Runtime used locally | Node 24.15.0 | — | `node -v` at audit |

Runtime dependencies: only `next`, `react`, `react-dom`. No UI kit, no state library, no CMS, no analytics, no tests.

## System diagram

```
  src/content/*.ts  ──(typed data, Copy = string | todo | priv)──┐
  public/ (images, logos)  ──(static imports → size + blur)──────┤
  src/app/fonts/OverusedGrotesk.woff2 ──(next/font)──────────────┤
                                                                  ▼
                         Next.js build (output: "export")
                         · prerenders 25 static pages
                         · strips priv() copy, todo() tags, Draft labels
                         · postbuild: deletes out/private
                         · generates sitemap, robots, OG image, icon
                                                                  │
                                                                  ▼
                                    out/  (plain HTML, CSS, JS, images)
                                                                  │
          git push main ─► Cloudflare Pages build (npm run build) │
                                                                  ▼
  Visitor ─► Cloudflare edge ─► functions/_middleware.js ─► cookie ok? ─► static file
                                           │ no
                                           └─► password page (401) ─► POST /__access ─► 303 + cookie
```

## Directory structure

```
manuel-site-push/
├── src/
│   ├── app/                     Routes (App Router)
│   │   ├── layout.tsx           Root: font, metadata, header, main, footer
│   │   ├── template.tsx         Page-enter fade wrapper
│   │   ├── globals.css          Tokens, base styles, text classes, motion
│   │   ├── page.tsx             Home
│   │   ├── about/page.tsx
│   │   ├── experience/page.tsx
│   │   ├── thinking/page.tsx
│   │   ├── work/page.tsx
│   │   ├── work/[slug]/page.tsx Case + personal project pages (and their page-local parts)
│   │   ├── not-found.tsx
│   │   ├── opengraph-image.tsx  1200×630 share image, generated at build
│   │   ├── robots.ts · sitemap.ts · icon.svg
│   │   └── fonts/               OverusedGrotesk.woff2; og/ static subsets for the share image
│   ├── components/              Shared components (see 04)
│   │   └── sauces/              SauceMap
│   └── content/                 All copy and data
│       ├── types.ts             Copy, todo(), priv(), CaseStudy, Figure
│       ├── site.ts              Identity, tagline, nav, contact links, evolution, principles, fluency
│       ├── about.ts             About page copy
│       ├── work.ts              11 case studies
│       ├── projects.ts          Grid cards, personal projects, covers
│       ├── screens.ts           Screenshots, links and widgets per case
│       ├── experience.ts        Chapters, roles, education, languages
│       ├── thinking.ts          Posts, working titles
│       ├── bookOfSauces.ts      Map data helpers
│       └── data/book-of-sauces.json
├── public/
│   ├── manuel.jpg
│   ├── logos/                   7 employer and brand logos
│   ├── projects/                Covers (17) and screens/ (22)
│   └── private/                 Local-only demo (gitignored)
├── functions/_middleware.js     Cloudflare Pages password gate
├── .github/workflows/build.yml  Build check on pull requests and main
├── docs/design-system/          This documentation
├── next.config.ts · tsconfig.json · postcss.config.mjs · package.json
├── README.md · CHANGELOG.md · AGENTS.md · CLAUDE.md
├── parked-cases.txt             Two case studies removed 17 Nov 2026, ready to paste back
├── start-site.command           Double-click launcher for npm run dev (macOS)
└── "Claude outputs/"            Local patches and screenshots from earlier sessions (gitignored)
```

## Rendering model

- **Everything is static.** `output: "export"` in [`next.config.ts`](../../next.config.ts); generated files force static (`export const dynamic = "force-static"`). There is no server at runtime except the password gate.
- **Server Components by default.** Only three components run in the browser: `SiteHeader` (menu), `ProjectGrid` (filter) and `SauceMap` (map).
- **Routing.** Folder routes plus one dynamic route, `work/[slug]`, pre-rendered from `generateStaticParams` over case studies and personal projects. `dynamicParams = false` makes any other slug a 404.
- **Page transitions.** [`template.tsx`](../../src/app/template.tsx) re-mounts on each navigation, replaying the fade.
- **Images.** Static imports (width, height, blur placeholder generated at build). `images.unoptimized: true`, so files are served as saved; no resizing service.

## Content model

All copy is TypeScript data in [`src/content/`](../../src/content/), checked by the compiler. Key types from [`types.ts`](../../src/content/types.ts):

| Type | Shape | Meaning |
|---|---|---|
| `Copy` | `string \| { todo } \| { private }` | Any piece of text that may be missing or undisclosed |
| `CaseSection` | `{ body: Copy \| Copy[]; draft? }` | A paragraph or a list of points; `draft` shows a label |
| `Figure` | `{ value; label; private? }` | Headline number |
| `CaseStudy` | slug, index, title, summary, tags, role, period, six STAR sections, figures? | One case |
| `ProjectCard` | slug, kind, title, summary, year?, image?, tone?, mark?, interactive? | One grid card |
| `PersonalProject` | card + tags, sections, gallery?, link?, embed? | Lighter project page |
| `CaseMedia` | screens?, links?, widget? | Media for a case, keyed by slug |

Joins happen by `slug`: `work.ts` (story) + `projects.ts` (cover) + `screens.ts` (media).

## Environment variables

| Variable | Effect | Default |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Base for canonical, Open Graph and sitemap URLs | `https://example.com` |
| `NEXT_PUBLIC_PUBLIC=1` | Leave stealth mode: index allowed, robots allows all, sitemap linked. Build fails without `NEXT_PUBLIC_SITE_URL` ([`next.config.ts`](../../next.config.ts)) | Stealth (noindex) |
| `NEXT_PUBLIC_SHOW_TODOS=1` | Show "Input needed" tags and Draft labels in a build | Shown only in `next dev` |
| `NEXT_PUBLIC_HIDE_TODOS=1` | Hide them in `next dev` too | — |
| `NEXT_PUBLIC_SHOW_PRIVATE=1` | Show `priv()` copy in a build | Shown only in `next dev` |
| `SITE_PASSWORD` (Cloudflare secret) | Password for the gate; site returns 503 if missing | Locked |

## Password gate

[`functions/_middleware.js`](../../functions/_middleware.js) runs before every request on Cloudflare Pages. Only locked paths need the password: `/work` and everything under it, `/projects/`, `/demos/`, `/private/` (`LOCKED`). Other paths are served to everyone.

- No `SITE_PASSWORD` → 503 "This site is not available yet." (fails closed).
- Public path, or cookie `mf_access` equal to SHA-256 of `manuel-site:<password>` → serves the file and adds `X-Robots-Tag: noindex, nofollow`.
- `POST /__access` with the right password → 303 redirect to the requested page with the cookie (30 days, `HttpOnly; Secure; SameSite=Lax`). Redirect target is checked to be a local path.
- Locked path without the cookie → 401 login page (inline HTML and CSS, `no-store`, link back to Home). Client-side navigation to a locked page gets the 401 and Next.js falls back to a full page load, which shows the login page.
- The project grid ([`ProjectGrid.tsx`](../../src/components/ProjectGrid.tsx)) gets card fields only (`toCard` in [`projects.ts`](../../src/content/projects.ts)) and takes labels from [`kinds.ts`](../../src/content/kinds.ts), so no project page text ends up in the public HTML or JavaScript.
- Changing the password changes the cookie value, so everyone has to log in again.

## Generated metadata

| Output | Source | Notes |
|---|---|---|
| `<title>`, description, Open Graph, Twitter card | [`layout.tsx`](../../src/app/layout.tsx), per page `metadata` | Title template `%s · Manuel Fernández` |
| JSON-LD `Person` | [`page.tsx`](../../src/app/page.tsx) | Job title, employer, Amsterdam |
| `/sitemap.xml` | [`sitemap.ts`](../../src/app/sitemap.ts) | 5 pages + all 14 project pages |
| `/robots.txt` | [`robots.ts`](../../src/app/robots.ts) | Disallow all while private |
| `/opengraph-image` | [`opengraph-image.tsx`](../../src/app/opengraph-image.tsx) | Site palette and Overused Grotesk; headline from `site.tagline`. Behind the password gate, link-preview bots cannot fetch it |
| `/icon.svg` | [`icon.svg`](../../src/app/icon.svg) | "MF" as brand-font outlines, navy/mint/aqua |

Without `NEXT_PUBLIC_SITE_URL`, canonical, Open Graph and sitemap URLs point to `https://example.com` (true of local builds). Whether the variable is set on Cloudflare could not be checked from the repo; the README's deploy steps now include it.

## Deployment

1. Push to `main` on GitHub. A GitHub Action runs `npm run build` as a check.
2. Cloudflare Pages runs `npm run build` (then `postbuild` removes `out/private`), publishes `out/`, and deploys `functions/`.
3. Versions are git tags `vYYYY.MM.DD` with notes in [`CHANGELOG.md`](../../CHANGELOG.md). Tags at audit: `v2026.11.23`, `v2026.11.28`, `v2026.12.07`, `v2026.12.12`.

## Working tree at audit time

Uncommitted changes on top of `19d7584` at the time of the audit (documented as they were, not judged ready). On 15 Dec 2026 they were carried onto the branch `fix/design-system-audit` with the fixes from [10](10-improvements-and-technical-debt.md), still uncommitted:

| File | Change |
|---|---|
| `package.json`, `package-lock.json` | `next` ^16.3.8 → ^16.5.1 |
| `AGENTS.md` | Next.js agent notes rewritten by `next dev` (the file says so itself) |
| `.gitignore` | Adds `public/private/` |
| `src/content/screens.ts` | New widget kind `page-audit-demo` and a `private` flag on widgets |
| `src/app/work/[slug]/page.tsx` | `DemoCta` panel, private widgets filtered out of builds |
| `Claude outputs/` (untracked) | Patches, screenshots, a zip |

## Integrations

| Integration | Kind | Where |
|---|---|---|
| Cloudflare Pages + Functions | Hosting, password gate | `functions/` |
| GitHub | Source, triggers deploys | remote `origin` |
| `mailto:`, LinkedIn, GitHub links | Outbound links | [`site.ts`](../../src/content/site.ts) |
| book-of-sauces.vercel.app | Outbound link to the live app | [`projects.ts`](../../src/content/projects.ts) |
| Public Home.ID / Philips pages | Outbound links from cases | [`screens.ts`](../../src/content/screens.ts) |

No inbound integrations, APIs, forms or tracking.
