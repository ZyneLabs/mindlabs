'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { cn } from '@/lib/utils';

import 'swiper/css';
import 'swiper/css/navigation';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote: "MindLabs has been a crucial partner in securing our digital infrastructure. Their expertise in cybersecurity and cloud ecosystems is unparalleled in the region.",
      author: "Director of IT",
      role: "Govt & PSC",
      company: "Dubai World Trade Center",
      image: "/images/strategic_expertise_us_1777468846673.png"
    },
    {
      id: 2,
      quote: "The team at MindLabs understands the unique operational realities of real estate. Their scalable IT solutions have significantly improved our efficiency.",
      author: "CTO",
      role: "Real Estate",
      company: "Danube Group",
      image: "/images/mission_vision_us_1777468862412.png"
    },
    {
      id: 3,
      quote: "Transitioning to intelligent, automated ecosystems was seamless with MindLabs. Their AI & RPA solutions delivered measurable efficiency for our operations.",
      author: "Head of Operations",
      role: "FoodTech",
      company: "Kitopi",
      image: "/images/cybersecurity_hero_card_1777468690258.png"
    }
  ];

  return (
    <section className="bg-brand-dark py-32 lg:py-48 overflow-hidden relative" id="testimonials">
      {/* Decorative Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-blue/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-blue/5 blur-[120px] rounded-full"></div>

      <div className="mx-auto max-w-[1248px] px-5 relative z-10">
        <div className="mb-20">
          <span className="text-brand-lime font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Client Success</span>
          <h3 className="text-4xl lg:text-6xl font-bold font-serif !text-white tracking-tight">Trust from the Leaders.</h3>
        </div>

        <Swiper
          modules={[Navigation, Autoplay]}
          navigation={{
            prevEl: '.test-prev',
            nextEl: '.test-next',
          }}
          autoplay={{ delay: 5000 }}
          spaceBetween={50}
          className="!overflow-visible"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                <div className="lg:col-span-7">
                  <div className="text-brand-lime mb-10 opacity-50">
                    <svg width="80" height="60" viewBox="0 0 64 48" fill="none">
                      <path d="M18.6667 0C8.35533 0 0 8.35533 0 18.6667V48H26.6667V21.3333H10.6667C10.6667 16.9152 14.2485 13.3333 18.6667 13.3333V0ZM56 0C45.6887 0 37.3333 8.35533 37.3333 18.6667V48H64V21.3333H48C48 16.9152 51.5818 13.3333 56 13.3333V0Z" fill="currentColor"/>
                    </svg>
                  </div>
                  <h4 className="text-3xl lg:text-5xl font-bold font-serif leading-[1.2] !text-white italic mb-12 tracking-tight">
                    {item.quote}
                  </h4>
                  <div className="flex items-center gap-6 border-l-2 border-brand-blue pl-8">
                     <div>
                        <p className="text-2xl font-bold text-white mb-1">{item.author}</p>
                        <p className="text-lg text-gray-400 font-medium">{item.role} <span className="mx-2 text-brand-blue">•</span> {item.company}</p>
                     </div>
                  </div>
                </div>
                
                <div className="lg:col-span-5 relative">
                  <div className="relative rounded-[56px] overflow-hidden border border-white/10 aspect-[4/5] shadow-3xl bg-brand-blue/5">
                    <img 
                      src={item.image} 
                      alt={item.author} 
                      className="w-full h-full object-cover grayscale transition-all duration-1000 hover:grayscale-0 hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent"></div>
                  </div>
                  {/* Decorative element */}
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-lime/10 blur-[60px] -z-10 animate-pulse"></div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="flex gap-6 mt-20">
          <button className="test-prev w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-brand-blue hover:border-brand-blue transition-all group active:scale-95 disabled:opacity-20">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:-translate-x-1">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="test-next w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-brand-blue hover:border-brand-blue transition-all group active:scale-95 disabled:opacity-20">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
              <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
