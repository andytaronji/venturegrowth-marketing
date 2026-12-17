import Image from "next/image";
import Link from "next/link";
import EnhancedCTASection from "@/components/EnhancedCTASection";

interface IconCard {
  name: string;
  href: string;
  one: string;
  bullets: string[];
  gradient: string;
  icon: React.ReactNode;
}

const iconCards: IconCard[] = [
  {
    name: "AI Search (AEO)",
    href: "/services/aeo",
    one: "Get named when customers ask ChatGPT, Google or Perplexity who to hire.",
    bullets: ["Free AI visibility snapshot to start", "Bing, listings and crawler access fixed", "Same questions re-checked every month"],
    gradient: "from-[#0d2a66] to-[#2f6bd6]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z" /><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" />
      </svg>
    ),
  },
  {
    name: "Social Media",
    href: "/services/social-media",
    one: "Consistent, on-brand posts without you lifting a finger.",
    bullets: ["Done-for-you posting on a set schedule", "On-brand graphics + captions", "Simple monthly reporting"],
    gradient: "from-[#143a7a] to-[#2f6bd6]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
        <path d="M7 10v12" /><path d="M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z" />
      </svg>
    ),
  },
  {
    name: "Digital Marketing",
    href: "/services/digital-marketing",
    one: "Strategy and ads that bring the right people in.",
    bullets: ["Google Ads built around profitable keywords", "Clear, profit-first strategy", "Tracking so you see what works"],
    gradient: "from-[#1e3a8a] to-[#3f7fe0]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
        <path d="M3 3v18h18" /><path d="m19 9-5 5-4-4-3 3" />
      </svg>
    ),
  },
  {
    name: "Photography",
    href: "/services/photography",
    one: "Professional photos for your site and socials.",
    bullets: ["On-location business & product shots", "Web-optimized, ready to use", "Consistent with your brand"],
    gradient: "from-[#1e3a8a] to-[#0066CC]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
        <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z" /><circle cx="12" cy="13" r="3" />
      </svg>
    ),
  },
  {
    name: "Custom Automation",
    href: "/work",
    one: "Email, AI calling, and tools built around your business.",
    bullets: ["Managed email marketing on autopilot", "AI-voice appointment setting", "Custom systems scoped to you"],
    gradient: "from-[#0d2a66] to-[#0066CC]",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
        <rect x="4" y="4" width="16" height="16" rx="2" /><rect x="9" y="9" width="6" height="6" />
        <path d="M9 2v2M15 2v2M9 20v2M15 20v2M2 9h2M2 15h2M20 9h2M20 15h2" />
      </svg>
    ),
  },
];

const dotGrid = {
  backgroundImage: "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1.4px)",
  backgroundSize: "14px 14px",
};

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2 mt-1">
      {items.map((b) => (
        <li key={b} className="relative pl-5 font-figtree text-sm text-gray-800">
          <span className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-baby-blue border-2 border-accent" />
          {b}
        </li>
      ))}
    </ul>
  );
}

export default function ServicesPage() {
  return (
    <main className="bg-white">
      {/* Hero */}
      <section className="bg-primary text-white">
        <div className="max-w-5xl mx-auto px-5 py-20 md:py-24 text-center">
          <p className="text-baby-blue font-figtree font-bold tracking-widest uppercase text-xs md:text-sm">What we do</p>
          <h1 className="font-figtree font-black text-3xl md:text-5xl mt-3 tracking-tight text-white">
            Websites, SEO &amp; marketing that grow your business
          </h1>
          <p className="font-figtree text-base md:text-lg text-blue-100 max-w-2xl mx-auto mt-5">
            Strategy, design, and build from one Marietta team — plus the systems that keep customers coming in.
            Here&rsquo;s everything we do.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-5 py-16 md:py-20">
        {/* Featured: Web Design */}
        <Link
          href="/services/web-design"
          className="group grid grid-cols-1 md:grid-cols-2 bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <div className="p-8 md:p-10 flex flex-col justify-center">
            <span className="inline-block w-fit font-figtree text-[11px] font-extrabold tracking-wide uppercase text-white bg-accent px-2.5 py-1 rounded-md">
              Our core service
            </span>
            <h2 className="font-figtree font-black text-2xl md:text-3xl text-primary tracking-tight mt-3">Web Design &amp; Development</h2>
            <p className="font-figtree text-sm md:text-base text-gray-600 mt-2 mb-4">
              Custom websites that get you found locally and turn visitors into customers — not templates.
            </p>
            <Bullets items={[
              "Custom site built on modern tech (Next.js / React), fast & mobile-first",
              "Local SEO built in — pages for the towns and services you want to rank for",
              "Clear calls-to-action + lead capture so the site actually brings you work",
            ]} />
            <span className="mt-5 font-figtree text-sm font-bold text-accent group-hover:underline">Explore web design →</span>
          </div>
          <div className="relative min-h-[240px] bg-[#0c1426] order-first md:order-last">
            <Image src="/work/towne-lake.jpg" alt="Website built by Digital Mosaic Studios" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover object-top" />
          </div>
        </Link>

        <h2 className="font-figtree text-[13px] font-extrabold tracking-wide uppercase text-gray-500 mt-10 mb-5">Everything else we do</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {/* SEO — text first, screenshot below (matches Web Design) */}
          <Link href="/services/seo" className="group bg-white border border-gray-200 rounded-2xl p-6 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
            <h3 className="font-figtree font-extrabold text-lg text-primary">SEO &amp; Local Search</h3>
            <p className="font-figtree text-[13px] text-gray-600 mt-1 mb-3">Rank for what your customers actually type into Google.</p>
            <Bullets items={["Service + city pages that target real demand", "Google Business Profile + map-pack visibility", "Technical SEO: speed, structure, schema"]} />
            <div className="relative mt-4 rounded-lg overflow-hidden border border-gray-200 aspect-video bg-[#0c1426]">
              <span className="absolute left-2 top-2 z-10 font-figtree text-[9.5px] font-extrabold uppercase tracking-wide text-white bg-primary/75 px-2 py-0.5 rounded backdrop-blur-sm">Real client site</span>
              <Image src="/work/novelli.jpg" alt="Client site Digital Mosaic Studios optimized" fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover object-top" />
            </div>
            <span className="mt-4 font-figtree text-[13px] font-bold text-accent group-hover:underline">Explore SEO →</span>
          </Link>

          {/* Icon-band cards */}
          {iconCards.map((c) => (
            <Link key={c.name} href={c.href} className="group bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className={`relative h-[104px] flex items-center justify-center bg-gradient-to-br ${c.gradient}`}>
                <div className="absolute inset-0 opacity-50" style={dotGrid} aria-hidden="true" />
                <span className="absolute -right-3 -top-5 w-24 h-24 rounded-full bg-[#5ba3ff]/40 blur-2xl" aria-hidden="true" />
                <span className="relative z-10 text-white drop-shadow-md">{c.icon}</span>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <h3 className="font-figtree font-extrabold text-lg text-primary">{c.name}</h3>
                <p className="font-figtree text-[13px] text-gray-600 mt-1 mb-3">{c.one}</p>
                <Bullets items={c.bullets} />
                <span className="mt-4 font-figtree text-[13px] font-bold text-accent group-hover:underline">Learn more →</span>
              </div>
            </Link>
          ))}

          {/* CTA card */}
          <Link href="/contact" className="group sm:col-span-2 lg:col-span-3 bg-gray-50 border border-gray-200 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            <h3 className="font-figtree font-extrabold text-base text-primary">Not sure what you need?</h3>
            <p className="font-figtree text-[13px] text-gray-600 mt-2 mb-3">Tell us your goal — we&rsquo;ll point you to the right fix.</p>
            <span className="font-figtree text-[11px] font-extrabold uppercase tracking-wide text-white bg-accent px-3 py-1.5 rounded-md group-hover:bg-light-accent transition-colors">Free consultation</span>
          </Link>
        </div>
      </div>

      <EnhancedCTASection
        title="Ready to grow?"
        description="Websites, SEO, marketing, and automation — built and run by one Marietta team. Book a free consultation and let's map out what you need."
        buttons={[
          { text: "Book a Free Consultation", href: "/contact", variant: "primary" },
          { text: "See Our Work", href: "/work", variant: "secondary" },
        ]}
      />
    </main>
  );
}
