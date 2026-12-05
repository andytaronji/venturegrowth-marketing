'use client';

import { useEffect } from 'react';
import { faqs } from '@/data/faqs';

// Reads from the single FAQ source of truth (src/data/faqs.ts) so the schema
// always matches the visible answers on /faq. No hard-coded (and drift-prone) copy.
const FAQSchema = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return null;
};

export default FAQSchema;
