import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCaseStudy } from "@/data/caseStudies";
import EnhancedCTASection from "@/components/EnhancedCTASection";

export const metadata: Metadata = {
  title: "Our Work | Websites We've Designed & Built | Digital Mosaic Studios",
  description:
    "A look at websites Digital Mosaic Studios has designed and built for real businesses across Georgia and beyond — plus the custom marketing automation and AI systems we build.",
  keywords:
    "digital mosaic studios portfolio, web design portfolio atlanta, websites built marietta, marketing automation, ai outreach, custom software atlanta",
  alternates: { canonical: "https://www.digitalmosaicstudios.com/work" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.digitalmosaicstudios.com/work",
    title: "Our Work | Digital Mosaic Studios",
    description:
      "Websites we've designed and built for real businesses — plus custom marketing automation and AI systems.",
    siteName: "Digital Mosaic Studios",
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

interface Project {
  name: string;
  category: string;
  location: string;
  image: string;
  alt: string;
  brief: string;
  built: string[];
  stack: string[];
  /** Case-study slug under /work, when one exists. */
  caseStudy?: string;
  /** Relationship disclosure shown on the card. */
  note?: string;
}

const projects: Project[] = [
  {
    name: "Towne Lake Grounds Co.",
    category: "Property Services",
    location: "Woodstock & metro Atlanta, GA",
    image: "/work/towne-lake.jpg",
    alt: "Towne Lake Grounds Co. website homepage",
    brief:
      "A premium exterior-washing, lawn-care and garden-design company needed a site that felt as polished as its service — and pulled in local search across every town it covers.",
    caseStudy: "towne-lake-grounds",
    note: "Owned by our founder, Andrew Taronji.",
    built: [
      "Full custom website with a refined, high-end brand look",
      "Instant online estimate tool — quotes before a site visit",
      "Local service-area pages across metro-Atlanta towns",
      "Per-service pages, project gallery, and a journal/blog",
    ],
    stack: ["Next.js", "Local SEO", "Quote tool", "Blog"],
  },
  {
    name: "Novelli Pressure Washing",
    category: "Pressure Washing",
    location: "Charlotte, NC",
    image: "/work/novelli.jpg",
    alt: "Novelli Pressure Washing website homepage",
    brief:
      "A pressure-washing business serving the greater Charlotte area wanted a clean, trustworthy site that ranks for its services across a wide service radius.",
    caseStudy: "novelli-pressure-washing",
    built: [
      "Custom website with a clear, conversion-focused homepage",
      "Dedicated service pages and service-area coverage",
      "Free-quote request flow",
      "Blog and FAQ built for search and AI answers",
    ],
    stack: ["Next.js", "Local SEO", "FAQ schema", "Lead capture"],
  },
  {
    name: "Gardening Thyme",
    category: "Garden Design",
    location: "Marietta & metro Atlanta, GA",
    image: "/work/gardening-thyme.jpg",
    alt: "Gardening Thyme website homepage",
    brief:
      "A garden-design and maintenance studio needed a visual, portfolio-forward site to show its work and book design consultations.",
    caseStudy: "gardening-thyme",
    note: "Our founder co-owned this company and ran its marketing.",
    built: [
      "Custom website with a photo-led, portfolio-first layout",
      "Service pages for garden design, maintenance & permaculture lawns",
      "Project gallery and blog",
      "Contact & consultation flow",
    ],
    stack: ["Web design", "Portfolio", "Blog"],
  },
];

interface Offering {
  category: string;
  title: string;
  blurb: string;
  icon: React.ReactNode;
}

const offerings: Offering[] = [
  {
    category: "Marketing Automation",
    title: "Email marketing, done for you",
    blurb:
      "A managed email marketing system we set up and run for you as a subscription. We handle the setup, the sending, and the personalization so your outreach stays consistent — without you lifting a finger.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-6 h-6">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
  {
    category: "AI Outreach",
    title: "AI voice that books appointments",
    blurb:
      "An AI-voice calling system that works your list for you: a compliant dialer, natural voice conversations from your script, live transcription, and booked appointments — so follow-up never slips.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-6 h-6">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    category: "Custom Software",
    title: "Systems built around your business",
    blurb:
      "Custom automation tailored to how you actually work — tools that learn and adapt to your customers over time. Scoped to what you need and built to order.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-6 h-6">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2" />
      </svg>
    ),
  },
];

const steps = [
  { n: "1", t: "Tell us your goal", d: "We learn your business, your offer, and who you're trying to reach." },
  { n: "2", t: "We build & run it", d: "We set up the system, tailor it to you, and handle the ongoing operation." },
  { n: "3", t: "You get results", d: "Booked calls, campaigns sent, and automations working in the background." },
];

export default function WorkPage() {
  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="bg-primary text-white">
        <div className="max-w-6xl mx-auto px-5 py-20 md:py-28 text-center">
          <p className="text-baby-blue font-figtree font-bold tracking-widest uppercase text-xs md:text-sm">
            Selected Work
          </p>
          <h1 className="font-figtree font-black text-3xl md:text-5xl mt-3 tracking-tight text-white">
            Work we&rsquo;ve designed &amp; built
          </h1>
          <p className="font-figtree text-base md:text-lg text-blue-100 max-w-2xl mx-auto mt-5">
            Real projects for real businesses — websites, local SEO, and custom automation,
            all from one Marietta team. Here&rsquo;s a look.
          </p>
        </div>
      </section>

      {/* Websites */}
      <section className="max-w-6xl mx-auto px-5 pt-16 md:pt-20">
        <h2 className="font-figtree font-extrabold text-2xl md:text-3xl text-primary tracking-tight text-center">
          Websites we&rsquo;ve built
        </h2>
        <p className="font-figtree text-sm md:text-base text-gray-600 text-center max-w-2xl mx-auto mt-3">
          Custom, fast, search-ready sites — designed, built, and launched in-house.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-8 mt-10">
          {projects.map((p) => (
            <article
              key={p.name}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[851/560] bg-gray-100 border-b border-gray-200 overflow-hidden">
                <Image
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-top"
                />
                <span className="absolute top-3 left-3 bg-primary/85 text-white text-[11px] font-figtree font-bold tracking-wide uppercase px-2.5 py-1 rounded-md backdrop-blur-sm">
                  {p.category}
                </span>
              </div>
              <div className="p-6 md:p-7 flex flex-col flex-1">
                <h3 className="font-figtree font-extrabold text-xl text-primary tracking-tight">
                  {p.name}
                </h3>
                <p className="font-figtree text-sm text-gray-500 font-semibold mt-0.5">
                  {p.location}
                </p>
                <p className="font-figtree text-sm text-gray-600 mt-3 mb-4 leading-relaxed">
                  {p.brief}
                  {p.note && <span className="block mt-1.5 text-gray-700 font-semibold">{p.note}</span>}
                </p>
                <p className="font-figtree text-[11px] font-extrabold tracking-widest uppercase text-accent mb-2">
                  What we built
                </p>
                <ul className="flex flex-col gap-2">
                  {p.built.map((b) => (
                    <li key={b} className="relative pl-5 font-figtree text-sm text-gray-800">
                      <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-baby-blue border-2 border-accent" />
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="font-figtree text-[11px] font-bold text-primary bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-md"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                {p.caseStudy && getCaseStudy(p.caseStudy) && (
                  <Link
                    href={`/work/${p.caseStudy}`}
                    className="mt-5 self-start font-figtree text-sm font-bold text-[#0052a3] underline underline-offset-2 hover:text-primary"
                  >
                    Read the case study →
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Custom systems & automation */}
      <section className="max-w-6xl mx-auto px-5 pt-16 md:pt-20">
        <h2 className="font-figtree font-extrabold text-2xl md:text-3xl text-primary tracking-tight text-center">
          Custom systems &amp; automation
        </h2>
        <p className="font-figtree text-sm md:text-base text-gray-600 text-center max-w-2xl mx-auto mt-3">
          Beyond websites, we build and run the systems that bring you customers.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {offerings.map((o) => (
            <article
              key={o.title}
              className="bg-white border border-gray-200 rounded-2xl p-6 md:p-7 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-accent mb-4">
                {o.icon}
              </div>
              <p className="font-figtree text-[11px] font-extrabold tracking-widest uppercase text-accent">
                {o.category}
              </p>
              <h3 className="font-figtree font-extrabold text-lg text-primary tracking-tight mt-1">
                {o.title}
              </h3>
              <p className="font-figtree text-sm text-gray-600 mt-2 leading-relaxed">
                {o.blurb}
              </p>
            </article>
          ))}
        </div>

        {/* How it works — generic, client-facing */}
        <div className="mt-12 bg-primary rounded-2xl px-6 py-10 md:px-10">
          <h3 className="font-figtree font-extrabold text-xl md:text-2xl text-white text-center tracking-tight">
            How it works
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-8">
            {steps.map((s) => (
              <div key={s.n} className="text-center">
                <div className="w-11 h-11 mx-auto rounded-full bg-accent text-white font-figtree font-black text-lg flex items-center justify-center">
                  {s.n}
                </div>
                <p className="font-figtree font-bold text-white mt-3">{s.t}</p>
                <p className="font-figtree text-sm text-blue-100 mt-1">{s.d}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="font-figtree text-xs text-gray-600 text-center mt-10 max-w-2xl mx-auto">
          We show the work, not inflated numbers. Want results like these for your business?
          Let&rsquo;s talk about what we&rsquo;d build for you.
        </p>
      </section>

      <EnhancedCTASection
        title="Want work like this?"
        description="We design and build custom websites, automation, and AI systems — for Marietta, Atlanta, and beyond. Book a free consultation and let's map out yours."
        buttons={[
          { text: "Book a Free Consultation", href: "/contact", variant: "primary" },
          { text: "See Our Services", href: "/services", variant: "secondary" },
        ]}
      />
    </main>
  );
}
