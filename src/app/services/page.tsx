'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { SERVICES } from '@/core/constants';
import { cn } from '@/core/lib/utils';
import { useGsap } from '@/core/hooks/use-gsap';
import { gsap } from 'gsap';
import { 
  ArrowUpRight
} from 'lucide-react';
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
    <div className="bg-background min-h-screen relative overflow-hidden transition-colors duration-500" ref={containerRef}>
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-brand-blue/10 rounded-full blur-[120px] float-shape"></div>
        <div className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] bg-brand-lime/5 rounded-full blur-[100px] float-shape"></div>
      </div>

      <div className="pt-32 lg:pt-48 pb-32">
        <div className="mx-auto max-w-[1248px] px-5 relative z-10">
          <ServiceHero />

          {/* Services Grid - Ultra-Premium Bento Layout */}
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-8 reveal">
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
