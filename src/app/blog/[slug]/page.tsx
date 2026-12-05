import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts, getBlogPostBySlug, ContentSection } from '@/data/blogPosts';
import EnhancedCTASection from '@/components/EnhancedCTASection';

const SITE = 'https://www.digitalmosaicstudios.com';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.id }));
}

function absImage(image: string): string {
  if (!image) return `${SITE}/temp-logo.png`;
  return image.startsWith('http') ? image : `${SITE}${image}`;
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getBlogPostBySlug(params.slug);
  if (!post) {
    return { title: 'Post Not Found | Digital Mosaic Studios' };
  }
  const url = `${SITE}/blog/${post.id}`;
  const description = post.seoData?.metaDescription || post.excerpt;
  const image = absImage(post.image);
  return {
    title: `${post.title} | Digital Mosaic Studios`,
    description,
    keywords: post.seoData?.keywords?.join(', ') || post.tags.join(', '),
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description,
      type: 'article',
      url,
      siteName: 'Digital Mosaic Studios',
      images: [{ url: image, width: 1200, height: 630, alt: post.title }],
      publishedTime: post.date,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description,
      images: [image],
    },
  };
}

function renderSection(section: ContentSection, index: number) {
  switch (section.type) {
    case 'heading': {
      const level = section.level && section.level >= 1 && section.level <= 6 ? section.level : 2;
      const Tag = `h${level}` as keyof JSX.IntrinsicElements;
      const cls: Record<number, string> = {
        1: 'font-figtree text-3xl font-bold text-primary mt-8 mb-4 first:mt-0',
        2: 'font-figtree text-2xl font-semibold text-primary mt-6 mb-3',
        3: 'font-figtree text-xl font-semibold text-primary mt-5 mb-2',
        4: 'font-figtree text-lg font-semibold text-primary mt-4 mb-2',
        5: 'font-figtree text-base font-semibold text-primary mt-3 mb-2',
        6: 'font-figtree text-sm font-semibold text-primary mt-2 mb-1',
      };
      return (
        <Tag key={index} id={section.id} className={cls[level]}>
          {section.text}
        </Tag>
      );
    }
    case 'paragraph':
      return (
        <p key={index} className="font-figtree text-text-secondary mb-4 leading-relaxed">
          {section.text}
        </p>
      );
    case 'list':
      return (
        <ul key={index} className="font-figtree list-disc list-inside mb-4 space-y-1">
          {section.items?.map((item, i) => (
            <li key={i} className="text-text-secondary">
              {item}
            </li>
          ))}
        </ul>
      );
    case 'quote':
      return (
        <blockquote
          key={index}
          className="font-figtree border-l-4 border-accent pl-4 italic text-text-secondary mb-4"
        >
          {section.text}
        </blockquote>
      );
    default:
      return null;
  }
}

function renderLegacy(content: string) {
  return content.split('\n').map((line, index) => {
    if (line.startsWith('# '))
      return (
        <h1 key={index} className="font-figtree text-3xl font-bold text-primary mt-8 mb-4 first:mt-0">
          {line.slice(2)}
        </h1>
      );
    if (line.startsWith('## '))
      return (
        <h2 key={index} className="font-figtree text-2xl font-semibold text-primary mt-6 mb-3">
          {line.slice(3)}
        </h2>
      );
    if (line.startsWith('### '))
      return (
        <h3 key={index} className="font-figtree text-xl font-semibold text-primary mt-5 mb-2">
          {line.slice(4)}
        </h3>
      );
    if (line.trim() === '') return <div key={index} className="h-2" />;
    return (
      <p key={index} className="font-figtree text-text-secondary mb-4 leading-relaxed">
        {line}
      </p>
    );
  });
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPostBySlug(params.slug);
  if (!post) notFound();

  const url = `${SITE}/blog/${post.id}`;
  const description = post.seoData?.metaDescription || post.excerpt;
  const image = absImage(post.image);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description,
    image,
    datePublished: post.date,
    author: { '@type': 'Organization', name: post.author || 'Digital Mosaic Studios' },
    publisher: {
      '@type': 'Organization',
      name: 'Digital Mosaic Studios',
      logo: { '@type': 'ImageObject', url: `${SITE}/temp-logo.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };

  return (
    <article className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="bg-dark-solid text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <Link
            href="/blog"
            className="font-figtree text-sm text-white/70 hover:text-white transition-colors"
          >
            ← Back to all posts
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-white/80 font-figtree">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-white bg-accent">
              {post.category}
            </span>
            <span>{post.readTime}</span>
            <span>•</span>
            <span>{post.date}</span>
          </div>
          <h1 className="font-figtree text-3xl md:text-4xl lg:text-5xl font-bold mt-4 leading-tight">
            {post.title}
          </h1>
          <p className="font-figtree text-lg text-white/85 mt-4 leading-relaxed">{post.excerpt}</p>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="prose prose-lg max-w-none">
          {Array.isArray(post.content)
            ? post.content.map((section, index) => renderSection(section, index))
            : renderLegacy(post.content)}
        </div>
      </div>

      <EnhancedCTASection
        title="Ready to grow your business?"
        description="Serving Marietta, Atlanta, and all of Georgia. Book a free consultation to see how Digital Mosaic Studios can help your business grow."
        buttons={[
          { text: 'Get Started', href: '/contact', variant: 'primary' },
          { text: 'View Our Services', href: '/services', variant: 'secondary' },
        ]}
      />
    </article>
  );
}
