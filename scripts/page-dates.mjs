// Writes src/data/pageDates.json: the last time each page's own source files
// changed in git, so the sitemap's <lastmod> tells crawlers the truth instead
// of "now" on every build.
//
// Run locally (full git history) after changing page content, and commit the
// JSON with the change:   npm run page-dates
// Vercel builds use a shallow clone, so this can't run at build time.

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

// Route -> files whose edits change what the page says. Shared chrome (navbar,
// footer, global CSS) is left out on purpose: it isn't page content.
const HOME = [
  "src/app/page.tsx",
  "src/components/EnhancedHero.tsx",
  "src/components/EnhancedServicesSection.tsx",
  "src/components/WhyChooseUsSection.tsx",
  "src/components/PopInCTASection.tsx",
  "src/components/ReadyToJoinCTASection.tsx",
  "src/components/EnhancedAboutSection.tsx",
  "src/components/EnhancedContactSection.tsx",
  "src/data/faqs.ts",
];
const AEO = ["src/data/aeo.ts", "src/components/AeoArticle.tsx"];

const ROUTES = {
  "/": HOME,
  "/services": ["src/app/services/page.tsx"],
  "/services/web-design": ["src/app/services/web-design/page.tsx", "src/components/ServiceDetailClient.tsx"],
  "/services/seo": ["src/app/services/seo/page.tsx", "src/components/ServiceDetailClient.tsx"],
  "/services/social-media": ["src/app/services/social-media/page.tsx", "src/components/ServiceDetailClient.tsx"],
  "/services/digital-marketing": ["src/app/services/digital-marketing/page.tsx", "src/components/ServiceDetailClient.tsx"],
  "/services/photography": ["src/app/services/photography/page.tsx", "src/components/ServiceDetailClient.tsx"],
  "/services/aeo": ["src/app/services/aeo/page.tsx", ...AEO],
  "/services/aeo/chatgpt": ["src/app/services/aeo/[platform]/page.tsx", ...AEO],
  "/services/aeo/google-ai-overviews": ["src/app/services/aeo/[platform]/page.tsx", ...AEO],
  "/services/aeo/perplexity": ["src/app/services/aeo/[platform]/page.tsx", ...AEO],
  "/ai-visibility-snapshot": ["src/app/ai-visibility-snapshot/page.tsx"],
  "/services/med-spa-marketing": ["src/app/services/med-spa-marketing/page.tsx", "src/data/industries.ts", ...AEO],
  "/work": ["src/app/work/page.tsx", "src/data/caseStudies.ts"],
  "/work/towne-lake-grounds": ["src/app/work/[slug]/page.tsx", "src/data/caseStudies.ts"],
  "/work/gardening-thyme": ["src/app/work/[slug]/page.tsx", "src/data/caseStudies.ts"],
  "/work/novelli-pressure-washing": ["src/app/work/[slug]/page.tsx", "src/data/caseStudies.ts"],
  "/service-areas": ["src/app/service-areas/page.tsx", "src/data/serviceCities.ts", "src/data/cityGuides.ts"],
  "/service-areas/woodstock": ["src/app/service-areas/[city]/page.tsx", "src/data/cityGuides.ts", "src/components/CityMap.tsx"],
  "/service-areas/canton": ["src/app/service-areas/[city]/page.tsx", "src/data/cityGuides.ts", "src/components/CityMap.tsx"],
  "/faq": ["src/app/faq/page.tsx", "src/data/faqs.ts"],
  "/about": ["src/app/about/page.tsx", "src/components/EnhancedAboutHero.tsx", "src/components/EnhancedAboutSection.tsx", "src/components/AboutBusinessFocusSection.tsx"],
  "/about/facts": ["src/app/about/facts/page.tsx"],
  "/contact": ["src/app/contact/page.tsx"],
  "/blog": ["src/app/blog/page.tsx", "src/data/blogPosts.ts"],
  "/privacy-policy": ["src/app/privacy-policy/page.tsx"],
  // Service x city pages: one date per service, from its page, the shared
  // city/service data and the shared template.
  "/services/web-design/[city]": ["src/app/services/web-design/[city]/page.tsx", "src/data/serviceCities.ts", "src/data/cityGuides.ts", "src/components/ServiceCityClient.tsx"],
  "/services/seo/[city]": ["src/app/services/seo/[city]/page.tsx", "src/data/serviceCities.ts", "src/data/cityGuides.ts", "src/components/ServiceCityClient.tsx"],
  "/services/social-media/[city]": ["src/app/services/social-media/[city]/page.tsx", "src/data/serviceCities.ts", "src/data/cityGuides.ts", "src/components/ServiceCityClient.tsx"],
  "/services/digital-marketing/[city]": ["src/app/services/digital-marketing/[city]/page.tsx", "src/data/serviceCities.ts", "src/data/cityGuides.ts", "src/components/ServiceCityClient.tsx"],
};

// Calendar date in the business's own time zone (not UTC).
function today() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/New_York" });
}

function lastChanged(files) {
  const present = files.filter((f) => existsSync(f));
  if (present.length === 0) return null;
  const out = execFileSync("git", ["log", "-1", "--format=%cs", "--", ...present], { encoding: "utf8" }).trim();
  // Files not committed yet count as changed today.
  const dirty = execFileSync("git", ["status", "--porcelain", "--", ...present], { encoding: "utf8" }).trim();
  return dirty ? today() : out || today();
}

const dates = {};
for (const [route, files] of Object.entries(ROUTES)) {
  const d = lastChanged(files);
  if (d) dates[route] = d;
}

const outPath = "src/data/pageDates.json";
const next = JSON.stringify(dates, null, 2) + "\n";
const prev = existsSync(outPath) ? readFileSync(outPath, "utf8") : "";
writeFileSync(outPath, next);
console.log(prev === next ? "pageDates.json unchanged" : `pageDates.json updated (${Object.keys(dates).length} routes)`);
