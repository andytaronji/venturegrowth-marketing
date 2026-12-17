import type { MetadataRoute } from 'next';
import { blogPosts } from '@/data/blogPosts';
import { CITIES, MATRIX_SERVICE_SLUGS } from '@/data/serviceCities';
import { AEO_PLATFORMS } from '@/data/aeo';
import { CITY_GUIDES } from '@/data/cityGuides';
import { CASE_STUDIES } from '@/data/caseStudies';
import pageDates from '@/data/pageDates.json';

const SITE = 'https://www.digitalmosaicstudios.com';

// Real "last changed" dates per page, from git (scripts/page-dates.mjs).
// Run `npm run page-dates` and commit the JSON whenever page content changes.
const DATES = pageDates as Record<string, string>;
const FALLBACK = '2026-12-16';

function changed(route: string): Date {
  return new Date(`${DATES[route] ?? FALLBACK}T12:00:00-05:00`);
}

type Freq = NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
const page = (route: string, changeFrequency: Freq, priority: number) => ({
  url: route === '/' ? SITE : `${SITE}${route}`,
  lastModified: changed(route),
  changeFrequency,
  priority,
});

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    page('/', 'weekly', 1.0),
    page('/services', 'monthly', 0.9),
    page('/services/web-design', 'monthly', 0.9),
    page('/services/seo', 'monthly', 0.9),
    page('/services/aeo', 'monthly', 0.9),
    ...AEO_PLATFORMS.map((p) => page(`/services/aeo/${p.slug}`, 'monthly', 0.8)),
    page('/ai-visibility-snapshot', 'monthly', 0.8),
    page('/services/med-spa-marketing', 'monthly', 0.8),
    page('/services/social-media', 'monthly', 0.9),
    page('/services/digital-marketing', 'monthly', 0.9),
    page('/services/photography', 'monthly', 0.8),
    page('/work', 'monthly', 0.8),
    ...CASE_STUDIES.map((c) => page(`/work/${c.slug}`, 'monthly', 0.7)),
    page('/service-areas', 'monthly', 0.7),
    ...CITY_GUIDES.map((g) => page(`/service-areas/${g.slug}`, 'monthly', 0.8)),
    page('/faq', 'monthly', 0.7),
    page('/about', 'monthly', 0.7),
    page('/about/facts', 'monthly', 0.6),
    page('/contact', 'monthly', 0.8),
    page('/blog', 'weekly', 0.7),
    page('/privacy-policy', 'yearly', 0.3),
  ];

  // Each blog post: its own publish date.
  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => {
    const parsed = post.date ? new Date(post.date) : changed('/blog');
    const lastModified = isNaN(parsed.getTime()) ? changed('/blog') : parsed;
    return {
      url: `${SITE}/blog/${post.id}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    };
  });

  // Service x city matrix pages: the date their template or data last changed.
  const serviceCityPages: MetadataRoute.Sitemap = MATRIX_SERVICE_SLUGS.flatMap((slug) =>
    CITIES.map((c) => ({
      url: `${SITE}/services/${slug}/${c.slug}`,
      lastModified: changed(`/services/${slug}/[city]`),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  );

  return [...staticPages, ...blogPages, ...serviceCityPages];
}
