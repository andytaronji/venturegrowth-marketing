import { Metadata } from "next";
import ServiceDetailClient, { ServiceContent } from "@/components/ServiceDetailClient";

export const metadata: Metadata = {
  title: "SEO & Local SEO Services | Atlanta & Marietta, GA | Digital Mosaic Studios",
  description: "Local SEO and answer-engine optimization (AEO) that get your business found in Google, the map pack, and AI answers. Serving Atlanta, Marietta & Georgia. Free consultation.",
  keywords: "seo company atlanta, local seo atlanta, seo services atlanta, seo marietta ga, answer engine optimization, aeo, small business seo georgia",
  alternates: { canonical: "https://www.digitalmosaicstudios.com/services/seo" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.digitalmosaicstudios.com/services/seo",
    title: "SEO & Local SEO Services | Digital Mosaic Studios",
    description: "Local SEO and AEO that get you found in Google, the map pack, and AI answers. Serving Atlanta, Marietta, and all of Georgia.",
    siteName: "Digital Mosaic Studios",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

const content: ServiceContent = {
  name: "SEO",
  badge: "Search Engine Optimization",
  heroTitle: "Get Found When Customers",
  heroAccent: "Search in Atlanta",
  heroDescription:
    "Local SEO and answer-engine optimization that put your business in front of the people already searching for what you do — in the map pack, in Google, and in AI answers.",
  featuresHeading: "How We Build Visibility",
  featuresIntro:
    "Durable rankings come from doing the fundamentals well, not chasing tricks. Here's where we focus.",
  features: [
    { icon: "map", title: "Local SEO", description: "Google Business Profile, service-area pages, and local signals so you show up in the map pack and 'near me' searches across metro Atlanta." },
    { icon: "sparkles", title: "Answer-Engine Optimization", description: "We structure content as clear questions and answers with schema, so AI tools and featured snippets can surface and cite your business — our own specialty." },
    { icon: "code", title: "Technical SEO", description: "Clean site structure, fast performance, mobile-first design, and proper structured data — the foundation rankings are built on." },
    { icon: "chart", title: "Content & Reporting", description: "Useful, search-aligned content plus plain-English reports on traffic, rankings, and leads so you always see what's working." },
  ],
  includedHeading: "What's Included",
  includedIntro: "Scoped to your market and goals in a free consultation.",
  included: [
    "Google Business Profile optimization",
    "Local service-area and service × city pages",
    "Keyword and competitor research",
    "On-page SEO: titles, headings, metadata, internal links",
    "Technical SEO and Core Web Vitals",
    "Structured data and AEO formatting for AI search",
    "Search Console and Analytics setup and monitoring",
    "Plain-English reporting on traffic, rankings, and leads",
  ],
  whyHeading: "Honest Expectations",
  whyParagraphs: [
    "SEO compounds over months, not days. Most sites see meaningful movement over roughly three to six months as pages get indexed and authority builds — faster on lower-competition local terms, slower on competitive ones.",
    "No one can guarantee specific rankings, and anyone who does is selling you something. What we can do is prioritize the winnable local searches first, so progress shows up sooner and the work pays for itself over time.",
    "You'll always know what we're doing and why — and you'll see it in the reports.",
  ],
  stats: [
    { stat: "Local", label: "Map-pack focus" },
    { stat: "AEO", label: "Built for AI search" },
    { stat: "3–6 mo", label: "Typical runway" },
    { stat: "Clear", label: "Plain reporting" },
  ],
  ctaTitle: "Ready to Get Found by the Right Customers?",
  ctaDescription:
    "Local SEO and AEO built to win the searches that actually bring you business. Serving Marietta, Atlanta, and all of Georgia. Book a free consultation.",
  faqs: [
    { q: "How long until SEO starts working?", a: "SEO compounds over months, not days — most sites see meaningful movement over roughly three to six months as pages get indexed and authority builds. Lower-competition local terms move faster. No one can honestly guarantee specific rankings." },
    { q: "What does local SEO include?", a: "Service-plus-city pages targeting real local demand, a complete and optimized Google Business Profile for the map pack, and technical SEO — site speed, clean structure, and schema." },
    { q: "Do you guarantee first-page rankings?", a: "No — and be cautious of anyone who does. We prioritize the winnable local searches first so progress shows up sooner, and we build durable authority rather than chasing shortcuts." },
    { q: "Is SEO a long-term contract?", a: "No. SEO is month-to-month — you can adjust or stop anytime. We would rather earn your business each month than lock you in." },
    { q: "SEO or Google Ads — which do I need?", a: "Ads bring traffic immediately but stop when you stop paying; SEO builds compounding, long-term visibility. Many businesses start with ads for quick leads while SEO grows. We will help you decide on a call." },
  ],
  visual: { src: "/work/novelli.jpg", alt: "Client site Digital Mosaic Studios optimizes for search", caption: "A client site we build and optimize to rank" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "SEO & Local SEO Services",
  serviceType: "Search Engine Optimization",
  description:
    "Local SEO and answer-engine optimization (AEO) that help businesses get found in Google, the local map pack, and AI answer engines. Serving Atlanta, Marietta, and all of Georgia.",
  url: "https://www.digitalmosaicstudios.com/services/seo",
  provider: {
    "@type": "Organization",
    name: "Digital Mosaic Studios",
    url: "https://www.digitalmosaicstudios.com",
    telephone: "404-861-7744",
    email: "services@digitalmosaicstudios.com",
    areaServed: [
      { "@type": "City", name: "Atlanta" },
      { "@type": "City", name: "Marietta" },
      { "@type": "State", name: "Georgia" },
    ],
  },
};

export default function SeoPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceDetailClient content={content} />
    </>
  );
}
