import Link from 'next/link';
import PhotographySchema from '@/components/PhotographySchema';
import EnhancedCTASection from '@/components/EnhancedCTASection';

/* ─── Data ─── */
const packages = [
  {
    name: 'Starter Session',
    price: '$500',
    duration: '4 Hours On-Site',
    photos: '20 Professionally Edited Photos',
    highlight: false,
    badge: null as string | null,
    features: [
      '4 hours of on-site coverage',
      '20 high-resolution edited photos delivered',
      'SEO-optimized filenames for every image',
      'Alt tag copywriting (keyword-targeted)',
      'Image metadata & EXIF optimization',
      'WebP compression for fast page loads',
      'Delivered in web-ready & print-ready formats',
    ],
    cta: 'Book Starter',
    description: 'Perfect for businesses that need a fresh batch of professional imagery for their website or a new product/service launch.',
  },
  {
    name: 'Growth Session',
    price: '$1,000',
    duration: '4–6 Hours On-Site',
    photos: '40 Professionally Edited Photos',
    highlight: true,
    badge: 'Most Popular',
    features: [
      '4–6 hours of on-site coverage',
      '40 high-resolution edited photos delivered',
      'SEO-optimized filenames for every image',
      'Alt tag copywriting (keyword-targeted)',
      'Image metadata & EXIF optimization',
      'WebP compression for fast page loads',
      'Delivered in web-ready & print-ready formats',
      'Priority delivery within 5 business days',
    ],
    cta: 'Book Growth',
    description: 'Ideal for growing businesses that need a comprehensive image library covering multiple products, team members, or service areas.',
  },
  {
    name: 'Full Day Package',
    price: '$1,350',
    duration: 'Full Day On-Site',
    photos: 'Comprehensive Photo Library',
    highlight: false,
    badge: 'Best Value',
    features: [
      'Full day working alongside your team',
      'Comprehensive library of edited photos',
      'Complete SEO image optimization bundle',
      'SEO-optimized filenames for every image',
      'Alt tag copywriting (keyword-targeted)',
      'Image metadata & EXIF optimization',
      'WebP compression for fast page loads',
      'Delivered in web-ready & print-ready formats',
      'Priority delivery within 5 business days',
      'Strategic shot list consultation included',
    ],
    cta: 'Book Full Day',
    description: 'Our most comprehensive offering — a full day in the field or in-store, capturing your brand story end to end. Best for rebrands, grand openings, or full website overhauls.',
  },
];

const seoFeatures = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
      </svg>
    ),
    title: 'SEO-Optimized Filenames',
    description: "Every image is renamed with keyword-rich, descriptive filenames before it ever touches your website — so Google knows exactly what it's looking at.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 6h16M4 12h8m-8 6h16" />
      </svg>
    ),
    title: 'Alt Tag Copywriting',
    description: 'We write targeted alt text for every photo — improving accessibility and giving search engines clear context to rank your images in Google Image Search.',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: 'Metadata & EXIF Data',
    description: "We embed title, description, copyright, and geo data directly into each image's metadata — an often-overlooked SEO signal that sets your photos apart.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'WebP Compression',
    description: 'Images are converted and compressed to next-gen WebP format — cutting load times dramatically without sacrificing quality. Faster pages = higher Lighthouse scores.',
  },
];

const faqs = [
  { q: "What makes this different from a regular photographer?", a: "We optimize every image for search and speed — keyword filenames, alt tags, clean metadata, and WebP compression — so your photos load fast and can rank in Google Images, not just sit in a gallery." },
  { q: "How much does a photography session cost?", a: "Packages run from $500 (Starter) to $1,350 (Full Day), each with the full SEO image bundle. We'll confirm the right fit for your needs on a quick call." },
  { q: "Are the photos ready to use online?", a: "Yes — delivered web-ready and print-ready, WebP-compressed so they load fast without losing quality." },
  { q: "What areas do you cover?", a: "Marietta, Atlanta, and the metro-Georgia area. Reach out and we'll confirm." },
  { q: "How do I book?", a: "Pick a package or start with a free consultation — tell us what you need and we'll scope the shoot and timing." },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

/* ─── Component ─── */
export default function PhotographyPageClient() {
  return (
    <main className="bg-white">
      <PhotographySchema />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      {/* Hero */}
      <section className="bg-primary text-white">
        <div className="max-w-4xl mx-auto px-5 py-20 md:py-24 text-center">
          <span className="inline-block font-figtree text-[11px] font-extrabold tracking-widest uppercase text-white bg-accent px-3 py-1 rounded-md">
            Photography
          </span>
          <h1 className="font-figtree font-black text-3xl md:text-5xl mt-4 tracking-tight leading-tight text-white">
            Professional photography <span className="text-baby-blue">built for the web</span>
          </h1>
          <p className="font-figtree text-base md:text-lg text-blue-100 max-w-2xl mx-auto mt-5">
            We don&apos;t just take great photos — we optimize every one for search. Alt tags, filenames, metadata, and
            WebP compression come with every package.
          </p>
          <div className="flex flex-wrap gap-3 justify-center mt-7">
            <a href="#packages" className="font-figtree font-semibold text-sm px-6 py-3 rounded-full bg-accent text-white hover:bg-light-accent transition-colors">
              View Packages
            </a>
            <Link href="/contact" className="font-figtree font-semibold text-sm px-6 py-3 rounded-full border border-white/40 text-white hover:bg-white/10 transition-colors">
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-5 py-14 md:py-16">
        {/* Every photo, built to rank */}
        <section>
          <h2 className="font-figtree font-black text-2xl md:text-3xl text-primary tracking-tight text-center">Every photo, built to rank</h2>
          <p className="font-figtree text-sm md:text-base text-gray-600 text-center max-w-xl mx-auto mt-2">
            The difference: your images are optimized for Google and page speed, not just good-looking.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
            {seoFeatures.map((f) => (
              <div key={f.title} className="bg-[#f6f9fd] border border-gray-200 rounded-xl p-5">
                <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-100 text-accent flex items-center justify-center mb-3">{f.icon}</div>
                <h3 className="font-figtree font-extrabold text-[15px] text-primary">{f.title}</h3>
                <p className="font-figtree text-[12.5px] text-gray-600 mt-1.5 leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Packages */}
        <section id="packages" className="mt-16 scroll-mt-24">
          <h2 className="font-figtree font-black text-2xl md:text-3xl text-primary tracking-tight text-center">Packages</h2>
          <p className="font-figtree text-sm md:text-base text-gray-600 text-center max-w-xl mx-auto mt-2">
            Every package includes the full SEO image-optimization bundle.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-9 items-stretch">
            {packages.map((p) => (
              <div
                key={p.name}
                className={`relative bg-white rounded-2xl p-6 md:p-7 flex flex-col shadow-lg ${p.highlight ? "border-2 border-accent shadow-[0_12px_34px_-10px_rgba(0,102,204,0.35)]" : "border border-gray-200"}`}
              >
                {p.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 font-figtree text-[10px] font-extrabold uppercase tracking-wide text-white bg-accent px-3 py-1 rounded-full">
                    {p.badge}
                  </span>
                )}
                <h3 className="font-figtree font-extrabold text-lg text-primary">{p.name}</h3>
                <div className="font-figtree font-black text-3xl text-primary mt-1.5 tracking-tight">{p.price}</div>
                <p className="font-figtree text-[12px] font-semibold text-accent mt-0.5">{p.duration} · {p.photos}</p>
                <p className="font-figtree text-[12.5px] text-gray-600 mt-2 mb-4">{p.description}</p>
                <ul className="flex flex-col gap-2 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="relative pl-5 font-figtree text-[13px] text-gray-800">
                      <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-baby-blue border-2 border-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={`mt-5 text-center font-figtree font-semibold text-sm py-3 rounded-full transition-colors ${p.highlight ? "bg-accent text-white hover:bg-light-accent" : "border border-accent text-accent hover:bg-accent hover:text-white"}`}
                >
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Common questions */}
        <section className="mt-16">
          <h2 className="font-figtree font-black text-2xl md:text-3xl text-primary tracking-tight text-center">Common questions</h2>
          <p className="font-figtree text-sm md:text-base text-gray-600 text-center max-w-xl mx-auto mt-2">
            Short, honest answers — the same questions people ask Google.
          </p>
          <div className="flex flex-col gap-3 mt-7 max-w-3xl mx-auto">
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

        {/* Local */}
        <section className="mt-14 bg-[#f6f9fd] border border-gray-200 rounded-xl px-6 py-6 text-center">
          <p className="font-figtree font-bold text-primary">Serving Marietta, Atlanta &amp; metro Georgia</p>
          <p className="font-figtree text-sm text-gray-600 mt-1">Woodstock, Kennesaw, Roswell, Alpharetta, Canton, Smyrna — and beyond.</p>
        </section>
      </div>

      <EnhancedCTASection
        title="Photos that work as hard as your website"
        description="Professional imagery, optimized to rank. Pick a package or book a free consultation."
        buttons={[
          { text: "Book a Consultation", href: "/contact", variant: "primary" },
          { text: "See Our Work", href: "/work", variant: "secondary" },
        ]}
      />
    </main>
  );
}
