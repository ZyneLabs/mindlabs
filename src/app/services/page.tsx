'use client';

import { useRef } from 'react';
import { SERVICES } from '@/core/constants';
import { useGsap } from '@/core/hooks/use-gsap';
import { gsap } from 'gsap';
import { ServiceHero, ServiceCard, ServiceCTA } from '@/components/services';

export default function ServicesListPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGsap(() => {
    // Entrance animation
    gsap.from(".reveal", {
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: "power3.out"
    });

    // Floating background shapes
    gsap.to(".float-shape", {
      y: "random(-40, 40)",
      x: "random(-20, 20)",
      duration: "random(4, 7)",
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }, containerRef);

  return (
    <div className="bg-muted bg-dot-grid transition-colors duration-500 min-h-screen  overflow-hidden" ref={containerRef}>
      {/* Ambient gradient mesh — multi-tone blobs for a vibrant backdrop */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="relative w-full h-full">
          <div className="gradient-mesh-hero">
            <div className="blob-1 float-shape" />
            <div className="blob-2 float-shape" />
            <div className="blob-3 float-shape" />
            <div className="blob-4 float-shape" />
          </div>
        </div>
      </div>

      <div className="pt-32 lg:pt-48 pb-32">
        <div className="mx-auto max-w-[1248px] px-5 relative z-10">
          <ServiceHero />

          {/* Services Grid - Ultra-Premium Bento Layout */}
          <div className="grid md:grid-cols-3 lg:grid-cols-12 gap-8 reveal">
            {SERVICES.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} />
            ))}
          </div>
        </div>

        <ServiceCTA />
      </div>
    </div>
  );
}
