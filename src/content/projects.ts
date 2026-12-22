import type { StaticImageData } from "next/image";
import fieldStudy from "../../public/projects/visual-instruments-field-study.jpg";
import viCover from "../../public/projects/visual-instruments-cover.jpg";
import sequencer from "../../public/projects/visual-instruments-sequencer.jpg";
import serviceCenters from "../../public/projects/service-center-locator.jpg";
import homeIdLanding from "../../public/projects/home-id-landing.jpg";
import appUserStates from "../../public/projects/app-user-states.jpg";
import productCoverage from "../../public/projects/product-coverage.jpg";
import searchLabel from "../../public/projects/search-label.jpg";
import satisfactionGuarantee from "../../public/projects/satisfaction-guarantee.jpg";
import productPageChecker from "../../public/projects/product-page-checker.jpg";
import mapalab from "../../public/projects/mapalab.jpg";
import mapalabCover from "../../public/projects/mapalab-cover.jpg";
import mapalabCommand from "../../public/projects/screens/mapalab-command-center.jpg";
import mapalabPositions from "../../public/projects/screens/mapalab-positions.jpg";
import mapalabFlow from "../../public/projects/screens/mapalab-team-flow.jpg";
import mapalabTeam from "../../public/projects/screens/mapalab-team.jpg";
import growthDrivers from "../../public/projects/growth-why-revenue-moved.jpg";
import growthMatrix from "../../public/projects/growth-where-to-look.jpg";
import airFilter from "../../public/projects/air-filter-1pln.jpg";
import checkoutAutoRegistration from "../../public/projects/checkout-auto-registration.jpg";
import saucesCover from "../../public/projects/book-of-sauces-cover.jpg";
import saucesPesto from "../../public/projects/screens/book-of-sauces-pesto-price.jpg";
import saucesMap from "../../public/projects/screens/book-of-sauces-map.jpg";
import sargassoCover from "../../public/projects/sargasso-rd-cover.jpg";
import sargassoCountry from "../../public/projects/screens/sargasso-rd-country.jpg";
import sargassoSatellite from "../../public/projects/screens/sargasso-rd-macao-satellite.jpg";
import { todo, type CaseSection, type Copy } from "./types";
import { caseStudies } from "./work";

/**
 * Everything shown in the Selected work grid.
 *
 * - "work": commercial case studies. Their full content lives in work.ts.
 * - "personal": personal / fun projects, defined below with a lighter page.
 *
 * Covers: a screenshot (`image`) or, until one exists, a generated cover (`tone`).
 */
import { kindLabel, type ProjectKind } from "./kinds";
export { kindLabel, type ProjectKind };

/** Colour pairs for generated covers. Kept muted so they sit next to real screenshots. */
export type CoverTone = "navy" | "mint" | "aqua" | "steel";

export type ProjectCard = {
  slug: string;
  kind: ProjectKind;
  title: string;
  summary: string;
  year?: Copy;
  image?: { src: StaticImageData; alt: string };
  tone?: CoverTone;
  /** Short word or two drawn large on a generated cover. */
  mark?: string;
  /** Works with location data (maps, geocoding, satellite imagery). Drives the Geospatial filter. */
  geospatial?: boolean;
};

export type PersonalProject = ProjectCard & {
  kind: "personal";
  tags: string[];
  /** Short sections, in order. Same body rules as case studies: a sentence or a few bullets. */
  sections: { label: string; body: CaseSection["body"]; draft?: boolean }[];
  /** Extra screenshots shown under the sections. */
  /** `wide`: full width and uncropped, for screenshots with a lot of detail. */
  gallery?: { src: StaticImageData; alt: string; caption: string; wide?: boolean; /** Shows the image in a macOS app window with this title. */ window?: string }[];
  link?: { href: string; label: string };
  /** A working version of the project embedded on its page. */
  embed?: "book-of-sauces" | "sargazo-rd";
};

export const personalProjects: PersonalProject[] = [
  {
    slug: "visual-instruments",
    kind: "personal",
    title: "Visual instruments",
    summary: "Small browser instruments where sound and image move together. Knobs, steps and particles.",
    year: "2025",
    image: { src: viCover, alt: "Visual instruments: Field Study in a browser window, a particle field above a tape-deck panel with four knobs" },
    tags: ["Creative coding", "Audio", "Generative visuals"],
    sections: [
      {
        label: "What it is",
        body: "A set of instruments that run in the browser. You play them, and the visuals react to the sound.",
      },
      {
        label: "What I built",
        body: [
          "Field Study: a tape deck with speed, delay, high-pass and low-pass knobs. The audio drives a field of 3,000 particles.",
          "Step sequencer: 16-step drums and melody, a chord engine, 10 scales and a delay, reverb, pitch and chorus rack.",
        ],
      },
      {
        label: "Why",
        draft: true,
        body: "To learn by building, and to practise product thinking at a tiny scale: one file, no installs, play in seconds.",
      },
      { label: "Built with", body: "p5.js, Tone.js, Web Audio API, plain HTML and JavaScript." },
    ],
    gallery: [
      { src: fieldStudy, alt: "Field Study particle field with tape-deck controls", caption: "Field Study" },
      { src: sequencer, alt: "Step sequencer with drum, note and chord rows and an effects rack", caption: "Step sequencer" },
    ],
  },
  {
    slug: "book-of-sauces",
    kind: "personal",
    title: "The Book of Sauces",
    summary: "Sauces of the world, connected by the ingredients they share. An interactive map.",
    year: "2026",
    image: { src: saucesCover, alt: "The Book of Sauces in a browser window: Pesto open on the ingredient map, with its five ingredients and their prices" },
    tags: ["Data visualization", "Cooking", "Prototype"],
    link: { href: "https://book-of-sauces.vercel.app/sauce/chermoula", label: "Open the live app" },
    sections: [
      {
        label: "What it is",
        body: "A book of 11 sauces from around the world, drawn as one map of the 30 ingredients they share.",
      },
      {
        label: "How it works",
        body: [
          "Each circle is an ingredient. Open a sauce to outline its ingredients.",
          "Select an ingredient to see every sauce that uses it, from pesto to harissa.",
          "Size circles by price to see which ingredients cost the most. Market size and availability come next.",
        ],
      },
      {
        label: "What I built",
        body: [
          "A recipe database with a cited source for every sauce.",
          "An export step that turns the recipes into a network of shared ingredients.",
          "A live web app with a page per sauce and real supermarket prices.",
        ],
      },
      {
        label: "Status",
        body: "Live prototype. Prices come from Dutch supermarket web shops (Nov 2026) and cover 25 of the 30 ingredients.",
      },
      { label: "Built with", body: "Python and SQLite for the recipe data. The app runs on Vercel." },
    ],
    gallery: [
      { wide: true, src: saucesPesto, alt: "Book of Sauces with Pesto open: its five ingredients outlined on the map, circles sized by price, and the recipe with prices per ingredient", caption: "Pesto open, circles sized by price. Prices from Dutch supermarkets, Nov 2026." },
      { wide: true, src: saucesMap, alt: "Book of Sauces overview: 30 ingredient circles joined by lines, sauce names placed among them, and the Try the path guide", caption: "The whole book: 30 ingredients, 11 sauces, one map." },
    ],
  },
  {
    slug: "mapalab",
    kind: "personal",
    title: "MAPALAB",
    summary: "A personal systematic investing desk run by a team of AI agents, with one owner who decides: data, signals, risk and a daily brief.",
    year: "Ongoing",
    image: { src: mapalabCover, alt: "MAPALAB in an app window: the Team flow view, where the Chief of Staff routes work to agent roles and decisions flow to the owner. Example tasks" },
    tags: ["AI agents", "Data engineering", "Systematic investing"],
    sections: [
      {
        label: "What it is",
        body: "A personal system that pulls market data from my broker, stores it, and runs signal, rebalancing and performance tracking for my own small portfolio. It runs on a Mac mini at home.",
      },
      {
        label: "How it's built",
        body: [
          "A team of AI agents, each with one role and its own rules: strategy, markets, research, risk, cash and engineering. A Chief of Staff routes the work and a Reviewer checks it before it reaches me.",
          "Every task sits on one board. Anything that needs a decision comes back to me: the agents propose, I decide.",
          "Separate modules for data, signals and execution, built with the same agents.",
          "Data layer: broker data ingestion, a SQLite store and backfill protocols, so gaps are filled the same way every time.",
          "Outputs: a P&L dashboard and a daily automated news brief on the holdings.",
        ],
      },
      {
        label: "Why",
        draft: true,
        body: "To learn systematic investing by building it, and to practise running AI agents on a real system with many parts.",
      },
      { label: "Status", body: "Personal learning project, in progress. Not investment advice." },
      { label: "Built with", body: "Python, SQLite, the Interactive Brokers API, Streamlit and Claude Code." },
    ],
    gallery: [
      { wide: true, src: mapalab, alt: "MAPALAB team diagram: owner, Chief of Staff, investing, money and build roles, and a Reviewer", caption: "The team: one owner, a Chief of Staff, specialist agents and a Reviewer." },
      { wide: true, src: mapalabFlow, alt: "MAPALAB Team flow view: the Chief of Staff routes work to agent roles, lines show where each role's tasks stand, and decisions flow to the owner", caption: "Team flow: who holds the work, where it stands, and what is waiting on me. Example tasks." },
      { wide: true, src: mapalabTeam, alt: "MAPALAB Team board: agent roles across the top, tasks in Needs you, Working, Queued and Done columns", caption: "Team board: every agent's work in one place. Example tasks." },
      { wide: true, src: mapalabCommand, alt: "MAPALAB Command Center: return and drawdown cards, NAV, return and drawdown charts, monthly results and a daily-returns heatmap", caption: "Command Center: NAV, return and drawdown on one page. Dummy data." },
      { wide: true, src: mapalabPositions, alt: "MAPALAB Positions page with stop-level warnings, a return chart, a holdings table and the AI assistant's portfolio summary", caption: "Positions, with stop-level warnings and the AI assistant's summary. Dummy data." },
    ],
  },
  {
    slug: "sargasso-rd",
    kind: "personal",
    geospatial: true,
    title: "Sargazo RD",
    summary: "A coast map of the Dominican Republic that shows sargassum risk per beach, from NOAA reports and Sentinel-2 satellite imagery.",
    year: "2026",
    image: { src: sargassoCover, alt: "Sargazo RD in a browser window: the whole island of Hispaniola, with the Dominican coast coloured by NOAA sargassum risk and beach pins along it" },
    tags: ["Geospatial", "Satellite imagery", "Data products"],
    embed: "sargazo-rd",
    link: { href: "https://sargazord.netlify.app/", label: "Open the live app" },
    sections: [
      {
        label: "What it is",
        body: "A free, Spanish-first map of 25 Dominican beaches. Pick a beach to see the regional sargassum risk on the nearby coast and what the latest satellite pass shows in the water.",
      },
      {
        label: "How it works",
        body: [
          "Regional risk: NOAA's daily sargassum risk reports, parsed from the source files and drawn as coloured lines along the coast.",
          "Satellite: for each beach, a 2.56 km window of recent Sentinel-2 imagery, masked to clear water, with a floating-algae index per 20 m cell.",
          "Every reading shows its date, source and reliability. Regional risk, a satellite signal and a verified beach visit are kept as separate things.",
        ],
      },
      {
        label: "What I built",
        body: [
          "A spatial data pipeline: NOAA files validated and loaded into SQLite, satellite reads stored with their footprint and quality.",
          "A map app with a dated timeline, saved beaches and a risk, satellite and beach view per location.",
          "A QGIS project built from the same records, so the data can be checked outside the app.",
        ],
      },
      {
        label: "Status",
        body: "Working prototype, December 2026. Two NOAA reports and 56 satellite windows loaded. No verified beach visits or forecasts yet, so the map does not rate the sand.",
      },
      { label: "Built with", body: "React, TypeScript and D3 for the map. Python and SQLite for the data. QGIS for the GIS project. Data from NOAA/USF and Copernicus Sentinel-2." },
    ],
    gallery: [
      { wide: true, src: sargassoCountry, window: "Sargazo RD", alt: "Sargazo RD overview: the whole Dominican coast coloured by NOAA risk level, beach pins, and a list of 25 beaches with their coastal risk", caption: "The whole coast on one map, coloured by NOAA's regional risk. 17 Dec 2026 report." },
      { wide: true, src: sargassoSatellite, window: "Sargazo RD", alt: "Satellite view for Playa Macao: a Sentinel-2 window over the water, coloured by the floating-algae index, with land and cloud cells masked", caption: "Satellite view: a Sentinel-2 window off Playa Macao, coloured by the floating-algae index. Experimental, not verified on the beach." },
    ],
  },
];

/** Commercial case studies as cards. Generated covers until real visuals are added. */
const tones: CoverTone[] = ["navy", "mint", "steel", "aqua"];
/** Real screenshots for work cards, by case-study slug. Others keep a generated cover. */
const workCovers: Record<string, ProjectCard["image"]> = {
  "product-page-checker": {
    src: productPageChecker,
    alt: "An AI agent that checks, in a browser window: a real trace where the agent calls models() and languages() on a manual, then clears a false alarm. 5 tools, 6 steps max, 3 versions scored, 40-document gold set",
  },
  "checkout-auto-registration": {
    src: checkoutAutoRegistration,
    alt: "Philips webshop checkout in the Netherlands: the ticked box Registreer je product, and the result: +36% product registrations",
  },
  "growth-intelligence-revenue-drivers": {
    src: growthDrivers,
    alt: "Why revenue moved: monthly revenue change split into volume, price and mix bars with the actual change as a line. Dummy data",
  },
  "growth-intelligence-trading-matrix": {
    src: growthMatrix,
    alt: "Where to look next: a bubble matrix of categories by growth and revenue share, in Defend, Recover, Emerging and Review quadrants. Dummy data",
  },
  "air-filter-1pln": {
    src: airFilter,
    alt: "Home.ID campaign page in Polish: buy a Philips air purifier or humidifier and get a filter for 1 z\u0142, with buttons to create an account or log in",
  },
  "satisfaction-guarantee": {
    src: satisfactionGuarantee,
    alt: "Home.ID campaign page for the Philips satisfaction guarantee in Sweden, with buttons to create an account or log in",
  },
  "search-product-discovery": {
    src: searchLabel,
    alt: "Home.ID support search in Italian: the query BAR returns a list of products with name, image and product code",
  },
  "app-user-states": {
    src: appUserStates,
    alt: "Six user states, one plan each: the HomeID app user-state framework in an app window, states from churned to loyal with who they are, the objective and key actions",
  },
  "product-coverage-pim": {
    src: productCoverage,
    alt: "Home.ID My products page in Dutch: three registered Philips appliances, an espresso machine, a steam iron and an airfryer, with a button to register a new product. 4\u00d7 more products ready to register",
  },
  "home-id": {
    src: homeIdLanding,
    alt: "Home.ID landing page: \u201cMy account\u201d with buttons to create an account or log in",
  },
  "service-center-locator": {
    src: serviceCenters,
    alt: "Home.ID service-centre locator: a map of Italy with repair-centre pins beside a searchable list",
  },
};
/** Work cases that use location data. */
const geospatialCases = new Set(["service-center-locator"]);
const workCards: ProjectCard[] = caseStudies.map((c, i) => ({
  slug: c.slug,
  kind: "work",
  title: c.title,
  summary: c.summary,
  year: c.period,
  image: workCovers[c.slug],
  tone: tones[i % tones.length],
  mark: c.index,
  geospatial: geospatialCases.has(c.slug),
}));

/** Grid order: work first, then personal projects. */
/**
 * Card fields only. The grid on Home is public while project pages are password
 * protected, so the cards must not carry a project's sections or gallery.
 */
const toCard = ({ slug, kind, title, summary, year, image, tone, mark, geospatial }: ProjectCard): ProjectCard => ({
  slug, kind, title, summary, year, image, tone, mark, geospatial,
});
export const projects: ProjectCard[] = [...workCards, ...personalProjects].map(toCard);

export const getPersonalProject = (slug: string) => personalProjects.find((p) => p.slug === slug);
