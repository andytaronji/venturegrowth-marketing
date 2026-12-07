import type { MetadataRoute } from 'next';
import { blogPosts } from '@/data/blogPosts';
import { CITIES, MATRIX_SERVICE_SLUGS } from '@/data/serviceCities';

const SITE = 'https://www.digitalmosaicstudios.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  // Static pages that exist on the site today.
  // When new service / service-city pages are added, add them here.
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE}`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${SITE}/services`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE}/services/web-design`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE}/services/seo`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE}/services/social-media`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE}/services/digital-marketing`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE}/services/photography`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/work`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/service-areas`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${SITE}/privacy-policy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];

  // Every blog post now has its own indexable URL.
  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => {
    const parsed = post.date ? new Date(post.date) : now;
    const lastModified = isNaN(parsed.getTime()) ? now : parsed;
    return {
      url: `${SITE}/blog/${post.id}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    };
  });

  // Service × city matrix pages.
  const serviceCityPages: MetadataRoute.Sitemap = MATRIX_SERVICE_SLUGS.flatMap((slug) =>
    CITIES.map((c) => ({
      url: `${SITE}/services/${slug}/${c.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))
  );

  return [...staticPages, ...blogPages, ...serviceCityPages];
}
