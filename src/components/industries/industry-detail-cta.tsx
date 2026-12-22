'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGsap } from '@/core/hooks/use-gsap';
import { Button } from '@/components/ui';
import { Industry } from '@/core/types';

gsap.registerPlugin(ScrollTrigger);

interface IndustryDetailCTAProps {
  industry: Industry;
}

export default function IndustryDetailCTA({ industry }: IndustryDetailCTAProps) {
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
      containerRef.current.querySelector('.detail-cta-box'),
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
    <section ref={containerRef} className="py-20 lg:py-28 px-5 bg-transparent transition-colors duration-500">
      <div className="mx-auto max-w-[1248px]">
        <div className="detail-cta-box bg-gradient-to-br from-brand-lime/15 via-muted to-brand-blue/10 rounded-[2rem] p-8 sm:p-12 lg:p-16 relative overflow-hidden border border-border shadow-2xl">
          <div className="relative z-10 text-center">
            <span className="detail-cta-item text-brand-lime font-bold tracking-widest uppercase text-[11px] mb-5 block">Ready to Get Started?</span>
            <h2 className="detail-cta-item text-2xl sm:text-3xl lg:text-5xl font-bold text-foreground mb-4 font-serif leading-tight max-w-[760px] mx-auto">
              Let&apos;s build your <span className="text-brand-lime">{industry.title.split(' — ')[0]}</span> technology roadmap
            </h2>
            <p className="detail-cta-item text-sm sm:text-base text-muted-foreground mb-8 max-w-[580px] mx-auto leading-relaxed">
              {industry.ctaText ?? 'Our sector specialists are ready to conduct a tailored discovery workshop and assessment for your organisation.'}
            </p>
            <div className="detail-cta-item flex flex-wrap gap-3.5 justify-center items-center">
              <Button asChild className="btn-primary h-auto px-5 py-2.5 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-full group">
                <Link href="/contact">
                  <span>Request a Discovery Workshop</span>
                  <ArrowUpRight className="ml-1.5 w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="btn-outline h-auto px-5 py-2.5 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-full group">
                <Link href="/industries">
                  <span>View All Industries</span>
                  <ArrowRight className="ml-1.5 w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Decorative blobs */}
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-brand-lime opacity-10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -top-20 -left-20 w-60 h-60 bg-brand-blue opacity-5 rounded-full blur-3xl pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
}

