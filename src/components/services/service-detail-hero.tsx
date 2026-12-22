'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGsap } from '@/core/hooks/use-gsap';
import { Service } from '@/core/types';

gsap.registerPlugin(ScrollTrigger);

interface ServiceDetailHeroProps {
  service: Service;
}

export default function ServiceDetailHero({ service }: ServiceDetailHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGsap(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.from('.detail-hero-badge', {
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      ease: 'back.out(1.7)',
    })
      .from(
        '.detail-hero-title',
        {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
        },
        '-=0.3'
      )
      .from(
        '.detail-hero-desc',
        {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
        },
        '-=0.5'
      )
      .from(
        '.detail-hero-image',
        {
          scale: 0.92,
          opacity: 0,
          y: 30,
          duration: 0.8,
          ease: 'power2.out',
        },
        '-=0.5'
      );
  }, containerRef);

  return (
    <section ref={containerRef} className="relative pt-36 pb-20 lg:pt-48 lg:pb-32 bg-transparent overflow-hidden transition-colors duration-500">
      <div className="mx-auto max-w-[1248px] px-5 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Content */}
          <div className="lg:col-span-6">
            <div className="detail-hero-badge inline-flex items-center gap-3 bg-muted/50 backdrop-blur-xl border border-border px-5 py-2.5 rounded-full mb-8">
              <span className="w-2 h-2 bg-brand-lime rounded-full"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-lime">
                {service.partner ? `MindLabs × ${service.partner.name}` : "Our Expertise"}
              </span>
            </div>

            <h1 className="detail-hero-title text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-[64px] font-bold font-serif leading-[1.12] text-foreground mb-6">
              {service.title}
            </h1>

            <p className="detail-hero-desc text-base sm:text-lg lg:text-xl text-muted-foreground font-medium leading-relaxed max-w-[540px]">
              {service.description}
            </p>
          </div>

          {/* Right Column: Hero Image (Full Width) */}
          <div className="lg:col-span-6 detail-hero-image w-full">
            <div className="relative w-full">
              {/* Ambient Glow behind image */}
              <div className="absolute -inset-4 bg-brand-lime/15 rounded-[2.5rem] blur-2xl opacity-60 pointer-events-none"></div>
              
              <div className="relative w-full rounded-[2rem] overflow-hidden shadow-2xl border border-border bg-card group">
                <div className="relative w-full overflow-hidden bg-muted/20 p-2 sm:p-3">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-auto rounded-[1.25rem] sm:rounded-[1.5rem] object-contain block transition-transform duration-500 group-hover:scale-[1.01]"
                  />
                </div>
                {service.partner && (
                  <div className="px-5 py-3.5 border-t border-border/50 bg-muted/30 flex items-center justify-between text-xs text-foreground/80">
                    <span className="font-semibold text-brand-lime flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-brand-lime animate-pulse" />
                      {service.partner.badge || `Powered by ${service.partner.name}`}
                    </span>
                    <span className="text-muted-foreground font-mono text-[11px]">Real-Time Intelligence</span>
                  </div>
                )}
              </div>

              {/* Floating highlight */}
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-lime rounded-full blur-3xl opacity-20 pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

