'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGsap } from '@/core/hooks/use-gsap';
import { Industry } from '@/core/types';
import { cn } from '@/core/lib/utils';

gsap.registerPlugin(ScrollTrigger);

interface IndustryCardProps {
  industry: Industry;
  index: number;
}

export default function IndustryCard({ industry, index }: IndustryCardProps) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  useGsap(() => {
    if (!cardRef.current) return;

    // fadeInUp scroll entrance animation for IndustryCard
    gsap.fromTo(
      cardRef.current,
      {
        y: 60,
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay: (index % 3) * 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 88%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, cardRef);

  // 5-Card Bento Grid Breakdown (2 Balanced Rows):
  // Row 1 (12 Cols): Card 1 (Wide 8), Card 2 (Vertical 4) -> 8 + 4 = 12 Cols
  // Row 2 (12 Cols): Card 3 (Vertical 4), Card 4 (Vertical 4), Card 5 (Vertical 4) -> 4 + 4 + 4 = 12 Cols
  const isWide = index === 0;
  const colSpanClass = isWide ? "md:col-span-12 lg:col-span-8" : "md:col-span-6 lg:col-span-4";

  if (isWide) {
    return (
      <Link
        ref={cardRef}
        href={`/industries/${industry.slug}`}
        className={cn(
          "group relative rounded-[1.75rem] lg:rounded-[2rem] overflow-hidden transition-all duration-500 border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#14172b] shadow-sm dark:shadow-[0_10px_35px_rgba(0,0,0,0.45)] hover:shadow-xl hover:border-blue-500/30 dark:hover:border-brand-lime/40 flex flex-col md:flex-row h-full min-h-[350px] lg:min-h-[370px]",
          colSpanClass
        )}
      >
        {/* Left Content */}
        <div className="flex flex-col justify-between p-6 lg:p-7 md:w-7/12 flex-1 z-10">
          <div>
            <h3 className="text-2xl lg:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-2.5 leading-tight group-hover:text-blue-600 dark:group-hover:text-brand-lime transition-colors duration-300">
              {industry.title.split(' — ')[0]}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-4 line-clamp-3">
              {industry.description}
            </p>
          </div>

          <div className="mt-auto pt-2">
            <ul className="flex flex-wrap gap-2 mb-5">
              {industry.features.slice(0, 2).map((feature, i) => (
                <li
                  key={i}
                  className="text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60 bg-slate-100/90 dark:bg-[#1e233d] px-3.5 py-1 rounded-full"
                >
                  {feature}
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2.5 text-blue-600 dark:text-brand-lime font-bold uppercase tracking-[0.2em] text-[10px] lg:text-[11px]">
              <span className="w-6 h-[1.5px] bg-blue-600/70 dark:bg-brand-lime/70 group-hover:w-12 transition-all duration-500"></span>
              <span>EXPLORE INDUSTRY</span>
            </div>
          </div>
        </div>

        {/* Right Image Container */}
        <div className="p-3 md:p-3.5 md:w-5/12 h-[210px] md:h-auto flex-shrink-0">
          <div className="relative w-full h-full rounded-[1.25rem] overflow-hidden border border-black/5 dark:border-white/10">
            <img
              src={industry.image}
              alt={industry.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Subtle overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/20 pointer-events-none" />

            {/* Top Right Arrow Button */}
            <div className="w-9 h-9 rounded-full bg-black/50 dark:bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white absolute top-3.5 right-3.5 group-hover:bg-black/80 group-hover:scale-110 transition-all duration-300 shadow-md">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      ref={cardRef}
      href={`/industries/${industry.slug}`}
      className={cn(
        "group relative rounded-[1.75rem] lg:rounded-[2rem] overflow-hidden transition-all duration-500 border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#14172b] shadow-sm dark:shadow-[0_10px_35px_rgba(0,0,0,0.45)] hover:shadow-xl hover:border-blue-500/30 dark:hover:border-brand-lime/40 flex flex-col justify-between p-3 lg:p-3.5 h-full min-h-[370px] lg:min-h-[390px]",
        colSpanClass
      )}
    >
      {/* Top Image Section */}
      <div className="relative w-full h-[165px] lg:h-[175px] rounded-[1.25rem] overflow-hidden mb-3.5 flex-shrink-0 border border-black/5 dark:border-white/10">
        <img
          src={industry.image}
          alt={industry.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Subtle overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/20 pointer-events-none" />

        {/* Top Right Arrow Button */}
        <div className="w-9 h-9 rounded-full bg-black/50 dark:bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white absolute top-3.5 right-3.5 group-hover:bg-black/80 group-hover:scale-110 transition-all duration-300 shadow-md">
          <ArrowUpRight className="w-4 h-4" />
        </div>
      </div>

      {/* Bottom Content Section */}
      <div className="flex flex-col justify-between flex-1 px-2.5 pb-2 pt-0.5">
        <div>
          <h3 className="text-xl lg:text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-2 leading-snug group-hover:text-blue-600 dark:group-hover:text-brand-lime transition-colors duration-300">
            {industry.title.split(' — ')[0]}
          </h3>
          <p className="text-slate-600 dark:text-slate-300 text-xs lg:text-sm leading-relaxed mb-4 line-clamp-2">
            {industry.description}
          </p>
        </div>

        <div className="mt-auto">
          <ul className="flex flex-wrap gap-1.5 mb-4">
            {industry.features.slice(0, 2).map((feature, i) => (
              <li
                key={i}
                className="text-[9px] lg:text-[10px] font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60 bg-slate-100/90 dark:bg-[#1e233d] px-3 py-1 rounded-full"
              >
                {feature}
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2.5 text-blue-600 dark:text-brand-lime font-bold uppercase tracking-[0.2em] text-[10px]">
            <span className="w-5 h-[1.5px] bg-blue-600/70 dark:bg-brand-lime/70 group-hover:w-10 transition-all duration-500"></span>
            <span>EXPLORE INDUSTRY</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
