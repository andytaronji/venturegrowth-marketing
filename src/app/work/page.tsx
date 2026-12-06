import { Metadata } from "next";
import Image from "next/image";
import EnhancedCTASection from "@/components/EnhancedCTASection";

export const metadata: Metadata = {
  title: "Our Work | Websites We've Designed & Built | Digital Mosaic Studios",
  description:
    "A look at websites Digital Mosaic Studios has designed and built for real businesses across Georgia and beyond — custom design, local SEO, and lead capture.",
  keywords:
    "digital mosaic studios portfolio, web design portfolio atlanta, websites built marietta, small business website examples georgia",
  alternates: { canonical: "https://www.digitalmosaicstudios.com/work" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.digitalmosaicstudios.com/work",
    title: "Our Work | Digital Mosaic Studios",
    description:
      "Websites we've designed and built for real businesses — custom design, local SEO, and lead capture.",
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
    built: [
      "Custom website with a photo-led, portfolio-first layout",
      "Service pages for garden design, maintenance & permaculture lawns",
      "Project gallery and blog",
      "Contact & consultation flow",
    ],
    stack: ["Web design", "Portfolio", "Blog"],
  },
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
            Websites we&rsquo;ve designed &amp; built
          </h1>
          <p className="font-figtree text-base md:text-lg text-blue-100 max-w-2xl mx-auto mt-5">
            Real projects for real businesses — strategy, design, build, and local SEO
            from one Marietta team. Here&rsquo;s a look at a few.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section className="max-w-6xl mx-auto px-5 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 md:gap-8">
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
                <h2 className="font-figtree font-extrabold text-xl text-primary tracking-tight">
                  {p.name}
                </h2>
                <p className="font-figtree text-sm text-gray-500 font-semibold mt-0.5">
                  {p.location}
                </p>
                <p className="font-figtree text-sm text-gray-600 mt-3 mb-4 leading-relaxed">
                  {p.brief}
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
              </div>
            </article>
          ))}

          {/* SaaS — honest placeholder, kept until real assets exist */}
          <article className="bg-gray-50 border border-dashed border-gray-300 rounded-2xl flex items-center justify-center text-center p-8 md:p-10">
            <div>
              <p className="font-figtree text-[11px] font-extrabold tracking-widest uppercase text-gray-600">
                More work
              </p>
              <h2 className="font-figtree font-extrabold text-lg text-primary mt-2">
                Custom SaaS &amp; automation tools
              </h2>
              <p className="font-figtree text-sm text-gray-500 mt-2 max-w-sm mx-auto">
                Outreach and workflow-automation tools we build for clients. Case studies
                coming soon.
              </p>
            </div>
          </article>
        </div>

        <p className="font-figtree text-xs text-gray-600 text-center mt-10 max-w-2xl mx-auto">
          We show the work, not inflated numbers. Want results like these for your business?
          Let&rsquo;s talk about what we&rsquo;d build for you.
        </p>
      </section>

      <EnhancedCTASection
        title="Want a site like these?"
        description="We design and build custom websites with local SEO baked in — for Marietta, Atlanta, and beyond. Book a free consultation and let's map out yours."
        buttons={[
          { text: "Book a Free Consultation", href: "/contact", variant: "primary" },
          { text: "See Our Services", href: "/services", variant: "secondary" },
        ]}
      />
    </main>
  );
}
