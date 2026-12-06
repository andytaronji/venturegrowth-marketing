import type { Metadata } from 'next';
import Link from 'next/link';
import { faqs, FAQ } from '@/data/faqs';
import EnhancedCTASection from '@/components/EnhancedCTASection';

const SITE = 'https://www.digitalmosaicstudios.com';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | Digital Mosaic Studios',
  description:
    'Answers to common questions about web design, SEO, social media, and digital marketing for small businesses in Marietta, Atlanta, and metro Georgia.',
  keywords:
    'web design cost, how long does seo take, local seo, social media marketing, digital marketing agency Atlanta, Marietta, FAQ',
  alternates: { canonical: `${SITE}/faq` },
  openGraph: {
    title: 'Frequently Asked Questions | Digital Mosaic Studios',
    description:
      'Answers to common questions about web design, SEO, social media, and digital marketing for metro Atlanta businesses.',
    type: 'website',
    url: `${SITE}/faq`,
    siteName: 'Digital Mosaic Studios',
  },
};

const CATEGORY_ORDER: FAQ['category'][] = [
  'General',
  'Web Design',
  'SEO',
  'Social Media',
  'Digital Marketing',
];

export default function FAQPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="relative min-h-screen overflow-hidden bg-dark-solid">
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-20 left-20 w-16 h-16 bg-white opacity-3 rounded-full blur-xl" />
          <div className="absolute bottom-20 right-20 w-24 h-24 bg-accent opacity-8 rounded-full blur-2xl" />
        </div>

        <div className="relative z-10">
          {/* Hero */}
          <section className="text-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
              <h1 className="font-figtree text-4xl md:text-5xl font-bold text-white">
                Frequently Asked <span className="text-accent">Questions</span>
              </h1>
              <p className="font-figtree text-lg md:text-xl text-white/85 mt-5 max-w-2xl mx-auto leading-relaxed">
                Straight answers on web design, SEO, social media, and digital marketing for small
                businesses across Marietta, Atlanta, and metro Georgia.
              </p>
            </div>
          </section>

          {/* FAQ groups */}
          <section className="pb-16 md:pb-24">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              {CATEGORY_ORDER.map((cat) => {
                const items = faqs.filter((f) => f.category === cat);
                if (items.length === 0) return null;
                return (
                  <div key={cat}>
                    <h2 className="font-figtree text-sm font-semibold uppercase tracking-[0.2em] text-accent mb-4">
                      {cat}
                    </h2>
                    <div className="space-y-3">
                      {items.map((f, i) => (
                        <details
                          key={i}
                          className="group rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm px-5 py-4 transition-colors open:bg-white/10"
                        >
                          <summary className="font-figtree text-white font-semibold cursor-pointer list-none flex items-center justify-between gap-4">
                            <span>{f.q}</span>
                            <span className="text-accent text-xl leading-none transition-transform group-open:rotate-45">
                              +
                            </span>
                          </summary>
                          <p className="font-figtree text-white/80 mt-3 leading-relaxed">{f.a}</p>
                        </details>
                      ))}
                    </div>
                  </div>
                );
              })}

              <p className="font-figtree text-white/70 text-center pt-4">
                Still have a question?{' '}
                <Link href="/contact" className="text-accent hover:text-light-accent underline">
                  Ask us directly
                </Link>{' '}
                — a free consultation is the best place to start.
              </p>
            </div>
          </section>

          <EnhancedCTASection
            title="Ready to grow your business?"
            description="Serving Marietta, Atlanta, and all of Georgia. Book a free consultation and we'll map out your strategy."
            buttons={[
              { text: 'Get Started', href: '/contact', variant: 'primary' },
              { text: 'View Our Services', href: '/services', variant: 'secondary' },
            ]}
          />
        </div>
      </div>
    </>
  );
}
