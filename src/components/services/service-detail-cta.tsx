'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGsap } from '@/core/hooks/use-gsap';
import { Button } from '@/components/ui';
import { Service } from '@/core/types';

gsap.registerPlugin(ScrollTrigger);

interface ServiceDetailCTAProps {
  service: Service;
}

export default function ServiceDetailCTA({ service }: ServiceDetailCTAProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGsap(() => {
    if (!containerRef.current) return;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
        toggleActions: 'play none none reverse',
      },
    });

    tl.fromTo(
      containerRef.current.querySelector('.detail-cta-card'),
      {
        scale: 0.92,
        y: 60,
        opacity: 0,
      },
      {
        scale: 1,
        y: 0,
        opacity: 1,
        duration: 0.85,
        ease: 'power3.out',
      }
    ).from(
      containerRef.current.querySelectorAll('.detail-cta-item'),
      {
        y: 25,
        opacity: 0,
        stagger: 0.12,
        duration: 0.6,
        ease: 'power2.out',
      },
      '-=0.4'
    );
  }, containerRef);

  return (
    <section ref={containerRef} className="pb-32 px-5 bg-transparent transition-colors duration-500">
      <div className="detail-cta-card mx-auto max-w-[1248px] bg-card rounded-[2rem] p-12 lg:p-24 text-center relative overflow-hidden border border-border shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/10 via-transparent to-transparent opacity-50"></div>
        <div className="relative z-10">
          {service.partner && (
            <div className="detail-cta-item inline-flex items-center gap-2 bg-brand-lime/10 border border-brand-lime/30 px-4 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-lime animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-brand-lime">
                MindLabs × {service.partner.name}
              </span>
            </div>
          )}

          <h2 className="detail-cta-item text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 max-w-[820px] mx-auto leading-tight">
            {service.partnerCTA?.text || "Ready to modernize?"}
          </h2>

          <p className="detail-cta-item text-lg sm:text-xl text-muted-foreground mb-10 max-w-[620px] mx-auto leading-relaxed">
            {service.partnerCTA 
              ? "Access dedicated scraping APIs, high-velocity datasets, and global proxy networks built to feed your AI & analytics pipelines."
              : `Schedule a consultation with our experts and discover how ${service.title} can transform your operations.`
            }
          </p>

          <div className="detail-cta-item flex flex-wrap items-center justify-center gap-4">
            {service.partnerCTA ? (
              <>
                <Button
                  asChild
                  className="btn-lime h-auto text-base sm:text-lg py-4 sm:py-5 px-8 sm:px-10 group"
                >
                  <a href={service.partnerCTA.url || "https://syphoon.com"} target="_blank" rel="noopener noreferrer">
                    {service.partnerCTA.buttonText}
                    <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1.5" />
                  </a>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="h-auto text-base sm:text-lg py-4 sm:py-5 px-8 rounded-full border-border hover:bg-muted"
                >
                  <Link href="/contact">
                    Talk to MindLabs Team
                  </Link>
                </Button>
              </>
            ) : (
              <Button
                asChild
                className="btn-lime h-auto text-lg py-5 px-10 group"
              >
                <Link href="/contact">
                  Talk to an Expert
                  <ArrowRight className="ml-2 w-6 h-6 transition-transform group-hover:translate-x-1.5" />
                </Link>
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

