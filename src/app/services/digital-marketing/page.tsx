import { Metadata } from "next";
import ServiceDetailClient, { ServiceContent } from "@/components/ServiceDetailClient";

export const metadata: Metadata = {
  title: "Digital Marketing Strategy | Atlanta & Marietta, GA | Digital Mosaic Studios",
  description: "Strategy-first digital marketing for metro-Atlanta businesses — a roadmap tying your website, SEO, content, and social together, then the team to execute it. Free consultation.",
  keywords: "digital marketing agency atlanta, digital marketing marietta ga, marketing strategy atlanta, small business marketing atlanta, marketing consultant georgia",
  alternates: { canonical: "https://www.digitalmosaicstudios.com/services/digital-marketing" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.digitalmosaicstudios.com/services/digital-marketing",
    title: "Digital Marketing Strategy | Digital Mosaic Studios",
    description: "Strategy-first digital marketing — a roadmap that ties every channel together, plus the team to execute it. Serving Atlanta, Marietta, and all of Georgia.",
    siteName: "Digital Mosaic Studios",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

const content: ServiceContent = {
  name: "Digital Marketing",
  badge: "Digital Marketing Strategy",
  heroTitle: "A Marketing Plan That",
  heroAccent: "Actually Fits Together",
  heroDescription:
    "We start with strategy — a clear digital roadmap for how your website, SEO, content, and social work together and compound over time — then we execute it.",
  featuresHeading: "Strategy First, Then Execution",
  featuresIntro:
    "Most agencies sell you a tactic. We start with the plan, so every dollar you spend pulls in the same direction.",
  features: [
    { icon: "map", title: "Digital Strategy Roadmap", description: "A clear plan for how each piece of your marketing fits together and grows over time — the differentiator we lead with on every engagement." },
    { icon: "search", title: "Website & SEO Audits", description: "An honest look at where you stand now — what's working, what's leaking, and where the fastest wins are." },
    { icon: "palette", title: "Content Creation", description: "Content built to the plan — for your site, search, and social — not one-off posts with no throughline." },
    { icon: "chart", title: "Marketing Analysis", description: "We read the data and draw conclusions that move the business forward, then adjust the plan as results come in." },
  ],
  includedHeading: "What's Included",
  includedIntro: "Shaped around your goals in a free consultation — the mix is yours, not a fixed package.",
  included: [
    "A digital-strategy roadmap tailored to your goals",
    "Website and SEO audits",
    "Content strategy and creation",
    "Social and channel planning",
    "Marketing analysis and reporting",
    "Coordination across web, SEO, and social",
    "Organic and paid options depending on budget",
    "Clear priorities and next steps you can act on",
  ],
  whyHeading: "Why Strategy First",
  whyParagraphs: [
    "It's easy to spend money on marketing and have no idea what worked. That usually happens when the pieces — site, SEO, content, ads, social — are run in isolation, each with its own goal.",
    "We map the whole picture first: what you're trying to achieve, who you're trying to reach, and how each channel supports the others. Then the execution has a point.",
    "You get both the plan and the hands to carry it out, from one team — so nothing falls through the cracks between 'strategy' and 'doing the work.'",
  ],
  stats: [
    { stat: "Strategy", label: "Plan comes first" },
    { stat: "1 team", label: "Plan + execution" },
    { stat: "Data", label: "Decisions, not guesses" },
    { stat: "Local", label: "Metro-Atlanta focus" },
  ],
  ctaTitle: "Ready for Marketing With a Plan Behind It?",
  ctaDescription:
    "One roadmap, one team, every channel pulling together. Serving Marietta, Atlanta, and all of Georgia. Book a free consultation to map it out.",
  faqs: [
    { q: "What does digital marketing include?", a: "A profit-first strategy plus the channels that fit — most often Google Ads built around keywords with proven search volume, paired with tracking so you can see what is working." },
    { q: "How much should I budget for ads?", a: "Enough to test real demand without overspending — we decide with a profit-first lens and scope a budget to your goals on a call. You control the spend." },
    { q: "Do you manage Google Ads for me?", a: "Yes — keyword research (every term checked for real search volume), campaign setup, and ongoing management, all tied to profitable outcomes." },
    { q: "How do you measure results?", a: "Analytics and conversion tracking — so we judge campaigns on real leads and actions, not vanity metrics." },
    { q: "Is it a long-term contract?", a: "No — month-to-month. Adjust or stop anytime." },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Digital Marketing Strategy",
  serviceType: "Digital Marketing",
  description:
    "Strategy-first digital marketing: a tailored digital roadmap tying together website, SEO, content, and social, plus the team to execute it. Serving Atlanta, Marietta, and all of Georgia.",
  url: "https://www.digitalmosaicstudios.com/services/digital-marketing",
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

export default function DigitalMarketingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceDetailClient content={content} />
    </>
  );
}
