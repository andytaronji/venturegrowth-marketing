import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";

const url = "https://www.digitalmosaicstudios.com/ai-visibility-snapshot";
const title = "Free AI Visibility Snapshot: Does ChatGPT Recommend Your Business? | Digital Mosaic Studios";
const description =
  "Find out whether ChatGPT, Google's AI answers and Perplexity name your business. We run 10 real customer questions and send you the results, free.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", locale: "en_US", url, title, description, siteName: "Digital Mosaic Studios" },
  robots: { index: true, follow: true },
};

const gets = [
  "Which businesses ChatGPT, Google's AI answers and Perplexity name for 10 questions your customers ask",
  "Whether your business is one of them, and how it's described",
  "The websites and listings each engine pulled its answer from",
  "The first three fixes we'd make, in plain English",
  "Delivered by email within 3 business days",
];

const steps = [
  { t: "Tell us about your business", d: "Your website, your city and the services you most want to be found for." },
  { t: "We ask the AI engines", d: "We write 10 questions the way your customers would ask them and run each one through ChatGPT, Google and Perplexity." },
  { t: "You get the snapshot by email", d: "Within 3 business days: a short report of who got named, where you stand and what to fix first. No call required." },
];

const faqs = [
  {
    q: "Is the snapshot really free?",
    a: "Yes. No card, no contract and no call unless you want one. It's the fastest way for us to show you whether AI search is a problem or an opportunity for your business.",
  },
  {
    q: "What happens after the snapshot?",
    a: "Nothing, unless you want more. If you'd like the full picture, our AI visibility audit runs 25 customer questions through ChatGPT, Google and Perplexity and checks your crawler access, your listings and the sources the engines trust in your industry. It costs $497 for one location and up to 5 services, plus $150 for each additional location, and is credited toward your first month if you sign on for ongoing work.",
  },
  {
    q: "Why do the answers change when I ask myself?",
    a: "AI answers vary from one run to the next and by location. That's why we look for patterns across engines and questions instead of trusting a single answer.",
  },
];

export default function AiVisibilitySnapshotPage() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />

      <section className="bg-primary text-white">
        <div className="max-w-4xl mx-auto px-5 pt-24 pb-14 md:pt-28 md:pb-16 text-center">
          <span className="inline-block font-figtree text-[11px] font-extrabold tracking-widest uppercase text-white bg-accent px-3 py-1 rounded-md">
            Free · No call required
          </span>
          <h1 className="font-figtree font-black text-3xl md:text-5xl mt-4 tracking-tight leading-tight text-white">
            Does AI recommend your business?
          </h1>
          <p className="font-figtree text-base md:text-lg text-blue-100 max-w-2xl mx-auto mt-5">
            Customers now ask ChatGPT, Google and Perplexity who to hire. We&rsquo;ll check whether those answers name you, and send you the results free.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-5 py-14 md:py-16 grid grid-cols-1 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-2">
          <h2 className="font-figtree font-black text-2xl text-primary tracking-tight">What you get</h2>
          <ul className="mt-5 flex flex-col gap-3">
            {gets.map((g) => (
              <li key={g} className="flex gap-3 items-start">
                <span className="flex-shrink-0 mt-0.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-accent" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="h-[11px] w-[11px]">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className="font-figtree text-[15px] text-gray-800 leading-relaxed">{g}</span>
              </li>
            ))}
          </ul>

          <h2 className="font-figtree font-black text-2xl text-primary tracking-tight mt-10">How it works</h2>
          <ol className="mt-5 flex flex-col gap-4">
            {steps.map((s, i) => (
              <li key={s.t} className="flex gap-3 items-start">
                <span className="flex-shrink-0 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white font-figtree font-bold text-sm">{i + 1}</span>
                <span>
                  <span className="block font-figtree font-extrabold text-primary">{s.t}</span>
                  <span className="block font-figtree text-sm text-gray-700 mt-0.5">{s.d}</span>
                </span>
              </li>
            ))}
          </ol>

          <p className="font-figtree text-sm text-gray-700 mt-8">
            Want to understand how AI engines pick businesses first?{" "}
            <Link href="/services/aeo" className="text-[#0052a3] underline underline-offset-2 hover:text-primary">
              Read our AI search guide
            </Link>
            .
          </p>
        </div>

        <div className="lg:col-span-3">
          <ContactForm
            heading="Request your free snapshot"
            submitLabel="Send my snapshot request"
            defaultSubject="Free AI Visibility Snapshot"
            messagePlaceholder="Your website, the city or area you serve, and the 2–3 services you most want customers to find you for."
          />
        </div>
      </div>

      <section className="max-w-3xl mx-auto px-5 pb-16">
        <h2 className="font-figtree font-black text-2xl text-primary tracking-tight">Questions</h2>
        <div className="flex flex-col gap-3 mt-5">
          {faqs.map((f) => (
            <div key={f.q} className="bg-white border border-gray-200 rounded-xl px-5 py-4 shadow-sm">
              <h3 className="font-figtree font-extrabold text-base md:text-[17px] text-primary">{f.q}</h3>
              <p className="font-figtree text-sm text-gray-700 mt-2 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
