'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const BreadcrumbSchema = () => {
  const pathname = usePathname();

  useEffect(() => {
    const generateBreadcrumbList = () => {
      const baseUrl = 'https://www.digitalmosaicstudios.com';
      const pathSegments = pathname.split('/').filter(segment => segment !== '');
      
      const breadcrumbItems = [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Home',
          'item': baseUrl
        }
      ];

      let currentPath = baseUrl;
      pathSegments.forEach((segment, index) => {
        currentPath += `/${segment}`;
        const position = index + 2;
        
        let name = '';
        switch (segment) {
          case 'about':
            name = 'About Us';
            break;
          case 'services':
            name = 'Services';
            break;
          case 'contact':
            name = 'Contact Us';
            break;
          case 'service-areas':
            name = 'Service Areas';
            break;
          case 'web-design':
            name = 'Web Design';
            break;
          case 'seo':
            name = 'SEO';
            break;
          case 'aeo':
            name = 'AI Search Optimization';
            break;
          case 'chatgpt':
            name = 'ChatGPT';
            break;
          case 'google-ai-overviews':
            name = 'Google AI Overviews';
            break;
          case 'med-spa-marketing':
            name = 'Med Spa Marketing';
            break;
          case 'ai-visibility-snapshot':
            name = 'AI Visibility Snapshot';
            break;
          case 'social-media':
            name = 'Social Media';
            break;
          case 'digital-marketing':
            name = 'Digital Marketing';
            break;
          case 'faq':
            name = 'FAQ';
            break;
          case 'work':
            name = 'Our Work';
            break;
          default:
            // Title-case the slug and turn hyphens into spaces (e.g. "privacy-policy" -> "Privacy Policy").
            name = segment
              .split('-')
              .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
              .join(' ');
        }

        breadcrumbItems.push({
          '@type': 'ListItem',
          'position': position,
          'name': name,
          'item': currentPath
        });
      });

      return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        'itemListElement': breadcrumbItems
      };
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify(generateBreadcrumbList());
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, [pathname]);

  return null;
};

export default BreadcrumbSchema;
