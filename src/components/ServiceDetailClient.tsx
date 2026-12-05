'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import EnhancedCTASection from '@/components/EnhancedCTASection';
import { useGSAPAnimation } from '@/components/GSAPProvider';

/* ─── Types (plain, serializable — safe to pass from a Server Component) ─── */
export interface ServiceFeature {
  icon: IconKey;
  title: string;
  description: string;
}
export interface ServiceStat {
  stat: string;
  label: string;
}
export interface ServiceContent {
  /** Breadcrumb label + hero */
  name: string;
  badge: string;
  heroTitle: string;
  heroAccent: string;
  heroDescription: string;
  /** Features grid */
  featuresHeading: string;
  featuresIntro: string;
  features: ServiceFeature[];
  /** What's included */
  includedHeading: string;
  includedIntro: string;
  included: string[];
  /** Why section */
  whyHeading: string;
  whyParagraphs: string[];
  stats: ServiceStat[];
  /** CTA */
  ctaTitle: string;
  ctaDescription: string;
}

/* ─── Icon set (keyed by string so content stays serializable) ─── */
type IconKey =
  | 'code' | 'search' | 'chart' | 'megaphone' | 'palette' | 'bolt'
  | 'mobile' | 'target' | 'shield' | 'link' | 'sparkles' | 'map';

const icons: Record<IconKey, JSX.Element> = {
  code: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />,
  search: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />,
  chart: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />,
  megaphone: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />,
  palette: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />,
  bolt: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />,
  mobile: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />,
  target: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8a4 4 0 100 8 4 4 0 000-8zm0 0V4m0 16v-4m4-4h4M4 12h4" />,
  shield: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />,
  link: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />,
  sparkles: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />,
  map: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />,
};

/* ─── Component ─── */
export default function ServiceDetailClient({ content }: { content: ServiceContent }) {
  const { gsap } = useGSAPAnimation();

  const heroBreadcrumbRef = useRef<HTMLElement>(null);
  const heroBadgeRef = useRef<HTMLSpanElement>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);
  const heroDescRef = useRef<HTMLParagraphElement>(null);
  const heroButtonsRef = useRef<HTMLDivElement>(null);

  const featuresSectionRef = useRef<HTMLElement>(null);
  const featuresCardRef = useRef<HTMLDivElement>(null);
  const includedSectionRef = useRef<HTMLElement>(null);
  const includedCardRef = useRef<HTMLDivElement>(null);
  const whySectionRef = useRef<HTMLElement>(null);
  const whyCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!gsap) return;
    const els = [
      heroBreadcrumbRef.current, heroBadgeRef.current, heroTitleRef.current,
      heroDescRef.current, heroButtonsRef.current,
    ].filter(Boolean);
    gsap.set(els, { opacity: 0, y: 30, scale: 0.97 });
    gsap.to(els, { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: 'power2.out', stagger: 0.12 });
  }, [gsap]);

  useEffect(() => {
    const observables = [
      { section: featuresSectionRef.current, target: featuresCardRef.current },
      { section: includedSectionRef.current, target: includedCardRef.current },
      { section: whySectionRef.current, target: whyCardRef.current },
    ];
    const observers = observables.map(({ section, target }) => {
      const observer = new IntersectionObserver(
        (entries) => entries.forEach((e) => { if (e.isIntersecting && target) target.classList.add('is-visible'); }),
        { threshold: 0.2, rootMargin: '0px 0px -10% 0px' }
      );
      if (section) observer.observe(section);
      return { observer, section };
    });
    return () => observers.forEach(({ observer, section }) => { if (section) observer.unobserve(section); });
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-dark-solid">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-20 left-20 w-16 h-16 bg-white opacity-3 rounded-full blur-xl" />
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-accent opacity-8 rounded-full blur-2xl" />
        <div className="absolute top-1/2 right-1/3 w-12 h-12 bg-white opacity-4 rounded-full blur-lg" />
        <div className="absolute bottom-1/2 left-1/3 w-20 h-20 bg-light-accent opacity-6 rounded-full blur-xl" />
      </div>

      <div className="relative z-10">
        {/* ─── HERO ─── */}
        <section className="relative text-white min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <div className="absolute top-20 right-10 w-32 h-32 bg-accent opacity-10 rounded-full blur-2xl" />
            <div className="absolute bottom-20 left-10 w-40 h-40 bg-light-accent opacity-5 rounded-full blur-3xl" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
            <nav ref={heroBreadcrumbRef} aria-label="Breadcrumb" className="flex justify-center mb-8">
              <ol className="flex items-center space-x-2 text-sm text-white/60 font-figtree">
                <li><Link href="/" className="hover:text-white transition-colors duration-200" style={{ color: 'inherit' }}>Home</Link></li>
                <li><span className="mx-1">/</span></li>
                <li><Link href="/services" className="hover:text-white transition-colors duration-200" style={{ color: 'inherit' }}>Services</Link></li>
                <li><span className="mx-1">/</span></li>
                <li className="text-white/90">{content.name}</li>
              </ol>
            </nav>

            <span ref={heroBadgeRef} className="inline-block px-4 py-1.5 mb-6 text-xs font-figtree font-semibold tracking-widest uppercase text-accent border border-accent/40 rounded-full bg-accent/10">
              {content.badge}
            </span>

            <h1 ref={heroTitleRef} className="font-figtree text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
              {content.heroTitle}
              <span className="block text-accent mt-2">{content.heroAccent}</span>
            </h1>

            <p ref={heroDescRef} className="text-lg sm:text-xl md:text-2xl text-white font-figtree font-medium max-w-3xl mx-auto leading-relaxed mb-10" style={{ textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
              {content.heroDescription}
            </p>

            <div ref={heroButtonsRef} className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link href="/contact" className="px-8 py-4 font-figtree font-semibold rounded-full bg-accent text-white hover:bg-light-accent transition-all duration-200 transform hover:scale-105 shadow-button hover:shadow-button-hover text-base" style={{ color: '#ffffff' }}>
                Book a Free Consultation
              </Link>
              <a href="#included" className="px-8 py-4 font-figtree font-semibold rounded-full bg-transparent border-2 border-white text-white hover:bg-white transition-all duration-200 transform hover:scale-105 text-base" style={{ color: '#ffffff' }} onMouseEnter={e => (e.currentTarget.style.color = '#1e3a8a')} onMouseLeave={e => (e.currentTarget.style.color = '#ffffff')}>
                What&apos;s Included
              </a>
            </div>
          </div>
        </section>

        {/* ─── FEATURES ─── */}
        <section ref={featuresSectionRef} className="section-padding px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div ref={featuresCardRef} className="bg-white/10 backdrop-blur-sm rounded-xl shadow-luxury overflow-hidden" data-animate="pop-in">
              <div className="gradient-border-card-content">
                <div className="p-8 md:p-12">
                  <div className="text-center mb-10">
                    <h2 className="font-figtree text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                      {content.featuresHeading}
                    </h2>
                    <p className="text-white font-figtree text-lg max-w-2xl mx-auto" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}>
                      {content.featuresIntro}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {content.features.map((feature, i) => (
                      <div key={i} className="bg-white/5 border border-white/20 rounded-2xl p-6 hover:bg-white/10 hover:border-accent/50 transition-all duration-300">
                        <div className="text-accent mb-4">
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {icons[feature.icon]}
                          </svg>
                        </div>
                        <h3 className="font-figtree font-semibold text-white text-lg mb-2" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}>{feature.title}</h3>
                        <p className="font-figtree text-white/80 text-sm leading-relaxed">{feature.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── WHAT'S INCLUDED ─── */}
        <section id="included" ref={includedSectionRef} className="section-padding px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div ref={includedCardRef} className="bg-white/10 backdrop-blur-sm rounded-xl shadow-luxury overflow-hidden" data-animate="pop-in">
              <div className="gradient-border-card-content">
                <div className="p-8 md:p-12">
                  <div className="text-center mb-10">
                    <h2 className="font-figtree text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                      {content.includedHeading}
                    </h2>
                    <p className="text-white font-figtree text-lg max-w-2xl mx-auto" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}>
                      {content.includedIntro}
                    </p>
                  </div>
                  <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3.5 max-w-3xl mx-auto">
                    {content.included.map((item, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mt-0.5 flex-shrink-0 text-accent" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="font-figtree text-base text-white/85">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="text-center text-white/50 font-figtree text-sm mt-10">
                    Every engagement is scoped to your goals and budget in a free consultation — you&apos;ll get a clear quote before any work begins.{' '}
                    <Link href="/contact" style={{ color: 'var(--accent)' }}>Start the conversation.</Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── WHY ─── */}
        <section ref={whySectionRef} className="section-padding px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div ref={whyCardRef} className="bg-white/10 backdrop-blur-sm rounded-xl shadow-luxury overflow-hidden" data-animate="pop-in">
              <div className="gradient-border-card-content">
                <div className="p-8 md:p-12">
                  <div className="grid md:grid-cols-2 gap-10 items-center">
                    <div>
                      <h2 className="font-figtree text-2xl sm:text-3xl font-bold text-white mb-5" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                        {content.whyHeading}
                      </h2>
                      {content.whyParagraphs.map((p, i) => (
                        <p key={i} className="text-white/80 font-figtree text-base leading-relaxed mb-4 last:mb-0">{p}</p>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {content.stats.map((item, i) => (
                        <div key={i} className="bg-white/5 border border-white/20 rounded-2xl p-5 text-center hover:bg-white/10 transition-all duration-300">
                          <div className="font-figtree font-black text-3xl text-accent mb-1">{item.stat}</div>
                          <div className="font-figtree text-xs text-white/60 font-medium uppercase tracking-wider">{item.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <EnhancedCTASection
          title={content.ctaTitle}
          description={content.ctaDescription}
          buttons={[
            { text: 'Book Your Free Consultation', href: '/contact', variant: 'primary' },
            { text: 'See All Services', href: '/services', variant: 'secondary' },
          ]}
        />
      </div>
    </div>
  );
}
