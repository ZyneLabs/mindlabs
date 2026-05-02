'use client';

import { Button } from '@/components/ui';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useRef } from 'react';
import { gsap } from 'gsap';
import { useGsap } from '@/core/hooks/use-gsap';

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGsap(() => {
    // Gentle floating animation for images and shapes
    gsap.to(".float-item", {
      y: "random(-20, 20)",
      x: "random(-10, 10)",
      duration: "random(3, 5)",
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: {
        each: 0.2,
        from: "random",
      },
    });

    // Interactive parallax on mouse move
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      const rect = containerRef.current.getBoundingClientRect();
      const xPos = (clientX - rect.left) / rect.width - 0.5;
      const yPos = (clientY - rect.top) / rect.height - 0.5;

      gsap.to(".parallax-item", {
        x: (i) => xPos * (i + 1) * 20,
        y: (i) => yPos * (i + 1) * 20,
        duration: 1.5,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, containerRef);

  return (
    <section 
      className="relative overflow-hidden pt-32 pb-24 lg:pt-56 lg:pb-64 bg-background text-foreground transition-colors duration-500" 
      id="hero-section"
      ref={containerRef}
    >
      {/* Floating Squircles & Shapes (Integrated into Hero Background) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        
        {/* Main Floating Images */}
        <div className="absolute top-[15%] left-[60%] w-48 h-48 lg:w-80 lg:h-80 z-0 float-item parallax-item opacity-40 lg:opacity-60">
          <div className="w-full h-full rounded-[2rem] lg:rounded-[4rem] overflow-hidden border-2 border-border/10 shadow-3xl">
            <img src="/images/mission_vision_us_1777468862412.png" alt="Engineering" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="absolute top-[50%] left-[75%] w-40 h-40 lg:w-64 lg:h-64 z-0 float-item parallax-item opacity-30 lg:opacity-50">
          <div className="w-full h-full rounded-[2rem] lg:rounded-[4rem] overflow-hidden border-2 border-border/10 shadow-3xl">
            <img src="/images/strategic_expertise_us_1777468846673.png" alt="Teamwork" className="w-full h-full object-cover" />
          </div>
        </div>

        <div className="absolute top-[10%] left-[85%] w-32 h-32 lg:w-48 lg:h-48 z-0 float-item parallax-item opacity-20 lg:opacity-40">
          <div className="w-full h-full rounded-[2rem] lg:rounded-[4rem] overflow-hidden border-2 border-border/10 shadow-3xl">
            <img src="/images/govt_public_sector_industry_new_1777473095832.png" alt="Tech" className="w-full h-full object-cover" />
          </div>
        </div>

        {/* Decorative Blocks */}
        <div className="absolute top-[30%] left-[70%] w-16 h-16 bg-brand-blue rounded-2xl float-item parallax-item opacity-20 lg:opacity-40 blur-sm"></div>
        <div className="absolute bottom-[20%] left-[65%] w-12 h-12 bg-brand-lime rounded-2xl float-item parallax-item opacity-30 lg:opacity-50"></div>
        <div className="absolute top-[60%] right-[5%] w-24 h-24 lg:w-40 lg:h-40 bg-brand-blue rounded-[40px] lg:rounded-[80px] float-item parallax-item opacity-10 lg:opacity-30"></div>
        <div className="absolute bottom-[10%] right-[10%] w-14 h-14 bg-brand-lime rounded-[30px] float-item parallax-item opacity-20 lg:opacity-40"></div>
      </div>

      {/* Hero Content */}
      <div className="mx-auto max-w-[1248px] px-5 relative z-10">
        <div className="max-w-[850px]">
          <div className="inline-flex items-center gap-3 bg-muted/50 backdrop-blur-xl border border-border/10 px-5 py-2.5 rounded-full mb-10 shadow-xl">
            <span className="w-2 h-2 bg-brand-lime rounded-full animate-pulse"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-lime">Where Technology Meets Trust</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl xl:text-8xl font-bold font-serif leading-[1.05] tracking-tight text-foreground mb-10">
            Secure Scalable <br />
            <span className="text-brand-blue relative whitespace-nowrap">
              Modern IT Solutions
             {/*  <svg className="absolute -bottom-4 left-0 w-full h-4 text-brand-lime/30" viewBox="0 0 400 20" preserveAspectRatio="none">
                <path d="M0 10 Q100 0 200 10 T400 10" stroke="currentColor" strokeWidth="8" fill="none" />
              </svg> */}
            </span>
          </h1>
          
          <p className="text-xl lg:text-2xl text-muted-foreground font-medium leading-relaxed mb-16 max-w-[650px]">
            Empowering organizations with secure, scalable, and modern IT solutions since 2018.
          </p>
          
          <div className="flex flex-wrap gap-8">
            <Button asChild className="btn-lime h-auto group">
              <a href="#contact-section">
                <span>Start Your Project</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1.5" />
              </a>
            </Button>
            
            <Button asChild variant='outline' className="btn-outline h-auto group !text-foreground border-border/50 hover:bg-muted">
              <a href="#features">
                Our Impact
                <ChevronDown className="w-5 h-5 opacity-60 group-hover:opacity-100 transition-opacity" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      {/* <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
         <div className="w-px h-12 bg-gradient-to-b from-brand-blue to-transparent"></div>
         <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Scroll</span>
      </div> */}
    </section>
  );
}
