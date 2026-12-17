'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useGSAPAnimation } from './GSAPProvider';

const EnhancedFooter = () => {
  const footerRef = useRef<HTMLElement>(null);
  const companyInfoRef = useRef<HTMLDivElement>(null);
  const quickLinksRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const copyrightRef = useRef<HTMLDivElement>(null);
  
  const { gsap } = useGSAPAnimation();
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    if (!footerRef.current || !gsap) return;

    const ctx = gsap.context(() => {
      // Set initial states only if elements exist
      const footerSections = [
        companyInfoRef.current,
        quickLinksRef.current,
        servicesRef.current,
        contactRef.current
      ].filter(Boolean);

      if (footerSections.length > 0) {
        gsap.set(footerSections, {
          opacity: 0,
          y: 30
        });
      }

      if (copyrightRef.current) {
        gsap.set(copyrightRef.current, {
          opacity: 0,
          y: 20
        });
      }

      // Create staggered entrance animation with fallback
      const footerTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%',
          end: 'bottom bottom',
          toggleActions: 'play none none reverse',
          markers: false,
          onRefresh: () => {
            // Ensure elements are visible if ScrollTrigger fails
            if (footerSections.length > 0) {
              gsap.set(footerSections, { opacity: 1, y: 0 });
            }
            if (copyrightRef.current) {
              gsap.set(copyrightRef.current, { opacity: 1, y: 0 });
            }
          }
        }
      });

      // Animate footer sections with stagger
      if (footerSections.length > 0) {
        footerTimeline.to(footerSections, {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          stagger: 0.1
        });
      }

      if (copyrightRef.current) {
        footerTimeline.to(copyrightRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out'
        }, '-=0.2');
      }

      // Add hover effects for social media icons
      const socialIcons = footerRef.current?.querySelectorAll('.social-icon');
      if (socialIcons) {
        socialIcons.forEach((icon) => {
          const iconElement = icon as HTMLElement;
          
          iconElement.addEventListener('mouseenter', () => {
            gsap.to(iconElement, {
              scale: 1.1,
              y: -2,
              duration: 0.3,
              ease: 'power2.out'
            });
          });

          iconElement.addEventListener('mouseleave', () => {
            gsap.to(iconElement, {
              scale: 1,
              y: 0,
              duration: 0.3,
              ease: 'power2.out'
            });
          });
        });
      }

      // Add subtle hover effects for links
      const footerLinks = footerRef.current?.querySelectorAll('.footer-link');
      if (footerLinks) {
        footerLinks.forEach((link) => {
          const linkElement = link as HTMLElement;
          
          linkElement.addEventListener('mouseenter', () => {
            gsap.to(linkElement, {
              x: 3,
              duration: 0.2,
              ease: 'power2.out'
            });
          });

          linkElement.addEventListener('mouseleave', () => {
            gsap.to(linkElement, {
              x: 0,
              duration: 0.2,
              ease: 'power2.out'
            });
          });
        });
      }

    }, footerRef);

    return () => ctx.revert();
  }, [gsap]);

  return (
    <footer 
      ref={footerRef}
      className="bg-dark-solid text-white z-index-section border-t border-white border-opacity-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div 
            ref={companyInfoRef}
            className="col-span-1 md:col-span-1 gsap-will-change"
          >
            <h3 className="font-figtree text-lg font-semibold mb-4 text-white text-on-busy" style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>Digital Mosaic Studios</h3>
            <p className="font-figtree text-white text-opacity-90 text-sm mb-4 text-on-dark" style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}>
              Helping startups and small businesses grow through innovative digital solutions.
            </p>
          </div>
          
          {/* Quick Links */}
          <div 
            ref={quickLinksRef}
            className="col-span-1 gsap-will-change"
          >
            <h3 className="font-figtree text-sm font-semibold mb-4 text-white text-on-busy" style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/" 
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  href="/services" 
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/service-areas"
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  Service Areas
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact" 
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Services */}
          <div 
            ref={servicesRef}
            className="col-span-1 gsap-will-change"
          >
            <h3 className="font-figtree text-sm font-semibold mb-4 text-white text-on-busy" style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>Services</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  href="/services#consultations" 
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  Consultations
                </Link>
              </li>
              <li>
                <Link 
                  href="/services#audits" 
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  Audits
                </Link>
              </li>
              <li>
                <Link 
                  href="/work"
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  Custom Automation
                </Link>
              </li>
              <li>
                <Link
                  href="/services/web-design"
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  Web Design
                </Link>
              </li>
              <li>
                <Link
                  href="/services/seo"
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  SEO & Local SEO
                </Link>
              </li>
              <li>
                <Link
                  href="/services/aeo"
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  AI Search (AEO)
                </Link>
              </li>
              <li>
                <Link
                  href="/services/med-spa-marketing"
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  Med Spa Marketing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/social-media"
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  Social Media
                </Link>
              </li>
              <li>
                <Link
                  href="/services/digital-marketing"
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  Digital Marketing
                </Link>
              </li>
              <li>
                <Link 
                  href="/services#analytics" 
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  Analytics
                </Link>
              </li>
              <li>
                <Link
                  href="/services#ai-prompting-lessons"
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  AI Prompting Lessons
                </Link>
              </li>
              <li>
                <Link
                  href="/services/photography"
                  className="font-figtree footer-link text-white text-opacity-90 text-sm hover:text-accent transition-colors duration-200 gsap-will-change text-on-dark"
                  style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
                >
                  Professional Photography
                </Link>
              </li>
            </ul>
          </div>
          
          {/* Contact */}
          <div 
            ref={contactRef}
            className="col-span-1 gsap-will-change"
          >
            <h3 className="font-figtree text-sm font-semibold mb-4 text-white text-on-busy" style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }}>Contact Us</h3>
            <ul className="font-figtree space-y-3 text-white text-opacity-90 text-sm text-on-dark">
              <li className="flex items-start" style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 mt-0.5 text-accent" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                </svg>
                <div>
                  <div className="font-semibold text-white">Digital Mosaic Studios</div>
                  <div>Marietta, GA 30062</div>
                  <div className="text-xs opacity-80">Serving Atlanta, Georgia & Nationwide</div>
                </div>
              </li>
              <li className="flex items-start" style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 mt-0.5 text-accent" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <a href="tel:+14048617744" className="font-semibold text-inherit hover:text-light-accent transition-colors duration-200">404-861-7744</a>
              </li>
              <li className="flex items-start" style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 mt-0.5 text-accent" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <Link 
                  href="/contact" 
                  className="font-figtree text-white hover:text-accent transition-colors duration-200 font-semibold underline-effect"
                >
                  Book Your Consultation
                </Link>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Copyright */}
        <div 
          ref={copyrightRef}
          className="mt-8 pt-8 border-t border-white border-opacity-20 text-center gsap-will-change"
        >
          <p className="font-figtree text-white text-opacity-90 text-sm text-on-dark" style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}>
            © {currentYear} <span className="text-accent font-semibold">Digital Mosaic Studios</span>. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default EnhancedFooter;
