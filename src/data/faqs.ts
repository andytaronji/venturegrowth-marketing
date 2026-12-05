// Digital Mosaic Studios — FAQ data (single source of truth for the /faq page AND the FAQPage schema).
// HONESTY RULES: every answer must be true to the real offering. No invented stats, timelines, or guarantees.
// Pricing is intentionally kept consultation-framed here (exact figures confirmed with Andrew before any are published).
// See the review notes at the bottom for items flagged for Andrew's confirmation.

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
    a: 'Turnaround starts at about one week, depending on scope. We set a clear timeline for your specific project during the free consultation.',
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
    a: 'Every site is scoped to what your business actually needs, so we set pricing during a free consultation to fit your goals and budget rather than quoting a one-size-fits-all number. We work hard to keep quality web design accessible for small businesses.',
  },
  {
    category: 'Web Design',
    q: 'How long does it take to build a website?',
    a: 'A focused business website can come together in about a week; larger or more custom builds take longer. We confirm the timeline for your project up front during the consultation.',
  },
  {
    category: 'Web Design',
    q: 'Do you provide ongoing website maintenance and updates?',
    a: 'Yes. We can handle ongoing updates, security, performance, and content changes so your site stays fast, current, and secure after launch.',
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
    a: 'SEO compounds over months, not days. Most sites see meaningful movement over roughly three to six months as pages get indexed and authority builds — faster on lower-competition local terms, slower on competitive ones. We prioritize the winnable local searches first so progress shows up sooner.',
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
    a: 'Our social packages start with a set amount of original content created and delivered for you each month (about one piece a week), and scale up to full account management where we run the posting and engagement for you. We confirm the right package in your consultation.',
  },

  // ---- Digital Marketing ----
  {
    category: 'Digital Marketing',
    q: 'What does your digital marketing include?',
    a: 'It’s built around a consultation and your goals. Depending on what you need, it can include content creation, website and SEO audits, marketing analysis, and a digital-strategy roadmap — a plan for how your marketing works together and grows over time.',
  },
];

/*
REVIEW NOTES — items flagged for Andrew to confirm before exact figures go live:
- Web design price: Andrew mentioned "$120 / site design." Kept consultation-framed here because $120 for a full
  website reads as unusually low to a prospect (could undercut perceived value or look like a typo). Confirm whether
  that's a starting price, per-page, or intentional positioning before publishing a number.
- Social pricing: Andrew mentioned ~$120 for 4 pieces/month and a $250/month minimum for full management. Kept
  descriptive here; confirm exact figures before publishing them.
- Contact phone: the old FAQ listed 404-861-7744 (the Gardening Thyme / Towne Lake line). Confirm the correct DMS
  contact number before putting a phone number on the FAQ/contact.
- "Custom SaaS tools": the old FAQ claimed this as a service. Dropped here because it isn't in Andrew's stated
  offering (web design, SEO, social, digital marketing, photography). Add back only if it's real.
*/
