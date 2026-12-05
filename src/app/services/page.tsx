'use client';
import Link from "next/link";

import Script from "next/script";
import EnhancedServicesHero from "@/components/EnhancedServicesHero";
import DiscoveryAndAuditSection from "@/components/DiscoveryAndAuditSection";
import CustomerJourneyMappingSection from "@/components/CustomerJourneyMappingSection";
import DigitalChannelStrategySection from "@/components/DigitalChannelStrategySection";
import TechnologyStackPlanningSection from "@/components/TechnologyStackPlanningSection";
import MeasurementOptimizationFrameworkSection from "@/components/MeasurementOptimizationFrameworkSection";
import ComprehensiveDigitalStrategySection from "@/components/ComprehensiveDigitalStrategySection";
import EnhancedCTASection from "@/components/EnhancedCTASection";
import ServicesSchema from "@/components/ServicesSchema";
export default function ServicesPage() {
  // Removed gradient animation to eliminate moving line effect

  return (
    <>
      <Script src="/dms-animations.js" strategy="lazyOnload" />
      <ServicesSchema />
      
      {/* Sophisticated dark background container */}
      <div className="relative min-h-screen overflow-hidden bg-dark-solid">
        {/* Elegant decorative elements for premium feel */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-20 left-20 w-16 h-16 bg-white opacity-3 rounded-full blur-xl" />
          <div className="absolute bottom-20 right-20 w-24 h-24 bg-accent opacity-8 rounded-full blur-2xl" />
          <div className="absolute top-1/2 right-1/3 w-12 h-12 bg-white opacity-4 rounded-full blur-lg" />
          <div className="absolute bottom-1/2 left-1/3 w-20 h-20 bg-light-accent opacity-6 rounded-full blur-xl" />
        </div>
        
        {/* Content */}
        <div className="relative z-10">
          <EnhancedServicesHero />
          
          <DiscoveryAndAuditSection />
          <CustomerJourneyMappingSection />
          <DigitalChannelStrategySection />
          <TechnologyStackPlanningSection />
          <MeasurementOptimizationFrameworkSection />
          <ComprehensiveDigitalStrategySection />

          {/* Explore each service — links to the dedicated service pages */}
          <section className="section-padding px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-10">
                <h2 className="font-figtree text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-4" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                  Explore Each Service
                </h2>
                <p className="text-white font-figtree text-lg max-w-2xl mx-auto" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}>
                  Dedicated pages for the core services we offer businesses across metro Atlanta.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {[
                  { h: 'Web Design & Development', d: 'Fast, mobile-first sites built on Next.js — made to rank and convert.', href: '/services/web-design' },
                  { h: 'SEO & Local SEO', d: 'Local SEO and AEO that get you found in Google, the map pack, and AI answers.', href: '/services/seo' },
                  { h: 'Social Media', d: 'Original, on-brand content and management, from a few posts to fully managed.', href: '/services/social-media' },
                  { h: 'Digital Marketing', d: 'A strategy roadmap tying every channel together — plus the team to execute it.', href: '/services/digital-marketing' },
                  { h: 'Professional Photography', d: 'On-site photography bundled with full SEO image optimization.', href: '/services/photography' },
                ].map((s, i) => (
                  <Link
                    key={i}
                    href={s.href}
                    className="group bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 hover:border-accent/50 transition-all duration-300 flex flex-col"
                  >
                    <h3 className="font-figtree font-semibold text-white text-lg mb-2 group-hover:text-accent transition-colors duration-200" style={{ textShadow: '0 1px 2px rgba(0,0,0,0.2)' }}>
                      {s.h}
                    </h3>
                    <p className="font-figtree text-white/80 text-sm leading-relaxed flex-grow">{s.d}</p>
                    <span className="font-figtree text-accent text-sm font-semibold mt-4 inline-flex items-center gap-1">
                      Learn more
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <EnhancedCTASection
            title="Ready to Work With Us?"
            description="Serving Marietta, Atlanta, and all of Georgia. Book your free consultation now to discuss how our services can help your business grow."
            buttons={[
              { text: "Get Started", href: "/contact", variant: "primary" },
              { text: "About Us", href: "/about", variant: "secondary" }
            ]}
          />
        </div>
      </div>
    </>
  );
}
