// AI search (AEO / GEO) content: the hub page and one page per engine.
//
// Every factual claim below comes from a source listed on the same page.
// Research pass dated December 16, 2026. Re-check before editing: this area
// changes faster than anything else in search (see the SEO/GEO/AEO standard).

export const AEO_REVIEWED = "December 16, 2026";
export const AEO_REVIEWED_ISO = "2026-12-16";

export interface AeoSource {
  title: string;
  publisher: string;
  url: string;
}

export interface AeoSection {
  /** Phrased as the question a reader (or an AI engine) is asking. */
  q: string;
  /** First paragraph is the direct answer; keep it short and quotable. */
  answer: string;
  more?: string[];
  bullets?: string[];
}

export interface AeoFaq {
  q: string;
  a: string;
}

export interface AeoPage {
  slug: string; // "" for the hub
  /** Set for pages outside /services/aeo (e.g. industry pages): the site path, e.g. "/industries/med-spas". */
  path?: string;
  /** "industry" pages reuse this layout with their own service name and CTA. */
  kind?: "aeo" | "industry";
  serviceName?: string;
  ctaTitle?: string;
  reviewed?: string;
  reviewedISO?: string;
  name: string; // breadcrumb + card name
  metaTitle: string;
  metaDescription: string;
  badge: string;
  h1: string;
  lead: string;
  sections: AeoSection[];
  whatWeDo: { t: string; d: string }[];
  faqs: AeoFaq[];
  sources: AeoSource[];
}

const SRC = {
  googleAi: {
    title: "AI features and your website",
    publisher: "Google Search Central (updated Dec 2, 2026)",
    url: "https://developers.google.com/search/docs/appearance/ai-features",
  },
  openaiBots: {
    title: "Overview of OpenAI crawlers",
    publisher: "OpenAI",
    url: "https://developers.openai.com/api/docs/bots",
  },
  openaiFaq: {
    title: "Publishers and developers FAQ",
    publisher: "OpenAI Help Center",
    url: "https://help.openai.com/en/articles/12627856-publishers-and-developers-faq",
  },
  perplexityBots: {
    title: "Perplexity crawlers",
    publisher: "Perplexity",
    url: "https://docs.perplexity.ai/guides/bots",
  },
  perplexityRobots: {
    title: "How does Perplexity follow robots.txt?",
    publisher: "Perplexity Help Center",
    url: "https://hub-prod.perplexity.ai/hub/technical-faq/how-does-perplexity-follow-robots-txt",
  },
  searchlessPerplexity: {
    title: "How Perplexity chooses sources: citation mechanics and retrieval patterns",
    publisher: "Searchless (2026, summarizing Qwairy and Omniscient Digital data)",
    url: "https://dev.to/searchless_ai/how-perplexity-chooses-sources-citation-mechanics-retrieval-patterns-and-what-gets-recommended-136h",
  },
  steadyDemand: {
    title: "AI Overviews and AI Mode cite local businesses in almost opposite ways",
    publisher: "Steady Demand (Aug 2026, revised Sep 9, 2026)",
    url: "https://www.steadydemand.com/?p=4932",
  },
  brightLocal: {
    title: "Top sources and directories for local AI search",
    publisher: "BrightLocal (2026)",
    url: "https://www.brightlocal.com/resources/ai-directory-sources/",
  },
  sejLocal: {
    title: "AI Overviews now answer most local searches",
    publisher: "Search Engine Journal (Jul 2026)",
    url: "https://www.searchenginejournal.com/ai-overviews-now-answer-most-local-searches-how-to-get-cited/580757/",
  },
  seerBing: {
    title: "87% of SearchGPT citations match Bing's top results",
    publisher: "Seer Interactive",
    url: "https://www.seerinteractive.com/insights/87-percent-of-searchgpt-citations-match-bings-top-results",
  },
  ahrefsOverlap: {
    title: "Only 12% of AI-cited URLs rank in Google's top 10 for the original prompt",
    publisher: "Ahrefs",
    url: "https://ahrefs.com/blog/ai-search-overlap/",
  },
  ahrefsLlms: {
    title: "We analyzed 137K sites: 97% of llms.txt files never get read",
    publisher: "Ahrefs (2026)",
    url: "https://ahrefs.com/blog/llmstxt-study/",
  },
  surferPerplexity: {
    title: "How to improve visibility in Perplexity: what the data actually says",
    publisher: "Surfer (Jul 2026)",
    url: "https://surferseo.com/blog/improve-visibility-in-perplexity/",
  },
} satisfies Record<string, AeoSource>;

export const AEO_HUB: AeoPage = {
  slug: "",
  name: "AI Search Optimization",
  metaTitle: "AI Search Optimization (AEO) for Local Businesses | Digital Mosaic Studios",
  metaDescription:
    "Get your business named in ChatGPT, Google AI Overviews and Perplexity answers. Marietta-based AEO for metro Atlanta businesses. Start with a free AI visibility snapshot.",
  badge: "AEO · GEO · AI search",
  h1: "Get named when customers ask AI who to hire",
  lead:
    "More of your customers now ask ChatGPT, Google's AI answers or Perplexity before they ever see a list of links. AI search optimization (also called AEO or GEO) is the work of making sure those answers name your business, describe it correctly and link to you.",
  sections: [
    {
      q: "What is AI search optimization (AEO)?",
      answer:
        "AI search optimization is making your business easy for AI answer engines to find, trust and cite. The engines search the web, pick a handful of sources and write one answer from them. AEO is about being one of those sources.",
      more: [
        "It overlaps with SEO but isn't the same job. A page can rank on Google and still never show up in a ChatGPT answer, because each engine searches its own way and cites only a few sources.",
      ],
    },
    {
      q: "Why does it matter for a local business?",
      answer:
        "Because AI answers now sit above the map and the links for many local searches. A Whitespark study reported by Search Engine Journal found AI Overviews on 68% of local searches, compared with 39% that showed a local map pack.",
      more: [
        "The same article notes that price and cost questions trigger AI Overviews very often, and most local businesses never answer them on their own sites. When you don't publish an answer, the AI writes one from someone else's page.",
      ],
    },
    {
      q: "Do ChatGPT, Google and Perplexity pick sources the same way?",
      answer:
        "No. Each engine leans on different sources, so visibility in one doesn't carry over to the others.",
      bullets: [
        "ChatGPT rewrites a question into several searches and pulls results largely from Bing's index plus OpenAI's own crawler. In Seer Interactive's study, 87% of its citations matched Bing's top results.",
        "Google's AI Overviews cited the business's own website for 70.7% of local citations in a Steady Demand study of about 4,000 local searches. Google's AI Mode went the other way: 79.8% of its local citations pointed to Google Maps and Business Profiles.",
        "Perplexity runs its own crawler and usually shows more sources per answer, so a clear, well-structured page has more chances to be included.",
      ],
      more: [
        "Across platforms, an Ahrefs analysis found only about 12% of AI-cited URLs also rank in Google's top 10 for the same prompt. Ranking well is still the base, but it isn't the whole job.",
      ],
    },
    {
      q: "Which sources do AI engines trust most for local businesses?",
      answer:
        "Your Google Business Profile first, then review sites and directories, then your own website. In BrightLocal's 2026 study of nearly 2 million citations across 1,355 business locations, Google Business Profiles were 28.6% of all citations and Yelp was next at about 9.5%.",
      more: [
        "That's why consistent listings (same name, phone, hours and services everywhere) and steady, recent reviews matter as much as anything on your site.",
      ],
    },
    {
      q: "Do I need llms.txt or special AI markup?",
      answer:
        "No. Google says its AI features don't need any new machine-readable files, AI text files or special markup, and that Google Search ignores llms.txt. An Ahrefs study of 137,000 sites found 97% of llms.txt files got no requests at all.",
      more: [
        "What does matter: the engines' crawlers are allowed in, your pages are indexed, and the facts on them are clear, current and consistent with your listings. We still publish an llms.txt on our own site because it costs nothing, but we don't sell it as a ranking lever.",
      ],
    },
  ],
  whatWeDo: [
    { t: "Ask the real questions", d: "We run the questions your customers ask (\"best ___ in Marietta\", \"how much does ___ cost\") through ChatGPT, Google and Perplexity and record who gets named and which sources get cited." },
    { t: "Open the doors", d: "Make sure Googlebot, Bingbot, OAI-SearchBot and PerplexityBot can reach and index your pages, and that Bing has your site, since ChatGPT leans on it." },
    { t: "Fix your facts everywhere", d: "Google Business Profile, Bing Places, Yelp, Apple and the directories in your industry, all saying the same thing as your site." },
    { t: "Answer first, on your own site", d: "Service and city pages that answer the question in the first sentence, publish real price ranges, and back it up with reviews and examples." },
    { t: "Earn mentions elsewhere", d: "AI engines lean on third-party sources. We go after reviews, local press, partner pages and industry directories that the engines already cite." },
    { t: "Re-check every month", d: "Same questions, run more than once (answers vary), plus Search Console's AI reporting and ChatGPT referral traffic in Google Analytics." },
  ],
  faqs: [
    {
      q: "How is AEO different from SEO?",
      a: "SEO aims to rank a page in a list of links. AEO aims to get your business named and cited inside the answer itself. Good SEO is the foundation, since the engines search the web first, but AEO adds Bing, listings, reviews and third-party mentions, and it tracks answers instead of rankings.",
    },
    {
      q: "Can you guarantee ChatGPT will recommend my business?",
      a: "No, and nobody honestly can. AI answers change from one run to the next and the engines don't publish their rules. What we can do is fix what's provably in the way, measure the same questions every month, and show you what moved.",
    },
    {
      q: "How long does it take to show up in AI answers?",
      a: "Fixes to crawler access can register within about a day for ChatGPT, according to OpenAI. Listing, review and content changes usually take weeks to a few months to show up consistently, because the engines need to re-crawl and re-rank the sources they rely on.",
    },
    {
      q: "What does the free AI visibility snapshot include?",
      a: "We ask ChatGPT, Google's AI answers and Perplexity 10 questions your customers would ask about your service in your area, and email you a short report within 3 business days: which businesses each one names, whether you're among them, and which websites they pull from. No call required.",
    },
    {
      q: "What does a full AI visibility audit cost?",
      a: "$497 for one location and up to 5 services, plus $150 for each additional location. It covers 25 questions your customers ask, run through ChatGPT, Google and Perplexity. If you sign on for monthly work afterward, the audit fee is credited toward your first month.",
    },
  ],
  sources: [SRC.sejLocal, SRC.seerBing, SRC.steadyDemand, SRC.searchlessPerplexity, SRC.ahrefsOverlap, SRC.brightLocal, SRC.googleAi, SRC.ahrefsLlms],
};

export const AEO_PLATFORMS: AeoPage[] = [
  {
    slug: "chatgpt",
    name: "ChatGPT",
    metaTitle: "How to Get Your Business Recommended by ChatGPT | Digital Mosaic Studios",
    metaDescription:
      "How ChatGPT search picks which businesses to cite, and what actually moves it: Bing, OAI-SearchBot access, listings and third-party mentions. Free AI visibility snapshot.",
    badge: "AI search · ChatGPT",
    h1: "Getting your business named in ChatGPT answers",
    lead:
      "When someone asks ChatGPT who to hire, it usually searches the web, reads a small set of pages and names a few businesses. Here's how it chooses those pages, and what a local business can do about it.",
    sections: [
      {
        q: "How does ChatGPT decide which websites to cite?",
        answer:
          "It turns the question into several web searches, gathers candidate pages, and cites the few that answer the question most directly. Those candidates come largely from Bing's search index and from pages OpenAI's own crawler, OAI-SearchBot, can reach.",
        more: [
          "That's why ChatGPT can name different businesses than Google's top results. You're being judged by a different search engine, and only a handful of sources make it into each answer.",
        ],
      },
      {
        q: "Does ranking on Bing matter for ChatGPT?",
        answer:
          "Yes, more than most businesses expect. Seer Interactive compared ChatGPT search citations with search results for the same questions and found 87% matched Bing's top results, with most in Bing's top 10.",
        more: [
          "Many local businesses have never opened Bing Webmaster Tools or claimed Bing Places. For ChatGPT visibility, that's often the first gap we close.",
        ],
      },
      {
        q: "Can my website block ChatGPT without knowing it?",
        answer:
          "Yes. If your robots.txt or a security service blocks OAI-SearchBot, OpenAI says your content won't be used in ChatGPT search answers. You may still appear as a bare link, but without the summary.",
        more: [
          "OpenAI recommends allowing OAI-SearchBot and says changes to robots.txt take about 24 hours to register. GPTBot is a separate crawler used for model training; you can block it and still allow OAI-SearchBot for search.",
        ],
      },
      {
        q: "How do I know if ChatGPT is sending me customers?",
        answer:
          "Look for visits tagged utm_source=chatgpt.com in Google Analytics. OpenAI says ChatGPT adds that tag automatically to links people click in its search answers.",
        more: [
          "Clicks are only part of it. Many people read the answer, then search your name or call you directly, so we track your brand searches and calls alongside the referral numbers.",
        ],
      },
    ],
    whatWeDo: [
      { t: "Check crawler access", d: "Confirm OAI-SearchBot can reach your pages through robots.txt and any firewall or bot-blocking service on your host." },
      { t: "Get you into Bing", d: "Verify your site in Bing Webmaster Tools, submit the sitemap, turn on IndexNow so new pages are found fast, and claim Bing Places." },
      { t: "Make answers easy to lift", d: "Lead each service page with a one-sentence answer, list prices and service areas plainly, and keep facts identical to your listings." },
      { t: "Build third-party proof", d: "Reviews, directory profiles and local mentions on the kinds of sites ChatGPT already cites for your industry and city." },
      { t: "Track the same prompts", d: "Run your customers' questions repeatedly each month and report how often you're named, not just whether you were named once." },
    ],
    faqs: [
      {
        q: "Does ChatGPT use Google results?",
        a: "Studies so far show ChatGPT's citations line up much more closely with Bing than with Google. That can change as OpenAI updates its search, which is why we re-check every month instead of assuming.",
      },
      {
        q: "Should I block GPTBot?",
        a: "That's your call. GPTBot is for training OpenAI's models; OAI-SearchBot is for ChatGPT search. Blocking GPTBot doesn't remove you from ChatGPT search as long as OAI-SearchBot is allowed.",
      },
      {
        q: "Why did ChatGPT name my competitor and not me?",
        a: "Usually because the pages it found answered the question more directly, or because third-party sites mention your competitor and not you. The free snapshot shows which sources it used, which tells you where the gap is.",
      },
    ],
    sources: [SRC.openaiBots, SRC.openaiFaq, SRC.seerBing, SRC.ahrefsOverlap],
  },
  {
    slug: "google-ai-overviews",
    name: "Google AI Overviews & Gemini",
    metaTitle: "Google AI Overviews, AI Mode & Gemini for Local Businesses | Digital Mosaic Studios",
    metaDescription:
      "How Google's AI Overviews and AI Mode choose local businesses to cite, what Google says you don't need, and what moves the needle. Free AI visibility snapshot.",
    badge: "AI search · Google",
    h1: "Showing up in Google's AI Overviews, AI Mode and Gemini",
    lead:
      "Google now answers many local searches with an AI summary before the map and the links. The rules are closer to regular Google SEO than most people think, with one big twist for local businesses.",
    sections: [
      {
        q: "What does Google say you need to appear in AI Overviews?",
        answer:
          "The same things you need for regular search: the page must be indexed and eligible to show a snippet. Google says there are no extra requirements and no special optimization for its AI features.",
        more: [
          "Google also says it doesn't use llms.txt, that no special schema is required for AI features, and that you don't need to rewrite or chunk your content for AI. Structured data still helps with rich results.",
        ],
      },
      {
        q: "Do AI Overviews and AI Mode cite the same kinds of sources?",
        answer:
          "Not for local searches. A Steady Demand study of about 4,000 AI Overviews and 4,000 AI Mode local searches found AI Overviews cited the business's own website for 70.7% of local citations, while AI Mode cited Google Maps and Business Profiles for 79.8%.",
        more: [
          "So a strong website mostly helps you in AI Overviews, and a strong, complete Google Business Profile mostly helps you in AI Mode. Most local businesses need both.",
        ],
      },
      {
        q: "Should I make a page for every way someone might ask?",
        answer:
          "No. Google explains that its AI runs several related searches at once (query fan-out), and it warns that creating pages for those variations mainly to influence AI answers violates its scaled content abuse spam policy.",
        more: [
          "Fewer, genuinely useful pages win: one strong page per service, and city pages only where you have real local substance to add.",
        ],
      },
      {
        q: "How can I see whether Google's AI is showing my business?",
        answer:
          "Search Console now reports AI Overviews and AI Mode performance, including the groups of queries that led to your site appearing and how often AI responses linked to you.",
        more: [
          "We pair that report with manual checks of your customers' real questions, because the report only covers searches where your site was shown.",
        ],
      },
    ],
    whatWeDo: [
      { t: "Complete your Business Profile", d: "Categories, services, service areas, hours, photos and Q&A filled in and kept current, since AI Mode leans on it heavily." },
      { t: "Keep reviews coming", d: "A simple, steady review request routine, with replies, so your profile stays current." },
      { t: "Strengthen service pages", d: "Clear answers, real price ranges, service areas and examples on your own site, which AI Overviews cite most for local searches." },
      { t: "Technical basics", d: "Indexing, snippet eligibility, page speed, clean structure and truthful schema, all checked in Search Console." },
      { t: "Measure in Search Console", d: "Track the AI Overviews and AI Mode report monthly next to your manual prompt checks." },
    ],
    faqs: [
      {
        q: "Is Gemini the same as AI Overviews?",
        a: "They're related but separate products. AI Overviews and AI Mode live inside Google Search; Gemini is Google's standalone assistant. All three draw on Google's search systems, so the same groundwork helps across them.",
      },
      {
        q: "Can I opt out of AI Overviews?",
        a: "Google offers controls for how your content is used, but opting out of snippets also limits how you appear in regular results. For most local businesses, the better move is to make sure what Google says about you is accurate.",
      },
      {
        q: "Do I need FAQ schema for AI Overviews?",
        a: "Google says no special markup is required for AI features. We still use FAQ and service schema where it truthfully matches the page, because it helps Google understand the page and can earn rich results.",
      },
    ],
    sources: [SRC.googleAi, SRC.steadyDemand, SRC.sejLocal, SRC.brightLocal],
  },
  {
    slug: "perplexity",
    name: "Perplexity",
    metaTitle: "How to Get Cited by Perplexity AI | Digital Mosaic Studios",
    metaDescription:
      "How Perplexity finds and cites sources, why its answers list more websites, and what a local business can do to be one of them. Free AI visibility snapshot.",
    badge: "AI search · Perplexity",
    h1: "Getting cited in Perplexity answers",
    lead:
      "Perplexity shows its sources more openly than any other AI engine, and it tends to list more of them. That makes it a good place for a smaller business to earn a citation, if its pages are easy to read and answer the question fast.",
    sections: [
      {
        q: "How does Perplexity find the pages it cites?",
        answer:
          "Perplexity runs its own crawler, PerplexityBot, to index the web, and a separate fetcher, Perplexity-User, that visits pages when a person's question calls for them. Perplexity recommends allowing PerplexityBot in robots.txt if you want to appear in its results.",
        more: [
          "Perplexity-User acts on a person's request, so Perplexity says it generally doesn't follow robots.txt rules. PerplexityBot, the crawler that builds its index, does.",
        ],
      },
      {
        q: "What kind of content does Perplexity cite?",
        answer:
          "Pages that confirm the question and answer it right away. In Surfer's analysis of more than 650,000 AI answers, Perplexity's top factors all came down to whether the content matched and answered the query before the reader had to scroll.",
        more: [
          "Surfer also found Perplexity had the most stable sources of the engines it tracked: once a page earns a citation, it's more likely to keep it.",
        ],
      },
      {
        q: "Does ranking on Google help with Perplexity?",
        answer:
          "Somewhat. In Ahrefs' comparison of AI citations with search results, Perplexity was the outlier: nearly 1 in 3 of its citations pointed to pages ranking in Google's top 10 for the same prompt, far more than the other assistants.",
        more: [
          "Good, well-ranked pages are a strong starting point here, more than with ChatGPT.",
        ],
      },
    ],
    whatWeDo: [
      { t: "Allow PerplexityBot", d: "Check robots.txt and any bot protection on your host so Perplexity's crawler can index your pages." },
      { t: "Answer in the first lines", d: "Put the direct answer, price range or service area at the top of the page, with the detail underneath." },
      { t: "Strengthen rankings", d: "Solid on-page SEO for your main services, since Perplexity's citations overlap with top-ranking pages more than other engines'." },
      { t: "Keep pages current", d: "Update prices, hours and service details when they change so the version Perplexity reads is the right one." },
    ],
    faqs: [
      {
        q: "Is Perplexity worth the effort for a local business?",
        a: "It's smaller than ChatGPT and Google, but its answers list many sources and those citations tend to stick. The work that earns a Perplexity citation, clear answers on well-built pages, helps with the other engines too.",
      },
      {
        q: "Does Perplexity use my content to train AI models?",
        a: "Perplexity says it doesn't build foundation models and that PerplexityBot doesn't collect content for training large language models. It indexes pages for search.",
      },
    ],
    sources: [SRC.perplexityBots, SRC.perplexityRobots, SRC.searchlessPerplexity, SRC.surferPerplexity, SRC.ahrefsOverlap],
  },
];

export function getAeoPlatform(slug: string) {
  return AEO_PLATFORMS.find((p) => p.slug === slug);
}
