import Link from "next/link";
import EnhancedCTASection from "@/components/EnhancedCTASection";
import { MATRIX_SERVICES, MATRIX_SERVICE_SLUGS, type MatrixCity, type MatrixService } from "@/data/serviceCities";
import { getCityGuide } from "@/data/cityGuides";

/* Server-rendered, presentational. Localized per city so each page is unique, not a city-name swap. */
export default function ServiceCityClient({ service, city }: { service: MatrixService; city: MatrixCity }) {
  const guide = getCityGuide(city.slug);
  const siblings = MATRIX_SERVICE_SLUGS.filter((s) => s !== service.slug).map((s) => MATRIX_SERVICES[s]).filter(Boolean);
  return (
    <div className="relative min-h-screen overflow-hidden bg-dark-solid">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-16 h-16 bg-white opacity-3 rounded-full blur-xl" />
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-accent opacity-8 rounded-full blur-2xl" />
        <div className="absolute top-1/2 right-1/3 w-12 h-12 bg-white opacity-4 rounded-full blur-lg" />
        <div className="absolute bottom-1/2 left-1/3 w-20 h-20 bg-light-accent opacity-6 rounded-full blur-xl" />
      </div>

      <div className="relative z-10">
        {/* HERO */}
        <section className="relative text-white min-h-[85vh] flex items-center justify-center overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <div className="absolute top-20 right-10 w-32 h-32 bg-accent opacity-10 rounded-full blur-2xl" />
            <div className="absolute bottom-20 left-10 w-40 h-40 bg-light-accent opacity-5 rounded-full blur-3xl" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
            <nav aria-label="Breadcrumb" className="flex justify-center mb-8">
              <ol className="flex flex-wrap justify-center items-center gap-x-2 text-sm text-white/60 font-figtree">
                <li><Link href="/" className="hover:text-white transition-colors duration-200" style={{ color: "inherit" }}>Home</Link></li>
                <li><span className="mx-1">/</span></li>
                <li><Link href="/services" className="hover:text-white transition-colors duration-200" style={{ color: "inherit" }}>Services</Link></li>
                <li><span className="mx-1">/</span></li>
                <li><Link href={`/services/${service.slug}`} className="hover:text-white transition-colors duration-200" style={{ color: "inherit" }}>{service.name}</Link></li>
                <li><span className="mx-1">/</span></li>
                <li className="text-white/90">{city.name}</li>
              </ol>
            </nav>

            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-figtree font-semibold tracking-widest uppercase text-accent border border-accent/40 rounded-full bg-accent/10">
              {city.name}, GA
            </span>

            <h1 className="font-figtree text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight" style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}>
              {service.fullName}
              <span className="block text-accent mt-2">in {city.name}, Georgia</span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-white font-figtree font-medium max-w-3xl mx-auto leading-relaxed mb-10" style={{ textShadow: "0 1px 3px rgba(0,0,0,0.3)" }}>
              {service.valueLine} Serving {city.name} and nearby {city.nearby.join(", ")}.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link href="/contact" className="px-8 py-4 font-figtree font-semibold rounded-full bg-accent text-white hover:bg-light-accent transition-all duration-200 transform hover:scale-105 shadow-button hover:shadow-button-hover text-base" style={{ color: "#ffffff" }}>
                Book a Free Consultation
              </Link>
              <Link href={`/services/${service.slug}`} className="px-8 py-4 font-figtree font-semibold rounded-full bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary transition-all duration-200 transform hover:scale-105 text-base" style={{ color: "#ffffff" }}>
                All {service.name} Details
              </Link>
            </div>
          </div>
        </section>

        {/* SERVING {CITY} */}
        <section className="section-padding px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-luxury overflow-hidden">
              <div className="gradient-border-card-content">
                <div className="p-8 md:p-12">
                  <div className="grid md:grid-cols-5 gap-10 items-start">
                    <div className="md:col-span-3">
                      <h2 className="font-figtree text-2xl sm:text-3xl font-bold text-white mb-5" style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}>
                        {service.name} for {city.name} Businesses
                      </h2>
                      <p className="text-white/80 font-figtree text-base leading-relaxed mb-4">
                        Digital Mosaic Studios is based in Marietta and works with businesses in {city.name} — {city.blurb} We serve {city.name} and the surrounding {city.county} area, including {city.nearby.join(", ")}, and the greater metro Atlanta region.
                      </p>
                      <p className="text-white/80 font-figtree text-base leading-relaxed">
                        {service.localAngle}
                      </p>
                      {guide && (
                        <p className="text-white/80 font-figtree text-base leading-relaxed mt-4">
                          {guide.matrixNote}{" "}
                          <Link href={`/service-areas/${guide.slug}`} className="underline underline-offset-2" style={{ color: "#89CFF0" }}>
                            Read our {city.name} guide
                          </Link>
                          .
                        </p>
                      )}
                    </div>
                    <div className="md:col-span-2">
                      <h3 className="font-figtree font-semibold text-white text-lg mb-4" style={{ textShadow: "0 1px 2px rgba(0,0,0,0.2)" }}>
                        What we do
                      </h3>
                      <ul className="space-y-3">
                        {service.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mt-0.5 flex-shrink-0 text-accent" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span className="font-figtree text-sm text-white/85">{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-10">
                    <h3 className="font-figtree font-semibold text-white text-base mb-3">More for {city.name} businesses</h3>
                    <ul className="flex flex-wrap gap-2">
                      {siblings.map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${s.slug}/${city.slug}`}
                            className="inline-block font-figtree text-sm px-4 py-2 rounded-full border border-white/25 text-white hover:bg-white/10"
                            style={{ color: "#fff" }}
                          >
                            {s.name} in {city.name}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link
                          href="/services/aeo"
                          className="inline-block font-figtree text-sm px-4 py-2 rounded-full border border-white/25 text-white hover:bg-white/10"
                          style={{ color: "#fff" }}
                        >
                          AI search (AEO)
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <p className="text-white/70 font-figtree text-sm mt-8">
                    Every engagement is scoped to your goals and budget in a free consultation.{" "}
                    <Link href={`/services/${service.slug}`} className="underline underline-offset-2" style={{ color: "#89CFF0" }}>See full {service.name} details</Link>, or{" "}
                    <Link href="/contact" className="underline underline-offset-2" style={{ color: "#89CFF0" }}>start the conversation</Link>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <EnhancedCTASection
          title={`Ready to Grow Your ${city.name} Business?`}
          description={`${service.fullName} for ${city.name} and the greater metro Atlanta area. Book a free consultation to talk through your goals.`}
          buttons={[
            { text: "Book Your Free Consultation", href: "/contact", variant: "primary" },
            { text: `All ${service.name} Details`, href: `/services/${service.slug}`, variant: "secondary" },
          ]}
        />
      </div>
    </div>
  );
}
