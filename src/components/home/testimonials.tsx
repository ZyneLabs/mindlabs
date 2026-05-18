'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { TESTIMONIALS } from '@/core/constants';
import 'swiper/css';
import 'swiper/css/navigation';

export default function Testimonials() {
  return (
    <section className="bg-muted py-16 lg:py-24 overflow-hidden relative transition-colors duration-500" id="testimonials">
      {/* Decorative Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-blue/5 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-blue/5 blur-[120px] rounded-full"></div>

      <div className="mx-auto max-w-[1248px] px-5 relative z-10">
        <div className="mb-20">
          <span className="text-brand-lime font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Client Success</span>
          <h3 className="text-4xl lg:text-6xl font-bold font-serif text-foreground tracking-tight">Trust from the Leaders</h3>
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
          {TESTIMONIALS.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
                <div className="lg:col-span-7">
                  <div className="text-brand-lime mb-6 opacity-30">
                    <svg width="48" height="36" viewBox="0 0 64 48" fill="none">
                      <path d="M18.6667 0C8.35533 0 0 8.35533 0 18.6667V48H26.6667V21.3333H10.6667C10.6667 16.9152 14.2485 13.3333 18.6667 13.3333V0ZM56 0C45.6887 0 37.3333 8.35533 37.3333 18.6667V48H64V21.3333H48C48 16.9152 51.5818 13.3333 56 13.3333V0Z" fill="currentColor"/>
                    </svg>
                  </div>
                  <h4 className="text-2xl lg:text-3xl font-bold font-serif leading-[1.3] text-foreground italic mb-8 tracking-tight">
                    {item.quote}
                  </h4>
                  <div className="flex items-center gap-6 border-l-2 border-brand-blue pl-6">
                     <div>
                        <p className="text-xl font-bold text-foreground mb-1">{item.author}</p>
                        <p className="text-base text-muted-foreground font-medium">{item.role} <span className="mx-2 text-brand-blue">•</span> {item.company}</p>
                     </div>
                  </div>
                </div>
                
                <div className="lg:col-span-5 relative w-full">
                  <div className="relative rounded-[40px] overflow-hidden border border-border/10 aspect-[4/3] md:aspect-square lg:max-h-[380px] mx-auto w-full max-w-[450px] shadow-3xl bg-muted/50">
                    <img 
                      src={item.image} 
                      alt={item.author} 
                      className="w-full h-full object-cover grayscale transition-all duration-1000 hover:grayscale-0 hover:scale-105" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
                  </div>
                  {/* Decorative element */}
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-lime/10 blur-[60px] -z-10 animate-pulse"></div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="flex gap-6 mt-20">
          <button className="test-prev w-14 h-14 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-all group active:scale-95 disabled:opacity-20">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:-translate-x-1">
              <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button className="test-next w-14 h-14 rounded-full border border-border flex items-center justify-center text-foreground hover:bg-brand-blue hover:text-white hover:border-brand-blue transition-all group active:scale-95 disabled:opacity-20">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
              <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
