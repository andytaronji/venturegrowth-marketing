import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import EnhancedFooter from "@/components/EnhancedFooter";
import LocalBusinessSchema from "@/components/LocalBusinessSchema";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";
import SpeculationRules from "@/components/SpeculationRules";
import { GSAPProvider } from "@/components/GSAPProvider";
import CookieConsent from "@/components/CookieConsent";
import GoogleAnalytics from "@/components/GoogleAnalytics";

// Montserrat fonts are imported in globals.css via @fontsource
// Roboto removed to reduce bundle size - using system fonts as fallback

// Countries where analytics/ads cookies need opt-in consent (EEA + UK + Switzerland).
// Visitors there start "denied" until they accept the banner; everyone else starts
// "granted" (opt-out model, as the privacy policy describes) and can still choose
// "necessary only" in the banner.
const OPT_IN_REGIONS = [
  'AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT',
  'LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','IS','LI','NO','GB','CH',
];

const GTAG_BOOTSTRAP = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
// Consent Mode v2. The region-specific default wins for visitors in those countries.
gtag('consent', 'default', {
  ad_storage: 'denied', analytics_storage: 'denied',
  ad_user_data: 'denied', ad_personalization: 'denied',
  region: ${JSON.stringify(OPT_IN_REGIONS)},
  wait_for_update: 500
});
gtag('consent', 'default', {
  ad_storage: 'granted', analytics_storage: 'granted',
  ad_user_data: 'granted', ad_personalization: 'granted',
  functionality_storage: 'granted', security_storage: 'granted'
});
// Re-apply a choice the visitor already made in the banner.
try {
  var c = localStorage.getItem('dms_cookie_consent');
  if (c === 'granted' || c === 'necessary') {
    var v = c === 'granted' ? 'granted' : 'denied';
    gtag('consent', 'update', {
      ad_storage: v, analytics_storage: v, ad_user_data: v, ad_personalization: v
    });
  }
} catch (e) {}
gtag('js', new Date());
// send_page_view:false — page views come from <GoogleAnalytics> with the settled title.
gtag('config', 'G-8ZZWWGRYWN', { send_page_view: false });
gtag('config', 'AW-17079402860');
`;

export const metadata: Metadata = {
  metadataBase: new URL('https://www.digitalmosaicstudios.com'),
  title: "Luxury Marketing Solutions for Small Businesses & Startups | Digital Mosaic Studios",
  description: "Premium web design, custom automation & data-driven marketing for startups, small businesses, and growing companies in Atlanta, Georgia, and nationwide.",
  keywords: "small business marketing Atlanta, startup marketing consulting, small business web design Georgia, startup growth marketing, small business digital marketing, Atlanta startup consulting, premium marketing solutions, custom automation, data-driven marketing",
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon.ico', sizes: 'any' }
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.digitalmosaicstudios.com/',
    title: 'Luxury Marketing Solutions for Small Businesses & Startups | Digital Mosaic Studios',
    description: 'Premium web design, custom automation & data-driven marketing for startups, small businesses, and growing companies in Atlanta, Georgia, and nationwide.',
    siteName: 'Digital Mosaic Studios',
    images: [
      {
        url: 'https://www.digitalmosaicstudios.com/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Digital Mosaic Studios - Professional Web Design & Marketing Consulting for Small Businesses & Startups',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Luxury Marketing Solutions for Small Businesses & Startups | Digital Mosaic Studios',
    description: 'Premium web design, custom automation & data-driven marketing for startups, small businesses, and growing companies in Atlanta, Georgia, and nationwide.',
    images: ['https://www.digitalmosaicstudios.com/og-image.png'],
  },
  alternates: {
    canonical: 'https://www.digitalmosaicstudios.com',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'wQSfqxcFDNIqcf8BsQI8EBJRDm3nZYz9ZAjqgbqQWYw',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* DNS prefetch for external domains */}
        <link rel="dns-prefetch" href="//res.cloudinary.com" />
        <link rel="dns-prefetch" href="//www.googletagmanager.com" />
        <link rel="dns-prefetch" href="//www.google-analytics.com" />
        {/* gtag bootstrap — must run before hydration (see GoogleAnalytics.tsx). */}
        <script
          id="gtag-bootstrap"
          dangerouslySetInnerHTML={{ __html: GTAG_BOOTSTRAP }}
        />
      </head>
      <body
        className="antialiased min-h-screen flex flex-col font-sans"
      >
        {/* Google Analytics + Ads library. The gtag() setup itself runs in <head> (above)
            so window.gtag exists before React hydrates and the first page_view is never dropped. */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-8ZZWWGRYWN"
          strategy="afterInteractive"
        />

        {/* Google Ads Conversion Tracking */}
        <Script id="google-ads-conversion" strategy="afterInteractive">
          {`
            function gtagReportConversion() {
              gtag('event', 'conversion', {
                'send_to': 'AW-17079402860/QG_OCM67oeQaEOyCjNA_'
              });
            }
            window.gtagReportConversion = gtagReportConversion;
          `}
        </Script>
        
        <SpeculationRules />
        <GoogleAnalytics />
        <GSAPProvider>
          <LocalBusinessSchema />
          <BreadcrumbSchema />
          <Navbar />
          <main className="flex-grow">
            {children}
          </main>
          <EnhancedFooter />
        </GSAPProvider>
        <CookieConsent />
      </body>
    </html>
  );
}
