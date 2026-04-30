'use client';

import React, { useEffect, useRef } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MapSection from '@/components/MapSection';
import { cn } from '@/lib/utils';
import { gsap } from 'gsap';

export default function ContactPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Floating animation for background elements
      gsap.to(".float-element", {
        y: "random(-30, 30)",
        x: "random(-15, 15)",
        duration: "random(4, 6)",
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: {
          each: 0.3,
          from: "random",
        },
      });

      // Reveal animation
      gsap.from(".reveal", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="wrapper bg-brand-dark min-h-screen selection:bg-brand-lime selection:text-brand-dark" ref={containerRef}>
      <Header />
      
      <main className="page pt-32 lg:pt-48 pb-20">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl float-element"></div>
          <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-brand-lime/5 rounded-full blur-3xl float-element"></div>
          <div className="absolute top-[40%] right-[20%] w-32 h-32 bg-brand-blue/20 rounded-[40px] rotate-12 float-element"></div>
        </div>

        <div className="mx-auto max-w-[1248px] px-5 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            
            {/* Left Column: Content */}
            <div className="reveal">
              <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-white/10 px-5 py-2.5 rounded-full mb-8">
                <span className="w-2 h-2 bg-brand-lime rounded-full"></span>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-lime">Connect With Us</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-bold font-serif leading-tight text-white mb-8">
                Let's Build the <br />
                <span className="text-brand-blue">Future Together.</span>
              </h1>
              
              <p className="text-xl text-gray-400 leading-relaxed mb-12 max-w-[500px]">
                Have a complex challenge? Our team of engineering experts is ready to help you navigate the modern IT landscape.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-lime group-hover:bg-brand-lime group-hover:text-brand-dark transition-all duration-300">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Call Us</h4>
                    <p className="text-gray-400">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-lime group-hover:bg-brand-lime group-hover:text-brand-dark transition-all duration-300">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Email Us</h4>
                    <p className="text-gray-400">hello@mindlabs.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-brand-lime group-hover:bg-brand-lime group-hover:text-brand-dark transition-all duration-300">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Visit Us</h4>
                    <p className="text-gray-400">123 Tech Plaza, Silicon Valley, CA</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Form */}
            <div className="reveal">
              <div className="bg-white/5 backdrop-blur-2xl border border-white/10 p-8 lg:p-12 rounded-[40px] shadow-2xl">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Full Name</label>
                      <input 
                        type="text" 
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-lime transition-colors"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="john@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-lime transition-colors"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Subject</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-lime transition-colors appearance-none">
                      <option className="bg-brand-dark">General Inquiry</option>
                      <option className="bg-brand-dark">Cloud Solutions</option>
                      <option className="bg-brand-dark">Cybersecurity</option>
                      <option className="bg-brand-dark">Other</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-gray-500 ml-1">Message</label>
                    <textarea 
                      rows={5}
                      placeholder="Tell us about your project..."
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-brand-lime transition-colors resize-none"
                    ></textarea>
                  </div>

                  <button className="w-full btn-lime py-5 text-lg group flex items-center justify-center gap-3">
                    Send Message
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1">
                      <line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>

     
      </main>

      <Footer />
    </div>
  );
}
