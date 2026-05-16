'use client';

import { CLIENTS } from '@/core/constants';
import { useRef, useEffect, useState } from 'react';

export default function ClientsSection() {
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

  // Double items for seamless loop
  const marqueeItems = [...CLIENTS, ...CLIENTS];
  const marqueeItemsReversed = [...CLIENTS].reverse().concat([...CLIENTS].reverse());

  return (
    <section
      ref={sectionRef}
      className="bg-background py-16 lg:py-24 overflow-hidden relative transition-colors duration-500"
      id="clients-section"
    >
      <div
        className="mx-auto max-w-[1248px] px-4 sm:px-6 lg:px-8 relative z-10 mb-12 lg:mb-16"
        style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'opacity 0.6s ease, transform 0.6s ease',
        }}
      >
        <div className="text-center">
          <span className="text-brand-lime font-bold tracking-[0.3em] uppercase text-xs mb-4 block">
            Our Clients
          </span>
          <h3 className="text-3xl lg:text-5xl font-bold font-serif text-foreground tracking-tight mb-6">
            Trusted by <span className="text-brand-blue">Industry Leaders</span>
          </h3>
          <p className="text-lg text-muted-foreground max-w-[600px] mx-auto leading-relaxed">
            Partnering with leading organizations across the region to deliver transformative technology solutions.
          </p>
        </div>
      </div>

      {/* Marquee Container */}
      <div 
        className="relative py-6 md:py-10 overflow-hidden"
        style={{
          opacity: isVisible ? 1 : 0,
          transition: 'opacity 0.8s ease 0.2s',
        }}
      >
        {/* Edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>

        {/* Row 1 — scrolls left */}
        <div className="flex animate-marquee-left hover:[animation-play-state:paused] items-center mb-10">
          {marqueeItems.map((client, index) => (
            <div
              key={`row1-${index}`}
              className="flex-shrink-0 mx-8 md:mx-12"
            >
              <div className="w-14 md:w-20 h-auto grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                <img
                  src={client.logo}
                  alt={client.name}
                  className="w-full h-auto object-contain max-h-12"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Row 2 — scrolls right */}
        <div className="flex animate-marquee-right hover:[animation-play-state:paused] items-center">
          {marqueeItemsReversed.map((client, index) => (
            <div
              key={`row2-${index}`}
              className="flex-shrink-0 mx-8 md:mx-12"
            >
              <div className="w-14 md:w-20 h-auto grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                <img
                  src={client.logo}
                  alt={client.name}
                  className="w-full h-auto object-contain max-h-12"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
