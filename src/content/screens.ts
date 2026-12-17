import type { StaticImageData } from "next/image";
import guaranteeHero from "../../public/projects/screens/guarantee-hero.jpg";
import guaranteeSteps from "../../public/projects/screens/guarantee-steps.jpg";
import guaranteeModels from "../../public/projects/screens/guarantee-models.jpg";
import serviceMap from "../../public/projects/screens/service-centers-map.jpg";
import productPage from "../../public/projects/screens/home-id-product-page.jpg";
import supportSearch from "../../public/projects/screens/support-search.jpg";
import homeIdLanding from "../../public/projects/home-id-landing.jpg";
import airFilterHero from "../../public/projects/screens/air-filter-hero.jpg";
import airFilterSteps from "../../public/projects/screens/air-filter-steps.jpg";
import airFilterModels from "../../public/projects/screens/air-filter-models.jpg";
import gChart from "../../public/projects/screens/growth-a-chart.jpg";
import gTable from "../../public/projects/screens/growth-a-table.jpg";
import gRules from "../../public/projects/screens/growth-a-rules.jpg";
import gMatrix from "../../public/projects/screens/growth-b-matrix.jpg";
import gDrill from "../../public/projects/screens/growth-b-drill.jpg";
import checkerFlow from "../../public/projects/screens/product-page-checker-flow.jpg";
import checkoutRegister from "../../public/projects/screens/checkout-register.jpg";

/**
 * Screenshots and live links for case studies, by slug.
 * Only public pages. Never link to a URL that carries a personal or registration ID.
 */
export type Screen = { src: StaticImageData; alt: string; caption: string; url: string };
export type CaseMedia = {
  screens?: Screen[];
  links?: { href: string; label: string }[];
  /** A table or diagram built in HTML, shown in an app window before any screenshots. */
  widget?: CaseWidgetSpec | CaseWidgetSpec[];
};
export type CaseWidgetSpec = {
  kind: "user-states" | "model-eval" | "agent-roadmap" | "page-audit-demo";
  title: string;
  caption: string;
  /** Show after the screenshots instead of before. */
  after?: boolean;
  /** Local only: shown in `npm run dev`, removed from builds. Its files live in public/private/ (gitignored). */
  private?: boolean;
};

export const caseMedia: Record<string, CaseMedia> = {
  "product-page-checker": {
    screens: [
      {
        src: checkerFlow,
        alt: "The checker as an n8n-style workflow: fetch pages, download PDFs, file-name rules, then an AI agent with a Hugging Face model, a trace log and four tools, a verdict switch to flag, clear or human review, and a score against the gold set",
        caption: "What the pilot does, drawn as an n8n-style workflow. The agent uses a Hugging Face model and four small tools; unclear cases go to a person.",
        url: "hf-lab/workflow/product-page-checker",
      },
    ],
    widget: [
      {
        kind: "page-audit-demo",
        title: "hf-lab \u00b7 Page audit demo",
        caption: "Call to action that opens the page audit demo. Specific defects, so local only for now.",
        after: true,
        private: true,
      },
      {
        kind: "model-eval",
        title: "hf-lab \u00b7 Model eval",
        caption: "Every model was scored on the same job before it was kept. All open models from Hugging Face, run locally.",
        after: true,
      },
      {
        kind: "agent-roadmap",
        title: "hf-lab \u00b7 Roadmap",
        caption: "The road so far: one module at a time, each closed with a score. Then what comes next.",
        after: true,
      },
    ],
  },
  "checkout-auto-registration": {
    screens: [
      {
        src: checkoutRegister,
        alt: "Philips webshop checkout in Dutch, delivery step: a ticked box labelled Registreer je product, to register the product for warranty and support",
        caption: "Dutch webshop, delivery step: \u201cRegister my product to confirm my warranty and get tips and support in one place.\u201d Buying a gift? Untick it, so the recipient can register.",
        url: "https://www.home-appliances.philips/nl/nl/checkout/delivery-address",
      },
    ],
  },
  "app-user-states": {
    widget: {
      kind: "user-states",
      title: "HomeID app \u00b7 User-state framework",
      caption: "Six states, from churned to loyal. Each one has its own objective, actions and success metrics.",
    },
  },
  "home-id": {
    screens: [
      {
        src: productPage,
        alt: "Home.ID product page for the Philips Airfryer 5000 Series, with a button to register the product",
        caption: "One page per model: register it, then find answers, parts and repair.",
        url: "https://www.home.id/en-GB/NA552",
      },
      {
        src: homeIdLanding,
        alt: "Home.ID landing page: My account, with buttons to create an account or log in",
        caption: "One account for every appliance, shared with the HomeID app.",
        url: "https://www.home.id/en-GB",
      },
    ],
    links: [{ href: "https://www.home.id/en-GB", label: "Visit Home.ID" }],
  },
  "search-product-discovery": {
    screens: [
      {
        src: supportSearch,
        alt: "Home.ID support search in Italian: the query BAR returns steam irons before the Baristina espresso machine",
        caption: "Searching “BAR”: the Baristina espresso machine comes fourth, behind irons that mention “6 bar”.",
        url: "https://www.home.id/it-IT/support",
      },
    ],
    links: [{ href: "https://www.home.id/it-IT/support", label: "Try the support search" }],
  },
  "service-center-locator": {
    screens: [
      {
        src: serviceMap,
        alt: "Home.ID service-centre locator for Italy: a searchable list beside a map with repair-centre pins",
        caption: "Search by name, address or phone, or start from your location. Every result ends in a call or directions.",
        url: "https://www.home.id/it-IT/service-centers",
      },
    ],
    links: [{ href: "https://www.home.id/it-IT/service-centers", label: "Open the live map (Italy)" }],
  },
  "growth-intelligence-revenue-drivers": {
    screens: [
      { src: gChart, alt: "Bar chart of monthly revenue change split into volume, price and mix, with the actual change as a line. Dummy data", caption: "Volume, price and mix add up to the actual change every month. Dummy data.", url: "Databricks notebook · dummy data" },
      { src: gTable, alt: "Table of monthly revenue change by driver, with the main driver per month. Dummy data", caption: "One main driver per month, or balanced when none leads. Dummy data.", url: "Databricks notebook · dummy data" },
      { src: gRules, alt: "Rule book cards that turn each driver pattern into a plain-language story", caption: "The rule book: from driver pattern to a story the business can act on.", url: "Databricks notebook · dummy data" },
    ],
  },
  "growth-intelligence-trading-matrix": {
    screens: [
      { src: gMatrix, alt: "Bubble matrix of categories by revenue growth and share of revenue, in four quadrants. Dummy data", caption: "Category level: growth against share of revenue, last complete month. Dummy data.", url: "Databricks notebook · dummy data" },
      { src: gDrill, alt: "Four small bubble matrices: country, business unit, category and product. Dummy data", caption: "The same matrix at four levels, from country down to product. Dummy data.", url: "Databricks notebook · dummy data" },
    ],
  },
  "air-filter-1pln": {
    screens: [
      {
        src: airFilterHero,
        alt: "Home.ID campaign page in Polish: buy a Philips air purifier or humidifier and get a filter for 1 z\u0142",
        caption: "Campaign page for Poland: buy a Philips purifier or humidifier, get a nearly free replacement filter.",
        url: "https://www.home.id/pl-PL/campaign/air-1pln-2025",
      },
      {
        src: airFilterSteps,
        alt: "Five steps to claim: buy, log in or create a Home.ID account, register the product, fill in the form, wait for verification",
        caption: "Five steps: purchase, account, product registration, claim form, verification within 21 days.",
        url: "https://www.home.id/pl-PL/campaign/air-1pln-2025",
      },
      {
        src: airFilterModels,
        alt: "Grid of eligible air purifier and humidifier model numbers, filterable by category",
        caption: "Eligible models. Registering one of them within the purchase window opens the claim.",
        url: "https://www.home.id/pl-PL/campaign/air-1pln-2025",
      },
    ],
    links: [{ href: "https://www.home.id/pl-PL/campaign/air-1pln-2025", label: "See the campaign page (Poland)" }],
  },
  "satisfaction-guarantee": {
    screens: [
      {
        src: guaranteeHero,
        alt: "Philips satisfaction guarantee campaign page in Swedish, with buttons to create an account or log in",
        caption: "Campaign page per market. Sweden shown.",
        url: "https://www.home.id/sv-SE/campaign/philips-tilfredshedsgaranti",
      },
      {
        src: guaranteeSteps,
        alt: "Three steps to claim: log in or create a HomeID account, register the product, fill in the form",
        caption: "Three steps: account, product registration, claim form.",
        url: "https://www.home.id/sv-SE/campaign/philips-tilfredshedsgaranti",
      },
      {
        src: guaranteeModels,
        alt: "Grid of eligible model numbers, filterable by category",
        caption: "Eligible models, filterable by category. Registering one of them marks the product eligible.",
        url: "https://www.home.id/sv-SE/campaign/philips-tilfredshedsgaranti",
      },
    ],
    links: [{ href: "https://www.home.id/sv-SE/campaign/philips-tilfredshedsgaranti", label: "See the campaign page (Sweden)" }],
  },
};
