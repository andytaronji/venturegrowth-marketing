import type { Metadata } from "next";
import Link from "next/link";
import EnhancedCTASection from "@/components/EnhancedCTASection";
import { CITIES, MATRIX_SERVICE_SLUGS, MATRIX_SERVICES } from "@/data/serviceCities";
import { getCityGuide } from "@/data/cityGuides";

const SITE = "https://www.digitalmosaicstudios.com";
const URL = `${SITE}/service-areas`;

export const metadata: Metadata = {
  title: "Service Areas | Metro Atlanta Web Design & Marketing — Digital Mosaic Studios",
  description:
    "Digital Mosaic Studios builds websites and runs marketing for businesses across metro Atlanta — Marietta, Atlanta, Woodstock, Roswell, Alpharetta, Kennesaw, Canton and Smyrna.",
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: URL,
    title: "Service Areas | Metro Atlanta Web Design & Marketing",
    description:
      "Where Digital Mosaic Studios works — web design, SEO, social and marketing across metro Atlanta.",
    siteName: "Digital Mosaic Studios",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export default function ServiceAreasPage() {
  const services = MATRIX_SERVICE_SLUGS.map((slug) => MATRIX_SERVICES[slug]).filter(Boolean);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Service Areas — Digital Mosaic Studios",
    url: URL,
    about: CITIES.map((c) => ({ "@type": "City", name: `${c.name}, GA` })),
  };

  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="bg-primary text-white">
        <div className="max-w-5xl mx-auto px-5 py-20 md:py-24 text-center">
          <p className="font-figtree font-semibold text-sm uppercase tracking-wider text-[#89CFF0]">Where we work</p>
          <h1 className="font-figtree font-black text-3xl md:text-5xl mt-3 tracking-tight text-white">
            Service Areas Across Metro Atlanta
          </h1>
          <p className="mt-5 text-lg text-white/85 max-w-2xl mx-auto">
            Based in Marietta, we build websites and run marketing for businesses throughout metro Atlanta. Pick your
            city to see the services we offer there.
          </p>
        </div>
      </section>

      {/* City grid */}
      <div className="max-w-6xl mx-auto px-5 py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CITIES.map((city) => (
            <div key={city.slug} className="rounded-xl border border-gray-200 bg-white p-6 shadow-subtle">
              <h2 className="font-figtree font-bold text-xl text-primary">{city.name}, GA</h2>
              <p className="text-sm text-gray-500 mt-0.5">{city.county}</p>
              <p className="text-gray-600 text-sm mt-3">
                Serving {city.name} — {city.blurb}
              </p>
              {getCityGuide(city.slug) && (
                <Link
                  href={`/service-areas/${city.slug}`}
                  className="inline-block mt-3 font-figtree text-sm font-bold text-[#0052a3] underline underline-offset-2 hover:text-primary"
                >
                  Marketing in {city.name}: our local guide →
                </Link>
              )}
              <ul className="mt-4 space-y-1.5">
                {services.map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      href={`/services/${svc.slug}/${city.slug}`}
                      className="text-accent hover:text-primary font-medium text-sm transition-colors"
                    >
                      {svc.name} in {city.name} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-500 text-sm mt-10 max-w-2xl mx-auto">
          Don&apos;t see your city? We serve the whole metro Atlanta area —{" "}
          <Link href="/contact" className="text-accent hover:text-primary font-medium">
            get in touch
          </Link>{" "}
          and we&apos;ll help.
        </p>
      </div>

      <EnhancedCTASection />
    </main>
  );
}
