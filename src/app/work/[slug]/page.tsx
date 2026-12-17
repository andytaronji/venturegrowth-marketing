import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import EnhancedCTASection from "@/components/EnhancedCTASection";
import { CASE_STUDIES, getCaseStudy } from "@/data/caseStudies";

const SITE = "https://www.digitalmosaicstudios.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCaseStudy(params.slug);
  if (!c) return {};
  const url = `${SITE}/work/${c.slug}`;
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: url },
    openGraph: { type: "article", locale: "en_US", url, title: c.metaTitle, description: c.metaDescription, siteName: "Digital Mosaic Studios", images: [{ url: `${SITE}${c.image}` }] },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  };
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const c = getCaseStudy(params.slug);
  if (!c) notFound();
  const url = `${SITE}/work/${c.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: c.h1,
    description: c.metaDescription,
    url,
    image: `${SITE}${c.image}`,
    dateModified: c.updatedISO,
    author: { "@type": "Organization", name: "Digital Mosaic Studios", url: SITE },
    publisher: { "@type": "Organization", name: "Digital Mosaic Studios", url: SITE },
    about: { "@type": "Organization", name: c.name },
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="bg-primary text-white">
        <div className="max-w-4xl mx-auto px-5 pt-24 pb-12 md:pt-28 text-center">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap justify-center gap-x-2 font-figtree text-sm text-blue-100">
              <li><Link href="/" className="text-blue-100 hover:text-white hover:underline underline-offset-2">Home</Link></li>
              <li aria-hidden="true">/</li>
              <li><Link href="/work" className="text-blue-100 hover:text-white hover:underline underline-offset-2">Our Work</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-white">{c.name}</li>
            </ol>
          </nav>
          <span className="inline-block font-figtree text-[11px] font-extrabold tracking-widest uppercase text-white bg-accent px-3 py-1 rounded-md">
            Case study · {c.category}
          </span>
          <h1 className="font-figtree font-black text-3xl md:text-[44px] mt-4 tracking-tight leading-tight text-white">{c.h1}</h1>
          <p className="font-figtree text-sm text-blue-100 mt-4">{c.location}</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-5 -mt-2 pt-10">
        <div className="relative aspect-[851/560] rounded-xl overflow-hidden border border-gray-200 shadow-xl bg-gray-100">
          <Image src={c.image} alt={c.imageAlt} fill priority sizes="(max-width: 900px) 100vw, 860px" className="object-cover object-top" />
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-5 py-12 md:py-14">
        {c.disclosure && (
          <p className="font-figtree text-sm text-gray-800 bg-[#f6f9fd] border border-gray-200 rounded-lg px-4 py-3">
            <strong className="text-primary">Disclosure:</strong> {c.disclosure}
          </p>
        )}

        <section className="mt-10">
          <h2 className="font-figtree font-black text-2xl md:text-[28px] text-primary tracking-tight">The brief</h2>
          {c.brief.map((b) => (
            <p key={b} className="font-figtree text-base text-gray-800 mt-3 leading-relaxed">{b}</p>
          ))}
        </section>

        <section className="mt-12">
          <h2 className="font-figtree font-black text-2xl md:text-[28px] text-primary tracking-tight">What we built</h2>
          <div className="flex flex-col gap-4 mt-5">
            {c.built.map((b) => (
              <div key={b.t} className="border-l-4 border-accent pl-4">
                <h3 className="font-figtree font-extrabold text-lg text-primary">{b.t}</h3>
                <p className="font-figtree text-[15px] text-gray-700 mt-1 leading-relaxed">{b.d}</p>
              </div>
            ))}
          </div>
        </section>

        {c.measured && (
        <section className="mt-12">
          <h2 className="font-figtree font-black text-2xl md:text-[28px] text-primary tracking-tight">Measured</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
            {c.measured.map((m) => (
              <div key={m.label} className="bg-[#f6f9fd] border border-gray-200 rounded-xl px-4 py-4 text-center">
                <span className="block font-figtree font-black text-3xl text-primary">{m.stat}</span>
                <span className="block font-figtree text-xs text-gray-700 mt-1">{m.label}</span>
              </div>
            ))}
          </div>
          {c.measuredNote && <p className="font-figtree text-xs text-gray-600 mt-3">{c.measuredNote}</p>}
        </section>
        )}

        <section className="mt-12">
          <h2 className="font-figtree font-black text-2xl md:text-[28px] text-primary tracking-tight">{c.slug === "gardening-thyme" ? "Results" : "Results so far"}</h2>
          {c.results.map((r) => (
            <p key={r} className="font-figtree text-base text-gray-800 mt-3 leading-relaxed">{r}</p>
          ))}
        </section>

        <div className="mt-10 flex flex-wrap gap-2">
          {c.stack.map((s) => (
            <span key={s} className="font-figtree text-[11px] font-bold text-primary bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-md">{s}</span>
          ))}
        </div>
        <p className="font-figtree text-xs text-gray-500 mt-6">
          Last updated <time dateTime={c.updatedISO}>{c.updated}</time>. <Link href="/work" className="text-[#0052a3] underline underline-offset-2">See all our work</Link>.
        </p>
      </div>

      <EnhancedCTASection
        title="Want a site that sells before you show up?"
        description="We build fast, search-ready websites with the tools your customers actually use, like instant quotes. Start with a free consultation."
        buttons={[
          { text: "Book a Free Consultation", href: "/contact", variant: "primary" },
          { text: "Get a Free AI Snapshot", href: "/ai-visibility-snapshot", variant: "secondary" },
        ]}
      />
    </div>
  );
}
