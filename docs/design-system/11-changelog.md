# 11 — Changelog

Two logs: the site's versions (summarised from [`CHANGELOG.md`](../../CHANGELOG.md) and git tags, which stay the source) and the versions of this documentation.

## Site versions

Each version is a git tag; every push to `main` redeploys on Cloudflare Pages.

| Version | Theme | Design-system impact |
|---|---|---|
| *Uncommitted, branch `fix/design-system-audit` (15 Dec 2026)* | Audit fixes, plus the earlier private page-audit demo panel and Next.js 16.5.1 | Type scale (17 sizes); new tokens `--tint`, `--negative*`, window/panel radius and shadow; favicon and share image in the current palette and font; Input-needed tags and Draft labels local only; mobile menu focus; dead code and unused fonts removed. Full list: [10](10-improvements-and-technical-debt.md#status-15-dec-2026-branch-fixdesign-system-audit) |
| `v2026.12.12` | AI agent case and framed covers | Mint mat + Mac browser frame on every card; case pages can show several widgets, before or after screenshots; `ModelEval`, `AgentRoadmap` added; Visual instruments moved from animated to still cover |
| `v2026.12.07` | Browser frames and order | `BrowserFrame` on all web-page case covers; growth cases moved to the end |
| `v2026.11.28` | STAR case studies | Case sections relabelled Situation, Context, Task, Action, Key decision, Result |
| `v2026.11.23` | MAPALAB and growth cases | `AppWindow` for dummy-data screens; personal project galleries |
| 22 Nov 2026 | Poland filter campaign case | Covers for user states and product coverage |
| 18 Nov 2026 | Typeface change | **Overused Grotesk** replaces Newsreader / Inter / JetBrains Mono; About page logos (`LogoMark`) |
| 17 Nov 2026 | Redesign | Current navy / mint / steel-blue palette (inferred: until 15 Dec 2026 the README and favicon still showed the earlier green palette); password gate on Cloudflare Pages; two cases parked |
| 5 Oct 2026 | First version | Warm paper palette, deep-green accent, serif display (visible in the favicon and share image until 15 Dec 2026) |

The colour change is not described in `CHANGELOG.md`; the dating of the palette switch to the 17 Nov redesign is an inference from the leftovers, not a recorded fact.

## Documentation versions

| Date | Version | Change | Sections |
|---|---|---|---|
| 15 Dec 2026 | 1.1 | Updated for the fixes: status table in 10; type scale and tokens in 02, 03, `tokens.json`; components in 04; layout 05; pages 06; architecture 07; guidelines and checks 08; accessibility 09. | 02–11, `tokens.json`, repo README |
| 15 Dec 2026 | 1.0 | First full audit and documentation, written from the code at `19d7584` plus the uncommitted working tree. Markdown only; Paper workspace pending (Paper's weekly tool limit was reached on the day). | All (00–11), `tokens.json` |

### How to add an entry

When a site version is tagged, add a row above with the date, a version number (1.1, 1.2…; 2.0 for a restructure), what changed in the docs and which sections. Use the checks in [08 — Development guidelines](08-development-guidelines.md#documentation-checks) to find what needs updating.
