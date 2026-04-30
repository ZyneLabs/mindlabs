'use client';

import React, { useRef, useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

gsap.registerPlugin(ScrollTrigger);

const HEADER_HEIGHT = 0;

interface SlideData {
  title: string;
  text: string;
  button: string;
  img: string;
  imgMobile: string;
  icon: React.ReactNode;
}

function SlideContent({ slide }: { slide: SlideData }) {
  return (
    <>
      <div className="schnell-section__img-wrapper">
        <picture>
          <source media="(min-width: 600px)" srcSet={slide.img} type="image/webp" />
          <source media="(max-width: 601px)" srcSet={slide.imgMobile} type="image/webp" />
          <img loading="lazy" className="schnell-section__img" src={slide.img} width="1440" height="1560" alt="map with dots" />
        </picture>
      </div>
      <div className="schnell-section__text-wrapper">
        <div className="schnell-section__icon">
          {slide.icon}
        </div>
        <h5 className="h5">{slide.title}</h5>
        <p className="p3">{slide.text}</p>
        <a href="#features" className="button button--lime anchor">
          {slide.button}
          <div className="button--svg">
            <svg width="11" height="10" viewBox="0 0 11 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11 0.75V8.25C11 8.6875 10.6562 9 10.25 9C9.8125 9 9.5 8.6875 9.5 8.25V2.5625L2.28125 9.78125C2.125 9.9375 1.9375 10 1.75 10C1.53125 10 1.34375 9.9375 1.21875 9.78125C0.90625 9.5 0.90625 9.03125 1.21875 8.75L8.4375 1.5H2.75C2.3125 1.5 2 1.1875 2 0.75C2 0.34375 2.3125 0 2.75 0H10.25C10.6562 0 11 0.34375 11 0.75Z" fill="#1F1F23"></path>
            </svg>
          </div>
        </a>
      </div>
    </>
  );
}

export default function SchnellSection() {
  const [isMobile, setIsMobile] = useState(false);
  const slider1Ref = useRef<HTMLDivElement>(null);
  const slider2Ref = useRef<HTMLDivElement>(null);

  const slides1: SlideData[] = [
    {
      title: 'Strategic Expertise',
      text: 'We align technology with your business objectives, delivering solutions that solve real operational challenges.',
      button: 'Learn More',
      img: '/images/strategic_expertise_us_1777468846673.png',
      imgMobile: '/images/strategic_expertise_us_1777468846673.png',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#F4F4F4"></rect>
          <path d="M32 16L16 48H48L32 16Z" fill="#2567E8"></path>
        </svg>
      )
    },
    {
      title: 'Client-First Approach',
      text: 'We prioritize transparency, responsiveness, and long-term relationships built on trust and reliability.',
      button: 'Learn More',
      img: '/images/contact_us_premium_1777468930318.png',
      imgMobile: '/images/contact_us_premium_1777468930318.png',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#F4F4F4"></rect>
          <circle cx="32" cy="32" r="12" fill="#2567E8"></circle>
        </svg>
      )
    },
    {
      title: 'Security Focused Innovation',
      text: 'We adopt industry best practices and evolving standards to ensure your data and infrastructure remain protected.',
      button: 'Learn More',
      img: '/images/cybersecurity_hero_card_1777468690258.png',
      imgMobile: '/images/cybersecurity_hero_card_1777468690258.png',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#F4F4F4"></rect>
          <rect x="20" y="20" width="24" height="24" rx="4" fill="#2567E8"></rect>
        </svg>
      )
    },
    {
      title: 'End-to-End Capabilities',
      text: 'From advisory to implementation and managed services, we provide complete lifecycle support.',
      button: 'Learn More',
      img: '/images/managed_it_hardware_card_1777468776173.png',
      imgMobile: '/images/managed_it_hardware_card_1777468776173.png',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#F4F4F4"></rect>
          <path d="M20 32H44M32 20V44" stroke="#2567E8" strokeWidth="4"></path>
        </svg>
      )
    },
    {
      title: 'Innovation',
      text: 'Future-ready technologies that keep you ahead of the curve. Whether it’s AI or market intelligence, we’ve got you covered.',
      button: 'Learn More',
      img: '/images/ai_automation_card_1777468723019.png',
      imgMobile: '/images/ai_automation_card_1777468723019.png',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#F4F4F4"></rect>
          <circle cx="32" cy="32" r="8" fill="#2567E8"></circle>
          <path d="M32 20V44M20 32H44" stroke="#2567E8" strokeWidth="2"></path>
        </svg>
      )
    }
  ];

  const slides2: SlideData[] = [
    {
      title: 'Who We Are',
      text: 'At MindLabs, we design and deliver secure, scalable, and high-performance IT ecosystems for organizations to operate smarter, safer, and more efficiently. We do it right the first time.',
      button: 'Read More',
      img: '/images/mission_vision_us_1777468862412.png',
      imgMobile: '/images/mission_vision_us_1777468862412.png',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#F4F4F4"></rect>
          <path d="M32 16L48 48H16L32 16Z" fill="#2567E8"></path>
        </svg>
      )
    },
    {
      title: 'Our Mission',
      text: 'To equip enterprises with resilient cybersecurity frameworks and modern infrastructure solutions that enable sustainable growth.',
      button: 'Read More',
      img: '/images/our_mission_corporate.png',
      imgMobile: '/images/our_mission_corporate.png',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#F4F4F4"></rect>
          <circle cx="32" cy="32" r="12" fill="#2567E8"></circle>
        </svg>
      )
    },
    {
      title: 'Our Vision',
      text: 'To become a trusted innovation partner in IT, Cybersecurity, Cloud, and Intelligent Automation across the region.',
      button: 'Read More',
      img: '/images/our_vision_corporate.png',
      imgMobile: '/images/our_vision_corporate.png',
      icon: (
        <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="64" height="64" rx="16" fill="#F4F4F4"></rect>
          <rect x="20" y="20" width="24" height="24" rx="4" fill="#2567E8"></rect>
        </svg>
      )
    }
  ];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(max-width:767px)').matches);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) return;

    function makeScrollSlider(sectionEl: HTMLElement) {
      const wrap = sectionEl.querySelector('.schnell-section__content-wrapper') as HTMLElement;
      if (!wrap) return;
      const slides = Array.from(wrap.children) as HTMLElement[];
      if (!slides.length) return;

      const bullets = Array.from(sectionEl.querySelectorAll('.swiper-pagination-bullet')) as HTMLElement[];

      let slideHeight = window.innerHeight - HEADER_HEIGHT;
      slides.forEach((sl) => { (sl as HTMLElement).style.height = `${slideHeight}px`; });

      const st = ScrollTrigger.create({
        trigger: sectionEl,
        start: `top+=${HEADER_HEIGHT} top`,
        end: () => `+=${slideHeight * (slides.length - 1)}`,
        pin: true,
        pinSpacing: false,
        scrub: true,
        snap: {
          snapTo: 1 / (slides.length - 1),
          duration: 0.1,
          ease: 'none',
          delay: 0
        },
        onUpdate: (self) => {
          gsap.to(wrap, {
            y: -(slideHeight * (slides.length - 1)) * self.progress,
            ease: 'none',
            overwrite: true,
          });
          const idx = Math.round(self.progress * (slides.length - 1));
          bullets.forEach((b, i) => b.classList.toggle('swiper-pagination-bullet-active', i === idx));
        },
      });

      const handleResize = () => {
        slideHeight = window.innerHeight - HEADER_HEIGHT;
        slides.forEach((sl) => { (sl as HTMLElement).style.height = `${slideHeight}px`; });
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
      const c = makeScrollSlider(slider1Ref.current);
      if (c) cleanups.push(c);
    }
    if (slider2Ref.current) {
      const c = makeScrollSlider(slider2Ref.current);
      if (c) cleanups.push(c);
    }

    return () => cleanups.forEach(c => c());
  }, [isMobile]);

  const renderSlides = (slides: SlideData[], pagClass: string, swiperClass: string) => {
    if (isMobile) {
      return (
        <Swiper
          modules={[Pagination]}
          pagination={{ el: `.${pagClass}`, clickable: true }}
          autoHeight={true}
          className={`${swiperClass} swiper-container`}
        >
          {slides.map((slide, i) => (
            <SwiperSlide key={i} className="schnell-section__slide">
              <SlideContent slide={slide} />
            </SwiperSlide>
          ))}
          <div className={`${pagClass}`}></div>
        </Swiper>
      );
    }

    return (
      <div className={`swiper ${swiperClass} swiper-container`}>
        <div className="swiper-wrapper schnell-section__content-wrapper">
          {slides.map((slide, i) => (
            <div key={i} className="swiper-slide schnell-section__slide">
              <SlideContent slide={slide} />
            </div>
          ))}
        </div>
        <div className={pagClass}>
          {slides.map((_, i) => (
            <span key={i} className={`swiper-pagination-bullet ${i === 0 ? 'swiper-pagination-bullet-active' : ''}`}></span>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Slider 1: Baustellenteam */}
      <section id="slider-1" className="schnell" ref={slider1Ref}>
        <div className="schnell-section">
          <div className="container schnell-section__container">
            <div className="schnell-section__wrapper">
              <div className="schnell-section__title-wrapper">
                <h3 className="h3">
                  Why Choose MindLabs? <br />
                  <span className="h3--light">Strategic & Secure Innovation</span>
                </h3>
                <p className="p2">We prioritize your business objectives, delivering end-to-end IT solutions built on trust and reliability.</p>
              </div>
            </div>
            {renderSlides(slides1, 'swiper-pagination__first', 'mySwiper')}
          </div>
        </div>
      </section>

      {/* Slider 2: Backoffice */}
      <section id="slider-2" className="schnell" ref={slider2Ref}>
        <div className="schnell-section schnell-section--reverse">
          <div className="container schnell-section__container">
            <div className="schnell-section__wrapper">
              <div></div>
              <div className="schnell-section__title-wrapper">
                <h3 className="h3">
                  Mission & Vision <br />
                  <span className="h3--light">Future-Ready Excellence</span>
                </h3>
                <p className="p2">Equipping enterprises with resilient cybersecurity and modern infrastructure for sustainable growth.</p>
              </div>
            </div>
            {renderSlides(slides2, 'swiper-pagination', 'mySwiper-1')}
          </div>
        </div>
      </section>
    </>
  );
}
