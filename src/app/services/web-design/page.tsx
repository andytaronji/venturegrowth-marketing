import { Metadata } from "next";
import ServiceDetailClient, { ServiceContent } from "@/components/ServiceDetailClient";

export const metadata: Metadata = {
  title: "Web Design & Development | Atlanta & Marietta, GA | Digital Mosaic Studios",
  description: "Custom, fast, mobile-first websites built on Next.js & React — designed to rank and convert. Serving Atlanta, Marietta, and all of Georgia. Free consultation.",
  keywords: "web design atlanta, web design marietta ga, website development atlanta, custom website design georgia, next.js web design, small business website atlanta",
  alternates: { canonical: "https://www.digitalmosaicstudios.com/services/web-design" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.digitalmosaicstudios.com/services/web-design",
    title: "Web Design & Development | Digital Mosaic Studios",
    description: "Custom, fast, mobile-first websites built to rank and convert. Serving Atlanta, Marietta, and all of Georgia.",
    siteName: "Digital Mosaic Studios",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

const content: ServiceContent = {
  name: "Web Design",
  badge: "Web Design & Development",
  heroTitle: "Custom Websites for",
  heroAccent: "Metro Atlanta Businesses",
  heroDescription:
    "Fast, mobile-first websites built on modern frameworks like Next.js and React — designed to rank, load quickly, and turn visitors into customers.",
  featuresHeading: "What Makes Our Websites Different",
  featuresIntro:
    "We don't hand you a template. Every build is designed around how your customers actually search and decide.",
  features: [
    { icon: "code", title: "Built on Modern Frameworks", description: "Next.js and React under the hood — fast, secure, and flexible, with clean code that search engines and users both reward." },
    { icon: "bolt", title: "Fast by Default", description: "Speed is both a ranking factor and a conversion factor. We build for quick loads and strong Core Web Vitals from the first line of code." },
    { icon: "mobile", title: "Mobile-First", description: "Most of your visitors are on a phone. Every layout is designed to look and work great on mobile before it scales up to desktop." },
    { icon: "search", title: "SEO Built In", description: "Clean structure, proper headings, metadata, and schema from day one — so your site is ready to be found, not retrofitted later." },
  ],
  includedHeading: "What's Included",
  includedIntro: "A straightforward build, scoped to what your business actually needs.",
  included: [
    "Custom design in your brand's look and voice",
    "Mobile-first, responsive layouts",
    "SEO-ready structure, metadata, and schema",
    "Fast performance and strong Core Web Vitals",
    "Contact forms and clear calls to action",
    "Google Analytics & Search Console setup",
    "Static or dynamic builds — priced by page and complexity",
    "Optional hosting, domain, and email setup",
    "Optional ongoing updates and maintenance",
    "A release option so the site, content, and domain can be yours outright",
  ],
  whyHeading: "Why It Matters",
  whyParagraphs: [
    "For most local businesses, your website is the first impression — and often the deciding one. A slow, dated, or hard-to-find site quietly costs you customers every day.",
    "We build sites that are fast, findable, and clear, so the people already searching for what you do can actually find you and know what to do next.",
    "And because the site runs on modern, maintainable code, it's an asset you can grow — not something you'll need to rebuild from scratch in two years.",
  ],
  stats: [
    { stat: "Next.js", label: "Modern framework" },
    { stat: "Mobile", label: "First by design" },
    { stat: "SEO", label: "Built in" },
    { stat: "Yours", label: "Own it outright" },
  ],
  ctaTitle: "Ready for a Website That Works as Hard as You Do?",
  ctaDescription:
    "Fast, findable, and built around your customers. Serving Marietta, Atlanta, and all of Georgia. Book a free consultation to scope your project.",
  faqs: [
    { q: "How much does a website cost?", a: "Websites are priced per page and by complexity — a simple static page costs less than a dynamic one with booking, forms, or custom features. We scope the exact price on a quick free call, so you only pay for what your business needs." },
    { q: "How long does it take to build?", a: "A focused small-business site can come together in about a week; larger or more custom builds take longer. We set a clear timeline for your project during the free consultation." },
    { q: "What do you build websites with?", a: "Next.js and React — modern, fast, and maintainable. Clean code that loads quickly, works great on mobile, and that search engines reward." },
    { q: "Do I have to sign a long-term contract?", a: "No long-term lock-in. Builds run on a simple agreement with a 50% deposit (plus any materials) to start. Ongoing services like hosting or SEO are month-to-month — adjust or stop anytime." },
    { q: "Will my site actually show up on Google?", a: "Yes — SEO is built in from day one (clean structure, metadata, schema), and we can add local pages so you show up for the towns and services you want. SEO compounds over roughly three to six months." },
  ],
  visual: { src: "/work/towne-lake.jpg", alt: "Website designed and built by Digital Mosaic Studios", caption: "A site we designed & built — Towne Lake Grounds Co." },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Web Design & Development",
  serviceType: "Web Design & Development",
  description:
    "Custom, fast, mobile-first website design and development built on Next.js and React — designed to rank in search and convert visitors. Serving Atlanta, Marietta, and all of Georgia.",
  url: "https://www.digitalmosaicstudios.com/services/web-design",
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

export default function WebDesignPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceDetailClient content={content} />
    </>
  );
}
