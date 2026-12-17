import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EnhancedCTASection from "@/components/EnhancedCTASection";
import CityMap from "@/components/CityMap";
import { CITY_GUIDES, CITY_GUIDES_REVIEWED, CITY_GUIDES_REVIEWED_ISO, getCityGuide } from "@/data/cityGuides";
import { MATRIX_SERVICE_SLUGS, MATRIX_SERVICES, getCity } from "@/data/serviceCities";

const SITE = "https://www.digitalmosaicstudios.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return CITY_GUIDES.map((g) => ({ city: g.slug }));
}

export function generateMetadata({ params }: { params: { city: string } }): Metadata {
  const g = getCityGuide(params.city);
  if (!g) return {};
  const url = `${SITE}/service-areas/${g.slug}`;
  return {
    title: g.metaTitle,
    description: g.metaDescription,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_US", url, title: g.metaTitle, description: g.metaDescription, siteName: "Digital Mosaic Studios" },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  };
}

export default function CityGuidePage({ params }: { params: { city: string } }) {
  const g = getCityGuide(params.city);
  const city = getCity(params.city);
  if (!g || !city) notFound();
  const url = `${SITE}/service-areas/${g.slug}`;
  const services = MATRIX_SERVICE_SLUGS.map((s) => MATRIX_SERVICES[s]).filter(Boolean);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      url,
      name: g.metaTitle,
      description: g.metaDescription,
      dateModified: CITY_GUIDES_REVIEWED_ISO,
      about: { "@type": "City", name: `${g.name}, GA`, containedInPlace: { "@type": "AdministrativeArea", name: `${city.county}, Georgia` } },
      citation: g.sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: g.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-primary text-white">
        <div className="max-w-4xl mx-auto px-5 pt-24 pb-14 md:pt-28 md:pb-16 text-center">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap justify-center gap-x-2 font-figtree text-sm text-blue-100">
              <li><Link href="/" className="text-blue-100 hover:text-white underline-offset-2 hover:underline">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/service-areas" className="text-blue-100 hover:text-white underline-offset-2 hover:underline">Service Areas</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">{g.name}, GA</li>
            </ol>
          </nav>
          <h1 className="font-figtree font-black text-3xl md:text-5xl tracking-tight leading-tight text-white">{g.h1}</h1>
          <p className="font-figtree text-base md:text-lg text-blue-100 max-w-2xl mx-auto mt-5">{g.lead}</p>
          <div className="flex flex-wrap gap-3 justify-center mt-7">
            <Link href="/ai-visibility-snapshot" className="font-figtree font-semibold text-sm px-6 py-3 rounded-full bg-accent text-white hover:bg-light-accent hover:text-white transition-colors">
              Free AI visibility snapshot
            </Link>
            <Link href="/contact" className="font-figtree font-semibold text-sm px-6 py-3 rounded-full border border-white/40 text-white hover:bg-white/10 hover:text-white transition-colors">
              Book a free consultation
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-5 py-14 md:py-16">
        <p className="font-figtree text-xs text-gray-500">
          Last reviewed <time dateTime={CITY_GUIDES_REVIEWED_ISO}>{CITY_GUIDES_REVIEWED}</time>.
        </p>

        {g.sections.map((s) => (
          <section key={s.q} className="mt-10">
            <h2 className="font-figtree font-black text-2xl md:text-[28px] text-primary tracking-tight leading-snug">{s.q}</h2>
            <p className="font-figtree text-base md:text-lg text-gray-900 mt-3 leading-relaxed">{s.answer}</p>
            {s.bullets && (
              <ul className="mt-4 list-disc pl-5 flex flex-col gap-2">
                {s.bullets.map((b) => (
                  <li key={b} className="font-figtree text-[15px] text-gray-800 leading-relaxed">{b}</li>
                ))}
              </ul>
            )}
            {s.more?.map((m) => (
              <p key={m} className="font-figtree text-[15px] text-gray-700 mt-3 leading-relaxed">{m}</p>
            ))}
          </section>
        ))}

        <section className="mt-12">
          <h2 className="font-figtree font-black text-2xl md:text-[28px] text-primary tracking-tight">Where we work around {g.name}</h2>
          <div className="mt-5">
            <CityMap highlight={g.slug} />
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-figtree font-black text-2xl md:text-[28px] text-primary tracking-tight">Our services in {g.name}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
            {services.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}/${g.slug}`}
                className="group block bg-[#f6f9fd] border border-gray-200 rounded-xl px-5 py-4 hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <span className="font-figtree font-extrabold text-primary block">{svc.fullName} in {g.name}</span>
                <span className="font-figtree text-[13px] text-gray-600 block mt-1">{svc.valueLine}</span>
              </Link>
            ))}
            <Link
              href="/services/aeo"
              className="group block bg-[#f6f9fd] border border-gray-200 rounded-xl px-5 py-4 hover:shadow-lg hover:-translate-y-0.5 transition-all sm:col-span-2"
            >
              <span className="font-figtree font-extrabold text-primary block">AI search optimization</span>
              <span className="font-figtree text-[13px] text-gray-600 block mt-1">Get named when {g.name} customers ask ChatGPT, Google or Perplexity who to hire.</span>
            </Link>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="font-figtree font-black text-2xl md:text-[28px] text-primary tracking-tight">Common questions</h2>
          <div className="flex flex-col gap-3 mt-5">
            {g.faqs.map((f) => (
              <div key={f.q} className="bg-white border border-gray-200 rounded-xl px-5 py-4 shadow-sm">
                <h3 className="font-figtree font-extrabold text-base md:text-[17px] text-primary">{f.q}</h3>
                <p className="font-figtree text-sm text-gray-700 mt-2 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12 bg-[#f6f9fd] border border-gray-200 rounded-xl px-6 py-5">
          <h2 className="font-figtree font-extrabold text-lg text-primary">Nearby</h2>
          <p className="font-figtree text-sm text-gray-700 mt-2">
            {g.neighbors.map((n, i) => {
              const ng = getCityGuide(n);
              return ng ? (
                <span key={n}>
                  {i > 0 && " · "}
                  <Link href={`/service-areas/${ng.slug}`} className="text-[#0052a3] underline underline-offset-2">Marketing for {ng.name}, GA businesses</Link>
                </span>
              ) : null;
            })}
            {" · "}
            <Link href="/service-areas" className="text-[#0052a3] underline underline-offset-2">All service areas</Link>
          </p>
        </section>

        <section className="mt-12 border-t border-gray-200 pt-8">
          <h2 className="font-figtree font-extrabold text-lg text-primary">Sources</h2>
          <ol className="mt-3 list-decimal pl-5 flex flex-col gap-1.5">
            {g.sources.map((s) => (
              <li key={s.url} className="font-figtree text-sm text-gray-700">
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[#0052a3] underline underline-offset-2 hover:text-primary">{s.title}</a>{" "}
                <span className="text-gray-600">({s.publisher})</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <EnhancedCTASection
        title={`Grow your ${g.name} business`}
        description={`Websites, local SEO and AI search for ${g.name}, GA businesses. Start with a free AI visibility snapshot or a free consultation.`}
        buttons={[
          { text: "Get a Free AI Snapshot", href: "/ai-visibility-snapshot", variant: "primary" },
          { text: "Book a Free Consultation", href: "/contact", variant: "secondary" },
        ]}
      />
    </div>
  );
}
