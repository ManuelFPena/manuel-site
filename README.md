# manuelfernandez.site

Personal site of Manuel Fernández. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4. Static export, no runtime dependencies beyond Next/React.

Full design system and technical documentation: [`docs/design-system/`](docs/design-system/README.md).

## Run

```bash
npm install
npm run dev      # http://localhost:3000 (shows Private copy and Input needed tags)
npm run build    # static site in ./out (private demos in public/private/ are removed from it)
npm run preview  # build + serve: what visitors see
```

## Disclosure control

Three levels for any piece of copy in `src/content/`:

| Level | How to write it | `npm run dev` (local) | Build / live |
|---|---|---|---|
| Public | `"plain string"` | Shown | Shown |
| Private | `priv("text")`, or a figure with `private: true` | Shown with red **Private** mark | Removed |
| Missing | `todo("what is needed")` | Yellow **Input needed** tag | Removed |

Sections with `draft: true` show "Draft · confirm or rewrite" locally only.
Workflow: draft freely with `priv()` and `todo()`, review locally, then promote only what is cleared to a plain string.

Environment variables:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Production URL, used for canonical, Open Graph and sitemap URLs. Required when going public |
| `NEXT_PUBLIC_PUBLIC=1` | Leaves stealth mode. By default the site is noindex and robots.txt blocks all crawlers. The build fails if this is set without `NEXT_PUBLIC_SITE_URL` |
| `NEXT_PUBLIC_SHOW_TODOS=1` | Shows Input needed tags and Draft labels in a build (for a review build) |
| `NEXT_PUBLIC_HIDE_TODOS=1` | Hides Input needed tags and Draft labels locally too |
| `NEXT_PUBLIC_SHOW_PRIVATE=1` | Shows Private copy in a build |

## Information architecture

| Page | Job | Key content |
|---|---|---|
| Home `/` | Explain what I do in 10 seconds, then prove it | Hero · The thread (4-step evolution) · Selected work (all projects) · Five principles |
| About `/about/` | How I work | How I work · What I bring · Where I have worked (logos) |
| Work `/work/` + `/work/[slug]/` | Evidence | 11 case studies (STAR: Situation, Context, Task, Action, Key decision, Result) and 3 personal projects, filterable |
| Experience `/experience/` | Timeline, grouped into chapters, not a LinkedIn copy | 3 chapters + education + toolkit + languages + CV link |
| Thinking `/thinking/` | Future writing | Published notes (empty) + working titles |
| Contact | Footer on every page (`#contact`) | Email, LinkedIn, GitHub |

Contact is a footer section, not a page: it is always one click (or scroll) away without adding a thin page.

## Design direction

- **Editorial, not SaaS.** Label in a narrow left column, heading and content on the right. Lists and rules instead of cards; projects sit on a mint mat in a drawn macOS window.
- **One typeface.** Overused Grotesk (variable, self-hosted), weight 640 for display, 600 for labels.
- **One accent.** Steel blue (`#2c698d`; aqua `#bae8e8` in dark mode) on navy ink, white and mint.
- **Type scale.** 17 named sizes (`text-2xs` … `text-10xl`) in `globals.css`; no one-off sizes.
- **Motion.** One 520 ms page fade, growing link underlines, a small cover zoom. All disabled under `prefers-reduced-motion`.
- **Dark mode** follows the system setting automatically (tokens in `globals.css`). No toggle.

Details: [`docs/design-system/02-visual-foundations.md`](docs/design-system/02-visual-foundations.md).

## Editing content

All copy lives in `src/content/`:

| File | Contains |
|---|---|
| `site.ts` | Name, tagline, metadata, nav, contact, evolution steps, principles, toolkit |
| `about.ts` | About page: what I bring, employers |
| `work.ts` | Case studies |
| `projects.ts` | Grid cards, covers, personal projects |
| `screens.ts` | Screenshots, live links and widgets per case study |
| `experience.ts` | Career chapters, education, languages |
| `thinking.ts` | Posts and working titles |

### Input needed before launch

- [ ] Optional CV PDF link (`site.ts`)
- [ ] Result items in four cases: satisfaction guarantee, air filter, both growth-intelligence cases (`work.ts`)
- [ ] Confirm or rewrite the sections marked `draft: true`
- [ ] Confirm or replace Thinking working titles
- [ ] Production URL (`NEXT_PUBLIC_SITE_URL`) before going public

## Confidentiality rules

No confidential figures, internal architecture, stakeholder names, internal URLs, incidents or proprietary data. Outcomes use public-safe or relative indicators only.

## Deploy on Cloudflare Pages (work pages password protected)

The site is a static export with a password gate in `functions/_middleware.js`.
Home, About, Experience and Thinking are public. The work pages (`/work/`, each
project, and the files under `/projects/` and `/demos/`) need the password; the
right password sets a 30-day cookie and opens the page that was asked for.
The project grid on Home only carries card fields (title, summary, cover), so
the project details stay behind the gate; keep it that way when adding fields.
Search engines are still kept out (`noindex`, robots.txt) until `NEXT_PUBLIC_PUBLIC=1`.

1. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git, pick this repo.
2. Build settings: framework preset **None**, build command `npm run build`, output directory `out`.
3. Settings > Variables and Secrets: add `SITE_PASSWORD` (type **Secret**) for Production and Preview. Add `NEXT_PUBLIC_SITE_URL` (the production URL).
4. Redeploy. Without `SITE_PASSWORD` the whole site stays locked.

Change the password any time by editing the variable and redeploying; everyone is then asked again.

A GitHub Action (`.github/workflows/build.yml`) checks that the site builds on every pull request and push to `main`.
