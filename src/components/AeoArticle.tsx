import Link from "next/link";
import EnhancedCTASection from "./EnhancedCTASection";
import { AEO_HUB, AEO_PLATFORMS, AEO_REVIEWED, AEO_REVIEWED_ISO, type AeoPage } from "@/data/aeo";

const SITE = "https://www.digitalmosaicstudios.com";

function Check() {
  return (
    <span className="flex-shrink-0 mt-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-accent" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="h-[11px] w-[11px]">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  );
}

export function aeoUrl(page: AeoPage) {
  if (page.path) return `${SITE}${page.path}`;
  return page.slug ? `${SITE}/services/aeo/${page.slug}` : `${SITE}/services/aeo`;
}

/** Server-rendered article for the AEO hub and each engine page. */
export default function AeoArticle({ page }: { page: AeoPage }) {
  const isIndustry = page.kind === "industry";
  const isHub = page.slug === "" && !isIndustry;
  const reviewed = page.reviewed ?? AEO_REVIEWED;
  const reviewedISO = page.reviewedISO ?? AEO_REVIEWED_ISO;
  const url = aeoUrl(page);
  const others = AEO_PLATFORMS.filter((p) => p.slug !== page.slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: page.metaTitle,
      description: page.metaDescription,
      dateModified: reviewedISO,
      inLanguage: "en-US",
      isPartOf: { "@type": "WebSite", name: "Digital Mosaic Studios", url: SITE },
      citation: page.sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.serviceName ?? (isHub ? "AI Search Optimization (AEO)" : `AI search optimization for ${page.name}`),
      serviceType: "AI search optimization",
      description: page.metaDescription,
      url,
      areaServed: [
        { "@type": "City", name: "Marietta" },
        { "@type": "City", name: "Atlanta" },
        { "@type": "State", name: "Georgia" },
      ],
      provider: {
        "@type": "MarketingAgency",
        name: "Digital Mosaic Studios",
        url: SITE,
        telephone: "404-861-7744",
        email: "services@digitalmosaicstudios.com",
      },
      ...(isHub
        ? {
            offers: {
              "@type": "Offer",
              name: "AI visibility audit",
              description: "One location and up to 5 services; $150 per additional location. Credited toward the first month of ongoing work.",
              price: 497,
              priceCurrency: "USD",
            },
          }
        : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="bg-primary text-white">
        <div className="max-w-4xl mx-auto px-5 pt-24 pb-16 md:pt-28 md:pb-20 text-center">
          {!isHub && !isIndustry && (
            <p className="font-figtree text-sm text-blue-100 mb-4">
              <Link href="/services/aeo" className="text-blue-100 underline underline-offset-2 hover:text-white">
                AI Search Optimization
              </Link>{" "}
              / {page.name}
            </p>
          )}
          <span className="inline-block font-figtree text-[11px] font-extrabold tracking-widest uppercase text-white bg-accent px-3 py-1 rounded-md">
            {page.badge}
          </span>
          <h1 className="font-figtree font-black text-3xl md:text-5xl mt-4 tracking-tight leading-tight text-white">{page.h1}</h1>
          <p className="font-figtree text-base md:text-lg text-blue-100 max-w-2xl mx-auto mt-5">{page.lead}</p>
          <div className="flex flex-wrap gap-3 justify-center mt-7">
            <Link
              href="/ai-visibility-snapshot"
              className="font-figtree font-semibold text-sm px-6 py-3 rounded-full bg-accent text-white hover:bg-light-accent hover:text-white transition-colors"
            >
              Get a free AI visibility snapshot
            </Link>
            <Link
              href="/contact"
              className="font-figtree font-semibold text-sm px-6 py-3 rounded-full border border-white/40 text-white hover:bg-white/10 hover:text-white transition-colors"
            >
              Talk to us
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-5 py-14 md:py-16">
        <p className="font-figtree text-xs text-gray-500">
          Last reviewed <time dateTime={reviewedISO}>{reviewed}</time> by Andrew Taronji, Digital Mosaic Studios. {isIndustry ? "Rules and search behavior change; we re-check these facts regularly. This is general information, not legal advice." : "AI search changes quickly; we re-check these facts regularly."}
        </p>

        {/* Question-led sections: direct answer first */}
        {page.sections.map((s) => (
          <section key={s.q} className="mt-10">
            <h2 className="font-figtree font-black text-2xl md:text-[28px] text-primary tracking-tight leading-snug">{s.q}</h2>
            <p className="font-figtree text-base md:text-lg text-gray-900 mt-3 leading-relaxed">{s.answer}</p>
            {s.bullets && (
              <ul className="mt-4 flex flex-col gap-3">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-3 items-start">
                    <Check />
                    <span className="font-figtree text-[15px] text-gray-800 leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {s.more?.map((m) => (
              <p key={m} className="font-figtree text-[15px] text-gray-700 mt-3 leading-relaxed">
                {m}
              </p>
            ))}
          </section>
        ))}

        {/* Engine pages */}
        <section className="mt-14">
          <h2 className="font-figtree font-black text-2xl md:text-[28px] text-primary tracking-tight">
            {isHub || isIndustry ? "How each AI engine works" : "The other AI engines"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
            {(isHub || isIndustry ? AEO_PLATFORMS : others).map((p) => (
              <Link
                key={p.slug}
                href={`/services/aeo/${p.slug}`}
                className="group block bg-[#f6f9fd] border border-gray-200 rounded-xl px-5 py-4 hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <span className="font-figtree font-extrabold text-primary block">{p.name}</span>
                <span className="font-figtree text-[13px] text-gray-600 block mt-1">{p.sections[0].q}</span>
                <span className="font-figtree text-[13px] font-bold text-accent block mt-2 group-hover:underline">Read the guide →</span>
              </Link>
            ))}
            {!isHub && (
              <Link
                href="/services/aeo"
                className="group block bg-white border border-gray-200 rounded-xl px-5 py-4 hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <span className="font-figtree font-extrabold text-primary block">AI search, start here</span>
                <span className="font-figtree text-[13px] text-gray-600 block mt-1">What AEO is and why it matters for local businesses.</span>
                <span className="font-figtree text-[13px] font-bold text-accent block mt-2 group-hover:underline">Overview →</span>
              </Link>
            )}
          </div>
        </section>

        {/* What we do */}
        <section className="mt-14">
          <h2 className="font-figtree font-black text-2xl md:text-[28px] text-primary tracking-tight">
            {isHub ? "What we do" : `What we do for ${page.name}`}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
            {page.whatWeDo.map((w) => (
              <div key={w.t} className="bg-[#f6f9fd] border border-gray-200 rounded-lg px-4 py-4">
                <h3 className="font-figtree font-extrabold text-[15px] text-primary">{w.t}</h3>
                <p className="font-figtree text-sm text-gray-700 mt-1.5 leading-relaxed">{w.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Offer */}
        <section className="mt-14 rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
          <div className="bg-primary px-6 py-5">
            <h2 className="font-figtree font-black text-xl md:text-2xl text-white">Start with a free snapshot</h2>
          </div>
          <div className="px-6 py-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-figtree font-extrabold text-lg text-primary">Free AI visibility snapshot</h3>
              <p className="font-figtree text-sm text-gray-700 mt-2 leading-relaxed">
                We ask ChatGPT, Google&rsquo;s AI answers and Perplexity 10 questions your customers would ask, then email you within 3 business days: who each one names, whether you&rsquo;re in it, and which sites they pull from.
              </p>
              <Link href="/ai-visibility-snapshot" className="inline-block mt-4 font-figtree font-semibold text-sm px-5 py-2.5 rounded-full bg-accent text-white hover:bg-light-accent hover:text-white transition-colors">
                Request your snapshot
              </Link>
            </div>
            <div>
              <h3 className="font-figtree font-extrabold text-lg text-primary">Full AI visibility audit: $497</h3>
              <p className="font-figtree text-sm text-gray-700 mt-2 leading-relaxed">
                25 customer questions run through ChatGPT, Google and Perplexity, plus your crawler access, listings and the sources the engines trust in your industry, with a prioritized fix list. Covers one location and up to 5 services; $150 for each additional location. Credited toward your first month if you sign on.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-14">
          <h2 className="font-figtree font-black text-2xl md:text-[28px] text-primary tracking-tight">Common questions</h2>
          <div className="flex flex-col gap-3 mt-6">
            {page.faqs.map((f) => (
              <div key={f.q} className="bg-white border border-gray-200 rounded-xl px-5 py-4 shadow-sm">
                <h3 className="font-figtree font-extrabold text-base md:text-[17px] text-primary">{f.q}</h3>
                <p className="font-figtree text-sm text-gray-700 mt-2 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Sources */}
        <section className="mt-14 border-t border-gray-200 pt-8">
          <h2 className="font-figtree font-extrabold text-lg text-primary">Sources</h2>
          <ol className="mt-3 list-decimal pl-5 flex flex-col gap-1.5">
            {page.sources.map((s) => (
              <li key={s.url} className="font-figtree text-sm text-gray-700">
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[#0052a3] underline underline-offset-2 hover:text-primary">
                  {s.title}
                </a>{" "}
                <span className="text-gray-600">({s.publisher})</span>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <EnhancedCTASection
        title={page.ctaTitle ?? (isHub ? "Find out what AI says about your business" : `See what ${page.name} says about you`)}
        description="Free, no call required. We run the questions your customers ask and show you exactly where you stand."
        buttons={[
          { text: "Get a Free AI Snapshot", href: "/ai-visibility-snapshot", variant: "primary" },
          { text: "Book a Free Consultation", href: "/contact", variant: "secondary" },
        ]}
      />
    </div>
  );
}

export { AEO_HUB };
