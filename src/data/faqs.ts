// Digital Mosaic Studios — FAQ data (single source of truth for the /faq page AND the FAQPage schema).
// HONESTY RULES: every answer must be true to the real offering. No invented stats, timelines, or guarantees.
// Pricing is intentionally kept consultation-framed (exact figures confirmed with Andrew before any are published).
// Answers lead with the direct answer first (AEO: better for AI snippets). See owner-confirm notes at the bottom.

export interface FAQ {
  q: string;
  a: string;
  category: 'General' | 'Web Design' | 'SEO' | 'Social Media' | 'Digital Marketing';
}

export const faqs: FAQ[] = [
  // ---- General ----
  {
    category: 'General',
    q: 'What services does Digital Mosaic Studios offer?',
    a: 'We help small and local businesses grow online with web design and development, SEO, social media marketing, digital marketing strategy, and professional photography — strategy and build under one roof.',
  },
  {
    category: 'General',
    q: 'What areas do you serve?',
    a: 'We’re based in Marietta, Georgia and serve businesses across metro Atlanta — including Woodstock, Kennesaw, Roswell, Alpharetta, and Canton — with remote work available for clients beyond the metro.',
  },
  {
    category: 'General',
    q: 'What makes Digital Mosaic Studios different from other agencies?',
    a: 'We lead with digital strategy. Before building anything, we map out a complete digital-marketing roadmap — how each piece (site, SEO, content, social) works together and compounds over time — then execute against that plan. You get both the strategy and the hands-on implementation from one team.',
  },
  {
    category: 'General',
    q: 'How long does a project take?',
    a: 'It depends on scope. A focused small-business project can start coming together in about a week, while larger or more custom builds take longer. We set a clear timeline for your specific project during the free consultation.',
  },
  {
    category: 'General',
    q: 'Is a new website or better SEO worth it for a small business?',
    a: 'For most local businesses, yes. A fast, findable website plus steady local SEO is how new customers discover you when they search — and we focus on the winnable local searches first so the investment works as hard as it can.',
  },
  {
    category: 'General',
    q: 'Do I have to sign a long-term contract?',
    a: 'No long-term lock-in. Website projects run on a simple agreement signed by both sides, with a 50% deposit (plus any materials needed) to get started. Ongoing services like SEO, social media, and hosting are month-to-month — you can adjust or stop anytime. We’d rather earn your business every month than trap you in a contract.',
  },
  {
    category: 'General',
    q: 'How do I get started?',
    a: 'Book a free consultation through our contact form. We’ll talk through your goals, look at where you are now, and map out the strategy and next steps — no obligation.',
  },

  // ---- Web Design ----
  {
    category: 'Web Design',
    q: 'How much does a website cost?',
    a: 'Website pricing depends on what your business actually needs, so we scope it during a free consultation rather than quoting a one-size-fits-all number. We work hard to keep quality web design accessible for small businesses, and you’ll get a clear quote before any work begins.',
  },
  {
    category: 'Web Design',
    q: 'How long does it take to build a website?',
    a: 'A focused business website can come together in about a week; larger or more custom builds take longer. We confirm the timeline for your project up front during the consultation.',
  },
  {
    category: 'Web Design',
    q: 'Can you redesign my existing website, or do you only build new ones?',
    a: 'Often we can redesign it. We’ll review your current site and recommend whether a refresh or a full rebuild gives you the best result for your budget and goals.',
  },
  {
    category: 'Web Design',
    q: 'Do I own my website, content, and domain?',
    a: 'You can. We offer a release option — once it’s settled, the website, its content, and the domain transfer to you to own outright. We’ll walk through exactly what’s included during your consultation.',
  },
  {
    category: 'Web Design',
    q: 'What do you build websites on?',
    a: 'We build on modern, fast frameworks like Next.js and React, and we can take on a wide range of custom builds. We match the approach to what your project actually needs rather than forcing it into a one-size template.',
  },
  {
    category: 'Web Design',
    q: 'Can you handle hosting, domains, and email setup for me?',
    a: 'Yes. We can register your domain, host the site for you, and set up your professional email and workspace accounts. These come as add-ons priced to your setup, which we’ll go over in your consultation.',
  },
  {
    category: 'Web Design',
    q: 'Do you provide ongoing website maintenance and updates?',
    a: 'Yes. We offer ongoing updates, security monitoring, performance checks, and content changes to help keep your site fast, current, and protected after launch.',
  },
  {
    category: 'Web Design',
    q: 'Will my website actually show up on Google?',
    a: 'We build SEO in from the start — clean structure, fast performance, mobile-first design, and proper structured data — so your site is set up to be found. Ranking still builds over time as your site gains authority, which is where our ongoing SEO work comes in.',
  },

  // ---- SEO ----
  {
    category: 'SEO',
    q: 'How long does SEO take to work?',
    a: 'SEO compounds over months, not days. Most sites see meaningful movement over roughly three to six months as pages get indexed and authority builds — faster on lower-competition local terms, slower on competitive ones. We prioritize the winnable local searches first so progress shows up sooner. No one can guarantee specific rankings, but this is how durable results get built.',
  },
  {
    category: 'SEO',
    q: 'What is local SEO and why does it matter?',
    a: 'Local SEO helps your business show up when nearby customers search for what you do — “near me,” “in Atlanta,” “in Marietta.” It combines your website, your Google Business Profile, and your reviews so you appear in both the map results and the regular search results.',
  },
  {
    category: 'SEO',
    q: 'Do you optimize for AI search and answer engines?',
    a: 'Yes — answer-engine optimization (AEO) is a focus of ours. We structure content as clear questions and concise answers with proper schema so your business can be surfaced and cited by AI answer tools and Google’s featured snippets, not just traditional search.',
  },

  // ---- Social Media ----
  {
    category: 'Social Media',
    q: 'What do your social media services include?',
    a: 'Our social packages start with a set number of original posts created and delivered for you each month (about one a week), and scale up to full account management where we handle posting and engagement for you. We confirm the right package in your consultation.',
  },

  // ---- Digital Marketing ----
  {
    category: 'Digital Marketing',
    q: 'What does your digital marketing include?',
    a: 'Depending on your goals, it can include a digital-strategy roadmap, content creation, website and SEO audits, and marketing analysis — a plan for how all your marketing works together and grows over time. We shape the exact mix around your goals in a free consultation.',
  },
  {
    category: 'Digital Marketing',
    q: 'How do you measure and report results?',
    a: 'We track the metrics that matter — traffic, search rankings, leads, and conversions — and share them in plain, clear reports so you can always see what your investment is doing.',
  },
  {
    category: 'Digital Marketing',
    q: 'Do you run paid ads, or focus on organic growth?',
    a: 'Both — it depends on your budget and goals. We can focus on organic growth through SEO, content, and social, run paid ads, or combine the two. We’ll recommend the right mix for where your business is right now.',
  },
];

/*
OWNER NOTES (status as of 2026-12-05):
RESOLVED by Andrew:
- Phone: 404-861-7744 is also the DMS number. OK to use.
- Web-design pricing: ~$120 is PER PAGE, varies static vs. dynamic (working buttons, etc.). Kept consultation-framed in copy.
- Social: $30/post; ~$120 = 4 posts/mo; $250/mo management is an ADD-ON on top of post cost. Kept consultation-framed in copy.
- Ownership: clients can own site/content/domain via a release option (added to FAQ).
- Platform: Next.js / React, plus custom builds (added to FAQ; "built with Claude" phrased as modern/custom tooling).
- Hosting/domains/email: offered as scope-priced add-ons (added to FAQ).
- Paid ads: both organic and paid depending on budget/goals (added to FAQ).

- Contract/retainer: DECIDED. Builds = contract signed by both parties, 50% deposit of total + 100% of materials
  to start. Recurring (SEO/social/hosting) = month-to-month, no lock-in, cancel anytime; hosting monthly, scope-based.
  (Added to FAQ as "Do I have to sign a long-term contract?")

RESOLVED (Dec 6):
- Custom automation (formerly "Custom SaaS tools"): REAL offering, now presented honestly on /services + /work as
  "Custom Automation" (subscription systems we build + run for clients); internals kept private. Naming aligned
  across footers, schema and metadata. Dead ReviewSchema.tsx (fabricated reviews) deleted.
*/
