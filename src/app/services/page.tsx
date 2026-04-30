'use client';

import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { SERVICES } from '@/lib/services';
import { cn } from '@/lib/utils';
import { gsap } from 'gsap';

export default function ServicesListPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation
      gsap.from(".reveal", {
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out"
      });

      // Floating background shapes
      gsap.to(".float-shape", {
        y: "random(-40, 40)",
        x: "random(-20, 20)",
        duration: "random(4, 7)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="wrapper bg-brand-dark min-h-screen" ref={containerRef}>
      <Header />
      
      <main className="page pt-32 lg:pt-48 pb-32">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-brand-blue/10 rounded-full blur-[120px] float-shape"></div>
          <div className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] bg-brand-lime/5 rounded-full blur-[100px] float-shape"></div>
        </div>

        <div className="mx-auto max-w-[1248px] px-5 relative z-10">
          <div className="max-w-[800px] mb-24 reveal">
            <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-white/10 px-5 py-2.5 rounded-full mb-8">
              <span className="w-2 h-2 bg-brand-lime rounded-full"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-lime">Our Services</span>
            </div>
            
            <h1 className="text-5xl lg:text-8xl font-bold font-serif leading-[1.1] text-white mb-10">
              Future-Proof <br />
              <span className="text-brand-blue">IT Ecosystems.</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-gray-400 font-medium leading-relaxed max-w-[650px]">
              We design, build, and manage complex technology environments that empower modern enterprises to scale with confidence.
            </p>
          </div>

          {/* Services Grid - Ultra-Premium Bento Layout */}
          <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-8 reveal">
            {SERVICES.map((service, index) => (
              <Link 
                key={service.slug} 
                href={`/services/${service.slug}`}
                className={cn(
                  "group relative rounded-[48px] overflow-hidden transition-all duration-700 h-[500px] lg:h-[550px] border border-white/10",
                  index === 0 ? "lg:col-span-8" : 
                  index === 1 ? "lg:col-span-4" :
                  index % 3 === 0 ? "lg:col-span-4" : 
                  "lg:col-span-4"
                )}
              >
                {/* Background Image with Fixed Rounded Corners */}
                <div className="absolute inset-0 z-0 rounded-[48px] overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-40 group-hover:opacity-60 grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/90 to-transparent"></div>
                </div>

                {/* Content Layer */}
                <div className="relative h-full p-10 lg:p-14 flex flex-col z-10 justify-between">
                  <div>
                    <div className="flex items-start justify-between mb-10">
                      <div className="bg-brand-lime text-brand-dark px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0 shadow-lg shadow-brand-lime/20">
                        View Solution
                      </div>
                      
                      <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/40 group-hover:border-brand-lime group-hover:text-brand-lime transition-all duration-500 backdrop-blur-md">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
                      </div>
                    </div>

                    <h3 className={cn(
                      "font-bold text-white mb-6 tracking-tight leading-[1.05]",
                      index === 0 ? "text-5xl lg:text-8xl" : "text-3xl lg:text-4xl"
                    )}>
                      {service.title}
                    </h3>
                    
                    <p className="text-gray-400 text-lg lg:text-xl leading-relaxed max-w-[500px] group-hover:text-gray-200 transition-colors">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-auto">
                    <ul className="flex flex-wrap gap-3 overflow-hidden max-h-[48px] group-hover:max-h-[300px] transition-all duration-700 ease-in-out">
                      {service.features.slice(0, 4).map((feature, i) => (
                        <li key={i} className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/30 border border-white/10 px-4 py-2 rounded-full group-hover:text-brand-lime group-hover:border-brand-lime/30 transition-all bg-white/5">
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-10 flex items-center gap-4 text-brand-lime font-bold uppercase tracking-[0.25em] text-[10px]">
                      <span className="w-10 h-[1px] bg-brand-lime/20 group-hover:w-24 transition-all duration-700"></span>
                      <span>Explore Detail</span>
                    </div>
                  </div>
                </div>
                
                {/* Hover Glow & Border Enhancement */}
                <div className="absolute inset-0 bg-brand-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none group-hover:shadow-[inset_0_0_100px_rgba(37,103,232,0.1)]"></div>
              </Link>
            ))}
          </div>
        </div>

        {/* Global CTA Section */}
        <div className="mt-32 px-5 reveal">
          <div className="mx-auto max-w-[1248px] bg-gradient-to-br from-brand-blue to-brand-dark rounded-[60px] p-12 lg:p-20 text-center relative overflow-hidden border border-white/10 shadow-2xl">
            <div className="relative z-10">
              <h2 className="text-4xl lg:text-6xl font-bold text-white mb-8">Not sure what you need?</h2>
              <p className="text-xl text-white/60 mb-12 max-w-[600px] mx-auto leading-relaxed">
                Our technology consultants can help you map out a strategy that aligns with your business objectives.
              </p>
              <Link href="/contact" className="btn-lime text-lg inline-flex items-center gap-3 px-12 py-6">
                Consult With Us
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </Link>
            </div>
            
            {/* Background decorative item */}
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-brand-lime opacity-10 rounded-full blur-3xl"></div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
