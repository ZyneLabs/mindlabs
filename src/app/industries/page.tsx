'use client';

import { useRef } from 'react';
import { INDUSTRIES } from '@/core/constants';
import { useGsap } from '@/core/hooks/use-gsap';
import { gsap } from 'gsap';
import { IndustryHero, IndustryCard, IndustryCTA } from '@/components/industries';

export default function IndustriesListPage() {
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
    <div className="bg-muted bg-dot-grid min-h-screen  overflow-hidden transition-colors duration-500" ref={containerRef}>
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
          <IndustryHero />

          {/* Industries Grid — Bento Layout */}
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-8 reveal">
            {INDUSTRIES.map((industry, index) => (
              <IndustryCard key={industry.slug} industry={industry} index={index} />
            ))}
          </div>
        </div>

        <IndustryCTA />
      </div>
    </div>
  );
}
