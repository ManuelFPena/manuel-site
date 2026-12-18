/** About page copy: what Manuel brings, and the employers shown as logos. */

/** What a team gets, phrased as outcomes rather than job duties. */
export const bring = [
  { area: "Clarity", text: "A vague goal turned into a defined problem, a decision and a plan." },
  { area: "Connected data", text: "Scattered sources joined into one view that teams trust and use." },
  { area: "Measurement", text: "Success agreed before anything is built, so results can be read." },
  { area: "Delivery", text: "Work with engineering, design and data to ship in small steps." },
];

/** Employers so far. Logos are drawn in the text colour (LogoMark). Details live on Experience. */
export type Logo = { src: string; ratio: number; label: string };
export const employers: { name: string; sector: string; logo?: Logo; brands?: { logos: Logo[]; note: string } }[] = [
  {
    name: "Versuni",
    sector: "Post-purchase, D2C & app analytics",
    logo: { src: "/logos/versuni.png", ratio: 544 / 96, label: "Versuni" },
    brands: {
      logos: [
        { src: "/logos/philips.svg", ratio: 350.6 / 64, label: "Philips" },
        { src: "/logos/saeco.png", ratio: 206 / 41, label: "Saeco" },
        { src: "/logos/senseo.png", ratio: 462 / 401, label: "Senseo" },
      ],
      note: "Philips (licensed), Saeco, Senseo",
    },
  },
  { name: "adidas", sector: "App & e\u2011commerce analytics", logo: { src: "/logos/adidas.svg", ratio: 74.4 / 44, label: "adidas" } },
  { name: "Under Armour", sector: "DTC e\u2011commerce analytics", logo: { src: "/logos/under-armour.png", ratio: 800 / 455, label: "Under Armour" } },
  { name: "Banreservas", sector: "Banking BI", logo: { src: "/logos/banreservas.png", ratio: 564 / 525, label: "Banreservas" } },
  { name: "Orange", sector: "Financial controlling", logo: { src: "/logos/orange.svg", ratio: 1, label: "Orange" } },
];
