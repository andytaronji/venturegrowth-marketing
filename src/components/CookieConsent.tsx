'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const STORAGE_KEY = 'dms_cookie_consent';

type Gtag = (...args: unknown[]) => void;

function updateConsent(granted: boolean) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag !== 'function') return;
  const state = granted ? 'granted' : 'denied';
  gtag('consent', 'update', {
    ad_storage: state,
    analytics_storage: state,
    ad_user_data: state,
    ad_personalization: state,
  });
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {
      /* storage blocked — show the banner */
    }
    if (!stored) setVisible(true);
  }, []);

  const choose = (granted: boolean) => {
    try {
      localStorage.setItem(STORAGE_KEY, granted ? 'granted' : 'necessary');
    } catch {
      /* ignore */
    }
    updateConsent(granted);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-[60] px-4 pb-4 sm:px-6 sm:pb-6 pointer-events-none"
    >
      <div className="pointer-events-auto max-w-4xl mx-auto bg-dark-solid/95 backdrop-blur-md border border-white/15 rounded-2xl shadow-luxury p-5 sm:p-6 flex flex-col md:flex-row md:items-center gap-4">
        <p className="font-figtree text-sm sm:text-[15px] text-white/85 leading-relaxed flex-1">
          We use cookies to understand how our site is used and to improve it. You can accept analytics cookies
          or keep only what&apos;s necessary.{' '}
          <Link href="/privacy-policy" className="text-accent hover:text-light-accent underline underline-offset-2">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
          <button
            type="button"
            onClick={() => choose(false)}
            className="px-5 py-2.5 font-figtree font-semibold text-sm rounded-full border border-white/25 text-white hover:bg-white/10 transition-all duration-200"
          >
            Necessary only
          </button>
          <button
            type="button"
            onClick={() => choose(true)}
            className="px-6 py-2.5 font-figtree font-semibold text-sm rounded-full bg-accent text-white hover:bg-light-accent transition-all duration-200 shadow-button hover:shadow-button-hover"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}
