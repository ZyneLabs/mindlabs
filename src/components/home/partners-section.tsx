'use client';

import { PARTNERS } from '@/core/constants';
import { CompanyLogo } from '@/components/shared';
import { useRef, useEffect, useState } from 'react';

export default function PartnersSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Double items for seamless marquee loop
  const marqueeItems = [...PARTNERS, ...PARTNERS];

  return (
    <section
      ref={sectionRef}
      className="bg-background py-14 lg:py-20 overflow-hidden relative transition-colors duration-500"
      id="partners-section"
    >
      <div className="mx-auto max-w-[1248px] px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact header */}
        <div
          className="text-center mb-12 lg:mb-16"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <span className="text-brand-blue font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
            Technology Partnerships
          </span>
          <h3 className="text-2xl lg:text-4xl font-bold font-serif text-foreground tracking-tight">
            Powered by <span className="text-muted-foreground">Global Leaders</span>
          </h3>
        </div>
      </div>

      {/* Infinite Marquee Strip */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.8s ease 0.3s',
        }}
      >
        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-24 lg:w-48 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-24 lg:w-48 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>

        <div 
          className="flex w-max animate-marquee-left will-change-transform hover:[animation-play-state:paused] items-center"
          style={{ animationDuration: `${marqueeItems.length * 1.5}s` }}
        >
          {marqueeItems.map((partner, index) => (
            <div
              key={`partner-${index}`}
              className="flex-shrink-0 mx-6 md:mx-10 w-24 md:w-32 h-16 md:h-20 flex items-center justify-center"
            >
              <CompanyLogo
                domain={partner.domain}
                name={partner.name}
                className="opacity-90 hover:opacity-100 hover:scale-105 transition-all duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
