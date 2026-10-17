import type { StaticImageData } from "next/image";
import hanayinDashboard from "../public/projects/hanayin/hero-owner-dashboard-v2.png";
import hanayinWebsite from "../public/projects/hanayin/hanayin01.png";
import atticHome from "../public/projects/attic/Attic Pro Care _ Radiant Barrier Insulation in Modesto, CA.png";
import atticAreas from "../public/projects/attic/Attic Pro Care _ Radiant Barrier Insulation in Modesto, CA (1).png";
import bodyHome from "../public/projects/bodyforward/Body Forward.png";
import bodyTreatments from "../public/projects/bodyforward/Online Weight Loss Treatment.png";
import jacksonHome from "../public/projects/jackson-jubilee/Therapy & Consulting in Baltimore, Maryland _ Jackson’s Jubilee.png";
import jacksonCare from "../public/projects/jackson-jubilee/Therapy & Consulting in Baltimore, Maryland _ Jackson’s Jubilee (1).png";
import tshirtHome from "../public/projects/tshirt/T-Shirt Print Mall _ Custom Printing & Embroidery.png";
import tshirtProducts from "../public/projects/tshirt/T-Shirt Print Mall _ Custom Printing & Embroidery (1).png";
import sallyHome from "../public/projects/sally/Home Begins With Sally _ Sally Nguyen Boyle _ Central Florida Real Estate.png";
import sallyProperties from "../public/projects/sally/Home Begins With Sally _ Sally Nguyen Boyle _ Central Florida Real Estate (1).png";
import jayHome from "../public/projects/jay-rockwell/Jay-Rockwell-Entertainment-—-Lighting-Sound-Atmosphere-10-17-2026_03_23_PM.png";
import jayServices from "../public/projects/jay-rockwell/Jay Rockwell Entertainment — Lighting, Sound, Atmosphere.png";
import akHome from "../public/projects/anleggstjenester/AK Anleggstjenester AS — Utleie av kjøretøy, maskiner og utstyr.png";
import akFleet from "../public/projects/anleggstjenester/AK Anleggstjenester AS — Utleie av kjøretøy, maskiner og utstyr (1).png";
import tomrerHome from "../public/projects/tomrer/Tømrer Fjellheim — Tømrerarbeid i Drammen og omegn.png";
import tomrerServices from "../public/projects/tomrer/Tømrer Fjellheim — Tømrerarbeid i Drammen og omegn (1).png";
import alessenceMaterials from "../public/projects/alessence/Materials · Alessence.png";
import alessenceSignIn from "../public/projects/alessence/Sign in · Alessence.png";

type ProjectScreen = {
  image: StaticImageData;
  label: string;
  alt: string;
};

export type Project = {
  id: string;
  name: string;
  shortName?: string;
  category: string;
  description: string;
  details: string[];
  detailsLabel: string;
  url: string;
  repository?: string;
  credit?: string;
  presentation: {
    layout: "wide" | "balanced" | "portrait" | "application";
    columns: [number, number];
    colors: [string, string];
  };
  screens: [ProjectScreen, ProjectScreen];
};

export const projects: Project[] = [
  {
    id: "hanayin",
    name: "Hanayin",
    category: "Business management",
    description: "One place for bookings, your team, and the business behind it.",
    details: ["Next.js", "TypeScript", "PostgreSQL"],
    detailsLabel: "Technologies used",
    url: "https://www.serviceflow.store/",
    presentation: { layout: "application", columns: [1.35, 1], colors: ["#cabbdf", "#ebe5f1"] },
    screens: [
      { image: hanayinDashboard, label: "Owner dashboard", alt: "Hanayin dashboard showing business revenue, team performance, and upcoming bookings." },
      { image: hanayinWebsite, label: "The website", alt: "Hanayin website introducing its management platform for service businesses." },
    ],
  },
  {
    id: "attic-pro-care",
    name: "Attic Pro Care",
    category: "Home services",
    description: "An insulation website connecting Central Valley homeowners with local attic specialists.",
    details: ["Insulation services", "Service areas", "Quote requests"],
    detailsLabel: "Website highlights",
    url: "https://atti.anhelm.dev/",
    presentation: { layout: "wide", columns: [1.12, 1], colors: ["#d8cfdf", "#f0e8db"] },
    screens: [
      { image: atticHome, label: "Homepage", alt: "Attic Pro Care homepage with an attic installation photograph and insulation services." },
      { image: atticAreas, label: "Service areas", alt: "Attic Pro Care service area cards for Modesto, Stockton, Merced, and Fresno." },
    ],
  },
  {
    id: "body-forward",
    name: "Body Forward",
    category: "Health & wellness",
    description: "A telehealth website for exploring weight, hair, and sexual wellness care.",
    details: ["Treatment options", "Care comparisons", "Online consultations"],
    detailsLabel: "Website highlights",
    url: "https://body.anhelm.dev/",
    presentation: { layout: "balanced", columns: [1, 1], colors: ["#ddd6e5", "#f3eee5"] },
    screens: [
      { image: bodyHome, label: "Homepage", alt: "Body Forward homepage introducing its weight, hair, and sexual wellness services." },
      { image: bodyTreatments, label: "Treatment options", alt: "Body Forward treatment comparison cards with care options and pricing." },
    ],
  },
  {
    id: "jacksons-jubilee",
    name: "Jackson’s Jubilee",
    category: "Therapy & consulting",
    description: "A welcoming website for a Baltimore practice, with clear paths to therapy and professional consulting.",
    details: ["Therapy services", "Professional consulting", "Care approach"],
    detailsLabel: "Website highlights",
    url: "https://www.jacksonsjubilee.llc/",
    presentation: { layout: "balanced", columns: [1.25, 1], colors: ["#e1cfdc", "#eee8f0"] },
    screens: [
      { image: jacksonHome, label: "Homepage", alt: "Jackson’s Jubilee homepage introducing therapy and consulting in Baltimore, Maryland." },
      { image: jacksonCare, label: "Approach to care", alt: "Jackson’s Jubilee care approach illustrated with three pastel cards." },
    ],
  },
  {
    id: "tshirt-print-mall",
    name: "T-Shirt Print Mall",
    category: "Custom printing",
    description: "A bold storefront for custom apparel, embroidery, and business printing in Southwest Florida.",
    details: ["Custom apparel", "Product catalog", "Quote requests"],
    detailsLabel: "Website highlights",
    url: "https://tshirtprintmall.com/",
    presentation: { layout: "balanced", columns: [1.3, 1], colors: ["#d6c8e9", "#f2e3db"] },
    screens: [
      { image: tshirtHome, label: "Homepage", alt: "T-Shirt Print Mall homepage with colorful apparel photography and custom printing services." },
      { image: tshirtProducts, label: "Product catalog", alt: "T-Shirt Print Mall product categories including shirts, hoodies, workwear, and polos." },
    ],
  },
  {
    id: "home-begins-with-sally",
    name: "Home Begins With Sally",
    shortName: "Home With Sally",
    category: "Real estate",
    description: "A personal real estate website helping buyers and sellers find their next step in Central Florida.",
    details: ["Property listings", "Buying & selling", "Central Florida"],
    detailsLabel: "Website highlights",
    url: "https://home.anhelm.dev/",
    presentation: { layout: "portrait", columns: [2.15, 1], colors: ["#d1cadb", "#ebe7df"] },
    screens: [
      { image: sallyHome, label: "Homepage", alt: "Sally Nguyen Boyle’s real estate homepage with her portrait and a warmly lit Florida home." },
      { image: sallyProperties, label: "Property listings", alt: "Home Begins With Sally property listings with photographs, prices, and home details." },
    ],
  },
  {
    id: "jay-rockwell",
    name: "Jay Rockwell Entertainment",
    shortName: "Jay Rockwell",
    category: "Events & entertainment",
    description: "A synthwave-inspired website for a Philadelphia lighting, sound, and event production team.",
    details: ["Next.js", "TypeScript", "Tailwind CSS"],
    detailsLabel: "Technologies used",
    credit: "Built at Nettsaga",
    url: "https://jay-rockwell-entertainment.vercel.app/",
    presentation: { layout: "portrait", columns: [1.42, 1], colors: ["#b5a3cf", "#ddd1ec"] },
    screens: [
      { image: jayHome, label: "Homepage", alt: "Jay Rockwell Entertainment homepage with a purple synthwave grid and neon yellow typography." },
      { image: jayServices, label: "Event services", alt: "Jay Rockwell services covering DJs, sound systems, effects lighting, and venue design." },
    ],
  },
  {
    id: "ak-anleggstjenester",
    name: "AK Anleggstjenester",
    category: "Vehicle & equipment rental",
    description: "An industrial-style rental website showcasing vehicles, machinery, and equipment in Norway.",
    details: ["Next.js", "TypeScript", "Tailwind CSS"],
    detailsLabel: "Technologies used",
    credit: "Built at Nettsaga",
    url: "https://ak-anleggstjenester-as-tawny.vercel.app/",
    presentation: { layout: "wide", columns: [1, 1], colors: ["#d4c6d9", "#eae2db"] },
    screens: [
      { image: akHome, label: "Homepage", alt: "AK Anleggstjenester rental homepage with a featured sports car and orange industrial typography." },
      { image: akFleet, label: "Fleet showcase", alt: "AK Anleggstjenester vehicle showcase displaying a Kia EV6 and its specifications." },
    ],
  },
  {
    id: "tomrer-fjellheim",
    name: "Tømrer Fjellheim",
    category: "Carpentry & construction",
    description: "A typography-led website presenting a Norwegian carpenter’s services around Drammen.",
    details: ["Next.js", "TypeScript", "Tailwind CSS"],
    detailsLabel: "Technologies used",
    credit: "Built at Nettsaga",
    url: "https://tomrer-fjellheim.vercel.app/",
    presentation: { layout: "wide", columns: [1, 1], colors: ["#cfc7d3", "#e8e3dd"] },
    screens: [
      { image: tomrerHome, label: "Homepage", alt: "Tømrer Fjellheim homepage with oversized lettering and dark wood photography." },
      { image: tomrerServices, label: "Carpentry services", alt: "Tømrer Fjellheim carpentry services beside a close-up wood texture." },
    ],
  },
  {
    id: "alessence",
    name: "Alessence",
    category: "AI-powered learning",
    description: "A personal study workspace that turns uploaded readings into AI-generated exams and tracks progress.",
    details: ["Next.js", "pgvector", "Gemini API"],
    detailsLabel: "Technologies used",
    url: "https://thealessence.vercel.app/",
    repository: "https://github.com/marshymcfloat/Alessence",
    presentation: { layout: "application", columns: [1.4, 1], colors: ["#cbbde5", "#e9e3f5"] },
    screens: [
      { image: alessenceMaterials, label: "Study materials", alt: "Alessence materials workspace with reading uploads, subject folders, and a source library." },
      { image: alessenceSignIn, label: "Sign in", alt: "Alessence sign-in page with a lavender study illustration and private workspace login." },
    ],
  },
];
