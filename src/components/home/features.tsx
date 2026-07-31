"use client";

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGsap } from '@/core/hooks/use-gsap';
import { INDUSTRIES } from "@/core/constants";
import { IndustryCard } from "@/components/industries";

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
  const containerRef = useRef<HTMLElement>(null);
  const educationIndustry = INDUSTRIES.find((ind) => ind.slug === "education");
  const otherIndustries = INDUSTRIES.filter((ind) => ind.slug !== "education");
  const orderedIndustries = educationIndustry ? [educationIndustry, ...otherIndustries] : INDUSTRIES;

  useGsap(() => {
    if (!containerRef.current) return;

    // Header fadeInUp on scroll
    gsap.fromTo(
      containerRef.current.querySelector('.impact-header'),
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: containerRef.current.querySelector('.impact-header'),
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, containerRef);

  return (
    <section ref={containerRef} className="py-16 lg:py-24 transition-colors duration-500 relative overflow-visible" id="features">
      {/* Dot field texture */}
      <div className="dot-grid-overlay" />
      <div className="mx-auto max-w-[1248px] px-5 relative z-10">
        <div className="impact-header flex flex-col lg:flex-row lg:items-end justify-between mb-16 lg:mb-20 gap-12">
          <div className="max-w-[800px]">
            <span className="text-brand-lime font-bold tracking-[0.3em] uppercase text-xs mb-6 block">Our Impact</span>
            <h3 className="text-4xl lg:text-7xl font-bold font-serif text-foreground leading-[1.1] tracking-tight">
              Industries We Drive <br />
              With <span className="text-brand-lime">Innovation</span>
            </h3>
          </div>
          <div className="lg:pb-4 flex flex-col gap-6 border-l border-border/10 pl-8">
            <p className="text-xl text-muted-foreground max-w-[380px] leading-relaxed">
              We support diverse industries with tailored IT and cybersecurity solutions that address regulatory frameworks, operational demands, and digital transformation goals.
            </p>
            <Link
              href="/industries"
              className="inline-flex items-center gap-2 text-brand-lime font-bold uppercase tracking-widest text-xs group w-fit"
            >
              <span className="border-b border-brand-lime/0 group-hover:border-brand-lime/100 pb-1 transition-all">
                View All Industries
              </span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </div>
        </div>

        {/* 5-Card Bento Grid: Row 1 (8 + 4 = 12 cols), Row 2 (4 + 4 + 4 = 12 cols) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 lg:gap-8">
          {orderedIndustries.map((industry, index) => (
            <IndustryCard key={industry.slug} industry={industry} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
