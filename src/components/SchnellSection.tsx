'use client';

import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import { cn } from '@/lib/utils';

import 'swiper/css';
import 'swiper/css/pagination';

gsap.registerPlugin(ScrollTrigger);

const HEADER_HEIGHT = 80;

interface SlideData {
  title: string;
  text: string;
  button: string;
  img: string;
  imgMobile: string;
  icon: React.ReactNode;
}

function SlideContent({ slide, active }: { slide: SlideData, active: boolean }) {
  return (
    <div className="flex flex-col lg:flex-row w-full h-full items-stretch overflow-hidden">
      <div className="w-full lg:w-1/2 relative h-[350px] lg:h-full overflow-hidden">
        <picture>
          <source media="(min-width: 600px)" srcSet={slide.img} type="image/webp" />
          <source media="(max-width: 601px)" srcSet={slide.imgMobile} type="image/webp" />
          <img 
            loading="lazy" 
            className={cn(
              "w-full h-full object-cover transition-all duration-1000 ease-out",
              active ? "scale-100 opacity-100" : "scale-110 opacity-80"
            )} 
            src={slide.img} 
            alt={slide.title} 
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
      </div>
      <div className="w-full lg:w-1/2 p-10 lg:p-20 flex flex-col justify-center items-start bg-white relative z-10">
        <div className={cn(
          "mb-6 p-4 bg-brand-blue/5 rounded-[20px] transition-all duration-700 delay-100",
          active ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}>
          {slide.icon}
        </div>
        <h5 className={cn(
          "text-3xl lg:text-5xl font-bold font-serif text-brand-dark mb-6 tracking-tighter transition-all duration-700 delay-200",
          active ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}>
          {slide.title}
        </h5>
        <p className={cn(
          "text-base lg:text-lg text-gray-600 leading-relaxed mb-10 max-w-[480px] transition-all duration-700 delay-300",
          active ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}>
          {slide.text}
        </p>
        <div className={cn(
          "transition-all duration-700 delay-400",
          active ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
        )}>
          <a href="#contact-section" className="group btn-primary inline-flex items-center gap-3">
            {slide.button}
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="transition-transform group-hover:translate-x-1">
              <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function SchnellSection() {
  const [isMobile, setIsMobile] = useState(false);
  const slider1Ref = useRef<HTMLDivElement>(null);
  const slider2Ref = useRef<HTMLDivElement>(null);
  const [activeSlide1, setActiveSlide1] = useState(0);
  const [activeSlide2, setActiveSlide2] = useState(0);

  const slides1: SlideData[] = [
    {
      title: 'Strategic Expertise',
      text: 'We align technology with your business objectives, delivering solutions that solve real operational challenges.',
      button: 'Start Journey',
      img: '/images/strategic_expertise_us_1777468846673.png',
      imgMobile: '/images/strategic_expertise_us_1777468846673.png',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
           <rect width="48" height="48" rx="12" fill="#2567E8" fillOpacity="0.1" />
           <path d="M24 12L12 36H36L24 12Z" fill="#2567E8"></path>
        </svg>
      )
    },
    {
      title: 'Client-First Approach',
      text: 'We prioritize transparency, responsiveness, and long-term relationships built on trust and reliability.',
      button: 'Start Journey',
      img: '/images/contact_us_premium_1777468930318.png',
      imgMobile: '/images/contact_us_premium_1777468930318.png',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
           <rect width="48" height="48" rx="12" fill="#2567E8" fillOpacity="0.1" />
           <circle cx="24" cy="24" r="10" fill="#2567E8"></circle>
        </svg>
      )
    },
    {
      title: 'Security Focused',
      text: 'We adopt industry best practices and evolving standards to ensure your data and infrastructure remain protected.',
      button: 'Start Journey',
      img: '/images/cybersecurity_hero_card_1777468690258.png',
      imgMobile: '/images/cybersecurity_hero_card_1777468690258.png',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
           <rect width="48" height="48" rx="12" fill="#2567E8" fillOpacity="0.1" />
           <rect x="14" y="14" width="20" height="20" rx="4" fill="#2567E8"></rect>
        </svg>
      )
    },
    {
      title: 'Innovation',
      text: 'Future-ready technologies that keep you ahead of the curve. Whether it’s AI or market intelligence, we’ve got you covered.',
      button: 'Start Journey',
      img: '/images/mission_vision_us_1777468862412.png',
      imgMobile: '/images/mission_vision_us_1777468862412.png',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
           <rect width="48" height="48" rx="12" fill="#2567E8" fillOpacity="0.1" />
           <path d="M24 12L36 24L24 36L12 24L24 12Z" fill="#2567E8"></path>
        </svg>
      )
    }
  ];

  const slides2: SlideData[] = [
    {
      title: 'Our Mission',
      text: 'To equip enterprises with resilient cybersecurity frameworks and modern infrastructure solutions that enable sustainable growth.',
      button: 'Read More',
      img: '/images/our_mission_corporate.png',
      imgMobile: '/images/our_mission_corporate.png',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
           <rect width="48" height="48" rx="12" fill="#2567E8" fillOpacity="0.1" />
           <circle cx="24" cy="24" r="12" fill="#2567E8"></circle>
        </svg>
      )
    },
    {
      title: 'Our Vision',
      text: 'To become a trusted innovation partner in Information Technology, Cybersecurity, Cloud, and Intelligent Automation across the region.',
      button: 'Read More',
      img: '/images/mission_vision_us_1777468862412.png',
      imgMobile: '/images/mission_vision_us_1777468862412.png',
      icon: (
        <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
           <rect width="48" height="48" rx="12" fill="#2567E8" fillOpacity="0.1" />
           <path d="M24 12L36 36H12L24 12Z" fill="#2567E8"></path>
        </svg>
      )
    }
  ];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(max-width:1023px)').matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    function createPinnedSlider(sectionEl: HTMLElement, setActive: (i: number) => void) {
      const container = sectionEl.querySelector('.slider-container') as HTMLElement;
      const wrap = sectionEl.querySelector('.content-wrapper') as HTMLElement;
      if (!wrap || !container) return;
      const slides = Array.from(wrap.children) as HTMLElement[];
      if (!slides.length) return;

      let slideHeight = window.innerHeight - HEADER_HEIGHT;
      slides.forEach((sl) => { sl.style.height = `${slideHeight}px`; });
      container.style.height = `${slideHeight}px`;

      const st = ScrollTrigger.create({
        trigger: sectionEl,
        start: "top top",
        end: () => `+=${slideHeight * (slides.length - 1)}`,
        pin: true,
        pinSpacing: true,
        scrub: 1,
        onUpdate: (self) => {
          gsap.to(wrap, {
            y: -(slideHeight * (slides.length - 1)) * self.progress,
            ease: 'none',
            overwrite: true,
          });
          setActive(Math.round(self.progress * (slides.length - 1)));
        },
      });

      const handleResize = () => {
        slideHeight = window.innerHeight - HEADER_HEIGHT;
        slides.forEach((sl) => { sl.style.height = `${slideHeight}px`; });
        container.style.height = `${slideHeight}px`;
        st.refresh();
      };

      window.addEventListener('resize', handleResize);
      return () => {
        window.removeEventListener('resize', handleResize);
        st.kill();
      };
    }

    const cleanups: (() => void)[] = [];
    if (slider1Ref.current) {
      const c = createPinnedSlider(slider1Ref.current, setActiveSlide1);
      if (c) cleanups.push(c);
    }
    if (slider2Ref.current) {
      const c = createPinnedSlider(slider2Ref.current, setActiveSlide2);
      if (c) cleanups.push(c);
    }

    return () => cleanups.forEach(c => c());
  }, [isMobile]);

  const renderSlides = (slides: SlideData[], activeIdx: number) => {
    if (isMobile) {
      return (
        <div className="relative overflow-hidden rounded-[32px] bg-white shadow-xl">
          <Swiper
            modules={[Pagination]}
            pagination={{ 
              clickable: true,
              bulletActiveClass: 'swiper-pagination-bullet-active !bg-brand-blue !w-8'
            }}
            autoHeight={true}
            spaceBetween={30}
            className="pb-12"
          >
            {slides.map((slide, i) => (
              <SwiperSlide key={i}>
                <SlideContent slide={slide} active={true} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      );
    }

    return (
      <div className="slider-container relative overflow-hidden bg-white border border-gray-100 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.08)] rounded-[48px] max-h-[750px]">
        <div className="content-wrapper">
          {slides.map((slide, i) => (
            <div key={i}>
              <SlideContent slide={slide} active={activeIdx === i} />
            </div>
          ))}
        </div>
        
        {/* Modern Pagination Dots */}
        <div className="absolute left-10 bottom-10 flex items-center gap-3 z-30">
          {slides.map((_, i) => (
            <div 
              key={i} 
              className={cn(
                "h-1.5 rounded-full transition-all duration-500",
                activeIdx === i ? "bg-brand-blue w-12" : "bg-gray-200 w-4"
              )}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#fcfcfd] py-16 lg:py-24">
      <div className="mx-auto max-w-[1248px] px-5 flex flex-col gap-24 lg:gap-32">
        {/* Why Choose Us */}
        <section ref={slider1Ref} className="w-full">
          <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-[700px]">
              <span className="text-brand-blue font-bold tracking-widest uppercase text-xs mb-4 block">The MindLabs Advantage</span>
              <h2 className="text-4xl lg:text-6xl font-bold font-serif text-brand-dark leading-[1.1] tracking-tight">
                Why Choose <br />
                <span className="text-gray-400">MindLabs?</span>
              </h2>
            </div>
            <p className="text-lg text-gray-500 max-w-[400px] leading-relaxed">
              Strategic innovation and secure-by-design architecture that scale seamlessly.
            </p>
          </div>
          {renderSlides(slides1, activeSlide1)}
        </section>

        {/* Mission & Vision */}
        <section ref={slider2Ref} className="w-full">
          <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8 text-right">
            <p className="text-lg text-gray-500 max-w-[400px] leading-relaxed order-2 lg:order-1 text-left">
              Equipping enterprises with resilient frameworks for sustainable global growth.
            </p>
            <div className="max-w-[700px] order-1 lg:order-2">
              <span className="text-brand-blue font-bold tracking-widest uppercase text-xs mb-4 block">Our Purpose</span>
              <h2 className="text-4xl lg:text-6xl font-bold font-serif text-brand-dark leading-[1.1] tracking-tight">
                Our Mission <br />
                <span className="text-gray-400">& Vision.</span>
              </h2>
            </div>
          </div>
          {renderSlides(slides2, activeSlide2)}
        </section>
      </div>
    </div>
  );
}
