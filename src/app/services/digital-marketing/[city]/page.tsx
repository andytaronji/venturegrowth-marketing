import { Metadata } from "next";
import { notFound } from "next/navigation";
import ServiceCityClient from "@/components/ServiceCityClient";
import { CITIES, getCity, getMatrixService } from "@/data/serviceCities";

const SERVICE_SLUG = "digital-marketing";
const SITE = "https://www.digitalmosaicstudios.com";

export function generateStaticParams() {
  return CITIES.map((c) => ({ city: c.slug }));
}

export function generateMetadata({ params }: { params: { city: string } }): Metadata {
  const city = getCity(params.city);
  const service = getMatrixService(SERVICE_SLUG);
  if (!city || !service) return {};
  const url = `${SITE}/services/${SERVICE_SLUG}/${city.slug}`;
  const title = `${service.fullName} in ${city.name}, GA | Digital Mosaic Studios`;
  const description = `${service.valueLine} Serving ${city.name}, ${city.county}, and metro Atlanta. Free consultation.`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", locale: "en_US", url, title, description, siteName: "Digital Mosaic Studios" },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  };
}

export default function Page({ params }: { params: { city: string } }) {
  const city = getCity(params.city);
  const service = getMatrixService(SERVICE_SLUG);
  if (!city || !service) notFound();
  const url = `${SITE}/services/${SERVICE_SLUG}/${city.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.fullName} in ${city.name}, GA`,
    serviceType: service.fullName,
    description: `${service.valueLine} Serving ${city.name}, ${city.county}, and the greater metro Atlanta area.`,
    url,
    provider: {
      "@type": "Organization",
      name: "Digital Mosaic Studios",
      url: SITE,
      telephone: "404-861-7744",
      email: "infodigitalmosaicstudios@gmail.com",
    },
    areaServed: [
      { "@type": "City", name: `${city.name}, GA` },
      { "@type": "City", name: "Atlanta" },
      { "@type": "State", name: "Georgia" },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceCityClient service={service} city={city} />
    </>
  );
}
