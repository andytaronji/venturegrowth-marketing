'use client';

import { Suspense, useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

const GA_ID = 'G-8ZZWWGRYWN';

/**
 * Sends a manual GA4 page_view on every client-side (soft) navigation.
 *
 * Why this exists: GA4 Enhanced Measurement fires its "page changes based on
 * browser history events" pageview the instant the URL changes — before the
 * Next.js App Router has applied the new route's <title>. GA then records the
 * PREVIOUS page's title against the new URL, which is why the analytics shows
 * the wrong page titles even though the server-rendered titles are correct.
 *
 * Fix: disable that history-based pageview in GA4 Enhanced Measurement and send
 * the pageview from here instead, after the title has settled, so the correct
 * title is always attached. The initial hard-load pageview is also sent here
 * (the layout sets send_page_view:false), so every view is counted exactly once.
 */
function PageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;

    const qs = searchParams?.toString();
    const path = pathname + (qs ? `?${qs}` : '');

    // Wait two animation frames so Next.js has committed the new route's
    // <title> before we read document.title (one frame can still be too early).
    let raf2 = 0;
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        window.gtag!('event', 'page_view', {
          page_title: document.title,
          page_location: window.location.href,
          page_path: path,
          send_to: GA_ID,
        });
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [pathname, searchParams]);

  return null;
}

// useSearchParams must sit inside a Suspense boundary in the App Router.
export default function GoogleAnalytics() {
  return (
    <Suspense fallback={null}>
      <PageViewTracker />
    </Suspense>
  );
}
