# Changelog

Versions of manuel-site, newest first. Each version is a git tag; every push to `main` redeploys the live site on Cloudflare Pages.

## v2026.12.19 · Sargazo RD and a Geospatial filter

- New personal project: **Sargazo RD** (`/work/sargasso-rd/`). A coast map of the Dominican Republic with NOAA regional sargassum risk and Sentinel-2 satellite reads per beach. Framed cover and three screens (whole coast, Playa Macao risk, Playa Macao satellite).
- Work page: new **Geospatial** filter next to All / Work / Personal. Tagged: Sargazo RD and the service-centre locator.
- Sargazo RD page embeds the working map (loads on click, 8.5 MB standalone build at `/demos/sargazo-rd/`), with a full-screen link.

## v2026.12.12 · AI agent case and framed covers

- New work case 02, right after Home.ID: **An AI agent that checks** (`/work/product-page-checker/`), from the hf-lab project. A self-initiated pilot: a tool-using agent on a Hugging Face model (Qwen2.5-7B, MLX) checks public Home.ID product-page documents.
  - Sections rewritten agent-first: agent loop, 5 tools, guardrails, traces, evals.
  - n8n-style workflow view of what the agent does.
  - Model eval table: models tested, scores, what was kept, why these models, next to explore.
  - Roadmap: done, running now, next.
  - Specific document defects kept as private copy (local only).
- Covers: the mint + Mac browser frame pattern now applies to every card, including the three personal projects and the agent case. Sharper Book of Sauces thumbnail. Visual instruments uses a still framed cover instead of the animated one.
- Case pages can show more than one table widget, before or after the screenshots.

Commits: `a79e2d9` … `e3a596c`

## v2026.12.07 · Browser frames and order

- Mac browser frame on all web-page case-study covers.
- Growth intelligence cases moved to the end of the work cases.
- Product coverage cover from the Home.ID My products page.
- Registered at checkout: live in 2026.

## v2026.11.28 · STAR case studies

- Case studies rewritten as STAR (Situation, Context, Task, Action, Key decision, Result), wins first.
- Home.ID case: fuller story, product data service as the key decision.

## v2026.11.23 · MAPALAB and growth cases

- MAPALAB added as a personal project, with dummy-data screens in app windows.
- Growth intelligence cases (revenue drivers, trading matrix) with dummy data.

## Earlier

- Nov 22: Poland filter campaign case; covers for user states and PIM coverage.
- Nov 18: Overused Grotesk typeface; About page logos; checkout registration on 19 webshops.
- Nov 17: Redesign, password gate on Cloudflare Pages.
- Oct 5: First version of the site.
