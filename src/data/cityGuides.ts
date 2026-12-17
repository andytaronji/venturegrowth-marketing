// In-depth city guides for /service-areas/[city]. Only cities with genuine
// local substance get a guide (Google's scaled-content policy: no city-swap
// pages). Every local fact here is sourced on the page; re-check yearly.

export interface CityGuideSource {
  title: string;
  publisher: string;
  url: string;
}

export interface CityGuide {
  slug: string; // must match a CITIES slug in serviceCities.ts
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  sections: { q: string; answer: string; more?: string[]; bullets?: string[] }[];
  /** One short, city-specific paragraph shown on each service x city page. */
  matrixNote: string;
  faqs: { q: string; a: string }[];
  sources: CityGuideSource[];
  /** Other guide cities to cross-link. */
  neighbors: string[];
}

export const CITY_GUIDES_REVIEWED = "December 16, 2026";
export const CITY_GUIDES_REVIEWED_ISO = "2026-12-16";

export const CITY_GUIDES: CityGuide[] = [
  {
    slug: "woodstock",
    name: "Woodstock",
    metaTitle: "Woodstock, GA Web Design, SEO & Marketing | Digital Mosaic Studios",
    metaDescription:
      "Websites, local SEO and AI search for Woodstock, GA businesses, from a Marietta team that built a Woodstock company's site. What's different about marketing in Woodstock.",
    h1: "Web design and marketing for Woodstock, GA businesses",
    lead:
      "We're a Marietta studio, one county over, and we already build for Woodstock: the website for Towne Lake Grounds Co., a Woodstock-based company owned by our founder, is our work. Here's what we've learned about getting a Woodstock business found.",
    sections: [
      {
        q: "Do you work with businesses in Woodstock?",
        answer:
          "Yes. We're based in Marietta in Cobb County, right next to Cherokee County, and we build websites and run local SEO for Woodstock businesses, from downtown shops to service companies covering Towne Lake and the I-575 corridor.",
        more: [
          "Our closest example is Towne Lake Grounds Co., a Woodstock property-services company owned by our founder, Andrew Taronji. We built its site with service pages for each town it serves and an instant online quote tool.",
        ],
      },
      {
        q: "What's different about marketing a Woodstock business online?",
        answer:
          "The name. There's also a Woodstock in New York, Illinois, Virginia and Ontario, so a page or listing that just says \"Woodstock\" competes with all of them. We write \"Woodstock, GA\" into titles, Google Business Profile, schema and directory listings so search engines and AI answers place you correctly.",
        bullets: [
          "Customers often search by neighborhood or landmark, like Towne Lake or downtown Woodstock, not just the city name. Good pages use the words locals use.",
          "Many Woodstock service businesses also work Canton, Holly Springs and Kennesaw along I-575, so the site needs a clear service-area structure rather than one page trying to rank everywhere.",
          "Map results favor businesses near the searcher, so a complete Google Business Profile with accurate service areas and steady reviews matters as much as the website.",
        ],
      },
      {
        q: "What local groups support Woodstock businesses?",
        answer:
          "Two worth knowing: the Woodstock Downtown Development Authority, created by the City of Woodstock in 2002, and IN WDSTK, the investor-funded organization (formerly Main Street Woodstock) that partners with the DDA to help Woodstock businesses grow.",
        more: [
          "IN WDSTK also serves as Woodstock's destination marketing organization. For a local business, their events and directories are good places to be listed, and those listings are the kind of third-party mentions AI engines and Google both use.",
        ],
      },
    ],
    matrixNote:
      "Woodstock shares its name with towns in New York, Illinois and Virginia, so we always anchor your pages, listings and schema to \"Woodstock, GA\", and we use the area names locals search, like Towne Lake and downtown Woodstock.",
    faqs: [
      {
        q: "Do you meet with Woodstock clients in person?",
        a: "Yes, when it helps. We're based in Marietta, so Woodstock is close, and most projects run fine over phone and video in between.",
      },
      {
        q: "Have you built sites for Woodstock companies?",
        a: "Yes. We built the website for Towne Lake Grounds Co., a Woodstock property-services company. To be upfront: it's owned by our founder, Andrew Taronji.",
      },
      {
        q: "Can you help my Woodstock business show up in ChatGPT and Google's AI answers?",
        a: "Yes. Start with our free AI visibility snapshot: we ask ChatGPT, Google and Perplexity the questions your customers ask about Woodstock businesses like yours and show you who gets named.",
      },
    ],
    sources: [
      {
        title: "Downtown Development Authority",
        publisher: "City of Woodstock",
        url: "https://www.woodstockga.gov/your_government/departments/economic_development/dda.php",
      },
      {
        title: "Business and economic development (IN WDSTK)",
        publisher: "City of Woodstock",
        url: "https://www.woodstockga.gov/your_government/departments/economic_development/business.php",
      },
      {
        title: "Main Street Woodstock unveils new brand and broader focus",
        publisher: "IN WDSTK",
        url: "https://inwdstk-website.glueup.com/news/main-street-woodstock-unveils-new-brand-and-broader-focus",
      },
    ],
    neighbors: ["canton"],
  },
  {
    slug: "canton",
    name: "Canton",
    metaTitle: "Canton, GA Web Design, SEO & Marketing | Digital Mosaic Studios",
    metaDescription:
      "Websites, local SEO and AI search for Canton, GA businesses. How Canton's growth and its common city name shape local marketing, plus local programs that help.",
    h1: "Web design and marketing for Canton, GA businesses",
    lead:
      "Canton has grown fast: the Cherokee County seat went from 7,709 residents in 2000 to 32,973 in 2020. More people means more searches for local services, and more competition to show up for them.",
    sections: [
      {
        q: "Do you work with businesses in Canton?",
        answer:
          "Yes. We're based in Marietta and build websites, local SEO and AI search visibility for businesses across Cherokee County, including Canton and the towns around it, like Holly Springs and Ball Ground.",
        more: [
          "The Towne Lake Grounds Co. site we built (a company owned by our founder) serves Canton, with its own Canton service pages and an instant quote tool.",
        ],
      },
      {
        q: "What's different about marketing a Canton business online?",
        answer:
          "Two things: the name and the growth. There are places named Canton in Ohio, Massachusetts, Michigan and other states, so your pages and listings should always say \"Canton, GA\". And because so many Canton residents are recent arrivals, they find businesses by searching, not by word of mouth.",
        bullets: [
          "New residents lean on Google Maps, reviews and AI answers to choose a business, so a complete Google Business Profile and steady reviews pay off quickly.",
          "Canton businesses often serve Woodstock, Holly Springs and Ball Ground too. A clear service-area page for each town you really serve beats one page stuffed with town names.",
          "Downtown Canton has its own identity. If you're in the historic district, say so: it's a real local signal for both customers and search engines.",
        ],
      },
      {
        q: "What local programs help Canton businesses?",
        answer:
          "The Canton Main Street Program, established in 2010, supports the historic downtown. In October 2025 Canton was named a Georgia Exceptional Main Street (GEMS) community, the top tier of Georgia's Main Street program.",
        more: [
          "Canton Main Street and Canton Tourism run a façade grant program for downtown property owners. The city also offers incentives in the Technology Ridge Opportunity Zone, where businesses can be eligible for $3,500 per job created when they create two or more jobs.",
        ],
      },
    ],
    matrixNote:
      "Canton shares its name with places in Ohio, Massachusetts and Michigan, so we anchor every page, listing and schema to \"Canton, GA\". And with Canton's population more than quadrupling since 2000, many customers are new to the area and find businesses through search.",
    faqs: [
      {
        q: "Do you work with businesses outside downtown Canton?",
        a: "Yes. We work with businesses anywhere in and around Canton, including along Riverstone Parkway and in nearby Holly Springs and Ball Ground.",
      },
      {
        q: "Is Canton too far from Marietta for you?",
        a: "No. We're one county over and already work in Cherokee County. Most of the work happens online, and we meet in person when it helps.",
      },
      {
        q: "Can you help my Canton business show up in AI answers?",
        a: "Yes. Our free AI visibility snapshot checks what ChatGPT, Google and Perplexity say when someone asks for a business like yours in Canton.",
      },
    ],
    sources: [
      {
        title: "Canton",
        publisher: "New Georgia Encyclopedia",
        url: "https://www.georgiaencyclopedia.org/articles/counties-cities-neighborhoods/canton/",
      },
      {
        title: "Downtown Canton (Canton Main Street Program)",
        publisher: "City of Canton",
        url: "https://www.cantonga.gov/our-city/visit-us/downtown-canton",
      },
      {
        title: "Canton and Suwanee earn Georgia Exceptional Main Street (GEMS) designation",
        publisher: "Georgia Department of Community Affairs (Oct 20, 2025)",
        url: "https://dca.georgia.gov/node/22441",
      },
      {
        title: "City of Canton Economic Development",
        publisher: "City of Canton",
        url: "https://cantonga.gov/business/business-support/city-of-canton-economic-development",
      },
    ],
    neighbors: ["woodstock"],
  },
];

export function getCityGuide(slug: string) {
  return CITY_GUIDES.find((g) => g.slug === slug);
}

/** Approximate coordinates for the service-area map (decimal degrees). */
export const MAP_POINTS: { name: string; lat: number; lon: number; slug?: string }[] = [
  { name: "Marietta", lat: 33.9526, lon: -84.5499 },
  { name: "Smyrna", lat: 33.884, lon: -84.5144 },
  { name: "Kennesaw", lat: 34.0234, lon: -84.6155 },
  { name: "Acworth", lat: 34.0659, lon: -84.6769 },
  { name: "Woodstock", lat: 34.1015, lon: -84.5194, slug: "woodstock" },
  { name: "Holly Springs", lat: 34.174, lon: -84.5013 },
  { name: "Canton", lat: 34.2368, lon: -84.4908, slug: "canton" },
  { name: "Ball Ground", lat: 34.3381, lon: -84.3766 },
  { name: "Roswell", lat: 34.0232, lon: -84.3616 },
  { name: "Alpharetta", lat: 34.0754, lon: -84.2941 },
];
