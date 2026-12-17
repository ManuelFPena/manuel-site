# 10 — Improvements and technical debt

Each item was found in the 15 Dec 2026 audit and proposed, not applied, until Manuel approved. See the status table for what has since been done.

Ranked by what a visitor or a future change would actually hit. Effort: S = under an hour, M = a few hours, L = a day or more.

## Status (15 Dec 2026, branch `fix/design-system-audit`)

Manuel approved the fixes on 15 Dec 2026, with three choices: Input-needed tags local only; drop the unused section numbers; adopt a type scale now. The tables below keep the findings as they were found; this table says what happened to each.

| # | Status | What was done |
|---|---|---|
| 1 | Done | New favicon: "MF" as Overused Grotesk outlines, navy/mint/aqua. `themeColor` = `--bg` values |
| 2 | Done | Share image rebuilt in palette and brand font (static subset TTFs in `src/app/fonts/og/`); headline from `site.tagline` |
| 3 | Done | `postbuild` removes `out/private`; README corrected |
| 4 | Partly | Build now fails if `NEXT_PUBLIC_PUBLIC=1` without `NEXT_PUBLIC_SITE_URL`; README deploy steps mention it. **Cloudflare setting still to check by Manuel** |
| 5 | Done | Mobile menu: focus moves in, page behind is `inert`, Escape returns focus. Tested in Chromium |
| 6 | Done | Input-needed tags and Draft labels shown locally only (`showTodos`); `NEXT_PUBLIC_SHOW_TODOS=1` for a review build |
| 7 | Done | README rewritten |
| 8 | Done | `globals.css` comments corrected |
| 9 | Done | `index` prop removed from `Section` and its callers (no visual change) |
| 10 | Done | Comment added to `ArrowLink`; README no longer mentions an arrow. Name kept |
| 11 | Done | Tones renamed `navy`, `mint`, `aqua`, `steel` |
| 12 | Done | 17-step type scale (`text-2xs` … `text-10xl`); 142 one-off sizes replaced; 0 left |
| 13 | Done | `font-serif` / `font-mono` classes and aliases removed (no visual change) |
| 14 | Done | Widgets use tokens; new `--tint`, `--negative`, `--negative-bg`, `--negative-rule`. Visible change: in dark mode the "Engaged" chip is now aqua |
| 15 | Done | `rounded-window`, `rounded-panel`, `shadow-window` tokens |
| 16 | Partly | `Mat`, `ProjectHeader`, `NumberedRow` and shared `contactLinks` extracted. Ruled-list rows elsewhere left as they are (their paddings differ on purpose or by accident; not decided) |
| 17 | Done | Case and personal-project rows now 3 + 9 |
| 18 | Done | Comment in `BrowserFrame`: white ground is deliberate |
| 19 | Declined | Brand font not inlined in the password page (would add ~190 KB to every locked response). Sync note added in both files |
| 20 | Done | `--sm-muted` `#636672`, `--sm-ink-soft` `#5065a3` (≥ 4.6:1) |
| 21 | Done | `Fluency`, `WorkList`, `SauceMapThumb`, `FieldStudyThumb` and the `interactive` field removed |
| 22 | Done | Four unused font files removed |
| 23 | Done | Sitemap lists all 14 project pages |
| 24 | Done | Note added to `parked-cases.txt` |
| 25 | Done | `Claude outputs/` added to `.gitignore` (files not moved) |
| 26 | Partly | GitHub Action runs `npm run build` on PRs and `main`. No linter added (would need new dev dependencies) |
| 27 | No change | The changelog records the title the case had at the time |
| 28 | Open | The earlier uncommitted work (Next 16.5.1, `DemoCta`) is on the same branch, not yet committed |
| 29 | Done | About copy moved to `src/content/about.ts` |

Also found and fixed on the way: `layout.tsx` declared the font's weight range as 300–900; the file is 200–900.

---

The findings as recorded in the audit:

## Priority 1 — visible or risky

| # | Finding (Existing) | Why it matters | Proposed fix | Effort |
|---|---|---|---|---|
| 1 | **Favicon and browser theme colour use the old warm palette and a serif.** [`icon.svg`](../../src/app/icon.svg): "MF" in Georgia on `#16150f` with a green rule. [`layout.tsx`](../../src/app/layout.tsx) `themeColor` `#f7f6f2` / `#11110e`. | Every logged-in visitor sees the tab icon; mobile browsers tint their bars with the theme colour. Both contradict the navy/mint site. | Redraw the icon in navy/mint with the brand font as outlines; set `themeColor` to `--bg` values (`#ffffff` / `#1c1b31`). | S |
| 2 | **Share image uses the old palette, a serif and an old headline** ([`opengraph-image.tsx`](../../src/app/opengraph-image.tsx): `#f7f6f2`, green `#1f5e4b`, "using data" vs the hero's "with data"). | Today the password gate blocks link-preview bots, so the image is not seen. It will be the first thing people see once the site goes public. | Rebuild in the current palette and brand font (load the woff2 into `ImageResponse`); take the headline from one shared constant. | S |
| 3 | **Private demo files end up in local builds.** Next.js copies all of `public/` into `out/`, so `out/private/page-audit/` exists after `npm run build`. Cloudflare builds from git, where `public/private/` is ignored, so the live site is safe. | `npm run preview` is described as "exactly what visitors would see" but serves the private demo by URL. If `out/` were ever uploaded by hand, it would publish it. | Move the demo outside `public/` (served only by the dev server), or delete `out/private` in the `build` script. Fix the README sentence either way. | S |
| 4 | **Canonical, Open Graph and sitemap URLs default to `https://example.com`** ([`site.ts`](../../src/content/site.ts)). The README's Cloudflare steps do not mention `NEXT_PUBLIC_SITE_URL`. | Harmless while the site is noindex. Wrong the day it goes public. Could not verify the Cloudflare setting from the repo. | Check the Cloudflare variable; add it to the README deploy steps; optionally fail the build when it is missing and `NEXT_PUBLIC_PUBLIC=1`. | S |
| 5 | **Mobile menu does not manage focus** (A1 in [09](09-accessibility.md)). | Keyboard and switch users can tab behind the full-screen menu. | Move focus to the first link on open, keep Tab inside the panel, return focus to "Menu" on close (or mark the rest of the page `inert` while open). | S |
| 6 | **"Input needed" tags are visible on the live site**: the CV link on Experience, and Result items in 4 cases (`satisfaction-guarantee`, `air-filter-1pln`, both growth cases). | Recruiters see yellow placeholder tags. | Content decision for Manuel: fill them, convert to `priv()`, or set `NEXT_PUBLIC_HIDE_TODOS=1` on Cloudflare. | S |

## Priority 2 — documentation that misleads

| # | Finding | Proposed fix | Effort |
|---|---|---|---|
| 7 | [`README.md`](../../README.md) describes an earlier site: deep-green accent `#1f5e4b`; Newsreader + Inter + JetBrains Mono; "italic consumer insight" in the hero; "Technical fluency · Interests" on Home; "4 case studies, each Problem → Context → My role → Approach → Decision → Outcome"; contact "Email, LinkedIn" only; an "Input needed" list where email, LinkedIn and several roles are done. | Rewrite the Design direction and Information architecture sections, pointing to `docs/design-system/` for detail; refresh the launch checklist. | S |
| 8 | Comments in [`globals.css`](../../src/app/globals.css) are out of date: "one accent (deep green)", "Small uppercase mono label" (`.eyebrow` is neither uppercase nor mono), "Display headings in the serif". | Update the three comments. | S |
| 9 | [`Section.tsx`](../../src/components/Section.tsx) says "a numbered label" and takes an `index` prop that Home and About pass, but never renders it. | Decide: render the number before the label (as Principles and case sections do), or remove the prop and the comment. | S |
| 10 | `ArrowLink` has no arrow; the README mentions "arrow nudges". | Rename it (e.g. `EmphasisLink`) or add the arrow. | S |
| 11 | Cover tone names do not match their colours (`green` is navy, `sand` is mint, `clay` is aqua, `ink` is steel blue) ([`ProjectCover.tsx`](../../src/components/ProjectCover.tsx), [`projects.ts`](../../src/content/projects.ts)). No project uses a generated cover today. | Rename the tones to the current palette, or drop generated covers if they are no longer wanted. | S |

## Priority 3 — design system consistency

| # | Finding | Proposed fix | Effort |
|---|---|---|---|
| 12 | **No type scale:** 40 distinct `text-[Xrem]` values, with near-duplicates (0.9 / 0.92 / 0.95 / 0.98 rem; 1.2 / 1.25 / 1.3 rem). | Define about 10 `--text-*` tokens in `@theme` from the roles in [02](02-visual-foundations.md#type-roles), then replace the one-off values page by page. Visual diff each page before and after. | M |
| 13 | `font-serif` and `font-mono` (about 40 uses) both render the brand sans. | Either replace them with `font-sans` (no visual change), or bring back a real mono for indices and tags as a deliberate choice. | S |
| 14 | **Hard-coded hex in widgets** with hand-written `dark:` values: [`UserStateFramework.tsx`](../../src/components/UserStateFramework.tsx) (22), [`ModelEval.tsx`](../../src/components/ModelEval.tsx) (4), [`AgentRoadmap.tsx`](../../src/components/AgentRoadmap.tsx) (2), [`BrowserFrame.tsx`](../../src/components/BrowserFrame.tsx) traffic lights (6, fine). One extra colour `#2c4f5c` appears only in dark variants. | Use tokens where the value is a token (`bg-surface`, `text-accent`, `ring-accent-soft`); add `--negative` / `--negative-bg` tokens for the rose state colours if they are kept. | M |
| 15 | **Radius and shadow are one-offs:** `rounded-[10px]` (windows), `rounded-[14px]` (demo panel), and the window shadow string twice. | Add `--radius-window` and `--shadow-window` to `@theme`. | S |
| 16 | **Duplicated markup** (see [04 › Repeated patterns](04-component-library.md#repeated-patterns-that-are-not-components)): case header ×2, image mat ×3, ruled list row ×7 with different paddings, date-column grid ×5, contact links ×2. | Extract `CaseHeader`, `Mat`, `RuledList`/`RuledRow` and a shared `contactLinks` list. Pick one row padding per density. | M |
| 17 | Case STAR rows use 3 + 8 columns while `Section` uses 3 + 9. | Align to 3 + 9 (text stays at 60ch, so mostly invisible). | S |
| 18 | `BrowserFrame` keeps a white screenshot ground in dark mode. | Deliberate or not? If deliberate, note it in the component comment. | S |
| 19 | Password page uses the system font and its own copy of the palette ([`_middleware.js`](../../functions/_middleware.js)). | Optional: inline the brand font (woff2 as a data URL) so the first screen looks like the site. Palette copy must be kept in sync by hand; note it in [`globals.css`](../../src/app/globals.css). | S |
| 20 | Book of Sauces small text just under AA (A6 in [09](09-accessibility.md)). | Darken `--sm-muted` and `--sm-ink-soft` slightly (to about 4.6:1). | S |

## Priority 4 — dead code and housekeeping

| # | Finding | Proposed fix | Effort |
|---|---|---|---|
| 21 | **Unused components:** `Fluency`, `WorkList`. **Unreachable:** `SauceMapThumb`, `FieldStudyThumb` (~365 lines) and the `interactive` field on `ProjectCard`, since no project sets it. | Delete, or move to an `archive/` folder if they may come back. | S |
| 22 | **Unused font files** in [`src/app/fonts/`](../../src/app/fonts/): Inter, JetBrains Mono, Newsreader, Newsreader Italic (~367 KB). Not shipped (nothing imports them), but they suggest the old design is still in use. | Delete. | S |
| 23 | [`sitemap.ts`](../../src/app/sitemap.ts) lists case studies but not the 3 personal projects. | Map over `projects` instead of `caseStudies`. | S |
| 24 | [`parked-cases.txt`](../../parked-cases.txt) blocks use indexes 03 and 04, which live cases now use. | Note it in the file header. | S |
| 25 | `Claude outputs/` sits untracked in the repo root, not ignored. | Move it out of the repo or add it to `.gitignore`, so it is not committed by accident. | S |
| 26 | No lint script, no tests, no CI check. The build (with TypeScript) is the only gate. | Add `next lint` (or ESLint flat config) and a GitHub Action that runs `npm run build` on pull requests. | M |
| 27 | Case 02 is titled "An AI agent that reads the fine print" in [`work.ts`](../../src/content/work.ts); [`CHANGELOG.md`](../../CHANGELOG.md) calls it "An AI agent that checks". | Content only: align the changelog wording, if it matters. | S |
| 28 | Uncommitted work in the tree (Next 16.5.1, `DemoCta`, `.gitignore`), see [07](07-technical-architecture.md#working-tree-at-audit-time). | Commit or discard; then re-run the doc checks. | S |
| 29 | About page copy lives in the page file, unlike every other page. | Move `bring` and `employers` to `src/content/about.ts`. | S |

## Documentation gaps (this audit)

What these docs could not establish from the code:

- Who the site is for is inferred, not written down anywhere (see [00](00-project-overview.md)).
- Whether `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_HIDE_TODOS` are set on Cloudflare.
- Browser checks: real rendering at each breakpoint, screen readers, Lighthouse. Code reading only.
- Why some choices were made (e.g. square card mats against rounded windows): no notes exist, so the docs describe without explaining.
