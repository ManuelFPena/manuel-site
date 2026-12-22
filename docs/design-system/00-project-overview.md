# 00 — Project overview

## What it is

The personal portfolio site of Manuel Fernández, Product Owner (Digital Experience, Home.ID) at Versuni, Amsterdam.
It shows his work as case studies, his career, how he works, and a few personal projects.

- **Repository:** `github.com/ManuelFPena/manuel-site` (package name `manuel-fernandez-site`, [`package.json`](../../package.json))
- **Hosting:** Cloudflare Pages, redeployed on every push to `main` ([`CHANGELOG.md`](../../CHANGELOG.md), [`README.md`](../../README.md))
- **Access:** Home, About, Experience and Thinking are public. The work pages (`/work/` and each project, plus `/projects/` and `/demos/` files) need a password ([`functions/_middleware.js`](../../functions/_middleware.js)); the password is on Manuel's CV. The Home grid shows only card fields, so details stay behind the gate.
- **Search engines:** blocked by default ("stealth mode"): `noindex` meta, `robots.txt` disallows everything, and the gate adds `X-Robots-Tag: noindex, nofollow` ([`src/content/site.ts`](../../src/content/site.ts) `private`, [`src/app/robots.ts`](../../src/app/robots.ts)).

## Who it is for

Not written down as a list in the code. What the code and copy show:

- **Recruiters and hiring managers** who got the password from the CV. The site title, the Experience page ("Same title and profile as the CV") and the contact footer ("Working on a hard product problem? Let's talk.") are aimed at them.
- **Manuel himself**, while drafting: local-only "Private" copy and "Input needed" markers are part of the design ([`src/components/Text.tsx`](../../src/components/Text.tsx)).

## What it contains (at audit time)

| Content | Count | Source |
|---|---|---|
| Top-level pages | 5 (Home, Work, About, Experience, Thinking) + 404 | [`src/app/`](../../src/app/) |
| Work case studies | 11 | [`src/content/work.ts`](../../src/content/work.ts) |
| Personal projects | 3 (Visual instruments, The Book of Sauces, MAPALAB) | [`src/content/projects.ts`](../../src/content/projects.ts) |
| Project pages in total | 14, all at `/work/<slug>/` | [`src/app/work/[slug]/page.tsx`](../../src/app/work/[slug]/page.tsx) |
| Career chapters | 3 (Product ownership; Data products & analytics; Foundations), 6 roles, 2 degrees | [`src/content/experience.ts`](../../src/content/experience.ts) |
| Thinking notes | 0 published, 5 working titles | [`src/content/thinking.ts`](../../src/content/thinking.ts) |
| Interactive pieces | The Book of Sauces map (on its project page) | [`src/components/sauces/SauceMap.tsx`](../../src/components/sauces/SauceMap.tsx) |

## Technology in one line

Next.js 16 (App Router) with React 19, TypeScript and Tailwind CSS 4. Exported as a fully static site (`output: "export"`), served from Cloudflare Pages with one Pages Function for the password gate. No database, no CMS, no client-side analytics, no third-party scripts. Details in [07 — Technical architecture](07-technical-architecture.md).

## Content rules built into the site

From [`README.md`](../../README.md) and [`src/content/types.ts`](../../src/content/types.ts):

- **Confidentiality.** No confidential figures, internal architecture, stakeholder names, internal URLs, incidents or proprietary data. Outcomes use public-safe or relative indicators only. Screens never link to a URL with a personal or registration ID ([`src/content/screens.ts`](../../src/content/screens.ts)).
- **Three disclosure levels for copy:** public (plain string), private (`priv()`: shown locally, stripped from builds), missing (`todo()`: yellow "Input needed" tag). See [04 — Component library › Text](04-component-library.md#text-todotag-privatemark).
- **Dummy data is labelled** in captions and alt text (MAPALAB and growth-intelligence screens).

## Inconsistencies found in this section

- Found in the audit and fixed the same day: [`README.md`](../../README.md) described an earlier version of the site (4 case studies, a deep-green accent, three typefaces). It now matches the code. Details in [10](10-improvements-and-technical-debt.md).
