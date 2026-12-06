import { Metadata } from "next";
import ServiceDetailClient, { ServiceContent } from "@/components/ServiceDetailClient";

export const metadata: Metadata = {
  title: "Social Media Marketing | Atlanta & Marietta, GA | Digital Mosaic Studios",
  description: "Original, on-brand social content and full account management for metro-Atlanta businesses — from a few posts a month to fully managed. Free consultation.",
  keywords: "social media marketing atlanta, social media management marietta ga, content creation atlanta, small business social media georgia",
  alternates: { canonical: "https://www.digitalmosaicstudios.com/services/social-media" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.digitalmosaicstudios.com/services/social-media",
    title: "Social Media Marketing | Digital Mosaic Studios",
    description: "Original, on-brand social content and management for metro-Atlanta businesses. Serving Atlanta, Marietta, and all of Georgia.",
    siteName: "Digital Mosaic Studios",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

const content: ServiceContent = {
  name: "Social Media",
  badge: "Social Media Marketing",
  heroTitle: "Social That Sounds Like You",
  heroAccent: "and Shows Up Every Week",
  heroDescription:
    "From a steady stream of original posts to full account management, we keep your brand active, on-message, and in front of your local audience.",
  featuresHeading: "How We Approach Social",
  featuresIntro:
    "Consistency and a real voice beat going viral once. We focus on showing up well, every week.",
  features: [
    { icon: "palette", title: "Original Content", description: "Posts created for you — written and designed in your brand's voice and look, not recycled stock filler." },
    { icon: "megaphone", title: "Consistent Presence", description: "A steady posting rhythm keeps you visible and credible, so customers see an active business when they check you out." },
    { icon: "target", title: "Local Audience Focus", description: "Content aimed at the metro-Atlanta customers you actually want — not vanity metrics from the other side of the country." },
    { icon: "chart", title: "Clear Reporting", description: "Plain-English updates on what's landing, so the content keeps getting sharper over time." },
  ],
  includedHeading: "Packages That Scale With You",
  includedIntro:
    "Start with a set number of posts a month and scale up to full management — the right fit confirmed in your consultation.",
  included: [
    "A set number of original posts created each month",
    "Content written and designed in your brand voice",
    "A consistent posting schedule (about one post a week to start)",
    "Scales up to full account management",
    "We handle the posting and community engagement for you",
    "Content aligned with your wider marketing and SEO",
    "Plain-English performance reporting",
    "Pricing scoped to your package in a free consultation",
  ],
  whyHeading: "Why Consistency Wins",
  whyParagraphs: [
    "Most small businesses start strong on social, then go quiet when work gets busy. An abandoned profile can do more harm than none at all — it signals a business that may not still be active.",
    "We take it off your plate. Whether that's a few strong posts a month or fully running your accounts, the goal is the same: a presence that's consistent, on-brand, and pointed at the customers you want.",
    "And because social ties into your website and SEO, every post is part of one coordinated effort rather than a silo.",
  ],
  stats: [
    { stat: "Original", label: "No stock filler" },
    { stat: "Weekly", label: "Consistent cadence" },
    { stat: "Local", label: "Audience focus" },
    { stat: "Scales", label: "Posts → full mgmt" },
  ],
  ctaTitle: "Ready to Show Up Consistently?",
  ctaDescription:
    "Original, on-brand content aimed at your local audience. Serving Marietta, Atlanta, and all of Georgia. Book a free consultation to find the right package.",
  faqs: [
    { q: "What is included in social media management?", a: "Packages start with a set number of original posts created and delivered for you each month (about one a week) and scale up to full account management where we handle posting and engagement. We confirm the right fit on a call." },
    { q: "Do you create the content, or do I?", a: "We do — original posts, on-brand graphics, and captions written for you. You just approve. If you have photos or ideas, we will use them." },
    { q: "Which platforms do you cover?", a: "The ones that actually fit your business and audience — commonly Instagram, Facebook, and others. We focus effort where your customers are, not everywhere at once." },
    { q: "Is it a long-term contract?", a: "No — social media is month-to-month. Adjust or stop anytime." },
    { q: "How much does social media cost?", a: "It depends on the package — from a set number of posts per month up to full management. We confirm pricing for your needs on a quick free call." },
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Social Media Marketing",
  serviceType: "Social Media Marketing",
  description:
    "Original, on-brand social media content creation and account management for small and local businesses — from a set number of posts per month to fully managed accounts. Serving Atlanta, Marietta, and all of Georgia.",
  url: "https://www.digitalmosaicstudios.com/services/social-media",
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

export default function SocialMediaPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceDetailClient content={content} />
    </>
  );
}
