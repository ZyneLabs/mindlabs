'use client';

import { useRef } from 'react';
import { ContactInfo, ContactFormCard } from '@/components/contact';
import { useGsap } from '@/core/hooks/use-gsap';
import { gsap } from 'gsap';

export default function ContactPage() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGsap(() => {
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

  return (
    <div className="bg-background min-h-screen selection:bg-brand-lime selection:text-brand-dark relative overflow-hidden transition-colors duration-500" ref={containerRef}>
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl float-element"></div>
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-brand-lime/5 rounded-full blur-3xl float-element"></div>
        <div className="absolute top-[40%] right-[20%] w-32 h-32 bg-brand-blue/10 rounded-[40px] rotate-12 float-element"></div>
      </div>

      <div className="pt-32 lg:pt-48 pb-20">
        <div className="mx-auto max-w-[1248px] px-5 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-start">
            <ContactInfo />
            <ContactFormCard />
          </div>
        </div>
      </div>
    </div>
  );
}
