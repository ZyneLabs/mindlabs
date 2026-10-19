'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGsap } from '@/core/hooks/use-gsap';
import { Button } from '@/components/ui';

gsap.registerPlugin(ScrollTrigger);

export default function IndustryCTA() {
  const containerRef = useRef<HTMLDivElement>(null);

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
      containerRef.current.querySelector('.cta-card'),
      {
        scale: 0.92,
        y: 60,
        opacity: 0,
      },
      {
        scale: 1,
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: 'power3.out',
      }
    ).from(
      containerRef.current.querySelectorAll('.cta-item'),
      {
        y: 30,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7,
        ease: 'power2.out',
      },
      '-=0.5'
    );
  }, containerRef);

  return (
    <div className="mt-20 lg:mt-28 px-5" ref={containerRef}>
      <div className="cta-card mx-auto max-w-[1248px] bg-gradient-to-br from-brand-lime/15 to-muted rounded-[2rem] p-8 sm:p-12 lg:p-16 text-center relative overflow-hidden border border-border shadow-2xl transition-colors duration-500">
        <div className="relative z-10">
          <h2 className="cta-item text-2xl sm:text-3xl lg:text-4xl font-bold font-serif text-foreground mb-4 leading-tight max-w-[760px] mx-auto">Don&apos;t see your industry?</h2>
          <p className="cta-item text-sm sm:text-base text-muted-foreground mb-8 max-w-[560px] mx-auto leading-relaxed">
            We work with organisations across a wide range of sectors. Our consultants can design a tailored technology strategy for your unique operational environment.
          </p>
          <div className="cta-item inline-block">
            <Button asChild className="btn-primary h-auto px-5 py-2.5 sm:px-6 sm:py-2.5 text-xs sm:text-sm font-semibold rounded-full group">
              <Link href="/contact">
                <span>Talk to a Consultant</span>
                <ArrowUpRight className="ml-1.5 w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Background decorative item */}
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-brand-lime opacity-10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-brand-blue opacity-5 rounded-full blur-3xl pointer-events-none"></div>
      </div>
    </div>
  );
}

