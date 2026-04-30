'use client';

import React, { useEffect, useRef } from 'react';
import { useParams, notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SERVICES } from '@/lib/services';
import { cn } from '@/lib/utils';
import { gsap } from 'gsap';

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const service = SERVICES.find(s => s.slug === slug);
  const containerRef = useRef<HTMLDivElement>(null);

  if (!service) {
    notFound();
  }

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Float animation for decorative items
      gsap.to(".float-item", {
        y: "random(-20, 20)",
        duration: "random(3, 5)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Reveal animation
      gsap.from(".reveal", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power2.out"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="wrapper bg-white" ref={containerRef}>
      <Header />
      
      <main className="page">
        {/* Service Hero */}
        <section className="relative pt-40 pb-24 lg:pt-56 lg:pb-40 bg-brand-dark overflow-hidden">
          {/* Background shapes */}
          <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-blue/5 rounded-l-[200px] blur-3xl"></div>
          
          <div className="mx-auto max-w-[1248px] px-5 relative z-10">
            <div className="max-w-[800px] reveal">
              <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-white/10 px-5 py-2.5 rounded-full mb-10">
                <span className="w-2 h-2 bg-brand-lime rounded-full"></span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-lime">Our Expertise</span>
              </div>
              
              <h1 className="text-5xl lg:text-8xl font-bold font-serif leading-[1.1] text-white mb-8">
                {service.title}
              </h1>
              
              <p className="text-xl lg:text-2xl text-gray-400 font-medium leading-relaxed max-w-[600px]">
                {service.description}
              </p>
            </div>
          </div>
          
          {/* Decorative floating icon/shape */}
          <div className="absolute top-1/2 right-[10%] -translate-y-1/2 hidden lg:block float-item">
            <div className="w-64 h-64 bg-brand-blue/20 rounded-[80px] rotate-45 flex items-center justify-center backdrop-blur-3xl border border-white/10">
               {/* Simplified representation of an icon */}
               <div className="w-32 h-32 bg-brand-lime/20 rounded-[40px] blur-xl animate-pulse"></div>
            </div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-24 lg:py-32">
          <div className="mx-auto max-w-[1248px] px-5">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              
              <div className="reveal">
                <h2 className="text-4xl lg:text-5xl font-bold mb-10 leading-tight">
                  Solving complex problems with <span className="text-brand-blue">intelligent engineering.</span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed mb-12">
                  At MindLabs, we don't just provide services; we architect solutions that scale with your ambitions. Our approach to {service.title} combines deep technical expertise with a thorough understanding of your business goals.
                </p>
                
                <div className="grid sm:grid-cols-2 gap-8">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex gap-4 items-start">
                      <div className="w-8 h-8 rounded-lg bg-brand-blue/10 flex items-center justify-center flex-shrink-0">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2567e8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      </div>
                      <span className="font-bold text-gray-800">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative reveal">
                <div className="rounded-[60px] overflow-hidden shadow-3xl aspect-[4/5]">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                </div>
                {/* Floating highlight */}
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-lime rounded-full blur-3xl opacity-30"></div>
              </div>

            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="pb-32 px-5">
          <div className="mx-auto max-w-[1248px] bg-brand-dark rounded-[60px] p-12 lg:p-24 text-center relative overflow-hidden reveal">
            <div className="absolute inset-0 bg-[url('/images/dots.png')] opacity-10"></div>
            <div className="relative z-10">
              <h2 className="text-4xl lg:text-6xl font-bold text-white mb-8">Ready to modernize?</h2>
              <p className="text-xl text-gray-400 mb-12 max-w-[600px] mx-auto">
                Schedule a consultation with our experts and discover how {service.title} can transform your operations.
              </p>
              <a href="/contact" className="btn-lime text-lg inline-flex items-center gap-3">
                Talk to an Expert
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
