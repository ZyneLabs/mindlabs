'use client';

import React, { useRef, useEffect, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { cn } from '@/core/lib/utils';
import { StackedCard } from '@/core/types';
import {
  Target, Heart, Shield, Zap, Flag, Eye, ArrowRight,
  Compass, PenTool, Rocket, Settings, TrendingUp
} from 'lucide-react';
import { Button } from '@/components/ui';
import 'swiper/css';
import 'swiper/css/pagination';

gsap.registerPlugin(ScrollTrigger);

const HEADER_HEIGHT = 100;

const IconMap: Record<string, React.ReactNode> = {
  Target: <Target className="w-7 h-7 sm:w-8 sm:h-8" />,
  Heart: <Heart className="w-7 h-7 sm:w-8 sm:h-8" />,
  Shield: <Shield className="w-7 h-7 sm:w-8 sm:h-8" />,
  Zap: <Zap className="w-7 h-7 sm:w-8 sm:h-8" />,
  Flag: <Flag className="w-7 h-7 sm:w-8 sm:h-8" />,
  Eye: <Eye className="w-7 h-7 sm:w-8 sm:h-8" />,
  Compass: <Compass className="w-7 h-7 sm:w-8 sm:h-8" />,
  PenTool: <PenTool className="w-7 h-7 sm:w-8 sm:h-8" />,
  Rocket: <Rocket className="w-7 h-7 sm:w-8 sm:h-8" />,
  Settings: <Settings className="w-7 h-7 sm:w-8 sm:h-8" />,
  TrendingUp: <TrendingUp className="w-7 h-7 sm:w-8 sm:h-8" />,
};

function CardContent({ card, index, total }: { card: StackedCard; index: number; total: number }) {
  return (
    <div className="flex flex-col lg:flex-row w-full h-full items-stretch overflow-hidden">
      {/* Image Side */}
      <div className={cn(
        "w-full lg:w-1/2 relative h-[250px] sm:h-[350px] lg:h-full overflow-hidden",
        index % 2 !== 0 ? "lg:order-last" : ""
      )}>
        <img
          loading="lazy"
          className="w-full h-full object-cover"
          src={card.img}
          alt={card.title}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
        {/* Step Number Badge */}
        {/* <div className="absolute top-6 left-6 lg:top-10 lg:left-10 w-12 h-12 lg:w-16 lg:h-16 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/20">
          <span className="text-white font-serif font-bold text-lg lg:text-2xl">{String(index + 1).padStart(2, '0')}</span>
        </div> */}
      </div>

      {/* Content Side */}
      <div className={cn(
        "w-full lg:w-1/2 p-6 sm:p-8 lg:p-16 xl:p-20 flex flex-col justify-center items-start bg-card relative z-10 transition-colors duration-500",
        index % 2 !== 0 ? "lg:order-first" : ""
      )}>
        {/* Icon */}
        <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-brand-blue/5 rounded-2xl text-brand-blue">
          {IconMap[card.icon]}
        </div>

        {/* Title */}
        <h5 className="text-2xl sm:text-3xl lg:text-5xl font-bold font-serif text-foreground mb-4 sm:mb-6 tracking-tighter">
          {card.title}
        </h5>

        {/* Description */}
        <p className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed mb-6 sm:mb-8 max-w-full lg:max-w-[480px]">
          {card.text}
        </p>

        {/* Features */}
        {card.features && card.features.length > 0 && (
          <div className="grid grid-cols-1 gap-2 mb-8">
            {card.features.map((feature, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-blue shrink-0"></div>
                <p className="text-foreground/80 font-bold text-sm tracking-tight">{feature}</p>
              </div>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="pb-6 sm:pb-8 lg:pb-0">
          <Button asChild className="btn-primary h-auto group">
            <a href="#contact-section">
              {card.button}
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Button>
        </div>

        {/* Progress indicator */}
      {/*   <div className="hidden lg:flex items-center gap-2 mt-8 pt-6 border-t border-border/10 w-full">
          <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
            {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <div className="flex-1 h-[2px] bg-border/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-blue rounded-full transition-all duration-700"
              style={{ width: `${((index + 1) / total) * 100}%` }}
            ></div>
          </div>
        </div> */}
      </div>
    </div>
  );
}

interface StackedCardSectionProps {
  id: string;
  cards: StackedCard[];
  header: React.ReactNode;
}

export default function StackedCardSection({ id, cards, header }: StackedCardSectionProps) {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Viewport detection
  useLayoutEffect(() => {
    const mql = window.matchMedia('(max-width:1023px)');
    const handleChange = () => setIsMobile(mql.matches);
    handleChange();
    mql.addEventListener('change', handleChange);
    return () => mql.removeEventListener('change', handleChange);
  }, []);

  // GSAP stacked card animation — desktop only
  useEffect(() => {
    if (isMobile === null || isMobile) return;
    if (!sectionRef.current) return;

    const container = sectionRef.current.querySelector('.stacked-container') as HTMLElement;
    if (!container) return;

    const cardEls = Array.from(container.querySelectorAll('.stacked-card')) as HTMLElement[];
    if (!cardEls.length) return;

    const slideHeight = window.innerHeight - HEADER_HEIGHT;
    container.style.height = `${slideHeight}px`;

    const STACK_OFFSET = 24; // Reduced gap for a tighter stack

    // Position all cards absolutely stacked
    cardEls.forEach((card, i) => {
      card.style.height = `${slideHeight}px`;
      card.style.position = 'absolute';
      card.style.top = '0';
      card.style.left = '0';
      card.style.width = '100%';
      card.style.zIndex = String(i + 1);
      card.style.transformOrigin = 'top center'; // Crucial for top edge alignment
      
      if (i > 0) {
        gsap.set(card, { y: slideHeight });
      } else {
        gsap.set(card, { y: 0 });
      }
    });

    const totalScroll = slideHeight * (cardEls.length - 1);

    const st = ScrollTrigger.create({
      trigger: container,
      start: `top ${HEADER_HEIGHT}px`,
      end: () => `+=${totalScroll}`,
      pin: true,
      pinSpacing: true,
      scrub: 0.5,
      snap: {
        snapTo: 1 / (cardEls.length - 1),
        duration: { min: 0.2, max: 0.5 },
        delay: 0.1,
        ease: "power1.inOut"
      },
      onUpdate: (self) => {
        const progress = self.progress;
        const currentIdx = Math.round(progress * (cardEls.length - 1));
        setActiveIndex(currentIdx);

        cardEls.forEach((card, i) => {
          // 1. Slide In Progress
          // For card i, it slides in when global progress goes from (i-1)/(N-1) to i/(N-1)
          const slideProgress = Math.max(0, Math.min(1, progress * (cardEls.length - 1) - (i - 1)));
          
          if (i > 0) {
            const targetY = i * STACK_OFFSET;
            const currentY = slideHeight - (slideHeight - targetY) * slideProgress;
            gsap.set(card, { y: currentY });
          }

          // 2. Stack (Dim & Blur) Progress
          // How many cards have been stacked ON TOP of this card i?
          const stackProgress = Math.max(0, progress * (cardEls.length - 1) - i);
          
          if (slideProgress > 0) { // Only dim/blur if it's already on screen
            gsap.set(card, {
              transformOrigin: "50% 0%",
              scale: 1, // Keep widths completely equal, no pyramid shrinking
              filter: `brightness(${1 - stackProgress * 0.15}) blur(${stackProgress * 2}px)`,
            });
          }
        });
      },
    });

    const handleResize = () => {
      const newHeight = window.innerHeight - HEADER_HEIGHT;
      container.style.height = `${newHeight}px`;
      cardEls.forEach((card) => {
        card.style.height = `${newHeight}px`;
      });
      st.refresh();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      st.kill(true);
      // Clean up inline styles
      container.style.height = '';
      cardEls.forEach((card) => {
        card.style.height = '';
        card.style.position = '';
        card.style.top = '';
        card.style.left = '';
        card.style.width = '';
        card.style.zIndex = '';
        card.style.transformOrigin = '';

        card.style.top = '';
        card.style.left = '';
        card.style.width = '';
        card.style.zIndex = '';
        gsap.set(card, { clearProps: 'all' });
      });
    };
  }, [isMobile, cards.length]);

  return (
    <div className="bg-background py-8 sm:py-12 lg:py-16 transition-colors duration-500" id={id}>
      <div className="mx-auto max-w-[1248px] px-5">
        {/* Section Header */}
        {header}

        {/* Cards */}
        <div ref={sectionRef} className="w-full">
          {isMobile === null ? null : isMobile ? (
            /* Mobile: Swiper Carousel */
            <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-card shadow-xl border border-border/50">
              <Swiper
                modules={[Pagination, Autoplay]}
                pagination={{ clickable: true }}
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                autoHeight={true}
                spaceBetween={30}
                className="pb-14"
              >
                {cards.map((card, i) => (
                  <SwiperSlide key={card.title}>
                    <CardContent card={card} index={i} total={cards.length} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          ) : (
            /* Desktop: Stacked card animation */
            <div className="stacked-container relative overflow-hidden rounded-[48px] bg-card border border-border/50 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)]">
              {cards.map((card, i) => (
                <div
                  key={card.title}
                  className="stacked-card w-full overflow-hidden rounded-[48px] bg-card border border-border/20 shadow-2xl"
                >
                  <CardContent card={card} index={i} total={cards.length} />
                </div>
              ))}

              {/* Pagination dots */}
              <div className="absolute left-10 bottom-10 flex items-center gap-3 z-[100]">
                {cards.map((card, i) => (
                  <div
                    key={`dot-${card.title}`}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-500",
                      activeIndex === i ? "bg-brand-blue w-12" : "bg-foreground/20 w-4"
                    )}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
