// Case studies for /work/[slug]. Rules: only claims we can prove, no outbound
// links to client sites, and any relationship to the client is disclosed.

export interface CaseStudy {
  slug: string;
  name: string;
  category: string;
  location: string;
  image: string;
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  disclosure?: string;
  brief: string[];
  built: { t: string; d: string }[];
  measured?: { stat: string; label: string }[];
  measuredNote?: string;
  results: string[];
  stack: string[];
  updated: string;
  updatedISO: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "towne-lake-grounds",
    name: "Towne Lake Grounds Co.",
    category: "Property Services",
    location: "Woodstock & metro Atlanta, GA",
    image: "/work/towne-lake.jpg",
    imageAlt: "Towne Lake Grounds Co. website homepage",
    metaTitle: "Case Study: Towne Lake Grounds Co. Website & Instant Quote Tool | Digital Mosaic Studios",
    metaDescription:
      "How we built a Woodstock property-services website that prices jobs from county parcel records, covers 10 towns without thin pages, and scores 100 on Lighthouse.",
    h1: "Towne Lake Grounds Co.: a property-services site that prices jobs instantly",
    disclosure:
      "Towne Lake Grounds Co. is owned by our founder, Andrew Taronji. We built and run its site the same way we do for clients, which also makes it the place we test new ideas first.",
    brief: [
      "Towne Lake Grounds Co. is a new Woodstock, GA company offering lawn care, exterior washing, garden design and eight other outdoor services across north metro Atlanta.",
      "As a brand-new business it had no website history and no reviews on its own domain. It needed a site that looked as premium as the work, answered the first question every homeowner has (\"what will this cost?\"), and could earn local search traffic town by town.",
    ],
    built: [
      {
        t: "An instant quote tool built on county records",
        d: "Customers type their address. The tool looks up the property in Cherokee, Cobb or Fulton County's public parcel records, estimates the lawn size, and returns a flat price for size-based services like lawn care and aeration. Services that need a look first route to a free estimate instead of a made-up number.",
      },
      {
        t: "Published prices",
        d: "Every service page shows its real price structure, from per-visit lawn prices to per-bed garden pricing, pulled from the same pricing code the quote tool uses so the two can never disagree.",
      },
      {
        t: "Service and town pages without the thin-page trap",
        d: "Each service has its own page, and each service has a page for every town it serves. Only the combinations with real local substance are indexed by Google; the rest stay available to visitors but are marked noindex, so the site isn't penalized for near-duplicate pages.",
      },
      {
        t: "Real work, real reviews",
        d: "Job photos come from actual projects, with location data stripped before upload. Customer reviews are shown word for word with their source.",
      },
      {
        t: "Answer-first pages and structured data",
        d: "Pages lead with direct answers and FAQs, backed by Service, FAQ and breadcrumb schema, so both Google and AI answer engines can understand and cite them.",
      },
      {
        t: "Measurement from day one",
        d: "Google Analytics behind a cookie consent banner, with events built in for quotes and leads, so marketing decisions can be based on what customers actually do.",
      },
    ],
    measured: [
      { stat: "100", label: "Lighthouse performance (desktop)" },
      { stat: "100", label: "Accessibility" },
      { stat: "100", label: "SEO" },
      { stat: "0", label: "Layout shift (CLS)" },
    ],
    measuredNote:
      "Measured with Google Lighthouse on the lawn care, Woodstock lawn care and aeration pages on December 16, 2026. Mobile performance on the Woodstock lawn care page scored 92.",
    results: [
      "The site is new, so it's early for rankings. Google Search Console shows it already appearing in searches across its service towns, and we'll add ranking and lead results here once they're strong enough to be worth showing.",
    ],
    stack: ["Next.js", "Vercel", "County GIS data", "Schema.org", "GA4"],
    updated: "December 16, 2026",
    updatedISO: "2026-12-16",
  },
  {
    slug: "gardening-thyme",
    name: "Gardening Thyme",
    category: "Garden Design",
    location: "Marietta & metro Atlanta, GA",
    image: "/work/gardening-thyme.jpg",
    imageAlt: "Gardening Thyme website homepage",
    metaTitle: "Case Study: Gardening Thyme Website & Search Ads | Digital Mosaic Studios",
    metaDescription:
      "A portfolio-first website and Google Search ads for Gardening Thyme, a Marietta garden-design company that did about $250,000 in revenue in 2026.",
    h1: "Gardening Thyme: a portfolio-first site for a garden-design company",
    disclosure:
      "Our founder, Andrew Taronji, co-owned Gardening Thyme and ran its marketing through 2026.",
    brief: [
      "Gardening Thyme is a garden-design and maintenance company based in Marietta, serving metro Atlanta.",
      "Garden design sells on what people can see, so the company needed a visual, portfolio-forward website that showed its work and made it easy to book a design consultation, plus search ads that reached homeowners in the towns it wanted to grow in.",
    ],
    built: [
      { t: "A photo-led, portfolio-first website", d: "The work leads every page, with a project gallery that lets the gardens make the case." },
      { t: "Service pages", d: "Dedicated pages for garden design, garden maintenance and permaculture lawns, so each service can be found on its own." },
      { t: "Consultation flow", d: "Clear contact and consultation requests from every page, so interested homeowners can reach out while they're looking at the work." },
      { t: "Blog", d: "A blog for seasonal advice and project stories, giving the site fresh, useful content." },
      { t: "Google Search ads", d: "Search campaigns built only on keywords with proven local search volume, aimed at Marietta, Woodstock, Smyrna, Vinings, Alpharetta, Sandy Springs and Milton." },
    ],
    results: [
      "Gardening Thyme, a company our founder co-owned and ran marketing for, did about $250,000 in revenue in 2026.",
      "That's the business's total revenue, not a number we credit to the website and ads alone.",
    ],
    stack: ["Web design", "Portfolio", "Blog", "Google Ads"],
    updated: "December 16, 2026",
    updatedISO: "2026-12-16",
  },
  {
    slug: "novelli-pressure-washing",
    name: "Novelli Pressure Washing",
    category: "Pressure Washing",
    location: "Charlotte, NC",
    image: "/work/novelli.jpg",
    imageAlt: "Novelli Pressure Washing website homepage",
    metaTitle: "Case Study: Novelli Pressure Washing Website | Digital Mosaic Studios",
    metaDescription:
      "A conversion-focused website for a Charlotte, NC pressure-washing company: service pages, service-area coverage, a free-quote flow and FAQ content built for search and AI answers.",
    h1: "Novelli Pressure Washing: a search-ready site for a Charlotte service business",
    brief: [
      "Novelli Pressure Washing serves homeowners across the greater Charlotte, North Carolina area.",
      "The company wanted a clean, trustworthy website that turns visitors into quote requests and can rank for its services across a wide service radius.",
    ],
    built: [
      { t: "A conversion-focused homepage", d: "A clear, trustworthy first screen that says what the company does and where, with the quote request one tap away." },
      { t: "Service pages and service-area coverage", d: "A dedicated page for each service and coverage for the areas around Charlotte the company serves." },
      { t: "Free-quote request flow", d: "A simple form that captures what the customer needs so the company can quote quickly." },
      { t: "Blog and FAQ built for search and AI answers", d: "Question-led content with FAQ schema, written so both Google and AI answer engines can understand and quote it." },
    ],
    results: [
      "We'll add results to this page once we have data we can show. For now, this is what we built and why.",
    ],
    stack: ["Next.js", "Local SEO", "FAQ schema", "Lead capture"],
    updated: "December 16, 2026",
    updatedISO: "2026-12-16",
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((c) => c.slug === slug);
}
