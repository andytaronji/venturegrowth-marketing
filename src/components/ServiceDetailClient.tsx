import Image from "next/image";
import Link from "next/link";
import EnhancedCTASection from "./EnhancedCTASection";

type IconKey = string;

export interface ServiceFeature {
  icon: IconKey;
  title: string;
  description: string;
}
export interface ServiceStat {
  stat: string;
  label: string;
}
export interface ServiceFAQ {
  q: string;
  a: string;
}
export interface ServiceVisual {
  src: string;
  alt: string;
  caption: string;
}

export interface ServiceContent {
  /** Breadcrumb label + hero */
  name: string;
  badge: string;
  heroTitle: string;
  heroAccent: string;
  heroDescription: string;
  /** Features grid (legacy; no longer rendered) */
  featuresHeading: string;
  featuresIntro: string;
  features: ServiceFeature[];
  /** What you get */
  includedHeading: string;
  includedIntro: string;
  included: string[];
  /** Why section (legacy; no longer rendered) */
  whyHeading: string;
  whyParagraphs: string[];
  stats: ServiceStat[];
  /** CTA */
  ctaTitle: string;
  ctaDescription: string;
  /** Lightened layout */
  faqs?: ServiceFAQ[];
  visual?: ServiceVisual;
}

function Check() {
  return (
    <span className="flex-shrink-0 mt-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-accent">
      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="h-[11px] w-[11px]">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  );
}

export default function ServiceDetailClient({ content }: { content: ServiceContent }) {
  const faqs = content.faqs ?? [];
  const faqLd =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  return (
    <main className="bg-white">
      {faqLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      )}

      {/* Hero */}
      <section className="bg-primary text-white">
        <div className="max-w-4xl mx-auto px-5 py-20 md:py-24 text-center">
          <span className="inline-block font-figtree text-[11px] font-extrabold tracking-widest uppercase text-white bg-accent px-3 py-1 rounded-md">
            {content.badge}
          </span>
          <h1 className="font-figtree font-black text-3xl md:text-5xl mt-4 tracking-tight leading-tight text-white">
            {content.heroTitle} <span className="text-baby-blue">{content.heroAccent}</span>
          </h1>
          <p className="font-figtree text-base md:text-lg text-blue-100 max-w-2xl mx-auto mt-5">
            {content.heroDescription}
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-7">
            <Link href="/contact" className="font-figtree font-semibold text-sm px-6 py-3 rounded-full bg-accent text-white hover:bg-light-accent transition-colors">
              Book a Free Consultation
            </Link>
            <Link href="/work" className="font-figtree font-semibold text-sm px-6 py-3 rounded-full border border-white/40 text-white hover:bg-white/10 transition-colors">
              See Our Work
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-5 py-14 md:py-16">
        {/* What you get */}
        <section id="included">
          <h2 className="font-figtree font-black text-2xl md:text-3xl text-primary tracking-tight text-center">
            {content.includedHeading}
          </h2>
          <p className="font-figtree text-sm md:text-base text-gray-600 text-center max-w-xl mx-auto mt-2">
            {content.includedIntro}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7">
            {content.included.map((item) => (
              <div key={item} className="flex gap-3 items-start bg-[#f6f9fd] border border-gray-200 rounded-lg px-4 py-3">
                <Check />
                <span className="font-figtree text-sm text-gray-800">{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Visual (optional) */}
        {content.visual && (
          <section className="mt-12">
            <div className="rounded-xl overflow-hidden border border-gray-200 shadow-xl">
              <div className="flex items-center gap-1.5 bg-[#243247] px-3 py-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#53657e]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#53657e]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#53657e]" />
              </div>
              <div className="relative aspect-video bg-[#0c1426]">
                <Image src={content.visual.src} alt={content.visual.alt} fill sizes="(max-width:768px) 100vw, 720px" className="object-cover object-top" />
              </div>
            </div>
            <p className="font-figtree text-xs text-gray-500 text-center mt-2.5">{content.visual.caption}</p>
          </section>
        )}

        {/* Common questions (AEO) */}
        {faqs.length > 0 && (
          <section className="mt-14">
            <h2 className="font-figtree font-black text-2xl md:text-3xl text-primary tracking-tight text-center">
              Common questions
            </h2>
            <p className="font-figtree text-sm md:text-base text-gray-600 text-center max-w-xl mx-auto mt-2">
              Short, honest answers — the same questions people ask Google.
            </p>
            <div className="flex flex-col gap-3 mt-7">
              {faqs.map((f) => (
                <div key={f.q} className="bg-white border border-gray-200 rounded-xl px-5 py-4 shadow-sm">
                  <h3 className="flex gap-2.5 items-start font-figtree font-extrabold text-base md:text-[17px] text-primary">
                    <span className="text-accent font-black">Q</span>
                    {f.q}
                  </h3>
                  <p className="font-figtree text-sm text-gray-700 mt-2 pl-5">{f.a}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Local */}
        <section className="mt-14 bg-[#f6f9fd] border border-gray-200 rounded-xl px-6 py-6 text-center">
          <p className="font-figtree font-bold text-primary">Serving Marietta, Atlanta &amp; metro Georgia</p>
          <p className="font-figtree text-sm text-gray-600 mt-1">
            Woodstock, Kennesaw, Roswell, Alpharetta, Canton, Smyrna — and nationwide. Local pages help you rank in each area you serve.
          </p>
        </section>
      </div>

      <EnhancedCTASection
        title={content.ctaTitle}
        description={content.ctaDescription}
        buttons={[
          { text: "Book a Free Consultation", href: "/contact", variant: "primary" },
          { text: "See Our Work", href: "/work", variant: "secondary" },
        ]}
      />
    </main>
  );
}
