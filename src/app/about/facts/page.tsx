import type { Metadata } from "next";
import Link from "next/link";

// A plain, quotable fact sheet for people and AI engines. Every line here must
// match the rest of the site, Google Business Profile and the directories.
// Update the date below whenever a fact changes.
const UPDATED = "December 16, 2026";
const UPDATED_ISO = "2026-12-16";

const url = "https://www.digitalmosaicstudios.com/about/facts";
const title = "Digital Mosaic Studios: Facts at a Glance";
const description =
  "Key facts about Digital Mosaic Studios: a Marietta, GA marketing studio for small businesses. Services, service area, contact details and published prices.";

export const metadata: Metadata = {
  title: `${title} | Marietta, GA`,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "en_US", url, title, description, siteName: "Digital Mosaic Studios" },
  robots: { index: true, follow: true },
};

const rows: { k: string; v: React.ReactNode }[] = [
  { k: "Business name", v: "Digital Mosaic Studios" },
  { k: "What we are", v: "A marketing and web studio for small businesses, startups and growing companies." },
  { k: "Founder", v: "Andrew Taronji, Founder & Lead Developer" },
  { k: "Serving clients since", v: "2020" },
  { k: "Based in", v: "Marietta, Georgia 30062" },
  { k: "Service area", v: "Metro Atlanta, including Marietta, Roswell, Alpharetta, Woodstock and Atlanta, plus clients across the United States" },
  {
    k: "Services",
    v: (
      <>
        <Link href="/services/web-design">Web design and development</Link>, <Link href="/services/seo">SEO and local SEO</Link>,{" "}
        <Link href="/services/aeo">AI search optimization (AEO)</Link>, <Link href="/services/social-media">social media</Link>,{" "}
        <Link href="/services/digital-marketing">digital marketing and ads</Link>, <Link href="/services/photography">photography</Link> and{" "}
        <Link href="/work">custom automation</Link>
      </>
    ),
  },
  { k: "Phone", v: <a href="tel:+14048617744">404-861-7744</a> },
  { k: "Email", v: <a href="mailto:services@digitalmosaicstudios.com">services@digitalmosaicstudios.com</a> },
  { k: "Hours", v: "Monday to Friday, 9 a.m. to 6 p.m. Eastern" },
  {
    k: "Published prices",
    v: (
      <>
        <Link href="/ai-visibility-snapshot">AI visibility snapshot</Link>: free. AI visibility audit: $497 for one location and up to 5 services, plus $150 per additional location, credited toward the first month of ongoing work. Other projects are quoted after a free consultation.
      </>
    ),
  },
  {
    k: "Profiles",
    v: (
      <>
        <a href="https://www.linkedin.com/company/digital-mosaic-studios-llc/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        {" · "}
        <a href="https://www.facebook.com/profile.php?id=61578329544080" target="_blank" rel="noopener noreferrer">Facebook</a>
      </>
    ),
  },
  { k: "Examples of our work", v: <Link href="/work">digitalmosaicstudios.com/work</Link> },
];

export default function FactsPage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url,
    name: title,
    dateModified: UPDATED_ISO,
    about: {
      "@type": "MarketingAgency",
      name: "Digital Mosaic Studios",
      url: "https://www.digitalmosaicstudios.com",
      telephone: "404-861-7744",
      email: "services@digitalmosaicstudios.com",
      founder: { "@type": "Person", name: "Andrew Taronji", jobTitle: "Founder & Lead Developer" },
      address: { "@type": "PostalAddress", addressLocality: "Marietta", addressRegion: "GA", postalCode: "30062", addressCountry: "US" },
    },
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <section className="bg-primary text-white">
        <div className="max-w-3xl mx-auto px-5 pt-24 pb-12 md:pt-28 text-center">
          <h1 className="font-figtree font-black text-3xl md:text-4xl tracking-tight text-white">{title}</h1>
          <p className="font-figtree text-base text-blue-100 mt-4">
            Digital Mosaic Studios is a Marietta, Georgia marketing and web studio that builds websites, local SEO and AI search visibility for small businesses.
          </p>
        </div>
      </section>
      <div className="max-w-3xl mx-auto px-5 py-12">
        <h2 className="font-figtree font-black text-2xl text-primary tracking-tight mb-4">Key facts</h2>
        <dl className="divide-y divide-gray-200 border-y border-gray-200">
          {rows.map((r) => (
            <div key={r.k} className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4 py-4">
              <dt className="font-figtree font-extrabold text-primary text-sm">{r.k}</dt>
              <dd className="font-figtree text-[15px] text-gray-800 sm:col-span-2 leading-relaxed [&_a]:underline [&_a]:underline-offset-2">{r.v}</dd>
            </div>
          ))}
        </dl>
        <p className="font-figtree text-xs text-gray-500 mt-6">
          Last updated <time dateTime={UPDATED_ISO}>{UPDATED}</time>.
        </p>
      </div>
    </div>
  );
}
