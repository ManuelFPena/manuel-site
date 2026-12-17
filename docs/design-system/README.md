# manuel-site · Design system and documentation

The reference for how this site looks, how it is built and how it behaves.
Written from the code, not from memory: every statement points to the file it comes from.

| | |
|---|---|
| Audited | 15 Dec 2026 |
| Code state | Audit: commit `19d7584` (tag `v2026.12.12`) plus uncommitted changes. Updated the same day for the approved fixes on branch `fix/design-system-audit` (uncommitted); see [10](10-improvements-and-technical-debt.md#status-15-dec-2026-branch-fixdesign-system-audit) |
| Build check | `npm run build` passes after the fixes: 25 static pages, no TypeScript errors (Next.js 16.5.1, Node 24.15.0). Before/after screenshots of 12 pages compared |
| Visual version | Planned in Paper; see [Moving to Paper](#moving-to-paper) |

## Sections

| # | Section | What it answers |
|---|---|---|
| 00 | [Project overview](00-project-overview.md) | What the site is, who it is for, what it contains |
| 01 | [Design principles](01-design-principles.md) | The rules the design follows, as written in code comments and the README |
| 02 | [Visual foundations](02-visual-foundations.md) | Colour, type, spacing, shape, elevation, imagery |
| 03 | [Design tokens](03-design-tokens.md) | Every token, its value in light and dark, and where it is defined ([tokens.json](tokens.json)) |
| 04 | [Component library](04-component-library.md) | Each component: purpose, anatomy, variants, states, usage, source |
| 05 | [Layout and responsive design](05-layout-and-responsive.md) | Container, 12-column grid, breakpoints, recurring layouts |
| 06 | [Pages and user journeys](06-pages-and-user-journeys.md) | Every route, its sections, and how visitors move through the site |
| 07 | [Technical architecture](07-technical-architecture.md) | Stack, folder structure, content model, build and deploy |
| 08 | [Development guidelines](08-development-guidelines.md) | How to run, edit content, add a case study, naming and coding conventions |
| 09 | [Accessibility](09-accessibility.md) | What is in place, measured contrast, gaps |
| 10 | [Improvements and technical debt](10-improvements-and-technical-debt.md) | Inconsistencies found, ranked, and what was done about each |
| 11 | [Changelog](11-changelog.md) | Site versions and documentation versions |

## How to read this

Every section separates three kinds of statement:

| Marker | Meaning |
|---|---|
| **Existing** | What the code does today. Default for anything not marked otherwise. |
| **Inconsistency** | Two places in the code disagree, or the code disagrees with its own comments or README. Reported, not resolved. |
| **Proposed** | A suggestion. Nothing marked Proposed has been changed in the code. Each needs Manuel's approval. |

Source links are relative to this folder, e.g. [`src/app/globals.css`](../../src/app/globals.css).

## Keeping this in sync

The docs drift the moment the code changes without them. The rule:

1. **Same commit.** A change that touches any file in the table below updates the matching doc section in the same commit.
2. **Changelog.** Each site version (git tag `vYYYY.MM.DD`) adds a line to [11 — Changelog](11-changelog.md) under "Documentation versions", saying which sections changed.
3. **Re-audit checks.** Before tagging a version, run the checks in [08 — Development guidelines](08-development-guidelines.md#documentation-checks) (a few `grep` commands that catch new hex colours, new font sizes, unused components and new routes).

| When this changes | Update |
|---|---|
| [`src/app/globals.css`](../../src/app/globals.css) | 02, 03, [tokens.json](tokens.json), 09 (contrast) |
| [`src/app/layout.tsx`](../../src/app/layout.tsx), fonts in `src/app/fonts/` (rebuild `fonts/og/` subsets if the font changes) | 02, 03, 07 |
| Any file in [`src/components/`](../../src/components/) | 04, and 10 if it adds a one-off value |
| Any `page.tsx` under [`src/app/`](../../src/app/) | 06, and 05 if the layout changes |
| [`src/content/`](../../src/content/) types or new content files | 07, 08 |
| `package.json`, `next.config.ts`, `functions/` | 07 |
| A fix from section 10 | 10 (mark it done) and the section it affects |

## Moving to Paper

These files are the text source for the Paper workspace. When Paper access is back:

- One Paper page per section, in the same order and with the same names.
- Load [tokens.json](tokens.json) as Paper design tokens; it uses Paper's naming (`--color-*`, `--text-*`, `--spacing-*`, `--radius-*`, `--breakpoint-*`).
- Swatches, type specimens, component examples and annotated layouts come from the tables in 02–05.
- The text here stays the source of truth; Paper shows it visually.

Note: the Paper file "Page Audit - UI" already exists in the workspace with tokens matching this site's palette (navy, mint, aqua, steel blue, plus Private/Todo colours). It was not touched. It looks related to the private page-audit demo, not to this documentation.
