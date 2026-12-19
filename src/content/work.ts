import { priv, todo, type CaseStudy } from "./types";
// Also available: priv("text") for copy shown locally only, and `figures` with `private: true`.

/**
 * Case studies, written as STAR.
 * Sections: Situation (problem) → Context → Task (myRole) → Action (approach) → Key decision → Result (outcome).
 *
 * Rules for this file:
 * - No confidential numbers, internal architecture, stakeholder names or internal URLs.
 * - Sections marked `draft: true` are first drafts for Manuel to confirm or rewrite.
 * - `todo(...)` marks information only Manuel can provide.
 * - Lead with the win. Active voice, "I" for what Manuel owned, numbers where cleared.
 * - Keep it short: one or two sentences, or three bullets, per section.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "home-id",
    index: "01",
    title: "Home.ID: everything after the purchase",
    summary: "The post-purchase home for Philips home appliances, live in 57 countries, and the product data service behind it: one source for product information, manuals, FAQs and compliance documents that every channel draws on.",
    tags: ["Product ownership", "Post-purchase", "Product data API", "Compliance"],
    role: "Product Owner, Digital Experience (Home.ID), Versuni",
    period: "2025 – present",
    problem: {
      body: "After checkout, the relationship with the owner went dark. Manuals sat in PDFs, warranty proof on paper receipts, and support meant a phone call. Answers differed by country, and we often didn’t know who owned what, so every care contact started from zero.",
    },
    context: {
      body: [
        "Home.ID is the post-purchase site and account for Philips home appliances, run by Versuni under the Philips brand licence. A QR code on every box opens the product’s own page.",
        "57 countries and scaling, each with its own language, legal, content and service-partner needs.",
        "Regulators require current user documentation for every product on the market. Outdated or missing documents risk fines.",
      ],
    },
    myRole: {
      body: "Own the platform end to end: strategy, roadmap and backlog. Turn behavioural data into product decisions, then measure the result. Deliver with Engineering, UX, Consumer Care, Legal and local markets.",
    },
    approach: {
      body: [
        "For owners: one account for every appliance, shared with the HomeID app. Register in two minutes to confirm the warranty, then get manuals, troubleshooting, FAQs, warranty coverage, repair centres and spare parts on one page per model.",
        "For the business: verified owner data and marketing opt-in, fewer care contacts through self-service, spare-part revenue, and local campaigns that markets run themselves.",
        "Under the hood: a service (API) that brings product information, FAQs, manuals, PDFs and compliance documents together, indexed per product and kept up to date.",
      ],
    },
    decision: {
      body: [
        "Build Home.ID as a data service, not just a website. One API consolidates everything about a product and indexes it to that product: information, FAQs, manuals, PDFs and compliance documents.",
        "Compliance: every product\u2019s documentation stays current, which protects the business from regulatory fines.",
        "Propagation: one trusted source feeds every channel: the website, the HomeID app, care chatbots and future platforms. Update once, correct everywhere.",
      ],
    },
    outcome: {
      body: [
        "Registrations +36% after adding registration to checkout on Philips webshops in 19 countries; 8 in 10 buyers opt in.",
        "4× more products ready to register and support within two weeks of connecting the central product catalogue.",
        "Search fixed for the ~10% of product searchers who type the full code from the label; a repair-centre map replaced a PDF list; money-back guarantee campaigns live in Poland and the Nordics.",
      ],
    },
    figures: [
      { value: "57", label: "countries, and scaling" },
      { value: "+36%", label: "product registrations from checkout" },
      { value: "4×", label: "more products ready to register" },
    ],
  },
  {
    slug: "product-page-checker",
    index: "02",
    title: "An AI agent that reads the fine print",
    summary: "A self-initiated pilot: I built a tool-using AI agent on a Hugging Face model that opens product documents, gathers evidence and decides: flag, clear or hand to a person. Every step is traced and every version scored, taking precision from 38% to 100%.",
    tags: ["AI agents", "Tool use", "Evals", "Hugging Face"],
    role: "Self-initiated pilot: product owner, analyst and builder",
    period: "2026 · Pilot",
    problem: {
      body: "Every product page must link the right manual and declaration of conformity, in the local language. Checking that by hand across 57 countries doesn’t scale, and a wrong document is a compliance risk.",
    },
    context: {
      body: [
        "Built on my own time, on public Home.ID pages only. Open-source models from Hugging Face run locally on a Mac mini, so no data leaves the machine.",
        "First market: the Dutch site. 21 product pages, air purifiers and an espresso machine, and every PDF they link.",
        "Simple rules flagged suspect documents from file names alone, but 13 of 21 flags were false alarms. Someone had to open each PDF.",
      ],
    },
    myRole: {
      body: [
        "Build an AI agent that does that work: open the flagged PDF, use tools to collect evidence, and decide yes, no or escalate.",
        "Make it safe to use: clear limits on what it can do, a person in the loop, and a trace a content team can follow.",
        "Prove it with evals: a hand-checked gold set, stored as a Hugging Face dataset, scores every version before anything is trusted.",
      ],
    },
    approach: {
      body: [
        "Agent loop: Qwen2.5-7B-Instruct from Hugging Face, run with MLX, chooses which tool to call next, up to 6 steps per lead.",
        "Five tools in plain Python: open the document, list the models it covers, find the languages, tell an EU from a UK declaration, read a page.",
        "Guardrails: the agent can only answer yes, no or escalate. Escalate always goes to a person, and nothing on the site changes without approval.",
        "Observability: every tool call, result and answer is logged, so each verdict can be replayed and explained. The workflow is drawn above.",
        "Evals: three agent versions, each scored against the gold set, with every error traced back to a cause.",
      ],
    },
    decision: {
      body: [
        "Split evidence from judgment. Version 1 found the right facts but flipped the verdict, so from version 2 the agent answers the question and code turns that into the verdict.",
        "Let code decide what code can check. The agent reached 54% precision at best; the same tools with plain rules reached 100%. The agent now handles the documents rules can’t settle, always with a person behind it.",
        "Stop tuning on 21 examples. A fourth version would only flatter itself; the next test runs on fresh pages.",
      ],
    },
    outcome: {
      body: [
        "Precision on flagged documents from 38% to 100%, with no real issue missed.",
        "Found real document errors on live pages, such as a declaration for the wrong market and a manual without Dutch.",
        priv("Specifics: the \u201cEU\u201d declaration on four air purifier pages was a UK (UKCA) file; one manual was the non-EU version with no Dutch."),
        "A clear map of where a small agent fails: negative questions, rules with several conditions, and picking the right tool. That decides where agents go next.",
        "Next: product images with a vision model, more countries, and a review screen that shows the trace behind each flag.",
      ],
    },
    figures: [
      { value: "38% → 100%", label: "precision on flagged documents" },
      { value: "5", label: "tools the agent can call" },
      { value: "0", label: "real issues missed" },
    ],
  },
  {
    slug: "product-coverage-pim",
    index: "03",
    title: "Every product, ready to register",
    summary: "4× more products ready to register and support in two weeks, by making the company’s product information system the single source for Home.ID.",
    tags: ["Product data", "Compliance", "Platform"],
    role: "Product Owner, Digital Experience (Home.ID), Versuni",
    period: "2025 – 2026",
    problem: {
      body: "Owners can only register a product or find its manual if Home.ID knows the product. Product data and documents were scattered and duplicated, so many products were missing. That was a legal risk and a consumer-care cost.",
    },
    context: {
      body: [
        "Care and Legal require user documentation for every product sold or supported in the last 15 years.",
        "Home.ID and the HomeID app depend on the same product catalogue, across Europe, APAC, Latin America and the Middle East.",
      ],
    },
    myRole: {
      body: [
        "Design a measurement framework that shows how complete product coverage really is.",
        "Build gap analytics to detect which products are missing data or documents.",
        "Report progress as gaps close, so every sprint has a clear target.",
      ],
    },
    approach: {
      body: [
        "Extended the existing portal first, to meet the legal obligation quickly.",
        "Made the product information system (PIM) the single source of truth, with a scheduled data fetch.",
        "Measured coverage as breadth (products and locales) plus depth (documents per product), before and after release.",
      ],
    },
    decision: {
      body: "Park the quick fix and invest in the PIM connection. The portal extension already tripled coverage, but it kept product data duplicated and manual. One governed source scales to every region automatically.",
    },
    outcome: {
      body: [
        "4× more products available for registration and support within two weeks of release.",
        "Coverage grew in every region, while documents per product held steady.",
        "Foundation in place to comply across the full product range, online and offline.",
        priv("Finished products covered: 1,319 to 5,275 in two weeks (09 to 23 Feb 2026). Latin America +357%, APAC +261%, Europe +211%. Depth 3.5 to 3.2 documents per product"),
      ],
    },
    figures: [{ value: "4×", label: "more products available for registration and support, within two weeks of release" }],
  },
  {
    slug: "satisfaction-guarantee",
    index: "04",
    title: "A 60-day money-back guarantee, built on registration",
    summary: "The Philips satisfaction guarantee, run through Home.ID: register, check eligibility and claim in one flow. Live in Poland and the Nordics, 97 eligible models.",
    tags: ["Campaigns", "Post-purchase", "Market personalization"],
    role: "Product Owner, Digital Experience (Home.ID), Versuni",
    period: "2026",
    problem: {
      body: "A money-back guarantee only works if claiming is simple and eligibility can be trusted. Handled by email and paper receipts, it was slow for consumers and hard to verify for the business.",
    },
    context: {
      body: [
        "Philips satisfaction guarantee: try an eligible product at home for up to 60 days, return it for a refund if not satisfied.",
        "Live in Poland and the Nordics since September 2026, with 97 eligible models across coffee, garment care, kitchen, air, floor and pet care (Sweden).",
        "Part of market personalization on Home.ID: one platform, offers that differ per market, like extended warranties in Asia.",
      ],
    },
    myRole: {
      draft: true,
      body: "Launch the guarantee in each market on Home.ID. I deployed the campaign landing page, the eligibility rule at product registration, and the claim form.",
    },
    approach: {
      body: [
        "One landing page per market, three steps: log in or create a Home.ID account, register the product, fill in the form.",
        "Eligibility set at registration: when a registered model is on the campaign list, the product is marked eligible and the claim form opens from it.",
        "One form for contact details, store, proof of purchase and marketing consent.",
      ],
    },
    decision: {
      draft: true,
      body: "Make product registration the way into the guarantee, instead of a standalone claim form. Eligibility is checked automatically, the business gets a verified owner and purchase date, and every claim also grows registrations and marketing opt-in.",
    },
    outcome: {
      body: [
        "Live in Poland and the Nordics since September 2026, on the same platform as every other market.",
        "Every claim starts with a registration, so each one adds a verified owner and purchase date.",
        todo("What the campaign drove: claims, registrations or opt-ins. Relative numbers only"),
      ],
    },
    figures: [
      { value: "60", label: "days to try the product at home" },
      { value: "97", label: "eligible models (Sweden)" },
    ],
  },
  {
    slug: "air-filter-1pln",
    index: "05",
    title: "Register the purifier, unlock the filter",
    summary: "A purchase incentive on Home.ID in Poland: buy a Philips air purifier or humidifier, register it, and unlock a nearly free replacement filter. 65 eligible models.",
    tags: ["Campaigns", "Post-purchase", "Market personalization"],
    role: "Product Owner, Digital Experience (Home.ID), Versuni",
    period: "2025",
    problem: {
      body: "Air purifiers and humidifiers only work well with a fresh filter, and many owners never come back to buy one. Once the product leaves the store, the brand also loses the link to its owner.",
    },
    context: {
      body: [
        "Poland, 2025 edition: buy an eligible Philips air purifier or humidifier and claim a voucher for a nearly free replacement filter.",
        "65 eligible air models, mostly purifiers and humidifiers.",
        "Runs on the same Home.ID campaign set-up as the money-back guarantee: one platform, offers that differ per market.",
      ],
    },
    myRole: {
      draft: true,
      body: "Launch the offer in Poland on Home.ID. I deployed the campaign landing page, the eligibility rule at product registration, and the claim form.",
    },
    approach: {
      body: [
        "One landing page, five steps: buy, log in or create a Home.ID account, register the product, fill in the form, get the result by email.",
        "Eligibility set at registration: model and purchase date checked against the campaign list and the purchase window.",
        "Every claim verified within 21 days. A valid claim gets the filter voucher by email.",
      ],
    },
    decision: {
      draft: true,
      body: "Reuse the money-back guarantee pattern instead of building a separate promotion flow. Registration stays the way in, so the business gets a verified owner and purchase date, and the reward brings the owner back for the first filter change.",
    },
    outcome: {
      body: [
        "A second campaign launched on the same pattern, with no new flow to build.",
        "Every claim adds a verified owner and brings them back for the first filter change.",
        todo("What the campaign drove: claims, registrations, opt-ins or filter sales. Relative numbers only"),
      ],
    },
    figures: [
      { value: "65", label: "eligible air purifier and humidifier models" },
      { value: "21", label: "days to verify a claim" },
    ],
  },
  {
    slug: "checkout-auto-registration",
    index: "06",
    title: "Registered at checkout",
    summary: "One tick at checkout registers the product for warranty on Home.ID. Live on Philips webshops in 19 countries: registrations +36%, 8 in 10 buyers opt in.",
    tags: ["Registration", "E-commerce", "Post-purchase"],
    role: "Product Owner, Digital Experience (Home.ID), Versuni",
    period: "2026",
    problem: {
      body: "Registration is how we know who owns which product, and it unlocks warranty and support. But asking people to register later, in a separate step, lost most of them.",
    },
    context: {
      body: [
        "Philips home-appliance webshops in 19 countries: 17 in Europe, plus Singapore and the United States.",
        "Registering on Home.ID confirms the warranty and gives the owner manuals, tips and support for their product.",
      ],
    },
    myRole: {
      draft: true,
      body: "Grow registrations by catching buyers at the moment of purchase. I defined the flow and the hand-off from checkout to Home.ID, and delivered it with the e-commerce and engineering teams.",
    },
    approach: {
      body: [
        "Asked at the moment of purchase: one checkbox at checkout to register the product for warranty.",
        "A ticked box sends the purchased product to Home.ID, which registers it to the buyer.",
        "The buyer finds the product in Home.ID with the warranty already confirmed. No form, no model number to look up.",
      ],
    },
    decision: {
      draft: true,
      body: "An opt-in checkbox, not silent registration of every order. Explicit consent keeps it compliant and trusted, and 8 in 10 buyers still choose it.",
    },
    outcome: {
      body: [
        "Product registrations +36%.",
        "8 in 10 buyers tick the box at checkout.",
        "Live on webshops in 19 countries, from Europe to Singapore and the US.",
      ],
    },
    figures: [
      { value: "+36%", label: "product registrations" },
      { value: "8 in 10", label: "buyers tick the box at checkout" },
      { value: "19", label: "webshops, Europe to Singapore and the US" },
    ],
  },
  {
    slug: "search-product-discovery",
    index: "07",
    title: "Search that reads the label",
    summary: "I found that ~10% of product searchers type the full code from the label, which search couldn’t read. Fixed it at the root instead of with helper text.",
    tags: ["Search", "Behavioural analysis", "Product discovery"],
    role: "Product Owner, Digital Experience (Home.ID), Versuni",
    period: "2026",
    problem: {
      body: "The support homepage is driven by search, but only about one in four searches ended in a click. Many people type the full product code from the label, like NA352/00, while search only understood the short form, NA352.",
    },
    context: {
      body: [
        "Home.ID support homepage, where people look up their appliance by name or product code and get a list of matching products.",
        "Example: typing “BAR” returns 20 products. The Baristina espresso machine (BAR300) comes fourth, behind steam irons whose names mention “6 bar”.",
        "Behavioural analysis of five months of search data, January to May 2026.",
        priv("217K searches started, 167K result views, 53K result clicks; 3,223 of 30,819 product searchers (~10%) typed a code with “/”"),
      ],
    },
    myRole: {
      draft: true,
      body: "Find out why search wasn’t converting, and fix it. I ran the behavioural analysis, wrote the requirements, set the KPIs, and took the change to back-end and front-end engineering.",
    },
    approach: {
      body: [
        "Measured search as a chain: search started, results shown, result clicked.",
        "Looked at what people actually type, not what the system expects.",
        "Checked tracking gaps before trusting the numbers: fewer result views than searches can mean missing events, not missing results.",
      ],
    },
    decision: {
      body: "Don’t patch it with helper text. The quick fix was to tell people to type only the characters before the “/”, but that guidance would be outdated the day full codes work. We changed search to accept every format printed on the label, so users don’t have to adapt to the back end.",
    },
    outcome: {
      body: [
        "Click rate after search has already reached its goal.",
        "Search change planned for Q2 2026, with targets set for Q3.",
        priv("Q3 targets: results shown per search 77% to 85%; click rate after results 32% to 35%"),
      ],
    },
    figures: [{ value: "~10%", label: "of product searchers type the full code with “/”" }],
  },
  {
    slug: "service-center-locator",
    index: "08",
    title: "Find a repair centre near you",
    summary: "A self-service repair map on Home.ID that replaced a PDF list: 353 repair centres across Italy, Turkey, Argentina, Hungary and the Czech Republic. Fewer calls to consumer care, more appliances repaired.",
    tags: ["Consumer care", "Self-service", "Repair"],
    role: "Product Manager, Versuni",
    period: "2026",
    problem: {
      body: "When an appliance breaks, the first question is: who near me can fix it? The answer was a flat PDF list. Hard to search, so people called consumer care, or gave up and replaced the appliance.",
    },
    context: {
      body: [
        "Part of Home.ID, the post-purchase site for Philips home appliances.",
        "Launched in Italy with 108 authorised repair centres on one map. Now live in five countries with 353 centres: Turkey 157, Italy 108, Argentina 71, Hungary 9, Czech Republic 8.",
        "Every “where can I get this repaired” call is a cost, and a repair the network might not get.",
      ],
    },
    myRole: {
      body: [
        "Turn the PDF into a self-service answer, from problem to rollout.",
        "Structured the repair-centre data: geocoded every address to latitude and longitude.",
        "Designed the whole capability together with front-end. The one thing I didn’t do was write the code.",
      ],
    },
    approach: {
      body: [
        "Replaced the PDF with a map that starts from where the consumer is, with “Find my location”.",
        "One search box for name, address or phone.",
        "Every result ends in an action: call the centre, or get directions.",
      ],
    },
    decision: {
      draft: true,
      body: "Send people straight to the repairer instead of building a booking flow first. It shipped faster, kept centres in control of their own calendars, and cut a step between the consumer and the fix.",
    },
    outcome: {
      draft: true,
      body: [
        "Engagement up: traffic, interactions and time on page grew, lifting the engagement rate.",
        "Cost: a self-service answer to a question that used to need a call.",
        "Repair: a visible network sends more work to authorised centres, which makes repairing an easier choice than replacing.",
      ],
    },
    figures: [
      { value: "353", label: "repair centres on the map" },
      { value: "5", label: "countries live: Turkey, Italy, Argentina, Hungary, Czech Republic" },
    ],
  },
  {
    slug: "app-user-states",
    index: "09",
    title: "Who actually uses the app",
    summary: "A six-state framework for the HomeID app that showed connected-appliance owners are 4× more likely to be loyal. Loyal users +21% year on year.",
    tags: ["App analytics", "Retention", "Segmentation"],
    role: "Sr. Insights Squad Manager D2C, Versuni",
    period: "2024 – 2025",
    problem: {
      body: "The HomeID app base kept growing, but most users had not opened it in the last 30 days. One “users” number hid who was leaving, who was new and who was loyal, so every campaign went to everyone.",
    },
    context: {
      body: [
        "HomeID app for Philips kitchen appliances, with in-app shop launches in France and Germany in 2024.",
        "Built on first-party data from users who opted in to analytics.",
        priv("Base of 3.4M analytics opt-in users (Sep 2024), 85% with no session in the last 30 days"),
      ],
    },
    myRole: {
      body: [
        "Show who really uses the app, and give each group a clear action.",
        "The analysis was mine end to end: data, measurement design, segmentation and the final readout.",
        "I built the user-state framework and reported the monthly shifts to product, CRM and market teams.",
      ],
    },
    approach: {
      body: [
        "Six states by recency and frequency of use: churned, unengaged, new, re-engaged, engaged and loyal.",
        "Each state gets an objective, a set of actions and its own success metrics.",
        "Tracked how users move between states every month, by market and by product owned.",
      ],
    },
    decision: {
      body: [
        "Use the framework as the baseline for how the app’s user engine moves, state by state.",
        "Work on every success metric, and always read them year on year and quarter on quarter.",
        "Make it the standard view of the app in the Digital business’s quarterly business reviews (QBRs).",
      ],
    },
    outcome: {
      body: [
        "Year on year (Nov 2025 vs Nov 2024): loyal users +21%, engaged +11%, activated +14%.",
        "Connected-appliance owners 4× more likely to be loyal.",
        "A shared language for the app base: product, CRM and markets plan against the same six states.",
        priv("Loyal share: 6% of all users vs 25% of connected-airfryer owners; churned 71% vs 44%"),
      ],
    },
    figures: [
      { value: "+21%", label: "loyal users, year on year" },
      { value: "4×", label: "more likely to be loyal: connected-appliance owners" },
      { value: "6", label: "user states, from churned to loyal" },
    ],
  },
  {
    slug: "growth-intelligence-revenue-drivers",
    index: "10",
    title: "Growth intelligence: why revenue moved",
    summary: "A price, volume and mix model that explains 100% of each month’s D2C revenue change, by business unit, with the story written out.",
    tags: ["Growth intelligence", "Price-volume-mix", "Revenue analytics"],
    role: "Product Owner, Versuni",
    period: "2026",
    problem: {
      body: "Revenue reports showed how much revenue moved, not why. A weak month can mean fewer orders, deeper discounts or a cheaper mix of products, and each needs a different response. Without the why, reviews debated numbers instead of acting.",
    },
    context: {
      body: [
        "Philips direct-to-consumer webshops across Europe and the US, five business units from coffee to garment care.",
        "Order-level sales data joined to the product master, month by month and week by week.",
        "Part of a growth intelligence notebook I built in Databricks, together with the trading performance matrix.",
      ],
    },
    myRole: {
      body: [
        "Give the trading review one trusted answer to “why did revenue move?”",
        "Built it end to end on my own: data pipelines from the order and product master tables, the model, the charts and the narrative rules, in Python and SQL on Databricks.",
      ],
    },
    approach: {
      body: [
        "Split every month’s revenue change into volume (units sold), price (revenue per unit) and mix (which categories sold), category by category.",
        "Reconciled the three drivers to the actual change, so the numbers hold up in a review.",
        "Wrote a plain-language reading for each driver and combination, so the review starts from the story, not the spreadsheet.",
      ],
    },
    decision: {
      body: "Name one main driver per month instead of showing three numbers. When no driver is at least 25% bigger than the next, call the month balanced and drill down to category or product before drawing conclusions.",
    },
    outcome: {
      body: [
        "100% of each month’s revenue change explained by three drivers.",
        "In a peak sales month it showed the full picture: growth came from volume, discounts took part of it back through price, and a shift to premium products added it back through mix.",
        todo("Who used it and what changed: e.g. monthly trading review, promotion follow-up. Relative indicators only"),
      ],
    },
    figures: [
      { value: "100%", label: "of each month’s revenue change explained" },
      { value: "3", label: "drivers: volume, price and mix" },
    ],
  },
  {
    slug: "growth-intelligence-trading-matrix",
    index: "11",
    title: "Growth intelligence: where to look next",
    summary: "A bubble matrix that points the trading review at the biggest risk, not the biggest swing: growth against revenue share, from country down to product.",
    tags: ["Growth intelligence", "Category growth", "Data visualization"],
    role: "Product Owner, Versuni",
    period: "2026",
    problem: {
      body: "Monthly trading tables listed every country, category and product with a growth rate. Big and small lines looked the same, so attention went to the biggest swing, not the biggest risk.",
    },
    context: {
      body: [
        "Same D2C sales data as the revenue driver model, across countries, business units, categories and products.",
        "Built for the monthly trading review: which markets and products need attention first.",
      ],
    },
    myRole: {
      body: "Help the team decide where to act first. Built it end to end on my own, from the data pipelines to the matrix and the reading guide for the business.",
    },
    approach: {
      body: [
        "Plotted growth against share of revenue, with bubble size for revenue and colour for direction.",
        "Four quadrants, each with its own question: Defend (large, growing), Recover (large, declining), Emerging (small, growing), Review (small, declining).",
        "The same matrix at four levels, from country to business unit, category and product, to move from where to why.",
      ],
    },
    decision: {
      body: "Compare complete months only. A month in progress always looks like a decline and sends the team after problems that aren’t there, so the matrix waits for the month to close.",
    },
    outcome: {
      body: [
        "One view that ranks every line by size and direction, from country down to product.",
        todo("Who uses it and what it changed: e.g. which quadrant or market got action first. Relative indicators only"),
      ],
    },
    figures: [
      { value: "4", label: "quadrants, each with its own action" },
      { value: "4", label: "levels, from country down to product" },
    ],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);
