// Service × City matrix data for Digital Mosaic Studios.
// Drives /services/<service>/[city] pages. Keep everything here HONEST:
// local framing (county, nearby areas) is factual; no fabricated metrics, clients, or claims.

export interface MatrixCity {
  slug: string;
  name: string;
  county: string;
  /** One honest, factual sentence of local context. */
  blurb: string;
  /** Nearby places — used to vary copy and show real service-area coverage. */
  nearby: string[];
}

// Priority metro-Atlanta cities (DMS is based in Marietta and serves the metro).
export const CITIES: MatrixCity[] = [
  { slug: "atlanta", name: "Atlanta", county: "Fulton County", blurb: "Georgia's capital and the economic center of the Southeast.", nearby: ["Sandy Springs", "Smyrna", "Decatur"] },
  { slug: "marietta", name: "Marietta", county: "Cobb County", blurb: "the Cobb County seat and home base for Digital Mosaic Studios.", nearby: ["Smyrna", "Kennesaw", "Roswell"] },
  { slug: "woodstock", name: "Woodstock", county: "Cherokee County", blurb: "a fast-growing Cherokee County city north of Atlanta.", nearby: ["Kennesaw", "Canton", "Roswell"] },
  { slug: "kennesaw", name: "Kennesaw", county: "Cobb County", blurb: "a busy city in northwest Cobb County.", nearby: ["Marietta", "Acworth", "Woodstock"] },
  { slug: "roswell", name: "Roswell", county: "Fulton County", blurb: "one of metro Atlanta's largest suburbs, in North Fulton.", nearby: ["Alpharetta", "Marietta", "Sandy Springs"] },
  { slug: "alpharetta", name: "Alpharetta", county: "Fulton County", blurb: "a North Fulton technology and business hub.", nearby: ["Roswell", "Milton", "Johns Creek"] },
  { slug: "canton", name: "Canton", county: "Cherokee County", blurb: "the Cherokee County seat, north of Woodstock.", nearby: ["Woodstock", "Holly Springs", "Ball Ground"] },
  { slug: "smyrna", name: "Smyrna", county: "Cobb County", blurb: "a dense, growing Cobb County city just northwest of Atlanta.", nearby: ["Marietta", "Atlanta", "Vinings"] },
];

export function getCity(slug: string): MatrixCity | undefined {
  return CITIES.find((c) => c.slug === slug);
}

export interface MatrixService {
  /** Must match the service's folder under /services. */
  slug: string;
  /** Short label used in breadcrumbs and headings, e.g. "Web Design". */
  name: string;
  /** Fuller name for schema / titles. */
  fullName: string;
  /** One-sentence value proposition, city-agnostic. */
  valueLine: string;
  /** 4–5 honest "what we do" points. */
  bullets: string[];
  /** A short, honest paragraph on why this service matters locally. */
  localAngle: string;
}

export const MATRIX_SERVICES: Record<string, MatrixService> = {
  "web-design": {
    slug: "web-design",
    name: "Web Design",
    fullName: "Web Design & Development",
    valueLine:
      "Custom, fast, mobile-first websites built on modern frameworks — designed to rank in search and turn visitors into customers.",
    bullets: [
      "Custom design in your brand's look and voice",
      "Mobile-first, fast-loading builds on Next.js & React",
      "SEO-ready structure, metadata, and schema from day one",
      "Google Analytics & Search Console setup",
      "Optional hosting, domain, and email setup",
    ],
    localAngle:
      "For a local business, your website is often the first thing a nearby customer sees. A fast, clear, findable site is how the people already searching for what you do decide to call you instead of a competitor.",
  },
  seo: {
    slug: "seo",
    name: "SEO",
    fullName: "SEO & Local SEO",
    valueLine:
      "Local SEO and answer-engine optimization that get your business found in Google, the map pack, and AI answers.",
    bullets: [
      "Google Business Profile optimization",
      "Local, service-area and 'near me' targeting",
      "On-page and technical SEO",
      "Answer-engine optimization (AEO) for AI search",
      "Plain-English reporting on traffic, rankings, and leads",
    ],
    localAngle:
      "Most buyers search locally before they hire. Local SEO puts you in the map pack and the 'near me' results where those decisions happen — and compounds over roughly three to six months. No one can guarantee specific rankings, but doing the fundamentals well is how durable local visibility gets built.",
  },
  "social-media": {
    slug: "social-media",
    name: "Social Media",
    fullName: "Social Media Marketing",
    valueLine:
      "Original, on-brand social content and management — from a few posts a month to fully managed accounts.",
    bullets: [
      "Original posts created in your brand voice",
      "A consistent posting schedule",
      "Scales up to full account management",
      "Content aligned with your website and SEO",
      "Plain-English performance reporting",
    ],
    localAngle:
      "An active, consistent social presence tells nearby customers you're a real, current business worth trusting — and keeps you in front of your local audience between visits to your website.",
  },
  "digital-marketing": {
    slug: "digital-marketing",
    name: "Digital Marketing",
    fullName: "Digital Marketing Strategy",
    valueLine:
      "A digital-strategy roadmap that ties your website, SEO, content, and social together — plus the team to execute it.",
    bullets: [
      "A digital-strategy roadmap tailored to your goals",
      "Website and SEO audits",
      "Content strategy and creation",
      "Coordination across web, SEO, and social",
      "Organic and paid options depending on budget",
    ],
    localAngle:
      "It's easy to spend on marketing and not know what worked. A single roadmap across every channel means each dollar you spend locally pulls in the same direction — toward more of the right customers.",
  },
};

export function getMatrixService(slug: string): MatrixService | undefined {
  return MATRIX_SERVICES[slug];
}

/** All service slugs that have a city matrix. */
export const MATRIX_SERVICE_SLUGS = Object.keys(MATRIX_SERVICES);
