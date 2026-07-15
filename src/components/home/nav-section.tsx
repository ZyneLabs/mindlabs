'use client';

import React, { useEffect, useState, useRef } from 'react';
import { cn } from '@/core/lib/utils';
import { SOLUTIONS_ECOSYSTEM_ITEMS } from '@/core/constants';

export default function NavSection() {
  const [activeSection, setActiveSection] = useState('cybersecurity');
  const sidebarRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  const items = SOLUTIONS_ECOSYSTEM_ITEMS;


  useEffect(() => {
    // Intersection Observer for Active State
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -50% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    Object.values(sectionRefs.current).forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section className="py-16 lg:py-24 overflow-visible relative transition-colors duration-500" id="nav-section">
      {/* Dot field texture */}
      <div className="dot-grid-overlay" />
      <div className="mx-auto max-w-[1248px] px-5 relative z-10" ref={containerRef}>
        <div className="mb-24 max-w-[800px]">
          <span className="text-brand-blue font-bold tracking-widest uppercase text-xs mb-6 block">End-to-End Solutions</span>
          <h2 className="text-4xl lg:text-7xl font-bold font-serif text-foreground leading-tight tracking-tight">
            Comprehensive <br />
            <span className="text-muted-foreground">Technology Ecosystems</span>
          </h2>
          <p className="text-xl text-muted-foreground mt-8 leading-relaxed max-w-[600px]">
            We bridge the gap between complex infrastructure and seamless operation with expert consulting and precision deployment.
          </p>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-20 items-start">
          
          {/* Sticky Sidebar */}
          <div className="hidden lg:block lg:w-[35%] z-30 sticky top-[120px]" ref={sidebarRef}>
             <nav className="flex flex-col gap-1 pr-8 relative">
                {/* Vertical Progress Line Background */}
                <div className="absolute left-0 top-0 w-[2px] h-full bg-border/30 -ml-[2px]"></div>
                
                {items.map((item) => (
                  <a 
                    key={item.id} 
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      // Smooth scroll to the element
                      const element = document.getElementById(item.id);
                      if (element) {
                        const offset = 120;
                        const bodyRect = document.body.getBoundingClientRect().top;
                        const elementRect = element.getBoundingClientRect().top;
                        const elementPosition = elementRect - bodyRect;
                        const offsetPosition = elementPosition - offset;

                        window.scrollTo({
                          top: offsetPosition,
                          behavior: 'smooth'
                        });
                      }
                    }}
                    className={cn(
                      "pl-8 py-3 text-[11px] font-extrabold uppercase tracking-[0.25em] transition-all relative border-l-2 -ml-[2px] whitespace-normal block",
                      activeSection === item.id 
                        ? "text-brand-blue border-brand-blue" 
                        : "text-muted-foreground border-transparent hover:text-foreground hover:border-border"
                    )}
                  >
                    {item.title}
                  </a>
                ))}
             </nav>
          </div>
          
          {/* Content Column */}
          <div className="lg:w-3/4 flex flex-col gap-16 lg:gap-48">
            {items.map((item) => (
              <div 
                key={item.id} 
                id={item.id}
                ref={(el) => { sectionRefs.current[item.id] = el; }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center scroll-mt-[120px]"
              >
                <div className={cn(
                   "relative group transition-all duration-700",
                   item.reverse ? "lg:order-last" : ""
                )}>
                  <div className="relative rounded-[40px] overflow-hidden shadow-2xl border border-border/50 bg-muted/30 aspect-[4/3] group-hover:shadow-brand-blue/10 transition-all duration-700">
                    <img 
                      loading="lazy" 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                      src={item.img} 
                      alt={item.title} 
                    />
                  </div>
                  <div className="absolute -inset-4 bg-brand-blue/5 rounded-[48px] -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                </div>

                <div className="flex flex-col gap-8">
                  <div>
                    <h5 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-4 leading-tight">
                      {item.title}
                    </h5>
                    <p className="text-brand-blue font-bold tracking-widest uppercase text-xs mb-6 px-3 py-1 bg-brand-blue/5 w-fit rounded-lg">
                      {item.subtitle}
                    </p>
                    <p className="text-lg text-muted-foreground leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3">
                    {item.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-4 group/item">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-blue group-hover/item:scale-150 transition-transform duration-300"></div>
                        <p className="text-foreground/90 font-bold text-sm tracking-tight">{feature}</p>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 md:pt-6 border-t border-border/10">
                     <a href="#contact-section" className="group text-brand-blue font-bold flex items-center gap-2 text-sm uppercase tracking-widest transition-all">
                        <span className="border-b border-brand-blue/0 group-hover:border-brand-blue/100 pb-1">Get Technical Details</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-2">
                          <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                     </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
