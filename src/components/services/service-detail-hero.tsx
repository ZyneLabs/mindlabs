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
          <div className="lg:col-span-7">
            <div className="detail-hero-badge inline-flex items-center gap-3 bg-muted/50 backdrop-blur-xl border border-border px-5 py-2.5 rounded-full mb-8">
              <span className="w-2 h-2 bg-brand-lime rounded-full"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-lime">
                {service.partner ? `MindLabs × ${service.partner.name}` : "Our Expertise"}
              </span>
            </div>

            <h1 className="detail-hero-title text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-bold font-serif leading-[1.1] text-foreground mb-8">
              {service.title}
            </h1>

            <p className="detail-hero-desc text-lg sm:text-xl lg:text-2xl text-muted-foreground font-medium leading-relaxed max-w-[620px]">
              {service.description}
            </p>
          </div>

          {/* Right Column: Hero Image replacing diamond */}
          <div className="lg:col-span-5 detail-hero-image">
            <div className="relative mx-auto max-w-[480px] lg:max-w-none">
              {/* Ambient Glow behind image */}
              <div className="absolute -inset-4 bg-brand-lime/15 rounded-[2.5rem] blur-2xl opacity-60 pointer-events-none"></div>
              
              <div className="relative rounded-[2rem] overflow-hidden border border-border/80 bg-card shadow-2xl group">
                <div className="aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/3] w-full overflow-hidden relative">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"></div>
                  
                  {/* Subtle info overlay on bottom of image */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white/80">
                    <span className="font-semibold tracking-wide truncate">{service.title}</span>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-brand-lime bg-black/40 px-2.5 py-1 rounded-full backdrop-blur-md border border-white/10 shrink-0 ml-2">
                      {service.slug}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

