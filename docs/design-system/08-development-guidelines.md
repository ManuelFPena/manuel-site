# 08 — Development guidelines

Describes how the project is worked on today. Conventions are taken from the existing code; where the code is not consistent, that is said.

## Run locally

```bash
npm install
npm run dev       # http://localhost:3000, shows Private copy, Input needed tags and Draft labels
npm run build     # static site in ./out; postbuild removes out/private
npm run preview   # build + serve ./out: what visitors get (none of the markers)
npm start         # serve an existing ./out
```

On macOS, double-click [`start-site.command`](../../start-site.command) to run `npm run dev` (loads nvm if present).

Before relying on a Next.js API, read the matching guide in `node_modules/next/dist/docs/`: this Next.js version differs from older ones ([`AGENTS.md`](../../AGENTS.md)).

## Deploy

Push to `main`. A GitHub Action checks the build; Cloudflare Pages builds and deploys. Tag the version (`vYYYY.MM.DD`) and add notes to [`CHANGELOG.md`](../../CHANGELOG.md). Setup steps for a new Cloudflare project are in [`README.md`](../../README.md).

## Editing content

All copy lives in [`src/content/`](../../src/content/).

| To change | Edit |
|---|---|
| Name, role, headline, hero tagline (also on the share image), nav, contact links, disciplines, The thread, principles, toolkit | [`site.ts`](../../src/content/site.ts) |
| About page: what I bring, employers | [`about.ts`](../../src/content/about.ts) |
| A case study's story | [`work.ts`](../../src/content/work.ts) |
| A case study's screenshots, live links or widget | [`screens.ts`](../../src/content/screens.ts) |
| A cover, or a personal project | [`projects.ts`](../../src/content/projects.ts) |
| Roles, education, languages | [`experience.ts`](../../src/content/experience.ts) |
| Thinking posts and working titles | [`thinking.ts`](../../src/content/thinking.ts) |

### Disclosure levels

| Write | Local | Live |
|---|---|---|
| `"plain string"` | shown | shown |
| `priv("text")` or a figure with `private: true` | red dashed **Private** | removed |
| `todo("what is needed")` | yellow **Input needed** | removed |
| a section with `draft: true` | "Draft · confirm or rewrite" | removed |

For a review build that shows the markers, set `NEXT_PUBLIC_SHOW_TODOS=1`.

Workflow: draft with `priv()`, review locally, promote to a plain string only when cleared.

### Add a case study

1. Add an object to `caseStudies` in [`work.ts`](../../src/content/work.ts): unique `slug`, next `index`, title, one-line summary, tags, role, period, the six sections, optional `figures`. Position in the array = position in the grid.
2. Add a cover in [`projects.ts`](../../src/content/projects.ts) `workCovers[slug]` (import the JPG from `public/projects/`). Without one, a generated tile is used.
3. Optional: screenshots, links and widgets in [`screens.ts`](../../src/content/screens.ts) under the same slug. Screenshot URLs must be public pages without personal or registration IDs.
4. Nothing else: the page, the grid card, "Next project" and the sitemap entry follow from the data.

### Add a personal project

Add an object to `personalProjects` in [`projects.ts`](../../src/content/projects.ts) (`kind: "personal"`, tags, sections, optional gallery, link or embed). Page, grid card and sitemap entry follow.

### Restore a parked case

Paste a block from [`parked-cases.txt`](../../parked-cases.txt) back into `caseStudies`. Note: both parked blocks use the old field names `problem`, `myRole`, etc., which still match the type; their index numbers (03, 04) now clash with live cases.

## Naming conventions (Existing)

| Thing | Convention | Example |
|---|---|---|
| Components | PascalCase file and named export, one main component per file | `ProjectGrid.tsx` → `export function ProjectGrid` |
| Component folders | lower-case by project, for project-specific components | `components/sauces/`, `components/instruments/` |
| Content files | camelCase `.ts`, data exported as `const` | `bookOfSauces.ts`, `caseStudies` |
| Slugs | kebab-case, stable (used in URLs) | `service-center-locator` |
| Case index | two-digit string | `"07"` |
| Images | kebab-case JPG in `public/projects/`, screens in `public/projects/screens/` | `growth-a-chart.jpg` |
| CSS variables | short role names; `-bg` / `-soft` for pairs; feature prefix for local palettes | `--private-bg`, `--sm-ink` |
| Imports | `@/` alias for `src/` | `@/components/Container` |

## Coding conventions (Existing)

- **Server Components by default;** add `"use client"` only for state or browser APIs.
- **Style with Tailwind utilities on the element.** Shared text styles are the four classes in [`globals.css`](../../src/app/globals.css) (`.eyebrow`, `.display`, `.prose-body`, `.link-underline`).
- **Font sizes from the type scale only** (`text-2xs` … `text-10xl`). Tailwind's default sizes are switched off, so `text-[Xrem]` is the only way to break this; don't.
- **Radius and shadow for windows and panels from tokens** (`rounded-window`, `rounded-panel`, `shadow-window`).
- **Colours from tokens** (`text-ink`, `border-rule`…). Exceptions are allowed when the element should look the same in both themes, and say so in a comment (covers, window chrome, Book of Sauces).
- **External links** that open a new tab add `<span className="sr-only"> (opens in a new tab)</span>`.
- **Every content value goes through `<Text value={…} />`.**
- **Each file starts with a short doc comment** saying what the component is for and any non-obvious decision.
- **Accessibility built in:** labelled lists and groups, `aria-pressed` on toggles, `aria-current` on nav, `sr-only` captions on tables, `aria-hidden` on decorative glyphs. See [09](09-accessibility.md).
- **Motion respects `prefers-reduced-motion`**, including JavaScript animations (check `matchMedia` before starting).
- **No new runtime dependencies** without a reason; the Book of Sauces precomputes its layout to avoid adding d3.
- **Confidentiality:** no confidential figures, internal systems, stakeholder names, internal URLs or incidents. Relative or public-safe numbers only.

Not consistent today: ruled-list row padding differs between pages (`py-4`, `py-5`, `py-8/10`).

## Documentation checks

Run before tagging a version, from the repo root in `bash`. Each command prints what the docs need to cover; compare with the relevant section.

```bash
# New hex colours outside globals.css (→ 02, 03, 10)
grep -rnoE "#[0-9a-fA-F]{6}\b" src --include='*.tsx' | sort

# One-off font sizes (→ 02; should print 0 since the type scale)
grep -rhoE 'text-\[[0-9.]+rem\]' src | wc -l

# Components no page imports (→ 04; should print nothing)
for f in src/components/*.tsx; do n=$(basename "$f" .tsx); grep -rqw "$n" src --exclude="$n.tsx" || echo "unused: $n"; done

# Routes (→ 06)
find src/app -name 'page.tsx'

# Images not referenced in code
for f in public/projects/*.jpg public/projects/screens/*.jpg; do grep -rq "$(basename "$f")" src || echo "unreferenced: $f"; done

# Build still passes
npm run build
```
